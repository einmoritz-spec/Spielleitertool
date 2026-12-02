#!/usr/bin/env python3
"""Textblöcke einer Doppelseite (Adventures for Mörk Borg) mit Lage, Schrift, Größe, Farbe, Drehung, **fett**.
Aufruf: python3 -I extract_blocks.py <pdf> <linke PDF-Seite (1-basiert)> <ausgabe.json> [clean.png dpi]"""
import sys, json, math, re
import pymupdf as f
pdf, links, out = sys.argv[1], int(sys.argv[2]), sys.argv[3]
d = f.open(pdf); B = []
for k, pi in enumerate((links - 1, links)):
    p = d[pi]; ox = 595.28 * k
    for b in p.get_text("dict")["blocks"]:
        if "lines" not in b: continue
        zeilen = []; fonts = {}
        for l in b["lines"]:
            t = ""
            for s in l["spans"]:
                x = s["text"]
                if not x.strip(): t += x; continue
                fonts[(s["font"], round(s["size"], 1), "#%06x" % s["color"])] = fonts.get((s["font"], round(s["size"], 1), "#%06x" % s["color"]), 0) + len(x)
                bold = "Bold" in s["font"] or "Black" in s["font"] or s["flags"] & 16
                t += ("**" + x.strip() + "** ") if bold else x
            zeilen.append(re.sub(r"\s+", " ", t).strip())
        txt = " / ".join(z for z in zeilen if z)
        if not txt: continue
        fo = max(fonts, key=fonts.get) if fonts else ("?", 0, "#000000")
        dx, dy = b["lines"][0]["dir"]; rot = round(math.degrees(math.atan2(dy, dx)), 1)
        x0, y0, x1, y1 = b["bbox"]
        B.append({"x": round(x0 + ox, 1), "y": round(y0, 1), "w": round(x1 - x0, 1), "h": round(y1 - y0, 1), "font": fo[0], "fs": fo[1], "c": fo[2], "rot": rot, "t": txt})
json.dump(B, open(out, "w"), ensure_ascii=False, indent=0)
for i, b in enumerate(B): print(i, b["x"], b["y"], b["w"], b["h"], b["font"][:16], b["fs"], b["c"], ("rot%s" % b["rot"]) if b["rot"] else "", "|", b["t"][:150])
if len(sys.argv) > 4:
    for k, pi in enumerate((links - 1, links)):
        p = d[pi]
        for b in p.get_text("dict")["blocks"]:
            for l in b.get("lines", []):
                for s in l["spans"]: p.add_redact_annot(f.Rect(s["bbox"]))
        p.apply_redactions(images=f.PDF_REDACT_IMAGE_NONE, graphics=f.PDF_REDACT_LINE_ART_NONE, text=f.PDF_REDACT_TEXT_REMOVE)
        p.get_pixmap(dpi=int(sys.argv[5])).save(sys.argv[4].replace(".png", "_%d.png" % k))
