# Slayers – Datenformat (slayers/js/data/*.js)

Alle Dateien sind reines ES5-JavaScript, UTF-8, ohne Module. Jede Datei beginnt mit
`window.SL = window.SL || {};` und hängt ihre Inhalte an die unten genannten Sammlungen an
(immer `SL.x = SL.x || {}` bzw. `[]` vorher). Strings in doppelten Anführungszeichen, `\"` im Text vermeiden →
deutsche Anführungszeichen „…“ verwenden. Apostroph ’ (typografisch) statt ', damit nichts bricht.

## Sprache
Komplett deutsch, vollständiger Buchtext (nichts weglassen, nichts erfinden). Nur Credits/Inhaltsverzeichnisse weg.
Glossar verbindlich: siehe `plan/SLAYERS_PLAN.md` Abschnitt 3. Zusätzlich:
- „Slayer“ bleibt („die Slayer“, „ein Slayer“). Würfel: W6, W8 … („1W6“, „2W8“).
- Eigennamen (Bezirke, Orte, Fraktionen, NSC, Straßen, Kneipen) bleiben **englisch** wie im Buch.
  Monsternamen **deutsch** (Liste unten). Zaubernamen deutsch.
- Skills: Agile=Gewandt, Brawn=Kraft, Deceive=Täuschen, Hunt=Jagen, Mend=Heilen, Negotiate=Verhandeln,
  Stealth=Heimlich, Streets=Straße, Study=Studieren, Tactics=Taktik. Im Fließtext als `<b class="fw">Straße</b>`.
- Engaged=Nahkampf (Reichweite), Near=Nah, Far=Fern. „in Nahkampf-Reichweite“.
- Monster (EN→DE): Alley Troll=Gassentroll, Bandit=Bandit, Bandit Leader=Banditenanführer, Blink Hound=Blinkhund,
  Bone Priest=Knochenpriester, Clockwork Assassin=Uhrwerkmörder, Corpse Giant=Leichenriese, Creeper=Kriecher,
  Doomsayer=Unheilsprophet, Dryad=Dryade, Flamehand=Flammenhand, Gargoyle=Gargoyle, Ghost=Geist, Ghoul=Ghul,
  Giant Spider=Riesenspinne, Goblin=Goblin, Harlequin=Harlekin, Inquisitor=Inquisitor, Plague Hound=Pesthund,
  Psionic=Psioniker, Puppet=Puppe, Puppeteer=Puppenspieler, Rune Beast=Runenbestie, Skeleton=Skelett,
  Strawman=Strohmann, Time Arcanist=Zeitarkanist, Vampire=Vampir, Wight=Wight, Wraith Mage=Gespenstermagier,
  Wyrm=Lindwurm. (Namen im Buch genau prüfen, die Liste ist aus dem Entwurf.)
- Bestehende Übersetzungen in den Entwürfen `plan/slayers/mockups/src/m*.html` übernehmen/angleichen.

## Seitenverweise
Im HTML: `{S:12}` = Grundbuch Seite 12, `{A:27}` = Almanach Seite 27 (Buchseiten, nicht PDF-Seiten;
Grundbuch Buchseite = PDF − 2, Almanach = PDF − 3; `quellen/slayers/txt/core-compact.txt` hat „=== PDF n / S. n“).
Wird zu einem kleinen Link „S. 12“. Verweise im Buchtext („see page 12“) → „siehe {S:12}“.

## Erlaubtes HTML in `html`-Feldern
`<p>`, `<h3>` (Zwischenüberschrift), `<h4>` (kleinere), `<b>`, `<i>`, `<br>`,
`<ul class="dr"><li>` (Dreieck-Aufzählung wie im Buch), `<ol>`,
`<span class="schild">ETIKETT</span>`, `<div class="kasten"><h4>Titel</h4>…</div>` (Randkasten/Sidebar im Buch),
`<div class="beispiel">…</div>` (Beispiele im Buch), `<table class="tb"><tr><th>…</th></tr><tr><td>…</td></tr></table>`,
`{M:monster-id}` (an dieser Stelle wird die Monsterkarte eingesetzt), `<ul class="hw"><li>…</li></ul>`
(abhakbare Liste: Hinweise/Gerüchte – Klick graut aus).

## Sammlungen

### SL.seiten – Textseiten mit Abschnitten (Seitenleiste)
```js
SL.seiten["regeln/grund"] = {
  titel: "Grundregeln", buch: "core", s: 3,
  abschnitte: [ { id: "was-ist", titel: "Was ist Slayers?", s: 3, html: "<p>…</p>" }, … ]
};
```
Schlüssel: `regeln/grund` (S. 3–9), `regeln/kampf` (10–15), `regeln/charakter` (16–17), `regeln/uebersicht` (94 ff.),
`stadt/stadt` (28–33 + Almanach „Zwischen den Bezirken“ A. 5 und Almanach-Einleitung 2–4 als eigene Abschnitte),
`stadt/erschaffen` (34–36), `jagden/entwerfen` (59–61), `leitung/rat` (56–58), `leitung/monster` (52–55).

### SL.klassen – je Klasse
```js
SL.klassen.klinge = { name: "Klinge", en: "Blade", s: 18,
  intro: "…", start: { lp: "10", tempo: "W8", ww: "1W6", schaden: "2" }, startExtra: "",  // falls weitere Startwerte
  aktionen: [ { art: "BEREIT-AKTION", name: "Haltung einnehmen", s: 18, html: "<p>…</p>" },
              { art: "ANGRIFFSAKTION", name: "Kombo", html: "…" }, { art: "SCHNELLAKTION", name: "Haltung", s: 19, html: "…" } ],
  zusatz: [ { titel: "Haltungen", karten: [ { name: "Fluss", text: "…" }, … ] } ],   // Karten nebeneinander
  extra: [ { titel: "Zauber", s: 24, html: "…" } ],   // weitere Abschnitte (Arkanist: Runen, Zauber, Fluchtabelle, Verderbnis …)
  basis: [ { name: "Scharfsinn", text: "…" } ], experte: [ { name: "…", text: "…" } ] };
```
Schlüssel: `klinge`, `revolverheld`, `arkanist`, `taktiker`. Arkanist-Zauber zusätzlich als
`SL.zauber = [ { name, en, text } ]` und Fluchtabelle `SL.fluch = [ { w: "1", text } ]`, falls tabellarisch.

### SL.bezirke – Bezirke (Grundbuch + Almanach)
```js
SL.bezirke.janus = { name: "Janus", buch: "alm", s: 27, autor: "Angela Lemus-Mogrovejo",
  motto: "", einleitung: "<p>…</p>",
  orte: [ { nr: 1, name: "Busker’s Lane", text: "<p>…</p>" }, … ],     // Schlüsselorte (nummeriert wie auf der Karte)
  reise: "<p>…</p>",                                                 // Reiseführer (nur Almanach)
  fraktionen: [ { name: "…", text: "<p>…</p>" } ],
  nsc: [ { name: "…", rolle: "", text: "<p>…</p>" } ],
  geruechte: [ "…", … ],
  extra: [ { titel: "…", html: "…" } ] };                           // alles Weitere (Tabellen, Kästen, Monster {M:id})
```
Grundbuch-Schlüssel: `slayers-row`, `wych-wood`, `librarium`, `underground`, `chromatic-bazaar`, `agora`, `wharf`.
Almanach: `ancients-arch`, `boca-de-lobo`, `the-canvas`, `gaspardly-hollow`, `the-graveway`, `janus`, `little-khoi`,
`the-orchard`, `third-inochian`, `vihara-jagat`. Bezirks-eigene Monster/Werte als `SL.monster` mit `quelle: "bezirk"`.

### SL.monster – Monsterkarten
```js
SL.monster.push({ id: "gassentroll", name: "Gassentroll", en: "Alley Troll", lp: 17, tempo: 4, buch: "core", s: 74,
  quelle: "bestiarium",            // oder "jagd-untot" | "jagd-kult" | "jagd-ruf" | "bezirk" | "leitung"
  text: "Beschreibung …",
  passiv: [ ["Wegzoll", "Würfelt ein Slayer …"] ],
  aktionen: { n: "3", zusatz: "+ BEWEGUNG", liste: [ ["Keule", "2W8. Nahkampf. 2 Schaden pro Treffer."] ] },
  reaktion: [ ["Verzweiflung", "…"] ],
  sonst: [ { titel: "…", text: "…" } ] });   // weitere Etiketten/Sonderregeln, Phasen, Zähler
```
`lp`/`tempo` als Zahl, wenn im Buch eine Zahl steht, sonst String (z. B. „5 je Slayer“).
Zahlen in Aktionen exakt wie im Buch.

### SL.jagden – Jagden
```js
SL.jagden.untot = { titel: "Herr der (Un)toten", en: "Lord of the (Un)dead", s: 62,
  abschnitte: [ { id: "praemisse", titel: "Prämisse", s: 62, html: "…" },
                { id: "akt1", titel: "Akt 1: …", s: 63, html: "… <ul class=\"hw\"><li>Hinweis</li></ul> … {M:wight}",
                  monster: ["wight", "ghul"] }, … ] };
```
Schlüssel: `untot` (62–65), `kult` (66–69), `ruf` (70–73). `monster` = Gegner dieses Akts (für „+ Kampftafel“).
