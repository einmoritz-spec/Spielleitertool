"""Rebuild selected vector drawings of a PDF page into a new PDF and render transparent PNG.
python3 vecclip.py <pdf> <page1> x0 y0 x1 y1 <out.png> [maxfrac] [scale]"""
import sys, pymupdf as fitz
pdf, pno = sys.argv[1], int(sys.argv[2]) - 1
r = fitz.Rect(*map(float, sys.argv[3:7])); out = sys.argv[7]
maxfrac = float(sys.argv[8]) if len(sys.argv) > 8 else 0.97; scale = float(sys.argv[9]) if len(sys.argv) > 9 else 6
src = fitz.open(pdf)[pno]
doc = fitz.open(); pg = doc.new_page(width=r.width, height=r.height)
for d in src.get_drawings():
    dr = d["rect"]
    if not r.contains(dr): continue
    if dr.width * dr.height > maxfrac * r.width * r.height: continue
    if dr.width > 300 and abs(dr.width - dr.height) < 12 and d.get("fill") and (all(it[0] == "c" for it in d["items"]) or dr.width < 450): continue
    sh = pg.new_shape()
    for it in d["items"]:
        k = it[0]
        if k == "l": sh.draw_line(it[1] - r.tl, it[2] - r.tl)
        elif k == "c": sh.draw_bezier(it[1] - r.tl, it[2] - r.tl, it[3] - r.tl, it[4] - r.tl)
        elif k == "re": sh.draw_rect(it[1] - r.tl)
        elif k == "qu": sh.draw_quad(it[1] - r.tl)
    sh.finish(fill=d.get("fill"), color=d.get("color"), width=d.get("width") or 0, closePath=d.get("closePath", False),
              even_odd=d.get("even_odd", False), fill_opacity=d.get("fill_opacity") or 1, stroke_opacity=d.get("stroke_opacity") or 1,
              lineCap=max(d.get("lineCap") or (0,)) if isinstance(d.get("lineCap"), tuple) else (d.get("lineCap") or 0))
    sh.commit()
pix = pg.get_pixmap(matrix=fitz.Matrix(scale, scale), alpha=True)
pix.save(out); doc.save(out.replace(".png", ".pdf")); print(out, pix.width, pix.height)
