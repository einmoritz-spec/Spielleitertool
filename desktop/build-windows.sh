#!/usr/bin/env bash
# Baut die Windows-Fassung (portabler Ordner + ZIP). Aufruf aus dem Repo-Stamm: bash desktop/build-windows.sh
# Teil-Repos (Spielleitertool-2 …) werden neben diesem Ordner gesucht, sonst geholt.
# Braucht Node/npm und Internet (lädt Electron für Windows einmalig). Ergebnis: build/Spielleitertool-Windows.zip
set -euo pipefail
REPO="$(cd "$(dirname "$0")/.." && pwd)"
OUT="${BUILD_DIR:-$REPO/build}"; WORK="$OUT/work"; APP="$OUT/Spielleitertool"
rm -rf "$OUT"; mkdir -p "$WORK"
( cd "$WORK" && npm init -y >/dev/null && npm_config_platform=win32 npm_config_arch=x64 npm i electron@33 --no-audit --no-fund >/dev/null )
cp -r "$WORK/node_modules/electron/dist" "$APP"
mv "$APP/electron.exe" "$APP/Spielleitertool.exe"
rm -rf "$APP/resources/default_app.asar"
mkdir -p "$APP/resources/app/www"
cp "$REPO/desktop/package.json" "$REPO/desktop/main.js" "$APP/resources/app/"
# Website wie auf GitHub Pages zusammensetzen: Haupt-Repo + Teil-Repos nebeneinander (/Spielleitertool/, /Spielleitertool-2/ …)
python3 "$REPO/tools/seite_bauen.py" --haupt "$REPO" --out "$APP/resources/app/www/Spielleitertool"
for T in $(python3 -c "import json,sys;c=json.load(open(sys.argv[1]));print(' '.join(r for r in c['systeme'] if r!=c['haupt']))" "$REPO/repos.json"); do
  QUELLE="$(dirname "$REPO")/$(echo "$T" | tr 'A-Z' 'a-z')"
  if [ ! -d "$QUELLE" ]; then QUELLE="$WORK/$T"; git clone -q --depth 1 "https://github.com/einmoritz-spec/$T" "$QUELLE"; fi
  python3 "$REPO/tools/seite_bauen.py" --haupt "$REPO" --teil "$QUELLE" --repo "$T" --out "$APP/resources/app/www/$T"
done
cat > "$APP/LIES-MICH.txt" <<'T'
Spielleitertool – Windows-Fassung (läuft offline, kein GitHub nötig)

Start: Doppelklick auf Spielleitertool.exe  (Windows meldet beim ersten Mal evtl. "Der Computer wurde geschützt" -> "Weitere Informationen" -> "Trotzdem ausführen").
Ordner an einen beliebigen Platz entpacken, z. B. C:\Spiele\Spielleitertool. Eine Desktop-Verknüpfung: Rechtsklick auf die .exe -> Senden an -> Desktop.
Eigene Daten (Notizen, geladene PDFs) liegen im Benutzerprofil (%APPDATA%\Erzähler-Tafel) und bleiben bei Updates erhalten, wenn du nur den Ordner austauschst.
Die App startet im Vollbild (ohne Titelleiste). F11 schaltet Vollbild ein/aus. Zoom: Strg + Mausrad oder Strg +/-.
T
( cd "$OUT" && rm -rf work )
# In Teil-ZIPs unter 450 MB aufteilen (Upload-Grenzen). Jedes Teil enthält den Ordner "Spielleitertool\";
# alle Teile in denselben Zielordner entpacken, dann ergänzen sie sich zur vollständigen App.
python3 "$REPO/desktop/teile_zippen.py" "$OUT" Spielleitertool 450
ls -la "$OUT"/*.zip
