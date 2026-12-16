# Mörk Borg – Phase 1: Abenteuer-Auswahl, Adventures (6 Kurz-Verliese), Tragic Castle Obsession

Stand 2. Dez. 2026. Entwürfe als Screenshots in diesem Ordner, Quellen in `src/` (`python3 src/gen.py` erzeugt die HTML-Seiten, `src/shot.py` die Bilder).
Beispielinhalt: „Vaults of Unfaith“ vollständig übersetzt (`src/vaults.js`), Tragic Castle Räume 1–2.

## Stil-Steckbriefe (jedes Abenteuer behält sein Design)
| Abenteuer | Look | Bausteine | Text im PDF |
|---|---|---|---|
| Murder Dungeon (Madeleine Ember) | rot/weiß/schwarz, isometrische Karte, Textseite schwarz mit zerrissenen gelb/weiß/roten Papierstreifen | Gothic-Titel, riesige Raumnummern, Notizzettel | Karte = Bild, Textseite = echter Text |
| Black Bvrn Bridge (vil) | weiß/Magenta/schwarz, Brückenquerschnitt mit Katakomben | Notizen mit gestrichelten Zeigelinien, Hand-Titel | **komplett Rasterbild** → Texterkennung + Retusche nötig |
| Flails Akimbo (Pablo Lapeña) | gelb/violett, Grunge, Arena isometrisch | Schreibmaschine, Stempel-Überschriften | echter Text, Titel als Bild |
| The Church of the Forbidden Gate | schwarz-weißer Querschnitt (Kirche, Baum, Gruft) | gelbe Etiketten mit Zeigelinien, Handschrift | echter Text |
| The Cleaving in Buskstätt | graues Papier, Bleistiftkarte, Magenta-/Grün-Aquarellflecken | Schreibmaschine, rosa Markierungen | echter Text |
| Vaults of Unfaith (Johan Nohr) | Querschnitt mit Sprühnebel, schwarz/weiß/gelb | gelbe Balken, Pinsel-Versalien, Mono-Text, Fraktur-Titel | echter Text |
| Tragic Castle Obsession (1d10+5) | Cover mintgrün mit Krakel-Titel, innen weißes Buchlayout | Fraktur (KJV), kursive Stimmungszeilen, gepunktete Trenner, Minikarte mit gelbem Raum, graue Werteblöcke, Tuschezeichnungen | echter Text |

Schriften (frei): Pinsel-Versalien → Permanent Marker · Mono → Space Mono · Grotesk-Werte → Libre Franklin · Fraktur → UnifrakturCook / UnifrakturMaguntia (KJV) · Lesetext → Alegreya · Stempel → Rubik Dirt.

## Bilder
- Text lässt sich bei 5 von 6 Kurz-Verliesen und bei Tragic Castle sauber aus dem PDF entfernen (Bilder + Vektoren bleiben, gemalte Titel bleiben) → textfreie Karten in `src/img/` (Beispiele: `vaults_spread`, `flails`, `church`, `cleaving`, `tco_karte`).
- Black Bvrn Bridge: Text ist ins Bild gemalt → Retusche wie beim Charakterbogen.
- Doppelseiten immer als ein Bild; Tragic-Castle-Minikarten werden aus der großen Karte erzeugt (gelbe Markierung per Klickfläche).

## Entwürfe
| Datei | Was |
|---|---|
| `s_a_streifen.jpg` | Startseite II · Abenteuer als Hover-Bildstreifen (ein Streifen aufgeklappt) |
| `s_b_plakate.jpg` | Startseite II · Abenteuer als Plakatwand |
| `v_a_original.jpg` | Verlies als deutscher Nachbau der Originaldoppelseite (Lupe beim Überfahren) |
| `v_b_raster.jpg` | Verlies: Karte groß, darunter alle Räume als Karten |
| `v_c_leitstand.jpg` | Verlies: Karte links (Klick auf Namensbalken), Raum rechts, Zufallsereignisse + Ikonoklasten immer sichtbar |
| `t_a_leitstand.jpg` | Tragic Castle: Burgkarte links mit markiertem Raum, Raum wie im Buch rechts |
| `t_b_buch.jpg` | Tragic Castle: Seitenleiste 1–14, Räume wie Buchseiten mit Minikarte |

Abenteuer-Reiter: Unterleiste mit allen Abenteuern (Kurznamen), das zuletzt geöffnete bleibt gewählt.

## Entscheidungen (Moritz, 2. Dez. 2026 – verbindlich)
1. Startseite Abschnitt II: **B Plakatwand**.
2. Kurz-Verliese: **A Originalseite nachgebaut** – deutscher Text an den Originalstellen in Originaloptik, Lupe beim Überfahren; Räume **nummeriert** (Orientierungshilfe, nicht im Buch).
3. Tragic Castle: **A Leitstand** (Burgkarte links mit markiertem Raum, Raum wie im Buch rechts).
4. Titel: gemalter Originaltitel bleibt, deutscher Untertitel klein und grau darunter.

## Bauweise Originalseite
- `extract_blocks.py`: Textblöcke je Doppelseite mit Lage, Schrift, Größe, Farbe, Drehung → `quellen/moerkborg/abenteuer/<id>.en.json`.
- Daten `moerkborg/js/data/abt-<id>.js`: je Block deutsches HTML, Lage in pt; Text wird per Skript in den Originalkasten eingepasst (Schrift schrumpft stufenweise, bis er passt).
- Bilder `moerkborg/img/abt/<id>-doppelseite.webp` (textfrei).
