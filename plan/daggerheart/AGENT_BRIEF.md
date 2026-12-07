# Daggerheart – Arbeitsanweisung für Bau-Agenten

Lies vor dem Start vollständig: `CLAUDE.md`, `plan/SYSTEM_EINBAU.md`, `plan/DAGGERHEART_PLAN.md`, `plan/daggerheart/BEGRIFFE.md`.
Schau dir die Entwürfe an (`plan/daggerheart/mockups/*.jpg` und den Quelltext `mockups/src/*.html`, `dh.css`) – **die Umsetzung muss den Entwürfen genau entsprechen** (Moritz' Regel). Gelbe `.anm`-Notizen sind nur Erklärungen, nicht einbauen.

## Quellen und Hilfsmittel
- PDF: `quellen/daggerheart/daggerheart-core.pdf` (427 S., **Buchseite = PDF-Seite − 1**). Text mit pymupdf (`import pymupdf`) – Python immer mit `-I` starten, wenn es das PDF liest.
- Schriften (fertig): `plan/daggerheart/mockups/src/fonts/` → nach `daggerheart/fonts/` kopieren. Fehlendes ß/„ per Fallback Figtree, oder `build_fonts.py` erweitern.
- Bilder: `plan/daggerheart/scripts/raw.py` (Bild + Maske direkt aus dem PDF), `clean.py` (Seite ohne Text rendern, Bereich ausschneiden). Schon vorbereitete Mockup-Bilder liegen in `mockups/src/img/` (Logo, Emblem, Wimpel, Domänensymbole, Klassenfiguren, Kapitelbilder, Rahmenbilder, Umschlag).
- Kartenseiten PDF 368–394: auf jeder Seite 3×3 Karten; **Reihe = Domäne** (368: Arkana/Klinge/Knochen, 369: Kodex/Anmut/Mitternacht, 370: Weisheit/Glanz/Mut, dann wiederholt je Stufe), Bild über `get_image_info(xrefs=True)`-Position (Bilder > 700 px breit) zuordnen. Gegnerbilder über die Handschrift-Beschriftung (Schrift `EllisHandRegular`) zuordnen.
- Gegner-Werteblöcke lassen sich per Regex lesen (`Difficulty` steht im Text als „Diffi  culty“ – vorher ersetzen; „ﬁ“-Ligaturen normalisieren).

## Feste Regeln (Moritz)
- Alles deutsch, Begriffe nur aus `BEGRIFFE.md` (neue dort ergänzen). Eigennamen bleiben. Nur Buchtext, nichts erfinden, nichts zusammenfassen.
- Kopfzeile: links nur Logo (Emblem + Wortmarke weiß), Reiter Charaktere · Regeln · Spielleitung · Gegner, Unterleiste mit kleiner Goldlinie am unteren Rand; rechts Symbolknöpfe (Galerie, Suche, i, Buch, Burger) ohne Rahmen mit kleinem grauem Hover-Hinweis. Startseite: Kopfzeile durchsichtig über dem Bild, Logo erst beim Überfahren, keine Reiter.
- Seitenangaben „S. 12“ nur in Detailansichten, dezent, in Lesekapiteln nur einmal oben; nie auf Startseite/Übersichtskarten.
- Keine Erklärtexte, kein Würfel-Tool, Notizen nur als Stift-Symbol.
- Buch-Kästen als echte Karten; Text nie abgeschnitten (Schrift nach Länge staffeln).
- Seitenleiste nach SYSTEM_EINBAU §3 (schmal, ‹ am ersten Eintrag, einklappbar, sticky).
- Tastenkürzel: ←/→ Unterleiste, ↑/↓ Seitenleiste, Strg+←/→ Reiter, Esc, h, f, m, <.
- Daten aufgeteilt (eine Datei pro Klasse/Domäne/Kapitel/Rang/Rahmen), Originalname als `en`.
- Viewport 1280, alle Bildschirmgrößen.

## Prüfen und Abgeben
- Jede Route mit Playwright (`/usr/bin/google-chrome`, `--allow-file-access-from-files`, 1280×800 und 1440×900) laden, auf `pageerror` achten, Screenshots ansehen und Lücken/Überlappungen/abgeschnittenes beheben. Seiten mit Seitenleiste auch eingeklappt prüfen.
- Die wichtigsten Screenshots nach `plan/daggerheart/shots/<etappe>-<seite>.jpg` legen.
- `sw.js`: `VERSION` +1, neue Dateien in `FILES`.
- Commit ohne Attributionszeilen. Push nur, wenn dein Auftrag es sagt: `git fetch origin main && git rebase origin/main` (bei Konflikt in sw.js höhere Version +1), dann `git -c push.negotiate=true push origin HEAD:main`.
- Am Ende kurz berichten: was fertig ist, welche Routen, was offen ist (ehrlich).
