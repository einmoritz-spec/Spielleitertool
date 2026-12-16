#!/usr/bin/env python3
"""Slayers – alle großen Bilder aus einem PDF ziehen (mit Maske/Transparenz), als WebP speichern.
Aufruf: python3 -I extract_images.py <pdf> <zielordner> <präfix> [maxbreite]
Dateiname: <präfix>-p<PDF-Seite>-<xref>.webp"""
import sys, io, pymupdf
from PIL import Image
pdf, out, pre = sys.argv[1:4]; mx = int(sys.argv[4]) if len(sys.argv) > 4 else 1600
d = pymupdf.open(pdf); done = set()
for i, p in enumerate(d):
    for im in p.get_images(full=True):
        x, sm, w, h = im[0], im[1], im[2], im[3]
        if x in done or w * h < 40000: continue
        done.add(x)
        pix = pymupdf.Pixmap(d, x)
        if pix.n - pix.alpha >= 4: pix = pymupdf.Pixmap(pymupdf.csRGB, pix)
        if sm:
            mask = pymupdf.Pixmap(d, sm)
            try: pix = pymupdf.Pixmap(pix, mask)
            except Exception: pass
        img = Image.open(io.BytesIO(pix.tobytes('png')))
        img = img.convert('RGBA' if img.mode in ('RGBA', 'LA', 'P') else 'RGB')
        if img.width > mx: img = img.resize((mx, round(img.height * mx / img.width)), Image.LANCZOS)
        img.save(f'{out}/{pre}-p{i+1:03d}-{x}.webp', quality=82)
