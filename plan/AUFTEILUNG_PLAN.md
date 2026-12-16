# Aufteilung des Spielleitertools auf vier Repos

Stand: 16. Dez. 2026. **Umgesetzt** – maßgeblich ist jetzt `repos.json` und der Abschnitt in `CLAUDE.md`. Abweichungen vom Plan: Mörk-Borg-Ableger (Cy_Borg, Ronin, Bork, Orc, Fisk, Star, Blood, Dukk, Vast, Pork, Depths, Demon Dog) liegen mit Mörk Borg in Repo 4; statt Pfade umzuschreiben entstehen beim Bauen Weiterleitungen; Manifest-Scope bleibt beim Haupt-Repo. Grund: Die veröffentlichte Website hatte etwa 1,19 GB, GitHub Pages erlaubt höchstens 1 GB pro Seite.

## Repos und Inhalt

| Repo | Adresse | Inhalt | Größe (Website) |
|---|---|---|---|
| `Spielleitertool` (Haupt) | einmoritz-spec.github.io/Spielleitertool/ | Übersicht (`start/`), gemeinsamer Code (`js/`, `css/`, `shared/`, `bookviewer/`, `icons/`, `assets/`, `creator/`, `toolmenu.js`, `sw.js`, `manifest.webmanifest`), Legend in the Mist/Wake, City of Mist, Local Legends, Nights, Otherscape, Discworld, Eat the Reich, alle kleinen Systeme (Mausritter, Ronin, Vast, Blood, Cyborg, Dukk, Slayers, Demondog, Depths, Orc, Fisk, Star, Bork, Pork) | ~330 MB |
| `Spielleitertool-2` | …/Spielleitertool-2/ | Cosmere (Stormlight, Mistborn), Daggerheart | ~270 MB |
| `Spielleitertool-3` | …/Spielleitertool-3/ | Household, Triangle Agency | ~250 MB |
| `Spielleitertool-4` | …/Spielleitertool-4/ | Vaesen, Dragonbane, Savage Worlds, Tales from the Loop, Broken Compass, Wildsea, The Spire, Mörk Borg, Heart, Into the Odd, Cairn, Slugblaster, Pico | ~470 MB |

`plan/`, `quellen/`, `tools/`, `desktop/` und `CLAUDE.md` bleiben im Haupt-Repo. Die Pläne zu verschobenen Systemen bleiben ebenfalls dort.

Neue Systeme: in das Repo mit dem meisten Platz (Ziel: jedes Repo unter 700 MB Website). Die Zuordnung steht zentral in `shared/repos.js` (siehe unten) und in `CLAUDE.md`.

## Warum das funktioniert

Alle vier Seiten liegen unter derselben Adresse `einmoritz-spec.github.io`. Browser-Speicher (localStorage, IndexedDB) gilt pro Adresse, nicht pro Pfad. Charakterbögen, hochgeladene PDFs, Notizen und Einstellungen sind deshalb in allen Teilen gleich sichtbar. Gilt nur ohne eigene Domain (es gibt keine `CNAME`).

## Bauschritte

1. **Zentrale Zuordnung:** `shared/repos.js` mit einer Tabelle System-Ordner → Repo und einer Funktion `systemUrl(ordner)`, die die volle Adresse liefert (`/Spielleitertool-2/cosmere/`). Alle Stellen, die auf Systeme verlinken, nutzen nur noch diese Funktion:
   - Setting-Dropdown (`toolmenu.js`, `js/ui/topbar.js` `TOOL_PATHS`)
   - Übersicht (`start/systeme.js`)
   - Querverweise zwischen Systemen (z. B. Vaesen → City of Mist, Household → Legend in the Mist)
2. **Gemeinsamen Code absolut einbinden:** In den verschobenen Ordnern werden `../shared/`, `../bookviewer/`, `../icons/`, `../assets/`, `../js/`, `../css/` zu `/Spielleitertool/shared/` usw. Der gemeinsame Code liegt nur einmal im Haupt-Repo.
3. **Ordner verschieben:** Jeden System-Ordner unverändert (gleicher Ordnername) ins neue Repo kopieren und im Haupt-Repo löschen. Die neuen Repos starten ohne alten Verlauf.
4. **Veröffentlichen:** Jedes neue Repo bekommt dieselbe Pages-Workflow-Datei (`.github/workflows/pages.yml`), eine leere `.nojekyll` und eine kurze `index.html`, die auf die Übersicht im Haupt-Repo weiterleitet.
5. **Offline/installierte App:** Jedes neue Repo bekommt ein eigenes kleines `sw.js`, das seine Dateien zwischenspeichert. `manifest.webmanifest` im Haupt-Repo bekommt `"scope": "/"`, damit der Wechsel in ein anderes Repo in der installierten App bleibt. Prüfen; falls doch eine Browser-Leiste erscheint, notieren.
6. **Windows-exe:** `desktop/build-windows.sh` holt alle vier Repos und legt sie nebeneinander ab (`/Spielleitertool/`, `/Spielleitertool-2/` …). Der lokale Server in `desktop/main.js` liefert dieses Verzeichnis aus und startet `/Spielleitertool/`. So stimmen die absoluten Pfade wie auf der Website.
7. **Prüfen:** Lokaler Server mit derselben Ordnerstruktur wie Pages; jedes System über Dropdown und Übersicht öffnen, Bilder, Bücher (PDF-Knopf), Bögen, Galerie, Querverweise testen; Screenshots; keine Fehler in der Konsole. Danach Größen der vier Websites messen.
8. **Haupt-Repo verkleinern:** Nach dem Umzug den Verlauf des Haupt-Repos noch einmal auf die letzten Commits kürzen, sonst bleiben die verschobenen Bilder dort im alten Verlauf.
9. **CLAUDE.md** und README um die Repo-Zuordnung und die Regel „neue Systeme in das Repo mit dem meisten Platz“ ergänzen.

## Was Moritz tun muss

- Drei **öffentliche, leere** Repos anlegen: `Spielleitertool-2`, `Spielleitertool-3`, `Spielleitertool-4` (ohne README, ohne .gitignore, ohne Lizenz).
- In jedem Repo unter Settings → Pages bei „Source“ **GitHub Actions** wählen (geht auch nach dem ersten Push).
- Optional die Beschreibung setzen, damit man die Repos wiederfindet, z. B. „Spielleitertool – Cosmere, Daggerheart“.
