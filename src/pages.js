// Page definitions. Text is German (site language). Edit here, then run: node src/build.js
// Keyword mapping (Semrush DE, Nov 2026) is noted per page in `keywords` – used for review, not output.
// inNav:false keeps a page out of the top navigation (it is still linked in the footer and in texts).
const de = (x) => x.toLocaleString('de-DE');
const C = require('../site/assets/calc.js');
const band = (k) => `${Math.round(C.PAYOUT[k].min * 1000) / 10} – ${Math.round(C.PAYOUT[k].max * 1000) / 10} %`.replace(/\./g, ',');
module.exports = [
  {
    slug: '',
    nav: 'Goldrechner',
    keywords: 'goldrechner 49.500 · gold rechner 8.100 · gold wert rechner 1.000 · goldwert rechner 880 · gold berechnen 720',
    title: 'Goldrechner: Was ist mein Gold wert? Sofort berechnen',
    description: 'Kostenloser Goldrechner mit aktuellen Goldpreisen: Gewicht und Feingehalt eingeben und den Goldwert von Altgold, Schmuck und Zahngold sofort sehen.',
    h1: 'Goldrechner: Was ist Ihr Gold heute wert?',
    intro: 'Der Goldrechner setzt Gewicht und Stempel von Schmuck, Zahngold und Münzen mit dem aktuellen Börsenkurs in Euro um.',
    calc: { type: 'gold', preset: '585', weight: 10 },
    sections: [],
    faq: [
      ['Wie viel ist Gold wert?', 'Das hängt vom Gewicht und vom Feingehalt im Stempel ab. Der Goldrechner multipliziert beides mit dem Börsenkurs und zieht für den Ankaufs-Richtwert die übliche Händlerspanne ab. Beispiel: 10 g Schmuck mit 333er Stempel enthalten 3,33 g Feingold, bei 110 € je Gramm also 366,30 € Materialwert.'],
      ['Wie funktioniert der Goldrechner?', 'Sie geben das Gewicht und den Feingehalt (zum Beispiel 333, 585 oder 750) ein. Der Goldrechner multipliziert beides mit dem aktuellen Goldpreis pro Gramm und zeigt den Materialwert sowie einen unverbindlichen Ankaufs-Richtwert.'],
      ['Kann ich mit dem Gold-Rechner auch Zahngold, Münzen und Silber berechnen?', 'Ja. Für Zahngold, Goldmünzen wie den Krügerrand und für Silber gibt es eigene Rechner mit passenden Einstellungen, zum Beispiel Keramikanteil bei Zahngold oder die Münze aus einer Liste. Alle Rechner finden Sie im Menü und unten auf jeder Seite.'],
      ['Wie kann ich den Goldwert berechnen, wenn kein Stempel zu sehen ist?', 'Dann ist der Feingehalt unbekannt. Rechnen Sie zur Orientierung mit 333 und 585 und vergleichen Sie beide Werte. Den genauen Gehalt kann nur eine Prüfung beim Ankäufer oder Goldschmied feststellen.'],
      ['Wie genau ist der Goldrechner?', 'Der Materialwert ist so genau wie Gewicht, Feingehalt und Goldkurs. Der Ankaufs-Richtwert ist eine Spanne, weil jeder Ankäufer andere Abzüge hat. Ein verbindliches Angebot bekommen Sie nur vom Ankäufer nach Prüfung.'],
      ['Woher kommt der Goldpreis?', 'Wir verwenden den internationalen Spotpreis für Feingold und Feinsilber in Euro, aktualisieren ihn stündlich und gleichen ihn mit einer zweiten, unabhängigen Kursquelle ab. Unter jedem Ergebnis steht, von wann der Kurs ist.'],
      ['Zahlt mir ein Ankäufer den angezeigten Börsenkurs?', 'Nein. Der Börsenkurs gilt für reines Feingold in großen Mengen. Für Schmuck und Altgold zahlen Ankäufer einen Teil davon. Der Rechner zeigt dafür zusätzlich eine Spanne als Richtwert.'],
      ['Ist dieser Rechner ein Angebot?', 'Nein. Wir kaufen kein Gold an. Der Rechner liefert nur einen unverbindlichen Richtwert zur Orientierung.']
    ]
  },
  {
    slug: 'goldpreis-pro-gramm',
    nav: 'Goldpreis',
    tile: 'Aktueller Preis je Gramm',
    keywords: 'gold gramm preis 60.500 (KD 33) · 1g gold preis 49.500 (KD 24) · 1 gramm gold 27.100 · was kostet ein gramm gold 18.100 (KD 23) · goldpreis rechner 18.100 · was kostet 1 gramm gold 12.100 (KD 6) · goldpreis pro gramm 9.900 · gold 1 gramm preis 9.900 · wieviel ist 1 gramm gold wert 5.400 · goldpreis berechnen 4.400 (DataForSEO 12/2026; 100 g und Kilo haben eigene Seiten)',
    title: 'Goldpreis pro Gramm heute: Was kostet 1 g Gold?',
    description: 'Was kostet 1 Gramm Gold heute? Aktueller Goldpreis pro Gramm in Euro für Feingold sowie 333er, 585er und 750er Gold, stündlich aktualisiert.',
    h1: 'Goldpreis pro Gramm: Was kostet 1 Gramm Gold heute?',
    intro: '1 Gramm Feingold kostet heute {goldw1} an der Börse, eine Feinunze {goldozv}. Darunter steht der Preis je Gramm für jeden Feingehalt von 333 bis 999.',
    calc: { type: 'gold', preset: '999', weight: 1 },
    priceTable: true,
    sections: [
      {
        h: 'Was kostet 1 Gramm Gold?',
        html: `<p>Ein Gramm Feingold ist heute <strong data-price="goldw1">–</strong> wert. Diese Zahl ist der Weltmarktpreis je Feinunze (<span data-price="goldozv">–</span>) geteilt durch 31,1035, denn so viele Gramm hat eine Feinunze.</p>
<p>Wer ein einzelnes Gramm kauft, zahlt mehr als diesen Börsenwert. Bei einem 1-g-Barren kosten Prägung, Zertifikat und Blisterkarte fast so viel wie bei einem 10-g-Barren, der Aufschlag je Gramm ist deshalb bei den kleinsten Barren am höchsten. Wer verkauft, bekommt weniger: Für Schmuck zahlen Ankäufer 78 bis 93 % des Materialwerts, für Barren und Anlagemünzen 90 bis 99 %.</p>`
      },
      {
        h: 'Goldpreis für 1 g bis 50 g Feingold',
        html: `<div class="table-wrap"><table><thead><tr><th>Menge Feingold (999,9)</th><th class="num">Börsenwert heute</th></tr></thead><tbody>
<tr><td>1 g</td><td class="num"><span data-price="goldw1">–</span></td></tr>
<tr><td>2 g</td><td class="num"><span data-price="goldw2">–</span></td></tr>
<tr><td>5 g</td><td class="num"><span data-price="goldw5">–</span></td></tr>
<tr><td>10 g</td><td class="num"><span data-price="goldw10">–</span></td></tr>
<tr><td>20 g</td><td class="num"><span data-price="goldw20">–</span></td></tr>
<tr><td>50 g</td><td class="num"><span data-price="goldw50">–</span></td></tr>
</tbody></table></div>
<p>Das sind die üblichen Stückelungen kleiner Goldbarren. Größere Mengen haben eigene Seiten: <a href="/goldpreis-pro-unze/">Goldpreis pro Unze</a>, <a href="/goldpreis-100-gramm/">Goldpreis 100 Gramm</a> und <a href="/goldpreis-pro-kilo/">Goldpreis pro Kilo</a>. Reines Feingold mit Stempel 999 behandelt <a href="/999-gold-wert/">999er Gold</a>.</p>`
      },
      {
        h: 'Wie der Preis pro Gramm für Schmuckgold entsteht',
        html: `<p>Gold wird von Sonntagabend bis Freitagabend fast ohne Pause gehandelt, in US-Dollar je Feinunze. Wir rechnen den Kurs jede Stunde in Euro um und teilen ihn durch 31,1035. Am Wochenende ruht der Handel, dann bleibt der letzte Kurs vom Freitag stehen.</p>
<p>Schmuck ist nie reines Gold. Der Stempel nennt den Goldanteil in Tausendsteln, und nur dieser Anteil zählt: Ein Gramm mit Stempel 585 enthält 0,585 g Feingold und ist damit 58,5 % des Grammpreises wert. Die Feingehalt-Tabelle unter dem Rechner zeigt das für alle Stempel. Ausführlich mit Rechner: <a href="/333-gold-wert/">333er Gold</a>, <a href="/585-gold-wert/">585er Gold</a>, <a href="/750-gold-wert/">750er Gold</a>, <a href="/900-gold-wert/">900er Gold</a>, <a href="/21-karat-gold-preis/">21 Karat</a> und <a href="/22-karat-gold-preis/">22 Karat</a>.</p>`
      },
      {
        h: 'Börsenpreis und Ankaufspreis',
        html: `<p>Der Börsenpreis gilt für große Barren im Handel zwischen Banken und Händlern. Altgold muss erst geprüft, geschmolzen und in der Scheideanstalt getrennt werden, diese Kosten zieht der Ankäufer ab. Die rechte Spalte der Feingehalt-Tabelle zeigt deshalb eine Spanne. Wie Ankäufer kalkulieren, erklärt der <a href="/goldankauf-rechner/">Goldankauf-Rechner</a>.</p>`
      }
    ],
    faq: [
      ['Wie viel ist 1 Gramm Gold wert?', 'So viel wie der Börsenkurs je Feinunze geteilt durch 31,1035. Bei 3.420 € je Unze sind das 109,96 € je Gramm Feingold.'],
      ['Was kostet ein 1-g-Goldbarren?', 'Spürbar mehr als den Börsenwert von einem Gramm, beim Rückverkauf aber nur etwa 90 bis 97 % davon. Wer 10 g Gold anlegen will, fährt mit einem 10-g-Barren günstiger als mit zehn 1-g-Barren.'],
      ['Warum ist der Goldpreis hier so viel niedriger als an der Börse?', 'Er ist nur in einer anderen Einheit angegeben. Börsen und Finanzportale nennen den Preis je Feinunze (31,1035 g), wir rechnen ihn auf ein Gramm um, weil Schmuck in Gramm gewogen wird. Kostet die Unze 3.500 €, ist ein Gramm Feingold rund 112,53 € wert. Oben auf der Seite stehen beide Werte nebeneinander.'],
      ['Warum unterscheidet sich der Goldpreis auf verschiedenen Seiten?', 'Händler zeigen ihren Verkaufspreis mit Aufschlag, andere Seiten den Börsenkurs oder einen Ankaufspreis. Wir zeigen den Börsenkurs und getrennt davon einen Ankaufs-Richtwert.'],
      ['Wann ändert sich der Goldpreis?', 'Laufend, solange irgendwo auf der Welt gehandelt wird. Größere Sprünge gibt es oft am Nachmittag, wenn die US-Börsen öffnen und Konjunkturdaten erscheinen.']
    ]
  },
  {
    slug: 'goldpreis-pro-unze',
    nav: 'Goldpreis pro Unze',
    inNav: false,
    tile: 'Feinunze in Euro',
    keywords: 'feinunze gold preis 3.600 (KD 14) · unze gold 14.800 (KD 58) · preis von einer unze gold 880 · was kostet heute eine feinunze gold 140',
    title: 'Goldpreis pro Unze heute: Was kostet eine Feinunze?',
    description: 'Was kostet eine Feinunze Gold heute? Goldpreis pro Unze in Euro, dazu Werte für 1/10 bis 10 Unzen, stündlich aktualisiert.',
    h1: 'Goldpreis pro Unze: Was kostet eine Feinunze Gold heute?',
    intro: 'An der Börse wird Gold in Feinunzen gehandelt. Hier sehen Sie den aktuellen Goldpreis pro Unze in Euro, von 1/10 bis 10 Unzen.',
    calc: { type: 'gold', preset: '999', weight: '31,1035' },
    sections: [
      {
        h: 'Goldpreis pro Unze in Euro',
        html: `<div class="table-wrap"><table><thead><tr><th>Menge Feingold</th><th class="num">Wert heute</th></tr></thead><tbody>
<tr><td>1/10 Unze (3,11 g)</td><td class="num"><span data-price="goldq3110">–</span></td></tr>
<tr><td>1/4 Unze (7,78 g)</td><td class="num"><span data-price="goldq7776">–</span></td></tr>
<tr><td>1/2 Unze (15,55 g)</td><td class="num"><span data-price="goldq15552">–</span></td></tr>
<tr><td>1 Unze (31,10 g)</td><td class="num"><span data-price="goldozv">–</span></td></tr>
<tr><td>5 Unzen (155,5 g)</td><td class="num"><span data-price="goldq155517">–</span></td></tr>
<tr><td>10 Unzen (311,0 g)</td><td class="num"><span data-price="goldq311035">–</span></td></tr>
<tr><td>1 kg (32,15 Unzen)</td><td class="num"><span data-price="goldw1000">–</span></td></tr>
</tbody></table></div>
<p>Das ist der reine Börsenwert des Feingolds. Beim Kauf von Münzen und Barren kommt ein Aufschlag hinzu, beim Verkauf erhalten Sie etwas weniger. Den Preis je Gramm für jeden Feingehalt finden Sie unter <a href="/goldpreis-pro-gramm/">Goldpreis pro Gramm</a>.</p>`
      },
      {
        h: 'Feinunze und Kilogramm',
        html: `<p>Ein Kilogramm Feingold entspricht rund 32,15 Feinunzen, den Preis dafür zeigt <a href="/goldpreis-pro-kilo/">Goldpreis pro Kilo</a>. Wie viel Gramm eine Unze hat und wie Sie Unzen und Gramm umrechnen, zeigt der <a href="/unze-in-gramm/">Unze-in-Gramm-Rechner</a>.</p>`
      },
      {
        h: 'Warum wird Gold in Unzen gehandelt?',
        html: `<p>Die Feinunze ist die internationale Handelseinheit für Edelmetalle. Börsen und Banken nennen den Goldpreis deshalb je Unze in US-Dollar. Für Schmuck rechnet man besser in Gramm: Der <a href="/">Goldrechner</a> setzt den Unzenpreis automatisch um.</p>`
      }
    ],
    faq: [
      ['Was kostet eine Feinunze Gold heute?', 'Bei 3.400 € je Unze (Beispiel) kostet ein Gramm Feingold rund 109,31 €. Den aktuellen Preis zeigt die Tabelle. Er wird aus dem internationalen Börsenkurs berechnet und stündlich aktualisiert.'],
      ['Wie viel ist eine Unze Gold wert?', 'Eine Feinunze Gold ist so viel wert wie der aktuelle Goldpreis pro Unze. Beim Verkauf einer Anlagemünze oder eines Barrens zahlen Händler meist etwas weniger als diesen Börsenwert.'],
      ['Warum ist der Goldpreis auf manchen Seiten so viel niedriger als an der Börse?', 'Meist liegt es nur an der Einheit: Börsen nennen den Preis je Feinunze (31,1035 g), Rechner für Schmuck je Gramm. Teilen Sie den Unzenpreis durch 31,1035, erhalten Sie den Preis pro Gramm.'],
    ]
  },
  {
    slug: 'goldpreis-pro-kilo',
    nav: 'Goldpreis pro Kilo',
    inNav: false,
    tile: '1 kg Gold in Euro',
    keywords: '1 kg gold preis 40.500 (KD 16) · gold kg preis 18.100 (KD 25) · goldpreis kg 18.100 (KD 22) · kilopreis gold 12.100 (KD 9) · was kostet ein kilo gold 9.900 (KD 21) · 1 kilo gold preis 6.600 · goldpreis kilo 4.400 · 1 kg gold wert · 1000 gramm gold preis (DataForSEO 12/2026)',
    title: 'Goldpreis pro Kilo heute: Was kostet 1 kg Gold?',
    description: 'Was kostet 1 kg Gold heute? Aktueller Goldpreis pro Kilo in Euro, stündlich aktualisiert, mit Maßen eines Kilobarrens, Aufgeld und Ankaufspreis.',
    h1: 'Goldpreis pro Kilo: Was kostet 1 kg Gold heute?',
    intro: '1 Kilogramm Feingold ist heute {goldw1000} wert, das sind 32,15 Feinunzen. Größer als der Kilobarren wird es im Privatkundengeschäft selten.',
    calc: { type: 'bars', preset: 'bar-1kg', count: 1 },
    sections: [
      {
        h: 'Was kostet 1 kg Gold?',
        html: `<p>Der Börsenwert von einem Kilogramm Feingold liegt heute bei <strong data-price="goldw1000">–</strong>. Gerechnet wird mit dem <a href="/goldpreis-pro-gramm/">Goldpreis pro Gramm</a> (<span data-price="goldw1">–</span>) mal 1.000.</p>
<p>Beim Kauf eines Kilobarrens kommt ein kleines Aufgeld auf den Börsenwert, beim Verkauf erhalten Sie knapp darunter. Der Aufschlag je Gramm ist viel kleiner als bei kleinen Barren, weil sich Guss und Zertifikat auf 1.000 g verteilen. Händler kaufen Kilobarren für ${band('goldBarLarge')} des Börsenwerts an, heute also für <span data-price="goldw970">–</span> bis <span data-price="goldw995">–</span>.</p>`
      },
      {
        h: 'Goldpreis pro Kilo nach Feingehalt',
        html: `<div class="table-wrap"><table><thead><tr><th>1 kg mit Stempel</th><th class="num">Feingold</th><th class="num">Materialwert heute</th></tr></thead><tbody>
<tr><td>999,9 (Barren)</td><td class="num">1.000 g</td><td class="num"><span data-price="goldw1000">–</span></td></tr>
<tr><td>916 (22 Karat)</td><td class="num">916 g</td><td class="num"><span data-price="goldq916000">–</span></td></tr>
<tr><td>750 (18 Karat)</td><td class="num">750 g</td><td class="num"><span data-price="goldq750000">–</span></td></tr>
<tr><td>585 (14 Karat)</td><td class="num">585 g</td><td class="num"><span data-price="goldq585000">–</span></td></tr>
<tr><td>333 (8 Karat)</td><td class="num">333 g</td><td class="num"><span data-price="goldq333000">–</span></td></tr>
</tbody></table></div>
<p>Ein Kilo Altgold aus gemischtem Schmuck ist also weit weniger wert als ein Kilobarren. Mehrere Stücke mit verschiedenen Stempeln rechnet der <a href="/altgold-verkaufen/">Altgold-Rechner</a> zusammen.</p>`
      },
      {
        h: 'Wie groß ist ein Kilo Gold?',
        html: `<p>Gold hat eine <a href="/gold-dichte/">Dichte</a> von 19,32 g/cm³. Ein Kilogramm füllt deshalb nur rund 52 cm³, weniger als ein Smartphone. Gegossene Kilobarren sind je nach Hersteller etwa 11 bis 12 cm lang, gut 5 cm breit und knapp 1 cm hoch.</p>`
      },
      {
        h: 'Kilobarren kaufen oder verkaufen',
        html: `<p>Barren aus Feingold sind in Deutschland als Anlagegold von der Umsatzsteuer befreit (§ 25c UStG). Wer einen Barren länger als ein Jahr hält, verkauft ihn privat steuerfrei (§ 23 EStG).</p>
<p>Barren bekannter Scheideanstalten wie Heraeus, Umicore, Valcambi oder C. Hafner kaufen Händler ohne Analyse zurück, wenn Barren und Zertifikat unbeschädigt sind. Wer später nur einen Teil verkaufen möchte, ist mit zehn <a href="/goldpreis-100-gramm/">100-g-Barren</a> beweglicher, zahlt beim Kauf aber mehr Aufgeld. Alle Barrengrößen von 1 g bis 1 kg bewertet der <a href="/goldbarren-wert/">Goldbarren-Rechner</a>.</p>`
      }
    ],
    faq: [
      ['Was kostet 1 kg Gold?', 'So viel wie der Goldpreis je Gramm mal 1.000. Bei 110 € je Gramm sind es 110.000 €.'],
      ['Wie viele Unzen sind 1 kg Gold?', '32,15 Feinunzen. Eine Feinunze wiegt 31,1035 g.'],
      ['Wie groß ist ein Kilo Gold?', 'Rund 52 cm³. Gold ist mit 19,32 g/cm³ fast zweieinhalbmal so dicht wie Eisen.'],
      ['Fällt auf einen Kilobarren Mehrwertsteuer an?', 'Nein. Goldbarren mit mindestens 995 Tausendstel Feingehalt gelten als Anlagegold und sind nach § 25c UStG von der Umsatzsteuer befreit.']
    ]
  },
  {
    slug: 'goldpreis-100-gramm',
    nav: 'Goldpreis 100 Gramm',
    inNav: false,
    tile: '100-g-Barren in Euro',
    keywords: 'goldpreis 100 gramm 27.100 (KD 0) · goldpreis 100g 27.100 · 100 gramm gold preis 27.100 · goldpreis aktuell 100g 18.100 (KD 9) · 100 g gold 8.100 · goldpreis heute 100g 4.400 · was kosten heute 100 g gold 260 (DataForSEO 12/2026)',
    title: 'Goldpreis 100 Gramm heute: Was kosten 100 g Gold?',
    description: 'Aktueller Goldpreis für 100 Gramm in Euro: Börsenwert, Aufgeld beim Kauf eines 100-g-Barrens und was Händler beim Ankauf zahlen.',
    h1: 'Goldpreis 100 Gramm: Was kostet ein 100-g-Goldbarren?',
    intro: '100 Gramm Feingold sind heute {goldw100} wert. Ein 100-g-Barren entspricht 3,22 Feinunzen und wird von allen großen Scheideanstalten geprägt oder gegossen.',
    calc: { type: 'bars', preset: 'bar-100', count: 1 },
    sections: [
      {
        h: 'Was kosten 100 g Gold heute?',
        html: `<p>Der Börsenwert von 100 g Feingold liegt heute bei <strong data-price="goldw100">–</strong>, also beim <a href="/goldpreis-pro-gramm/">Goldpreis pro Gramm</a> mal 100.</p>
<p>Ein 100-g-Barren kostet beim Händler etwas mehr, weil Herstellung, Zertifikat und Marge hinzukommen. Beim Rückverkauf zahlen Händler für Barren ab 100 g ${band('goldBarLarge')} des Börsenwerts, heute <span data-price="goldq97000">–</span> bis <span data-price="goldq99500">–</span>.</p>`
      },
      {
        h: 'Aufgeld und Ankauf je Barrengröße',
        html: `<p>Je größer der Barren, desto weniger kostet die Herstellung je Gramm. Das zeigt sich vor allem beim Rückkauf:</p>
<div class="table-wrap"><table><thead><tr><th>Barren</th><th class="num">Börsenwert heute</th><th class="num">Ankauf (Anteil)</th></tr></thead><tbody>
<tr><td>10 g</td><td class="num"><span data-price="goldw10">–</span></td><td class="num">90–97 %</td></tr>
<tr><td>1 Unze (31,1&nbsp;g)</td><td class="num"><span data-price="goldozv">–</span></td><td class="num">94–98 %</td></tr>
<tr><td>100 g</td><td class="num"><span data-price="goldw100">–</span></td><td class="num">97–99,5 %</td></tr>
<tr><td>1 kg</td><td class="num"><span data-price="goldw1000">–</span></td><td class="num">97–99,5 %</td></tr>
</tbody></table></div>
<p>Die Anteile sind unsere Richtwerte aus veröffentlichten Ankaufslisten (<a href="/so-rechnen-wir/">So rechnen wir</a>). Zehn 10-g-Barren kosten beim Kauf spürbar mehr als ein 100-g-Barren, lassen sich aber einzeln verkaufen. Den Preis für einen ganzen Kilobarren zeigt die Seite <a href="/goldpreis-pro-kilo/">Goldpreis pro Kilo</a>.</p>`
      },
      {
        h: 'Größe, Hersteller und Ausführung',
        html: `<p>100 g Gold füllen 5,2 cm³, weniger als eine Streichholzschachtel. Es gibt zwei Ausführungen: Geprägte Barren sind flach, glänzend und stecken in einer versiegelten Karte mit Seriennummer. Gegossene Barren sind dicker und haben eine raue Oberfläche. Beide enthalten 100 g Feingold mit 999,9 Tausendstel.</p>
<p>Händler nehmen Barren bekannter Scheideanstalten wie Heraeus, Umicore, Valcambi oder C. Hafner ohne Prüfung zurück. Bei unbekannten Prägungen kann eine Analyse nötig werden, die der Händler vom Preis abzieht.</p>`
      },
      {
        h: '100-g-Barren verkaufen',
        html: `<p>Lassen Sie die Karte geschlossen und legen Sie das Zertifikat bei. Ab 2.000 € Barzahlung muss der Händler Ihren Ausweis prüfen (Geldwäschegesetz). Bei Überweisung ist das keine Pflicht, viele Händler fragen trotzdem danach. Nach mehr als einem Jahr Besitz ist der Gewinn privat steuerfrei (§ 23 EStG). Den Ablauf Schritt für Schritt beschreibt <a href="/gold-verkaufen/">Gold verkaufen</a>.</p>`
      }
    ],
    faq: [
      ['Was kosten 100 g Gold?', 'Der Börsenwert ist der Goldpreis je Gramm mal 100. Bei 110 € je Gramm sind das 11.000 €. Ein 100-g-Barren kostet beim Händler etwas mehr.'],
      ['Wie viele Unzen sind 100 g Gold?', '3,215 Feinunzen. Eine Feinunze wiegt 31,1035 g.'],
      ['Ist ein 100-g-Barren günstiger als zehn 10-g-Barren?', 'Ja, beim Kauf. Das Aufgeld je Gramm ist beim großen Barren geringer. Zehn kleine Barren lassen sich dafür einzeln verkaufen.'],
      ['Was zahlt ein Händler für einen 100-g-Goldbarren?', 'Je nach Händler 97 bis 99,5 % des Börsenwerts. Bei 110 € je Gramm wären das 10.670 bis 10.945 €.']
    ]
  },
  {
    slug: 'goldankauf-rechner',
    nav: 'Goldankauf',
    inNav: false,
    tile: 'Was zahlt der Ankäufer?',
    keywords: 'goldankauf rechner 9.900 (KD 14) · goldankauf preise 4.400 · goldankauf 18.100 (KD 65)',
    title: 'Goldankauf-Rechner: Was zahlt der Ankäufer für mein Gold?',
    description: 'Goldankauf-Rechner: Was zahlen Ankäufer für Ihr Gold? Materialwert, Ankaufsspanne und so kalkulieren Goldankäufer ihren Preis.',
    h1: 'Goldankauf-Rechner: Was zahlt der Ankäufer für mein Gold?',
    intro: 'Ein Gramm 585er Gold enthält 0,585 g Feingold. Davon zahlt der Ankäufer einen Teil, bei Schmuck und Altgold zwischen 78 und 93 %. Der Rechner nennt Materialwert und Ankaufsspanne für Ihr Gewicht.',
    calc: { type: 'gold', preset: '585', weight: 20 },
    sections: [
      {
        h: 'So kalkulieren Goldankäufer',
        html: `<p>Ausgangspunkt ist immer der <strong>Materialwert</strong>: Gewicht × Feingehalt × <a href="/goldpreis-pro-gramm/">Goldpreis pro Gramm</a>. Davon ziehen Ankäufer ihre Kosten ab:</p>
<ul>
<li><strong>Prüfung</strong> des Feingehalts, zum Beispiel per Röntgenfluoreszenz,</li>
<li><strong>Scheidung</strong> in einer Scheideanstalt, bei der Gold von anderen Metallen getrennt wird,</li>
<li><strong>Versand und Versicherung</strong> beim Ankauf per Post,</li>
<li>die eigene <strong>Marge</strong>.</li>
</ul>
<p>Für Altgold und Schmuck liegt die Auszahlung bei 78 bis 93 % des Materialwerts (Annahmen: <a href="/so-rechnen-wir/">So rechnen wir</a>). Bei <a href="/goldmuenzen-wert/">Goldmünzen</a> und Barren liegt der Ankaufspreis näher am Goldpreis. Der Rechner zeigt darum eine Spanne statt einer einzigen Zahl.</p>`
      },
      {
        h: 'Tipps für den Goldankauf',
        html: `<p>Den kompletten Ablauf mit allen Ankäufer-Arten finden Sie unter <a href="/gold-verkaufen/">Gold verkaufen</a>.</p>
<ul>
<li><strong>Vorher rechnen:</strong> Mit dem Materialwert aus diesem Rechner erkennen Sie sofort, ob ein Angebot fair ist.</li>
<li><strong>Nach Feingehalt sortieren:</strong> Legen Sie 333er, 585er und 750er Gold getrennt. Gemischte Posten werden oft zum niedrigsten Feingehalt bewertet.</li>
<li><strong>Münzen und Barren separat anbieten:</strong> Sie werden nah am Goldwert angekauft und sollten nicht im Schmuckposten verschwinden.</li>
<li><strong>Sammlerwert prüfen:</strong> Markenschmuck, Antikes und seltene Münzen können mehr wert sein als ihr Gold.</li>
<li><strong>Mehrere Angebote einholen:</strong> Die Unterschiede zwischen Ankäufern sind groß. Prüfen Sie, ob der Anbieter seinen Preis vorab nennt und die Ware bei Ablehnung kostenlos zurückschickt.</li>
<li><strong>Ausweis bereithalten:</strong> Ankäufer lassen sich in der Regel den Ausweis zeigen; bei Barzahlungen ab 2.000 € schreibt das Geldwäschegesetz es vor.</li>
</ul>`
      },
      {
        h: 'Ankauf per Post oder im Laden?',
        html: `<p>Beim <strong>Postankauf</strong> schicken Sie Ihr Gold versichert ein, es wird im Labor geprüft und Sie erhalten ein Angebot. Das ist bequem und oft günstig, weil Online-Ankäufer weniger Ladenkosten haben. Im <strong>Ladengeschäft</strong> sehen Sie die Prüfung direkt und erhalten das Geld sofort.</p>`
      }
    ],
    faq: [
      ['Wie viel Prozent vom Goldpreis zahlen Ankäufer?', 'Das ist von Händler zu Händler verschieden und hängt vom Feingehalt ab. Für Schmuck und Altgold sind es 78 bis 93 % des Materialwerts, für Münzen und Barren mehr. Bei einem Materialwert von 1.000 € wären das 780 bis 930 € (Beispiel).'],
      ['Ist der Goldankauf-Rechner ein verbindliches Angebot?', 'Nein. Wir kaufen kein Gold an. Der Rechner hilft Ihnen, Angebote von Ankäufern einzuordnen.'],
      ['Muss ich beim Goldankauf Steuern zahlen?', 'Nach mehr als einem Jahr Haltedauer ist der Verkauf für Privatpersonen in der Regel steuerfrei. Die Einzelheiten stehen unter „Gold verkaufen“.']
    ]
  },
  {
    slug: 'gold-verkaufen',
    nav: 'Gold verkaufen',
    tile: 'Ablauf, Preise, Tipps',
    keywords: 'gold verkaufen 49.500 (KD 14) · gold verkaufen rechner 8.100 (KD 33) · gold verkaufen preis 8.100 (KD 47) · gold verkauf 2.400 · wo kann man gold verkaufen 720 (KD 40) · wo am besten gold verkaufen 590 (KD 38) · gold verkaufen online 1.000',
    title: 'Gold verkaufen: so bekommen Sie einen fairen Preis',
    description: 'Gold verkaufen ohne Verlust: Wert vorher berechnen, Ankäufer vergleichen, Fallen vermeiden. Mit Goldrechner, Ablauf in 5 Schritten und Steuer-Tipps.',
    h1: 'Gold verkaufen: so bekommen Sie einen fairen Preis',
    intro: 'Rechnen Sie vor dem Verkauf den Materialwert aus: Gewicht × Feingehalt × Goldpreis pro Gramm. Mit zwei bis drei Angeboten vom selben Tag erkennen Sie, ob ein Preis fair ist.',
    calc: { type: 'gold', preset: '750', weight: 10 },
    sections: [
      {
        h: 'Gold verkaufen in 5 Schritten',
        html: `<ol>
<li><strong>Sortieren:</strong> Legen Sie Schmuck nach Stempel getrennt (333, 585, 750). Münzen und Barren kommen extra, Zahngold ebenfalls.</li>
<li><strong>Wiegen:</strong> Eine Küchen- oder Briefwaage genügt. Große Steine und Uhrwerke möglichst herausrechnen.</li>
<li><strong>Wert berechnen:</strong> Der Rechner oben zeigt Materialwert und Ankaufsspanne. Für einen gemischten Posten nutzen Sie den <a href="/altgold-verkaufen/">Altgold-Rechner für mehrere Stücke</a>.</li>
<li><strong>Angebote vergleichen:</strong> Holen Sie mindestens zwei bis drei Angebote ein, am besten am selben Tag. Der Goldpreis ändert sich stündlich.</li>
<li><strong>Verkaufen mit Beleg:</strong> Lassen Sie sich Gewicht, Feingehalt und Preis je Gramm schriftlich geben.</li>
</ol>`
      },
      {
        h: 'Wo kann man Gold verkaufen?',
        html: `<div class="table-wrap"><table><thead><tr><th>Ankäufer</th><th>Vorteile</th><th>Worauf achten</th></tr></thead><tbody>
<tr><td>Goldankauf im Ladengeschäft</td><td>Prüfung vor Ort, Geld sofort</td><td>Preis je Gramm und Feingehalt vorher erfragen</td></tr>
<tr><td>Online-Ankauf per Post</td><td>Oft gute Preise, bequem</td><td>Versicherter Versand, kostenlose Rücksendung bei Ablehnung</td></tr>
<tr><td>Scheideanstalt</td><td>Genaue Analyse, auch Zahngold und Platin</td><td>Für kleine Mengen manchmal Mindestgebühren</td></tr>
<tr><td>Juwelier oder Goldschmied</td><td>Kann Schmuck- und Markenwert einschätzen</td><td>Ankaufspreise sehr unterschiedlich</td></tr>
<tr><td>Münzhändler</td><td>Richtiger Ort für Goldmünzen und Barren</td><td>Sammlerwert seltener Münzen gesondert prüfen lassen</td></tr>
</tbody></table></div>
<p>Vorsicht bei Haustür-Ankäufern, „Goldpartys“ und mobilen Ankaufsständen: Dort fehlt oft die Zeit, Angebote zu vergleichen.</p>`
      },
      {
        h: 'Welcher Preis ist beim Goldverkauf fair?',
        html: `<p>Ausgangspunkt ist der <strong>Materialwert</strong>: Gewicht × Feingehalt × <a href="/goldpreis-pro-gramm/">Goldpreis pro Gramm</a>. Ankäufer zahlen davon einen Teil, weil sie das Gold prüfen, einschmelzen und scheiden lassen. Die Unterschiede zwischen Anbietern sind groß. Wie Ankäufer im Detail kalkulieren und wie viel Prozent sie üblicherweise zahlen, zeigt der <a href="/goldankauf-rechner/">Goldankauf-Rechner</a>.</p>
<p>Ein Angebot sollte Feingehalt, Gewicht und Preis je Gramm nennen. Steht nur ein Gesamtbetrag darin, fragen Sie nach.</p>`
      },
      {
        h: 'Nicht alles einschmelzen lassen',
        html: `<p>Markenschmuck, Antikes, Schmuck mit größeren Steinen und seltene Münzen können mehr wert sein als ihr Gold. Lassen Sie solche Stücke vorher von einem Juwelier oder Münzhändler einschätzen. Mehr dazu unter <a href="/schmuck-verkaufen/">Schmuck verkaufen</a> und <a href="/goldmuenzen-wert/">Goldmünzen Wert</a>. Für Zahngold gibt es einen eigenen <a href="/zahngold-wert/">Zahngold-Rechner</a>, für Silber die Seite <a href="/silber-verkaufen/">Silber verkaufen</a>. Wer Gold aus einem Nachlass verkauft, findet Checkliste und Steuerhinweise unter <a href="/gold-geerbt-ohne-nachweis/">Gold geerbt</a>.</p>`
      }
    ],
    faq: [
      ['Wo verkaufe ich Gold am besten?', 'Dort, wo Sie den Preis je Gramm und Feingehalt vorher erfahren und mehrere Angebote vergleichen können, im Ladengeschäft oder online per Post. Für Goldmünzen und Barren ist ein Münzhändler oft die beste Wahl, für Zahngold eine Scheideanstalt.'],
      ['Wie viel bekomme ich für 1 Gramm Gold beim Verkauf?', 'Das hängt vom Feingehalt ab. Ein Gramm 585er Gold enthält 0,585 g Feingold. Bei einem Goldpreis von 110 € je Gramm Feingold (Beispiel) sind das 64,35 € Materialwert. Ankäufer zahlen davon 78 bis 93 %, also 50,19 bis 59,85 €.'],
      ['Muss ich Steuern zahlen, wenn ich Gold verkaufe?', 'Für Privatpersonen ist der Verkauf von physischem Gold in Deutschland nach einer Haltedauer von mehr als einem Jahr steuerfrei (§ 23 EStG). Bei kürzerer Haltedauer ist ein Gewinn steuerpflichtig, sofern alle privaten Veräußerungsgewinne des Jahres die Freigrenze von 1.000 € erreichen. Geerbtes Gold übernimmt die Haltedauer des Erblassers. Im Zweifel fragen Sie eine Steuerberatung.'],
      ['Brauche ich beim Goldverkauf einen Ausweis?', 'Ankäufer verlangen in der Regel einen Ausweis. Bei Barzahlungen ab 2.000 € ist die Prüfung der Identität nach dem Geldwäschegesetz vorgeschrieben.'],
      ['Ist es sicher, Gold online zu verkaufen?', 'Ja, wenn der Anbieter versichert versendet, im Labor nachvollziehbar prüft, vor der Auszahlung ein schriftliches Angebot macht und bei Ablehnung kostenlos zurückschickt.']
    ]
  },
  {
    slug: 'schmuck-verkaufen',
    nav: 'Schmuck verkaufen',
    inNav: false,
    tile: 'Ketten, Ringe, Armbänder',
    keywords: 'goldschmuck verkaufen 3.600 (KD 41) · schmuck verkaufen 1.900 (KD 13) · goldkette verkaufen · goldring verkaufen · wo verkaufe ich am besten goldschmuck 590 (KD 22) · verkauf von goldschmuck preis 320',
    title: 'Goldschmuck verkaufen: Was ist mein Schmuck wert?',
    description: 'Goldschmuck verkaufen: Goldkette, Ring oder Armband bewerten, Steine und Markenwert richtig einschätzen und den passenden Ankäufer finden. Mit Goldrechner.',
    h1: 'Goldschmuck verkaufen: Was ist mein Schmuck wert?',
    intro: 'Ein Ring mit 4 g aus 585er Gold enthält 2,34 g Feingold. Der Rechner nennt den Goldwert von Kette, Ring oder Armband nach Gewicht und Stempel, darunter steht, wann ein Stück mehr wert ist als sein Gold.',
    calc: { type: 'gold', preset: '585', weight: 15 },
    sections: [
      {
        h: 'Goldwert oder Schmuckwert?',
        html: `<p>Beim Ankauf zählt meist nur das Gold: Der Schmuck wird eingeschmolzen, bezahlt wird der <strong>Materialwert</strong> abzüglich der Kosten des Ankäufers. Für defekte, unmoderne oder einfache Stücke ist das der übliche Preis.</p>
<p>Anders bei <strong>Markenschmuck, Antikem und Designerstücken</strong>: Hier kann der Wiederverkaufswert deutlich über dem Goldwert liegen. Solche Stücke sollten Sie bei einem Juwelier, einem Auktionshaus oder im Gebrauchtschmuck-Handel anbieten, statt sie einschmelzen zu lassen.</p>`
      },
      {
        h: 'Goldkette verkaufen',
        html: `<p>Den Stempel finden Sie meist am Verschluss oder an einem kleinen Plättchen daneben. Ketten wiegen je nach Machart sehr unterschiedlich: Hohl gearbeitete Ketten sehen schwer aus, enthalten aber wenig Gold. Wiegen Sie die Kette immer und rechnen Sie mit dem tatsächlichen Gewicht.</p>`
      },
      {
        h: 'Goldring verkaufen',
        html: `<p>Bei Ringen steht der Stempel innen in der Schiene. Ein schmaler Ring wiegt oft 2 bis 4 g, ein breiter Ehering 5 bis 10 g und mehr. Was ein Ring mit 585er Gold wert ist, zeigt auch die Seite <a href="/585-gold-wert/">585 Gold Wert</a>. Sitzen Steine im Ring, ziehen Sie deren Gewicht grob ab. Ist der Stempel unklar, hilft der <a href="/gold-stempel-bedeutung/">Stempel-Entschlüssler</a>.</p>`
      },
      {
        h: 'Schmuck mit Steinen',
        html: `<p>Kleine Steine und Zirkonia werden beim Goldankauf in der Regel nicht bezahlt. Größere Diamanten oder Farbsteine können dagegen viel wert sein. Lassen Sie sie vor dem Verkauf von einem Juwelier oder Gemmologen prüfen und gegebenenfalls ausfassen.</p>`
      },
      {
        h: 'Vergoldet ist nicht Gold',
        html: `<p>Stempel wie <strong>GP</strong> (gold plated), <strong>GF</strong> (gold filled), <strong>RG</strong> (rolled gold), „vergoldet“ oder „Doublé“ bedeuten: Das Stück ist nur mit Gold überzogen: galvanisch hauchdünn (vergoldet, GP) oder als aufgewalzte Schicht (GF, RG, Doublé). Der Goldanteil ist dann sehr gering. Echtes Gold trägt in Deutschland meist einen Feingehalt wie 333, 585 oder 750.</p>
<p>Steht auf goldfarbenem Schmuck <strong>925</strong> oder <strong>800</strong>, ist es vergoldetes Silber. Bewerten Sie es mit dem <a href="/silberrechner/">Silberrechner</a>.</p>
<p>Wie Sie beim Verkauf vorgehen und welche Ankäufer es gibt, steht unter <a href="/gold-verkaufen/">Gold verkaufen</a>. Mehrere Stücke mit unterschiedlichem Stempel rechnen Sie mit dem <a href="/altgold-verkaufen/">Altgold-Rechner</a> zusammen.</p>`
      }
    ],
    faq: [
      ['Wo verkaufe ich am besten Goldschmuck?', 'Einfachen oder defekten Goldschmuck bei einem Goldankauf im Laden oder online, nachdem Sie mehrere Angebote verglichen haben. Markenschmuck und Antikes eher beim Juwelier, Auktionshaus oder im Gebrauchtschmuck-Handel, weil dort der Schmuckwert zählt.'],
      ['Was ist eine Goldkette wert?', 'Das ergibt sich aus Gewicht und Feingehalt. Eine 585er Kette mit 10 g enthält 5,85 g Feingold. Bei einem Goldpreis von 110 € je Gramm (Beispiel) sind das 643,50 € Materialwert, davon zahlt der Ankäufer einen Teil.'],
      ['Wie erkenne ich echten Goldschmuck?', 'Am Feingehaltsstempel wie 333, 585 oder 750. Fehlt der Stempel oder steht dort GP, GF, RG oder Doublé, ist es meist kein massives Gold. Sicher ist nur eine Prüfung beim Ankäufer oder Goldschmied.'],
      ['Bekomme ich für die Steine im Schmuck Geld?', 'Für kleine Steine und Zirkonia meist nicht. Größere Diamanten und Farbsteine sollten Sie vor dem Verkauf gesondert schätzen lassen.']
    ]
  },
  {
    slug: 'altgold-verkaufen',
    nav: 'Altgold verkaufen',
    inNav: false,
    tile: 'Rechner für mehrere Stücke',
    keywords: 'altgold verkaufen 2.900 (KD 37) · altgold 880 (KD 22) · altgold rechner 480 · altgold ankauf · altgold schmuck verkaufen 90',
    title: 'Altgold verkaufen: Altgold-Rechner für mehrere Stücke',
    description: 'Altgold verkaufen: Mit dem Altgold-Rechner mehrere Stücke mit unterschiedlichem Stempel zusammenrechnen und sehen, was Ankäufer dafür zahlen.',
    h1: 'Altgold verkaufen: Was ist mein Altgold wert?',
    intro: 'Altgold besteht selten aus nur einem Feingehalt: Ein Posten mischt oft 333er, 585er und 750er Stücke. Tragen Sie jedes Stück mit Gewicht und Stempel ein, der Rechner addiert die Werte zu einer Summe mit Ankaufsspanne.',
    calc: { type: 'mix' },
    sections: [
      {
        h: 'Was zählt als Altgold?',
        html: `<p>Altgold ist alles Gold, das nicht mehr getragen oder gebraucht wird: defekte Ketten, einzelne Ohrringe, alte Ringe, verbogene Armbänder, Bruchgold. Beim Ankauf wird es eingeschmolzen, bezahlt wird der Goldanteil. Zahngold hat einen eigenen <a href="/zahngold-wert/">Zahngold-Rechner</a>, Münzen den <a href="/goldmuenzen-wert/">Goldmünzen-Rechner</a>.</p>`
      },
      {
        h: 'Altgold richtig sortieren',
        html: `<p>Sortieren Sie Ihr Altgold vor dem Verkauf nach Stempel: 333, 585 und 750 getrennt. Wird ein gemischter Posten ungeprüft angekauft, wird er oft zum niedrigsten Feingehalt bewertet, und Sie verschenken Geld. Stücke ohne erkennbaren Stempel legen Sie extra. Der Ankäufer prüft sie, zum Beispiel per Röntgenfluoreszenz.</p>`
      },
      {
        h: 'So viel zahlen Ankäufer für Altgold',
        html: `<p>Grundlage ist der Materialwert: Gewicht × Feingehalt × <a href="/goldpreis-pro-gramm/">Goldpreis pro Gramm</a>. Ankäufer ziehen davon Kosten für Prüfung, Scheidung und ihre Marge ab, der Rechner zeigt dafür eine Spanne. Wie die Kalkulation im Detail aussieht, erklärt der <a href="/goldankauf-rechner/">Goldankauf-Rechner</a>; den Ablauf beim Verkauf finden Sie unter <a href="/gold-verkaufen/">Gold verkaufen</a>.</p>`
      }
    ],
    faq: [
      ['Was ist Altgold wert?', 'So viel wie das enthaltene Feingold: Gewicht × Feingehalt × Goldpreis pro Gramm. Ankäufer zahlen davon einen Teil. Bei 110 € je Gramm Feingold (Beispiel) sind 10 g 585er Altgold 643,50 € Materialwert.'],
      ['Wie viel bekomme ich für 1 Gramm Altgold?', 'Ein Gramm 585er Altgold enthält 0,585 g Feingold, ein Gramm 333er Altgold 0,333 g. Davon zahlen Ankäufer je nach Anbieter einen Teil des aktuellen Goldpreises.'],
      ['Lohnt es sich, kleine Mengen Altgold zu verkaufen?', 'Ja. Schon 5 g 585er Gold enthalten 2,925 g Feingold, bei 110 € je Gramm (Beispiel) sind das 321,75 €. Achten Sie bei kleinen Mengen auf Mindestgebühren und Versandkosten des Ankäufers.'],
      ['Kann ich Zahngold zusammen mit Altgold verkaufen?', 'Viele Ankäufer nehmen beides an, bewerten Zahngold aber getrennt, weil die Legierungen anders sind. Geben Sie es separat an.']
    ]
  },
  {
    slug: '333-gold-wert',
    nav: '333er Gold',
    inNav: false,
    tile: '8 Karat · 33,3 % Gold',
    keywords: '333 gold preis 14.800 (KD 0) · 333 gold wert 2.900 (KD 0) · goldpreis 333 pro gramm 1.000 · 333 gold rechner 40 · 333 gold preis pro gramm 70 · 8 karat gold wert 20 (DataForSEO 12/2026)',
    title: '333 Gold Preis pro Gramm heute: 8 Karat berechnen',
    description: 'Aktueller 333 Gold Preis pro Gramm in Euro für 8 Karat Gold. Rechner mit Werten nach Gewicht und Ankaufs-Richtwert für Ketten, Ringe und Armbänder.',
    h1: '333 Gold: Was ist 8 Karat Gold pro Gramm wert?',
    intro: 'In 333er Gold steckt ein Drittel Feingold, 1 Gramm ist heute {goldq333} wert. Den Stempel tragen vor allem ältere Alltagsketten, Armbänder und Schmuck aus DDR-Produktion.',
    calc: { type: 'gold', preset: '333', weight: 10 },
    example: { fineness: '333', metal: 'gold' },
    sections: [
      {
        h: 'Goldpreis 333 pro Gramm heute',
        html: `<p>Heute bringt ein Gramm 333er Gold als Material <strong data-price="goldq333">–</strong>, gerechnet als <a href="/goldpreis-pro-gramm/">Feingoldpreis pro Gramm</a> mal 0,333. Ankäufer zahlen ${band('goldLow')} davon, das sind <span data-price="goldq260">–</span> bis <span data-price="goldq310">–</span> je Gramm.</p>
<p>Zum Vergleich: Ein Gramm <a href="/585-gold-wert/">585er Gold</a> enthält 1,76-mal so viel Feingold.</p>`
      },
      {
        h: 'Woher 333er Gold kommt',
        html: `<p>333 ist in Deutschland ein zulässiger Feingehalt für Gold. Andere Länder setzen die Grenze höher: In Großbritannien beginnt Gold bei 9 Karat (<a href="/375-gold-wert/">375</a>), in den USA bei 10 Karat (417). Viel 333er Schmuck stammt deshalb aus Deutschland, ein großer Teil aus der DDR.</p>
<p>Zwei Drittel der Legierung sind Silber und Kupfer. Das macht sie hart und günstig, daher wurde sie gern für Gliederketten und Armbänder genommen, die täglich getragen werden. Der hohe Kupferanteil lässt 333er Gold mit den Jahren dunkler werden. Am Goldgehalt ändert die Verfärbung nichts.</p>`
      },
      {
        h: 'Lohnt sich der Verkauf von 333er Gold?',
        html: `<p>Bei kleinen Mengen kommt wenig zusammen. Eine Kette mit 8 g enthält 2,66 g Feingold, ihr Materialwert liegt heute bei <span data-price="goldq2664">–</span>. Die übliche Ankaufsspanne ist dieselbe wie bei 585er Gold, der Betrag bleibt aber klein.</p>
<p>Wiegen Sie 333er Stücke getrennt und nennen Sie dem Ankäufer beide Posten einzeln. Wird alles zusammen gewogen, rechnen manche Händler den ganzen Posten zum niedrigsten Feingehalt ab. Für gemischte Stücke gibt es den <a href="/altgold-verkaufen/">Altgold-Rechner für mehrere Stücke</a>.</p>`
      },
      {
        h: 'Ist 333er Gold echtes Gold?',
        html: `<p>Ja, eine Goldlegierung mit 33,3 % Feingold. Davon zu unterscheiden sind Stücke mit Stempeln wie „Doublé“, „GF“ (gold filled) oder „vergoldet“: Dort liegt nur eine dünne Goldschicht auf Messing oder Silber, Ankäufer zahlen dafür wenig bis nichts. Was die übrigen Zahlen und Zeichen bedeuten, steht unter <a href="/gold-stempel-bedeutung/">Goldstempel</a>.</p>`
      }
    ],
    faq: [
      ['Was ist 1 Gramm 333er Gold wert?', 'Bei einem Feingoldpreis von 110 € je Gramm sind es 36,63 €. Ankäufer zahlen dafür etwa 28,57 bis 34,07 €.'],
      ['Wie viel Karat hat 333er Gold?', '8 Karat: 8 von 24 Teilen sind Gold. In Großbritannien beginnt Schmuckgold erst bei 9 Karat (375), in den USA bei 10 Karat.'],
      ['Was ist ein 333er Goldarmband mit 6 g wert?', 'Es enthält rund 2 g Feingold. Bei 110 € je Gramm Feingold sind das knapp 220 € Materialwert, beim Ankauf etwa 171 bis 204 €.'],
      ['Warum wird 333er Gold dunkel?', 'Zwei Drittel der Legierung sind Silber und Kupfer, und beide reagieren mit Luft und Haut. Die Verfärbung sitzt nur an der Oberfläche und senkt den Goldwert nicht.']
    ]
  },
  {
    slug: '375-gold-wert',
    nav: '375er Gold',
    inNav: false,
    tile: '9 Karat · 37,5 % Gold',
    keywords: '375 gold 3.600 · 375 gold wert 1.300 · 375 gold preis 880 · 9 karat gold 880 · 9 karat gold wert 210 (DataForSEO 12/2026)',
    title: '375 Gold Preis pro Gramm heute: 9 Karat berechnen',
    description: 'Was ist 375er Gold (9 Karat) wert? Aktueller Preis pro Gramm in Euro, Rechner mit Ankaufs-Richtwert und Punzen auf Schmuck aus England.',
    h1: '375 Gold: Was ist 9 Karat Gold heute wert?',
    intro: '375er Gold enthält 37,5 % Feingold und entspricht 9 Karat, 1 Gramm ist heute {goldq375} wert. Der Stempel ist typisch für Schmuck aus Großbritannien und Irland.',
    calc: { type: 'gold', preset: '375', weight: 10 },
    example: { fineness: '375', metal: 'gold' },
    sections: [
      {
        h: 'Goldpreis 375 pro Gramm',
        html: `<p>Ein Gramm 375er Gold hat heute einen Materialwert von <strong data-price="goldq375">–</strong>, gerechnet als <a href="/goldpreis-pro-gramm/">Feingoldpreis pro Gramm</a> mal 0,375. Ankäufer zahlen ${band('goldLow')} davon, also <span data-price="goldq293">–</span> bis <span data-price="goldq349">–</span> je Gramm.</p>
<p>Gegenüber <a href="/333-gold-wert/">333er Gold</a> enthält jedes Gramm 12,6 % mehr Feingold.</p>`
      },
      {
        h: 'Schmuck aus England: Stempel und Punzen',
        html: `<p>In Großbritannien ist 9 Karat der niedrigste Feingehalt, der als Gold verkauft werden darf. Britischer Schmuck trägt eine amtliche Punze aus mehreren Zeichen: die Zahl 375 (oft zusätzlich „9ct“ als Herstellerstempel), das Zeichen des Prüfamts und oft einen Buchstaben für das Jahr. Die Prüfämter sind am Zeichen zu erkennen: Anker für Birmingham, Leopardenkopf für London, Rose für Sheffield, Burg für Edinburgh. Bis 1998 stand bei Gold zusätzlich eine Krone.</p>
<p>Ein Ring mit 4 g 375er Gold enthält 1,5 g Feingold und ist heute <span data-price="goldq1500">–</span> wert.</p>`
      },
      {
        h: '375er Gold verkaufen',
        html: `<p>In deutschen Ankaufslisten fehlt 375 manchmal. Fragen Sie dann ausdrücklich nach dem Preis für 9 Karat, sonst kann es zum Preis für 333er Gold abgerechnet werden. Mehrere Stücke mit verschiedenen Stempeln rechnet der <a href="/altgold-verkaufen/">Altgold-Rechner</a> zusammen.</p>`
      }
    ],
    faq: [
      ['Was ist 1 Gramm 375er Gold wert?', 'Bei 110 € je Gramm Feingold sind es 41,25 €, beim Ankauf etwa 32 bis 38 €.'],
      ['Ist 9 Karat Gold echtes Gold?', 'Ja. 9 Karat ist in Großbritannien der niedrigste Feingehalt, der als Gold verkauft werden darf. 37,5 % der Legierung sind Feingold.'],
      ['Wie viel Karat hat 375er Gold?', '9 Karat: 9 von 24 Teilen sind Gold, genau 37,5 %.']
    ]
  },
  {
    slug: '585-gold-wert',
    nav: '585er Gold',
    tile: '14 Karat · 58,5 % Gold',
    keywords: '585 gold preis 22.200 (KD 13) · goldpreis aktuell 585 rechner 9.900 · goldpreis 585 aktuell rechner 9.900 · 585 gold wert 5.400 (KD 13) · 14k gold 1.600 · 14 karat gold wert 1.600 · goldpreis 585 pro gramm 1.300 · 585 gold rechner 480 (DataForSEO 12/2026)',
    title: '585 Gold Preis pro Gramm heute: Rechner für 14 Karat',
    description: 'Aktueller 585 Gold Preis pro Gramm in Euro, stündlich aktualisiert. Rechner für Ringe, Ketten und Armbänder aus 14 Karat Gold mit Ankaufs-Richtwert.',
    h1: '585 Gold Preis: Was ist 14 Karat Gold heute wert?',
    intro: '1 Gramm 585er Gold enthält 0,585 g Feingold und ist heute {goldq585} wert. Der Rechner gilt für Gelb-, Rot- und Weißgold mit dem Stempel 585 oder 14K.',
    calc: { type: 'gold', preset: '585', weight: 10 },
    example: { fineness: '585', metal: 'gold' },
    sections: [
      {
        h: 'Goldpreis 585 aktuell: Preis pro Gramm',
        html: `<p>Ein Gramm 585er Gold hat heute einen Materialwert von <strong data-price="goldq585">–</strong>. Das ist der <a href="/goldpreis-pro-gramm/">Goldpreis pro Gramm</a> für Feingold mal 0,585. Ankäufer zahlen für Schmuck ${band('goldMid')} davon, also <span data-price="goldq456">–</span> bis <span data-price="goldq544">–</span> je Gramm.</p>`
      },
      {
        h: 'Was ist ein 585er Goldring wert?',
        html: `<p>Trauringe werden in Deutschland häufig aus 585er Gold gefertigt. Ein schmaler Damenring wiegt 3 bis 4 g, ein breiter Herrenring 6 bis 8 g. Ein Ring mit 5 g enthält 2,93 g Feingold und ist heute <span data-price="goldq2925">–</span> wert.</p>
<p>Kleine Brillanten verändern das Gewicht kaum: Ein Stein mit 0,1 Karat wiegt 0,02 g. Große Steine, Perlen oder Uhrwerke wiegt der Ankäufer heraus oder zieht sie ab. Gravuren und Kratzer spielen beim Materialwert keine Rolle.</p>`
      },
      {
        h: 'Stempel 585, 14K, 583: so erkennen Sie 14 Karat',
        html: `<p>Der deutsche Stempel 585 garantiert 58,5 % Gold. Amerikanischer und asiatischer Schmuck trägt stattdessen <strong>14K</strong> oder <strong>14 kt</strong>, rechnerisch 58,3 %. Schmuck aus der Sowjetunion ist oft mit <strong>583</strong> gestempelt. Für alle drei können Sie im Rechner 585 wählen.</p>
<p>Vorsicht bei Zusätzen: „14K GF“ steht für gold filled, „14K GP“ für vergoldet. Darunter liegt unedles Metall mit einer dünnen Goldschicht. 18 Karat rechnen Sie mit dem <a href="/750-gold-wert/">Rechner für 750er Gold</a>.</p>`
      },
      {
        h: 'Gelbgold, Rotgold, Weißgold: gleicher Goldwert',
        html: `<p>Die Farbe kommt von den übrigen 41,5 % der Legierung. Mehr Kupfer ergibt Rotgold, mehr Silber Gelbgold, Palladium oder Nickel Weißgold. Der Goldanteil bleibt bei allen gleich, 585er Weißgold ist also genauso viel Gold wert wie 585er Gelbgold. Für palladiumhaltiges Weißgold zahlen einzelne Ankäufer einen kleinen Zuschlag.</p>`
      },
      {
        h: '585er Gold im Rechner bewerten',
        html: `<ol>
<li><strong>Wiegen:</strong> Eine Briefwaage mit 0,1 g Teilung reicht. Steine und Fremdteile wie Stahlfedern im Verschluss grob abziehen.</li>
<li><strong>Stempel prüfen:</strong> Er steht innen im Ring, am Verschluss der Kette oder an der Öse. Eine Lupe hilft.</li>
<li><strong>Eingeben:</strong> Gewicht oben eintragen, 585 ist schon gewählt. Stücke mit anderem Stempel rechnen Sie im <a href="/altgold-verkaufen/">Altgold-Rechner</a> zusammen.</li>
</ol>`
      }
    ],
    faq: [
      ['Was ist 585 Gold wert?', 'Bei einem Feingoldpreis von 110 € je Gramm ist ein Gramm 585er Gold 64,35 € wert. 10 g Schmuck kommen damit auf 643,50 € Materialwert, ein Ankäufer zahlt davon 78 bis 93 %, also rund 502 bis 598 €.'],
      ['Ist 14 Karat dasselbe wie 585er Gold?', 'Praktisch ja. 14 Karat sind 14 von 24 Teilen Gold, also 58,3 %. Der deutsche Stempel 585 legt 58,5 % fest. Für den Wert rechnen Sie beide gleich.'],
      ['Wie viel ist ein 585er Goldring mit 5 g wert?', 'Der Ring enthält 2,93 g Feingold. Bei 110 € je Gramm Feingold sind das 321,75 € Materialwert, beim Ankauf je nach Händler etwa 251 bis 299 €.'],
      ['Was ist ein 585er Goldarmband wert?', 'Gliederarmbänder aus 585er Gold wiegen meist 5 bis 15 g. Ein Armband mit 12 g enthält 7,02 g Feingold, bei 110 € je Gramm also 772,20 € Materialwert.'],
      ['Ist 585er Weißgold weniger wert als Gelbgold?', 'Nein. Beide enthalten 58,5 % Gold. Die weiße Rhodiumschicht vieler Weißgoldringe wiegt nur Bruchteile eines Gramms und zählt nicht.']
    ]
  },
  {
    slug: '750-gold-wert',
    nav: '750er Gold',
    tile: '18 Karat · 75 % Gold',
    keywords: '750 gold preis 12.100 (KD 1) · goldpreis 750 aktuell 3.600 · 750 gold wert 2.400 (KD 0) · 750 goldpreis pro gramm 1.900 · goldpreis 750 gold 1.000 · 18k gold preis 1.000 · 18 karat gold wert 480 · weißgold wert 480 (DataForSEO 12/2026)',
    title: '750 Gold Preis pro Gramm heute: 18 Karat berechnen',
    description: 'Aktueller 750 Gold Preis pro Gramm in Euro für 18 Karat Gelb- und Weißgold. Mit Rechner, Werten nach Gewicht und Ankaufs-Richtwert.',
    h1: '750 Gold Preis: Was ist 18 Karat Gold pro Gramm wert?',
    intro: '750er Gold besteht zu drei Vierteln aus Feingold, 1 Gramm ist heute {goldq750} wert. Goldene Uhrengehäuse, Brillantringe und Schmuck aus Italien tragen meist diesen Stempel.',
    calc: { type: 'gold', preset: '750', weight: 10 },
    example: { fineness: '750', metal: 'gold' },
    sections: [
      {
        h: 'Goldpreis 750 aktuell: Preis pro Gramm',
        html: `<p>Ein Gramm 750er Gold ist heute <strong data-price="goldq750">–</strong> wert, gerechnet als <a href="/goldpreis-pro-gramm/">Feingoldpreis pro Gramm</a> mal 0,75. Beim Verkauf von Schmuck zahlen Ankäufer ${band('goldMid')} davon: <span data-price="goldq585">–</span> bis <span data-price="goldq698">–</span> je Gramm.</p>
<p>Gegenüber <a href="/585-gold-wert/">585er Gold</a> steckt in jedem Gramm 28 % mehr Feingold. Eine Kette mit 20 g enthält 15 g Feingold statt 11,7 g bei 585er Gold.</p>`
      },
      {
        h: 'Uhren und Markenschmuck aus 18 Karat',
        html: `<p>Goldene Gehäuse von Schweizer Uhren sind meist aus 18 Karat Gold. Für den Materialwert zählt nur das Gold: Uhrwerk, Glas, Zifferblatt und ein Lederband werden nicht mitgewogen. Eine funktionierende Markenuhr ist als Uhr meist mehr wert als ihr Gehäuse als Altgold. Lassen Sie sie deshalb zuerst bei einem Uhrenhändler schätzen.</p>
<p>Dasselbe gilt für signierten Schmuck bekannter Juweliere. Für unsignierte Ketten, Ringe und Bruchgold gilt der Materialwert aus dem Rechner.</p>`
      },
      {
        h: 'Weißgold 750: gleicher Goldwert, andere Beimischung',
        html: `<p>Weißgold ist echtes Gold, legiert mit Palladium, Silber oder Nickel. Die meisten Stücke sind zusätzlich <strong>rhodiniert</strong>: Eine hauchdünne Rhodiumschicht macht sie strahlend weiß. 750er Weißgold enthält dieselben 75 % Gold wie Gelbgold und wird gleich bewertet. Weißgold gibt es auch als 585er Legierung, dann gilt der niedrigere Preis.</p>`
      },
      {
        h: 'Stempel 750, 18K und Adlerkopf: so erkennen Sie 18 Karat',
        html: `<p>Deutscher Schmuck trägt die Zahl <strong>750</strong>, englischer und amerikanischer <strong>18K</strong> oder <strong>18 ct</strong>. Italienischer Schmuck hat neben 750 oft ein Herstellerzeichen mit Stern, Nummer und Provinzkürzel, etwa „AR“ für Arezzo. In Frankreich steht für 18 Karat ein kleiner Adlerkopf als Punze.</p>
<p>Steht nur „18K GP“ oder „18K HGE“ auf dem Stück, ist es vergoldet. Mehr Stempel erklärt die Seite <a href="/gold-stempel-bedeutung/">Goldstempel</a>.</p>`
      }
    ],
    faq: [
      ['Was kostet 1 Gramm 750er Gold?', 'Der Materialwert ist der Feingoldpreis mal 0,75. Bei 110 € je Gramm Feingold sind das 82,50 €, beim Ankauf von Schmuck rund 64 bis 77 €.'],
      ['Ist 750er Gold 18 Karat?', 'Ja. 18 von 24 Teilen sind Gold, genau 75 %. Im Ausland steht dafür 18K oder 18 ct, in Frankreich ein Adlerkopf als Punze.'],
      ['Was ist eine 750er Goldkette mit 20 g wert?', '20 g enthalten 15 g Feingold. Bei 110 € je Gramm ergibt das 1.650 € Materialwert, Ankäufer zahlen davon rund 1.287 bis 1.535 €.'],
      ['Zahlt ein Ankäufer für eine 18-Karat-Uhr nur den Goldwert?', 'Ein Edelmetallankäufer ja, er wiegt nur das Gehäuse. Ein Uhrenhändler bewertet Marke, Modell und Zustand und zahlt für funktionierende Markenuhren meist deutlich mehr.']
    ]
  },
  {
    slug: '999-gold-wert',
    nav: '999er Feingold',
    inNav: false,
    tile: '24 Karat · 99,9 % Gold',
    keywords: 'goldpreis 999 8.100 (KD 21) · gold 999 preis 8.100 (KD 29) · 24 karat gold preis 4.400 (KD 15) · feingold preis 4.400 (KD 41) · feingold 1.600 · 24 karat gold wert · 999 gold (DataForSEO 12/2026)',
    title: '999 Gold Preis heute: 24 Karat Feingold pro Gramm',
    description: 'Aktueller Preis für 999er Feingold (24 Karat) pro Gramm in Euro. Rechner für Barren, Münzen und Feingoldschmuck mit Ankaufs-Richtwert.',
    h1: '999 Gold Preis: Was ist 24 Karat Feingold wert?',
    intro: '999er Gold ist nahezu reines Gold mit 24 Karat, 1 Gramm ist heute {goldq999} wert. Diesen Feingehalt oder mehr haben Barren, die meisten Anlagemünzen und Goldschmuck aus China.',
    calc: { type: 'gold', preset: '999', weight: 10 },
    example: { fineness: '999', metal: 'gold' },
    sections: [
      {
        h: 'Goldpreis 999 pro Gramm',
        html: `<p>Ein Gramm 999er Gold hat heute einen Materialwert von <strong data-price="goldq999">–</strong>. Barren tragen meist den Stempel 999,9, ihr Wert entspricht dem vollen <a href="/goldpreis-pro-gramm/">Goldpreis pro Gramm</a> von <span data-price="goldw1">–</span>.</p>
<p>Ankäufer zahlen für Feingold einen höheren Anteil als für Schmuckgold: für Barren ab 100 g bis 99,5 % des Börsenwerts, für Feingoldschmuck ${band('goldHigh')}.</p>`
      },
      {
        h: '999 oder 999,9: der Unterschied',
        html: `<p>999 bedeutet 99,9 % Gold, 999,9 („vier Neunen“) 99,99 %. Barren und Anlagemünzen wie <a href="/maple-leaf-gold-wert/">Maple Leaf</a> und <a href="/philharmoniker-gold-wert/">Wiener Philharmoniker</a> haben 999,9. Für den Wert ist der Abstand winzig: Bei einem Kilobarren macht er knapp 1 g aus.</p>
<p>Als umsatzsteuerfreies Anlagegold gelten in Deutschland Barren ab 995 Tausendstel (§ 25c UStG). Schmuck aus Feingold gehört nicht dazu, auf ihn fällt beim Kauf Umsatzsteuer an.</p>`
      },
      {
        h: 'Schmuck aus 24 Karat Gold',
        html: `<p>Reines Gold ist so weich, dass es sich mit dem Fingernagel ritzen lässt. In Deutschland ist Schmuck aus 999er Gold deshalb selten. In China und Hongkong ist er dagegen verbreitet, in Thailand hat Schmuckgold traditionell 96,5 %. Wer solchen Schmuck verkauft, sollte wissen: Stempel werden in Deutschland nicht amtlich geprüft, der Ankäufer misst den Gehalt deshalb selbst nach.</p>
<p>Andere hohe Feingehalte: <a href="/22-karat-gold-preis/">22 Karat (916)</a> für Krügerrand und indischen Schmuck, <a href="/21-karat-gold-preis/">21 Karat (875)</a> für Schmuck aus dem Nahen Osten.</p>`
      }
    ],
    faq: [
      ['Was kostet 1 Gramm 999er Gold?', 'Bei 110 € je Gramm Feingold sind es 109,89 € Materialwert. Barren mit 999,9 werden mit dem vollen Grammpreis bewertet.'],
      ['Ist 24 Karat Gold reines Gold?', 'Fast. 24 Karat stehen für mindestens 99,9 % Gold. Barren erreichen 99,99 %, mehr ist im Handel nicht üblich.'],
      ['Was ist der Unterschied zwischen Feingold und Gold?', 'Feingold hat mindestens 99,9 % Reinheit. Schmuckgold ist eine Legierung, 585er Gold enthält zum Beispiel 58,5 % Feingold.']
    ]
  },
  {
    slug: '21-karat-gold-preis',
    nav: '21 Karat Gold',
    inNav: false,
    keywords: '21 karat gold preis 3.600 (KD 21) · gold 21 karat preis 3.600 · arabisches gold 21 karat preis heute 880 · 875 gold',
    title: '21 Karat Gold Preis heute pro Gramm: 875er Gold berechnen',
    description: 'Was kostet 21 Karat Gold heute? Preis pro Gramm für 875er Gold nach aktuellem Kurs, Rechner für Ihr Gewicht und Hinweise zu arabischem Goldschmuck.',
    h1: '21 Karat Gold Preis: Was ist 875er Gold heute wert?',
    intro: '21 Karat Gold enthält 87,5 % Feingold und trägt den Stempel 875. Es steckt vor allem in arabischem und orientalischem Goldschmuck. Der Rechner setzt Ihr Gewicht mit dem aktuellen Goldkurs in Euro um.',
    calc: { type: 'gold', preset: '875', weight: 10 },
    example: { fineness: '875', metal: 'gold', weights: '1,5,10,20,50' },
    sections: [
      { h: '21 Karat Gold: Preis pro Gramm', html: `<p>1 Gramm 21 Karat Gold ist heute rund <span data-price="g875">–</span> wert (reiner Goldwert). 21 Karat bedeutet 21 von 24 Teilen Gold, also 87,5 % Feingold. Der Stempel lautet <strong>875</strong> oder <strong>21K</strong>.</p>
<div class="table-wrap"><table><thead><tr><th>Karat</th><th>Stempel</th><th class="num">Goldanteil</th><th class="num">Wert je Gramm heute</th></tr></thead><tbody><tr><td>18&nbsp;Karat</td><td>750</td><td class="num">75,0 %</td><td class="num"><span data-price="g750">–</span></td></tr><tr><td>21&nbsp;Karat</td><td>875</td><td class="num">87,5 %</td><td class="num"><span data-price="g875">–</span></td></tr><tr><td>22&nbsp;Karat</td><td>916</td><td class="num">91,7 %</td><td class="num"><span data-price="g916">–</span></td></tr><tr><td>24&nbsp;Karat</td><td>999</td><td class="num">99,9 %</td><td class="num"><span data-price="g999">–</span></td></tr></tbody></table></div>` },
      { h: 'Woher stammt 21 Karat Gold?', html: `<p>In Deutschland ist 21-karätiges Gold selten. Typisch ist es für Schmuck aus arabischen Ländern, Ägypten und Teilen Nordafrikas, etwa Armreifen, Ketten und Brautschmuck. Dort wird Schmuck meist nach Gewicht und Tageskurs gehandelt, zuzüglich eines Arbeitslohns. Hierzulande zählt beim Verkauf der Goldgehalt.</p>` },
      { h: '21 Karat Gold verkaufen', html: `<p>Ankäufer zahlen für 875er Gold einen Preis nah am Materialwert, weil der Goldanteil hoch ist. Prüfen Sie vorher den Stempel: Fehlt er, testet der Händler das Gold. Den Ablauf beschreibt <a href="/gold-verkaufen/">Gold verkaufen</a>, die Kalkulation der <a href="/goldankauf-rechner/">Goldankauf-Rechner</a>. Für 22-karätigen Schmuck gibt es eine eigene Seite zum <a href="/22-karat-gold-preis/">22 Karat Gold Preis</a>.</p>` }
    ],
    faq: [['Wie viel Gold ist in 21 Karat?','21 Karat Gold besteht zu 87,5 % aus reinem Gold. Der Rest sind meist Silber und Kupfer.'],['Welcher Stempel steht auf 21 Karat Gold?','Üblich sind 875 oder 21K, bei arabischem Schmuck manchmal auch arabische Ziffern.'],['Ist 21 Karat mehr wert als 18 Karat?','Ja, pro Gramm. 21 Karat enthält 87,5 % Gold, 18 Karat (750) nur 75 %.']]
  },
  {
    slug: '22-karat-gold-preis',
    nav: '22 Karat Gold',
    inNav: false,
    keywords: '22 karat gold preis 5.400 (KD 24) · preis 22 karat gold 2.400 · 22 karat gold 1.900 · türkisches gold 22 karat preis 880 · 916 gold',
    title: '22 Karat Gold Preis heute pro Gramm: 916er Gold berechnen',
    description: 'Was kostet 22 Karat Gold heute? Preis pro Gramm für 916er Gold nach aktuellem Kurs und Rechner für türkischen und indischen Goldschmuck sowie Münzen.',
    h1: '22 Karat Gold Preis: Was ist 916er Gold heute wert?',
    intro: '22 Karat Gold (Stempel 916) enthält rund 91,7 % Feingold. Es steckt in türkischem und indischem Schmuck und in Münzen wie Krügerrand und Sovereign. Der Rechner setzt Ihr Gewicht mit dem aktuellen Goldkurs in Euro um.',
    calc: { type: 'gold', preset: '916', weight: 10 },
    example: { fineness: '916', metal: 'gold', weights: '1,5,10,20,50' },
    sections: [
      { h: '22 Karat Gold: Preis pro Gramm', html: `<p>1 Gramm 22 Karat Gold ist heute rund <span data-price="g916">–</span> wert (reiner Goldwert). 22 Karat bedeutet 22 von 24 Teilen Gold, also rund 91,7 % Feingold. Der Stempel lautet <strong>916</strong> oder <strong>22K</strong>.</p>
<p>Zum Vergleich: 18 Karat (750) liegt bei <span data-price="g750">–</span>, 24 Karat (999) bei <span data-price="g999">–</span> je Gramm.</p>` },
      { h: 'Wo kommt 22 Karat Gold vor?', html: `<ul><li><strong>Türkischer Goldschmuck</strong> wie Armreifen und Ketten ist häufig 22-karätig.</li><li><strong>Indischer Schmuck</strong> wird traditionell in 22 Karat gefertigt, oft mit dem Stempel 916.</li><li><strong>Goldmünzen</strong> wie <a href="/kruegerrand-wert/">Krügerrand</a>, <a href="/sovereign-gold-wert/">Sovereign</a> und <a href="/american-eagle-gold-wert/">American Eagle</a> bestehen ebenfalls aus 22-karätigem Gold. Für Münzen rechnen Sie besser mit dem Münzrechner, weil dort das Feingewicht hinterlegt ist.</li></ul>` },
      { h: '22 Karat Gold verkaufen', html: `<p>Wegen des hohen Goldanteils liegen Ankaufspreise für 916er Gold nah am Materialwert. Fehlt ein Stempel, prüft der Händler das Metall. Den Ablauf eines Verkaufs beschreibt <a href="/gold-verkaufen/">Gold verkaufen</a>. Arabischen Schmuck mit 875er Stempel berechnen Sie auf der Seite <a href="/21-karat-gold-preis/">21 Karat Gold Preis</a>.</p>` }
    ],
    faq: [['Wie viel Gold ist in 22 Karat?','22 Karat Gold enthält rund 91,7 % reines Gold, gestempelt als 916.'],['Ist 916 Gold echtes Gold?','Ja. 916 ist der Stempel für 22 Karat Gold mit rund 91,7 % Goldanteil.'],['Warum ist türkisches Gold oft 22 Karat?','In der Türkei und in Indien wird Schmuck traditionell als Wertanlage gekauft und mit hohem Goldanteil gefertigt.']]
  },
  {
    slug: 'zahngold-wert',
    nav: 'Zahngold',
    tile: 'Kronen, Brücken, Inlays',
    keywords: 'zahngold wert 3.600 (KD 19) · zahngold ankauf 3.600 (CPC 4,19 $) · zahngold verkaufen 1.600 (KD 20) · zahngold rechner 480 (KD 11) · was ist zahngold wert 390 (KD 5) · wie viel ist 1 gramm zahngold wert 210 (KD 11)',
    title: 'Zahngold Wert berechnen: Zahngold-Rechner & Ankauf',
    description: 'Was ist Zahngold wert? Mit dem Zahngold-Rechner Kronen, Brücken und Inlays bewerten und erfahren, worauf Sie beim Zahngold verkaufen achten sollten.',
    h1: 'Zahngold Wert: Was sind alte Kronen und Brücken wert?',
    intro: 'Goldfarbenes Zahngold enthält je nach Legierung etwa 40 bis über 80 % Gold. Der Rechner schätzt Kronen, Brücken und Inlays nach Gewicht, Legierung und Keramikanteil, auch wenn die Legierung unbekannt ist.',
    calc: { type: 'dental', weight: 5 },
    sections: [
      {
        h: 'Warum der Zahngold-Wert nur eine Spanne sein kann',
        html: `<p>Zahngold ist eine Legierung aus Gold und anderen Metallen wie Platin, Palladium oder Silber. Der Goldanteil schwankt je nach Legierung stark. Hochgoldhaltige Legierungen sind kräftig gelb und schwer, goldreduzierte wirken blasser.</p>
<p>An Kronen und Brücken hängen oft noch Keramik oder Zahnreste, die nichts wert sind. Geben Sie deren geschätzten Anteil im Rechner an. Wenn Sie unsicher sind, wählen Sie bei der Legierung „Weiß ich nicht“. Dann ist die Spanne breiter.</p>
<p>Der Rechner bewertet nur den Goldanteil. Viele Ankäufer vergüten zusätzlich Platin und Palladium, der tatsächliche Erlös kann höher liegen.</p>`
      },
      {
        h: 'Zahngold-Ankauf: wer kauft Zahngold?',
        html: `<p>Zahngold kaufen vor allem <strong>Scheideanstalten</strong> und spezialisierte Edelmetall-Ankäufer an, auch per Post. Sie analysieren die Legierung im Labor und vergüten Gold, manche zusätzlich Platin, Palladium und Silber. Juweliere und allgemeine Goldankäufer nehmen Zahngold teils an, zahlen aber oft nur den Goldanteil. Fragen Sie vorab, ob alle Edelmetalle bezahlt werden und ob die Analyse kostenlos ist.</p>`
      },
      {
        h: 'Zahngold verkaufen: so gehen Sie vor',
        html: `<ol>
<li><strong>Aushändigen lassen:</strong> Sie können sich entfernten Zahnersatz von Ihrer Zahnarztpraxis mitgeben lassen. Sprechen Sie das am besten schon vor der Behandlung an.</li>
<li><strong>Sammeln und wiegen:</strong> Grob reinigen, Keramik nicht mit Gewalt entfernen, das übernimmt der Ankäufer.</li>
<li><strong>Wert schätzen:</strong> Der Zahngold-Rechner oben liefert eine Spanne.</li>
<li><strong>Ankäufer wählen:</strong> Scheideanstalten analysieren die Legierung im Labor. Fragen Sie vorab, ob Platin und Palladium mitbezahlt werden. Wie Ankäufer allgemein kalkulieren, zeigt der <a href="/goldankauf-rechner/">Goldankauf-Rechner</a>.</li>
<li><strong>Angebot prüfen:</strong> Das Angebot sollte Feingoldgehalt und Preis je Gramm nennen. Stimmt es nicht, sollte die Rücksendung kostenlos sein.</li>
</ol>`
      }
    ],
    faq: [
      ['Was ist Zahngold wert?', 'So viel wie das enthaltene Gold und andere Edelmetalle. Goldfarbenes Zahngold enthält je nach Legierung etwa 40 bis über 80 % Gold, silberfarbene Legierungen oft kaum Gold, dafür Palladium oder Silber. Bei 110 € je Gramm Feingold (Beispiel) sind 5 g Zahngold mit 70 % Goldanteil 3,5 g Gold, also 385 € Goldwert.'],
      ['Wie viel ist 1 Gramm Zahngold wert?', 'Ein Gramm hochgoldhaltiges Zahngold enthält etwa 0,7 bis 0,85 g Gold, selten mehr; goldreduzierte Legierungen deutlich weniger. Bei 110 € je Gramm Feingold (Beispiel) sind das 77 bis 93,50 € Goldwert.'],
      ['Wie viel Gold ist in einer Zahnkrone?', 'Das hängt von Größe und Legierung ab. Eine Krone wiegt grob wenige Gramm, davon ist je nach Legierung etwa 40 % bis über drei Viertel Gold.'],
      ['Darf ich Zahngold verkaufen?', 'In aller Regel ja. Wenn Ihnen die Praxis den entfernten Zahnersatz aushändigt, können Sie ihn behalten, verkaufen oder spenden.'],
      ['Warum zeigt der Zahngold-Rechner eine so große Spanne?', 'Weil der Goldanteil von Zahngold je nach Legierung stark schwankt. Den genauen Gehalt ermittelt erst die Analyse beim Ankäufer.']
    ]
  },
  {
    slug: 'goldbarren-wert',
    nav: 'Goldbarren',
    inNav: false,
    tile: '1 g bis 1 kg',
    keywords: 'goldbarren 22.200 · goldbarren kaufen 40.500 (KD 16) · goldbarren preis 6.600 · gold barren 4.400 · goldbarren 100g · goldbarren 1 kg · goldbarren 1g',
    title: 'Goldbarren Wert heute: Preise von 1 g bis 1 kg',
    description: 'Was ist ein Goldbarren wert? Aktueller Goldwert für Barren von 1 g bis 1 kg, was Händler beim Ankauf zahlen und worauf Sie beim Goldbarren kaufen achten.',
    h1: 'Goldbarren Wert: Was ist mein Goldbarren heute wert?',
    intro: 'Ein 100-g-Barren aus Feingold (999,9) enthält 100 g Gold, ein Kilobarren entspricht 32,15 Feinunzen. Der Rechner nennt den Goldwert und was Händler beim Ankauf zahlen, bei kleinen Barren etwas weniger als bei großen.',
    calc: { type: 'bars', preset: 'bar-100', count: 1 },
    sections: [
      {
        h: 'Goldbarren-Preise nach Gewicht',
        html: `<p>1 kg Gold (Feingold 999,9) ist heute rund <span data-price="goldw1000">–</span> wert, ein 100-g-Barren rund <span data-price="goldw100">–</span> (reiner Goldwert ohne Händleraufschlag). Mehr zu den beiden gefragtesten Größen: <a href="/goldpreis-100-gramm/">Goldpreis 100 Gramm</a> und <a href="/goldpreis-pro-kilo/">Goldpreis pro Kilo</a>.</p>
<div class="table-wrap"><table><thead><tr><th>Barren (999,9 Feingold)</th><th class="num">Goldwert heute</th></tr></thead><tbody>
<tr><td>1 g</td><td class="num"><span data-price="goldq1000">–</span></td></tr>
<tr><td>5 g</td><td class="num"><span data-price="goldq5000">–</span></td></tr>
<tr><td>10 g</td><td class="num"><span data-price="goldq10000">–</span></td></tr>
<tr><td>20 g</td><td class="num"><span data-price="goldq20000">–</span></td></tr>
<tr><td>1 Unze (31,1&nbsp;g)</td><td class="num"><span data-price="goldozv">–</span></td></tr>
<tr><td>50 g</td><td class="num"><span data-price="goldq50000">–</span></td></tr>
<tr><td>100 g</td><td class="num"><span data-price="goldq100000">–</span></td></tr>
<tr><td>250 g</td><td class="num"><span data-price="goldq250000">–</span></td></tr>
<tr><td>500 g</td><td class="num"><span data-price="goldq500000">–</span></td></tr>
<tr><td>1 kg</td><td class="num"><span data-price="goldw1000">–</span></td></tr>
</tbody></table></div>
<p>Die Tabelle zeigt den reinen Goldwert. Was Sie beim Kauf bezahlen und beim Verkauf erhalten, weicht davon ab, siehe unten.</p>`
      },
      {
        h: 'Goldbarren verkaufen: Was zahlen Händler?',
        html: `<p>Anlagebarren aus Feingold (999,9) müssen nicht eingeschmolzen werden. Händler kaufen sie nah am Goldpreis an, deutlich näher als Schmuck oder <a href="/altgold-verkaufen/">Altgold</a>. Barren bekannter Hersteller mit Zertifikat und unbeschädigter Verpackung lassen sich am einfachsten verkaufen. Wie der Verkauf abläuft, steht unter <a href="/gold-verkaufen/">Gold verkaufen</a>.</p>`
      },
      {
        h: 'Goldbarren kaufen: worauf achten?',
        html: `<ul>
<li><strong>Aufschlag:</strong> Beim Kauf zahlen Sie mehr als den Goldwert, weil Herstellung und Händlermarge dazukommen. Bei kleinen Barren ist dieser Aufschlag im Verhältnis deutlich höher als bei großen.</li>
<li><strong>Keine Mehrwertsteuer:</strong> Anlagegold ist in Deutschland und der EU von der Umsatzsteuer befreit.</li>
<li><strong>Stückelung:</strong> Mehrere kleinere Barren kosten mehr, lassen sich später aber flexibler verkaufen als ein großer.</li>
<li><strong>Herkunft:</strong> Barren bekannter Hersteller tragen Gewicht, Feingehalt, Herstellernamen und oft eine Seriennummer. Kaufen Sie bei etablierten Händlern.</li>
</ul>`
      }
    ],
    faq: [
      ['Was ist ein 100-g-Goldbarren wert?', 'Ein 100-g-Barren aus 999,9er Feingold wird mit 100 g Feingold gerechnet. Bei einem Goldpreis von 110 € je Gramm (Beispiel) sind das 11.000 €. Beim Verkauf zahlen Händler etwas weniger, beim Kauf etwas mehr.'],
      ['Muss ich auf Goldbarren Mehrwertsteuer zahlen?', 'Nein. Goldbarren mit mindestens 995 Feingehalt gelten als Anlagegold und sind nach § 25c UStG umsatzsteuerfrei.'],
      ['Sind kleine Goldbarren sinnvoll?', 'Kleine Barren sind flexibel, haben aber einen höheren Aufschlag je Gramm. Bei größeren Beträgen sind größere Barren meist günstiger.'],
      ['Wie viel bekomme ich beim Verkauf eines Goldbarrens?', 'Bei einem 1-kg-Barren und 110 € je Gramm Feingold (Beispiel) liegt der Goldwert bei 110.000 €. Händler zahlen für Anlagebarren nah an diesem Wert, bei kleinen Barren weniger.']
    ]
  },
  {
    slug: 'goldmuenzen-wert',
    nav: 'Goldmünzen',
    tile: 'Krügerrand, 20 Mark, Vreneli …',
    keywords: '(goldmünzen verkaufen/ankauf → /muenzen-verkaufen/) · goldmünzen wert 1.300 (KD 12) · goldmünzen 12.100 (KD 20) · wert von goldmünzen 4.100 (Thema) · münzen aus gold 260',
    title: 'Goldmünzen Wert berechnen: Anlagemünzen und alte Münzen',
    description: 'Was ist Ihre Goldmünze wert? Münze und Anzahl wählen und den Goldwert sehen, für Maple Leaf, Philharmoniker, Vreneli, 20 Mark, Dukaten und mehr.',
    h1: 'Goldmünzen Wert: Was ist meine Goldmünze heute wert?',
    intro: 'Eine Anlagemünze zu einer Unze enthält 31,1035 g Feingold, ein 20-Mark-Stück 7,17 g. Der Rechner nennt den Goldwert von Krügerrand, Vreneli und anderen Münzen nach aktuellem Kurs und einen Ankaufs-Richtwert.',
    calc: { type: 'coins', preset: 'philharmoniker' },
    coinTable: true,
    sections: [
      {
        h: 'Anlagemünzen und historische Münzen',
        html: `<p><strong>Anlagemünzen</strong> wie <a href="/kruegerrand-wert/">Krügerrand</a>, Maple Leaf oder Wiener Philharmoniker enthalten eine feste Menge Feingold, meist eine Unze (31,1 g). Händler kaufen sie nah am Goldwert an, die Spannen je Münzart stehen unter <a href="/muenzen-verkaufen/">Münzen verkaufen</a>.</p>
<p><strong>Historische Münzen</strong> wie 20 Mark aus dem Kaiserreich, Vreneli oder Dukaten haben ebenfalls einen festen Goldgehalt. Bei seltenen Jahrgängen oder sehr gutem Zustand kann der Sammlerwert aber deutlich über dem Goldwert liegen. Lassen Sie solche Münzen vor dem Verkauf von einem Münzhändler einschätzen. Was Händler beim Ankauf üblicherweise abziehen, erklärt der <a href="/goldankauf-rechner/">Goldankauf-Rechner</a>.</p>`
      },
      {
        h: 'Einzelne Goldmünzen im Detail',
        html: `<p>Eigene Seiten mit Daten, Größen und Hinweisen zum Sammlerwert gibt es für <a href="/maple-leaf-gold-wert/">Maple Leaf</a>, <a href="/philharmoniker-gold-wert/">Wiener Philharmoniker</a>, <a href="/kruegerrand-wert/">Krügerrand</a>, <a href="/american-eagle-gold-wert/">American Eagle</a>, <a href="/britannia-gold-wert/">Britannia</a>, <a href="/kaenguru-gold-wert/">Känguru</a>, <a href="/vreneli-wert/">Vreneli</a>, <a href="/20-mark-gold-wert/">20 Mark</a>, <a href="/sovereign-gold-wert/">Sovereign</a>, <a href="/dukat-gold-wert/">Dukaten</a> und die deutschen <a href="/100-euro-goldmuenze-wert/">100-Euro-Goldmünzen</a>.</p>`
      }
    ],
    faq: [
      ['Wie viel Gold ist in einem Krügerrand?', 'Ein Krügerrand zu einer Unze enthält 31,1 g Feingold. Alle Größen und Daten finden Sie auf der Seite Krügerrand Wert.'],
      ['Welche Goldmünzen werden am besten angekauft?', 'Bekannte Anlagemünzen wie Krügerrand, Maple Leaf oder Wiener Philharmoniker werden am nächsten am Goldpreis angekauft. Historische Münzen wie 20 Mark oder Vreneli liegen meist etwas darunter, sofern sie keinen Sammlerwert haben.'],
      ['Warum zahlen Händler bei Münzen mehr als bei Altgold?', 'Händler verkaufen Anlagemünzen unverändert weiter und sparen sich das Einschmelzen. Der Abschlag fällt kleiner aus. Wie der Verkauf abläuft, steht unter Münzen verkaufen.'],
      ['Sind Goldmünzen mehrwertsteuerfrei?', 'Anlagegold ist nach § 25c UStG umsatzsteuerfrei. Als Anlagegold gelten Goldmünzen mit mindestens 900/1000 Feingehalt, die nach 1800 geprägt wurden, in ihrem Ursprungsland gesetzliches Zahlungsmittel sind oder waren und üblicherweise nicht über 180 % ihres Goldwerts gehandelt werden. Krügerrand, Maple Leaf und Wiener Philharmoniker erfüllen das. Beim Verkauf durch Privatpersonen fällt keine Umsatzsteuer an.']
    ]
  },
  {
    slug: 'muenzen-verkaufen',
    nav: 'Münzen verkaufen',
    inNav: false,
    tile: 'Gold- und Silbermünzen',
    keywords: 'münzen verkaufen 6.600 (CPC 3,24 $) · goldmünzen verkaufen 6.600 (KD 6) · münzen ankauf 1.600 · goldmünzen ankauf 1.600 · münzankauf 880 (KD 26) (DataForSEO 12/2026; silbermünzen verkaufen bleibt bei /silbermuenzen-wert/)',
    title: 'Münzen verkaufen: Gold- und Silbermünzen bewerten',
    description: 'Gold- und Silbermünzen verkaufen: was Händler beim Münzankauf zahlen, wann der Sammlerwert über dem Metallwert liegt und was steuerlich gilt.',
    h1: 'Münzen verkaufen: Was bringen Gold- und Silbermünzen?',
    intro: 'Für eine Goldmünze zu 1 Unze zahlen Händler heute bis zu {goldq30793}. Bei alten Münzen kann ein seltener Jahrgang mehr bringen als das Metall.',
    calc: { type: 'coins', preset: '20mark' },
    sections: [
      {
        h: 'Was zahlen Händler beim Münzankauf?',
        html: `<div class="table-wrap"><table><thead><tr><th>Münzart</th><th>Beispiele</th><th class="num">Ankauf (Anteil am Metallwert)</th></tr></thead><tbody>
<tr><td>Goldmünzen 1 Unze</td><td><a href="/kruegerrand-wert/">Krügerrand</a>, <a href="/maple-leaf-gold-wert/">Maple Leaf</a>, <a href="/philharmoniker-gold-wert/">Philharmoniker</a></td><td class="num">95–99 %</td></tr>
<tr><td>Teilstücke bis 1/2 Unze</td><td>1/10 Krügerrand, <a href="/100-euro-goldmuenze-wert/">100 Euro Gold</a></td><td class="num">92–98 %</td></tr>
<tr><td>Historische Goldmünzen</td><td><a href="/20-mark-gold-wert/">20 Mark</a>, <a href="/vreneli-wert/">Vreneli</a>, <a href="/sovereign-gold-wert/">Sovereign</a></td><td class="num">92–97 %</td></tr>
<tr><td>Silber-Anlagemünzen</td><td><a href="/maple-leaf-silber-wert/">Maple Leaf Silber</a>, <a href="/philharmoniker-silber-wert/">Philharmoniker Silber</a></td><td class="num">88–97 %</td></tr>
<tr><td>Silberne Gedenk- und Umlaufmünzen</td><td><a href="/5-dm-muenzen-wert/">5 DM</a>, <a href="/10-euro-silbermuenzen-wert/">10 Euro</a></td><td class="num">65–85 %</td></tr>
</tbody></table></div>
<p>Die Anteile sind unsere Richtwerte aus veröffentlichten Ankaufslisten (<a href="/so-rechnen-wir/">So rechnen wir</a>). Den Metallwert Ihrer Münze berechnet der Rechner oben, für Silber der <a href="/silbermuenzen-wert/">Silbermünzen-Rechner</a>.</p>`
      },
      {
        h: 'Metallwert oder Sammlerwert?',
        html: `<p>Anlagemünzen wie Krügerrand oder Maple Leaf werden in Millionenauflage geprägt. Für sie zählt nur das Gold oder Silber, das Prägejahr ändert den Preis nicht. Bei historischen Münzen ist das anders: Jahrgang, Münzzeichen und Erhaltung können den Preis weit über den Goldwert heben. Fachhändler unterscheiden dafür Erhaltungsgrade wie „sehr schön“ (ss), „vorzüglich“ (vz) und „Stempelglanz“ (st).</p>
<p>Silberne Gedenkmünzen der Bundesrepublik wie 5 DM, 10 DM oder 10 Euro sind dagegen fast immer nur ihren Silberwert wert, auch in Originalverpackung. Ausnahmen sind einzelne frühe 5-DM-Jahrgänge.</p>`
      },
      {
        h: 'Münzen verkaufen: so gehen Sie vor',
        html: `<ol>
<li><strong>Sortieren:</strong> Gold und Silber trennen, dann Anlagemünzen von alten Münzen.</li>
<li><strong>Metallwert ausrechnen:</strong> mit dem Rechner oben oder auf den Seiten der einzelnen Münzen.</li>
<li><strong>Richtigen Käufer wählen:</strong> Anlagemünzen kauft jeder Edelmetallhändler nach seiner tagesaktuellen Ankaufsliste. Alte und seltene Stücke schätzt ein Münzhändler oder ein Auktionshaus, das Sammlerwerte kennt.</li>
<li><strong>Nicht putzen:</strong> Reinigen hinterlässt feine Kratzer und senkt den Sammlerwert.</li>
<li><strong>Ausweis mitnehmen:</strong> Ab 2.000 € Barzahlung muss der Händler Sie nach dem Geldwäschegesetz identifizieren.</li>
</ol>`
      },
      {
        h: 'Steuern beim Münzverkauf',
        html: `<p>Privatpersonen zahlen beim Verkauf keine Umsatzsteuer. Gewinne aus Gold- und Silbermünzen sind nach einem Jahr Haltedauer steuerfrei (§ 23 EStG). Bei kürzerer Haltedauer ist der Gewinn steuerpflichtig, sobald alle privaten Veräußerungsgewinne eines Jahres 1.000 € erreichen. Bei geerbten Münzen zählt die Besitzzeit des Erblassers mit. Was gilt, wenn Belege fehlen, erklärt <a href="/gold-geerbt-ohne-nachweis/">Gold geerbt ohne Nachweis</a>.</p>`
      }
    ],
    faq: [
      ['Wo verkaufe ich Münzen am besten?', 'Anlagemünzen bei einem Edelmetallhändler mit veröffentlichter Ankaufsliste. Seltene oder alte Münzen bei einem Münzhändler oder Auktionshaus, das den Sammlerwert einschätzen kann.'],
      ['Soll ich Münzen vor dem Verkauf reinigen?', 'Nein. Putzen hinterlässt feine Kratzer und senkt den Sammlerwert. Den Metallwert erhöht es nicht.'],
      ['Muss ich beim Verkauf von Goldmünzen Steuern zahlen?', 'Nicht, wenn Sie die Münzen länger als ein Jahr besessen haben (§ 23 EStG). Bei kürzerer Haltedauer ist der Gewinn steuerpflichtig, wenn alle privaten Veräußerungsgewinne des Jahres zusammen 1.000 € oder mehr betragen.'],
    ]
  },
  {
    slug: 'kruegerrand-wert',
    nav: 'Krügerrand',
    inNav: false,
    group: 'muenzen',
    tile: 'Preis, Ankauf, Teilstücke',
    keywords: 'krügerrand wert 18.100 (KD 3) · krügerrand preis 18.100 (KD 2) · krügerrand verkaufen 14.800 (KD 3) · krügerrand 1 unze 6.600 · krügerrand preis heute 4.400 (KD 2) · krügerrand kaufen 8.100 nur als Abschnitt (DataForSEO 12/2026)',
    title: 'Krügerrand Preis heute: Wert, Ankauf und Verkauf',
    description: 'Krügerrand Preis heute in Euro: Goldwert von 1 Unze und Teilstücken, was Händler beim Ankauf zahlen und wie Sie einen Krügerrand verkaufen.',
    h1: 'Krügerrand Preis und Wert: Was bringt ein Krügerrand heute?',
    intro: 'Ein Krügerrand zu 1 Unze enthält 31,1035 g Feingold, sein Goldwert liegt heute bei {goldozv}. Händler zahlen beim Ankauf 95 bis 99 % davon.',
    calc: { type: 'coins', preset: 'kruegerrand' },
    sections: [
      {
        h: 'Krügerrand Preis heute: Goldwert, Ankauf, Kauf',
        html: `<div class="table-wrap"><table><thead><tr><th>Krügerrand 1 Unze</th><th class="num">heute</th></tr></thead><tbody>
<tr><td>Goldwert (31,1035 g Feingold)</td><td class="num"><span data-price="goldozv">–</span></td></tr>
<tr><td>Ankauf durch Händler (95–99 %)</td><td class="num"><span data-price="goldq29548">–</span> bis <span data-price="goldq30793">–</span></td></tr>
</tbody></table></div>
<p>Beim Kauf zahlen Sie den Goldwert plus Aufgeld. Bei der Unze ist es klein, weil der Krügerrand in großer Stückzahl geprägt und weltweit gehandelt wird. Teilstücke tragen ein höheres Aufgeld je Gramm. Als Anlagegold ist der Krügerrand in Deutschland von der Umsatzsteuer befreit (§ 25c UStG).</p>`
      },
      {
        h: 'Was macht den Wert eines Krügerrands aus?',
        html: `<p>Der Krügerrand wird seit 1967 in Südafrika geprägt. Er besteht aus 22-karätigem Gold (916,7) und Kupfer, wiegt 33,93 g und enthält genau eine Feinunze Gold. Das Kupfer macht die Münze kratzfester und gibt ihr den rötlichen Goldton. Das Prägejahr ändert den Preis bei normalen Stücken nicht, nur Sonderausgaben in Polierter Platte erzielen Sammleraufschläge.</p>`
      },
      {
        h: 'Krügerrand-Teilstücke',
        html: `<p>Seit 1980 gibt es den Krügerrand auch als 1/2, 1/4 und 1/10 Unze. Das Teilstück wählen Sie im Rechner aus der Liste.</p>
<div class="table-wrap"><table><thead><tr><th>Krügerrand</th><th class="num">Gesamtgewicht</th><th class="num">Feingold</th></tr></thead><tbody><tr><td>1 Unze</td><td class="num">33,93 g</td><td class="num">31,10 g</td></tr><tr><td>1/2 Unze</td><td class="num">16,97 g</td><td class="num">15,55 g</td></tr><tr><td>1/4 Unze</td><td class="num">8,48 g</td><td class="num">7,78 g</td></tr><tr><td>1/10 Unze</td><td class="num">3,39 g</td><td class="num">3,11 g</td></tr></tbody></table></div>`
      },
      {
        h: 'Krügerrand verkaufen: so gehen Sie vor',
        html: `<ol>
<li><strong>Ankaufspreis prüfen:</strong> Edelmetallhändler veröffentlichen ihren Krügerrand-Ankaufspreis tagesaktuell online. Liegt ein Angebot unter 95 % des Goldwerts, lohnt ein zweiter Händler.</li>
<li><strong>Münze nicht reinigen:</strong> Kratzer drücken den Preis. Lassen Sie die Münze in Kapsel oder Folie.</li>
<li><strong>Ausweis mitnehmen:</strong> Ab 2.000 € Barzahlung muss der Händler Sie nach dem Geldwäschegesetz identifizieren.</li>
<li><strong>Haltedauer beachten:</strong> Nach mehr als einem Jahr Besitz ist der Gewinn privat steuerfrei (§ 23 EStG).</li>
</ol>
<p>Mehrere Münzarten auf einmal? Hinweise für gemischte Bestände stehen unter <a href="/muenzen-verkaufen/">Münzen verkaufen</a>. Den Krügerrand aus Silber bewerten Sie unter <a href="/kruegerrand-silber-wert/">Krügerrand Silber</a>.</p>`
      }
    ],
    faq: [
      ['Wie viel ist ein Krügerrand heute wert?', 'Sein Goldwert entspricht dem Preis einer Feinunze Gold. Bei 3.400 € je Unze (Beispiel) ist ein Krügerrand zu 1 Unze 3.400 € wert, ein Krügerrand zu 1/10 Unze 340 €.'],
      ['Was zahlt ein Händler für einen Krügerrand?', 'Je nach Händler 95 bis 99 % des Goldwerts. Bei 3.400 € je Unze sind das 3.230 bis 3.366 €.'],
      ['Wie schwer ist ein Krügerrand?', 'Ein Krügerrand zu 1 Unze wiegt 33,93 g und enthält 31,1035 g Feingold.'],
      ['Ist der Krügerrand aus reinem Gold?', 'Nein. Er besteht zu 91,67 % aus Gold, der Rest ist Kupfer. Das Feingold summiert sich trotzdem auf genau eine Unze.'],
      ['Muss ich beim Verkauf eines Krügerrands Steuern zahlen?', 'Nicht, wenn Sie ihn länger als ein Jahr besessen haben. Davor ist der Gewinn steuerpflichtig, sofern alle privaten Veräußerungsgewinne des Jahres 1.000 € erreichen.']
    ]
  },
  {
    slug: 'maple-leaf-gold-wert',
    nav: 'Maple Leaf',
    inNav: false,
    group: 'muenzen',
    keywords: 'maple leaf gold wert · maple leaf goldmünze wert · maple leaf 1 oz gold · maple leaf 1/10 unze',
    title: 'Maple Leaf Gold Wert heute: Goldwert und Ankauf',
    description: 'Was ist ein Maple Leaf aus Gold wert? Aktueller Goldwert für 1 Unze und Teilstücke, Daten zur kanadischen Münze und was Händler beim Ankauf zahlen.',
    h1: 'Maple Leaf Gold: Was ist die Münze heute wert?',
    intro: 'Der Maple Leaf aus Kanada gehört zu den meistgehandelten Goldmünzen der Welt. Wählen Sie im Rechner Größe und Anzahl, Teilstücke stehen in der Liste als „Teilstück 1/2 Unze“ und so weiter. Angezeigt wird der Goldwert zum aktuellen Kurs.',
    calc: { type: 'coins', preset: 'maple' },
    sections: [
      { h: 'Maple Leaf: Daten und Größen', html: `<p>Ein Maple Leaf zu 1 Unze enthält 31,1 g Feingold und ist heute rund <span data-price="goldozv">–</span> wert. Das ist der reine Goldwert, Händler zahlen etwas weniger.</p>
<div class="table-wrap"><table><tbody><tr><th scope="row">Ausgabeland</th><td>Kanada (Royal Canadian Mint)</td></tr><tr><th scope="row">Erstausgabe</th><td>1979</td></tr><tr><th scope="row">Nennwert (1 Unze)</th><td>50 Kanadische Dollar</td></tr><tr><th scope="row">Feingehalt</th><td>999,9 (seit Ende 1982, zuvor 999)</td></tr><tr><th scope="row">Gewicht</th><td>31,1035 g</td></tr><tr><th scope="row">Feingold</th><td>31,1035 g (1 Unze)</td></tr></tbody></table></div>
<p>Die Münze besteht aus Feingold ohne Beimischung. Auf der Rückseite ist das kanadische Ahornblatt zu sehen, auf der Vorderseite das Porträt des Monarchen, bis 2023 Elizabeth II. und seither Charles III.</p>
<div class="table-wrap"><table><thead><tr><th>Ausführung</th><th class="num">Feingold</th><th class="num">Goldwert heute</th></tr></thead><tbody><tr><td>1 Unze</td><td class="num">31,10 g</td><td class="num"><span data-price="goldozv">–</span></td></tr><tr><td>1/2 Unze</td><td class="num">15,55 g</td><td class="num"><span data-price="goldq15552">–</span></td></tr><tr><td>1/4 Unze</td><td class="num">7,78 g</td><td class="num"><span data-price="goldq7776">–</span></td></tr><tr><td>1/10 Unze</td><td class="num">3,11 g</td><td class="num"><span data-price="goldq3110">–</span></td></tr></tbody></table></div>` },
      { h: 'Echten Maple Leaf erkennen', html: `<p>Die 1-Unzen-Münze misst 30 mm im Durchmesser und ist 2,87 mm dick. Sie wiegt 31,1 g, denn sie besteht aus 999,9er Gold. Zeigt die Feinwaage ein paar Zehntelgramm mehr oder weniger an, sollten Sie misstrauisch werden. Fälschungen mit Wolframkern kommen dem Gewicht oft sehr nahe, stimmen dann aber selten zugleich bei Durchmesser und Dicke.</p>
<p>Seit dem Jahrgang 2014 trägt die Rückseite feine Radiallinien und ein kleines, per Laser eingraviertes Ahornblatt mit den letzten beiden Ziffern des Prägejahrs. Die Royal Canadian Mint nennt das „Bullion DNA“. Das Blatt erkennen Sie am besten mit einer Lupe. Fehlen beide Merkmale bei einer Münze ab 2014, lassen Sie sie von einem Händler prüfen.</p>` },
      { h: 'Kratzer und Verfärbungen beim Maple Leaf', html: `<p>Gold mit 999,9 ist weich. Reiben zwei Münzen aneinander, bleiben Kontaktspuren zurück. Beim <a href="/kruegerrand-wert/">Krügerrand</a> aus 22-karätigem Gold sieht man solche Spuren seltener. Auch kleine Verfärbungen kommen vor. Am Goldgehalt ändert beides nichts, manche Händler ziehen bei stark verkratzten oder verbogenen Stücken aber etwas ab.</p>
<p>Am besten bleiben die Münzen in der Originalkapsel oder im Folienblister. Fassen Sie sie nur am Rand an und reinigen Sie sie nie. Polieren hinterlässt feine Schleifspuren, die ein Ankäufer sofort sieht.</p>` },
      { h: 'Besondere Maple-Leaf-Ausgaben', html: `<p>Die Jahrgänge 1979 bis 1982 haben einen Feingehalt von 999 statt 999,9. Auch sie enthalten eine volle Unze Gold und werden zum selben Goldwert angekauft. 2007 prägte die Royal Canadian Mint einen Maple Leaf mit 99,999 % Reinheit und dazu eine 100 kg schwere Münze mit einem Nennwert von einer Million kanadischen Dollar. Teilstücke gibt es bis hinunter zu 1/20 Unze. Einen Sammleraufpreis haben nur limitierte Sonderprägungen und Münzen in polierter Platte, normale Jahrgänge nicht.</p>` },
      { h: 'Maple Leaf verkaufen', html: `<p>In Deutschland kauft praktisch jeder Edelmetallhändler den Maple Leaf an. Gängige Anlagemünzen verkaufen Händler meist unverändert weiter, deshalb zahlen sie nah am Goldwert. Ganze Unzen in gutem Zustand bringen am meisten. Bei Teilstücken ist der Abstand zum Goldwert größer, weil Prägung und Handel je Gramm mehr kosten.</p>
<p>Nennen Sie beim Verkauf Größe und Zustand, Münzen in der Originalkapsel bringen den oberen Preis. Für die Silberausgabe gibt es eine eigene Seite: <a href="/maple-leaf-silber-wert/">Maple Leaf Silber</a>.</p>` }
    ],
    faq: [['Wie viel Gold ist in einem Maple Leaf?','Ein Maple Leaf zu einer Unze enthält 31,1035 g Feingold mit einem Feingehalt von 999,9.'],['Gibt es den Maple Leaf auch kleiner?','Ja, unter anderem als 1/2, 1/4, 1/10 und 1/20 Unze. Den Goldwert der gängigen Teilstücke zeigt die Tabelle auf dieser Seite.'],['Wie viel zahlt ein Händler für einen Maple Leaf?','Etwas weniger als den Goldwert, den der Rechner oben zeigt. Bei ganzen Unzen in gutem Zustand ist der Abschlag am kleinsten, bei Teilstücken größer.']]
  },
  {
    slug: 'philharmoniker-gold-wert',
    nav: 'Wiener Philharmoniker',
    inNav: false,
    group: 'muenzen',
    keywords: 'wiener philharmoniker gold 2.400 (KD 0) · philharmoniker gold wert 20 · wiener philharmoniker goldmünze wert · philharmoniker 1 unze (DataForSEO 12/2026)',
    title: 'Wiener Philharmoniker Gold: Preis und Wert heute',
    description: 'Was ist ein Wiener Philharmoniker aus Gold wert? Aktueller Goldwert für 1 Unze und Teilstücke, Daten zur österreichischen Münze und Ankaufspreise.',
    h1: 'Wiener Philharmoniker Gold: Was ist die Münze heute wert?',
    intro: 'Der Wiener Philharmoniker in Gold wird seit 1989 von der Münze Österreich geprägt. Die Unze enthält 31,1035 g Feingold (999,9) und ist heute {goldozv} wert, die kleinste Ausgabe wiegt 1/25 Unze.',
    calc: { type: 'coins', preset: 'philharmoniker' },
    sections: [
      { h: 'Wiener Philharmoniker: Daten und Größen', html: `<p>Ein Wiener Philharmoniker zu 1 Unze enthält 31,1 g Feingold. Sein Goldwert liegt heute bei rund <span data-price="goldozv">–</span>.</p>
<div class="table-wrap"><table><tbody><tr><th scope="row">Ausgabeland</th><td>Österreich (Münze Österreich)</td></tr><tr><th scope="row">Erstausgabe</th><td>1989</td></tr><tr><th scope="row">Nennwert (1 Unze)</th><td>2.000 Schilling (bis 2001), seit 2002 100 Euro</td></tr><tr><th scope="row">Feingehalt</th><td>999,9</td></tr><tr><th scope="row">Gewicht</th><td>31,1035 g</td></tr><tr><th scope="row">Feingold</th><td>31,1035 g (1 Unze)</td></tr></tbody></table></div>
<p>Auf der einen Seite ist die große Orgel im Goldenen Saal des Wiener Musikvereins abgebildet, auf der anderen sind Instrumente der Wiener Philharmoniker zu sehen. Er ist die einzige europäische Anlagemünze mit einem Nennwert in Euro.</p>
<div class="table-wrap"><table><thead><tr><th>Ausführung</th><th class="num">Feingold</th><th class="num">Goldwert heute</th></tr></thead><tbody><tr><td>1 Unze</td><td class="num">31,10 g</td><td class="num"><span data-price="goldozv">–</span></td></tr><tr><td>1/2 Unze</td><td class="num">15,55 g</td><td class="num"><span data-price="goldq15552">–</span></td></tr><tr><td>1/4 Unze</td><td class="num">7,78 g</td><td class="num"><span data-price="goldq7776">–</span></td></tr><tr><td>1/10 Unze</td><td class="num">3,11 g</td><td class="num"><span data-price="goldq3110">–</span></td></tr><tr><td>1/25 Unze (seit 2014)</td><td class="num">1,24 g</td><td class="num"><span data-price="goldq1244">–</span></td></tr></tbody></table></div>` },
      { h: 'Ist die Schilling-Ausgabe weniger wert?', html: `<p>Nein. Die Jahrgänge 1989 bis 2001 tragen einen Nennwert in Schilling und enthalten genauso viel Gold wie die späteren Euro-Ausgaben. Händler kaufen beide zum gleichen Preis an. Heute lauten die Nennwerte 100 Euro für die Unze, 50 Euro für die halbe Unze, 25 Euro für die Viertelunze, 10 Euro für 1/10 und 4 Euro für 1/25 Unze. Mit dem tatsächlichen Wert haben diese Zahlen nichts zu tun, der Goldwert liegt um ein Vielfaches darüber.</p>` },
      { h: 'Echten Philharmoniker erkennen', html: `<p>Mit 37 mm Durchmesser und nur 2 mm Dicke ist der Philharmoniker breiter und flacher als die meisten Anlagemünzen. Diese Form lässt Fälschern wenig Spielraum bei Maß und Gewicht. Messen Sie deshalb alle drei Werte nach: 31,1 g, 37 mm und 2 mm.</p>
<p>Die Orgelseite trägt den Schriftzug „Republik Österreich“, Gewicht und Feingehalt, den Nennwert und das Prägejahr. Entworfen hat das Motiv Thomas Pesendorfer, Chefgraveur der Münze Österreich. Seit 1989 ist es unverändert. Unscharfe Orgelpfeifen oder ein unsauberer Schriftzug deuten auf eine Fälschung hin.</p>` },
      { h: 'Große und kleine Philharmoniker', html: `<p>1989 kam der Philharmoniker als Unze, Viertelunze und 1/10 Unze heraus. Die halbe Unze folgte 1994, die 1/25 Unze 2014. Zum 20. Geburtstag der Münze gab es 2009 eine Ausgabe zu 20 Unzen. Noch größer ist der „Big Phil“ von 2004. Er wiegt 1.000 Unzen, misst 37 cm und wurde nur 15-mal geprägt.</p>
<p>Laut World Gold Council war der Philharmoniker 1992, 1995, 1996 und 2000 die meistverkaufte Goldmünze der Welt.</p>` },
      { h: 'Wiener Philharmoniker verkaufen', html: `<p>Banken mit Edelmetallhandel nehmen den Philharmoniker ebenso an wie Goldhändler. Weil er sich leicht weiterverkaufen lässt, liegt der Ankaufspreis nah am Goldwert. Bei kleinen Teilstücken sieht das anders aus: Eine 1/25 Unze bringt je Gramm spürbar weniger als die ganze Unze. Haben Sie mehrere davon, bieten Sie sie zusammen an und lassen Sie sich den Preis je Stück nennen.</p>
<p>Den Ablauf eines Verkaufs beschreibt <a href="/gold-verkaufen/">Gold verkaufen</a>. Den Philharmoniker aus Silber bewerten Sie unter <a href="/philharmoniker-silber-wert/">Wiener Philharmoniker Silber</a>.</p>` }
    ],
    faq: [['Wie viel Gold ist in einem Wiener Philharmoniker?','Die 1-Unzen-Münze enthält 31,1035 g Feingold mit einem Feingehalt von 999,9.'],['Welche Größen gibt es vom Philharmoniker?','Regulär 1 Unze, 1/2, 1/4, 1/10 und 1/25 Unze. Dazu kamen Sonderausgaben zu 20 Unzen (2009) und 1.000 Unzen (2004).'],['Ist der Wiener Philharmoniker mehrwertsteuerfrei?','Ja. Er gilt in Deutschland als Anlagegold, beim Kauf fällt deshalb keine Mehrwertsteuer an. Verkaufen Sie als Privatperson, entsteht ohnehin keine.']]
  },
  {
    slug: 'american-eagle-gold-wert',
    nav: 'American Eagle',
    inNav: false,
    group: 'muenzen',
    keywords: 'american eagle gold wert · american eagle goldmünze · gold eagle 1 oz',
    title: 'American Eagle Gold: Wert heute in Euro, 1 bis 1/10 Unze',
    description: 'Was ist ein American Eagle aus Gold wert? Goldwert der 22-karätigen US-Münze nach aktuellem Kurs, Daten zu Gewicht und Legierung und Ankaufspreise.',
    h1: 'American Eagle Gold: Was ist die Münze heute wert?',
    intro: 'Der American Eagle ist die offizielle Goldmünze der USA. Er wiegt 33,93 g und enthält genau eine Feinunze Gold, legiert mit Silber und Kupfer zu 22 Karat.',
    calc: { type: 'coins', preset: 'eagle' },
    sections: [
      { h: 'American Eagle: Daten und Größen', html: `<p>Ein American Eagle zu 1 Unze enthält 31,1 g Feingold und ist heute rund <span data-price="goldozv">–</span> wert. Gemeint ist der reine Goldwert.</p>
<div class="table-wrap"><table><tbody><tr><th scope="row">Ausgabeland</th><td>USA (United States Mint)</td></tr><tr><th scope="row">Erstausgabe</th><td>1986</td></tr><tr><th scope="row">Nennwert (1 Unze)</th><td>50 US-Dollar</td></tr><tr><th scope="row">Feingehalt</th><td>916,7 (22 Karat), legiert mit Silber und Kupfer</td></tr><tr><th scope="row">Gewicht</th><td>33,93 g</td></tr><tr><th scope="row">Feingold</th><td>31,1035 g (1 Unze)</td></tr></tbody></table></div>
<p>Die Vorderseite zeigt Lady Liberty nach einem Entwurf von Augustus Saint-Gaudens. Auf der Rückseite war bis 2021 eine Adlerfamilie zu sehen, seit Mitte 2021 ein Adlerkopf.</p>
<div class="table-wrap"><table><thead><tr><th>Ausführung</th><th class="num">Feingold</th><th class="num">Goldwert heute</th></tr></thead><tbody><tr><td>1 Unze</td><td class="num">31,10 g</td><td class="num"><span data-price="goldozv">–</span></td></tr><tr><td>1/2 Unze</td><td class="num">15,55 g</td><td class="num"><span data-price="goldq15552">–</span></td></tr><tr><td>1/4 Unze</td><td class="num">7,78 g</td><td class="num"><span data-price="goldq7776">–</span></td></tr><tr><td>1/10 Unze</td><td class="num">3,11 g</td><td class="num"><span data-price="goldq3110">–</span></td></tr></tbody></table></div>` },
      { h: 'Warum wiegt ein American Eagle mehr als eine Unze?', html: `<p>Die Münze besteht aus 22-karätigem Gold. Silber und Kupfer machen sie härter und kratzfester, erhöhen aber das Gewicht auf 33,93 g. Für den Wert zählt nur das Feingold, also genau eine Unze. Das ist gleich viel wie beim <a href="/maple-leaf-gold-wert/">Maple Leaf</a> oder <a href="/kruegerrand-wert/">Krügerrand</a>.</p>` },
      { h: 'Jahrgang in römischen Zahlen, Typ 1 und Typ 2', html: `<p>Die Jahrgänge 1986 bis 1991 tragen das Prägejahr in römischen Ziffern, 1986 etwa als „MCMLXXXVI“. Ab 1992 steht die Jahreszahl in arabischen Ziffern. So lassen sich die frühen Jahrgänge auf einen Blick erkennen.</p>
<p>Händler unterscheiden zwei Typen. Typ 1 mit der Adlerfamilie wurde von 1986 bis Mitte 2021 geprägt, seitdem gibt es Typ 2 mit dem Adlerkopf. Die Vorderseite übernimmt in beiden Fällen das Motiv der 20-Dollar-Goldmünze „Double Eagle“ von 1907. Beim Ankauf zahlen Händler für beide Typen dasselbe.</p>` },
      { h: 'Echten American Eagle erkennen', html: `<p>Die 1-Unzen-Münze misst 32,7 mm, ist 2,87 mm dick und wiegt 33,93 g. Wer 31,1 g erwartet, hält eine echte Münze schnell für falsch. Das Mehrgewicht stammt von Silber und Kupfer in der Legierung.</p>
<p>Anlagemünzen tragen kein Münzzeichen. Ein kleines „W“ unter der Jahreszahl steht für die Münzstätte West Point und markiert Sammlerausgaben in polierter Platte oder in der Ausführung „Burnished“. Sie kosten beim Kauf mehr und können auch beim Verkauf mehr bringen. Nicht verwechseln sollten Sie den Eagle mit dem American Buffalo, den die US Mint seit 2006 aus Feingold prägt.</p>` },
      { h: 'American Eagle verkaufen', html: `<p>Hierzulande ist der American Eagle seltener als Krügerrand oder Philharmoniker. Größere Goldhändler kaufen ihn trotzdem ohne Weiteres an, und zwar nah am Goldwert. Haben Sie eine Ausgabe mit „W“, fragen Sie ausdrücklich nach dem Sammlerwert. Sonst wird sie oft nur nach ihrem Goldgehalt bewertet.</p>
<p>Wie Sie Angebote vergleichen und was beim Termin passiert, steht unter <a href="/gold-verkaufen/">Gold verkaufen</a>.</p>` }
    ],
    faq: [['Wie viel Gold ist in einem American Eagle?','Eine 1-Unzen-Münze enthält 31,1035 g Feingold, obwohl sie insgesamt 33,93 g wiegt.'],['Ist ein American Eagle weniger wert als ein Maple Leaf?','Nein. Beide enthalten genau eine Unze Gold und werden nah am Goldpreis angekauft.'],['Muss ich Steuern zahlen, wenn ich einen American Eagle verkaufe?','Mehrwertsteuer fällt bei Anlagegold nicht an. Den Gewinn müssen Privatpersonen nur versteuern, wenn zwischen Kauf und Verkauf weniger als ein Jahr liegt.']]
  },
  {
    slug: 'britannia-gold-wert',
    nav: 'Britannia',
    inNav: false,
    group: 'muenzen',
    keywords: 'britannia gold wert · britannia goldmünze · britannia 1 oz gold',
    title: 'Britannia Gold: Wert heute in Euro, 1 bis 1/10 Unze',
    description: 'Was ist eine Britannia aus Gold wert? Aktueller Goldwert der britischen Anlagemünze, Unterschiede alter und neuer Jahrgänge und was Händler zahlen.',
    h1: 'Britannia Gold: Was ist die Münze heute wert?',
    intro: 'Die Britannia der Royal Mint enthält pro Unzen-Münze 31,1035 g Feingold. Jahrgänge bis 2012 bestehen aus 22-karätigem Gold und wiegen 34,05 g, seit 2013 aus Feingold (999,9).',
    calc: { type: 'coins', preset: 'britannia' },
    sections: [
      { h: 'Britannia: Daten und Größen', html: `<p>Eine Britannia zu 1 Unze enthält 31,1 g Feingold und ist heute rund <span data-price="goldozv">–</span> wert (reiner Goldwert).</p>
<div class="table-wrap"><table><tbody><tr><th scope="row">Ausgabeland</th><td>Großbritannien (The Royal Mint)</td></tr><tr><th scope="row">Erstausgabe</th><td>1987</td></tr><tr><th scope="row">Nennwert (1 Unze)</th><td>100 Pfund</td></tr><tr><th scope="row">Feingehalt</th><td>999,9 seit 2013; 1987–2012: 916,7 (22 Karat)</td></tr><tr><th scope="row">Gewicht</th><td>31,1035 g (seit 2013), davor 34,05 g</td></tr><tr><th scope="row">Feingold</th><td>31,1035 g (1 Unze)</td></tr></tbody></table></div>
<p>Die Britannia zeigt die Personifikation Großbritanniens mit Schild und Dreizack. Seit 2021 tragen neue Jahrgänge zusätzliche Sicherheitsmerkmale gegen Fälschungen.</p>
<div class="table-wrap"><table><thead><tr><th>Ausführung</th><th class="num">Feingold</th><th class="num">Goldwert heute</th></tr></thead><tbody><tr><td>1 Unze</td><td class="num">31,10 g</td><td class="num"><span data-price="goldozv">–</span></td></tr><tr><td>1/2 Unze</td><td class="num">15,55 g</td><td class="num"><span data-price="goldq15552">–</span></td></tr><tr><td>1/4 Unze</td><td class="num">7,78 g</td><td class="num"><span data-price="goldq7776">–</span></td></tr><tr><td>1/10 Unze</td><td class="num">3,11 g</td><td class="num"><span data-price="goldq3110">–</span></td></tr></tbody></table></div>` },
      { h: 'Alte und neue Britannia unterscheiden', html: `<p>Bis 2012 war die Britannia aus 22-karätigem Gold: 1987 bis 1989 mit Kupfer, ab 1990 mit Silber legiert. Diese Münzen wiegen 34,05 g und enthalten trotzdem genau eine Unze Gold. Seit 2013 ist die Britannia aus Feingold (999,9). Für den Goldwert ist der Jahrgang egal.</p>` },
      { h: 'Britannia verkaufen', html: `<p>Händler verkaufen die Britannia unverändert weiter und zahlen darum nah am Goldpreis. Den Ablauf eines Verkaufs beschreibt die Seite <a href="/gold-verkaufen/">Gold verkaufen</a>.</p>` }
    ],
    faq: [['Wie viel Gold ist in einer Britannia?','Jede 1-Unzen-Britannia enthält 31,1035 g Feingold, die alten 22-karätigen Jahrgänge genauso wie die neuen aus 999,9er Gold.'],['Warum wiegen alte Britannias mehr?','Weil sie bis 2012 mit Kupfer oder Silber legiert waren. Das zusätzliche Metall erhöht das Gewicht, nicht den Goldgehalt.'],['Ist die Britannia mehrwertsteuerfrei?','Ja. Die Britannia gilt als Anlagegold (§ 25c UStG), der Kauf ist umsatzsteuerfrei. Private Verkäufer zahlen beim Verkauf ebenfalls keine Umsatzsteuer.']]
  },
  {
    slug: 'kaenguru-gold-wert',
    nav: 'Känguru (Nugget)',
    inNav: false,
    group: 'muenzen',
    keywords: 'känguru gold wert · nugget goldmünze wert · australian kangaroo gold · känguru 1 oz',
    title: 'Känguru Gold (Nugget): Wert heute in Euro, alle Größen',
    description: 'Was ist eine Känguru-Goldmünze aus Australien wert? Goldwert der Nugget-Münze nach aktuellem Kurs, Daten zur Perth Mint und Ankaufspreise.',
    h1: 'Känguru Gold: Was ist die australische Goldmünze heute wert?',
    intro: 'Die Goldmünze der australischen Perth Mint kennen viele noch als „Nugget“, international heißt sie Australian Kangaroo. Wählen Sie im Rechner Größe und Anzahl, Teilstücke stehen als „Teilstück 1/2 Unze“ und so weiter in der Liste.',
    calc: { type: 'coins', preset: 'kaenguru' },
    sections: [
      { h: 'Känguru-Goldmünze: Daten und Größen', html: `<p>Eine Känguru-Goldmünze zu 1 Unze enthält 31,1 g Feingold. Ihr Goldwert liegt heute bei rund <span data-price="goldozv">–</span>.</p>
<div class="table-wrap"><table><tbody><tr><th scope="row">Ausgabeland</th><td>Australien (Perth Mint)</td></tr><tr><th scope="row">Erstausgabe</th><td>1986 (bis 1988 mit Nugget-Motiv)</td></tr><tr><th scope="row">Nennwert (1 Unze)</th><td>100 Australische Dollar</td></tr><tr><th scope="row">Feingehalt</th><td>999,9</td></tr><tr><th scope="row">Gewicht</th><td>31,1035 g</td></tr><tr><th scope="row">Feingold</th><td>31,1035 g (1 Unze)</td></tr></tbody></table></div>
<div class="table-wrap"><table><thead><tr><th>Ausführung</th><th class="num">Feingold</th><th class="num">Goldwert heute</th></tr></thead><tbody><tr><td>1 Unze</td><td class="num">31,10 g</td><td class="num"><span data-price="goldozv">–</span></td></tr><tr><td>1/2 Unze</td><td class="num">15,55 g</td><td class="num"><span data-price="goldq15552">–</span></td></tr><tr><td>1/4 Unze</td><td class="num">7,78 g</td><td class="num"><span data-price="goldq7776">–</span></td></tr><tr><td>1/10 Unze</td><td class="num">3,11 g</td><td class="num"><span data-price="goldq3110">–</span></td></tr></tbody></table></div>` },
      { h: 'Vom Nugget zum Känguru', html: `<p>Die Perth Mint prägt seit 1899 Münzen und gehört dem Bundesstaat Western Australia. 1986 brachte sie die Münze als „Australian Nugget“ heraus. Bis 1988 zeigte sie berühmte Goldnuggets aus australischen Funden, ab 1989 ein Känguru. Im deutschen Handel hat sich der alte Name trotzdem gehalten.</p>
<p>Neben den Größen von 1/20 bis 1 Unze gibt es die Münze zu 2 und 10 Unzen und zu einem Kilogramm. 2011 prägte die Perth Mint sogar eine Känguru-Münze aus einer Tonne Gold, mit einem Nennwert von einer Million australischen Dollar.</p>` },
      { h: 'Spielt der Jahrgang eine Rolle?', html: `<p>Für den Goldwert nicht, jeder Jahrgang enthält gleich viel Gold. Das Känguru-Motiv wechselt bei den meisten Größen jedes Jahr, die Auflage der Anlagemünzen ist aber nicht begrenzt. Begrenzt sind nur Ausgaben in polierter Platte und Sonderprägungen. Solche Stücke und frühe Nugget-Jahrgänge handeln Sammler teils über dem Goldwert. Eine Prüfung lohnt sich vor allem, wenn Originaletui und Zertifikat noch vorhanden sind.</p>` },
      { h: 'Echte Känguru-Goldmünze erkennen', html: `<p>Die 1-Unzen-Münze misst 32,6 mm und wiegt 31,1 g, je nach Jahrgang ist sie knapp 3 mm dick. Prüfen Sie Gewicht und Durchmesser zusammen, Fälschungen stimmen selten bei beidem. Die Vorderseite zeigt den Monarchen und den Nennwert. Auf der Rückseite stehen neben dem Känguru Jahrgang, Gewicht und Feingehalt sowie ein kleines „P“ für Perth.</p>` },
      { h: 'Känguru (Nugget) verkaufen', html: `<p>Für Händler ist die Känguru-Münze eine gängige Anlagemünze wie der <a href="/maple-leaf-gold-wert/">Maple Leaf</a> oder der <a href="/philharmoniker-gold-wert/">Philharmoniker</a>, entsprechend nah am Goldwert liegt der Ankaufspreis. Weil das Motiv jedes Jahr anders aussieht, nennen Sie bei einer Anfrage am besten gleich Jahrgang und Größe. Kapseln und Zertifikate gehören mit zum Verkauf.</p>
<p>Wie Sie Angebote vergleichen, erklärt <a href="/gold-verkaufen/">Gold verkaufen</a>.</p>` }
    ],
    faq: [['Ist Känguru dasselbe wie Nugget?','Ja. Es ist dieselbe Münze der Perth Mint, bis 1988 mit Nugget-Motiv und seit 1989 mit Känguru.'],['Wie viel Gold ist in einer Känguru-Münze?','Die 1-Unzen-Münze enthält 31,1035 g Feingold mit einem Feingehalt von 999,9.'],['Ist die Känguru-Goldmünze mehrwertsteuerfrei?','Ja. Sie erfüllt die Anforderungen an Anlagegold und wird in Deutschland ohne Mehrwertsteuer verkauft. Auch der Gewinn bleibt für Privatpersonen steuerfrei, wenn zwischen Kauf und Verkauf mehr als ein Jahr liegt.']]
  },
  {
    slug: 'vreneli-wert',
    nav: 'Vreneli',
    inNav: false,
    group: 'muenzen',
    keywords: 'vreneli wert 390 (KD 18) · vreneli gold wert · 20 franken gold wert · 10 franken vreneli wert',
    title: 'Vreneli Wert in Euro: Was ist ein 20-Franken-Vreneli wert?',
    description: 'Was ist ein Vreneli wert? Goldwert für 20 und 10 Franken Vreneli nach aktuellem Kurs, Gewicht und Feingehalt sowie Hinweise zu seltenen Jahrgängen.',
    h1: 'Vreneli Wert: Was ist ein 20-Franken-Vreneli heute wert?',
    intro: 'Das Vreneli ist die bekannteste Goldmünze der Schweiz und liegt in vielen Familien seit Generationen im Schrank. Im Rechner stellen Sie 20 oder 10 Franken ein und bekommen den Goldwert zum aktuellen Kurs.',
    calc: { type: 'coins', preset: 'vreneli' },
    sections: [
      { h: 'Vreneli: 20 und 10 Franken im Vergleich', html: `<p>Ein 20-Franken-Vreneli enthält 5,806 g Feingold und ist heute rund <span data-price="goldq5806">–</span> wert. Beim 10-Franken-Vreneli ist es die Hälfte, also rund <span data-price="goldq2903">–</span> Goldwert.</p>
<div class="table-wrap"><table><tbody><tr><th scope="row">Ausgabeland</th><td>Schweiz (Eidgenössische Münzstätte Bern)</td></tr><tr><th scope="row">Prägejahre</th><td>20 Franken 1897 bis 1949, 10 Franken 1911 bis 1922 (nicht in jedem Jahr)</td></tr><tr><th scope="row">Feingehalt</th><td>900</td></tr><tr><th scope="row">Gewicht</th><td>6,45 g (20 Franken) · 3,226 g (10 Franken)</td></tr><tr><th scope="row">Feingold</th><td>5,806 g (20 Franken) · 2,903 g (10 Franken)</td></tr></tbody></table></div>
<p>Die Vorderseite zeigt den Kopf der Helvetia vor einem Alpenpanorama. Den Spitznamen „Vreneli“, eine Koseform von Verena, gab ihr der Volksmund. Die Rückseite zeigt das Schweizer Wappen auf einem Eichenzweig mit Nennwert und Jahrgang, neben der Jahreszahl steht das „B“ der Münzstätte Bern.</p>
<div class="table-wrap"><table><thead><tr><th>Ausführung</th><th class="num">Feingold</th><th class="num">Goldwert heute</th></tr></thead><tbody><tr><td>20 Franken</td><td class="num">5,806 g</td><td class="num"><span data-price="goldq5806">–</span></td></tr><tr><td>10 Franken</td><td class="num">2,903 g</td><td class="num"><span data-price="goldq2903">–</span></td></tr></tbody></table></div>` },
      { h: 'Welche Vreneli-Jahrgänge sind selten?', html: `<p>Die allermeisten Vreneli wurden in großen Mengen geprägt und werden nah am Goldwert gehandelt. Als seltenster regulärer Jahrgang des 20-Franken-Stücks gilt 1926, von dem nur 50.000 Stück entstanden. Auch einige frühe Jahrgänge haben kleine Auflagen. Was ein Sammler dafür zahlt, hängt vor allem vom Erhaltungszustand ab.</p>
<p>Am häufigsten ist die Jahreszahl 1935 mit den Buchstaben „L-B“. Diese Stücke wurden erst 1945 bis 1947 nachgeprägt und werden zum Goldwert gehandelt. „L“ steht für „Lingot“, das französische Wort für Barren.</p>` },
      { h: 'Echtes Vreneli erkennen', html: `<p>Das 20-Franken-Vreneli wird häufig gefälscht. Prüfen Sie Gewicht (6,45 g) und Durchmesser (21 mm) und achten Sie auf ein scharfes Relief im Haar und in den Bergen. Gefälschte Stücke wirken oft zu glatt oder haben einen unsauberen Rand. Bei Erbstücken mit seltener Jahreszahl lohnt der Gang zu einem Münzhändler, der die Münze unter der Lupe begutachtet.</p>` },
      { h: 'Vreneli verkaufen', html: `<p>Goldhändler zahlen für gängige Vreneli einen Preis knapp unter dem Goldwert. Haben Sie einen seltenen Jahrgang oder eine Münze ohne Kratzer, fragen Sie zusätzlich bei einem Münzhändler nach, denn ein Goldankauf bewertet nur das Gewicht.</p>
<p>Aus derselben Zeit stammen die <a href="/20-mark-gold-wert/">20-Mark-Goldmünzen des Kaiserreichs</a>, die oft im gleichen Nachlass liegen.</p>` }
    ],
    faq: [['Wie viel Gold ist in einem Vreneli?','Ein 20-Franken-Vreneli enthält 5,806 g Feingold, ein 10-Franken-Vreneli 2,903 g.'],['Welcher Vreneli-Jahrgang ist am meisten wert?','Beim 20-Franken-Stück vor allem 1926 mit nur 50.000 Exemplaren. Wie viel ein Sammler zahlt, hängt stark vom Erhaltungszustand ab.'],['Muss ich beim Kauf eines Vreneli Mehrwertsteuer zahlen?','Das 20-Franken-Vreneli gilt als Anlagegold und ist steuerfrei. Kostet eine Münze wegen ihres Sammlerwerts mehr als 180 % ihres Goldwerts, kann Umsatzsteuer anfallen. Privatleute zahlen beim Verkauf keine.']]
  },
  {
    slug: '20-mark-gold-wert',
    nav: '20 Mark Gold',
    inNav: false,
    group: 'muenzen',
    keywords: '20 mark gold wert 40 · 20 goldmark wert · 20 mark goldmünze kaiserreich · 10 mark gold wert',
    title: '20 Mark Gold Wert: Was ist eine 20-Mark-Goldmünze wert?',
    description: 'Was ist eine 20-Mark-Goldmünze aus dem Kaiserreich wert? Goldwert für 20 und 10 Mark nach aktuellem Kurs, Prägeländer und Hinweise zum Sammlerwert.',
    h1: '20 Mark Gold: Was ist eine 20-Mark-Goldmünze heute wert?',
    intro: 'Goldmünzen zu 20 und 10 Mark stammen aus dem Deutschen Kaiserreich und sind in vielen Erbschaften zu finden. Ein 20-Mark-Stück enthält 7,168 g Feingold, ein 10-Mark-Stück 3,584 g.',
    calc: { type: 'coins', preset: '20mark' },
    sections: [
      { h: '20 und 10 Mark Gold im Vergleich', html: `<p>Eine 20-Mark-Goldmünze enthält 7,168 g Feingold und ist heute rund <span data-price="goldq7168">–</span> wert. Die 10-Mark-Münze enthält halb so viel, das sind rund <span data-price="goldq3584">–</span>.</p>
<div class="table-wrap"><table><tbody><tr><th scope="row">Ausgabeland</th><td>Deutsches Kaiserreich (verschiedene Länder)</td></tr><tr><th scope="row">Prägejahre</th><td>1871 bis 1915</td></tr><tr><th scope="row">Feingehalt</th><td>900</td></tr><tr><th scope="row">Gewicht</th><td>7,965 g (20 Mark) · 3,982 g (10 Mark)</td></tr><tr><th scope="row">Feingold</th><td>7,168 g (20 Mark) · 3,584 g (10 Mark)</td></tr></tbody></table></div>
<p>Viele Bundesstaaten des Kaiserreichs prägten eigene Goldmünzen mit dem Porträt seines Herrschers. Die freien Städte Hamburg, Bremen und Lübeck zeigen statt eines Porträts ihr Wappen. Auf der Rückseite steht immer der Reichsadler.</p>
<div class="table-wrap"><table><thead><tr><th>Ausführung</th><th class="num">Feingold</th><th class="num">Goldwert heute</th></tr></thead><tbody><tr><td>20 Mark</td><td class="num">7,168 g</td><td class="num"><span data-price="goldq7168">–</span></td></tr><tr><td>10 Mark</td><td class="num">3,584 g</td><td class="num"><span data-price="goldq3584">–</span></td></tr></tbody></table></div>` },
      { h: 'Was bedeutet der Buchstabe auf der Münze?', html: `<p>Unter dem Porträt oder dem Adler steht ein Buchstabe für die Prägestätte. A steht für Berlin, D für München, E für Muldenhütten bei Freiberg (bis 1887 Dresden), F für Stuttgart, G für Karlsruhe und J für Hamburg. Name und Bild des Herrschers verraten das Land, etwa „Wilhelm II. Deutscher Kaiser König v. Preussen“.</p>
<p>Am häufigsten sind preußische Stücke mit Wilhelm II., sie werden nah am Goldwert gehandelt. Münzen kleiner Länder wie Schwarzburg, Reuß oder Waldeck wurden nur in winzigen Auflagen geprägt. Für gut erhaltene Exemplare zahlen Sammler ein Vielfaches des Goldwerts.</p>` },
      { h: 'Warum es heute weniger Goldmark gibt', html: `<p>Im Ersten Weltkrieg wurde die Bevölkerung aufgerufen, Goldmünzen gegen Papiergeld einzutauschen. Viele Familien gaben ihr Gold ab, ein großer Teil wurde eingeschmolzen. Was heute noch auftaucht, lag meist über Generationen in einer Schatulle.</p>` },
      { h: '20 Mark Gold verkaufen', html: `<p>Schauen Sie vor dem Verkauf nach, aus welchem Land die Münze stammt. Bei einem preußischen oder bayerischen Stück reicht meist ein Angebot vom Goldankauf. Steht auf der Münze ein kleineres Land, holen Sie zusätzlich die Einschätzung eines Münzhändlers ein. Reinigen Sie die Münzen vorher nicht, Sammler zahlen für unberührte Oberflächen mehr.</p>
<p>Den Ablauf vom ersten Angebot bis zur Auszahlung beschreibt <a href="/gold-verkaufen/">Gold verkaufen</a>.</p>` }
    ],
    faq: [['Wie viel Gold ist in einer 20-Mark-Münze?','Eine 20-Mark-Goldmünze enthält 7,168 g Feingold, eine 10-Mark-Münze 3,584 g.'],['Sind 20-Mark-Goldmünzen mehr wert als ihr Gold?','Gängige preußische Stücke kaum. Münzen kleiner Länder, seltene Jahrgänge und sehr gut erhaltene Exemplare können deutlich mehr bringen.'],['Was bedeutet der Buchstabe auf der 20-Mark-Münze?','Er nennt die Prägestätte, zum Beispiel A für Berlin, D für München oder J für Hamburg.']]
  },
  {
    slug: 'sovereign-gold-wert',
    nav: 'Sovereign',
    inNav: false,
    group: 'muenzen',
    keywords: 'sovereign gold wert · sovereign goldmünze · half sovereign wert',
    title: 'Sovereign Gold Wert in Euro: Sovereign und Half Sovereign',
    description: 'Was ist ein Sovereign aus Gold wert? Goldwert für Sovereign und Half Sovereign nach aktuellem Kurs, Daten der Royal Mint und was Händler zahlen.',
    h1: 'Sovereign Gold: Was ist ein Sovereign heute wert?',
    intro: 'Der Sovereign ist die klassische britische Goldmünze und wird seit 1817 in nahezu gleicher Größe und Legierung geprägt. Für Sovereign und Half Sovereign zeigt der Rechner den Goldwert nach dem heutigen Kurs.',
    calc: { type: 'coins', preset: 'sovereign' },
    sections: [
      { h: 'Sovereign und Half Sovereign im Vergleich', html: `<p>Ein Sovereign enthält 7,322 g Feingold und ist heute rund <span data-price="goldq7322">–</span> wert. Ein Half Sovereign kommt auf rund <span data-price="goldq3661">–</span>.</p>
<div class="table-wrap"><table><tbody><tr><th scope="row">Ausgabeland</th><td>Großbritannien (The Royal Mint)</td></tr><tr><th scope="row">Erstausgabe (moderner Sovereign)</th><td>1817</td></tr><tr><th scope="row">Nennwert</th><td>1 Pfund</td></tr><tr><th scope="row">Feingehalt</th><td>916,7 (22 Karat)</td></tr><tr><th scope="row">Gewicht</th><td>7,988 g (Sovereign) · 3,994 g (Half Sovereign)</td></tr><tr><th scope="row">Feingold</th><td>7,322 g (Sovereign) · 3,661 g (Half Sovereign)</td></tr></tbody></table></div>
<p>Die Rückseite zeigt den heiligen Georg im Kampf mit dem Drachen nach einem Entwurf von Benedetto Pistrucci, die Vorderseite den jeweiligen britischen Monarchen. Größe und Goldgehalt haben sich seit über 200 Jahren kaum verändert.</p>
<div class="table-wrap"><table><thead><tr><th>Ausführung</th><th class="num">Feingold</th><th class="num">Goldwert heute</th></tr></thead><tbody><tr><td>Sovereign</td><td class="num">7,322 g</td><td class="num"><span data-price="goldq7322">–</span></td></tr><tr><td>Half Sovereign</td><td class="num">3,661 g</td><td class="num"><span data-price="goldq3661">–</span></td></tr></tbody></table></div>` },
      { h: 'Monarch, Jahrgang und Prägestätte', html: `<p>Auf alten Sovereigns finden Sie Georg III., Victoria, Edward VII. oder Georg V., auf neuen Elizabeth II. und inzwischen Charles III. Viele Stücke vor 1932 stammen nicht aus London. Die Royal Mint betrieb Zweigstellen im Empire, deren Münzen ein kleines Münzzeichen tragen: S für Sydney, M für Melbourne, P für Perth, C für Ottawa, I für Bombay und SA für Pretoria.</p>
<p>Häufige Jahrgänge mit Georg V. oder Edward VII. werden nah am Goldwert gehandelt. Mehr zahlen Sammler für frühe Victoria-Stücke, seltene Zweigstellen und Münzen in sehr gutem Zustand.</p>` },
      { h: 'Wie erkenne ich einen echten Sovereign?', html: `<p>Ein Sovereign misst 22,05 mm und wiegt 7,99 g. Durch die 22-karätige Legierung mit Kupfer hat er einen etwas rötlicheren Ton als Feingoldmünzen. Weil Sovereigns seit langem weltweit gehandelt werden, sind auch Fälschungen im Umlauf, oft mit falschem Gewicht oder verwaschenem Drachenrelief. Eine Feinwaage und eine Schieblehre schließen die meisten davon aus.</p>` },
      { h: 'Sovereign verkaufen', html: `<p>In Deutschland kaufen die meisten Goldhändler Sovereigns an, bezahlt wird nah am Goldwert. Für ein seltenes Stück lohnt sich ein Münzhändler, der Jahrgang und Münzzeichen bewertet.</p>
<p>Weitere historische Münzen finden Sie im <a href="/goldmuenzen-wert/">Goldmünzen-Rechner</a>, die moderne britische Anlagemünze unter <a href="/britannia-gold-wert/">Britannia Gold</a>.</p>` }
    ],
    faq: [['Wie viel Gold ist in einem Sovereign?','Ein Sovereign enthält 7,322 g Feingold, ein Half Sovereign 3,661 g.'],['Ist ein alter Sovereign mehr wert?','Nicht automatisch. Viele alte Jahrgänge werden nah am Goldwert gehandelt. Einen Sammlerwert haben vor allem seltene Jahrgänge und Zweigstellen-Prägungen in gutem Zustand.'],['Ist der Sovereign mehrwertsteuerfrei?','Ja, wenn er zum üblichen Preis gehandelt wird, denn er gilt als Anlagegold. Bei Sammlerstücken, die mehr als 180 % ihres Goldwerts kosten, kann Umsatzsteuer anfallen.']]
  },
  {
    slug: 'dukat-gold-wert',
    nav: 'Dukat',
    inNav: false,
    group: 'muenzen',
    keywords: 'dukat gold wert · 1 dukat wert · 4 dukaten wert · dukat 1915',
    title: 'Dukat Gold Wert: Was sind 1 und 4 Dukaten wert?',
    description: 'Was ist ein österreichischer Dukat wert? Goldwert für 1 und 4 Dukaten nach aktuellem Kurs und warum alle Dukaten die Jahreszahl 1915 tragen.',
    h1: 'Dukat Gold: Was ist ein österreichischer Dukat heute wert?',
    intro: 'Österreichische Dukaten verschenkt man gern zur Taufe oder Hochzeit, entsprechend oft tauchen sie im Nachlass auf. Ein 1-fach-Dukat enthält 3,442 g Feingold, der 4-fach-Dukat 13,768 g.',
    calc: { type: 'coins', preset: 'dukat1' },
    sections: [
      { h: '1 und 4 Dukaten im Vergleich', html: `<p>Ein einfacher Gold-Dukat enthält 3,442 g Feingold und ist heute rund <span data-price="goldq3442">–</span> wert. Der 4-fach-Dukat mit 13,768 g kommt auf rund <span data-price="goldq13768">–</span>.</p>
<div class="table-wrap"><table><tbody><tr><th scope="row">Ausgabeland</th><td>Österreich (Münze Österreich)</td></tr><tr><th scope="row">Jahreszahl</th><td>1915 (offizielle Nachprägung)</td></tr><tr><th scope="row">Feingehalt</th><td>986 (rund 23,7 Karat)</td></tr><tr><th scope="row">Gewicht</th><td>3,491 g (1 Dukat) · 13,964 g (4 Dukaten)</td></tr><tr><th scope="row">Feingold</th><td>3,442 g (1 Dukat) · 13,768 g (4 Dukaten)</td></tr></tbody></table></div>
<p>Beide Größen zeigen Kaiser Franz Joseph I., auf der Rückseite den Doppeladler. Mit 986er Gold sind Dukaten fast so rein wie Feingold.</p>
<div class="table-wrap"><table><thead><tr><th>Ausführung</th><th class="num">Feingold</th><th class="num">Goldwert heute</th></tr></thead><tbody><tr><td>1 Dukat</td><td class="num">3,442 g</td><td class="num"><span data-price="goldq3442">–</span></td></tr><tr><td>4 Dukaten</td><td class="num">13,768 g</td><td class="num"><span data-price="goldq13768">–</span></td></tr></tbody></table></div>` },
      { h: 'Warum steht auf jedem Dukaten 1915?', html: `<p>Die Münze Österreich prägt Dukaten bis heute als offizielle Nachprägung mit der Jahreszahl 1915. Wer einen Dukaten von 1915 erbt, hat also mit großer Wahrscheinlichkeit eine Geschenk- und Anlagemünze, die nah am Goldwert gehandelt wird. Echte ältere Dukaten mit anderen Jahreszahlen können einen Sammlerwert haben.</p>` },
      { h: 'Dukaten als Schmuck: Henkel und Fassung', html: `<p>Der 4-fach-Dukat misst rund 40 mm und ist dabei sehr dünn. Viele Stücke wurden deshalb als Anhänger gefasst oder mit einem Henkel versehen. Bei älteren Dukaten mindert eine Fassung den Sammlerwert, bei den Nachprägungen von 1915 zählt ohnehin nur das Gold. Die Fassung rechnet der Händler getrennt nach ihrem Stempel ab, meist <a href="/585-gold-wert/">585er Gold</a>.</p>
<p>Lösen Sie eine Fassung nicht selbst. Dabei verkratzt oder verbiegt die weiche Münze leicht, und der Goldwert bleibt ohnehin gleich.</p>` },
      { h: 'Dukat verkaufen', html: `<p>Lose Dukaten in gutem Zustand kauft jeder Goldhändler nah am Goldwert an. Beim leichten einfachen Dukaten fällt der Abschlag je Gramm etwas größer aus als bei Unzenmünzen.</p>
<p>Neben Dukaten liegen in österreichischen Nachlässen oft auch <a href="/philharmoniker-gold-wert/">Wiener Philharmoniker</a>. Wie ein Verkauf abläuft, steht unter <a href="/gold-verkaufen/">Gold verkaufen</a>.</p>` }
    ],
    faq: [['Wie viel Gold ist in einem Dukaten?','Ein 1-Dukaten-Stück enthält 3,442 g Feingold, ein 4-Dukaten-Stück 13,768 g.'],['Ist ein Dukat von 1915 selten?','Nein. Alle heute geprägten Dukaten tragen die Jahreszahl 1915. Es sind offizielle Nachprägungen, die nah am Goldwert gehandelt werden.'],['Was ist ein Dukat mit Henkel wert?','Seinen Goldwert. Durch Henkel oder Lötspuren verliert er einen möglichen Sammlerwert, das Gold der Münze bleibt aber voll erhalten.']]
  },
  {
    slug: '100-euro-goldmuenze-wert',
    nav: '100 Euro Gold',
    inNav: false,
    group: 'muenzen',
    keywords: '100 euro goldmünze 4.400 (KD 15) · 100 euro goldmünze wert 390 (KD 10) · 20 euro goldmünze 390 · 50 euro goldmünze 210',
    title: '100 Euro Goldmünze Wert: Was ist sie heute wert?',
    description: 'Was ist eine 100-Euro-Goldmünze wert? Goldwert der deutschen 20-, 50-, 100- und 200-Euro-Goldmünzen nach aktuellem Kurs und was Händler beim Ankauf zahlen.',
    h1: '100-Euro-Goldmünze: Was ist sie heute wert?',
    intro: 'Die 100-Euro-Goldmünze enthält 15,55 g Feingold (1/2 Unze), die 50-Euro-Münze 7,78 g, die 20-Euro-Münze 3,89 g. Der Goldwert liegt weit über dem Nennwert und folgt dem aktuellen Goldpreis.',
    calc: { type: 'coins', preset: 'goldeuro100' },
    sections: [
      { h: 'Deutsche Euro-Goldmünzen im Vergleich', html: `<div class="table-wrap"><table><thead><tr><th>Münze</th><th class="num">Feingold</th><th class="num">Goldwert heute</th></tr></thead><tbody><tr><td>200 Euro (nur 2002)</td><td class="num">31,10 g (1 Unze)</td><td class="num"><span data-price="goldozv">–</span></td></tr><tr><td>100 Euro</td><td class="num">15,55 g (1/2 Unze)</td><td class="num"><span data-price="goldq15552">–</span></td></tr><tr><td>50 Euro</td><td class="num">7,78 g (1/4 Unze)</td><td class="num"><span data-price="goldq7776">–</span></td></tr><tr><td>20 Euro</td><td class="num">3,89 g (1/8 Unze)</td><td class="num"><span data-price="goldq3888">–</span></td></tr></tbody></table></div>
<p>Alle Münzen bestehen aus Feingold mit einem Feingehalt von 999,9 und werden im Auftrag des Bundesministeriums der Finanzen geprägt. Die erste 100-Euro-Goldmünze erschien 2002 zur Einführung des Euro. Von 2003 bis 2019 zeigte die Serie Stätten des UNESCO-Welterbes in Deutschland, seitdem folgen weitere Themenreihen. Die 200-Euro-Münze gab es nur 2002.</p>` },
      { h: 'Ist die 100-Euro-Goldmünze nur 100 Euro wert?', html: `<p>Nein. Die Münze ist in Deutschland zwar gesetzliches Zahlungsmittel, aber nur zu ihrem Nennwert von 100 Euro. Ihr Goldwert liegt um ein Vielfaches darüber. Geben Sie sie nie als Zahlungsmittel aus. Dasselbe gilt für die 20- und 50-Euro-Goldmünzen.</p>
<p>Der Ausgabepreis bei der Erstausgabe liegt über dem Goldwert, weil er Prägekosten und einen Sammleraufschlag enthält. Beim späteren Verkauf zahlen Händler meist einen Preis nah am Goldwert.</p>` },
      { h: '100-Euro-Goldmünze verkaufen', html: `<p>Jedes Motiv wird in den fünf deutschen Prägestätten geprägt, erkennbar am Buchstaben A, D, F, G oder J. Komplette Sätze aller fünf Prägestätten, Münzen in Originaletui mit Zertifikat und frühe Jahrgänge erzielen bei Sammlern teils mehr. Fragen Sie in diesem Fall einen Münzhändler.</p>
<p>Weitere Anlage- und Sammlermünzen finden Sie im <a href="/goldmuenzen-wert/">Goldmünzen-Rechner</a>, Silbermünzen wie die 10- und 20-Euro-Gedenkmünzen im <a href="/silbermuenzen-wert/">Silbermünzen-Rechner</a>.</p>` }
    ],
    faq: [['Wie viel Gold ist in einer 100-Euro-Goldmünze?', 'Eine halbe Unze, also 15,55 g Feingold mit einem Feingehalt von 999,9.'], ['Kann ich mit der 100-Euro-Goldmünze bezahlen?', 'Ja, sie ist in Deutschland gesetzliches Zahlungsmittel, aber nur zum Nennwert von 100 Euro. Ihr Goldwert liegt um ein Vielfaches höher.'], ['Ist die 100-Euro-Goldmünze mehrwertsteuerfrei?', 'Ja, solange der Preis nicht wegen eines Sammlerwerts über 180 % des Goldwerts liegt. Dann entfällt die Anlagegold-Befreiung nach § 25c UStG, meist greift die Differenzbesteuerung. Beim Verkauf durch Privatpersonen fällt keine Umsatzsteuer an.']]
  },
  {
    slug: 'silberrechner',
    nav: 'Silber',
    tile: 'Besteck, Schmuck, Barren',
    keywords: 'silberrechner 2.400 (KD 10) · silber wert rechner · silber berechnen (925 → /925-silber-wert/, 800 → /800-silber-wert/)',
    title: 'Silberrechner: Silber Wert berechnen mit aktuellem Kurs',
    description: 'Silberrechner mit aktuellem Kurs: Wert von 925er Sterlingsilber, 800er Silberbesteck und Silberschmuck berechnen, mit Materialwert und Ankaufs-Richtwert.',
    h1: 'Silberrechner: Was ist mein Silber wert?',
    intro: 'Ein Gramm 925er Silber enthält 0,925 g Feinsilber, ein Gramm 800er Besteck 0,8 g. Der Rechner setzt das Gewicht von Schmuck, Besteck und Münzen mit dem aktuellen Silberkurs in Euro um.',
    calc: { type: 'silver', preset: '925', weight: 100 },
    example: { fineness: '925', metal: 'silver', weights: '50,100,250,500,1000' },
    sections: [
      {
        h: 'Stempel 925, 835 und 800',
        html: `<p>Die Zahl im Stempel nennt den Silberanteil in Tausendsteln: 925 (Sterlingsilber) sind 92,5 %, 835 sind 83,5 % und 800 sind 80 % reines Silber. Bei 1,28 € je Gramm Feinsilber (Beispiel) ist ein Gramm 925er Silber 1,18 € wert. Ausführlich je Legierung: <a href="/925-silber-wert/">925 Silber Wert</a>, <a href="/835-silber-wert/">835 Silber Wert</a> und <a href="/800-silber-wert/">800 Silber Preis</a>.</p>`
      },
      {
        h: '800 Silber und Silberbesteck',
        html: `<p>Deutsches Silberbesteck ist häufig mit <strong>800</strong> gestempelt, oft zusammen mit Halbmond und Krone. Es enthält 80 % Silber. Für den Wert zählt das Gesamtgewicht; bei Messern betrachten Sie den Griff getrennt, denn die Klinge ist meist aus Stahl und der Hohlgriff oft mit Kitt beschwert. Ausführlich: <a href="/silberbesteck-wert/">Silberbesteck bewerten und verkaufen</a>. Für Münzen gibt es den Rechner für <a href="/silbermuenzen-wert/">Silbermünzen</a>.</p>`
      },
      {
        h: 'Echtes Silber oder versilbert?',
        html: `<p>Echtes Silber trägt einen Stempel wie <strong>800</strong>, <strong>835</strong> oder <strong>925</strong>. Besteck mit <strong>90</strong> oder <strong>100</strong> ist dagegen <em>versilbert</em>: nur eine dünne Silberschicht auf einem anderen Metall, mit sehr geringem Silberwert.</p>
<p>Silber wird beim Ankauf mit höheren Abschlägen bewertet als Gold, weil der Wert pro Gramm viel niedriger ist und die Aufbereitung gleich viel kostet.</p>`
      }
    ],
    faq: [
      ['Was bedeutet 925 auf Silber?', '925 bedeutet, dass 92,5 % des Gewichts reines Silber sind. Diese Legierung heißt Sterlingsilber.'],
      ['Was ist versilbertes Besteck wert?', 'Sehr wenig. Die Silberschicht wiegt nur wenige Gramm pro Besteckset. Viele Ankäufer nehmen versilberte Ware gar nicht an.'],
      ['Wie viel ist 1 kg 800er Silber wert?', 'Ein Kilogramm 800er Silber enthält 800 g Feinsilber. Bei einem Silberpreis von 1,28 € je Gramm Feinsilber (Beispiel) sind das 1.024 €.']
    ]
  },
  {
    slug: '925-silber-wert',
    nav: '925 Silber',
    inNav: false,
    keywords: '925 silber wert 5.400 (KD 25) · 925 silber 6.600 · 925 silber preis 4.400 · silber 925 wert 2.900 (KD 27) · sterling silber wert',
    title: '925 Silber Wert heute: Preis pro Gramm Sterlingsilber',
    description: 'Was ist 925er Silber wert? Preis pro Gramm für Sterlingsilber nach aktuellem Kurs, Rechner für Schmuck, Besteck und Münzen und Tipps zum Verkauf.',
    h1: '925 Silber Wert: Was ist Sterlingsilber heute wert?',
    intro: 'Ein Gramm 925er Silber enthält 0,925 g Feinsilber. Der Stempel 925 steht auf den meisten Silberketten und Ringen und auf viel modernem Besteck. Der Rechner setzt das Gewicht mit dem aktuellen Silberkurs in Euro um.',
    calc: { type: 'silver', preset: '925', weight: 100 },
    example: { fineness: '925', metal: 'silver', weights: '10,50,100,500,1000' },
    sections: [
      { h: '925 Silber: Preis pro Gramm', html: `<p>1 Gramm 925er Silber ist heute rund <span data-price="silverq925">–</span> wert, 100 Gramm rund <span data-price="silverq92500">–</span> (reiner Silberwert). 925 bedeutet 92,5 % reines Silber, der Rest ist meist Kupfer. Man nennt diese Legierung Sterlingsilber.</p>` },
      { h: 'Stempel: 925, Sterling und Löwe', html: `<p>Sterlingsilber trägt den Stempel <strong>925</strong>, oft auch <strong>Sterling</strong> oder <strong>STG</strong>. Britisches Silber zeigt einen schreitenden Löwen. Bei Schmuck mit Zusatz wie „925 vergoldet“ ist das Grundmetall trotzdem Silber, die dünne Goldschicht hat kaum Wert. Steht dagegen „versilbert“ oder „EPNS“ auf dem Stück, ist es kein massives Silber.</p>` },
      { h: '925 Silber verkaufen', html: `<p>Für Silberschmuck zahlen Ankäufer meist deutlich unter dem Materialwert, weil Verschlüsse, Steine und das Einschmelzen abgezogen werden. Lohnend wird der Verkauf vor allem bei größeren Mengen. Schwere Stücke und Besteck bewerten Sie unter <a href="/silberbesteck-wert/">Silberbesteck Wert</a>, ältere Legierungen unter <a href="/800-silber-wert/">800 Silber</a> und <a href="/835-silber-wert/">835 Silber</a>. Den Ablauf beim Ankauf erklärt <a href="/silber-verkaufen/">Silber verkaufen</a>.</p>` }
    ],
    faq: [['Wie viel Silber ist in 925er Silber?','925er Silber besteht zu 92,5 % aus reinem Silber, also 925 Tausendstel.'],['Ist 925 Silber echtes Silber?','Ja. 925 ist der Stempel für Sterlingsilber, die übliche Legierung für Silberschmuck.'],['Warum läuft 925er Silber an?','Silber reagiert mit Schwefel aus der Luft zu dunklem Silbersulfid, der Kupferanteil beschleunigt das.']]
  },
  {
    slug: '800-silber-wert',
    nav: '800 Silber',
    inNav: false,
    keywords: '800 silber preis 1.900 (KD 12) · silber 800 preis 1.600 · 800 silber 880 · 800 silber wert 140 (KD 5)',
    title: '800 Silber Preis heute: Was ist 800er Silber pro Gramm wert?',
    description: 'Was ist 800er Silber wert? Preis pro Gramm nach aktuellem Silberkurs, Rechner für Ihr Gewicht und woran Sie 800er Silber mit Halbmond und Krone erkennen.',
    h1: '800 Silber Preis: Was ist 800er Silber heute wert?',
    intro: '800er Silber besteht zu 80 % aus Silber und zu 20 % aus Kupfer. Es ist die klassische Legierung für altes deutsches Tafelsilber. Der Rechner setzt Ihr Gewicht mit dem aktuellen Silberkurs in Euro um.',
    calc: { type: 'silver', preset: '800', weight: 100 },
    example: { fineness: '800', metal: 'silver', weights: '50,100,250,500,1000' },
    sections: [
      { h: '800 Silber: Preis pro Gramm', html: `<p>1 Gramm 800er Silber ist heute rund <span data-price="silverq800">–</span> wert, 1 Kilogramm rund <span data-price="silverq800000">–</span> (reiner Silberwert). 800 bedeutet 80 % reines Silber, der Rest ist Kupfer.</p>
<div class="table-wrap"><table><thead><tr><th>Stempel</th><th class="num">Silberanteil</th><th class="num">Wert je Gramm heute</th></tr></thead><tbody><tr><td>800</td><td class="num">80,0 %</td><td class="num"><span data-price="silverq800">–</span></td></tr><tr><td>835</td><td class="num">83,5 %</td><td class="num"><span data-price="silverq835">–</span></td></tr><tr><td>925</td><td class="num">92,5 %</td><td class="num"><span data-price="silverq925">–</span></td></tr><tr><td>999</td><td class="num">99,9 %</td><td class="num"><span data-price="silverq999">–</span></td></tr></tbody></table></div>` },
      { h: '800er Silber erkennen', html: `<p>Deutsche Silberwaren tragen seit 1888 oft die Zahl <strong>800</strong> zusammen mit <strong>Halbmond und Krone</strong>. Dazu kommt häufig eine Herstellermarke. Fehlt eine Zahl und stehen nur 90 oder 100 auf Besteck, ist es versilbert und hat kaum Silberwert. Vasen, Schalen und Leuchter können mit Füllmasse oder Holzsockel beschwert sein. Wiegen Sie solche Teile nicht komplett.</p>` },
      { h: '800 Silber verkaufen', html: `<p>Ankäufer rechnen mit dem Silberanteil und ziehen ihre Kosten ab. Besteck mit hohlen Messergriffen bewerten Sie besser unter <a href="/silberbesteck-wert/">Silberbesteck Wert</a>. Den Ablauf erklärt <a href="/silber-verkaufen/">Silber verkaufen</a>; für Schmuck mit 925-Stempel gibt es <a href="/925-silber-wert/">925 Silber Wert</a>.</p>` }
    ],
    faq: [['Wie viel ist 800er Silber pro Gramm wert?','Ein Gramm 800er Silber enthält 0,8 g Feinsilber. Bei einem Silberpreis von 1,28 € je Gramm Feinsilber (Beispiel) sind das 1,02 €.'],['Was bedeutet Halbmond und Krone?','Das Zeichen wurde in Deutschland für Silberwaren eingeführt und steht zusammen mit der Feingehaltszahl, meist 800. Es zeigt echtes Silber an.'],['Ist 800 Silber weniger wert als 925?','Pro Gramm ja, weil es nur 80 % statt 92,5 % Silber enthält.']]
  },
  {
    slug: '835-silber-wert',
    nav: '835 Silber',
    inNav: false,
    keywords: '835 silber 2.900 (KD 9) · preis für 835 silber 1.000 · silber 835 1.000 · 835 silber wert · 835 gold oder silber',
    title: '835 Silber Wert heute: Preis pro Gramm für 835er Silber',
    description: 'Was ist 835er Silber wert? Preis pro Gramm nach aktuellem Silberkurs, Rechner für Ihr Gewicht und Fundorte des Stempels 835: Besteck, Schmuck, Silberwaren.',
    h1: '835 Silber Wert: Was ist 835er Silber heute wert?',
    intro: 'Der Stempel 835 steht vor allem auf älterem Silberbesteck und Silberschmuck und bedeutet 83,5 % Silber. Der Rechner setzt Ihr Gewicht mit dem aktuellen Silberkurs in Euro um.',
    calc: { type: 'silver', preset: '835', weight: 100 },
    example: { fineness: '835', metal: 'silver', weights: '50,100,250,500,1000' },
    sections: [
      { h: '835 Silber: Preis pro Gramm', html: `<p>1 Gramm 835er Silber ist heute rund <span data-price="silverq835">–</span> wert, 100 Gramm rund <span data-price="silverq83500">–</span> (reiner Silberwert). 835 bedeutet 83,5 % reines Silber, der Rest ist Kupfer.</p>` },
      { h: 'Ist 835 Gold oder Silber?', html: `<p>835 ist eine <strong>Silber</strong>-Legierung. Für Gold sind andere Stempel üblich, etwa 333, 585 oder 750. Wenn ein gelbliches Stück 835 trägt, ist es meist vergoldetes Silber. Den Wert bestimmt dann der Silberanteil. Typische Gegenstände mit 835 sind Besteck, Becher, Dosen und Schmuck, häufig aus Deutschland und den Niederlanden.</p>` },
      { h: '835 Silber verkaufen', html: `<p>Wiegen Sie massive Teile und rechnen Sie mit dem Rechner den Silberwert aus. Ankäufer ziehen ihre Kosten ab. Für Besteck mit Messern beachten Sie die Hinweise unter <a href="/silberbesteck-wert/">Silberbesteck Wert</a>. Weitere Legierungen: <a href="/800-silber-wert/">800 Silber</a> und <a href="/925-silber-wert/">925 Silber</a>.</p>` }
    ],
    faq: [['Wie viel Silber ist in 835er Silber?','835er Silber enthält 83,5 % reines Silber.'],['Ist 835 echtes Silber?','Ja. 835 ist ein gängiger Feingehalt für Silberwaren und Schmuck.'],['Was ist besser, 835 oder 925?','925 enthält mehr Silber und ist pro Gramm etwas mehr wert. Für die Echtheit sind beide Stempel gleich gut.']]
  },
  {
    slug: 'silberbesteck-wert',
    nav: 'Silberbesteck',
    inNav: false,
    tile: 'Besteck bewerten und verkaufen',
    keywords: 'silberbesteck verkaufen 5.400 (KD 14) · silberbesteck wert 1.600 (KD 15)',
    title: 'Silberbesteck Wert berechnen und richtig verkaufen',
    description: 'Was ist Silberbesteck wert? Gewicht und Stempel (800, 835, 925) eingeben, Silberwert sehen und erfahren, wie Sie Silberbesteck zum fairen Preis verkaufen.',
    h1: 'Silberbesteck verkaufen: Was ist mein Silberbesteck wert?',
    intro: 'Ein Kilogramm 800er Silberbesteck enthält 800 g Feinsilber, bei Besteck mit Messern weniger, weil die Klingen aus Stahl sind. Der Rechner nennt Silberwert und Ankaufs-Richtwert nach aktuellem Kurs.',
    calc: { type: 'silver', preset: '800', weight: 1000 },
    example: { fineness: '800', metal: 'silver', weights: '250,500,1000,2000,3000' },
    sections: [
      {
        h: 'Echtes Silberbesteck erkennen',
        html: `<p>Massives Silberbesteck trägt eine Feingehaltsangabe, meist <strong>800</strong>, seltener <strong>835</strong> oder <strong>925</strong>. Deutsches Besteck zeigt oft zusätzlich Halbmond und Krone. Steht dagegen <strong>90</strong> oder <strong>100</strong> auf dem Besteck, ist es <em>versilbert</em>: Die Zahl nennt die Gramm Silberauflage für einen Satz Besteck, nicht den Feingehalt. Versilbertes Besteck hat kaum Materialwert.</p>`
      },
      {
        h: 'So wiegen Sie Silberbesteck richtig',
        html: `<ul>
<li><strong>Gabeln und Löffel</strong> sind meist komplett aus Silber und können ganz gewogen werden.</li>
<li><strong>Messer</strong> haben fast immer eine Stahlklinge und einen hohlen Silbergriff, der mit Füllmasse gefüllt ist. Ankäufer rechnen bei Messern oft nur mit rund 10 % des Gewichts als Silber.</li>
<li><strong>Vorlegeteile</strong> wie Tortenheber oder Salatbesteck können ebenfalls Stahl- oder Kunststoffteile haben.</li>
</ul>`
      },
      {
        h: 'Silberbesteck verkaufen: so bekommen Sie einen fairen Preis',
        html: `<ul>
<li><strong>Erst rechnen, dann verkaufen:</strong> Mit dem Silberwert aus dem Rechner erkennen Sie, ob ein Angebot fair ist.</li>
<li><strong>Nach Stempel sortieren:</strong> 800er, 925er und versilbertes Besteck getrennt anbieten.</li>
<li><strong>Sammlerwert prüfen:</strong> Komplette Garnituren bekannter Hersteller oder Jugendstil-Besteck können über dem Materialwert verkauft werden, etwa über Auktionen oder Silberbesteck-Händler, die einzelne Teile nachkaufen.</li>
<li><strong>Abschläge:</strong> Silber wird mit größeren Abschlägen angekauft als Gold. Online-Ankäufer, Scheideanstalten und Juweliere zahlen teils sehr unterschiedlich.</li>
</ul>
<p>Für andere Silbergegenstände nutzen Sie den <a href="/silberrechner/">Silberrechner</a>, für Münzen den Rechner für <a href="/silbermuenzen-wert/">Silbermünzen</a>. Alles rund um den Silberankauf finden Sie unter <a href="/silber-verkaufen/">Silber verkaufen</a>, den Kurs unter <a href="/silberpreis-pro-gramm/">Silberpreis pro Gramm</a>.</p>`
      }
    ],
    faq: [
      ['Was ist ein Kilo 800er Silberbesteck wert?', 'Ein Kilogramm 800er Silber enthält 800 g Feinsilber. Bei einem Silberpreis von 1,28 € je Gramm Feinsilber (Beispiel) sind das 1.024 €. Bei Besteck mit Messern ist der tatsächliche Silberanteil wegen der Stahlklingen geringer.'],
      ['Wie erkenne ich, ob mein Besteck versilbert ist?', 'Versilbertes Besteck trägt meist die Zahl 90 oder 100 oder Herstellerangaben wie „versilbert“. Echtes Silber ist mit 800, 835 oder 925 gestempelt.'],
      ['Lohnt es sich, Silberbesteck zu verkaufen?', 'Bei größeren Mengen massiven Silbers durchaus. Bei kompletten Markengarnituren prüfen Sie, ob ein Verkauf als Besteck mehr bringt als der Materialwert.']
    ]
  },
  {
    slug: 'silbermuenzen-wert',
    nav: 'Silbermünzen',
    inNav: false,
    tile: 'Maple Leaf, 5 DM, 10 Euro …',
    keywords: 'silbermünzen verkaufen 6.600 (KD 19) · silbermünzen wert 1.300 (KD 26) · unze silber verkaufen 210 · silbermünzen ankauf online 320',
    title: 'Silbermünzen Wert berechnen und verkaufen',
    description: 'Was sind Ihre Silbermünzen wert? Münze wählen, Anzahl eingeben und den Silberwert sehen, für Silberunzen, 5-DM-Adler, 10-DM- und 10-Euro-Gedenkmünzen.',
    h1: 'Silbermünzen Wert: Was sind meine Silbermünzen wert?',
    intro: 'Eine Silberunze enthält 31,1 g Feinsilber, ein 5-DM-Silberadler 7 g, eine 10-Euro-Gedenkmünze von 2002 bis 2010 16,65 g. Der Rechner nennt den Silberwert Ihrer Münzen nach aktuellem Kurs.',
    calc: { type: 'silvercoins', preset: 'maple-ag', count: 10 },
    sections: [
      {
        h: 'Anlagemünzen und Gedenkmünzen',
        html: `<p><strong>Silberunzen</strong> wie Maple Leaf, Wiener Philharmoniker oder Krügerrand Silber enthalten genau eine Feinunze Silber (31,1 g). Sie werden weltweit gehandelt und lassen sich leicht verkaufen.</p>
<p><strong>Deutsche Gedenk- und Umlaufmünzen</strong> wie der 5-DM-Silberadler, 10-DM-, 10-Euro- und 20-Euro-Gedenkmünzen bestehen aus einer Silberlegierung (625er oder 925er). Ihr Silbergehalt ist geringer, als ihr Gewicht vermuten lässt. Bei 10-Euro-Münzen ab 2011 sind nur die Spiegelglanz-Ausgaben aus Silber, die normalen Stempelglanz-Münzen bestehen aus Kupfernickel. Euro-Gedenkmünzen sind in Deutschland gesetzliches Zahlungsmittel; bei heutigen Silberpreisen liegt der Silberwert aber über dem Nennwert.</p>`
      },
      {
        h: 'Silbermünzen verkaufen',
        html: `<ul>
<li><strong>Silberwert kennen:</strong> Der Rechner zeigt, was Ihre Münzen als Silber wert sind.</li>
<li><strong>Ausgabe prüfen:</strong> Bei 10-Euro-Münzen ab 2011 zuerst klären, ob es die silberne Spiegelglanz-Ausgabe ist.</li>
<li><strong>Sammlerwert beachten:</strong> Seltene Jahrgänge, Prägestätten oder Spiegelglanz-Ausgaben können mehr wert sein als ihr Silber.</li>
<li><strong>Online oder vor Ort:</strong> Online-Ankäufer nennen Preise je Unze; bei kleinen Mengen lohnt sich der Weg zum Händler vor Ort.</li>
</ul>
<p>Eigene Seiten mit Münzdaten gibt es für <a href="/5-dm-muenzen-wert/">5 DM Münzen</a>, <a href="/10-dm-silbermuenzen-wert/">10 DM Silbermünzen</a>, <a href="/10-euro-silbermuenzen-wert/">10 Euro Silbermünzen</a>, <a href="/schilling-silbermuenzen-wert/">Schilling-Silbermünzen</a>, den <a href="/maria-theresien-taler-wert/">Maria-Theresien-Taler</a>, <a href="/maple-leaf-silber-wert/">Maple Leaf Silber</a>, <a href="/kruegerrand-silber-wert/">Krügerrand Silber</a> und <a href="/philharmoniker-silber-wert/">Wiener Philharmoniker Silber</a>. Silberbarren und den Ablauf beim Silberankauf finden Sie unter <a href="/silber-verkaufen/">Silber verkaufen</a>, den aktuellen <a href="/silberpreis-pro-gramm/">Silberpreis pro Gramm</a> auf einer eigenen Seite. Goldmünzen bewerten Sie mit dem <a href="/goldmuenzen-wert/">Goldmünzen-Rechner</a>.</p>`
      }
    ],
    faq: [
      ['Wie viel Silber ist in einem 5-DM-Stück?', 'Der 5-DM-Silberadler (1951–1974) wiegt 11,2 g und besteht aus 625er Silber. Er enthält damit 7 g Feinsilber.'],
      ['Sind 10-Euro-Gedenkmünzen aus Silber?', 'Die Ausgaben von 2002 bis 2010 bestehen aus 925er Silber (16,65 g Feinsilber). Von 2011 bis 2015 ist nur die Spiegelglanz-Ausgabe aus 625er Silber (10 g Feinsilber), die Stempelglanz-Ausgabe aus Kupfernickel. Spätere 10-Euro-Münzen enthalten kein Silber; seit 2016 gibt es dafür 20-Euro-Gedenkmünzen aus 925er Silber.'],
      ['Wie viel ist eine Unze Silber wert?', 'Eine Silberunze enthält 31,1 g Feinsilber. Bei einem Silberpreis von 1,28 € je Gramm (Beispiel) sind das rund 39,81 € Materialwert.']
    ]
  },
  {
    slug: 'maple-leaf-silber-wert',
    nav: 'Maple Leaf Silber',
    inNav: false,
    group: 'silbermuenzen',
    keywords: 'maple leaf silber 8.100 (KD 23) · silber maple leaf 1.300 (KD 15) · maple leaf silber wert 90 (KD 15)',
    title: 'Maple Leaf Silber Wert heute: Was ist die Silberunze wert?',
    description: 'Was ist ein Maple Leaf aus Silber wert? Silberwert der 1-Unzen-Münze nach aktuellem Kurs, Münzdaten, Echtheitsmerkmale und was Händler beim Ankauf zahlen.',
    h1: 'Maple Leaf Silber: Was ist die Silberunze heute wert?',
    intro: 'Der Silber-Maple-Leaf aus Kanada (999,9 Feinsilber, 38 mm Durchmesser) enthält eine Feinunze, also 31,10 g Silber. Der Rechner setzt die Stückzahl mit dem aktuellen Silberkurs in Euro um.',
    calc: { type: 'silvercoins', preset: 'maple-ag' },
    sections: [
      { h: 'Maple Leaf Silber: Daten im Überblick', html: `<div class="table-wrap"><table><tbody><tr><th scope="row">Ausgabeland</th><td>Kanada (Royal Canadian Mint)</td></tr><tr><th scope="row">Erstausgabe</th><td>1988</td></tr><tr><th scope="row">Nennwert</th><td>5 Kanadische Dollar</td></tr><tr><th scope="row">Feingehalt</th><td>999,9</td></tr><tr><th scope="row">Feinsilber</th><td>31,10 g (1 Unze)</td></tr><tr><th scope="row">Durchmesser</th><td>38 mm</td></tr></tbody></table></div>
<p>Die Rückseite zeigt das Ahornblatt, das Wahrzeichen Kanadas, die Vorderseite den britischen Monarchen: ältere Jahrgänge Elizabeth II., neuere Charles III. Beim Silberwert ist der Jahrgang bei Anlagemünzen egal.</p>
<div class="table-wrap"><table><thead><tr><th>Menge</th><th class="num">Feinsilber</th><th class="num">Silberwert heute</th></tr></thead><tbody><tr><td>1 Münze</td><td class="num">31,10 g</td><td class="num"><span data-price="silverozv">–</span></td></tr><tr><td>25 Münzen (Tube)</td><td class="num">777,6 g</td><td class="num"><span data-price="silverq777587">–</span></td></tr><tr><td>500 Münzen (Monsterbox)</td><td class="num">15,55 kg</td><td class="num"><span data-price="silverq15551738">–</span></td></tr></tbody></table></div>` },
      { h: 'Echten Maple Leaf erkennen', html: `<p>Seit 2014 trägt der Silber-Maple feine radiale Linien im Hintergrund und ein kleines, per Laser eingraviertes Ahornblatt als Sicherheitsmerkmal. Prüfen Sie zusätzlich Gewicht und Größe: 31,1 g bei 38 mm Durchmesser. Silber ist nicht magnetisch: Haftet die Münze an einem Magneten, ist sie gefälscht.</p>
<p>Weißliche Flecken, sogenannte Milchflecken, sind bei Silber-Maples häufig. Sie entstehen bei der Herstellung und ändern nichts am Silbergehalt.</p>` },
      { h: 'Maple Leaf Silber verkaufen', html: `<p>Händler zahlen für Silber-Maples einen Preis nah am Silberwert. Beim Kauf haben Sie allerdings mehr bezahlt: Neue Silbermünzen kosten beim Händler in der Regel 19 % Umsatzsteuer, nur Stücke aus Altbestand oder Rückkauf werden teils differenzbesteuert angeboten. Dazu kommt die Händlermarge. Beim Verkauf durch Privatpersonen fällt keine Mehrwertsteuer an. Der Ankaufspreis liegt darum spürbar unter dem damaligen Kaufpreis, solange der Silberpreis nicht deutlich gestiegen ist.</p>
<p>Andere Silbermünzen bewerten Sie mit dem <a href="/silbermuenzen-wert/">Silbermünzen-Rechner</a>, den Maple Leaf aus Gold unter <a href="/maple-leaf-gold-wert/">Maple Leaf Gold</a>. Den Ablauf beim Silberankauf erklärt <a href="/silber-verkaufen/">Silber verkaufen</a>.</p>` }
    ],
    faq: [["Wie viel Silber ist in einem Maple Leaf?","Ein Maple Leaf aus Silber enthält eine Feinunze, also 31,10 g Feinsilber mit einem Feingehalt von 999,9."],["Warum bekomme ich beim Verkauf weniger, als ich bezahlt habe?","Im Kaufpreis steckten Mehrwertsteuer und Händlermarge. Beim Verkauf zahlt der Händler einen Preis nah am Silberwert, ohne diese Aufschläge."],["Ist ein Maple Leaf mehr wert als 5 Dollar?","Ja. Der Nennwert ist symbolisch, der Silberwert liegt um ein Vielfaches darüber."]]
  },
  {
    slug: 'kruegerrand-silber-wert',
    nav: 'Krügerrand Silber',
    inNav: false,
    group: 'silbermuenzen',
    keywords: 'krügerrand silber 3.600 (KD 16) · krügerrand silber wert 880 (KD 11)',
    title: 'Krügerrand Silber Wert heute: Was ist die Silberunze wert?',
    description: 'Was ist ein Krügerrand aus Silber wert? Silberwert der 1-Unzen-Münze nach aktuellem Kurs, Münzdaten, Unterschiede zum Gold-Krügerrand und Hinweise zum Verkauf.',
    h1: 'Krügerrand Silber: Was ist die Silberunze heute wert?',
    intro: 'Der Silber-Krügerrand erschien 2017 zum 50. Jubiläum der Goldmünze und enthält 31,10 g Feinsilber (999). Der Rechner setzt die Stückzahl mit dem aktuellen Silberkurs in Euro um.',
    calc: { type: 'silvercoins', preset: 'kruegerrand-ag' },
    sections: [
      { h: 'Krügerrand Silber: Daten im Überblick', html: `<p>Ein Krügerrand Silber enthält 1 Unze (31,1 g) Feinsilber und ist heute rund <span data-price="silverozv">–</span> wert (reiner Silberwert).</p>
<div class="table-wrap"><table><tbody><tr><th scope="row">Ausgabeland</th><td>Südafrika (South African Mint)</td></tr><tr><th scope="row">Erstausgabe</th><td>2017, zum 50. Jubiläum des Krügerrands</td></tr><tr><th scope="row">Nennwert</th><td>1 Rand</td></tr><tr><th scope="row">Feingehalt</th><td>999</td></tr><tr><th scope="row">Feinsilber</th><td>31,10 g (1 Unze)</td></tr><tr><th scope="row">Durchmesser</th><td>rund 38,7 mm</td></tr></tbody></table></div>
<p>Das Motiv entspricht dem Gold-Krügerrand: Paul Kruger auf der Vorderseite, ein Springbock auf der Rückseite. Die Unterschiede zur Goldmünze: Der Silber-Krügerrand besteht aus Feinsilber (999) statt aus 22-karätigem Gold (916,7), ist mit rund 38,7 mm deutlich größer als der Gold-Krügerrand (32,77 mm) und trägt einen Nennwert von 1 Rand, die Goldmünze dagegen keinen.</p>
<div class="table-wrap"><table><thead><tr><th>Menge</th><th class="num">Feinsilber</th><th class="num">Silberwert heute</th></tr></thead><tbody><tr><td>1 Münze</td><td class="num">31,10 g</td><td class="num"><span data-price="silverozv">–</span></td></tr><tr><td>25 Münzen (Tube)</td><td class="num">777,6 g</td><td class="num"><span data-price="silverq777587">–</span></td></tr><tr><td>500 Münzen (Monsterbox)</td><td class="num">15,55 kg</td><td class="num"><span data-price="silverq15551738">–</span></td></tr></tbody></table></div>` },

      { h: 'Krügerrand Silber verkaufen', html: `<p>Händler zahlen für den Silber-Krügerrand einen Preis nah am Silberwert. Beim Kauf haben Sie mehr bezahlt: Neue Silbermünzen kosten beim Händler in der Regel 19 % Umsatzsteuer, nur Stücke aus Altbestand oder Rückkauf werden teils differenzbesteuert angeboten. Dazu kommt die Händlermarge. Beim Verkauf durch Privatpersonen fällt keine Mehrwertsteuer an.</p>
<p>Ausgaben in polierter Platte mit kleiner Auflage können einen Sammlerwert über dem Silberwert haben. Lassen Sie solche Stücke vorher von einem Münzhändler bewerten. Den Gold-Krügerrand finden Sie unter <a href="/kruegerrand-wert/">Krügerrand Wert</a>, weitere Silbermünzen im <a href="/silbermuenzen-wert/">Silbermünzen-Rechner</a>.</p>` }
    ],
    faq: [["Wie viel Silber ist in einem Krügerrand Silber?","Ein Silber-Krügerrand enthält eine Feinunze, also 31,10 g Feinsilber mit einem Feingehalt von 999."],["Hat der Silber-Krügerrand einen Nennwert?","Ja, 1 Rand. Der Gold-Krügerrand hat dagegen keinen aufgeprägten Nennwert."],["Ist der Krügerrand Silber mehr wert als ein Maple Leaf?","Beim Silberwert nicht: Beide enthalten eine Unze Feinsilber. Unterschiede gibt es nur beim Kauf- und Ankaufspreis einzelner Händler."]]
  },
  {
    slug: 'maria-theresien-taler-wert',
    nav: 'Maria-Theresien-Taler',
    inNav: false,
    group: 'silbermuenzen',
    keywords: 'maria theresien taler 1.300 (KD 9) · maria theresien taler wert 720 · maria theresien taler silber 720 · maria theresien taler 1780',
    title: 'Maria-Theresien-Taler Wert heute: Silberwert in Euro',
    description: 'Was ist ein Maria-Theresien-Taler wert? Silberwert nach aktuellem Kurs, Gewicht, Feingehalt, Nachprägungen von 1780 und was Händler zahlen.',
    h1: 'Maria-Theresien-Taler Wert: Was ist der Taler heute wert?',
    intro: 'Fast jeder Maria-Theresien-Taler trägt die Jahreszahl 1780, auch wenn er viel jünger ist. Er wiegt 28,0668 g und enthält 23,389 g Feinsilber (833,3/1000). Der Rechner setzt die Stückzahl mit dem Silberkurs um.',
    calc: { type: 'silvercoins', preset: 'mtt' },
    sections: [
      { h: 'Maria-Theresien-Taler: Daten', html: `<p>Ein Maria-Theresien-Taler enthält 23,389 g Feinsilber und ist heute rund <span data-price="silverq23389">–</span> wert (reiner Silberwert).</p>
<div class="table-wrap"><table><tbody><tr><th scope="row">Ausgabeland</th><td>Österreich (heute Münze Österreich)</td></tr><tr><th scope="row">Jahreszahl</th><td>1780 (Todesjahr Maria Theresias, bei Nachprägungen beibehalten)</td></tr><tr><th scope="row">Gewicht</th><td>28,0668 g</td></tr><tr><th scope="row">Feingehalt</th><td>833,3/1000</td></tr><tr><th scope="row">Feinsilber</th><td>23,389 g</td></tr></tbody></table></div>` },
      { h: 'Original oder Nachprägung?', html: `<p>Der Taler wurde nach 1780 millionenfach nachgeprägt, vor allem als Handelsmünze für Arabien und Ostafrika. Nachprägungen sind echte Silbermünzen mit vollem Silbergehalt und werden nah am Silberwert gehandelt. Echte Stücke aus der Regierungszeit vor 1780 tragen andere Jahreszahlen und sind selten. Lassen Sie auffällige Stücke von einem Münzhändler prüfen.</p>` },
      { h: 'Maria-Theresien-Taler verkaufen', html: `<p>Für gängige Nachprägungen zahlen Händler einen Preis in der Nähe des Silberwerts. Weitere Silbermünzen bewerten Sie im <a href="/silbermuenzen-wert/">Silbermünzen-Rechner</a>; österreichische Gedenkmünzen unter <a href="/schilling-silbermuenzen-wert/">Schilling-Silbermünzen</a>.</p>` }
    ],
    faq: [['Wie viel Silber hat ein Maria-Theresien-Taler?','23,389 g Feinsilber bei einem Gesamtgewicht von 28,0668 g.'],['Warum steht auf jedem Taler 1780?','1780 ist das Todesjahr Maria Theresias. Die Jahreszahl wurde bei allen späteren Prägungen beibehalten.'],['Wird der Maria-Theresien-Taler noch geprägt?','Ja, die Münze Österreich prägt ihn bis heute nach.']]
  },
  {
    slug: '10-euro-silbermuenzen-wert',
    nav: '10 Euro Silber',
    inNav: false,
    group: 'silbermuenzen',
    keywords: '10 euro silbermünzen 1.300 (KD 18) · 10 euro silbermünzen wert tabelle 1.000 · wert einer 10 euro silbermünze 590 · 20 euro silbermünze wert',
    title: '10 Euro Silbermünzen Wert: Tabelle nach Jahrgang (2002–2015)',
    description: 'Was sind 10-Euro-Silbermünzen wert? Silberwert nach Jahrgang als Tabelle, welche Ausgaben Silber enthalten und was 20-Euro-Gedenkmünzen wert sind.',
    h1: '10 Euro Silbermünzen Wert: Was ist meine Gedenkmünze wert?',
    intro: 'Deutsche 10-Euro-Gedenkmünzen enthalten je nach Jahrgang 925er, 625er oder gar kein Silber: 16,65 g Feinsilber bei den Ausgaben 2002 bis 2010, keines bei den Stempelglanz-Münzen ab 2011.',
    calc: { type: 'silvercoins', preset: '10eur-925' },
    sections: [
      { h: 'Wert nach Jahrgang', html: `<p>Eine 10-Euro-Silbermünze von 2002 bis 2010 ist heute rund <span data-price="silverq16650">–</span> wert (Silberwert), also mehr als ihr Nennwert.</p>
<div class="table-wrap"><table><thead><tr><th>Ausgabe</th><th>Silber</th><th class="num">Feinsilber</th><th class="num">Silberwert heute</th></tr></thead><tbody><tr><td>10 Euro 2002–2010</td><td>925er, 18 g</td><td class="num">16,65 g</td><td class="num"><span data-price="silverq16650">–</span></td></tr><tr><td>10 Euro 2011–2015, Spiegelglanz</td><td>625er, 16 g</td><td class="num">10,0 g</td><td class="num"><span data-price="silverq10000">–</span></td></tr><tr><td>10 Euro 2011–2015, Stempelglanz</td><td>kein Silber</td><td class="num">–</td><td class="num">Nennwert</td></tr><tr><td>20 Euro ab 2016</td><td>925er, 18 g</td><td class="num">16,65 g</td><td class="num"><span data-price="silverq16650">–</span></td></tr></tbody></table></div>` },
      { h: 'Silbermünze oder Kupfernickel?', html: `<p>Ab 2011 gab es die 10-Euro-Münzen in zwei Ausführungen: Spiegelglanz für Sammler aus Silber und Stempelglanz aus Kupfernickel. Seit 2016 erscheinen die Silber-Gedenkmünzen als 20-Euro-Stücke. Am Gewicht lassen sich nur die 925er-Münzen bis 2010 erkennen (18 g); Silber- und Kupfernickel-Ausgaben von 2011 bis 2015 wiegen beide 16 g. Spiegelglanz-Münzen haben eine spiegelnde Oberfläche mit mattem Motiv und wurden meist in einer Kapsel verkauft.</p>` },
      { h: 'Gedenkmünzen verkaufen oder ausgeben?', html: `<p>Euro-Gedenkmünzen sind in Deutschland gesetzliches Zahlungsmittel und können bei der Bundesbank zum Nennwert eingetauscht werden. Liegt der Silberwert über dem Nennwert, ist ein Verkauf an einen Silberankäufer meist die bessere Wahl. Weitere Münzen bewerten Sie im <a href="/silbermuenzen-wert/">Silbermünzen-Rechner</a>; ältere Stücke unter <a href="/10-dm-silbermuenzen-wert/">10 DM Silbermünzen</a>.</p>` }
    ],
    faq: [['Welche 10-Euro-Münzen sind aus Silber?','Alle Ausgaben von 2002 bis 2010 (925er Silber) und von 2011 bis 2015 nur die Spiegelglanz-Ausgaben (625er Silber).'],['Wie viel Silber hat eine 10-Euro-Münze?','Die Ausgaben 2002–2010 enthalten 16,65 g Feinsilber, die Spiegelglanz-Münzen 2011–2015 10 g.'],['Sind 20-Euro-Münzen aus Silber?','Ja, die 20-Euro-Gedenkmünzen seit 2016 bestehen aus 925er Silber mit 16,65 g Feinsilber.']]
  },
  {
    slug: '5-dm-muenzen-wert',
    nav: '5 DM Münzen',
    inNav: false,
    group: 'silbermuenzen',
    keywords: '5 dm münzen wert tabelle 3.600 (KD 14) · 5 dm münzen wert 1.300 · 5 dm münze wert 1.000 · 5 mark silber 480 · 5 dm silberadler',
    title: '5 DM Münzen Wert: Tabelle für Silberadler und Gedenkmünzen',
    description: 'Was sind 5-DM-Münzen wert? Tabelle mit Silberwert für Silberadler und silberne Gedenkmünzen, welche Stücke kein Silber enthalten und Hinweise zu Sammlerwerten.',
    h1: '5 DM Münzen Wert: Was ist mein 5-Mark-Stück heute wert?',
    intro: 'Der silberne 5-DM-Adler bis 1974 und die Gedenkmünzen bis 1978 wiegen 11,2 g und enthalten 7 g Feinsilber (625er). Spätere 5-DM-Stücke bestehen aus Kupfernickel und haben keinen Silberwert.',
    calc: { type: 'silvercoins', preset: '5dm-adler' },
    sections: [
      { h: '5 DM Münzen: Wert-Tabelle', html: `<p>Ein silberner 5-DM-Adler oder eine 5-DM-Gedenkmünze aus Silber ist heute rund <span data-price="silverq7000">–</span> wert (Silberwert).</p>
<div class="table-wrap"><table><thead><tr><th>Ausgabe</th><th>Silber</th><th class="num">Fein</th><th class="num">Wert heute</th></tr></thead><tbody><tr><td>5 DM Silberadler 1951–1974</td><td>625er, 11,2&nbsp;g</td><td class="num">7,0 g</td><td class="num"><span data-price="silverq7000">–</span></td></tr><tr><td>5 DM Gedenkmünzen 1952–1979</td><td>625er, 11,2&nbsp;g</td><td class="num">7,0 g</td><td class="num"><span data-price="silverq7000">–</span></td></tr><tr><td>5 DM Kursmünze ab 1975</td><td>keins</td><td class="num">–</td><td class="num">–</td></tr><tr><td>5 DM Gedenkmünzen ab 1979 (Otto Hahn)</td><td>keins</td><td class="num">–</td><td class="num">–</td></tr></tbody></table></div>` },
      { h: 'Welche 5-DM-Münzen sind aus Silber?', html: `<p>Silber enthalten der 5-DM-Adler bis zum Jahrgang 1974 und die Gedenkmünzen bis 1978. Die Otto-Hahn-Münze von 1979 ist dagegen bereits aus Kupfernickel, ebenso alle späteren Stücke. Ein Test ist das Gewicht: Silberne Stücke wiegen 11,2 g, Kupfernickel-Münzen 10 g. Einige Jahrgänge und Prägestätten, etwa der Gedenkmünzen von 1952 und 1957, sind bei Sammlern deutlich mehr wert als ihr Silber.</p>` },
      { h: '5 Mark aus dem Kaiserreich', html: `<p>Die 5-Mark-Stücke aus dem Kaiserreich (1871–1918) sind eine andere Münze: Sie bestehen aus 900er Silber und enthalten 25 g Feinsilber, rund <span data-price="silverq25000">–</span> Silberwert. Wählen Sie diese Münze im Rechner aus der Liste. Weitere Silbermünzen finden Sie im <a href="/silbermuenzen-wert/">Silbermünzen-Rechner</a> und unter <a href="/10-dm-silbermuenzen-wert/">10 DM Silbermünzen</a>.</p>` }
    ],
    faq: [['Wie viel Silber ist in einem 5-DM-Stück?','Der 5-DM-Silberadler und die silbernen Gedenkmünzen bis 1978 enthalten je 7 g Feinsilber.'],['Sind alle 5-DM-Münzen aus Silber?','Nein. Die Kursmünze ab 1975 und die Gedenkmünzen ab der Otto-Hahn-Münze von 1979 bestehen aus Kupfernickel.'],['Kann man 5-DM-Münzen noch umtauschen?','Ja, die Bundesbank tauscht DM-Münzen zeitlich unbegrenzt zum Kurs von 1,95583 DM je Euro. Silberstücke sind beim Silberankauf meist mehr wert.']]
  },
  {
    slug: '10-dm-silbermuenzen-wert',
    nav: '10 DM Silber',
    inNav: false,
    group: 'silbermuenzen',
    keywords: '10 dm münzen silber wert 590 (KD 12) · 10 dm silbermünzen wert 590 · 10 dm olympia 1972 wert · 10 dm gedenkmünzen wert',
    title: '10 DM Silbermünzen Wert: Olympia 1972 und Gedenkmünzen',
    description: 'Was sind 10-DM-Silbermünzen wert? Silberwert für Olympia-Münzen 1972 und 10-DM-Gedenkmünzen 1987–2001 als Tabelle, nach aktuellem Silberkurs.',
    h1: '10 DM Silbermünzen Wert: Was sind Olympia- und Gedenkmünzen wert?',
    intro: 'Alle 10-DM-Gedenkmünzen bestehen aus Silber, die Olympia-Münzen von 1972 ebenso wie die Ausgaben von 1987 bis 2001. Bis 1997 sind es 9,69 g Feinsilber (625er), ab 1998 14,34 g (925er).',
    calc: { type: 'silvercoins', preset: '10dm-olympia' },
    sections: [
      { h: '10 DM Silbermünzen: Wert-Tabelle', html: `<p>Eine 10-DM-Olympiamünze von 1972 ist heute rund <span data-price="silverq9688">–</span> wert, eine 10-DM-Gedenkmünze von 1998 bis 2001 rund <span data-price="silverq14338">–</span> (Silberwert).</p>
<div class="table-wrap"><table><thead><tr><th>Ausgabe</th><th>Silber</th><th class="num">Fein</th><th class="num">Wert heute</th></tr></thead><tbody><tr><td>Olympia 1972 (1970–1972)</td><td>625er, 15,5&nbsp;g</td><td class="num">9,69 g</td><td class="num"><span data-price="silverq9688">–</span></td></tr><tr><td>Gedenkmünzen 1987–1997</td><td>625er, 15,5&nbsp;g</td><td class="num">9,69 g</td><td class="num"><span data-price="silverq9688">–</span></td></tr><tr><td>Gedenkmünzen 1998–2001</td><td>925er, 15,5&nbsp;g</td><td class="num">14,34 g</td><td class="num"><span data-price="silverq14338">–</span></td></tr></tbody></table></div>` },
      { h: 'Olympia-Münzen 1972', html: `<p>Zu den Olympischen Spielen in München erschienen von 1970 bis 1972 sechs Ausgaben mit fünf Motiven, jeweils in sehr hoher Auflage. Sie werden darum fast immer zum Silberwert gehandelt. Mehr bringen nur einzelne Fehlprägungen und Stücke in Spiegelglanz.</p>` },
      { h: '10 DM Silbermünzen verkaufen', html: `<p>Silberankäufer rechnen mit dem Feinsilber. Ältere 5-DM-Stücke bewerten Sie unter <a href="/5-dm-muenzen-wert/">5 DM Münzen Wert</a>, Euro-Gedenkmünzen unter <a href="/10-euro-silbermuenzen-wert/">10 Euro Silbermünzen</a> und alle weiteren im <a href="/silbermuenzen-wert/">Silbermünzen-Rechner</a>.</p>` }
    ],
    faq: [['Sind alle 10-DM-Münzen aus Silber?','Ja. Alle 10-DM-Gedenkmünzen bestehen aus Silber, bis 1997 aus 625er, ab 1998 aus 925er Silber.'],['Wie viel Silber hat eine 10-DM-Olympiamünze?','9,69 g Feinsilber bei 15,5 g Gesamtgewicht.'],['Sind Olympia-Münzen von 1972 selten?','Nein. Sie wurden in sehr hohen Auflagen geprägt, meist zählt nur der Silberwert.']]
  },
  {
    slug: 'schilling-silbermuenzen-wert',
    nav: 'Schilling Silber',
    inNav: false,
    group: 'silbermuenzen',
    keywords: 'silbermünze 100 schilling wert 390 (KD 9) · 50 schilling silbermünze wert 320 · 25 schilling silber wert 170 · 500 schilling silbermünze wert · schilling silbermünzen wert',
    title: 'Schilling Silbermünzen Wert: 25, 50, 100 und 500 Schilling',
    description: 'Was sind österreichische Schilling-Silbermünzen wert? Silberwert für 10, 25, 50, 100 und 500 Schilling als Tabelle nach Jahrgang und aktuellem Silberkurs.',
    h1: 'Schilling Silbermünzen Wert: Was sind 100 und 50 Schilling wert?',
    intro: 'Österreich gab von 1955 bis 2001 zahlreiche Gedenkmünzen aus Silber aus: Eine 100-Schilling-Münze enthält je nach Jahrgang 15,36 oder 18 g Feinsilber, eine 500-Schilling-Münze ab 1983 22,2 g.',
    calc: { type: 'silvercoins', preset: 's100-640' },
    sections: [
      { h: 'Schilling-Silbermünzen: Wert-Tabelle', html: `<p>Eine 100-Schilling-Silbermünze ist je nach Jahrgang heute rund <span data-price="silverq15360">–</span> bis <span data-price="silverq18000">–</span> wert (Silberwert).</p>
<div class="table-wrap"><table><thead><tr><th>Münze</th><th>Material</th><th class="num">Feinsilber</th><th class="num">Silberwert heute</th></tr></thead><tbody><tr><td>10 Schilling 1957–1973</td><td>640er, 7,5 g</td><td class="num">4,8 g</td><td class="num"><span data-price="silverq4800">–</span></td></tr><tr><td>25 Schilling 1955–1973</td><td>800er, 13 g</td><td class="num">10,4 g</td><td class="num"><span data-price="silverq10400">–</span></td></tr><tr><td>50 Schilling 1959–1973</td><td>900er, 20 g</td><td class="num">18,0 g</td><td class="num"><span data-price="silverq18000">–</span></td></tr><tr><td>50 Schilling 1974–1978</td><td>640er, 20 g</td><td class="num">12,8 g</td><td class="num"><span data-price="silverq12800">–</span></td></tr><tr><td>100 Schilling 1974–1979</td><td>640er, 24 g</td><td class="num">15,36 g</td><td class="num"><span data-price="silverq15360">–</span></td></tr><tr><td>100 Schilling ab 1980</td><td>900er, 20 g</td><td class="num">18,0 g</td><td class="num"><span data-price="silverq18000">–</span></td></tr><tr><td>500 Schilling</td><td>925er, 24 g</td><td class="num">22,2 g</td><td class="num"><span data-price="silverq22200">–</span></td></tr></tbody></table></div>` },
      { h: 'Gedenkmünze oder Umlaufmünze?', html: `<p>Die Silbermünzen zu 25, 50, 100 und 500 Schilling sind Gedenkmünzen. Die 10-Schilling-Münze aus Silber war dagegen bis 1973 Umlaufgeld; spätere 10-Schilling-Stücke bestehen aus Kupfernickel. Gängige Gedenkmünzen werden nah am Silberwert gehandelt. Mehr bringen Stücke in Spiegelglanz mit Etui und Zertifikat oder seltene Motive.</p>` },
      { h: 'Schilling-Münzen verkaufen', html: `<p>Die Oesterreichische Nationalbank tauscht Schilling-Münzen der letzten Serie weiterhin zum Nennwert in Euro um. Bei Silbermünzen liegt der Silberwert aber meist deutlich darüber: 100 Schilling sind umgerechnet nur rund 7,27 Euro. Ein Verkauf an einen Silberankäufer lohnt sich fast immer. Den <a href="/maria-theresien-taler-wert/">Maria-Theresien-Taler</a> und weitere Münzen bewerten Sie im <a href="/silbermuenzen-wert/">Silbermünzen-Rechner</a>.</p>` }
    ],
    faq: [['Wie viel Silber hat eine 100-Schilling-Münze?','Die Ausgaben 1974–1979 enthalten 15,36 g Feinsilber, die Ausgaben ab 1980 18 g.'],['Sind 50-Schilling-Münzen aus Silber?','Die Gedenkmünzen von 1959 bis 1978 ja. Spätere 50-Schilling-Münzen sind aus unedlem Metall.'],['Kann man Schilling-Silbermünzen noch umtauschen?','Die Oesterreichische Nationalbank tauscht Münzen der letzten Schilling-Serie zum Nennwert um. Bei Silbermünzen ist der Silberwert meist höher. Dann lohnt eher der Verkauf.']]
  },
  {
    slug: 'philharmoniker-silber-wert',
    nav: 'Philharmoniker Silber',
    inNav: false,
    group: 'silbermuenzen',
    keywords: 'wiener philharmoniker silber 2.400 (KD 12) · philharmoniker silber 320 (KD 11) · philharmoniker silber wert 20',
    title: 'Wiener Philharmoniker Silber Wert: Was ist die Unze wert?',
    description: 'Was ist ein Wiener Philharmoniker aus Silber wert? Silberwert der 1-Unzen-Münze nach aktuellem Kurs, Münzdaten der Münze Österreich und Hinweise zum Verkauf.',
    h1: 'Wiener Philharmoniker Silber: Was ist die Unze heute wert?',
    intro: 'Der Silber-Philharmoniker der Münze Österreich erschien 2008 und enthält 31,10 g Feinsilber (999). Der Rechner setzt die Stückzahl mit dem aktuellen Silberkurs in Euro um.',
    calc: { type: 'silvercoins', preset: 'philharmoniker-ag' },
    sections: [
      { h: 'Wiener Philharmoniker Silber: Daten im Überblick', html: `<div class="table-wrap"><table><tbody><tr><th scope="row">Ausgabeland</th><td>Österreich (Münze Österreich)</td></tr><tr><th scope="row">Erstausgabe</th><td>2008</td></tr><tr><th scope="row">Nennwert</th><td>1,50 Euro</td></tr><tr><th scope="row">Feingehalt</th><td>999</td></tr><tr><th scope="row">Feinsilber</th><td>31,10 g (1 Unze)</td></tr><tr><th scope="row">Durchmesser</th><td>37 mm</td></tr></tbody></table></div>
<p>Die Vorderseite zeigt die große Orgel im Goldenen Saal des Wiener Musikvereins, die Rückseite Instrumente der Wiener Philharmoniker. Das Motiv ist dasselbe wie beim Philharmoniker aus Gold.</p>
<div class="table-wrap"><table><thead><tr><th>Menge</th><th class="num">Feinsilber</th><th class="num">Silberwert heute</th></tr></thead><tbody><tr><td>1 Münze</td><td class="num">31,10 g</td><td class="num"><span data-price="silverozv">–</span></td></tr><tr><td>20 Münzen (Tube)</td><td class="num">622,1 g</td><td class="num"><span data-price="silverq622070">–</span></td></tr><tr><td>500 Münzen (Monsterbox)</td><td class="num">15,55 kg</td><td class="num"><span data-price="silverq15551738">–</span></td></tr></tbody></table></div>` },

      { h: 'Wiener Philharmoniker Silber verkaufen', html: `<p>Händler zahlen für Silber-Philharmoniker einen Preis nah am Silberwert. Wie andere neue Silbermünzen kostet der Philharmoniker beim Händler in der Regel 19 % Umsatzsteuer, differenzbesteuert gibt es nur einzelne Stücke aus Altbestand oder Rückkauf. Der Abstand zwischen Kauf- und Ankaufspreis ist deshalb deutlich größer als bei Goldmünzen. Beim Verkauf durch Privatpersonen fällt keine Mehrwertsteuer an.</p>
<p>Den Philharmoniker aus Gold finden Sie unter <a href="/philharmoniker-gold-wert/">Wiener Philharmoniker Gold</a>, weitere Silbermünzen im <a href="/silbermuenzen-wert/">Silbermünzen-Rechner</a>.</p>` }
    ],
    faq: [["Wie viel Silber ist in einem Wiener Philharmoniker?","Ein Wiener Philharmoniker aus Silber enthält eine Feinunze, also 31,10 g Feinsilber mit einem Feingehalt von 999."],["Kann ich mit dem Philharmoniker bezahlen?","Er ist in Österreich gesetzliches Zahlungsmittel, aber nur zum Nennwert von 1,50 Euro. Sein Silberwert liegt weit darüber."],["Warum kostet ein Silber-Philharmoniker beim Kauf mehr, als der Händler zahlt?","Auf neue Silbermünzen fallen beim Kauf in der Regel 19 % Umsatzsteuer an, beim Verkauf durch Privatpersonen keine. Dazu kommt die Händlermarge. Seit 2025 gilt das auch für Maple Leaf und Krügerrand aus Silber."]]
  },
  {
    slug: 'silberpreis-pro-gramm',
    nav: 'Silberpreis',
    inNav: false,
    tile: 'Aktueller Silberpreis je Gramm',
    keywords: 'silberpreis pro gramm 5.400 (KD 30) · silberpreis rechner 2.900 (KD 11) (Kilo-Begriffe → /silberpreis-pro-kilo/)',
    title: 'Silberpreis pro Gramm heute: Silberpreis-Rechner',
    description: 'Aktueller Silberpreis pro Gramm in Euro, für 800er, 835er, 925er und 999er Silber. Mit Silberpreis-Rechner und Ankaufs-Richtwert.',
    h1: 'Silberpreis pro Gramm: aktueller Silberpreis für jeden Feingehalt',
    intro: 'Der Börsenpreis gilt für reines Feinsilber (999). Ein Gramm 925er Silber ist 92,5 % davon wert, ein Gramm 800er Silber 80 %. Tabelle und Rechner nennen den Preis je Gramm für jeden Feingehalt.',
    calc: { type: 'silver', preset: '925', weight: 1000 },
    priceTable: 'silver',
    sections: [
      {
        h: 'So entsteht der Silberpreis pro Gramm',
        html: `<p>Silber wird international in US-Dollar je Feinunze gehandelt. Eine Feinunze sind 31,1035 Gramm. In Euro umgerechnet und durch 31,1035 geteilt, ergibt sich der <strong>Silberpreis pro Gramm Feinsilber</strong> (999). Ein Kilogramm Feinsilber ist entsprechend tausendmal so viel wert.</p>
<p>Für Silberschmuck und Besteck zählt nur der enthaltene Silberanteil: Bei <a href="/925-silber-wert/">925er Sterlingsilber</a> sind es 92,5 %, bei <a href="/silberbesteck-wert/">800er Besteck</a> 80 %.</p>`
      },
      {
        h: 'Vom Gramm zum Kilo',
        html: `<p>Ein Kilogramm Feinsilber ist aktuell als Material <strong data-price="silverkg">–</strong> wert. Für ein Kilo 925er Silber sind es 92,5 % davon, für ein Kilo 800er Besteck 80 %. Mehr zum Kilopreis mit Feingehalt-Tabelle und Barrenmaßen steht unter <a href="/silberpreis-pro-kilo/">Silberpreis pro Kilo</a>.</p>`
      },
      {
        h: 'Warum Händler beim Verkauf mehr verlangen',
        html: `<p>Wer Silber kauft, zahlt mehr als den Börsenpreis: Auf Silberbarren und seit 2025 auch auf neu importierte Silbermünzen fallen in Deutschland 19 % Umsatzsteuer an. Differenzbesteuert sind nur noch Stücke aus Altbestand oder Rückkauf. Dazu kommen Prägekosten und die Händlermarge. Wer Silber verkauft, erhält dagegen weniger als den Börsenpreis. Die Spalte „Ankaufs-Richtwert“ in der Tabelle zeigt dafür eine geschätzte Spanne. Mehr dazu unter <a href="/silber-verkaufen/">Silber verkaufen</a>.</p>`
      }
    ],
    faq: [
      ['Wie hoch ist der Silberpreis pro Gramm?', 'Der Silberpreis pro Gramm Feinsilber ergibt sich aus dem Börsenkurs je Unze geteilt durch 31,1035. Eine Unze zu 39,81 € (Beispiel) ergibt 1,28 € je Gramm Feinsilber.'],
      ['Wie viel ist 1 Gramm Silber heute wert?', 'Ein Gramm Feinsilber ist so viel wert wie der aktuelle Silberpreis pro Gramm. Bei 1,28 € (Beispiel) kostet ein Gramm Sterlingsilber (Faktor 0,925) 1,18 € und ein Gramm 800er Silber (Faktor 0,8) 1,02 €.'],
      ['Warum schwankt der Silberpreis stärker als der Goldpreis?', 'Silber wird zu einem großen Teil in der Industrie verbraucht und der Markt ist kleiner als der Goldmarkt. Der Preis reagiert oft stärker auf Konjunktur und Nachfrage. Wie sich das Verhältnis beider Preise entwickelt, zeigt die <a href="/gold-silber-ratio/">Gold-Silber-Ratio</a>.']
    ]
  },
  {
    slug: 'silberpreis-pro-kilo',
    nav: 'Silberpreis pro Kilo',
    inNav: false,
    tile: '1 kg Silber in Euro',
    keywords: 'silber 1 kg preis 14.800 (KD 4) · preis kg silber 14.800 (KD 22) · silber kg preis 12.100 (KD 22) · silberpreis kg 12.100 (KD 18) · 1 kg silber 5.400 · 1 kilo silber preis 2.900 · silberpreis pro kilo 320 (DataForSEO 12/2026)',
    title: 'Silberpreis pro Kilo heute: Was kostet 1 kg Silber?',
    description: 'Was kostet 1 kg Silber heute? Silberpreis pro Kilo in Euro, stündlich aktualisiert, für Feinsilber, 925er und 800er Silber, mit Ankaufs-Richtwert.',
    h1: 'Silberpreis pro Kilo: Was kostet 1 kg Silber heute?',
    intro: '1 Kilogramm Feinsilber ist heute {silverw1000} an der Börse wert. Für ein Kilo Besteck mit Stempel 800 zählt davon nur der Silberanteil von 80 %.',
    calc: { type: 'silvercoins', preset: 'bar-1kg', count: 1 },
    sections: [
      {
        h: 'Was kostet 1 kg Silber?',
        html: `<p>Ein Kilogramm Feinsilber hat heute einen Börsenwert von <strong data-price="silverw1000">–</strong>, das sind 32,15 Feinunzen zu je <span data-price="silverozv">–</span>.</p>
<p>Ein Kilobarren kostet beim Händler deutlich mehr: Auf Silberbarren fallen in Deutschland 19 % Umsatzsteuer an, dazu kommt das Aufgeld. Beim Verkauf erhalten Privatpersonen keine Umsatzsteuer zurück, Händler zahlen für Barren ${band('silverBar')} des Börsenwerts, heute <span data-price="silverw880">–</span> bis <span data-price="silverw970">–</span>.</p>`
      },
      {
        h: 'Silberpreis pro Kilo nach Feingehalt',
        html: `<div class="table-wrap"><table><thead><tr><th>1 kg mit Stempel</th><th class="num">Feinsilber</th><th class="num">Materialwert heute</th></tr></thead><tbody>
<tr><td>999 (Barren, Münzen)</td><td class="num">999 g</td><td class="num"><span data-price="silverq999000">–</span></td></tr>
<tr><td>925 (Sterlingsilber)</td><td class="num">925 g</td><td class="num"><span data-price="silverq925000">–</span></td></tr>
<tr><td>900 (Münzsilber)</td><td class="num">900 g</td><td class="num"><span data-price="silverq900000">–</span></td></tr>
<tr><td>835</td><td class="num">835 g</td><td class="num"><span data-price="silverq835000">–</span></td></tr>
<tr><td>800 (altes Besteck)</td><td class="num">800 g</td><td class="num"><span data-price="silverq800000">–</span></td></tr>
</tbody></table></div>
<p>Für Altsilber zahlen Ankäufer nur einen Teil davon, weil es geschmolzen und getrennt werden muss. Besteck rechnet der <a href="/silberbesteck-wert/">Silberbesteck-Rechner</a> mit Abzug für Messerklingen, den Preis je Gramm zeigt <a href="/silberpreis-pro-gramm/">Silberpreis pro Gramm</a>.</p>`
      },
      {
        h: 'Wie groß ist ein Kilo Silber?',
        html: `<p>Silber hat eine Dichte von 10,49 g/cm³, ein Kilo füllt also rund 95 cm³. Das ist fast doppelt so viel Platz wie ein Kilo Gold. Gegossene Kilobarren sind etwa 12 cm lang, 6 cm breit und gut 1 cm hoch, die Maße schwanken je nach Hersteller.</p>`
      },
      {
        h: 'Kilobarren, Münzen oder Altsilber verkaufen',
        html: `<p>Kilobarren bekannter Hersteller kaufen Edelmetallhändler nach ihrer tagesaktuellen Ankaufsliste zurück, Altsilber auch Scheideanstalten. Wer Silber kauft, kann es im Zollfreilager des Händlers lagern lassen: Dort fällt keine Umsatzsteuer an, solange das Metall nicht ausgeliefert wird. Barren in anderen Größen bewertet der <a href="/silberbarren-wert/">Silberbarren-Rechner</a>, den Verkauf beschreibt <a href="/silber-verkaufen/">Silber verkaufen</a>.</p>`
      }
    ],
    faq: [
      ['Was kostet 1 kg Silber?', 'Der Börsenwert ist der Silberpreis je Gramm mal 1.000. Bei 1,28 € je Gramm sind das 1.280 €. Ein Kilobarren kostet beim Händler wegen 19 % Umsatzsteuer und Aufgeld deutlich mehr.'],
      ['Wie groß ist 1 kg Silber?', 'Rund 95 cm³. Silber ist mit 10,49 g/cm³ nur gut halb so dicht wie Gold, ein Kilo Silber braucht deshalb fast doppelt so viel Platz wie ein Kilo Gold.'],
      ['Was ist ein Kilo 925er Silber wert?', 'Ein Kilo Sterlingsilber enthält 925 g Feinsilber. Bei 1,28 € je Gramm sind das 1.184 € Materialwert.']
    ]
  },
  {
    slug: 'gold-silber-ratio',
    nav: 'Gold-Silber-Ratio',
    inNav: false,
    tile: 'Verhältnis Gold zu Silber',
    keywords: 'gold silber ratio 12.100 (KD 16)',
    title: 'Gold-Silber-Ratio aktuell: Verhältnis von Gold zu Silber',
    description: 'Gold-Silber-Ratio heute: Wie viele Unzen Silber kostet eine Unze Gold? Aktueller Wert, historische Spannen und was die Kennzahl für Anleger bedeutet.',
    h1: 'Gold-Silber-Ratio: Wie viel Silber kostet eine Unze Gold?',
    intro: 'Die Gold-Silber-Ratio zeigt, wie viele Unzen Silber man für eine Unze Gold bekommt. Hier sehen Sie den aktuellen Wert aus den Live-Kursen und wie er sich historisch einordnet.',
    sections: [
      {
        h: 'Gold-Silber-Ratio aktuell',
        html: `<div class="table-wrap"><table><thead><tr><th>Kennzahl</th><th class="num">Wert heute</th></tr></thead><tbody>
<tr><td>Gold-Silber-Ratio</td><td class="num"><strong data-price="ratio">–</strong></td></tr>
<tr><td>1 Feinunze Gold</td><td class="num"><span data-price="goldozv">–</span></td></tr>
<tr><td>1 Feinunze Silber</td><td class="num"><span data-price="silverozv">–</span></td></tr>
<tr><td>1 kg Gold</td><td class="num"><span data-price="goldw1000">–</span></td></tr>
<tr><td>1 kg Silber</td><td class="num"><span data-price="silverw1000">–</span></td></tr>
</tbody></table></div>
<p>Die Ratio ist der Goldpreis geteilt durch den Silberpreis, jeweils für reines Metall in derselben Einheit. Ob Sie Unzen, Gramm oder Kilo vergleichen, ändert nichts: Bei einer Ratio von 80 kostet eine Unze Gold so viel wie 80 Unzen Silber, ein Kilo Gold so viel wie 80 Kilo Silber. Die Kurse werden stündlich aktualisiert.</p>`
      },
      {
        h: 'So berechnen Sie die Gold-Silber-Ratio',
        html: `<p><strong>Gold-Silber-Ratio = Goldpreis ÷ Silberpreis</strong></p>
<p>Beispiel: Kostet eine Feinunze Gold 3.600 € und eine Feinunze Silber 45 €, liegt die Ratio bei 3.600 ÷ 45 = 80. Die Währung ist egal, solange beide Preise in derselben Währung und derselben Gewichtseinheit angegeben sind. Die aktuellen Einzelpreise finden Sie unter <a href="/goldpreis-pro-unze/">Goldpreis pro Unze</a> und <a href="/silberpreis-pro-gramm/">Silberpreis pro Gramm</a>.</p>`
      },
      {
        h: 'Historische Entwicklung der Gold-Silber-Ratio',
        html: `<p>Über Jahrhunderte war das Verhältnis gesetzlich festgelegt: Die USA legten 1792 ein Verhältnis von 15 : 1 fest, Frankreich 1803 von 15,5 : 1. Seit dem Ende fester Wechselkurse und der Freigabe der Edelmetallpreise in den 1970er-Jahren bildet sich die Ratio frei am Markt und schwankt stark:</p>
<div class="table-wrap"><table><thead><tr><th>Zeitpunkt</th><th class="num">Ratio (gerundet)</th></tr></thead><tbody>
<tr><td>Januar 1980 (Silber-Hoch der Hunt-Brüder)</td><td class="num">ca. 17</td></tr>
<tr><td>1991 (Silber auf Tiefststand)</td><td class="num">ca. 100</td></tr>
<tr><td>April 2011 (Silber nahe 50 US-Dollar)</td><td class="num">ca. 32</td></tr>
<tr><td>März 2020 (Corona-Crash)</td><td class="num">über 120 (Rekord)</td></tr>
</tbody></table></div>
<p>Seit den 1970er-Jahren lag die Ratio meist zwischen etwa 40 und 100. Werte über 80 gelten als hoch, Werte unter 50 als niedrig.</p>`
      },
      {
        h: 'Was sagt die Gold-Silber-Ratio aus?',
        html: `<p>Eine <strong>hohe Ratio</strong> bedeutet: Silber ist im Vergleich zu Gold günstig. Manche Anleger schichten dann einen Teil von Gold in Silber um und tauschen bei einer niedrigen Ratio wieder in Gold. So vermehren sie die Menge an Metall, ohne neues Geld einzusetzen. Eine <strong>niedrige Ratio</strong> heißt umgekehrt, dass Gold relativ günstig ist.</p>
<p>Eine verlässliche Prognose ist die Ratio nicht: Sie kann jahrelang hoch oder niedrig bleiben. Beim Kauf von Silber fallen zudem höhere Aufschläge und in Deutschland meist 19 % Mehrwertsteuer an, Anlagegold ist dagegen umsatzsteuerfrei. Ein Tausch lohnt sich nur bei deutlichen Bewegungen. Die Kennzahl ist eine Orientierung, keine Anlageberatung.</p>`
      },
      {
        h: 'Was ist Ihr Gold und Silber wert?',
        html: `<p>Wer Edelmetall besitzt, kann mit der Ratio einschätzen, welches Metall gerade relativ teuer ist. Was Ihr Bestand wert ist, zeigen der <a href="/">Goldrechner</a> und der <a href="/silberrechner/">Silberrechner</a>; was Ankäufer zahlen, erfahren Sie unter <a href="/gold-verkaufen/">Gold verkaufen</a> und <a href="/silber-verkaufen/">Silber verkaufen</a>.</p>`
      }
    ],
    faq: [
      ['Was ist die Gold-Silber-Ratio?', 'Die Gold-Silber-Ratio ist der Goldpreis geteilt durch den Silberpreis. Sie gibt an, wie viele Unzen Silber man für eine Unze Gold bekommt.'],
      ['Wie berechnet man die Gold-Silber-Ratio?', 'Man teilt den Goldpreis durch den Silberpreis, beide in derselben Währung und Gewichtseinheit. Beispiel: 3.600 € je Unze Gold geteilt durch 45 € je Unze Silber ergibt eine Ratio von 80.'],
      ['Wie hoch ist die Gold-Silber-Ratio aktuell?', 'Den aktuellen Wert berechnen wir stündlich aus den Live-Kursen für Gold und Silber. Bei 3.400 € je Unze Gold und 40 € je Unze Silber (Beispiel) liegt sie bei 85. Den aktuellen Wert nennt die Tabelle oben.'],
      ['Was ist eine normale Gold-Silber-Ratio?', 'Seit den 1970er-Jahren lag die Ratio meist zwischen etwa 40 und 100. Früher war sie gesetzlich auf etwa 15 : 1 bis 15,5 : 1 festgelegt.'],
      ['Was bedeutet eine hohe Gold-Silber-Ratio?', 'Eine hohe Ratio, etwa über 80, bedeutet, dass Silber im Verhältnis zu Gold günstig ist. Eine Garantie, dass die Ratio wieder sinkt, gibt es nicht.'],
      ['Wann war die Gold-Silber-Ratio am höchsten?', 'Im März 2020, während des Corona-Crashs, stieg die Ratio auf über 120, der höchste Wert seit Beginn der freien Preisbildung.']
    ]
  },
  {
    slug: 'silberbarren-wert',
    nav: 'Silberbarren',
    inNav: false,
    tile: '1 Unze bis 1 kg',
    keywords: 'silberbarren kaufen 12.100 (KD 24) · silberbarren 6.600 (KD 26) · silber barren kaufen 3.600 (KD 21) · silber barren 2.900 (KD 24) · 1oz silber 1.600 (KD 26) · 1 kg silberbarren 1.000 (KD 14) · 1g silberbarren 260 (KD 11) · silberbarren 1 kg preis 390 (KD 13) · silberpreis barren 210 (KD 28)',
    title: 'Silberbarren Wert: Preise für 1 Unze bis 1 kg Silber',
    description: 'Was ist ein Silberbarren wert? Aktueller Silberwert für Barren von 1 Unze bis 1 kg, was beim Silberbarren kaufen anfällt und was Händler beim Ankauf zahlen.',
    h1: 'Silberbarren Wert: Was ist mein Silberbarren heute wert?',
    intro: 'Ein 1-kg-Barren aus 999er Silber enthält 999 g Feinsilber. Der Rechner nennt den Silberwert für Barren von 1 Unze bis 1 kg und was Händler beim Ankauf zahlen. Beim Kauf kommen 19 % Umsatzsteuer dazu.',
    calc: { type: 'silvercoins', preset: 'bar-1kg', count: 1 },
    sections: [
      {
        h: 'Silberbarren-Preise nach Gewicht',
        html: `<div class="table-wrap"><table><thead><tr><th>Barren (999 Feinsilber)</th><th class="num">Silberwert heute</th></tr></thead><tbody>
<tr><td>1 Unze (31,1&nbsp;g)</td><td class="num"><span data-price="silverq31072">–</span></td></tr>
<tr><td>50 g</td><td class="num"><span data-price="silverq49950">–</span></td></tr>
<tr><td>100 g</td><td class="num"><span data-price="silverq99900">–</span></td></tr>
<tr><td>250 g</td><td class="num"><span data-price="silverq249750">–</span></td></tr>
<tr><td>500 g</td><td class="num"><span data-price="silverq499500">–</span></td></tr>
<tr><td>1 kg</td><td class="num"><span data-price="silverq999000">–</span></td></tr>
<tr><td>5 kg</td><td class="num"><span data-price="silverq4995000">–</span></td></tr>
</tbody></table></div>
<p>Die Tabelle zeigt den reinen Silberwert bei 999er Feinsilber. Der Kaufpreis beim Händler liegt deutlich darüber, der Ankaufspreis etwas darunter, siehe unten.</p>`
      },
      {
        h: 'Silberbarren kaufen: Mehrwertsteuer und Aufschlag',
        html: `<p>Anders als Anlagegold ist Silber in Deutschland nicht von der Umsatzsteuer befreit. Auf Silberbarren fallen beim Kauf <strong>19 % Mehrwertsteuer</strong> an. Dazu kommen Herstellungskosten und die Händlermarge, die bei kleinen Barren im Verhältnis höher sind als bei großen. Ein 1-Unzen-Barren kostet je Gramm spürbar mehr als ein 1-kg-Barren.</p>
<p>Manche Händler bieten den Kauf mit Lagerung in einem <strong>Zollfreilager</strong> an. Solange das Silber dort bleibt, fällt keine Mehrwertsteuer an; wer es sich nach Deutschland liefern lässt, zahlt sie nachträglich. Achten Sie beim Kauf auf bekannte Hersteller sowie eingeprägtes Gewicht und Feingehalt (999).</p>`
      },
      {
        h: 'Silberbarren oder Silbermünzen?',
        html: `<p>Für neu importierte <a href="/silbermuenzen-wert/">Silbermünzen</a> wie Maple Leaf oder Krügerrand gilt seit 2025 ebenfalls in der Regel der volle Steuersatz (19 %), die Differenzbesteuerung gibt es nur für Altbestand oder Rückkauf. Münzen sind als gesetzliches Zahlungsmittel geprägt, der Nennwert hat für den Preis aber keine Bedeutung. Sie lassen sich leichter prüfen und in kleinen Stückzahlen verkaufen. Barren bieten bei großen Mengen den geringsten Aufschlag je Gramm. Ob Silber im Verhältnis zu Gold gerade günstig ist, zeigt die <a href="/gold-silber-ratio/">Gold-Silber-Ratio</a>.</p>`
      },
      {
        h: 'Was bekommen Sie beim Rückverkauf?',
        html: `<p>Beim Verkauf erhalten Privatpersonen keine Mehrwertsteuer zurück: Händler zahlen nur einen Anteil am Silberwert. Barren bekannter Hersteller in gutem Zustand erzielen die besten Preise. Wie der Silberankauf kalkuliert und worauf Sie achten sollten, steht unter <a href="/silber-verkaufen/">Silber verkaufen</a>; den aktuellen Kurs finden Sie unter <a href="/silberpreis-pro-gramm/">Silberpreis pro Gramm</a>.</p>`
      }
    ],
    faq: [
      ['Was ist ein 1-kg-Silberbarren wert?', 'Ein 1-kg-Barren aus 999er Silber enthält 999 g Feinsilber. Bei 1,28 € je Gramm Feinsilber (Beispiel) sind das 1.278,72 €. Beim Kauf kommen 19 % Mehrwertsteuer und der Händleraufschlag dazu, beim Verkauf zahlen Händler etwas weniger als den Silberwert.'],
      ['Muss ich auf Silberbarren Mehrwertsteuer zahlen?', 'Ja. Beim Kauf von Silberbarren fallen in Deutschland 19 % Mehrwertsteuer an. Ausgenommen ist nur der Kauf mit Lagerung im Zollfreilager, solange das Silber dort bleibt.'],
      ['Wie viel ist eine Unze Silber wert?', 'Eine Unze sind 31,1035 g. Ein 1-Unzen-Barren aus 999er Silber enthält rund 31,07 g Feinsilber. Bei 1,28 € je Gramm (Beispiel) sind das rund 39,77 €.'],
      ['Lohnen sich kleine Silberbarren?', 'Kleine Barren haben einen deutlich höheren Aufschlag je Gramm. Für größere Beträge sind 1-kg-Barren oder andere große Stückelungen meist günstiger.']
    ]
  },
  {
    slug: 'silber-verkaufen',
    nav: 'Silber verkaufen',
    inNav: false,
    tile: 'Silberankauf: was wird gezahlt?',
    keywords: 'silber verkaufen 9.900 (KD 10) · silberankauf 8.100 (KD 3) · silber ankauf 8.100 (KD 2) · silber ankaufspreis 5.400 (KD 2) · silber verkaufen preis 3.600 (KD 1) · silberankauf preis 2.900 (KD 5) · silberbarren verkaufen 1.900 (DataForSEO 12/2026)',
    title: 'Silber verkaufen: Silberankauf-Preise und Rechner',
    description: 'Silber verkaufen: Was zahlt der Silberankauf für Barren, Münzen und Besteck? Mit Silberankauf-Rechner und Tipps für einen fairen Preis.',
    h1: 'Silber verkaufen: Was zahlt der Silberankauf?',
    intro: 'Ankäufer zahlen für Barren aus 999er Silber einen höheren Anteil des Silberwerts als für Besteck oder Schmuck. Der Rechner nennt Materialwert und Ankaufs-Richtwert für Barren und Münzen.',
    calc: { type: 'silvercoins', preset: 'bar-1kg', count: 1 },
    sections: [
      {
        h: 'Silberbarren verkaufen',
        html: `<p>Silberbarren aus 999er Feinsilber sind am einfachsten zu verkaufen: Gewicht und Reinheit sind eingeprägt, eine aufwendige Prüfung entfällt. Ankäufer zahlen für Barren einen höheren Anteil am Silberwert als für Besteck oder Schmuck. Barren bekannter Hersteller in gutem Zustand, möglichst mit Zertifikat oder in der Originalverpackung, erzielen die besten Preise.</p>
<p>Ein 1-kg-Barren enthält 999 g Feinsilber, bei 1,28 € je Gramm (Beispiel) also 1.278,72 € Materialwert.</p>`
      },
      {
        h: 'Silberankauf: Preise je Gramm nach Silberart',
        html: `<div class="table-wrap"><table><thead><tr><th>Silberart</th><th class="num">Ankauf (Anteil am Feinsilberwert)</th><th class="num">Ankaufspreis je Gramm heute</th></tr></thead><tbody>
<tr><td>Barren und Anlagemünzen (999)</td><td class="num">88–97 %</td><td class="num"><span data-price="silverq879">–</span> bis <span data-price="silverq969">–</span></td></tr>
<tr><td>Sterlingsilber 925 (Schmuck, Besteck)</td><td class="num">55–80 %</td><td class="num"><span data-price="silverq509">–</span> bis <span data-price="silverq740">–</span></td></tr>
<tr><td>800er Besteck</td><td class="num">55–80 %</td><td class="num"><span data-price="silverq440">–</span> bis <span data-price="silverq640">–</span></td></tr>
</tbody></table></div>
<p>Die Anteile sind unsere Richtwerte aus veröffentlichten Ankaufslisten (<a href="/so-rechnen-wir/">So rechnen wir</a>). Viele Silberankäufer nennen ihre Preise je Kilo Feinsilber. Rechnen Sie das Angebot mit dem Feingehalt Ihres Silbers um, bevor Sie vergleichen. Den Börsenwert je Kilo zeigt <a href="/silberpreis-pro-kilo/">Silberpreis pro Kilo</a>.</p>`
      },
      {
        h: 'So kalkuliert der Silberankauf',
        html: `<p>Grundlage ist der Börsenpreis für Feinsilber. Davon ziehen Ankäufer ihre Kosten für Prüfung, Einschmelzen, Versand und ihre Marge ab. Weil Silber pro Gramm viel weniger wert ist als Gold, fallen diese Kosten stärker ins Gewicht. Bei <a href="/silberbesteck-wert/">Silberbesteck</a> und Schmuck ist der Abschlag größer als bei Barren und <a href="/silbermuenzen-wert/">Silbermünzen</a>.</p>`
      },
      {
        h: 'Silber verkaufen: Tipps für einen fairen Preis',
        html: `<ul>
<li><strong>Silberpreis kennen:</strong> Der aktuelle <a href="/silberpreis-pro-gramm/">Silberpreis pro Gramm</a> zeigt, wo der Materialwert liegt.</li>
<li><strong>Sortieren:</strong> Barren, Anlagemünzen, Besteck und Schmuck getrennt anbieten. Gemischte Posten werden oft niedriger bewertet.</li>
<li><strong>Mehrere Angebote:</strong> Online-Ankäufer, Scheideanstalten und Münzhändler zahlen unterschiedlich. Viele veröffentlichen ihre Ankaufspreise je Kilo.</li>
<li><strong>Steuern:</strong> Für Privatpersonen ist der Verkauf nach mehr als einem Jahr Haltedauer steuerfrei (§ 23 EStG); innerhalb eines Jahres gilt eine Freigrenze von 1.000 € für alle privaten Veräußerungsgewinne.</li>
<li><strong>Ausweis:</strong> Ankäufer verlangen in der Regel einen Ausweis; bei Barzahlungen ab 2.000 € ist das gesetzlich vorgeschrieben.</li>
</ul>`
      }
    ],
    faq: [
      ['Was zahlt der Silberankauf für 1 kg Silber?', 'Das hängt vom Silberpreis und von der Form ab. Für Barren zahlen Ankäufer meist einen größeren Anteil am Materialwert als für Besteck. Bei 1,28 € je Gramm Feinsilber (Beispiel) sind 999 g Feinsilber 1.278,72 € Materialwert, davon zahlen Ankäufer einen Teil.'],
      ['Wo kann ich Silber am besten verkaufen?', 'Vergleichen Sie Online-Ankäufer, Scheideanstalten und Münzhändler vor Ort. Achten Sie auf veröffentlichte Ankaufspreise, kostenlose versicherte Rücksendung und eine Prüfung des Feingehalts.'],
      ['Muss ich beim Verkauf von Silber Mehrwertsteuer zahlen?', 'Nein. Als Privatperson verkaufen Sie ohne Mehrwertsteuer. Mehrwertsteuer fällt nur beim Kauf von Silber beim Händler an.']
    ]
  },
  {
    slug: 'platin-verkaufen',
    nav: 'Platin & Palladium',
    inNav: false,
    tile: 'Platin- und Palladium-Rechner',
    keywords: 'platin verkaufen 1.000 (KD 22) · platin ankauf 480 (KD 10) · palladium verkaufen 260 (KD 9) · platinschmuck wert',
    title: 'Platin & Palladium verkaufen: Wert berechnen und Ankauf',
    description: 'Platin verkaufen: Wert von Platinschmuck, Platinbarren und Palladium berechnen, Platinschmuck erkennen und den richtigen Ankäufer finden.',
    h1: 'Platin und Palladium verkaufen: Was ist mein Platin wert?',
    intro: 'Platinschmuck mit dem Stempel 950 besteht zu 95 % aus Platin: Bei 40 € je Gramm Feinplatin (Beispiel) sind das 38 € Materialwert je Gramm. Der Rechner deckt auch Palladium und Barren ab.',
    calc: { type: 'pgm', preset: 'platinum', weight: 10, fineness: '950' },
    sections: [
      {
        h: 'Platinschmuck erkennen',
        html: `<p>Den aktuellen Kurs je Gramm und je Unze finden Sie unter <a href="/platinpreis-pro-gramm/">Platinpreis pro Gramm</a>.</p>
<p>Platinschmuck ist in Deutschland meist mit <strong>950</strong> gestempelt, oft zusammen mit <strong>Pt</strong> oder „Plat“. Er besteht also zu 95 % aus Platin. Platin ist grau-weiß, schwerer als Gold und muss im Gegensatz zu Weißgold nicht rhodiniert werden. Verwechslungsgefahr besteht mit <a href="/750-gold-wert/">Weißgold</a>, der Stempel klärt es.</p>`
      },
      {
        h: 'Palladium verkaufen',
        html: `<p>Palladium gehört wie Platin zu den Platinmetallen. Palladiumschmuck trägt häufig den Stempel <strong>950</strong> oder <strong>500</strong> mit dem Zusatz <strong>Pd</strong>. Palladium steckt außerdem in vielen <a href="/zahngold-wert/">Zahngold-Legierungen</a> und in Weißgold. Im Rechner oben wählen Sie „Palladium“ als Metall.</p>`
      },
      {
        h: 'Platin verkaufen: so gehen Sie vor',
        html: `<ul>
<li><strong>Stempel prüfen:</strong> 950 Pt oder Pd. Ohne Stempel sollte ein Ankäufer das Metall analysieren.</li>
<li><strong>Richtigen Ankäufer wählen:</strong> Nicht jeder Goldankäufer kauft Platin und Palladium. Scheideanstalten und Edelmetallhändler sind die besten Ansprechpartner.</li>
<li><strong>Barren und Münzen getrennt:</strong> Platinbarren und Anlagemünzen werden näher am Börsenkurs angekauft als Schmuck.</li>
<li><strong>Kalkulation:</strong> Wie Ankäufer allgemein kalkulieren, erklärt der <a href="/goldankauf-rechner/">Goldankauf-Rechner</a>.</li>
</ul>`
      }
    ],
    faq: [
      ['Wer kauft Platinschmuck an?', 'Am besten Scheideanstalten und Edelmetallhändler, die Platin ausdrücklich ankaufen. Viele reine Goldankäufer nehmen Platin nicht an oder zahlen wenig dafür. Den aktuellen Preis je Gramm finden Sie unter Platinpreis pro Gramm.'],
      ['Ist Platin mehr wert als Gold?', 'Lange Zeit war Platin teurer als Gold. Seit etwa 2015 ist es jedoch deutlich günstiger. Bei 40 € je Gramm Platin und 110 € je Gramm Gold (Beispiel) ist Gold rund 2,75-mal so teuer.'],
      ['Woran erkenne ich Platinschmuck?', 'Am Stempel 950, oft mit „Pt“. Platin ist grau-weiß und spürbar schwerer als ein gleich großes Schmuckstück aus Gold oder Silber.']
    ]
  },
  {
    slug: 'platinpreis-pro-gramm',
    nav: 'Platinpreis',
    inNav: false,
    tile: 'Platin je Gramm, Unze, Kilo',
    keywords: 'platin preis 33.100 (KD 13) · platinpreis 9.900 (KD 13) · platinpreis aktuell 6.600 (KD 5) · platin preis gramm 2.400 (KD 19) · platinpreis pro gramm 170 (DataForSEO 12/2026; Slug bleibt)',
    title: 'Platinpreis aktuell: Platin Preis pro Gramm und Unze',
    description: 'Platinpreis aktuell in Euro: Preis pro Gramm, pro Unze und pro Kilo, stündlich aktualisiert. Mit Werten für Platinschmuck 950 und Rechner.',
    h1: 'Platinpreis aktuell: Was kostet Platin heute?',
    intro: '1 Gramm Platin kostet heute {platinumq1000}, eine Feinunze {platinumozv}. Der Kurs wird stündlich aus dem Weltmarktpreis in Euro umgerechnet.',
    calc: { type: 'pgm', preset: 'platinum', only: 'platinum', weight: 1, fineness: '999' },
    priceTable: 'platinum',
    sections: [
      {
        h: 'Platinpreis heute je Gramm, Unze und Kilo',
        html: `<div class="table-wrap"><table><thead><tr><th>Menge Platin (999,5)</th><th class="num">Börsenwert heute</th></tr></thead><tbody>
<tr><td>1 g</td><td class="num"><span data-price="platinumq1000">–</span></td></tr>
<tr><td>10 g</td><td class="num"><span data-price="platinumq10000">–</span></td></tr>
<tr><td>1 Feinunze (31,1 g)</td><td class="num"><span data-price="platinumozv">–</span></td></tr>
<tr><td>100 g</td><td class="num"><span data-price="platinumq100000">–</span></td></tr>
<tr><td>1 kg</td><td class="num"><span data-price="platinumq1000000">–</span></td></tr>
</tbody></table></div>
<p>Platin wird in viel kleineren Mengen gefördert als Gold. Minen liefern jedes Jahr rund 170 bis 190 Tonnen, bei Gold sind es über 3.000 Tonnen. Etwa 70 % des Platins kommen aus Südafrika.</p>`
      },
      {
        h: 'Warum der Platinpreis stärker schwankt als Gold',
        html: `<p>Rund ein Drittel der Nachfrage kommt aus der Autoindustrie, vor allem für Katalysatoren von Dieselmotoren. Der Rest verteilt sich auf Industrie, Schmuck und Anlagebarren. Weil das Angebot an wenigen Minen hängt, wirken Streiks oder Stromausfälle in Südafrika direkt auf den Preis. Bis 2015 war Platin meist teurer als Gold, seitdem liegt es deutlich darunter. Das verwandte Metall zeigt der <a href="/palladiumpreis-pro-gramm/">Palladiumpreis</a>.</p>`
      },
      {
        h: 'Platinschmuck und Zahngold bewerten',
        html: `<p>Platinschmuck ist in Europa meist mit <strong>950</strong> gestempelt, oft mit dem Zusatz Pt oder Plat. In Japan ist <strong>Pt 900</strong> üblich. Ein Ring aus 950er Platin mit 8 g enthält 7,6 g Reinplatin, heute <span data-price="platinumq7600">–</span> wert. Was Ankäufer für Platinschmuck zahlen, zeigt der Rechner unter <a href="/platin-verkaufen/">Platin verkaufen</a>. Auch Zahngold enthält manchmal Platin, mehr dazu beim <a href="/zahngold-wert/">Zahngold-Rechner</a>.</p>`
      }
    ],
    faq: [
      ['Wie hoch ist der Platinpreis aktuell?', 'Er wird an jedem Handelstag laufend neu gebildet, diese Seite übernimmt ihn stündlich. Bei rund 40 € je Gramm (Beispiel) kostet die Feinunze etwa 1.244 €.'],
      ['Was ist 950er Platin wert?', 'Ein Gramm 950er Platin enthält 0,95 g Reinplatin. Bei 40 € je Gramm Platin sind das 38 € Materialwert.'],
      ['Ist Platin teurer als Gold?', 'Derzeit nicht. Ein Gramm Platin kostet gut ein Drittel so viel wie ein Gramm Gold. Bis 2015 war Platin meist teurer.']
    ]
  },
  {
    slug: 'gold-dichte',
    nav: 'Gold Dichte',
    inNav: false,
    tile: 'Gewicht aus Volumen',
    keywords: 'gold dichte 5.400 (KD 0) · dichte von gold 5.400 · gold schmelzpunkt 4.400 (KD 3) · ist gold magnetisch 4.400 · ist silber magnetisch 2.900 · silber schmelzpunkt 1.900 · gold gewicht berechnen (DataForSEO 12/2026)',
    title: 'Gold: Dichte 19,32 g/cm³, Schmelzpunkt, Magnetismus',
    description: 'Gold hat eine Dichte von 19,32 g/cm³ und schmilzt bei 1.064 °C. Rechner für Volumen und Gewicht, Dichtetabelle und die Antwort, ob Gold magnetisch ist.',
    h1: 'Gold Dichte: Gewicht aus dem Volumen berechnen',
    intro: 'Reines Gold wiegt 19,32 Gramm pro Kubikzentimeter, 585er Gelbgold etwa 13,3 g und Sterlingsilber etwa 10,36 g. Der Rechner rechnet Volumen in Gewicht um, auch umgekehrt, und nennt den Materialwert.',
    calc: { type: 'density', preset: 'gold999', mode: 'volume', amount: 10 },
    sections: [
      {
        h: 'Dichte von Gold und anderen Edelmetallen',
        html: `<p>Die Dichte von reinem Gold (999) liegt bei <strong>19,32 g/cm³</strong>. Ein Würfel mit 1 cm Kantenlänge wiegt also 19,32 g, ein Liter (1.000 cm³) rund 19,3 kg.</p>
<div class="table-wrap"><table><thead><tr><th>Material</th><th class="num">Dichte in g/cm³</th></tr></thead><tbody>
<tr><td>Feingold 999</td><td class="num">19,32</td></tr>
<tr><td>750er Gelbgold</td><td class="num">ca. 15,5</td></tr>
<tr><td>585er Gelbgold</td><td class="num">ca. 13,3</td></tr>
<tr><td>Platin</td><td class="num">21,45</td></tr>
<tr><td>Palladium</td><td class="num">12,02</td></tr>
<tr><td>Feinsilber 999</td><td class="num">10,49</td></tr>
<tr><td>Sterlingsilber 925</td><td class="num">ca. 10,36</td></tr>
</tbody></table></div>
<p>Bei Legierungen hängt die Dichte von der Zusammensetzung ab: Rotgold, Gelbgold und Weißgold mit gleichem Feingehalt wiegen unterschiedlich viel, weil Kupfer, Silber und Palladium verschieden dicht sind. Die Werte mit „ca.“ sind Richtwerte für typisches Gelbgold.</p>`
      },
      {
        h: 'So berechnen Sie das Gewicht von Gold',
        html: `<p><strong>Gewicht in g = Volumen in cm³ × Dichte in g/cm³</strong></p>
<p>Beispiel: Ein Goldbarren mit 5 × 3 × 1 cm hat 15 cm³ Volumen und wiegt als Feingold 15 × 19,32 = 289,8 g. Umgekehrt braucht ein Kilogramm Feingold nur rund 51,8 cm³, etwa so viel wie ein Würfel mit 3,7 cm Kantenlänge. Aus dem Gewicht ergibt sich der Wert: Feingewicht mal <a href="/goldpreis-pro-gramm/">Goldpreis pro Gramm</a>. Die Rechnung gilt für massive Stücke ohne Hohlräume und Steine.</p>`
      },
      {
        h: 'Gold mit der Dichte prüfen: was der Test zeigt und was nicht',
        html: `<p>Eine Dichtemessung (Wiegen in Luft und in Wasser, das Archimedische Prinzip) kann auf Fälschungen hinweisen: Vergoldetes Messing oder Kupfer ist deutlich leichter, als es für Gold sein müsste. Beweisen kann der Test die Echtheit nicht. Wolfram hat mit 19,25 g/cm³ fast dieselbe Dichte wie Gold, und bei Schmuck stören Steine, Hohlräume und Lötstellen die Messung. Zuverlässig sind nur Prüfverfahren des Fachmanns. Was die Stempel bedeuten, entschlüsselt die Seite <a href="/gold-stempel-bedeutung/">Gold-Stempel</a>.</p>`
      },
      {
        h: 'Schmelzpunkt von Gold, Silber und Platin',
        html: `<p>Reines Gold schmilzt bei <strong>1.064 °C</strong>. Legierungen werden früher flüssig, weil Kupfer und Silber den Schmelzbereich senken: Schmuckgold schmilzt je nach Zusammensetzung etwa zwischen 800 und 1.000 °C. Feinsilber schmilzt bei 962 °C, Platin erst bei 1.768 °C.</p>
<p>Eine Haushaltsflamme reicht für Gold nicht. Goldschmiede arbeiten mit Gasbrennern oder Induktionsöfen, Scheideanstalten mit Öfen von 1.100 bis 1.300 °C.</p>`
      },
      {
        h: 'Ist Gold magnetisch?',
        html: `<p>Nein. Gold ist diamagnetisch: Ein Magnet zieht es nicht an, es wird sogar minimal abgestoßen, was man ohne Messgerät nicht bemerkt. Silber verhält sich genauso. Platin ist schwach paramagnetisch, was mit einem Handmagneten aber nicht zu spüren ist. Haftet ein Schmuckstück am Magneten, steckt Eisen oder Nickel darin, etwa ein vergoldeter Stahlkern.</p>
<p>Vorsicht bei der Deutung: Federn in Verschlüssen sind oft aus Stahl und reagieren, obwohl die Kette echt ist. Umgekehrt sind Messing, Kupfer und Wolfram ebenfalls nicht magnetisch. Der Magnettest entlarvt also nur grobe Fälschungen, einen Nachweis für echtes Gold liefert er nicht.</p>`
      }
    ],
    faq: [
      ['Wie hoch ist die Dichte von Gold?', 'Reines Gold hat eine Dichte von 19,32 g/cm³. Übliche Gold-Legierungen sind leichter: 750er Gelbgold wiegt etwa 15,5 g/cm³, 585er Gelbgold etwa 13,3 g/cm³.'],
      ['Bei wie viel Grad schmilzt Gold?', 'Reines Gold schmilzt bei 1.064 °C, Schmuckgold je nach Legierung schon zwischen etwa 800 und 1.000 °C.'],
      ['Ist Gold magnetisch?', 'Nein. Gold, Silber und Platin werden von einem Handmagneten nicht spürbar angezogen. Zieht ein Magnet ein Schmuckstück an, enthält es Eisen oder Nickel, oft nur in der Verschlussfeder.'],
      ['Wie viel wiegt ein Kubikzentimeter Gold?', 'Ein Kubikzentimeter Feingold wiegt 19,32 Gramm.'],
      ['Wie viel wiegt ein Liter Gold?', 'Ein Liter (1.000 cm³) Feingold wiegt rund 19,3 Kilogramm.'],
      ['Ist Gold schwerer als Silber und Platin?', 'Gold ist fast doppelt so dicht wie Silber (10,49 g/cm³). Platin ist mit 21,45 g/cm³ noch etwas schwerer als Gold.'],
      ['Kann man die Echtheit von Gold an der Dichte erkennen?', 'Die Dichte kann Fälschungen entlarven, die viel leichter sind. Sicher beweisen kann sie die Echtheit nicht, weil sich zum Beispiel Wolfram kaum von Gold unterscheidet. Lassen Sie Zweifelsfälle beim Fachmann prüfen.']
    ]
  },
  {
    slug: 'unze-in-gramm',
    nav: 'Unze in Gramm',
    inNav: false,
    tile: 'Umrechner für Unzen und Gramm',
    keywords: 'unze in gramm 14.800 (Cluster 81.800, KD 21–37) · 1 unze gold in gramm 9.900 · 1 unze in gramm 9.900 · unzen in gramm 4.400 · gramm in unzen 2.900 · wieviel ist eine unze gold 1.300 · 1 unze silber in gramm 1.900',
    title: 'Unze in Gramm umrechnen: 1 Feinunze = 31,1035 g',
    description: 'Unze in Gramm und Gramm in Unze umrechnen: 1 Feinunze Gold oder Silber wiegt 31,1035 g. Rechner mit Umrechnungstabelle und dem Unterschied zur Haushaltsunze.',
    h1: 'Unze in Gramm umrechnen',
    intro: 'Eine Feinunze Gold, Silber oder Platin wiegt 31,1035 Gramm, ein Kilogramm sind 32,1507 Feinunzen. Der Rechner wandelt Unzen, Gramm und Kilogramm ineinander um.',
    calc: { type: 'unit', preset: 'oz', amount: 1 },
    sections: [
      {
        h: 'Wie viel Gramm ist eine Unze Gold?',
        html: `<p><strong>1 Unze Gold = 31,1035 Gramm.</strong> Gemeint ist die Feinunze (auch Troy-Unze, Kürzel oz t oder ozt). Sie gilt für alle Edelmetalle: 1 Unze Silber, Platin und Palladium wiegen ebenfalls 31,1035 g.</p>
<div class="table-wrap"><table><thead><tr><th>Unzen</th><th class="num">Gramm</th></tr></thead><tbody>
<tr><td>1/10 Unze</td><td class="num">3,11 g</td></tr>
<tr><td>1/4 Unze</td><td class="num">7,78 g</td></tr>
<tr><td>1/2 Unze</td><td class="num">15,55 g</td></tr>
<tr><td>1 Unze</td><td class="num">31,10 g</td></tr>
<tr><td>2 Unzen</td><td class="num">62,21 g</td></tr>
<tr><td>5 Unzen</td><td class="num">155,52 g</td></tr>
<tr><td>10 Unzen</td><td class="num">311,03 g</td></tr>
<tr><td>100 Unzen</td><td class="num">3.110,35 g</td></tr>
</tbody></table></div>`
      },
      {
        h: 'Gramm in Unzen umrechnen',
        html: `<p>Gramm durch 31,1035 teilen ergibt Feinunzen. Umgekehrt: Unzen mal 31,1035 ergibt Gramm.</p>
<div class="table-wrap"><table><thead><tr><th>Gramm</th><th class="num">Feinunzen</th></tr></thead><tbody>
<tr><td>1 g</td><td class="num">0,0322 oz</td></tr>
<tr><td>10 g</td><td class="num">0,3215 oz</td></tr>
<tr><td>100 g</td><td class="num">3,2151 oz</td></tr>
<tr><td>500 g</td><td class="num">16,0754 oz</td></tr>
<tr><td>1 kg</td><td class="num">32,1507 oz</td></tr>
</tbody></table></div>`
      },
      {
        h: 'Feinunze oder Haushaltsunze?',
        html: `<p>Es gibt zwei verschiedene Unzen. Die <strong>Feinunze</strong> (Troy-Unze) wiegt 31,1035 g und ist die Einheit für Edelmetalle. Die <strong>Haushaltsunze</strong> (Avoirdupois-Unze, aus dem englischen Pfund-System) wiegt nur 28,3495 g und wird bei Lebensmitteln und Paketen verwendet. Für Gold und Silber gilt immer die Feinunze.</p>
<p>Bei vielen Anlagemünzen bezeichnet die Unze den <em>Feingehalt</em>: Der <a href="/kruegerrand-wert/">Krügerrand</a> enthält eine Feinunze Gold, wiegt insgesamt aber 33,93 g, weil er mit Kupfer legiert ist. Was eine Unze heute kostet, zeigen <a href="/goldpreis-pro-unze/">Goldpreis pro Unze</a> und <a href="/silberpreis-pro-unze/">Silberpreis pro Unze</a>.</p>`
      }
    ],
    faq: [
      ['Wie viel Gramm ist eine Unze Gold?', 'Eine Feinunze Gold wiegt 31,1035 Gramm.'],
      ['Wie viel Gramm hat eine Unze Silber?', 'Auch eine Feinunze Silber wiegt 31,1035 Gramm. Die Feinunze gilt für alle Edelmetalle.'],
      ['Wie rechne ich Unzen in Gramm um?', 'Multiplizieren Sie die Unzen mit 31,1035. Beispiel: 2,5 Unzen × 31,1035 = 77,76 Gramm.'],
      ['Wie rechne ich Gramm in Unzen um?', 'Teilen Sie die Gramm durch 31,1035. Beispiel: 100 g ÷ 31,1035 = 3,2151 Unzen.'],
      ['Was ist der Unterschied zwischen Feinunze und normaler Unze?', 'Die Feinunze (Troy-Unze) wiegt 31,1035 g, die normale Haushaltsunze nur 28,3495 g. Für Gold, Silber, Platin und Palladium wird die Feinunze verwendet.']
    ]
  },
  {
    slug: 'palladiumpreis-pro-gramm',
    nav: 'Palladiumpreis',
    inNav: false,
    tile: 'Palladium je Gramm und Unze',
    keywords: 'palladium preis 14.800 (Cluster 21.100, KD 20–42) · palladium preis gramm 480 · palladium gramm preis 480 · palladiumpreis aktuell',
    title: 'Palladiumpreis pro Gramm heute in Euro: aktuell',
    description: 'Aktueller Palladiumpreis pro Gramm und Feinunze in Euro, stündlich aktualisiert. Mit Rechner für Palladiumschmuck und Barren.',
    h1: 'Palladiumpreis pro Gramm: aktueller Kurs in Euro',
    intro: 'Palladium ist ein Platinmetall und steckt vor allem in Abgaskatalysatoren. Die Tabelle nennt den Börsenpreis je Gramm, Kilo und Feinunze in Euro, der Rechner den Wert Ihres Palladiums.',
    calc: { type: 'pgm', preset: 'palladium', only: 'palladium', weight: 10, fineness: '950' },
    priceTable: 'palladium',
    sections: [
      {
        h: 'Palladium je Gramm, Kilo und Unze',
        html: `<div class="table-wrap"><table><thead><tr><th>Menge Feinpalladium</th><th class="num">Wert heute</th></tr></thead><tbody>
<tr><td>1 Gramm</td><td class="num"><span data-price="palladium">–</span></td></tr>
<tr><td>10 Gramm</td><td class="num"><span data-price="palladiumq10000">–</span></td></tr>
<tr><td>100 Gramm</td><td class="num"><span data-price="palladiumq100000">–</span></td></tr>
<tr><td>1 Feinunze (31,10 g)</td><td class="num"><span data-price="palladiumozv">–</span></td></tr>
<tr><td>1 Kilogramm</td><td class="num"><span data-price="palladiumq1000000">–</span></td></tr>
</tbody></table></div>
<p>Das ist der Börsenwert von Palladium mit 999 Feingehalt. Beim Kauf von Barren kommt ein Händleraufschlag hinzu; beim Verkauf zahlen Ankäufer weniger als den Börsenwert. Den Preis für Platin finden Sie unter <a href="/platinpreis-pro-gramm/">Platinpreis pro Gramm</a>.</p>`
      },
      {
        h: 'Wovon der Palladiumpreis abhängt',
        html: `<p>Der größte Teil des Palladiums steckt in Abgaskatalysatoren von Benzinfahrzeugen. Der Preis hängt stark von der Autoindustrie ab, etwa von der Zahl neu gebauter Verbrenner. Gefördert wird Palladium vor allem in Russland und Südafrika, häufig als Nebenprodukt der Platin- und Nickelgewinnung. Wegen dieses kleinen, vom Angebot weniger Länder abhängigen Marktes schwankt der Preis oft stärker als der Goldpreis. Dieser Rechner zeigt nur den aktuellen Kurs, keine Prognose.</p>`
      },
      {
        h: 'Palladium im Schmuck und im Zahngold',
        html: `<p>Palladium wird in Weißgold-Legierungen verwendet und dient dort als nickelfreie Alternative zu nickelhaltigem Weißgold. Auch reiner Palladiumschmuck ist üblich, meist mit dem Stempel <strong>950</strong> (95 % Palladium). Im Rechner oben rechnen Sie Gewicht und Stempel in einen Materialwert und einen Ankaufs-Richtwert um. Manche Zahnlegierungen enthalten ebenfalls Palladium; mehr dazu im <a href="/zahngold-wert/">Zahngold-Rechner</a>.</p>`
      }
    ],
    faq: [
      ['Wie hoch ist der Palladiumpreis pro Gramm?', 'Der Preis ergibt sich aus dem Börsenkurs je Feinunze geteilt durch 31,1035. Bei 840 € je Unze (Beispiel) sind das 27 € je Gramm.'],
      ['Wie viel kostet eine Unze Palladium?', 'Eine Feinunze Palladium entspricht 31,1035 Gramm. Bei 27 € je Gramm (Beispiel) sind das rund 840 €.'],
      ['Wofür wird Palladium verwendet?', 'Hauptsächlich für Abgaskatalysatoren in Autos mit Benzinmotor, außerdem in der Elektronik, im Schmuck und in der Zahntechnik.'],
      ['Was ist 950er Palladium wert?', '950er Palladium enthält 95 % reines Palladium. Der Materialwert ist Gewicht × 0,95 × Palladiumpreis pro Gramm. Bei 27 € je Gramm Feinpalladium (Beispiel) sind das 25,65 € je Gramm.']
    ]
  },
  {
    slug: 'silberpreis-pro-unze',
    nav: 'Silberpreis pro Unze',
    inNav: false,
    tile: 'Feinunze Silber in Euro',
    keywords: 'silberpreis unze 8.100 (Cluster 25.100, KD 27–54) · 1 unze silber preis 6.600 · 1 unze silber 6.600 · silber unze preis',
    title: 'Silberpreis pro Unze heute: Feinunze Silber in Euro',
    description: 'Was kostet eine Feinunze Silber heute? Aktueller Silberpreis pro Unze in Euro, dazu Werte für 1/10 bis 10 Unzen und 1 kg, stündlich aktualisiert.',
    h1: 'Silberpreis pro Unze: Was kostet eine Feinunze Silber heute?',
    intro: 'An der Börse wird Silber in Feinunzen gehandelt. Hier sehen Sie den aktuellen Silberpreis pro Unze in Euro und den Wert für andere Mengen.',
    calc: { type: 'silver', preset: '999', weight: '31,1035' },
    sections: [
      {
        h: 'Silberpreis pro Unze in Euro',
        html: `<div class="table-wrap"><table><thead><tr><th>Menge Feinsilber</th><th class="num">Wert heute</th></tr></thead><tbody>
<tr><td>1/10 Unze (3,11 g)</td><td class="num"><span data-price="silverq3110">–</span></td></tr>
<tr><td>1/2 Unze (15,55 g)</td><td class="num"><span data-price="silverq15552">–</span></td></tr>
<tr><td>1 Unze (31,10 g)</td><td class="num"><span data-price="silverozv">–</span></td></tr>
<tr><td>5 Unzen (155,5 g)</td><td class="num"><span data-price="silverq155517">–</span></td></tr>
<tr><td>10 Unzen (311,0 g)</td><td class="num"><span data-price="silverq311035">–</span></td></tr>
<tr><td>1 kg (32,15 Unzen)</td><td class="num"><span data-price="silverw1000">–</span></td></tr>
</tbody></table></div>
<p>Das ist der reine Börsenwert von Feinsilber (999). Beim Kauf von Münzen und Barren kommen ein Händleraufschlag und in der Regel Mehrwertsteuer hinzu; beim Verkauf erhalten Sie etwas weniger. Den Preis je Gramm für 800er, 925er und andere Stempel zeigt <a href="/silberpreis-pro-gramm/">Silberpreis pro Gramm</a>.</p>`
      },
      {
        h: 'Eine Unze Silber in Münzen und Barren',
        html: `<p>Viele Silber-Anlagemünzen enthalten genau eine Feinunze Feinsilber, etwa <a href="/maple-leaf-silber-wert/">Maple Leaf</a>, <a href="/philharmoniker-silber-wert/">Wiener Philharmoniker</a> und <a href="/kruegerrand-silber-wert/">Krügerrand in Silber</a>. Was Ankäufer für Münzen und Barren zahlen, zeigen <a href="/silberbarren-wert/">Silberbarren-Wert</a> und <a href="/silbermuenzen-wert/">Silbermünzen-Wert</a>. Wie viel Gramm eine Unze hat, steht unter <a href="/unze-in-gramm/">Unze in Gramm</a>.</p>`
      },
      {
        h: 'Silberpreis und Goldpreis im Vergleich',
        html: `<p>Silber ist deutlich günstiger als Gold, schwankt aber oft stärker, weil es zu einem großen Teil in der Industrie verbraucht wird. Wie viele Unzen Silber eine Unze Gold wert ist, zeigt die <a href="/gold-silber-ratio/">Gold-Silber-Ratio</a>. Den Goldpreis finden Sie unter <a href="/goldpreis-pro-unze/">Goldpreis pro Unze</a>.</p>`
      }
    ],
    faq: [
      ['Was kostet eine Unze Silber heute?', 'Bei einem Silberpreis von 1,28 € je Gramm (Beispiel) kostet eine Feinunze rund 39,81 €. Den aktuellen Preis zeigt die Tabelle. Er wird aus dem internationalen Börsenkurs berechnet und stündlich aktualisiert.'],
      ['Wie viel ist eine Unze Silber wert?', 'Eine Feinunze Silber ist so viel wert wie der aktuelle Silberpreis pro Unze. Beim Verkauf einer Münze oder eines Barrens zahlen Händler meist etwas weniger als diesen Börsenwert.'],
      ['Warum kostet eine Silbermünze mehr als der Silberpreis?', 'Beim Kauf kommen Prägekosten, Händlermarge und in der Regel Mehrwertsteuer zum Börsenwert des Silbers hinzu.'],
      ['Was kostet ein Kilo Silber in Euro?', 'Ein Kilogramm Feinsilber entspricht rund 32,15 Feinunzen. Bei 1,28 € je Gramm (Beispiel) sind das 1.280 €.']
    ]
  },
  {
    slug: '900-gold-wert',
    nav: '900er Gold',
    inNav: false,
    tile: '21,6 Karat · 90 % Gold',
    keywords: '900 gold preis 880 (KD 0) · gold 900 preis 590 · 900 gold 210 · 900er gold wert · 21,6 karat gold',
    title: '900 Gold Preis pro Gramm heute: Münzgold berechnen',
    description: 'Aktueller Preis für 900er Gold pro Gramm in Euro. Rechner für Münzgold mit 21,6 Karat: 20 Mark, Vreneli, 20 Francs und Altgold mit 900-Stempel.',
    h1: '900 Gold: Was ist Münzgold mit 21,6 Karat wert?',
    intro: '900er Gold enthält 90 % Feingold und steckt vor allem in historischen Goldmünzen wie 20 Mark oder Vreneli. 1 Gramm ist heute {goldq900} wert.',
    calc: { type: 'gold', preset: '900', weight: 10 },
    example: { fineness: '900', metal: 'gold' },
    sections: [
      {
        h: 'Goldpreis 900 pro Gramm',
        html: `<p>Ein Gramm 900er Gold ist heute <strong data-price="goldq900">–</strong> wert. Für gängige Münzen und Altgold mit diesem Feingehalt zahlen Ankäufer ${band('goldHigh')} des Materialwerts, also <span data-price="goldq765">–</span> bis <span data-price="goldq864">–</span> je Gramm. Die übrigen 10 % der Legierung sind fast immer Kupfer.</p>`
      },
      {
        h: 'Welche Goldmünzen bestehen aus 900er Gold?',
        html: `<p>Die Legierung war im 19. und frühen 20. Jahrhundert Standard für Umlaufmünzen aus Gold, weil sie härter ist als Feingold und sich weniger abnutzt.</p>
<div class="table-wrap"><table><thead><tr><th>Münze</th><th class="num">Gewicht</th><th class="num">Feingold</th></tr></thead><tbody>
<tr><td><a href="/20-mark-gold-wert/">20 Mark</a> Kaiserreich (1871–1915)</td><td class="num">7,965 g</td><td class="num">7,168 g</td></tr>
<tr><td>10 Mark Kaiserreich</td><td class="num">3,982 g</td><td class="num">3,584 g</td></tr>
<tr><td><a href="/vreneli-wert/">20 Franken Vreneli</a> (1897–1949)</td><td class="num">6,452 g</td><td class="num">5,806 g</td></tr>
<tr><td>20 Francs Frankreich (Napoléon, Marianne)</td><td class="num">6,452 g</td><td class="num">5,806 g</td></tr>
<tr><td>20 Dollar Double Eagle (USA)</td><td class="num">33,436 g</td><td class="num">30,093 g</td></tr>
</tbody></table></div>
<p>Krügerrand und Sovereign bestehen dagegen aus 916er Gold (<a href="/22-karat-gold-preis/">22 Karat</a>), der österreichische <a href="/dukat-gold-wert/">Dukat</a> aus 986er Gold.</p>`
      },
      {
        h: 'Wann eine Münze mehr bringt als ihr Goldwert',
        html: `<p>Gängige Jahrgänge von 20 Mark, Vreneli und 20 Francs werden knapp über dem Goldwert gehandelt. Seltene Münzzeichen, kleine Auflagen und Stücke in Stempelglanz erzielen bei Münzhändlern deutlich mehr. Welche Jahrgänge das sind, steht auf den Seiten zu <a href="/20-mark-gold-wert/">20 Mark</a> und <a href="/vreneli-wert/">Vreneli</a>. Eine Übersicht aller Münzen bietet der <a href="/goldmuenzen-wert/">Goldmünzen-Rechner</a>.</p>`
      },
      {
        h: '900-Stempel auf Schmuck: Gold, Platin oder Silber?',
        html: `<p>Goldschmuck mit 900 ist selten. Häufiger steht die Zahl auf Platinschmuck (Pt 900, verbreitet in Japan) oder auf altem Münzsilber. Achten Sie darauf, ob neben der Zahl „Au“, „Pt“ oder „Ag“ steht. Platin rechnen Sie mit dem <a href="/platinpreis-pro-gramm/">Platinpreis</a>, Silber mit dem <a href="/silberrechner/">Silberrechner</a>.</p>`
      }
    ],
    faq: [
      ['Was ist 1 Gramm 900er Gold wert?', 'Bei 110 € je Gramm Feingold sind es 99 €. Ankäufer zahlen für Altgold dieses Feingehalts rund 84 bis 95 € je Gramm.'],
      ['Wie viel Karat hat 900er Gold?', '21,6 Karat, gerechnet als 900 ÷ 1.000 × 24.'],
      ['Wie viel Feingold steckt in einer 900er Goldmünze?', 'Gewicht mal 0,9. Ein 20-Mark-Stück mit 7,965 g enthält 7,168 g Feingold, ein Vreneli mit 6,452 g 5,806 g.']
    ]
  },
  {
    slug: 'karat-umrechnen',
    nav: 'Karat umrechnen',
    inNav: false,
    tile: 'Karat ↔ Feingehalt',
    keywords: 'karat in gramm 1.000 · 1 karat in gramm 590 · umrechnung karat in gramm 110 · karat gold feingehalt · karat in promille',
    title: 'Karat umrechnen: Gold-Karat in Feingehalt und Gramm',
    description: 'Gold-Karat in Feingehalt umrechnen (14 K = 585) und umgekehrt, mit Tabelle von 8 bis 24 Karat und Preis pro Gramm. Plus: Diamant-Karat in Gramm.',
    h1: 'Karat umrechnen: Karat und Feingehalt bei Gold',
    intro: '14 Karat entsprechen 583,3/1.000 und werden als 585 gestempelt, 18 Karat sind 750. Der Rechner rechnet Karat in Feingehalt um, auch umgekehrt, und nennt den Materialwert je Gramm.',
    calc: { type: 'karat', mode: 'karat', amount: 14 },
    sections: [
      {
        h: 'Karat und Feingehalt im Vergleich',
        html: `<p>Bei Gold zeigt Karat, wie viele von 24 Teilen reines Gold sind. Die Formel lautet <strong>Karat ÷ 24 × 1.000 = Feingehalt</strong>. 18 Karat sind also 18 ÷ 24 × 1.000 = 750. Umgekehrt gilt: Feingehalt ÷ 1.000 × 24 = Karat.</p>
<div class="table-wrap"><table><thead><tr><th>Karat</th><th class="num">Feingehalt exakt</th><th class="num">üblicher Stempel</th><th class="num">Wert je Gramm</th></tr></thead><tbody>
<tr><td>8 K</td><td class="num">333,3</td><td class="num"><a href="/333-gold-wert/">333</a></td><td class="num"><span data-price="g333">–</span></td></tr>
<tr><td>9 K</td><td class="num">375,0</td><td class="num">375</td><td class="num"><span data-price="g375">–</span></td></tr>
<tr><td>10 K</td><td class="num">416,7</td><td class="num">417</td><td class="num"><span data-price="g417">–</span></td></tr>
<tr><td>14 K</td><td class="num">583,3</td><td class="num"><a href="/585-gold-wert/">585</a></td><td class="num"><span data-price="g585">–</span></td></tr>
<tr><td>18 K</td><td class="num">750,0</td><td class="num"><a href="/750-gold-wert/">750</a></td><td class="num"><span data-price="g750">–</span></td></tr>
<tr><td>21 K</td><td class="num">875,0</td><td class="num"><a href="/21-karat-gold-preis/">875</a></td><td class="num"><span data-price="g875">–</span></td></tr>
<tr><td>22 K</td><td class="num">916,7</td><td class="num"><a href="/22-karat-gold-preis/">916</a></td><td class="num"><span data-price="g916">–</span></td></tr>
<tr><td>24 K</td><td class="num">1.000</td><td class="num">999</td><td class="num"><span data-price="g999">–</span></td></tr>
</tbody></table></div>
<p>Der Stempel nennt meist eine gerundete Zahl: 14 Karat sind rechnerisch 583,3, gestempelt wird 585. Der Wert je Gramm ist der Materialwert nach aktuellem Goldkurs, kein Ankaufspreis.</p>`
      },
      {
        h: 'Karat in Gramm: Gold oder Diamant?',
        html: `<p>Das Wort Karat hat zwei Bedeutungen. Beim <strong>Gold</strong> bezeichnet es den Feingehalt und hat kein Gewicht. 14 Karat sagt also nichts darüber, wie schwer ein Ring ist. Beim <strong>Diamanten</strong> und anderen Edelsteinen ist das Karat dagegen eine Gewichtseinheit: 1 Karat entspricht 0,2 Gramm, 5 Karat sind 1 Gramm.</p>
<p>Wer wissen will, wie viel Gold in einem Schmuckstück steckt, wiegt es in Gramm und rechnet mit dem Feingehalt, zum Beispiel im <a href="/goldankauf-rechner/">Goldankauf-Rechner</a>. Wie schwer ein Stück aus reinem Gold bei bekanntem Volumen ist, zeigt die Seite <a href="/gold-dichte/">Gold Dichte</a>.</p>`
      },
      {
        h: 'Welches Karat ist üblich?',
        html: `<p>In Deutschland sind Schmuck und Altgold meist <a href="/333-gold-wert/">333er</a> (8 Karat), <a href="/585-gold-wert/">585er</a> (14 Karat) oder <a href="/750-gold-wert/">750er Gold</a> (18 Karat). Höhere Karatzahlen wie 21 und 22 Karat sind vor allem bei Schmuck aus dem Nahen Osten, Indien und der Türkei verbreitet. 24 Karat ist reines Gold, das für Barren und Anlagemünzen verwendet wird, für Schmuck aber sehr weich ist.</p>`
      }
    ],
    faq: [
      ['Wie rechne ich Karat in Feingehalt um?', 'Teilen Sie die Karatzahl durch 24 und multiplizieren Sie mit 1.000. 14 Karat ergeben 14 ÷ 24 × 1.000 = 583,3, gestempelt wird 585.'],
      ['Wie viel Gold ist in 14 Karat?', '14 Karat Gold enthält rund 58,3 % reines Gold. Gestempelt als 585 sind es 58,5 %.'],
      ['Wie viel Gramm ist ein Karat?', 'Bei Diamanten und Edelsteinen ist 1 Karat 0,2 Gramm. Bei Gold ist Karat dagegen keine Gewichtseinheit, sondern gibt den Goldanteil in 24 Teilen an.']
    ]
  },
  {
    slug: 'gold-stempel-bedeutung',
    nav: 'Gold-Stempel',
    inNav: false,
    tile: 'Stempel entschlüsseln',
    keywords: 'gold stempel 480 · gold stempelungen 260 · gold ohne stempel erkennen 170 · stempel 750 gold 140 · gold echt erkennen · punze gold',
    title: 'Gold-Stempel Bedeutung: Punzen entschlüsseln (585, 750, 14K)',
    description: 'Was bedeutet der Stempel im Schmuck? 333, 585, 750, 14K, 925 oder GP eingeben: Feingehalt, Metall und Wert je Gramm sehen. Mit Punzen-Tabelle.',
    h1: 'Gold-Stempel entschlüsseln: was die Punze bedeutet',
    intro: 'Der Stempel nennt den Feingehalt in Tausendsteln: 585 bedeutet 58,5 % Gold, 925 bedeutet 92,5 % Silber. Der Rechner ordnet den Stempel von Ring, Kette oder Anhänger einem Metall und Karat zu und nennt den Materialwert.',
    calc: { type: 'stamp', stamp: '585', weight: 5 },
    sections: [
      {
        h: 'Gold-Stempel: Tabelle aller üblichen Punzen',
        html: `<p>Die Zahl im Stempel nennt den Goldanteil in Tausendsteln. 585 heißt: 585 von 1.000 Teilen sind reines Gold, also 58,5 %. Steht dort eine Karatzahl wie 14K, ist der Anteil in 24 Teilen angegeben.</p>
<div class="table-wrap"><table><thead><tr><th>Stempel</th><th class="num">Karat</th><th>Wo üblich</th><th class="num">Wert je Gramm</th></tr></thead><tbody>
<tr><td><a href="/333-gold-wert/">333</a></td><td class="num">8 K</td><td>Deutschland, günstiger Schmuck</td><td class="num"><span data-price="g333">–</span></td></tr>
<tr><td>375</td><td class="num">9 K</td><td>Großbritannien, Irland</td><td class="num"><span data-price="g375">–</span></td></tr>
<tr><td>417</td><td class="num">10 K</td><td>USA</td><td class="num"><span data-price="g417">–</span></td></tr>
<tr><td><a href="/585-gold-wert/">585</a> (auch 583)</td><td class="num">14 K</td><td>Deutschland, Eheringe, Ketten</td><td class="num"><span data-price="g585">–</span></td></tr>
<tr><td><a href="/750-gold-wert/">750</a></td><td class="num">18 K</td><td>hochwertiger Schmuck, Uhren</td><td class="num"><span data-price="g750">–</span></td></tr>
<tr><td><a href="/21-karat-gold-preis/">875</a></td><td class="num">21 K</td><td>Naher Osten</td><td class="num"><span data-price="g875">–</span></td></tr>
<tr><td><a href="/900-gold-wert/">900</a></td><td class="num">21,6 K</td><td>ältere Goldmünzen</td><td class="num"><span data-price="g900">–</span></td></tr>
<tr><td><a href="/22-karat-gold-preis/">916</a> (auch 917)</td><td class="num">22 K</td><td>Türkei, Indien, Krügerrand</td><td class="num"><span data-price="g916">–</span></td></tr>
<tr><td>986</td><td class="num">23,7 K</td><td>Dukaten aus Österreich</td><td class="num"><span data-price="g986">–</span></td></tr>
<tr><td>999 / 999,9</td><td class="num">24 K</td><td>Barren, Anlagemünzen</td><td class="num"><span data-price="g999">–</span></td></tr>
</tbody></table></div>
<p>Der Wert je Gramm ist der Materialwert nach aktuellem Goldkurs, kein Ankaufspreis. Wie Karat und Feingehalt zusammenhängen, zeigt die Seite <a href="/karat-umrechnen/">Karat umrechnen</a>.</p>`
      },
      {
        h: 'Stempel für Silber, Platin und Palladium',
        html: `<p>Nicht jede dreistellige Zahl steht für Gold. <strong>925</strong> ist Sterlingsilber, <strong>800</strong> und <strong>835</strong> sind typisch für altes Silberbesteck. Platin trägt meist <strong>PT950</strong> oder <strong>PLAT</strong>, Palladium <strong>PD500</strong> oder <strong>PD950</strong>.</p>
<p>Einige Zahlen kommen bei mehreren Metallen vor: <strong>900</strong> gibt es bei Goldmünzen, Silbermünzen und Platinschmuck, <strong>999</strong> bei Feingold und Feinsilber, <strong>950</strong> bei Platin und bei Silber. Hier helfen Farbe, Gewicht und Zusatzzeichen wie Au (Gold), Ag (Silber) oder PT (Platin). Den Wert von Silber berechnet der <a href="/silberrechner/">Silberrechner</a>, Werte für Besteck stehen unter <a href="/silberbesteck-wert/">Silberbesteck</a>.</p>`
      },
      {
        h: 'GP, GF, Doublé: wenn nur eine Goldschicht drauf ist',
        html: `<p>Einige Kürzel zeigen, dass ein Stück <strong>nicht aus Gold besteht</strong>, sondern nur vergoldet ist. Das Gold ist dann eine dünne Schicht auf Messing, Kupfer oder Silber.</p>
<div class="table-wrap"><table><thead><tr><th>Kürzel</th><th>Bedeutung</th></tr></thead><tbody>
<tr><td>GP, GEP</td><td>gold plated, gold electroplated: galvanisch vergoldet</td></tr>
<tr><td>HGE, HGP</td><td>heavy gold electroplate: dickere galvanische Vergoldung</td></tr>
<tr><td>RGP</td><td>rolled gold plate: aufgewalzte Goldschicht</td></tr>
<tr><td>GF, 1/20 12K GF</td><td>gold filled: dickere Goldauflage, Anteil oft als Bruch angegeben</td></tr>
<tr><td>Doublé, Dublee</td><td>mechanisch aufgebrachte Goldauflage</td></tr>
</tbody></table></div>
<p>Steht eine Karatzahl daneben, etwa <strong>18K GP</strong>, bezieht sie sich nur auf die Auflage. Der Materialwert solcher Stücke ist sehr gering, die meisten Ankäufer nehmen sie nicht an.</p>`
      },
      {
        h: 'Ist ein Stempel ein Beweis für echtes Gold?',
        html: `<p>Nein. Ein Stempel ist eine Angabe des Herstellers, kein Prüfzeichen. Auch Fälschungen tragen Zahlen wie 585 oder 750. Hinweise geben einfache Tests: Gold ist nicht magnetisch, ein deutlich zu leichtes Stück kann auf einen unedlen Kern hindeuten (siehe <a href="/gold-dichte/">Gold Dichte</a>), und an abgenutzten Stellen schimmert bei vergoldetem Schmuck oft ein anderes Metall durch.</p>
<p>Zuverlässig ist die Prüfung beim Juwelier oder Goldankäufer, etwa per Strichprobe mit Prüfsäure oder per Röntgenfluoreszenz. Diese beschädigt das Stück nicht, misst aber nur die Oberfläche. Bei hohen Werten lohnt eine zweite Prüfung. Ankäufer prüfen meist kostenlos und vor Ihren Augen.</p>`
      },
      {
        h: 'Gold ohne Stempel: was tun?',
        html: `<p>Sehr alter Schmuck, Handarbeiten und Stücke aus dem Ausland haben oft keinen Stempel, oder er ist abgenutzt. Das heißt nicht, dass das Stück unecht ist. Suchen Sie mit einer Lupe an Verschluss, Innenseite des Rings, Ösen und Anhängern. Findet sich nichts, hilft nur eine Prüfung beim Fachmann.</p>
<p>Ist das Stück nach der Prüfung echtes Gold mit unbekanntem Feingehalt, ist <a href="/333-gold-wert/">333er Gold</a> eine vorsichtige Untergrenze für eine erste Schätzung. Mehrere Stücke mit unterschiedlichem Stempel rechnet der <a href="/altgold-verkaufen/">Altgold-Rechner</a> in einem Schritt zusammen.</p>`
      },
      {
        h: 'Stempel aus anderen Ländern und alte Zeichen',
        html: `<p>Ältere russische Stücke tragen oft <strong>56</strong> (Zolotnik-System), das entspricht etwa 583er Gold. In Großbritannien kommen amtliche Prüfzeichen dazu, die Ort und Jahr der Prüfung zeigen. Altes deutsches Silber aus der Zeit nach 1888 trägt oft <strong>Halbmond und Krone</strong> neben der Zahl, meist 800, 835 oder 925.</p>
<p>Neben der Feingehaltszahl steht oft ein Herstellerzeichen aus Buchstaben oder einem Symbol. Es verrät den Hersteller, nicht den Wert.</p>`
      }
    ],
    faq: [
      ['Was bedeutet der Stempel 585 auf Gold?', '585 bedeutet, dass 585 von 1.000 Teilen reines Gold sind, also 58,5 %. Das entspricht 14 Karat und ist in Deutschland der häufigste Stempel für Eheringe und Ketten.'],
      ['Was bedeutet 750 im Ring?', 'Der Ring besteht zu 75 % aus reinem Gold, das sind 18 Karat. Der Rest ist meist Silber und Kupfer, die das Gold härter machen.'],
      ['Ist Gold mit dem Stempel 925 echt?', 'Nicht als Gold: 925 ist der Stempel für Sterlingsilber (92,5 % Silber). Ist ein Stück mit 925 goldfarben, ist es meist vergoldetes Silber.'],
      ['Was bedeutet GP auf Schmuck?', 'GP steht für gold plated, also vergoldet. Das Stück besteht aus einem anderen Metall und trägt nur eine dünne Goldschicht. Der Goldwert ist sehr gering.'],
      ['Wie erkenne ich Gold ohne Stempel?', 'Zuverlässig durch eine Prüfung beim Juwelier oder Ankäufer, etwa per Strichprobe oder Röntgenfluoreszenz. Erste Hinweise geben Magnettest, Gewicht und abgenutzte Stellen.']
    ]
  },
  {
    slug: 'gold-geerbt-ohne-nachweis',
    nav: 'Gold geerbt',
    inNav: false,
    tile: 'Gold geerbt',
    keywords: 'gold geerbt ohne nachweis 1.600 · geerbtes gold verkaufen 260 · gold geerbt finanzamt 110 · schmuck geerbt wert · goldschmuck erbe',
    title: 'Gold geerbt ohne Nachweis: Wert, Finanzamt, Verkauf',
    description: 'Gold oder Schmuck geerbt, keine Rechnung? Wert ermitteln, Steuern verstehen, Herkunft belegen und sicher verkaufen. Mit Checkliste und Rechner.',
    h1: 'Gold geerbt ohne Nachweis: Wert ermitteln und sicher verkaufen',
    intro: 'Ein Nachlass mischt oft Stücke mit verschiedenem Stempel, etwa 333er, 585er und 750er Gold. Der Rechner addiert die Stücke nach Gewicht und Stempel und nennt Materialwert und Ankaufsspanne vor dem ersten Gespräch mit einem Ankäufer.',
    calc: { type: 'mix', rows: [['6', '585'], ['3', '333'], ['', '750']] },
    sections: [
      {
        h: 'Geerbtes Gold verkaufen: Checkliste in 6 Schritten',
        html: `<ol>
<li><strong>Sammeln und fotografieren:</strong> Alle Stücke auf einen Tisch, jedes einzeln mit Stempel fotografieren. Die Fotos sind später auch ein Beleg für die Herkunft.</li>
<li><strong>Stempel lesen:</strong> Mit einer Lupe an Verschluss und Innenseite suchen. Was die Zahlen bedeuten, zeigt der <a href="/gold-stempel-bedeutung/">Stempel-Entschlüssler</a>.</li>
<li><strong>Wiegen:</strong> Eine Küchenwaage mit 1-Gramm-Schritten reicht für eine Schätzung, eine Briefwaage ist genauer.</li>
<li><strong>Sortieren:</strong> Erbstücke mit Erinnerungswert, Markenschmuck und seltene Münzen getrennt halten. Ihr Wert kann über dem Goldwert liegen.</li>
<li><strong>Unterlagen zusammenlegen:</strong> Erbschein oder Testament mit Eröffnungsprotokoll, Nachlassverzeichnis, alte Rechnungen, Fotos, auf denen die verstorbene Person den Schmuck trägt.</li>
<li><strong>Angebote vergleichen:</strong> Mindestens zwei Ankäufer fragen und das Angebot mit dem Rechenwert vergleichen. Wie das geht, steht unter <a href="/gold-verkaufen/">Gold verkaufen</a>.</li>
</ol>`
      },
      {
        h: 'Gold geerbt ohne Nachweis: Ist das ein Problem?',
        html: `<p>Für den Verkauf brauchen Sie keine Kaufrechnung. Ankäufer müssen aber wissen, wer verkauft: Bei Barzahlung ab 2.000 € muss ein Edelmetallhändler nach dem Geldwäschegesetz Ihren Ausweis prüfen, viele verlangen ihn auch bei kleineren Beträgen.</p>
<p>Ein Nachweis hilft vor allem, wenn ein Ankäufer die Herkunft wissen will oder das Finanzamt nach der Steuerfreiheit eines Verkaufs fragt. Wer keine Rechnung hat, belegt die Herkunft mit dem <strong>Erbschein</strong> oder dem <strong>Testament</strong> samt Eröffnungsprotokoll, einem Nachlassverzeichnis und Fotos. Bewahren Sie die Verkaufsquittung des Ankäufers auf.</p>`
      },
      {
        h: 'Welche Steuern fallen bei geerbtem Gold an?',
        html: `<p><strong>Erbschaftsteuer:</strong> Gold und Schmuck gehören zum Nachlass und zählen mit ihrem Wert am Todestag. Steuer fällt nur an, wenn der gesamte Erwerb über dem persönlichen Freibetrag liegt. Die Freibeträge nach <a href="https://www.gesetze-im-internet.de/erbstg_1974/__16.html" rel="noopener" target="_blank">§ 16 ErbStG</a> betragen (Stand 2026) 500.000 € für Ehe- und eingetragene Lebenspartner, 400.000 € für Kinder, 200.000 € für Enkel (400.000 €, wenn deren Elternteil schon verstorben ist), 100.000 € für Eltern und Großeltern im Erbfall und 20.000 € für Geschwister, Nichten, Neffen und andere Erben. Erwerbe von derselben Person innerhalb von 10 Jahren werden zusammengerechnet (<a href="https://www.gesetze-im-internet.de/erbstg_1974/__14.html" rel="noopener" target="_blank">§ 14 ErbStG</a>). Bleibt der gesamte Nachlass einschließlich Haus und Konten unter dem Freibetrag, fällt keine Erbschaftsteuer an.</p>
<p><strong>Einkommensteuer beim Verkauf:</strong> Physisches Gold ist steuerfrei, wenn zwischen Anschaffung und Verkauf mehr als ein Jahr liegt. Bei einer Erbschaft zählt die Besitzzeit der verstorbenen Person mit. Hatte sie das Gold länger als ein Jahr, ist der Verkauf für Sie in der Regel steuerfrei. Liegt der Kauf kürzer zurück, bleibt ein Gewinn unter 1.000 € im Kalenderjahr steuerfrei (Freigrenze, alle privaten Veräußerungsgeschäfte zusammen); ab 1.000 € ist er voll steuerpflichtig. Maßgeblich sind die Anschaffungskosten der verstorbenen Person. Sind sie nicht bekannt, fragen Sie das Finanzamt oder einen Steuerberater.</p>
<p>Diese Angaben sind eine allgemeine Orientierung, keine Steuerberatung. Bei großen Nachlässen oder offenen Fragen hilft ein Steuerberater oder das zuständige Finanzamt.</p>`
      },
      {
        h: 'Was ist geerbter Schmuck wert?',
        html: `<p>Für den Verkauf zählt bei normalem Goldschmuck fast nur das Material: <strong>Gewicht × Feingehalt × Goldkurs</strong>. Ein 585er Ring mit 4 g enthält 2,34 g Feingold. Ankäufer zahlen davon einen Teil, weil sie prüfen, einschmelzen und daran verdienen. Steine, Perlen und Uhrwerke zahlen reine Goldankäufer meist nicht mit.</p>
<p>Anders ist es bei <strong>Markenschmuck</strong>, antiken Stücken und Sammlermünzen. Hier kann ein Juwelier, ein Auktionshaus oder ein Münzhändler mehr bieten als den Goldwert. Den Materialwert von Münzen zeigt der <a href="/goldmuenzen-wert/">Goldmünzen-Rechner</a>, von Zahngold der <a href="/zahngold-wert/">Zahngold-Rechner</a> und von Silberbesteck die Seite <a href="/silberbesteck-wert/">Silberbesteck-Wert</a>.</p>`
      },
      {
        h: 'Erbengemeinschaft: Gold gerecht aufteilen',
        html: `<p>Erben mehrere Personen gemeinsam, gehört der Schmuck allen zusammen, bis er aufgeteilt ist. Verkaufen darf ihn dann nur die Erbengemeinschaft gemeinsam. Eine Liste mit Foto, Stempel, Gewicht und Rechenwert je Stück macht die Aufteilung nachvollziehbar: Einzelne Erben können Stücke behalten und mit dem Rechenwert verrechnen, wenn alle Miterben der Aufteilung zustimmen. Den Wert mehrerer Stücke rechnet der Rechner oben in einem Schritt zusammen.</p>`
      }
    ],
    faq: [
      ['Muss ich geerbtes Gold beim Finanzamt melden?', 'Den Erwerb müssen Erben dem Finanzamt grundsätzlich innerhalb von drei Monaten anzeigen (§ 30 ErbStG), auch wenn keine Steuer anfällt. Wurde das Testament vom Nachlassgericht eröffnet, meldet meist das Gericht. Der spätere Verkauf von Gold, das die verstorbene Person länger als ein Jahr besaß, ist steuerfrei und gehört nicht in die Steuererklärung.'],
      ['Kann ich geerbtes Gold ohne Rechnung verkaufen?', 'Ja. Ankäufer verlangen keine Kaufrechnung, aber meist einen Ausweis, bei Barzahlung ab 2.000 € zwingend. Als Herkunftsnachweis dienen Erbschein, Testament mit Eröffnungsprotokoll, Nachlassverzeichnis oder Fotos.'],
      ['Ist geerbtes Gold steuerfrei?', 'Beim Verkauf meist ja: Die Besitzzeit der verstorbenen Person zählt mit. Lag sie über einem Jahr, ist der Gewinn steuerfrei. Erbschaftsteuer fällt nur oberhalb der persönlichen Freibeträge an.'],
      ['Wie finde ich heraus, was geerbter Schmuck wert ist?', 'Stempel lesen, Stücke wiegen und mit dem Rechner den Materialwert ermitteln. Bei Markenschmuck, Antiquitäten oder seltenen Münzen zusätzlich einen Juwelier oder Münzhändler fragen.']
    ]
  },
  {
    slug: 'goldpreis-widget',
    nav: 'Goldpreis-Widget',
    inNav: false,
    keywords: 'goldpreis widget · goldkurs widget für website · goldpreis einbinden',
    title: 'Goldpreis-Widget und Goldrechner kostenlos einbinden',
    description: 'Kostenloses Goldpreis- und Goldrechner-Widget für Website oder Blog: aktueller Kurs in Euro, ohne Cookies und ohne Tracking. Code kopieren, fertig.',
    h1: 'Goldpreis-Widget für Ihre Website',
    intro: 'Zeigen Sie den aktuellen Gold- und Silberpreis auf Ihrer Website: kostenlos, ohne Anmeldung, ohne Cookies und ohne Tracking.',
    sections: [
      {
        h: 'So sieht das Widget aus',
        html: `<p><iframe src="https://dergoldrechner.de/widget/" title="Goldpreis heute" width="300" height="190" style="border:0;max-width:100%" loading="lazy"></iframe></p>`
      },
      {
        h: 'Code zum Einbinden',
        html: `<p>Kopieren Sie diesen Code an die Stelle Ihrer Website, an der der Goldpreis erscheinen soll:</p>
<pre class="code"><code>&lt;iframe src="https://dergoldrechner.de/widget/" title="Goldpreis heute" width="300" height="190" style="border:0;max-width:100%" loading="lazy"&gt;&lt;/iframe&gt;
&lt;p style="font-size:12px"&gt;Goldpreis von &lt;a href="https://dergoldrechner.de/"&gt;dergoldrechner.de&lt;/a&gt;&lt;/p&gt;</code></pre>
<p>Das Widget lädt den Kurs direkt von unserem Server und aktualisiert sich bei jedem Seitenaufruf. Es setzt keine Cookies und verwendet kein Tracking. Wie bei jedem eingebetteten Inhalt wird beim Laden die IP-Adresse des Besuchers an unseren Server übermittelt; sie wird nur für den technischen Betrieb in den Server-Logs verarbeitet. Breite und Höhe können Sie anpassen; der Hinweis mit dem Link unter dem Widget sollte erhalten bleiben.</p>`
      },
      {
        h: 'Neu: Goldrechner-Widget zum Einbinden',
        html: `<p>Das Rechner-Widget rechnet Gewicht und Stempel direkt auf Ihrer Seite in den Materialwert und einen Ankaufs-Richtwert um, mit dem aktuellen Kurs. Es passt zu Ratgebern über Goldverkauf, Erbe, Schmuck und Haushaltsauflösung, in denen Leser den Wert ihres eigenen Schmucks wissen wollen.</p>
<p><iframe src="https://dergoldrechner.de/widget/rechner/" title="Goldrechner" width="320" height="280" style="border:0;max-width:100%" loading="lazy"></iframe></p>
<pre class="code"><code>&lt;iframe src="https://dergoldrechner.de/widget/rechner/" title="Goldrechner" width="320" height="280" style="border:0;max-width:100%" loading="lazy"&gt;&lt;/iframe&gt;
&lt;p style="font-size:12px"&gt;Goldrechner von &lt;a href="https://dergoldrechner.de/"&gt;dergoldrechner.de&lt;/a&gt;&lt;/p&gt;</code></pre>
<p>Auch dieses Widget ist kostenlos, setzt keine Cookies und verwendet kein Tracking. Die Eingaben bleiben im Browser des Besuchers.</p>`
      }
    ],
    faq: [
      ['Kostet das Goldpreis-Widget etwas?', 'Nein. Das Widget ist kostenlos und ohne Anmeldung nutzbar.'],
      ['Woher stammt der Goldpreis im Widget?', 'Es ist derselbe Kurs wie auf dergoldrechner.de: der internationale Spotpreis in Euro, stündlich aktualisiert und mit einer zweiten Quelle abgeglichen.'],
      ['Setzt das Widget Cookies?', 'Nein. Es lädt nur den aktuellen Kurs und setzt weder Cookies noch Tracking. Technisch bedingt wird beim Laden die IP-Adresse an unseren Server übermittelt.']
    ]
  },
  {
    slug: 'empfehlungen',
    nav: 'Empfehlungen',
    inNav: false,
    keywords: 'linktausch · empfehlungen gold ratgeber · weiterführende seiten gold schmuck erbe',
    title: 'Empfehlungen: Ratgeber rund um Gold, Schmuck und Erbe',
    description: 'Unsere Empfehlungen: unabhängige Ratgeber und Seiten rund um Altgold, geerbten Schmuck, Münzen und Edelmetalle. Ohne Werbung, ohne Ankäufer.',
    h1: 'Empfehlungen: Nützliche Seiten rund um Gold, Schmuck und Erbe',
    intro: 'Nicht jede Frage beantwortet ein Rechner. Hier stehen unabhängige Seiten, die wir Besucherinnen und Besuchern guten Gewissens weiterempfehlen.',
    sections: [
      {
        h: 'Ratgeber zu Schmuck und Erbe',
        html: `<ul>
<li><a href="https://zeigdeinekunst.de/alten-goldschmuck-geerbt-was-damit-tun/" rel="noopener" target="_blank">Alten Goldschmuck geerbt: Was damit tun?</a> (zeigdeinekunst.de): Ratgeber für alle, die Goldschmuck geerbt haben und nicht wissen, wie es weitergeht. Den Materialwert ermitteln Sie vorab mit unserem <a href="/gold-geerbt-ohne-nachweis/">Rechner für geerbtes Gold</a>.</li>
</ul>`
      },
      {
        h: 'Nach welchen Kriterien wir empfehlen',
        html: `<p>Wir verlinken nur Seiten, die thematisch zu unseren Rechnern passen und Besuchern wirklich weiterhelfen. Sie kaufen kein Gold an, zeigen keine versteckte Werbung für Ankäufer, und die Links stehen ohne Bezahlung. Wir nehmen keine bezahlten Links an und verkaufen selbst keine.</p>`
      },
      {
        h: 'Ihre Seite passt dazu?',
        html: `<p>Betreiben Sie einen unabhängigen Ratgeber zu Gold, Schmuck, Münzen, Zahngold, Nachlass oder Haushaltsauflösung und möchten sich gegenseitig verlinken? Schreiben Sie uns an <a href="mailto:kontakt@dergoldrechner.de">kontakt@dergoldrechner.de</a> mit dem passenden Artikel. Zum Tausch gehört immer ein thematisch passender Link in Ihrem Beitrag auf einen unserer Rechner, zum Beispiel <a href="/gold-stempel-bedeutung/">Gold-Stempel</a>, <a href="/altgold-verkaufen/">Altgold</a> oder <a href="/zahngold-wert/">Zahngold</a>.</p>`
      }
    ],
    faq: [
      ['Kann ich gegen Bezahlung hier verlinkt werden?', 'Nein. Wir nehmen keine bezahlten Links an, Empfehlungen entstehen nur durch einen inhaltlich passenden Linktausch.']
    ]
  },
  {
    slug: 'so-rechnen-wir',
    nav: 'So rechnen wir',
    inNav: false,
    keywords: 'methodik · kursquelle · goldpreis berechnung · ankaufspreis annahmen',
    title: 'So rechnen wir: Kursquellen, Formeln und Annahmen',
    description: 'Woher der Goldpreis auf dergoldrechner.de kommt, wie Materialwert und Ankaufs-Richtwert berechnet werden und welche Annahmen dahinterstehen.',
    h1: 'So rechnen wir: Kurse, Formeln und Annahmen',
    intro: 'Alle Rechner auf dieser Seite folgen denselben, offen gelegten Regeln. Hier steht, woher die Kurse kommen, wie gerechnet wird und wo die Grenzen der Ergebnisse liegen.',
    sections: [
      {
        h: 'Woher die Kurse kommen',
        html: `<p>Grundlage ist der internationale <strong>Spotpreis</strong> für Gold, Silber, Platin und Palladium in Euro. Unser Server ruft ihn stündlich vom Kursdienst <a href="https://gold-api.com/" rel="noopener" target="_blank">gold-api.com</a> ab und rechnet ihn von der Feinunze (31,1035 g) auf ein Gramm um.</p>
<p>Zur Kontrolle wird der Kurs regelmäßig mit einer <strong>zweiten, unabhängigen Kursquelle</strong> (<a href="https://metalcharts.org/" rel="noopener" target="_blank">MetalCharts</a>) verglichen, deren Dollarkurs mit dem offiziellen <a href="https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.de.html" rel="noopener" target="_blank">Referenzkurs der Europäischen Zentralbank</a> in Euro umgerechnet wird. Weichen beide Quellen auffällig voneinander ab, zeigt die Seite vorübergehend weiter den letzten geprüften Kurs. Große Kurssprünge werden erst angezeigt, wenn sie durch eine zweite Messung bestätigt sind. Unter jedem Ergebnis steht, von wann der Kurs ist.</p>`
      },
      {
        h: 'So wird der Materialwert berechnet',
        html: `<p><strong>Materialwert = Gewicht × Feingehalt × Kurs pro Gramm Feinmetall</strong></p>
<p>Der Feingehalt ist der Stempel geteilt durch 1.000: 585er Gold enthält 58,5 % Gold, 925er Silber 92,5 % Silber. Bei Münzen verwenden wir den offiziellen Feingoldgehalt der jeweiligen Ausgabe, bei Anlagebarren das Nenngewicht. Beim Zahngold rechnen wir mit einer Spanne für den Goldanteil der Legierung und ziehen den angegebenen Keramikanteil ab.</p>`
      },
      {
        h: 'Annahmen zum Ankaufs-Richtwert',
        html: `<p>Ankäufer zahlen nicht den vollen Materialwert, weil sie Prüfung, Scheidung und Marge abdecken müssen. Der Richtwert ist eine <strong>Spanne</strong>. Sie beruht auf veröffentlichten Ankaufspreisen von Händlern und ist eine Schätzung, kein belegter Marktpreis:</p>
<div class="table-wrap"><table><thead><tr><th>Art</th><th class="num">Anteil am Materialwert</th></tr></thead><tbody>
<tr><td>Goldschmuck und Altgold (333 bis 750)</td><td class="num">${band('goldMid')}</td></tr>
<tr><td>Gold ab 900 (z. B. Feingoldschmuck)</td><td class="num">${band('goldHigh')}</td></tr>
<tr><td>Anlagemünzen 1 Unze (Krügerrand, Maple Leaf …)</td><td class="num">${band('goldBullion')}</td></tr>
<tr><td>Teilstücke von Anlagemünzen</td><td class="num">${band('goldBullionSmall')}</td></tr>
<tr><td>Historische Goldmünzen (20 Mark, Vreneli …)</td><td class="num">${band('goldCoin')}</td></tr>
<tr><td>Goldbarren bis 10 g</td><td class="num">${band('goldBarSmall')}</td></tr>
<tr><td>Goldbarren 20 bis 50 g und 1 Unze</td><td class="num">${band('goldBar')}</td></tr>
<tr><td>Goldbarren ab 100 g</td><td class="num">${band('goldBarLarge')}</td></tr>
<tr><td>Zahngold</td><td class="num">${band('dental')}</td></tr>
<tr><td>Silberbesteck und Silberschmuck</td><td class="num">${band('silverScrap')}</td></tr>
<tr><td>Silbermünzen (Gedenkmünzen)</td><td class="num">${band('silverCoin')}</td></tr>
<tr><td>Silberbarren und Silber-Anlagemünzen</td><td class="num">${band('silverBar')}</td></tr>
<tr><td>Platin- und Palladiumschmuck</td><td class="num">${band('pgmScrap')}</td></tr>
</tbody></table></div>
<p>Die Annahmen überprüfen wir regelmäßig anhand veröffentlichter Ankaufspreise und passen sie an, wenn sich der Markt verändert.</p>`
      },
      {
        h: 'Was die Ergebnisse nicht sind',
        html: `<p>Alle Ergebnisse sind <strong>unverbindliche Richtwerte</strong>. dergoldrechner.de kauft selbst kein Gold an, gibt keine Angebote ab und leistet keine Anlage- oder Steuerberatung. Ein verbindlicher Preis entsteht erst, wenn ein Ankäufer das Material geprüft hat. Sammlerwerte seltener Münzen, Markenschmuck und Edelsteine bilden die Rechner nicht ab.</p>
<p>Die Rechner laufen vollständig in Ihrem Browser: Ihre Eingaben werden nicht an uns übertragen, es gibt keine Cookies und kein Tracking. Mehr dazu in der <a href="/datenschutz/">Datenschutzerklärung</a>.</p>`
      }
    ],
    faq: [
      ['Wie aktuell ist der Goldpreis auf dergoldrechner.de?', 'Der Kurs wird stündlich aktualisiert und regelmäßig mit einer zweiten, unabhängigen Quelle abgeglichen. Am Wochenende ruht der Handel, dann gilt der letzte Kurs vom Freitag.'],
      ['Warum zeigt der Rechner eine Spanne statt eines festen Ankaufspreises?', 'Weil jeder Ankäufer anders kalkuliert. Die Spanne beruht auf veröffentlichten Ankaufspreisen von Händlern; ein verbindliches Angebot gibt es nur nach Prüfung beim Ankäufer.']
    ]
  }
];
