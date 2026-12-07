# Daggerheart – Integrationsplan

Stand: 7. Dez. 2026 · Phase 1 = Planung + Entwürfe (dieses Dokument, Mockups unter `plan/daggerheart/mockups/`) · Phase 2 = Bau in Etappen (Sonnet/Agents) nach Freigabe

## 1. Ziel und Gerüst

Ein neues System **Daggerheart** im Ordner `daggerheart/` nach `plan/SYSTEM_EINBAU.md` (Vorbilder Heart, TftL, Cosmere).

- Dropdown: Gruppe „Weitere Systeme“, Eintrag `["daggerheart","Daggerheart",…,{m:"assets/logos/daggerheart.webp"}]`. Logo = Emblem (Drache + Dolch, farbig) + Wortmarke; auf dunkler Kopfzeile Wortmarke weiß (aus dem Vektor-Logo von PDF-S. 2 gewonnen, liegt schon als `emblem.png`, `wordmark-hell.png`, `wordmark-dunkel.png` in `plan/daggerheart/mockups/src/img/`).
- Kein Untersetting nötig (nur ein Buch). Kampagnenrahmen sind Bereiche, keine Untersettings.
- Ladeschirm (nach `LADESCHIRM_PLAN.md`): Emblem mittig, darunter zwei W12-Umrisse – einer golden (Hoffnung), einer violett (Furcht) –, die sich langsam drehen und abwechselnd aufglühen. Kein Text.
- `sys.js`: Farben, Schriften (Abschnitt 3), Galerie-Schlüssel, Buch-Knopf mit genau einem PDF.

## 2. Quelle

| Kürzel | Buch | PDF-Seiten | Hinweise |
|---|---|---|---|
| dh-core | Daggerheart Core Rulebook (Full Art and Cards, EN, 2025-09) | 427 | **Buchseite = PDF-Seite − 1** |

Aufbau: Einführung (S. 4–10) · Kap. 1 Abenteuer vorbereiten (Welt, Charaktererschaffung, Domänen, 9 Klassen, 18 Abstammungen, 9 Gemeinschaften, Spielerhinweise) · Kap. 2 Ein Abenteuer spielen (Kernregeln, Aufstieg, Ausrüstung mit Waffen-/Rüstungstabellen, Beute, Spielbeispiel) · Kap. 3 Ein Abenteuer leiten (SL-Grundsätze, Züge, Furcht, Schwierigkeit, Countdowns, NSC, Session Zero & Sicherheit, Sitzung/One-Shot/Kampagne) · Kap. 4 Gegner und Umgebungen (**134 Gegner, 28 Umgebungen**, Rang 1–4) · Kap. 5 Kampagnenrahmen (6 Rahmen) · Anhang (Domänenkarten-Referenz, Bögen, Kampagnenkarten, Register) · **PDF-S. 368–427: alle Spielkarten mit Bild** (189 Domänenkarten, 54 Unterklassenkarten, 9 Gemeinschafts- und 18 Abstammungskarten, danach Rückseiten).

Text ist sauber extrahierbar (keine OCR nötig). Gegner-Werteblöcke sind regelmäßig aufgebaut → per Parser einlesen (Probelauf: alle 47 Rang-1-Gegner sauber erkannt).

PDF liegt unter `quellen/daggerheart/daggerheart-core.pdf` (nicht veröffentlicht). Buch-Knopf: PDF lokal hochladen, „S.“-Links springen an die Stelle.

## 3. Gestaltung (nah am Buch)

- **Schriften aus dem PDF** (bereits gebaut: `plan/daggerheart/build_fonts.py` → `mockups/src/fonts/`): *Eveleth Clean* (Regular für Kapitel-/Kastentitel, Thin für große Titel wie „BARDE“), *Questa Sans* (Fließtext, Medium/Bold/Italic), *Ellis Hand* (handschriftliche Bildbeschriftungen der Gegner). Kartentext: *Overpass* (frei, Fontsource). Fehlende Zeichen (ß, „) fallen auf Figtree zurück – beim Bau ß aus s+s bzw. aus Bold ergänzen wie bei Cosmere.
- Farben: Papierweiß `#fbf9f5`, Tinte `#231f20`, Gold `#c9a24a/#e7c873` (Pinselstrich-Linie wie der Seitenfuß im Buch), Nachtblau `#17152b` (Kopfzeile, dunkle Klassen-Paneele), Gegner-Beige `#f3eee4` mit Rot `#b3202a`, Kampagnenrahmen Türkis `#23495a`.
- Domänenfarben + Original-Wimpel und -Symbole (aus den Karten freigestellt, liegen schon vor): Arkana violett, Klinge rot, Knochen silber, Kodex blau, Anmut pink, Mitternacht schwarz, Weisheit grün, Glanz gelb, Mut orange.
- Kopfzeile dunkel, aktive Reiter in Gold; Unterleiste mit kleiner Goldlinie am unteren Rand.

## 4. Startseite (Entwurf `m1-start`)

- Volles Umschlagbild (Rück- und Vorderseite zusammen, Mondhirsch links, Heldengruppe mit Original-Schriftzug rechts), Kopfzeile durchsichtig darüber, Logo erst beim Überfahren.
- Darunter, ins Bild hineinragend, **vier Bereichskarten** mit den Kapitel-Eröffnungsbildern des Buchs: Charaktere · Regeln · Spielleitung · Gegner, je mit Unterpunkten.
- **Klassen**: lückenlose Reihe dunkler Paneele mit den freigestellten Klassenfiguren und ihren zwei Domänen-Wimpeln.
- **Domänen**: die neun Original-Wimpel mit Symbol.
- **Kampagnenrahmen**: lückenloser Hover-Bildstreifen (Otherscape-Stil) mit den sechs Eröffnungsbildern, Komplexität als Goldpunkte, aufgeklappt der Einzeiler aus dem Buch.
- Keine Seitenzahlen, keine Erklärtexte.

## 5. Kopfzeile und Unterleisten

| Reiter | Unterleiste | Quelle (Buch-S.) |
|---|---|---|
| **Charaktere** | Erschaffung · Klassen · Abstammungen · Gemeinschaften · Domänen · Ausrüstung · Beute · Aufstieg · Charakterbogen | 11–87, 109–134, Anhang |
| **Regeln** | Einführung (Willkommen, Welt, Spielprinzipien, Ein Tisch für alle) · Spielablauf · Würfe (Dualitätswürfel, Aktions-, Reaktions-, Schadenswürfe, Vorteil) · Kampf & Schaden (Ausweichen, TP & Schwellen, Stress, Rüstung) · Zustände & Countdowns · Reichweite & Bewegung · Ruhe, Gold & Tod · Spielbeispiel | 4–10, 87–108, 134–139 |
| **Spielleitung** | Grundsätze · Züge & Furcht · Schwierigkeit & Würfe · Countdowns · NSC · Optionale Regeln · Session Zero & Sicherheit · Sitzung leiten · One-Shot & Kampagne | 140–192 |
| **Gegner** | Gegner · Umgebungen · Kampfleitfaden · Gegnertypen · Improvisieren | 193–252 |

Kampagnenrahmen stehen auf der Startseite und im Logo-Dropdown nicht – sie öffnen sich von der Startseite aus und über die Suche; jeder hat eine eigene Leiste unter der Kopfzeile (wie Abenteuer).

Seitenleiste nur bei Lesekapiteln mit vielen Abschnitten (Regeln, Spielleitung), zusammengefasst nach `gruppen()`. Nachschlageseiten (Gegner, Ausrüstung, Beute) bekommen links die Baum-Navigation.

## 6. Besondere Ansichten

### Klassen (Entwurf `m2-klasse`)
- Oben die neun Klassen als runde Porträts, aktive mit Goldring.
- Links das **dunkle Klassen-Paneel wie im Buch**: großer dünner Titel, Einleitung, Domänen (Wimpel), Start-Ausweichwert, Start-TP, Klassengegenstände, Hoffnungsmerkmal, Klassenmerkmal(e); unten das Klassenbild freigestellt.
- Rechts die **zwei Unterklassen nebeneinander als Karten** (Bild von der jeweiligen Unterklassenkarte, Zauberattribut, Grundlage · Spezialisierung · Meisterschaft) – alles offen.
- Darunter Hintergrundfragen und Verbindungen.
- Sonderfälle: Druide mit allen **Tierformen** als Kartenraster nach Rang; Waldläufer mit **Tiergefährte**; Seraph/Wächter mit Klassenmerkmal-Werten.

### Abstammungen und Gemeinschaften
- Raster mit den Kartenbildern (aus PDF-S. 395–397), Klick → Detail mit Text, beiden Merkmalen, Skizzen-Seiten aus dem Buch (die Abstammungsseiten haben Konzeptzeichnungen) und der **Mischabstammung**-Regel.

### Domänen (Entwurf `m3-domaenen`)
- Alle 189 Domänenkarten **im Original-Look nachgebaut**: Kartenbild aus dem Buch, Wimpel mit Stufe und Domänensymbol, Rückrufkosten oben rechts, Typ-Plakette (Zauber / Fähigkeit / Grimoire), Name, Text, Künstler.
- Filter: Domänen (mehrfach), Stufe 1–10, Typ, Klasse (setzt automatisch ihre zwei Domänen). Text nie abgeschnitten (Schrift nach Länge gestaffelt).
- Klick → Karte groß mit „S.“-Link. Pro Domäne eine Einstiegsseite mit Beschreibung (S. 24–27).

### Ausrüstung und Beute
- Waffen (primär/sekundär, Rang 1–4, physisch/magisch) und Rüstungen als sortier- und filterbare Tabellen (Rang, Merkmal, Reichweite, Schaden, Belastung, Eigenschaft).
- Beute: Gegenstände und Verbrauchsgüter (W12-Tabellen nach Seltenheit) als Raster wie die D66-Tabellen.

### Gegner (Entwurf `m4-gegner`)
- Links Baum: Rang 1–4 (mit Stufenbereich), oben Typ-Chips (Schläger, Horde, Anführer, Scherge, Fernkampf, Schleicher, Sozial, Solo, Standard, Unterstützung) und Suche.
- Jeder Gegner als **Werteblock wie im Buch** (beige Kasten, rote Eveleth-Titel), zugeklappt als Zeile mit Schwierigkeit, TP, Schwellen, Stress, Angriff; aufgeklappt mit allen Merkmalen und dem Buchbild samt Handschrift-Beschriftung.
- TP-Kästchen und Stress-Punkte anklickbar (wie die Limits bei Wake).
- Umgebungen gleich aufgebaut (Typ Erkundung/Sozial/Durchquerung/Ereignis, Schwierigkeit, mögliche Gegner, Merkmale, Leitfragen).
- Kampfleitfaden: Begegnungs-Budget aus S. 197 als kleiner Rechner (Zahl der SC → Punkte, Kosten je Gegnertyp).

### Kampagnenrahmen (Entwurf `m5-rahmen`)
- Kopfbild des Rahmens (schrumpft beim Scrollen), Titel, Einzeiler, Komplexität, Autor:innen klein.
- Eigene Leiste mit genau den Buchabschnitten: Überblick · Gemeinschaften · Abstammungen · Klassen · Grundsätze (Spieler/SL) · Besonderheiten · Auslöser · Mechanik · Session Zero · Karte.
- Pitch als hervorgehobener Kasten (ohne „Vorlesen“-Beschriftung), rechts Ton & Gefühl, Themen, Inspirationen, Karte.
- Kampagnen-Mechaniken als Karten (z. B. Welk-Marken, Motherboard-Modul S. 353 als eigenes Blatt).
- Die Buchkarten (S. 357–362) sind **Blanko-Karten mit Ortsliste** – Taste „m“ öffnet sie groß.

### i-Knopf
Kurz: Setting-freie Hochfantasy, gemeinsamer Weltenbau; Dualitätswürfel (Hoffnung/Furcht, 2W12), Rampenlicht statt Initiative, Furcht als SL-Währung, Domänenkarten.

## 7. Werkzeuge

- **Charakterbogen** (zum Schluss, nach den Bogen-Regeln in den Vorgaben): Original-Bogen (S. 343), Seitenbogen (S. 344), Multiklassen-Bogen (S. 345) und je Klasse die Vorgaben aus dem Erschaffungsblatt (S. 346); deutscher Nachbau im Original-Look, ausfüllbar, PDF A4 quer; Dropdowns für Klasse/Unterklasse/Abstammung/Gemeinschaft mit „i“; **Domänenkarten-Auswahl** (Ausrüstung von 5 Karten + Tresor) direkt aus der Kartendatenbank; Zufallsbogen und vorgefertigte Charaktere; Zusatzblätter Druiden-Tierform und Waldläufer-Gefährte.
- **Begegnungs-Leiste** (Vorschlag, siehe Frage 2): Furcht 0–12, gewählte Gegner mit TP/Stress, Countdowns; Stand wird gespeichert; kein Würfeln.
- Galerie (alle Buchbilder + Kartenbilder getrennt), Suche „f“, Karte „m“ (in Kampagnenrahmen), alle Tastenkürzel.

## 8. Bilder

- Bestand: ~440 Illustrationen im Regelteil + 270 Kartenbilder. Viele Bilder sind mehrlagig (Hintergrund + freigestellte Figur mit Maske).
- Methoden (Skripte unter `plan/daggerheart/scripts/`):
  - `raw.py` – Bild direkt aus dem PDF samt Transparenzmaske (Figuren, Kartenbilder, Gegner).
  - `clean.py` – Seite ohne Text rendern und Bildbereich ausschneiden (zusammengesetzte Motive, Kapitel-Doppelseiten).
- Kartenbilder werden über ihre Position auf der Kartenseite der richtigen Karte zugeordnet (Reihe = Domäne, Spalte = Karte); Gegnerbilder über die Handschrift-Beschriftung im PDF.
- Benennung `<bereich>-<motiv>.webp` (z. B. `klasse-barde`, `karte-runenschutz`, `gegner-saeuregraeber`, `rahmen-welkwald`), Doppelseiten als ein Bild, ganzseitige Bilder (Karten, Eröffnungen) immer dabei.
- Galerie: `galerie-buch.js` und `galerie-karten.js`.

## 9. Daten

```
daggerheart/js/data/
  klassen/<klasse>.js        (9, inkl. Unterklassen, Fragen, Tierformen/Gefährte)
  abstammungen.js, gemeinschaften.js
  domaenen/<domaene>.js      (9 × 21 Karten)
  ausruestung-waffen.js, ausruestung-ruestung.js, beute.js
  regeln/<kapitel>.js, spielleitung/<kapitel>.js
  gegner/rang1.js … rang4.js, umgebungen.js
  rahmen/<rahmen>.js         (6)
```
Englischer Originalname je Eintrag als `en` mitspeichern (für die Suche und den Abgleich mit Karten).

## 10. Übersetzung

Fließtext und alle Spielbegriffe deutsch. Es gibt eine **offizielle deutsche Ausgabe (Pegasus, 2025)** – Vorschlag: deren Begriffe übernehmen, soweit sicher bekannt (Hoffnung, Furcht, Domänen, Abstammung, Gemeinschaft …); sonst vorläufige Liste in `plan/daggerheart/BEGRIFFE.md`, die du freigibst. In den Entwürfen vorläufig verwendet:

| Englisch | Entwurf | | Englisch | Entwurf |
|---|---|---|---|---|
| Hope / Fear | Hoffnung / Furcht | | Arcana, Blade, Bone | Arkana, Klinge, Knochen |
| Duality Dice | Dualitätswürfel | | Codex, Grace, Midnight | Kodex, Anmut, Mitternacht |
| Evasion | Ausweichwert | | Sage, Splendor, Valor | Weisheit, Glanz, Mut |
| Hit Points / Thresholds | Trefferpunkte (TP) / Schwellen | | Guardian, Ranger, Rogue | Wächter, Waldläufer, Schurke |
| Spellcast Roll | Zauberwurf | | Sorcerer / Wizard | Zauberer / Magier |
| Recall Cost | Rückrufkosten | | Foundation/Specialization/Mastery | Grundlage/Spezialisierung/Meisterschaft |
| Tier / Level | Rang / Stufe | | Campaign Frame | Kampagnenrahmen |
| Bruiser, Minion, Skulk | Schläger, Scherge, Schleicher | | Witherwild | Welkwald |

Eigennamen (Fanewick, Haven, Nikta …) bleiben.

## 11. Etappen (Bau)

1. Gerüst, Logo, Dropdown, Ladeschirm, Startseite (M1), Kopfzeile/Unterleisten, i-Knopf, Buch-Knopf.
2. Bilder: komplettes Inventar, Freistellen, Benennung, Galerie.
3. Charaktere: Erschaffung, Klassen (M2) inkl. Tierformen/Gefährte, Abstammungen, Gemeinschaften.
4. Domänen: Parser für alle 189 Karten + Bildzuordnung, Kartenansicht (M3).
5. Ausrüstung, Beute, Aufstieg.
6. Regeln + Spielleitung (Lesekapitel mit Seitenleiste).
7. Gegner + Umgebungen (Parser, M4), Kampfleitfaden-Rechner.
8. Kampagnenrahmen (6 × M5).
9. Begegnungs-Leiste (falls gewünscht).
10. Charakterbogen (zum Schluss).
11. Gesamtprüfung: jede Route per Screenshot, auch mit eingeklappter Seitenleiste; Text gegen das PDF.

## 12. Entscheidungen (7. Dez. 2026)

1. **Begriffe:** vorläufige eigene Liste (`plan/daggerheart/BEGRIFFE.md`), Moritz hat die Pegasus-Ausgabe nicht. Einheitlich durchziehen, Englisch nur als `en` für die Suche.
2. **Begegnungs-Leiste** wird gebaut (Etappe 9): Furcht 0–12, Gegner aus der Datenbank per „+“ hinzufügen (Scherge mit Anzahl), TP/Stress anklickbar, Countdowns (Zahl wählbar, Klick rückt vor), alles in `localStorage`; Platz: rechte Spalte auf Gegner-/Umgebungsseiten, sonst über ein Symbol in der Kopfzeile als Seitenpanel. Kein Würfeln.
3. **Kampagnenkarten:** Karte groß anzeigen; dazu die Ortsliste des Buchs als Chips neben der Karte – ein Chip lässt sich auf die Karte ziehen und wird dort als kleiner Pin mit Namen gespeichert (je Rahmen, `localStorage`, Pin per Ziehen verschiebbar, per Rechtsklick entfernbar). Nichts vorbelegt, das Buch legt keine Positionen fest.
4. **Domänenkarten:** wie im Entwurf – Original-Look, Karte wächst mit dem Text, Schrift nach Länge gestaffelt, Karten einer Reihe gleich hoch.

Damit ist der Plan freigabereif für den Bau (Etappen in Abschnitt 11, Umsetzung mit Sonnet/Agents).
