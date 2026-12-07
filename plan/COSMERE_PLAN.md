# Cosmere RPG – Integrationsplan (Stormlight + Mistborn)

Stand: 6. Dez. 2026 · Phase 1 = Planung (dieses Dokument) · Phase 2 = Design/Mockups mit Opus · Phase 3 = Bau in Etappen (Sonnet/Agents)

## 1. Ziel und Gerüst

Ein System **Cosmere** mit gemeinsamer Startseite und zwei Untersettings – genau wie City of Mist:

```
Dropdown (Gruppe „Weitere Systeme“)
  Cosmere            → cosmere/#start      (Übersicht, Logo Cosmere RPG)
    Stormlight       → cosmere/#sl         (Roshar)
    Mistborn         → cosmere/#mb         (Scadrial)
```

- **Ein Ordner `cosmere/`** (wie `tftl/` mit Flood und Electric State): ein Router, zwei Bereiche `sl/` und `mb/`, gemeinsame Bausteine (Stat-Block-Karte, Talentbaum, Zustände, Bogen-Gerüst) nur einmal.
- Daten aufgeteilt: `cosmere/js/data/sl/…` und `cosmere/js/data/mb/…`, eine Datei pro Kapitel / Pfad / Abenteuerkapitel / Gegnergruppe.
- Untersettings klappen im Dropdown erst nach 1,5 s Hover auf (Standard-Verhalten von `toolmenu.js`).
- Ladeschirm: eigene Animation je Untersetting (Stormlight: aufziehende Sturmwand/Sphärenglühen; Mistborn: Nebelschwaden mit Ascheregen) – ohne Text.

## 2. Quellen (9 PDFs, alle Englisch)

| Kürzel | Buch | Seiten | Rolle im Tool |
|---|---|---|---|
| sl-handbook | Stormlight Handbook | 392 | Regeln + Charaktere Stormlight |
| sl-world-guide | Stormlight World Guide | 280 | Welt, Gegner, Spielleitung Stormlight |
| sl-welcome | Welcome to Roshar | 28 | Einstieg/Primer → i-Knopf + Welt › Einstieg |
| sl-first-step | The First Step | 45 | Session-Zero-Abenteuer (Stufe 0→1) |
| sl-stonewalkers | Stonewalkers | 173 | Kampagne, 7 Kapitel |
| sl-scenarios | Stormlight Scenarios | 27 | 7 One-Shots (**komplett gerastert – Text per OCR**) |
| mb-handbook | Mistborn Handbook | 410 | Regeln + Charaktere Mistborn |
| mb-world-guide | Mistborn World Guide | 290 | Welt (Ära 1 / Ära 2), Gegner, Spielleitung |
| mb-legacy | Mistborn: Legacy | 270 | Kampagne, 9 Kapitel über beide Ären |

Befund Regelüberschneidung: Die Kernkapitel (Werte, Ziele, Abenteuer, Kampf, Gespräche, Unternehmungen, Spielleitung) sind in beiden Handbüchern gleich aufgebaut, aber nur zu ~55–68 % wortgleich – Beispiele, Namen und Details sind setting-eigen. **Entscheidung (Vorschlag): Regeln bleiben je Setting vollständig und buchtreu**; auf Cosmere-Ebene liegt nur echt Gemeinsames.

PDF-Upload: alle 9 PDFs im Buch-Knopf-Menü (je Untersetting nur dessen Bücher), „S.“-Links öffnen die richtige Seite. Seitenversatz PDF↔Buchseite je Buch einmal bestimmen.

## 3. Cosmere-Startseite (`#start`)

Kein Regal, sondern ein „Tor zwischen zwei Welten“:
- **Großes geteiltes Titelbild**: links Roshar (Sturm, Blau/Weiß/Gold, Hochsturm-Motiv), rechts Scadrial (Asche, Nebel, Messing/Rot), Trennung als schräger Riss bzw. Shardplate-Kante; oben mittig das echte Cosmere-RPG-Logo. Hover auf eine Hälfte schiebt sie breiter, Klick betritt das Untersetting.
- **Darunter je Welt eine ruhige Leiste** mit den Bereichen (Welt · Charaktere · Regeln · Spielleitung) und den Abenteuer-Covern.
- **Cosmere-weit** (klein, unten): „Über den Cosmere“ (Adonalsium, Splitter, Weltenwanderer – aus „About the Cosmere“ beider World Guides), die Ghostbloods (kommen in beiden Welten vor), „Inhalte aus anderen Settings nutzen“ (Mistborn Handbook Kap. 13).
- Keine Seitenzahlen, keine Erklärtexte.

## 4. Stormlight (`#sl`)

### Kopfzeile (Reiter) und Unterleisten
| Reiter | Unterleiste | Quelle |
|---|---|---|
| **Welt** | Einstieg · Roshar (Hochstürme, Flora, Fauna, Spren, Wogenbinden, Technik) · Nationen & Kulturen · Kosmologie & Religion · Geschichte · Schauplätze · Shadesmar · Karte | Welcome to Roshar; WG Kap. 1–4, 6, 7 |
| **Figuren** | Verbündete & Organisationen (Koalition, Jasnah, Kaladin & Brücke Vier, Shallan, Szeth, Renarin, Lift, Venli, Navani, Odiums Kräfte, Diagramm, Ghostbloods, Himmelsbrecher, Söhne der Ehre, Weltensänger) | WG Kap. 5 |
| **Charaktere** | Erschaffung · Herkunft · Werte · Heroische Pfade · Radiantenpfade · Wogen · Gegenstände & Fabriale · Ziele & Belohnungen · Tiergefährten · Charakterbogen | Handbook Kap. 1–8, Anhang |
| **Regeln** | Grundlagen (Würfel, Plotwürfel, Aktionen) · Abenteuern · Kampf · Gespräche · Unternehmungen · Zustände | Handbook Einl., Kap. 9–12 |
| **Spielleitung** | Spielleiten · Gegner & Bestiarium · Massenkämpfe · Kampagne · Sicherheit | Handbook Kap. 13; WG Kap. 8, Anh. B |

Abenteuer stehen **auf der Startseite**, nicht als Reiter.

### Startseite Stormlight
Titelbild im Stil der Bücher (Marineblau, gerissene Farbkanten wie die „Pinselstriche“ der Kapitelköpfe, Gold-Ornamente, Glyphen). Bereichs-Einstiege als Bildkarten; Abenteuer als Cover-Reihe: **The First Step → Stonewalkers** (als Kampagnenstrang, verbunden) und **Stormlight Scenarios** (7 One-Shots als Fächer).

### Besondere Ansichten
- **Radiantenorden**: 10 Orden als Raster mit Glyphe, Spren, Wogen, Ideal-Philosophie; Detail mit Idealen, Talentbaum, Spren-Bindung. Bondsmith ausgegraut-markiert („nicht für SC“).
- **Wogen (Surges)**: 10 Wogen als Karten, Verknüpfung Orden ↔ Wogen per Klick.
- **Heroische Pfade**: Talentbäume als echte Baumgrafik (Schlüsseltalent oben, Spezialisierungen als Äste), Talente als Karten.
- **Kulturen**: Figurenbilder (freigestellt) als Raster, Klick → Kulturkarte mit Namenslisten.
- **Spren**: Bildraster (Emotions-/Natur-/Radiantenspren).
- **Herolde**: 10 Porträts (Welcome to Roshar S. 17) als Reihe.
- **Gegner**: Stat Blocks als Karten im Buch-Look, Filter nach Stufe/Rolle (Minion, Rival, Boss), Gegnerbild klein in der Karte; Gegner aus Stonewalkers/First Step/Scenarios mit Quellen-Abzeichen.
- **Karte**: Roshar-Weltkarte (Doppelseite), Taste „m“; Schauplatzkarten (Kriegslager, Zerbrochene Ebenen, Urithiru, Rall Elorim) als Untereinträge.

### Abenteuer
- **The First Step** (Session Zero): Teile 1–3 als Szenen mit Entscheidungsbäumen (A1–D4) als klickbare Wahlkarten; **Leitstand = der Tracking-Bogen aus dem Buch** (Pfad- und Ideal-Striche je Spieler, Ressourcen, Endeavor-Erfolge/Fehlschläge) – am Ende automatische Auswertung „wahrscheinlicher heroischer Pfad + Radiantenorden“ je Spieler.
- **Stonewalkers**: 7 Kapitel, je Kapitel Szenen-Liste links, rechts Text/Karten/Figuren gemeinsam; Kampagnenstrang mit Reiseroute als Karte; Notable/Minor Characters als Figurenkarten; Anhang A (33 Gegner) und B (Gegenstände) als Karten.
- **Stormlight Scenarios**: 7 One-Shots (A Spark in the Supplies, The Great Herdazian Hog Heist, Reverent Light, The Stolen Masterpiece, Found in the Dark, Back from the Dead, The Cost of Redemption). PDF ist gerastert → Text per OCR (tesseract, eng) und gegen das Seitenbild prüfen.

## 5. Mistborn (`#mb`)

### Kopfzeile (Reiter) und Unterleisten
| Reiter | Unterleiste | Quelle |
|---|---|---|
| **Welt** | Scadrial (Nebel, Metallkünste, Wissenschaft) · Regionen & Kulturen · Kosmologie & Religion · Geschichte · Schauplätze · Karte | WG Kap. 1–4, 6–7 |
| **Figuren** | Verbündete & Organisationen (Elend, Kelsier & Bande, Sazed, Vin, Kandra, Marsh, Stahlministerium … / Wax, Wayne, Marasi, Steris, Ranette, das Set, Ghostbloods …) | WG Kap. 5 |
| **Charaktere** | Erschaffung · Herkunft · Werte · Heroische Pfade · Metallgeborenen-Pfade · Metallkünste · Gegenstände · Ziele & Belohnungen · Tiergefährten · Charakterbogen | Handbook Kap. 1–8, Anhang |
| **Regeln** | Grundlagen · Abenteuern · Kampf · Gespräche · Unternehmungen · Zustände | Handbook Kap. 9–12 |
| **Spielleitung** | Spielleiten · Die Ären nutzen · Gegner & Gegner-Module · Kampagne · Sicherheit | Handbook Kap. 13; WG Kap. 8 |

**Ären-Schalter** als zentrales Element: in der Unterleiste rechts „Ära 1 | Ära 2 | beide“ – filtert Welt, Figuren, Schauplätze und Gegner (die Bücher markieren alles mit Era 1/Era 2). Schauplätze sind schon im Buch getrennt (Kap. 6 Ära 1, Kap. 7 Ära 2), die Karte wechselt mit (Final Empire ↔ Elendel-Becken).

### Startseite Mistborn
Aschegrau mit Nebelschwaden (die Nebel-Ornamente aus den PDFs als Ebenen, leicht animiert), Messing-/Kupfertöne, roter Akzent. Bereichs-Einstiege als Bildkarten; Abenteuer: **Mistborn: Legacy** als Kampagnen-Zeitstrahl (Kapitel 1–9, Ära-Wechsel sichtbar).

### Besondere Ansichten
- **Metallkünste**: Metalltafel 4×4 (die 16 geprägten Metallplatten aus dem Handbuch als Kacheln) – Klick zeigt Allomantie / Ferochemie nebeneinander, Hämalurgie als eigene Karte; Filter Physisch/Geistig/Zeitlich/Erhöht, Ziehen/Drücken.
- **Metallgeborenen-Pfade**: Nebeling, Nebelgeborener, Ferochemist, Ferring, Zwillingsgeborener – Talentbäume wie bei Stormlight.
- **Gegner**: Stat Blocks + **Gegner-Module** (WG Kap. 8) als kombinierbare Bausteine; Legacy-Gegner mit Abzeichen.

### Abenteuer: Mistborn: Legacy
9 Kapitel (Echoes of the Lost … All Ends in Luthadel), je Kapitel Szenen links, rechts flach. Anhang D **Handouts** als echte Handout-Karten (Siegel, Zeitungsausschnitte), Anhang E **Downtime** (Luthadel/Elendel) als Raster, Anhang C Ewigkeitsstachel, Anhang F Wächter; Ablaufdiagramm (Adventure Flowchart) als sauber gesetzte Grafik.

## 6. Charakterbögen
- Stormlight: Bogen aus dem Handbook (S. 390–391), Mistborn: Bögen aus dem Handbook (S. 405–408, inkl. Metallseite Ära 1/2). Keine ausfüllbaren Felder im PDF → **Original-Look-Verfahren** (Seiten ohne Text als Hintergrund, deutsche Felder darüber, `plan/MIST_BOGEN_ORIGINALLOOK.md`).
- Funktionsstand wie Discworld: Leeren, Teilen-Link (eine Seite, nur Bogen), JSON sichern/laden, PDF A4 quer, Dropdowns mit „i“ (Abstammung, Kultur, Pfad, Orden/Metall), Vorlagen + Zufallsbogen, Schriftstaffelung.
- Querverbindung: Ergebnis von The First Step kann direkt einen Bogen vorbefüllen.
- Bau ganz am Ende.

## 7. Bilder
- Extrahiert am 6. Dez. 2026: **1.385 Illustrationen** (inkl. Cover) + **960 Design-Elemente** (Texturen, Farbspritzer, Nebel-Ornamente, Rahmen). Inventar: `plan/cosmere/BILDINVENTAR.csv`, Skripte: `plan/cosmere/scripts/`.
- Namensschema: `<buch>_S<pdf-seite>[-<2. seite>]_[doppelseite|ganzseitig]_<kapitel>_<motiv>_<nr>` – Motiv = Bildunterschrift oder nächste Überschrift.
- Für den Bau: Bilder als WebP nach `cosmere/img/sl/…` bzw. `cosmere/img/mb/…` (full + thumb), Galerie je Buch (`Galerie.reg`), umbenennen ins Repo-Schema `<kapitel>-<motiv>.webp`.
- Design-Elemente (Seitentexturen, blaue Pinselkanten, Nebel) sind das Rohmaterial für den Look – nicht in die Galerie.
- Scenarios: Motive von Hand aus 300-dpi-Seiten geschnitten (15 Stück).

## 8. Übersetzung
- Fließtext komplett Deutsch. Setting-Begriffe nach den deutschen Romanübersetzungen (Sturmlicht-Chroniken, Die Nebelgeborenen/Kinder des Nebels): z. B. Sturmlicht, Hochsturm, Splitterklinge, Splitterpanzer, Strahlende Ritter, Windläufer, Himmelsbrecher, Staubbringer, Kantentänzer, Wahrheitsbeobachter, Lichtweber, Elsrufer, Willensformer, Steinwächter, Bindeschmiede; Allomantie, Ferochemie, Hämalurgie, Nebelgeborener, Nebeling, Stahlinquisitor, Koloss, Kandra.
- Spielbegriffe (Plot die, Opportunity, Complication, Endeavor, Graze …) bekommen deutsche Begriffe – **Begriffsliste zur Freigabe vor dem Bau** (`plan/cosmere/BEGRIFFE.md`).
- Eigennamen (Personen, Orte) bleiben wie im Original bzw. wie in den deutschen Romanen (vorher klären).

## 9. Bauetappen
0. Begriffsliste + Mockups (Cosmere-Start, Stormlight-Start, Mistborn-Start, eine Radiantenorden-Seite, eine Metallkunst-Seite, ein Abenteuerkapitel) → Freigabe.
1. Gerüst `cosmere/`, Logos, Dropdown, Router, Ladeschirme, PDF-Upload (9 Bücher).
2. Cosmere-Startseite + beide Untersetting-Startseiten.
3. Stormlight Charaktere (Handbook Kap. 1–8) inkl. Orden, Wogen, Talentbäume.
4. Stormlight Regeln + Spielleitung (Handbook Kap. 9–13).
5. Stormlight Welt + Figuren + Gegner (World Guide), Karte, Welcome to Roshar.
6. The First Step mit Tracking-Leitstand.
7. Stonewalkers (7 Kapitel + Anhänge).
8. Stormlight Scenarios (OCR → Übersetzung → 7 One-Shots).
9. Mistborn Charaktere (Handbook Kap. 1–8) inkl. Metalltafel.
10. Mistborn Regeln + Spielleitung.
11. Mistborn Welt + Figuren + Gegner/Module (World Guide), Ären-Schalter, Karten.
12. Mistborn: Legacy (9 Kapitel + Handouts, Downtime).
13. Galerien, Suche („f“), i-Knopf je Untersetting, Tastenkürzel, Prüfung.
14. Charakterbögen (beide Settings) – zuletzt.

Umfang: ~1.900 Buchseiten Englisch → die Übersetzung ist der größte Posten; je Etappe Agents parallel (Sonnet), Layout/Design-Teile mit Opus.

## 10. Offene Entscheidungen (mit Vorschlag)
1. Dropdown-Gruppe: Cosmere unter „Weitere Systeme“ (Vorschlag) oder eigene Gruppe „Plotweaver“.
2. Regeln je Setting vollständig (Vorschlag) oder einmal auf Cosmere-Ebene mit Setting-Weichen.
3. Eigennamen: wie in den deutschen Romanen (z. B. „Brücke Vier“, „Zerbrochene Ebenen“, „Oberster Herrscher“) – Vorschlag – oder englisch lassen.
4. Ären-Schalter bei Mistborn in der Unterleiste (Vorschlag) oder als eigene Untersettings „Ära 1 / Ära 2“.
5. Reihenfolge: zuerst Stormlight komplett (Vorschlag), dann Mistborn.

## 11. Entwürfe Runde 1 (6. Dez. 2026)
Unter `plan/cosmere/mockups/` (je Bild eine saubere Fassung und eine `-erklaert`-Fassung; Quellen in `src/`, fotografiert mit `shoot.py`):
- `m1-cosmere-start` – „Zwei Tore“: Sternenhimmel, Cosmere-RPG-Logo, die Art-déco-Coverrahmen als Portale mit Cover-Medaillons.
- `m2-stormlight-start` – Hochsturm-Titelbild, fünf Bereiche als Rundbogen-Fenster, Abenteuer als Hover-Bildstreifen (Kampagnenstrang + 7 One-Shots).
- `m3-mistborn-start` – geteiltes Titelbild Ära 1 (Luthadel) | Ära 2 (Elendel) mit Nebel-Naht, Bereichskarten im Mistborn-Rahmenstil, Legacy als Zeitstrahl.
- `m4-stormlight-orden` – Charaktere › Radiantenpfade: zehn Ordensbanner, Windläufer-Detail mit Idealen als Karten.
- `m5-mistborn-metalle` – Charaktere › Metallkünste: Metalltafel 4×4, Stahl mit Allomantie/Ferochemie nebeneinander, Ären-Schalter in der Unterleiste.

Design-Grundlagen: Buch-Schriften aus den PDFs (`build_fonts.py`; Plantin, Laski Sans, Penumbra, Cosmere Dingbats; Umlaute ergänzt, ß über EB Garamond/Figtree), Logos/Embleme/Rahmen als Vektor aus den Covern (`plan/cosmere/scripts/vecclip.py`). Begriffsliste: `plan/cosmere/BEGRIFFE.md`.

## 12. Stand Bau (6. Dez. 2026) – Etappe 1 + 2 fertig
- Gerüst `cosmere/` (index.html, style.css, js/app.js Router, js/start.js, js/suche.js), Daten `js/data/nav.js` (Bücher mit Seitenversatz, alle Bereiche/Unterpunkte/Teile mit Buchseiten, Abenteuer).
- Dropdown: Cosmere (Weitere Systeme) mit Untersettings Stormlight/Mistborn, Ladeschirme (Sternraute, Sturmwand, Ascheregen), i-Knopf (`shared/info/cos_sl.js`, `cos_mb.js`).
- Startseiten nach Entwurf m1–m3; Inhaltsseiten = Gerüst: Kapitelkopf mit S.-Link, Teile als Kachelraster (Klick öffnet die Buchseite), darunter alle Bilder des Kapitels. Ordensbanner und Metalltafel als besondere Raster.
- Galerien: 1.462 Bilder aus allen 9 PDFs (`img/gal/<buch>/full|thumb`, `js/data/bilder-<buch>.js`, Skripte `plan/cosmere/scripts/` + `galerie.py` in /home/claude/cos).
- Titelschrift: U und Ü in Penumbra ergänzt (aus Kapitälchen-u bzw. Ä-Punkten); Titel werden groß gesetzt (ß → SS).
- Nächster Schritt: Etappe 3 (Stormlight Charaktere übersetzen) – Gerüstseiten werden dann durch echten Inhalt ersetzt.

## 13. Stand Etappe 3 (6. Dez. 2026) – läuft
- Baustein `cosmere/js/kap.js` (COS.kap/COS.abs, Blockdarstellung, Seitenleiste mit Abschnitten, ‹ einklappbar); Kapitel-id = Unterpunkt-id aus nav.js; Datei je Kapitel unter `cosmere/js/data/sl/`.
- Fertig: Handbook Kap. 1 „Erschaffung“ (11 Abschnitte, übersetzt). Rohtext aller Handbook-Kapitel mit `plan/cosmere/scripts/rohtext.py` erzeugbar (landet in `quellen/`).
- Fertig: Kap. 2 „Herkunft“ (Abstammung, Singer-Talente mit allen Formen, 13 Kulturen als Karten, Singer in menschlichen Kulturen). Titelschrift PenumbraSans um J, Q (gezeichnet) und K, X, Y (aus Kleinbuchstaben) ergänzt; Ziffern 3–9 fehlen weiterhin (Fallback).
- Fertig: Kap. 3 „Werte“ (Attribute mit Tabellen, Defenses, Expertises, Health/Focus/Investiture, Sinne, Skill-Regeln, 18 Skills als Karten, 18 Skill-Beispiele). Begriffe: Hebekraft = lifting capacity, Traglast = carrying capacity.
- Kap. 4 Heroische Pfade fertig (`sl-handbook-pfade-a.js` Einführung/Regeln + je Pfad `-agent/-envoy/-hunter/-leader/-scholar/-warrior.js`; je Pfad Einführung, Builds, Key-Talent, drei Talentbäume als `baum`, alle 25 Talente als `talent`). Romanzitate (lange Auszüge im Seitenrand) bewusst weggelassen.
- Kap. 5 Radiantenpfade fertig (`sl-handbook-radianten-a.js` Allgemeines/Ideale/Spren/Ordenstabelle + je Orden `-dustbringers/-edgedancers/-elsecallers/-lightweavers/-skybreakers/-stonewards/-truthwatchers/-willshapers/-windrunners/-bondsmiths.js`; Talente als `talent`, Bond- und Wogenbäume als `baum`; Bondsmiths nicht spielbar). Oben Ordensübersicht als Kartenraster (Block `orden`, Bilder in `cosmere/img/orden/`: Rüstung, Ordenszeichen aus dem Banner, Spren beim Überfahren). Binding Strike = Nahkampf, Binding Shot = Fernkampf (laut Kap. 6).
- Kap. 6 Wogen fertig (`sl-handbook-wogen-a.js` Grundregeln/Skalierung/Infusionen/Aufbau + `-abrasion` (mit Adhesion), `-cohesion` (Division), `-gravitation` (Illumination), `-progression` (Tension), `-transformation` (Transportation); je Surge Grund-Surge als `talent`, Nutzungsregeln, alle Talente, Baum). Abschnittstitel nur Surge-Name, Attribut steht im Surge-Block. Unleashed Entropy: Aktivierung laut Text passiv (Baumgrafik sagt S).
- Glyphen: Surge-Zeichen `cosmere/img/wogen/<surge>.webp` (aus PDF S. 212 freigestellt) + Bild `<surge>-bild.webp`; Ordenszeichen `cosmere/img/orden/<orden>-glyphe.webp` (aus dem Ordensrad S. 131, einheitlich gold). Inline in Texten: `{W:abrasion}` / `{O:windrunners}` (bindet das folgende Wort nicht umbrechend an). Abschnitte: `ico:"wogen/abrasion"` (Seitenleiste + Überschrift), Talentblock `ico`. Wogen-Kapitel beginnt mit Kartenraster (Block `wogen`).
- Kap. 7 Gegenstände fertig (`sl-handbook-gegenstaende-a/-waffen/-shards/-ruestung/-ausruestung/-fabriale/-handwerk.js`). Neue Blöcke in kap.js: `dinge` (Kartenraster mit Bild aus `cosmere/img/gegenstaende/`, Chip `hl`, Wertezeilen `w`, `art:"waffen"|"ruestung"|"fabrial"`, `lage:"l"`), `bild` (schwebendes Bild), `spalten`. Waffenbilder liegen gedreht (waagrecht) als `w-<name>.webp`. Die Glove-Skizze S. 271 hängt am Ascender.
- Kap. 8 Ziele und Belohnungen: fertig (sl-handbook-ziele-a/b.js; Abschnitte purpose, ziele, belohnungen, arten; Karten über `dinge` ohne Bild, Bilder `ziele-*.webp` in img/gegenstaende, `bild` mit Klassen `r k`/`r w`; Sternchen als ∗, weil * Kursiv auslöst).
- Kap. 9 Abenteuern: fertig (sl-handbook-abenteuern-a/b/c.js; Abschnitte rollenspiel, zeit, ereignisse, downtime, schaden, rast). Conditions liegen im eigenen Reiter „Zustände“ (sl-handbook-zustaende.js, eine Seite ohne Seitenleiste – kap.js lässt bei nur einem Abschnitt Leiste und h2 weg). Neue Blöcke: `ereignis` (Ereigniskarte mit O/K-Feldern, `neg:true` rot), `skala` (farbige Stufenleiste, [Wert,Name,Text,Stufe]); `bild` mit `r:"v"` = volle Breite. Bilder in img/regeln/ab-*.webp.
- Kap. 10 Kampf: fertig (sl-handbook-kampf-a/b/c.js; Abschnitte ablauf, aktionen, angreifen, ziele, bewegung, raster, oppkomp, beritten; Aktions-/Reaktionskarten über `dinge` mit {A1}/{FREI}/{REAKT}-Chips, `skala` für Angriffsergebnis; Bilder img/regeln/kampf-*.webp).
- Kap. 11 Gespräche: fertig (sl-handbook-gespraeche-a/b.js; Abschnitte szene, ablauf, focus, arten, beispiel; Beitrags-/Probenkarten über `dinge`, Opp/Komp-Tabellen je Gesprächsart, Beispiel als `dl`-Dialog mit Wurf-Kästen; Bilder img/regeln/gespr-*.webp).
- Kap. 12 Endeavors: fertig (sl-handbook-endeavors-a/b/c.js; Abschnitte szene, ablauf, entdeckung, erkundung, mission, verfolgung, beispiel; neuer Block `netz` für das Investigative Web (Spalten je Lead Line, Hintergrundbild); Bilder img/regeln/endeavors-*.webp).
- Kap. 13 Spielleitung fertig (Spielleiten a/b/c, Massenkämpfe, Kampagnen, Sicherheit; Werteblock `stat`, `netz`).
- Tiergefährten (Anhang) fertig: `tiere` mit `statg`-Raster, Tierbilder im Werteblock (`img`).
- Welt›Einstieg (Welcome to Roshar), Welt›Roshar (WG Kap. 1 + Einführung) und Welt›Nationen und Kulturen (WG Kap. 2, S. 27–80, 13 Abschnitte) und Welt›Kosmologie und Religion (WG Kap. 3, S. 81–104, 7 Abschnitte) und Welt›Geschichte (WG Kap. 4, S. 105–122, 6 Abschnitte) und Welt›Schauplätze (WG Kap. 6, S. 149–168, 6 Abschnitte) und Welt›Shadesmar (WG Kap. 7, S. 169–179, 5 Abschnitte) fertig; Text des World Guide unter quellen/cosmere/text/sl-world-guide. Offen: Figuren aus dem World Guide (Stat Blocks), Leitstand, Mistborn, Legacy, Charakterbögen.
