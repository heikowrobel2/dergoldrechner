# Audit dergoldrechner.de (SEO / Schema / AEO / GEO), Stand 11.12.2026

Sitemap: 57 URLs. Geprüft (alle indexierbar, kein noindex/X-Robots-Tag gefunden):
- Start: /
- Rechner Feingehalt/Münze/Preis: /585-gold-wert/, /kruegerrand-wert/, /goldpreis-pro-gramm/, /silberrechner/
- Ratgeber/Transaktion: /goldankauf-rechner/, /gold-verkaufen/, /gold-stempel-bedeutung/, /gold-geerbt-ohne-nachweis/
- Methodik/Tool/Linkseite: /so-rechnen-wir/, /goldpreis-widget/, /empfehlungen/
- Nicht geprüft: Silber-/Münz-Detailseiten außerhalb der Stichprobe, Impressum/Datenschutz (noindex/Regel). Datenschutz-Check `wrobel`: 0 Treffer in allen 12 URLs.

## Mängelliste
| Prio | Bereich | Seitentyp | Befund | konkreter Fix |
|---|---|---|---|---|
| hoch | Schema | alle | Kein Organization-/WebSite-Knoten, keine `@id`s, kein `publisher`; WebApplication steht frei ohne Verknüpfung. Kein `sameAs`. | `@graph` mit Organization (Name "Der Goldrechner", logo, ohne Personenname/Anschrift) + WebSite (`@id` #website, publisher -> #organization); WebApplication mit `@id`, `isPartOf`, `publisher`. sameAs nur wenn echte Profile existieren. |
| hoch | AEO/GEO | Rechner (585, Krügerrand, Goldpreis, Silber) | Tabellen mit Werten sind im ausgelieferten HTML nur Platzhalter ("Kurs wird geladen"); Zahlen entstehen per JS. KI-Crawler ohne JS sehen keine einzige Preiszahl. | Tabellen serverseitig/beim Build mit dem letzten Kurs vorrendern (Stundenwert), JS aktualisiert nur. Zusätzlich einen Satz mit Zahl und Stand im ersten Absatz. |
| hoch | Schema/GEO | Ratgeber (gold-verkaufen, gold-geerbt, gold-stempel) | Kein Article/WebPage-Schema, kein `datePublished`/`dateModified`, kein `author`/`publisher`. Die Seiten sind reine Rechner-Schemata (WebApplication) obwohl Inhalt Ratgeber ist. | Je Ratgeber `Article` (headline, datePublished, dateModified, author = Organization "Der Goldrechner", publisher, image, mainEntityOfPage). Rechnerseiten zusätzlich `WebPage` mit `dateModified`. |
| mittel | GEO | alle | Sichtbares Datum "aktualisiert am 03.12.2026" neben "Kurse stündlich aktuell": Datum 8 Tage alt, wirkt widersprüchlich. Kein `<time datetime>`. | Datum pro Seite beim Build setzen oder Satz trennen ("Kurs: Stand <live>; Text geprüft am ..."), als `<time datetime>` markieren, in `dateModified` spiegeln. |
| mittel | GEO | so-rechnen-wir, Ratgeber | Kursquelle nur als "einem Kursdienst" benannt, keine externe Quellenangabe. Steuer-Freibeträge (Erbschaft) ohne Quelle/Link (Gesetz, ErbStG §16). | Datenquelle nennen (Anbieter/LBMA-Bezug), bei Gesetzeszahlen Quelle verlinken (gesetze-im-internet.de), "Stand"-Jahr nennen. |
| mittel | GEO | alle | Kein sichtbarer Herausgeber/Redaktion-Hinweis (Marke) auf Inhaltsseiten; Footer nennt nur Navigation. | Zeile "Redaktion Der Goldrechner, Methodik: /so-rechnen-wir/" im Seitenkopf der Ratgeber (ohne Klarnamen). |
| mittel | AEO | Start | Erster Absatz unter H1 ("Gewicht eingeben, Stempel wählen ...") gibt keine Kernantwort/Zahl; H1 ist zweiteilig ("... kostenlos ... Was ist Ihr Gold heute wert?"). | 1 Satz Kernaussage: "Gramm x Feingehalt x Goldpreis; 10 g 585er Gold = ca. X EUR (Stand ...)". |
| mittel | Schema | alle | WebApplication ohne `description`, `image`, `browserRequirements`, `featureList`; `offers` nur price 0. (Pflicht ok: offers, applicationCategory vorhanden.) | description + image + featureList ergänzen; `isAccessibleForFree: true`. |
| niedrig | Schema | /empfehlungen/, /goldpreis-widget/, /so-rechnen-wir/ | Nur FAQPage + Breadcrumb; Empfehlungen-FAQ hat nur 1 Frage (dünn). Widget-Seite ohne SoftwareApplication/HowTo. | Seitentyp-Schema (AboutPage/CollectionPage/SoftwareApplication für Widget); FAQ nur wenn echter Mehrwert. |
| niedrig | AEO | Rechner | Wenige Tabellen/Listen (585: 1 Tabelle, Silberrechner 1, Goldankauf 0), Zwischenüberschriften nur Themen, kaum als Fragen. | H2 als Frage formulieren ("Was ist 1 g 585er Gold wert?") und direkte 1-Satz-Antwort darunter. |
| niedrig | GEO | Meta | `og:type` überall "website", auch bei Ratgebern. | Bei Ratgebern `article` + `article:modified_time`. |

Zusatzbefund: llms.txt vorhanden und konsistent (Entität "Der Goldrechner", Methodik-Link); enthält aber keine Preis-/Datenstand-Angabe. (niedrig)

## Schon gut
- FAQPage-Fragen sind alle sichtbar auf der Seite (Stichprobe 9/9, 4/4, 5/5 ...), BreadcrumbList auf allen Unterseiten, Canonicals korrekt.
- Seiten beginnen meist mit klarer Kernaussage (585, Krügerrand, Goldpreis), saubere Titel, 63 interne Links je Seite, eigene Methodikseite + llms.txt.
- Datenschutz: 0 Namenstreffer in 12 Seiten.

Zählung: 3 hoch, 5 mittel, 4 niedrig (inkl. Zusatzbefund).

## Umsetzung (12.12.2026)
| Prio | Befund | Status | Umsetzung |
|---|---|---|---|
| hoch | Kein Organization/WebSite, keine `@id`, kein publisher | erledigt | `@graph` auf jeder Seite: Organization `#organization` (Marke „Der Goldrechner“, Logo `assets/img/logo-512.png`, keine Person), WebSite `#website`, WebPage `#webpage` mit `isPartOf`/`publisher`/`breadcrumb`, BreadcrumbList `#breadcrumb`. `sameAs` zurückgestellt: es gibt keine Profile. |
| hoch | Kurstabellen nur Platzhalter | erledigt | `src/build.js` holt beim Seitenbau `/api/price.php` und füllt Beispiel- und Preistabellen, Kurs-Slots, Kursstand und Startseiten-Satz mit `calc.js` vor. `app.js` aktualisiert im Browser wie bisher. Ohne Kurs bleiben die Platzhalter, der Deploy läuft weiter. |
| hoch | Ratgeber ohne Article/Datum | erledigt | Article (headline, datePublished aus `src/published.json` = erster Git-Commit der Seite, dateModified, author/publisher = Organization) für 9 Ratgeberseiten. Jede Seite hat WebPage.dateModified. |
| mittel | Datum widersprüchlich, kein `<time>` | erledigt | Stand-Zeile: „Text aktualisiert `<time>`“ und getrennt „Kursstand TT.MM.JJJJ, HH:MM“. Das Datum ändert sich nur bei Textänderungen, Schema/Kurs/Stand-Zeile zählen nicht. `<time>` = dateModified (Test). |
| mittel | Kursquelle und ErbStG ohne Quelle | erledigt | so-rechnen-wir nennt gold-api.com, MetalCharts und den EZB-Referenzkurs mit Links. gold-geerbt verlinkt § 16 und § 14 ErbStG. Bei der Faktenprüfung präzisiert: Enkel 400.000 €, wenn ihr Elternteil verstorben ist, Eltern/Großeltern 100.000 € nur im Erbfall. |
| mittel | Kein Herausgeber sichtbar | erledigt | Stand-Zeile beginnt mit „Redaktion Der Goldrechner“ und verlinkt „So rechnen wir“. |
| mittel | Start ohne Kernantwort mit Zahl | erledigt | Der Hero-Lead nennt die Formel und einen Beispielbetrag (10 g 585er Gold), vorbefüllt. Die H1 bleibt (Designregel, Startseite mit gesondert abgenommenem Hero). |
| mittel | WebApplication dünn | erledigt | `@id`, description, image, featureList, browserRequirements, isAccessibleForFree, isPartOf, publisher. WebPage.mainEntity verweist darauf. |
| niedrig | empfehlungen/widget/so-rechnen-wir nur FAQ | erledigt | CollectionPage (empfehlungen), AboutPage (so-rechnen-wir), SoftwareApplication (goldpreis-widget). Die FAQ der Empfehlungen-Seite bleibt bei einer Frage (Inhalt, kein Schemafehler). |
| niedrig | H2 nicht als Fragen, wenig Tabellen | zurückgestellt | Braucht eine Inhalts- und Kannibalisierungsprüfung je Seite (ein Suchbegriff je Seite). Gehört in einen eigenen Inhaltsblock. |
| niedrig | og:type überall website | erledigt | Ratgeber: `og:type article` + `article:modified_time`. |
| niedrig | llms.txt ohne Datenstand | erledigt | llms.txt nennt Kursstand, Quelle, Gramm-/Unzenpreis und die Formel mit Beispiel. |

Prüfung: `tests/schema.test.mjs` läuft in `npm test`, also auch im Deploy. Er prüft: JSON-LD parst, keine Person, Organization mit Logo, jede FAQ-Frage und jeder Antwortanfang sichtbar, genau eine H1, dateModified = `<time>`, Article bei Ratgebern, Kurstabellen vorbefüllt und 0 × „wrobel“ außerhalb von Impressum/Datenschutz. Gegenprobe gegen den alten Live-Stand: Der Test findet die bekannten Mängel (leere Tabellen, keine Organization, kein Datum).

Live verifiziert am 12.12.2026 (Deploy #31, Commit 1740144, grün):
- `tests/schema.test.mjs` gegen den Spiegel aller 57 Live-Seiten (Sitemap): 2/2 grün.
- curl: Kurstabellen vorbefüllt, Stand-Zeile mit `<time>`, logo-512.png liefert HTTP 200, llms.txt nennt den Kursstand.
- 0 × „wrobel“ auf Startseite, gold-verkaufen, 585-gold-wert, app.js und llms.txt.
