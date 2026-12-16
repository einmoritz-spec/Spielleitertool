# Spielleitertool – Hinweise für Claude

Statische PWA (reines HTML/CSS/JS, kein Build), veröffentlicht über GitHub Pages. Jedes Rollenspielsystem liegt in einem eigenen Ordner (`heart/`, `tftl/`, `pico/`, `spire/` …) mit eigener `index.html`.

## Aufteilung auf vier Repos (seit 16. Dez. 2026)
GitHub Pages erlaubt höchstens 1 GB pro Website. Die System-Ordner sind deshalb verteilt; **`repos.json`** sagt, welcher Ordner wo liegt:
- **Spielleitertool** (dieses Repo): gemeinsamer Code (`shared/`, `js/`, `css/`, `assets/`, `bookviewer/`, `icons/`, `creator/`, `toolmenu.js`, `sw.js`, `manifest.webmanifest`), Übersicht `start/`, Wake/Legend in the Mist, City of Mist, Local Legends, Nights, Otherscape, Discworld, Eat the Reich, Mausritter, Slayers, außerdem `plan/`, `quellen/`, `tools/`, `desktop/`.
- **Spielleitertool-2**: Cosmere, Daggerheart · **Spielleitertool-3**: Household, Triangle Agency · **Spielleitertool-4**: Vaesen, Dragonbane, Savage Worlds, TftL, Broken Compass, Wildsea, Spire, Heart, Into the Odd, Cairn, Slugblaster, Pico, Mörk Borg mit allen Ablegern.
- Arbeit an einem System dort machen, wo sein Ordner liegt (Repo mit `add_repo` holen). Pläne bleiben hier in `plan/`.
- **Neue Systeme** in das Repo mit dem meisten Platz legen (jede Website unter ~700 MB halten; `tools/seite_bauen.py` zeigt die Größe) und in `repos.json` eintragen.
- Gemeinsamer Code darf keine Dateien aus System-Ordnern laden (die gibt es in den anderen Websites nicht). Logos usw., die Dropdown, Ladeschirm oder Übersicht brauchen, liegen unter `assets/systeme/<system>/…`.
- Links zwischen Systemen bleiben relativ (`../vaesen/`): Beim Veröffentlichen baut `tools/seite_bauen.py` für fremde Ordner Weiterleitungen und eine `404.html`. Alle Websites liegen unter `einmoritz-spec.github.io`, teilen sich also den Browser-Speicher.
- Teil-Repos übernehmen Änderungen am gemeinsamen Code beim nächsten stündlichen Lauf (oder sofort über „Run workflow“ in deren Actions).
- Testen: Teil-Repos neben dieses Repo klonen, alle vier mit `tools/seite_bauen.py` nach `/tmp/web/<Repo>/` bauen, in `/tmp/web` einen Server starten (`file://` geht für Systeme aus Teil-Repos nicht).

## Wenn Moritz ein PDF schickt und „System X anlegen“ oder „System X ausbauen“ sagt
Lies zuerst **`plan/SYSTEM_EINBAU.md`** und arbeite den Ablauf dort Schritt für Schritt ab. Er enthält die Checkliste, die Vorlagen und die gemeinsamen Bausteine. Gibt es schon einen Einzelplan (`plan/<SYSTEM>_PLAN.md`), lies ihn ebenfalls.
Für Charakterbögen im Original-Look (Mist Engine: Otherscape/City of Mist als Vorbild, jetzt Legend in the Mist) lies **`plan/MIST_BOGEN_ORIGINALLOOK.md`**.

## Immer gültig
- Antworten auf Deutsch; alle Inhalte im Tool komplett auf Deutsch.
- Commits ohne `Co-Authored-By`- und `Claude-Session`-Zeilen.
- Vor jedem Push: `const VERSION` in `sw.js` um eins erhöhen. Neue Dateien, die offline gebraucht werden, in `FILES` von `sw.js` eintragen – auch für Systeme aus den Teil-Repos (jede Website bekommt beim Bauen nur ihre Einträge).
- Vor dem Push `git fetch` + `git rebase origin/main` – Moritz arbeitet oft parallel in anderen Sitzungen. Bei Konflikt in `sw.js` die höhere Version nehmen und +1.
- Jede sichtbare Änderung selbst per Screenshot prüfen (Playwright + Chrome, `file://…/index.html#route`, Seitenleiste auch eingeklappt) und den Screenshot mitschicken.
- `quellen/` (PDFs, Rohtexte, Bild-ZIPs) und `plan/` werden nicht veröffentlicht.
