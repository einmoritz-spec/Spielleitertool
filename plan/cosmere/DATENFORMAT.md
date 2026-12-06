# Cosmere – Datenformat und Übersetzungsregeln (für Agents)

## Dateien
- Rohtext: `quellen/cosmere/text/<buch>/<nn>_<kapitel>.txt` – jede Seite beginnt mit `=== S. <Buchseite> (PDF <n>) ===`.
- Ziel: `cosmere/js/data/<set>/<buch>-<kapitel>[-<teil>].js` mit `<set>` = `sl` (Stormlight) oder `mb` (Mistborn).
  Eine Datei pro Kapitel; große Kapitel in Teile (`-a`, `-b` …, je höchstens ~6000 Wörter deutscher Text pro Datei).

## Aufbau einer Datei
```js
COS.kap("sl", {
  id: "heroische-pfade",            // Kapitel-ID (kebab-case, deutsch)
  buch: "sl-handbook",              // Buch-Kürzel
  en: "Heroic Paths",               // Originaltitel
  de: "Heroische Pfade",            // deutscher Titel
  p: 69,                            // Buchseite des Kapitelanfangs
  abschnitte: [
    { id: "agent", t: "Agent", p: 77, b: [ /* Blöcke */ ] },
    …
  ]
});
```
Weitere Teile desselben Kapitels: `COS.abs("sl", "heroische-pfade", [ {id, t, p, b}, … ]);` (hängt Abschnitte an).

Ein **Abschnitt** = eine Hauptüberschrift des Buchs (die großen Überschriften im Kapitel, z. B. „Agent“, „Spheres“, „Order of Combat“). `p` = Buchseite, auf der er beginnt (aus den `=== S. …`-Markern). Unterüberschriften werden Blöcke `{t:"h"}` bzw. `{t:"h4"}`.

## Blöcke
| Block | Bedeutung |
|---|---|
| `"Text …"` | Absatz. Inline: `**fett**`, `*kursiv*`, Symbole `{A1}` `{A2}` `{A3}` `{FREI}` `{REAKT}` `{PASSIV}` `{SPEZ}` `{OPP}` `{KOMP}` unverändert übernehmen |
| `{t:"h", x:"…"}` | Zwischenüberschrift |
| `{t:"h4", x:"…"}` | kleine Überschrift |
| `{t:"ul", x:["…","…"]}` / `{t:"ol", x:[…]}` | Aufzählung (◆-Listen im Buch) / nummerierte Liste |
| `{t:"dl", x:[["Begriff","Erklärung"],…]}` | Begriffsliste (fette Stichwörter mit Punkt, z. B. „**Propel.** …“) |
| `{t:"box", h:"Titel", b:[…]}` | Seitenkasten/Sidebar des Buchs (farbig abgesetzte Kästen, „GM Tip“, Beispiele) |
| `{t:"vl", x:"…"}` | Vorlesetext (Kasten zum Vorlesen) |
| `{t:"zitat", x:"…", wer:"…"}` | Zitat/Motto (kursive Zitate mit Quelle) |
| `{t:"tbl", h:"Titel", head:["…"], rows:[["…","…"]]}` | Tabelle |
| `{t:"talent", n:"Name", akt:"A1", vor:"Voraussetzung", fl:"Stimmungssatz", b:[…]}` | Talent/Kraft (Name · Prerequisite · Activation · kursiver Einleitungssatz · Regeltext). `akt` = Symbol ohne Klammern: A1 A2 A3 FREI REAKT PASSIV SPEZ |
| `{t:"baum", n:"Agent", x:[["SPEZ","Opportunist (Agent Key)"],["A2","Get ’Em Talking","Prerequisite: Insight 2+","Kurztext"],…]}` | die Talentbaum-Grafik einer Pfadseite (falls im Rohtext als Kurzfassung vorhanden) |
| `{t:"karte", n:"Name", k:"Unterzeile", b:[…]}` | sonstiger Kasten im Buch, der eine Sache beschreibt (Gegenstand, Fabrial, Ort, Kultur …) |
| `{t:"stat", …}` | Gegner-Werteblock, siehe unten |

### Werteblock (`stat`)
```js
{t:"stat", n:"Axehound", tier:1, rolle:"Minion", typ:"Small Animal",
 att:{str:2, spd:2, int:0, wil:0, awa:3, pre:0}, def:{phy:14, cog:10, spi:13},
 hp:"12 (9–15)", focus:"2", inv:"0", move:"40 ft.", senses:"40 ft. (smell)",
 skills:["Physical: Agility +4, Athletics +4, Stealth +3", "Spiritual: Perception +5, Survival +4"],
 lang:"none", deflect:"",
 features:[["Enhanced Senses","Text …"], …],
 actions:[["Strike: Bite","A1","Attack +4, reach 5 ft., one target. Graze: 2 (1d4) keen damage. Hit: …"], …],
 opp:[["…","…"]],      // „Opportunities and Complications“ o. Ä., falls vorhanden
 b:[ … ]}              // Beschreibung/Taktik als Blöcke
```
Zahlen, Würfel und Werte exakt übernehmen. Feldnamen englisch, Inhalt übersetzen (Fließtext deutsch), Spielbegriffe englisch (siehe unten).

## Übersetzungsregeln (verbindlich)
1. **Vollständig und wörtlich treu** – nichts weglassen, nichts zusammenfassen, nichts hinzufügen. Jeder Absatz, jede Liste, jeder Kasten, jede Tabelle des Rohtexts kommt vor. Reihenfolge wie im Buch (Spalten können im Rohtext verwürfelt sein – logisch richtig ordnen).
2. **Fließtext Deutsch**, gut lesbar, Du-Form an die Spielenden („you“ = „du“), Spielleitung = „die SL“ bzw. „die Spielleitung“ („GM“ → „SL“).
3. **Begriffe bleiben englisch**: alle Spielbegriffe und Namen von Regelelementen bleiben im Original, als deutsche Substantive großgeschrieben, z. B. Focus, Health, Investiture, Plot Die, Opportunity, Complication, Advantage, Disadvantage, Endeavor, Conversation, Graze, Hit, Deflect, DC, Strike, Dodge, Reactive Strike, Gain Advantage, Disengage, fast/slow turn → „Fast Turn“/„Slow Turn“, Attribute (Strength, Speed, Intellect, Willpower, Awareness, Presence), Defenses (Physical/Cognitive/Spiritual Defense), Skills (Agility, Athletics, Heavy Weaponry …), Conditions (Prone, Exhausted, Determined …), Pfade (Agent, Envoy, Hunter, Leader, Scholar, Warrior; Spezialisierungen), Talente, Radiant-Orden (Windrunner, Skybreaker …), Surges (Adhesion, Gravitation …), Spren (spren, honorspren …), Metalle und Kräfte bei Mistborn (Allomancy-Kräfte wie Steelpush, Coinshot, Feruchemy, metalmind, Twinborn …), Gegenstände/Waffen/Rüstungen, Ortsnamen, Personennamen, Kulturen, Gegner-Namen.
   Beispiel: „Spend 1 focus to make a Deduction test against the Spiritual defense …“ → „Gib 1 Focus aus, um eine Deduction-Probe gegen die Spiritual Defense … abzulegen.“ (test = Probe, roll = würfeln/Wurf, damage = Schaden, ally = Verbündeter, enemy = Feind, round = Runde, turn = Zug, scene = Szene, level = Stufe, tier = Tier, rank = Rang).
4. **Ausnahmen – sichere deutsche Roman-Begriffe** (immer so verwenden): Sturmlicht, Großsturm, Splitterklinge, Splitterträger, Strahlende Ritter (Knights Radiant), Herolde, Hellaugen, Dunkelaugen, Zerbrochene Ebenen, Brücke Vier, Allomantie (Allomancy), Hämalurgie (Hemalurgy), Nebelgeborene/r (Mistborn als Personen), Oberster Herrscher (Lord Ruler), Skaa, Koloss, Kandra, die Nebel (the mists), Asche (ash).
5. **Titel**: Kapitel- und Abenteuertitel bekommen `en` (Original) und `de` (deutsch). Überschriften von Abschnitten (`t`) und Blöcken deutsch – außer es ist ein Begriff nach Regel 3 (z. B. Talentname, Ordensname, Gegnername bleibt englisch).
6. **Seitenzahlen** im Text („see page 34“, „chapter 4“) → „(S. 34)“, „Kapitel 4“.
7. Bildunterschriften/Alt-Texte, Künstlernamen, Seitenfüße, „Production Batch“, Indexe und Glossare-Verweislisten werden **weggelassen** (Bilder baut die Hauptsitzung ein).
8. Solo-, Oracle- und Koop-Regeln weglassen (falls vorhanden).
9. Anführungszeichen deutsch („…“), Gedankenstrich –, keine englischen Anführungszeichen.
10. Gültiges JavaScript: Strings in doppelten Anführungszeichen, innere `"` als `\"` oder deutsche Anführungszeichen verwenden; keine Template-Strings. Nach dem Schreiben mit `node -e "global.COS={kap(){},abs(){}};require('./datei.js')"` prüfen.
