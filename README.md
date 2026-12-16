# Wake of the Oldways — Erzähler-Tafel

Spielleiter-Tafel für *Legend in the Mist: Wake of the Oldways*. Reines HTML/CSS/JavaScript, kein Build-Schritt, keine Abhängigkeiten, komplett offline nutzbar und als App installierbar (PWA).

## Als App installieren
1. Repo-Einstellungen → **Pages** → Source: **GitHub Actions** (einmalig).
2. Nach dem Push auf `main` veröffentlicht der Workflow die Tafel unter  
   `https://einmoritz-spec.github.io/Spielleitertool/`.
3. Link öffnen → **„App installieren"** (Chrome/Edge) bzw. **Teilen → Zum Home-Bildschirm** (iOS).

Die Systeme sind auf vier Repos verteilt (GitHub Pages erlaubt höchstens 1 GB pro Website): dieses Repo sowie [Spielleitertool-2](https://github.com/einmoritz-spec/Spielleitertool-2), [-3](https://github.com/einmoritz-spec/Spielleitertool-3) und [-4](https://github.com/einmoritz-spec/Spielleitertool-4). Welches System wo liegt, steht in `repos.json`; `tools/seite_bauen.py` setzt jede Website zusammen.

## Einzeldatei (Weitergeben, Doppelklick, USB-Stick)
Beim direkten Öffnen von `index.html` per Doppelklick (`file://`) dürfen Browser keine Nachbardateien laden. Dafür gibt es:

```bash
python3 tools/build-standalone.py   # -> dist/Wake-of-the-Oldways_standalone.html
```

Die Datei enthält alles eingebettet und läuft überall ohne Server.

## Struktur
```
index.html              Seitengerüst (Modals) + Einbindung von CSS/JS
manifest.webmanifest    App-Name, Icons, Farben
sw.js                   Offline-Cache (VERSION bei Änderungen erhöhen!)
css/
  base.css              Variablen, Kopfzeile
  overview.css          Startseite, Tastenkürzel-Legende
  settings.css          Kopfzeilen-Einstellungen, Menü
  adventure.css         Abenteuer-Ansicht, Szenen, Seitenleisten
  challenges.css        Challenge-Karten
  modals.css            Glossar- & Overlay-Fenster
  profiles.css          Spielerprofile
  tools.css             Grimoire, Themenbuch, Karte, Würfel
  libraries.css         Challenge-, Lore-, Orte-, NPC-Bibliotheken
  edit.css              Bearbeitungsmodus für Szenentexte
  responsive.css        große Bildschirme (Breite/Schrift/Spalten) & Handy-Layout
js/
  config.js             Titel, Tastenkürzel-Liste
  data/                 reine Inhalte (Abenteuer 1–7, Aftermath, Glossare,
                        Grimoire, Challenge-/Journey-Bibliothek, Profile …)
  ui/                   Fenster & Ansichten (Glossar, Profile, Suche, Würfel,
                        Kopfzeile, Startseite/Abenteuer, Tastatur & Klicks …)
  export/               PDF-Zusammenfassung, Sitzungs-Schnappschuss, Druck
  profiles.js           Profil-Bearbeitung (Gruppe + eigene Charaktere)
  state.js              Zustand, localStorage, Reset
  main.js               Start
assets/                 Kartenbild, NPC-Porträts, Themenbuch-Icons
icons/                  App-Icons
tools/build-standalone.py
.github/workflows/pages.yml
```

Die Skripte sind klassische `<script>`-Dateien mit gemeinsamem globalem Scope. **Die Ladereihenfolge in `index.html` zählt** (Daten zuerst, dann Oberfläche, `main.js` zuletzt).

## Bedienung (Auszug)
Tastenkürzel stehen unten auf der Startseite. Charaktere aus dem Charakter-Ersteller: 🆕 Charakter → „📥 Charakter importieren (JSON)“. Szenentext bearbeiten: Stift oben rechts in der Szene (Taste `E`, Strg+S speichert; Änderungen liegen als Überschreibung im Browser, „↺ Original“ stellt zurück). Kopfzeile anpassen: Rechtsklick auf einen Knopf oder ⚙ (Taste `,`). Der Spielstand liegt im `localStorage` des Browsers; „📄 Speichern" erzeugt zusätzlich eine eigenständige Sicherungskopie der Tafel mit dem aktuellen Stand.

## Änderungen veröffentlichen
Nach Änderungen an Dateien in `sw.js` die `VERSION` erhöhen (`v1` → `v2` …) und neue Dateien in `FILES` ergänzen, damit installierte Apps aktualisieren.

## Charaktererstellung & Spieler-Link

Die komplette Charaktererstellung (Fragen, Theme-Kits, Tropes, Charakterbogen/PDF) liegt als eigene Seite in `creator/`.

- **Spielleitung:** Kopfzeilen-Knopf „🧙 Erstellung“ öffnet sie als Fenster. Fertige oder bearbeitete Charaktere landen automatisch unter „Charakter“ (eigene Profile).
- **Spieler:** „🔗 Spieler-Link“ im Fenster kopiert/teilt `…/creator/` – diese Adresse zeigt nur die Charaktererstellung. Spieler schicken ihren Charakter per „📤 An Spielleitung senden“ (JSON-Datei), die Spielleitung importiert sie unter „Charakter“ → 📥.
- Hinweis: Auf GitHub Pages ist alles öffentlich erreichbar; der Link ist also kein Zugriffsschutz, er führt nur direkt zur Erstellung.

## Local Legends (City of Mist)

Unter `locallegends/` liegt die Fall-Akte „Local Legends“. Zwischen beiden Tools wechselst du in den Einstellungen (⚙) – in Wake of the Oldways unter „Tool wechseln“, in Local Legends ebenfalls über ⚙. Die letzte Wahl wird gemerkt (`gm_tool_mode_v1`) und beim nächsten Start der App geöffnet.

## Nights of Paynetown (City of Mist)

Digitale Fassung des Abenteuerbands (nur Spielleitung, privat) unter `nights/`: Kampagnenübersicht, Fallansicht mit wörtlichem Buchtext, Eisberg mit Hotspots, Seitenviewer (1–296), Volltextsuche, Burger-Menü. Falldaten je Fall in `nights/js/data/caseNN.js`, erzeugt mit `tools/nights/build_case.py`. Erfasst: Fälle 1–10. Erreichbar über den Tool-Umschalter.

## City of Mist (Übersetting)
Unter `cityofmist/` liegt das Übersetting. Im Dropdown beim Systemnamen stehen darunter: **Grundregelwerk** (`#rw`, Spieler:innen-Handbuch DE), **Shadows & Showdowns** (`#ss`), Local Legends und Nights of Paynetown. Grundregelwerk-Daten: `cityofmist/js/data/regelwerk/<abschnitt>*.js` (Schema und Prüfwerkzeuge in `tools/regelwerk/`, Dateiliste `js/rw-files.js` mit `tools/regelwerk/build_manifest.py` erzeugen). Die Abschnitte werden erst beim Öffnen nachgeladen.

## Otherscape
Unter `otherscape/` liegt die Spielleiter-Tafel für Otherscape (Metro/Tokyo): Regelblatt mit Würfler, Volltextsuche und sieben Abenteuer als eigenständige deutsche Spielleiter-Fassungen mit allen Spielwerten (Challenge-Karten mit anklickbaren Limits, Uhren, Notizen). Vorlesetexte stehen nicht im Tool, nur ein Verweis auf die Buchseite. Jedes Abenteuer liegt in eigenen Dateien unter `otherscape/js/data/abenteuer/`; `manifest.js` listet sie. Wechsel zwischen den Tools über ⚙ „Tool wechseln“.

Otherscape-Bücher: In ⚙ Einstellungen › „Bücher (nur lokal)“ wählst du dein Corebook-Metro- und Settingbook-Tokyo-PDF einmal aus. Sie liegen nur in deinem Browser (IndexedDB), nicht im Repo. Ein Klick auf einen „Vorlesetext“-Kasten öffnet dann die Originalseite (pdf.js, `otherscape/lib/`).

## Buchansicht (Wake, Local Legends, Otherscape)
Unter `bookviewer/` liegt die gemeinsame Buchansicht (pdf.js). In den Einstellungen unter „Bücher (nur lokal)“ wählst du dein eigenes PDF einmal aus; es bleibt nur in deinem Browser (IndexedDB), nicht im Repo. Seitenverweise wie „S. 315“ im Text sind danach anklickbar und öffnen die Originalseite. Falls PDF- und Buchseite nicht übereinstimmen, gibt es pro Buch einen Seitenversatz. (Nights hat weiterhin seinen eigenen Seitenviewer mit eingebetteten Seiten.)
