// Checks the built pages in site/ (or the folder in SCHEMA_DIR) for schema, answer and privacy errors.
// 1. every JSON-LD parses, no Person nodes, Organization #organization with logo on every indexable page
// 2. every FAQPage question (and the start of its answer) is visible text (&nbsp;/U+00A0 -> space, &shy; removed, &amp; -> &)
// 3. exactly one H1
// 4. guides have an Article with datePublished/dateModified; the visible <time> equals WebPage.dateModified
// 5. no price placeholders left when the build had a price ("Kurs wird geladen" in tables)
// 6. "wrobel" appears nowhere except imprint/privacy (HTML, global JS, llms.txt)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = process.env.SCHEMA_DIR || join(import.meta.dirname, '..', 'site');
const ORG = 'https://dergoldrechner.de/#organization';
const GUIDES = ['gold-verkaufen', 'schmuck-verkaufen', 'altgold-verkaufen', 'silber-verkaufen', 'platin-verkaufen', 'goldankauf-rechner',
  'gold-geerbt-ohne-nachweis', 'gold-stempel-bedeutung', 'gold-silber-ratio'];
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = walk(ROOT).map((f) => [f, relative(ROOT, f).replace(/\\/g, '/')]);
const legal = (rel) => /^(impressum|datenschutz)\//.test(rel);
const norm = (s) => s.replace(/&nbsp;|&#160;| /g, ' ').replace(/&shy;|­/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim();
// the build only prefills prices when it could fetch one (llms.txt then names the price stand)
const hadPrice = existsSync(join(ROOT, 'llms.txt')) && readFileSync(join(ROOT, 'llms.txt'), 'utf8').includes('Kursstand beim letzten Seitenbau');
const pages = files.filter(([, rel]) => rel.endsWith('index.html') && !legal(rel) && !rel.startsWith('widget/'));

test('every indexable page: JSON-LD, FAQ visible, one H1, dates', () => {
  const fail = [];
  for (const [f, rel] of pages) {
    const html = readFileSync(f, 'utf8');
    if (/noindex/.test((html.match(/<meta name="robots"[^>]*>/) || [''])[0])) continue;
    const h1 = (html.match(/<h1[\s>]/g) || []).length;
    if (h1 !== 1) fail.push(`${rel}: ${h1} H1`);
    const nodes = [];
    for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      try { const d = JSON.parse(m[1]); nodes.push(...(d['@graph'] || [d])); } catch (e) { fail.push(`${rel}: JSON-LD kaputt (${e.message})`); }
    }
    if (JSON.stringify(nodes).includes('"Person"')) fail.push(`${rel}: Person im Schema`);
    if (!nodes.some((n) => n['@id'] === ORG && n.logo)) fail.push(`${rel}: Organization mit Logo fehlt`);
    const visible = norm(html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' '));
    const tight = visible.replace(/\s/g, '');
    for (const n of nodes.filter((x) => x['@type'] === 'FAQPage')) for (const q of n.mainEntity) {
      if (!visible.includes(norm(q.name))) fail.push(`${rel}: FAQ-Frage nicht sichtbar: ${q.name}`);
      if (!tight.includes(norm(q.acceptedAnswer.text).slice(0, 80).replace(/\s/g, ''))) fail.push(`${rel}: FAQ-Antwort nicht sichtbar: ${q.name}`);
    }
    const wp = nodes.find((x) => /Page$/.test(x['@type']));
    if (!wp || !/^\d{4}-\d\d-\d\d$/.test(wp.dateModified || '')) fail.push(`${rel}: WebPage ohne dateModified`);
    const t = (html.match(/<time datetime="([^"]+)"/) || [])[1];
    if (rel !== 'index.html' && wp && t !== wp.dateModified) fail.push(`${rel}: <time> ${t} ≠ dateModified ${wp && wp.dateModified}`);
    if (GUIDES.some((g) => rel === `${g}/index.html`)) {
      const a = nodes.find((x) => x['@type'] === 'Article');
      if (!a || !a.datePublished || !a.dateModified || a.author?.['@id'] !== ORG) fail.push(`${rel}: Article unvollständig`);
    }
    if (/<table[^>]*>\s*<caption>Kurs wird geladen/.test(html) && (hadPrice || process.env.SCHEMA_DIR)) fail.push(`${rel}: Kurstabelle nicht vorbefüllt`);
  }
  assert.deepEqual(fail, []);
});

test('no "wrobel" outside imprint/privacy (HTML, global JS, llms.txt)', () => {
  const hits = files.filter(([f, rel]) => /\.(html|js|txt)$/.test(rel) && !legal(rel) && /wrobel/i.test(readFileSync(f, 'utf8'))).map(([, rel]) => rel);
  assert.deepEqual(hits, []);
  assert.ok(existsSync(join(ROOT, 'llms.txt')));
});
