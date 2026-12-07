# Daggerheart – Routen und Datenformate (für die nächsten Etappen)

## Routen (Hash)
| Route | Bedeutung |
|---|---|
| `#start` | Startseite |
| `#ch/<unter>[/<id>]` | Charaktere: `erschaffung`, `klassen`, `abstammungen`, `gemeinschaften`, `domaenen`, `ausruestung`, `beute`, `aufstieg`, `bogen`. `<id>` = Klasse (`barde, druide, hueter, waldlaeufer, schurke, seraph, zauberer, krieger, magier`; `hueter` = Wächter), Domäne (`arkana, klinge, knochen, kodex, anmut, mitternacht, weisheit, glanz, mut`), Abstammung/Gemeinschaft (Dateinamen-Slug) |
| `#re/<unter>` | Regeln: `einfuehrung, spielablauf, wuerfe, kampf, zustaende, reichweite, ruhe, beispiel` |
| `#sl/<unter>` | Spielleitung: `grundsaetze, zuege, schwierigkeit, countdowns, nsc, optional, sessionzero, sitzung, kampagne` |
| `#ge/<unter>[/<id>]` | Gegner: `gegner, umgebungen, kampfleitfaden, typen, improvisieren` |
| `#kr/<rahmen>/<abschnitt>` | Kampagnenrahmen. `<rahmen>`: `welkwald, fuenf-banner, bestienfest, umbra, motherboard, koloss`. `<abschnitt>`: `ueberblick, gemeinschaften, abstammungen, klassen, grundsaetze, besonderheiten, ausloeser, mechanik, sessionzero, karte` |

Unbekannte/nicht gebaute Routen zeigen eine Platzhalterseite (nur der Bereichsname). Navigation, Klassen, Domänen und Rahmen stehen in `daggerheart/js/data/nav.js` (`DH_NAV`, `DH_KLASSEN`, `DH_DOMAENEN`, `DH_RAHMEN`, `DH_RAHMEN_ABS`, `DH_BUECHER`).

## Ansichten registrieren (eine Datei pro Etappe/Bereich)
```js
DH.view("ch/klassen", function(args){ return "<div>…HTML…</div>"; });   // Schlüssel "<bereich>/<unter>"
DH.view("ch", fn);        // Fallback für alle Unterpunkte des Bereichs
DH.view("kr/ueberblick", fn);  // Rahmen: Schlüssel "kr/<abschnitt>", args = [rahmen, abschnitt, …]
```
`args` = Rest der Route nach `<bereich>/<unter>` (z. B. `["barde"]` bei `#ch/klassen/barde`; bei `kr`: `[rahmen, abschnitt]`). Die Datei per `<script>` in `daggerheart/index.html` **nach** `js/app.js` einbinden und in `sw.js` (`FILES`) eintragen. Nach dem Rendern ruft der Router `window.afterRender()` auf, falls vorhanden. Kopfzeile, Unterleiste (`<nav class="unter" data-unterleiste>`), Reiter und Tastenkürzel macht `app.js` selbst; Seitenleiste nach `plan/SYSTEM_EINBAU.md` §3 in der jeweiligen Ansicht bauen.

Hilfsfunktionen in `app.js`: `esc`, `md` (`**fett**`, `*kursiv*`), `UI(name)` → `img/ui/<name>.webp`, `go(hash)`, `openBook(buchseite)`, `pgl(buchseite)` (dezenter „S. 12“-Link; Buchseite = PDF-Seite − 1, der Versatz steckt in `DH_BUECHER`), `modal(html)`.

## Suche („f“)
In der eigenen Datei: `GSuche.add(function(add){ add(titel, bereich, "#ch/klassen/barde", daten); });` (siehe `js/suche.js`; `window.sucheOpen = GSuche.open` steht dort schon).

## Daten (Plan §9)
```
daggerheart/js/data/
  nav.js                         Navigation, Klassen, Domänen, Rahmen (fertig)
  galerie-buch.js, galerie-karten.js   Galerie-Listen (erzeugt von plan/daggerheart/scripts/bilder.py)
  klassen/<id>.js  …             je Klasse eine Datei (Etappe 3), Originalname als `en`
```
Jeder Eintrag trägt den englischen Originalnamen als `en` (Suche, Abgleich mit Karten). Seitenangaben immer als **Buchseite**.

## Bilder
- `img/ui/` – Oberfläche: `banner-<domäne-en>.webp`, `ico-<domäne-en>.webp` (arcana, blade, bone, codex, grace, midnight, sage, splendor, valor), `klasse-<id>.webp` (freigestellte Figuren), `kapitel-*.webp`, `rahmen-*.webp`, `emblem.webp`, `cover-wrap.webp`.
- `img/buch/full|thumb/<bereich>-<motiv>.webp` – Buchillustrationen (Galerie „Buch“; Zuordnung in `plan/daggerheart/BILDINVENTAR.csv`, Spalten `datei,pdf_seite,motiv_en,verwendung`). Skizzen sind auf Papierfarbe geflacht (`…-skizze`), Gegner `gegner-<name>`, Umgebungen `umgebung-<name>`, Rahmen `rahmen-<id>-<…>`.
- `img/karten/full|thumb/` – Kartenbilder (max. 600 px): Domänenkarten `karte-<deutscher-name>.webp` (189), Unterklassen `unterklasse-<name>-<grundlage|spezialisierung|meisterschaft>.webp` (54, die Bilder wiederholen sich je Stufe nicht zwingend), Abstammungen/Gemeinschaften `abstammung-<name>-karte.webp` / `gemeinschaft-<name>-karte.webp`. Domäne und Stufe je Karte stehen in der CSV (`verwendung`).
- Galerien: `Galerie.reg("daggerheart", {key:"buch"|"karten", …})`, Schlüssel `daggerheart` in `GALKEY` (`toolmenu.js`).
