#!/usr/bin/env python3
"""Cosmere – Schriften aus allen Buch-PDFs vereinigen (Teil-Sets) und als woff2 ausgeben.
python3 -I build_fonts.py <zielordner> <pdf> [<pdf> …]"""
import sys, os, importlib.util
here = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location("hb", os.path.join(here, "..", "heart", "build_fonts.py"))
hb = importlib.util.module_from_spec(spec); spec.loader.exec_module(hb)
FONTS = {"PlantinMTPro-Regular": "cos-plantin", "PlantinMTPro-Bold": "cos-plantin-bold", "PlantinMTPro-Italic": "cos-plantin-italic",
         "LaskiSans-Regular": "cos-laski", "LaskiSans-Bold": "cos-laski-bold", "LaskiSans-SemiBold": "cos-laski-semibold",
         "PenumbraSerifStd-Semibold": "cos-penumbra-serif", "PenumbraSansStd-Semibold": "cos-penumbra-sans",
         "CosmereDingbats-Regular": "cos-dingbats", "CosmereDingbats-Regular-SC700": "cos-dingbats-sc"}
out, pdfs = sys.argv[1], sys.argv[2:]
for base, fn in FONTS.items():
    cffs = sorted(hb.collect(pdfs, base), key=lambda c: -len(c.CharStrings.keys()))
    if not cffs: print("fehlt", base); continue
    g = {}
    for c in cffs:
        for n in c.CharStrings.keys():
            if n in g or ("." in n and n != ".notdef"): continue
            try:
                s = hb.Src(c, n)
                if s.bounds() or n == "space": g[n] = ([(s, None)], s.w)
            except Exception: pass
    # Umlaute/ß zusammensetzen: Grundbuchstabe + zwei Punkte (aus "period"), ß aus s+s
    dot = g.get("period")
    if not dot and "i" in g:   # Punkt aus dem i-Punkt gewinnen
        isrc = g["i"][0][0][0]; rp = hb.RecordingPen(); isrc.draw(rp)
        cont, cur = [], []
        for op, a in rp.value:
            cur.append((op, a))
            if op in ("closePath", "endPath"): cont.append(cur); cur = []
        if len(cont) >= 2:
            top = max(cont, key=lambda c: min(pt[1] for op, a in c for pt in a) if any(a for op, a in c) else -9e9)
            kp = hb.RecordingPen(); kp.value.extend(top)
            class D(hb.Rec):
                def bounds(self):
                    bp = hb.BoundsPen(None); self.rp.replay(bp); return bp.bounds
            dot = ([(D(kp), None)], 0)
    if not dot:   # künstlicher runder Punkt
        r = 46; k = 0.5523 * r; kp = hb.RecordingPen()
        kp.moveTo((r, 0)); kp.curveTo((r, k), (k, r), (0, r)); kp.curveTo((-k, r), (-r, k), (-r, 0))
        kp.curveTo((-r, -k), (-k, -r), (0, -r)); kp.curveTo((k, -r), (r, -k), (r, 0)); kp.closePath()
        class D(hb.Rec):
            def bounds(self):
                bp = hb.BoundsPen(None); self.rp.replay(bp); return bp.bounds
        dot = ([(D(kp), None)], 0)
    if dot:
        dsrc = dot[0][0][0]; db = dsrc.bounds()
        for base, name in (("A","Adieresis"),("O","Odieresis"),("U","Udieresis"),("a","adieresis"),("o","odieresis"),("u","udieresis")):
            if base not in g or name in g: continue
            bsrc = g[base][0][0][0]; bb = bsrc.bounds()
            if not bb or not db: continue
            sc = 0.85; dw = (db[2]-db[0])*sc; cx = (bb[0]+bb[2])/2
            gap = max(dw*0.9, (bb[2]-bb[0])*0.14)
            y = bb[3] + (60 if base.isupper() else 70) - db[1]*sc
            parts = [(bsrc, None)]
            for x in (cx - gap/2 - dw, cx + gap/2):
                parts.append((dsrc, (sc, 0, 0, sc, x - db[0]*sc, y)))
            g[name] = (parts, g[base][1])
    try: hb.build(g, fn.replace("-", " ").title(), f"{out}/{fn}.woff2")
    except Exception as e: print("fehler", base, e)
