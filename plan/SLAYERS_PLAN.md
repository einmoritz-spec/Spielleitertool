# SLAYERS – Bauplan

> **Stand: Planung + Entwürfe (3. Dez. 2026), noch nichts gebaut.** Entscheidungen in Abschnitt 0 warten auf Moritz.

Slayers (Spencer Campbell, Gila RPGs, CC BY 4.0) ist ein leichtes Monsterjäger-Rollenspiel in **der Stadt**, die sich verflucht immer weiter ausdehnt. Herzstück: die **Regel der 4+** und vier völlig unterschiedlich spielende Klassen. Gespielt wird in **Jagden** (Auftrag → Nachforschung → Kampf → Rückblick/Aufstieg).

Ziel: ein vollständiges Setting wie Pico/Slugblaster – Grundbuch + Almanach komplett auf Deutsch, im Look der Bücher, mit Spielwerkzeugen (Kampftafel, Stadtplan, Charakterbögen).

## Entwürfe

Screenshots 1440 px in `plan/slayers/mockups/` (je sauber + `-erklaert.jpg` mit nummerierten Erklärungen; blaue Kästen gehören nicht zur Oberfläche). Quellen in `plan/slayers/mockups/src/` – `sl.css` ist das fertige Farb-/Schrift-System und Ausgangspunkt für `slayers/style.css`, `sl.js` baut Kopfzeile/Unterleiste/Risskanten. **Die Umsetzung soll den Entwürfen entsprechen.** Texte in den Entwürfen sind teils gekürzt – im Tool steht immer der vollständige Buchtext.

| Nr. | Datei | Ansicht |
|---|---|---|
| 1 | `m1-start` | Startseite: Nachtstadt mit Mond, Logo, 6 Bereiche, 3 Jagden, 17 Bezirks-Plakate |
| 2 | `m2-klasse` | Klassen › Klinge (Doppelseite S. 18–19 auf einem Bildschirm) |
| 3 | `m3-regeln` | Regeln › Kampf mit Seitenleiste (Lavendel wie das Kampf-Kapitel) |
| 4 | `m4-bezirke` | Die Stadt › Bezirke: Plakate Grundbuch (7) + Almanach (10) |
| 5 | `m5-bezirk` | Bezirk Janus (Almanach): Plakat, Karte mit Punkten, Orte, Reiseführer, Fraktionen, Gerüchte |
| 6 | `m6-stadtplan` | Die Stadt › Stadtplan: Wabenkarte der eigenen Stadt (Buch S. 36) |
| 7 | `m7-jagd` | Jagden › Herr der (Un)toten: Akte links, Monsterkarten rechts |
| 8 | `m8-bestiarium` | Bestiarium: Monsterkarten im Buch-Look, Register |
| 9 | `m9-kampftafel` | Spielleitung › Kampftafel: Zugreihenfolge nach Tempo, Monster-LP, Slayer-Zustände |
| 10 | `m10-bogen` | Klassen › Charakterbögen: Bogen S. 90 deutsch nachgebaut, ausfüllbar |

---

## 0. Entscheidungen für Moritz (bitte beantworten)

1. **Spielbegriffe übersetzen?** Vorschlag (so in den Entwürfen): alles deutsch – Treffer/Fehlschlag, Regel der 4+, Bereit-/Angriffs-/Schnellaktion, Vorteil/Nachteil, Nahkampf/Nah/Fern, LP, Tempo, Verderbnis … (Glossar Abschnitt 3). Nur **„Slayer“** bleibt (Spielname und Beruf). Alternative wie bei Slugblaster: Spielbegriffe englisch.
2. **Eigennamen** (Bezirke, Orte, Fraktionen, NSC, Jagd-Bezirke wie The Barrows) bleiben englisch, wie in den Entwürfen? Monsternamen sind in den Entwürfen **deutsch** (Gassentroll, Knochenpriester, Uhrwerkmörder …) – passt das?
3. **Almanach**: in „Die Stadt › Bezirke“ eingegliedert (Entwurf 4/5) oder zusätzlich als Untersetting im Dropdown (Slayers › Almanach)? Vorschlag: eingegliedert, kein Untersetting – es ist dieselbe Stadt.
4. **Zusatzwerkzeuge**: **Stadtplan** (Wabenkarte, Entwurf 6) und **Kampftafel** (Entwurf 9) – beide setzen nur um, was das Buch beschreibt (S. 36 Kartierung, S. 11 Zugreihenfolge). Gewünscht?
5. **Charakterbogen-Format**: Original ist hochkant (Halbbrief). Vorschlag: PDF A4 quer mit **zwei** Bögen nebeneinander (z. B. zwei Slayer) bzw. ein Bogen + Regelübersicht – oder lieber A4 hoch, ein Bogen?

---

## 1. Quellen

| Was | Wo | Seitenzählung |
|---|---|---|
| Corebook (EN, 100 S., 396×612 pt) | `quellen/slayers/Slayers___Regeln___Corebook_EN.pdf` | **Buchseite = PDF − 2** (`off:2`) |
| Almanac v1.0 (EN, 52 S.) | `quellen/slayers/Slayers___Zusatz___Almanac_v1.0_EN.pdf` | **Buchseite = PDF − 3** (`off:3`) |
| Text (layout) | `quellen/slayers/txt/core.txt`, `alm.txt`, `core-compact.txt` (mit „PDF n / S. n“) | |
| Bild-Inventar | `plan/slayers/bilder-inventar-core.tsv`, `-alm.tsv` | |
| Skripte | `plan/slayers/build_fonts.py`, `extract_images.py`, `shot.js` (Screenshot + Abschneide-Prüfung) | |

Bilder: `python3 -I plan/slayers/extract_images.py <pdf> quellen/slayers/bilder core|alm` (mit Masken). Bezirks-Plakate und Titelbilder mit Original-Schriftzug kommen aus gerenderten Seiten (`pdftoppm -r 150`), Ausschnitt oberer Teil (siehe Entwurfs-Bilder `bz-*.webp`). Logo: Seite 3 gerendert (400 dpi), freigestellt → `img/logo-weiss.webp` (→ `assets/logos/slayers.webp`).

**Weglassen:** Credits, Inhaltsverzeichnisse, Rückseiten. „A Note From Spencer“ (S. 6) bleibt als Buchtext. Keine Solo-Regeln vorhanden.

## 2. Design-System (gemessen)

- **Schriften** (Dateien in `mockups/src/fonts/`, gebaut mit `build_fonts.py` aus den PDF-Teil-Sets, Umlaute ergänzt):
  - **Chinese Rocks** (`sl-rocks`) – große Titel. Fehlt im Teil-Set: X, 0, 7, 8, 9, Satzzeichen → Ersatz **Bebas Neue** (CSS-Fallback, fällt kaum auf).
  - **Big John PRO** (`sl-john-r`, `-b`) – Etiketten, Leisten, Werte, Reiter. **Fehlt: Ô** (Little Khôi) → in `build_fonts.py` noch ergänzen (O + Zirkumflex aus „^“ bzw. gezeichnet). Kleinbuchstaben unvollständig → immer Versalien.
  - **Abhaya Libre** (OFL, @fontsource) – Lesetext.
- **Farben je Kapitel** (wie im Buch): Nacht `#141a31/#1d2546` (Kopfzeile, Start, Stadt) · Papier `#f6fafd`, Eis `#dae5f2`, Schiefer `#3e4f77` (Regeln, Bögen, Bestiarium) · Kampf Lavendel `#eee7f3/#dfd9ec/#5b5470` · Klassen Salbei `#6f846f`, Sand `#ddcfaf` auf `#f6fbf8` · Jagden Gruft `#160f1b`, Asche `#847e8b`, Gold `#ebc92a`.
- **Bezirksfarben** (Überschriften im Buch): Slayer’s Row `#58bea0` · Wych Wood `#f9be3e` · Librarium `#ef7022` · Underground `#d7df22` · Chromatic Bazaar `#92268f`/`#4eadbc` · Agora `#be1e2d` · The Wharf `#f7954b` · Ancient’s Arch `#cc7e2c` · Boca de Lobo `#edc22f` · The Canvas `#66cdee` · Gaspardly Hollow `#bcdfb8`/`#bb68a9` · The Graveway `#9dbc6c` · Janus `#f2693d`/`#a1374e` · Little Khôi `#eb4624`/`#6cbe45` · The Orchard `#cec334` · The Third Inochian `#7561ab` · Vihara Jagat `#38bdaf`/`#d47184`. Hintergrund je Bezirk aus den Seitenbildern abnehmen (Almanach dunkel, Grundbuch-Bezirke Nacht).
- **Bausteine:** abgeschrägte Etikett-Schilder (`.schild`), ausgerissene Papierkante unter der Unterleiste (`sl.js riss()`), gedrehte Dreiecke als Aufzählung (`ul.dr`), schräg geschnittene Farbflächen (clip-path), Monsterkarte (`.mk`) exakt wie Bestiarium, Pfeilkette für Entfernungen.

## 3. Glossar (Vorschlag, Entscheidung 1)

Rule of 4+ = Regel der 4+ · Hit/Miss = Treffer/Fehlschlag · Failure with weight = Scheitern mit Gewicht · Skill = Fertigkeit · Agile/Brawn/Deceive/Hunt/Mend/Negotiate/Stealth/Streets/Study/Tactics = Gewandt/Kraft/Täuschen/Jagen/Heilen/Verhandeln/Heimlich/Straße/Studieren/Taktik · HP = LP · Speed = Tempo · Weapon Dice = Waffenwürfel · Damage per Hit = Schaden pro Treffer · Ready/Attack/Quick Action = Bereit-/Angriffs-/Schnellaktion · Move = Bewegung · Engaged/Near/Far = Nahkampf/Nah/Fern · Advantage/Disadvantage = Vorteil/Nachteil · Downed = niedergestreckt · Basic/Expert Advances = Basis-/Experten-Fortschritte · Blade = Klinge · Gunslinger = Revolverheld · Arcanist = Arkanist · Tactician = Taktiker · Stance (Flow/Parry/Slay) = Haltung (Fluss/Parade/Gemetzel) · Spray Lead = Bleihagel · Reload = Nachladen · Rune = Rune · Cast Spell / Boost / Enhance = Zauber wirken / Verstärken / Verbessern · Corruption = Verderbnis · Bane table = Fluchtabelle · Purge Corruption = Verderbnis austreiben · Strategy Pool = Strategie-Vorrat · Execute Plan = Plan ausführen · Issue Orders = Befehle erteilen · Hunt = Jagd · District = Bezirk · The City = die Stadt · Rumors = Gerüchte · Key Locations, Factions, and NPCs = Schlüsselorte, Fraktionen und NSC · Travel Guide = Reiseführer · Passive/Actions/Reaction = Passiv/Aktionen/Reaktion · GM = Spielleitung · Wych = Hexer · Inquisitors = Inquisitoren · Wanderers = Wanderer · Church of the Cycle = Kirche des Kreislaufs.

## 4. Aufbau

Kopfzeile: Logo (weiß) · Reiter **DIE STADT · REGELN · KLASSEN · JAGDEN · BESTIARIUM · SPIELLEITUNG** · rechts i, Buch, Suche, Galerie, Burger. Startseite ohne Reiter.

| Reiter | Unterleiste | Inhalt (Buchseiten) |
|---|---|---|
| Die Stadt | Die Stadt · Die Stadt erschaffen · Bezirke · Stadtplan | S. 28–33 (Seitenleiste: Technik und Kultur, Fraktionen, Glaube, Reisen und Nachrichten, Ordnung) · S. 34–36 · Bezirke Grundbuch S. 37–51 + Almanach S. 2–46 (Einleitung „Zwischen den Bezirken“ S. 5 bei „Die Stadt“) · Stadtplan-Werkzeug |
| Regeln | Grundregeln · Kampf · Charaktere · Regelübersicht | S. 3–9 · S. 10–15 · S. 16–17 · S. 94 ff. |
| Klassen | Klinge · Revolverheld · Arkanist · Taktiker · Charakterbögen | S. 18–27 (Arkanist inkl. Zauber S. 24–25 und Fluchtabelle) · Bögen S. 90–93 |
| Jagden | Eine Jagd entwerfen · Herr der (Un)toten · Kult der Ausgerenkten Hand · Reputation | S. 59–61 · 62–65 · 66–69 · 70–73 |
| Bestiarium | Bestiarium · Aus den Jagden | S. 74–89 (30 Monster) + die Gegner aus den drei Jagden (Wight, Ghul, Psioniker, Drauzhal, Wight-Magier, Agent des Gottbiests, „Doktor“, Devastation …) |
| Spielleitung | Ratschläge · Monster erschaffen · Eine Jagd entwerfen (Verweis) · Kampftafel | S. 56–58 · S. 52–55 · Werkzeug |

Bezirks-Seite (Entwurf 5): Bezirks-Leiste unter der Unterleiste (Umschalter Grundbuch/Almanach + Bezirke der Gruppe). Grundbuch-Bezirke haben keine Karte und keinen Reiseführer – Layout dann: Plakat links, Text + Schlüsselorte/Fraktionen/NSC in Spalten, Gerüchte.

**Klick-zum-Erledigen:** Gerüchte, Hinweise in Jagden (grau = genutzt/gefunden), lokal gespeichert.
**Kampftafel:** Monster aus Bestiarium/Jagd hinzufügen („+ Kampftafel“), Akt-Knopf legt alle Gegner des Akts hinein; Tempo sortiert, Gleichstand → Slayer zuerst; Reaktion 1× pro Runde; Sonderzähler (Drauzhal Machtstufe, Devastation „Fleisch formen“, Agent: +1 je 5 Schaden); Horden als Nummernzeile. Slayer: LP, Tempo-Wurf eintragen, Klassen-Zustand (Haltung / Trommel mit Runen / Verderbnis + bevorzugter Zauber / Strategie-Vorrat). Kein Würfelknopf.
**Stadtplan:** Wabenraster, Bezirke aus dem Vorrat in Waben ziehen, eigene Bezirke anlegen, Notiz je Wabe, Modus „Karten mischen“ (zufällige Auslage). Taste `m` öffnet ihn.

## 5. Daten (eine Datei je Bereich)

`slayers/js/data/`: `regeln-grund.js`, `regeln-kampf.js`, `regeln-charakter.js`, `regeln-uebersicht.js`, `klasse-klinge.js`, `klasse-revolverheld.js`, `klasse-arkanist.js` (+ Zauber), `klasse-taktiker.js`, `stadt.js`, `stadt-erschaffen.js`, `bezirke-grundbuch.js`, `bezirk-<name>.js` ×10 (Almanach), `jagd-entwerfen.js`, `jagd-untot.js`, `jagd-kult.js`, `jagd-ruf.js`, `bestiarium-a.js`/`-b.js`, `spielleitung.js`, `galerie-core.js`, `galerie-alm.js`.

## 6. Etappen

1. Gerüst: Ordner, `sys.js`, Schriften, Logo, Dropdown-Eintrag, Startseite (Entwurf 1), sw.js.
2. Regeln + Klassen (inkl. Arkanist-Zauber) – Entwürfe 2/3.
3. Die Stadt + 7 Grundbuch-Bezirke + 10 Almanach-Bezirke mit Karten (Punkte je Ort am Bild bestimmen) – Entwürfe 4/5.
4. Jagden + Bestiarium – Entwürfe 7/8.
5. Spielleitung, Kampftafel, Stadtplan – Entwürfe 6/9.
6. Charakterbögen (4 Klassen, ausfüllbar, PDF) – Entwurf 10.
7. Galerie, Suche, Tastenkürzel, Prüfung (Checkliste `SYSTEM_EINBAU.md`).
