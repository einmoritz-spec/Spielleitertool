#!/usr/bin/env python3
"""Slayers – Buchschriften aus den PDFs ziehen, Teil-Sets vereinigen, deutsche Zeichen ergänzen.

Aufruf:  python3 -I build_fonts.py <zielordner> <Corebook.pdf> [<Almanac.pdf> …]

Ergebnis (WOFF2):
  sl-rocks.woff2       Chinese Rocks – große Titel (Klassen, Monster, Bezirke). Teil-Set: fehlende
                       Großbuchstaben J/Q/Z werden aus den Kleinbuchstaben übernommen (die Schrift hat
                       nur Versalien in zwei Varianten), Ä/Ö/Ü aus Grundbuchstabe + zwei Punkte.
                       Fehlende Ziffern/X/Satzzeichen kommen aus der Ersatzschrift (Bebas Neue, CSS).
  sl-john-r.woff2      Big John PRO Regular – Etiketten, Leisten, Werte
  sl-john-b.woff2      Big John PRO Bold
  sl-john-l.woff2      Big John PRO Light – Kolumnentitel
Lesetext: Abhaya Libre (frei, OFL) kommt aus @fontsource/abhaya-libre.
Benötigt: pymupdf, fonttools, brotli
"""
import sys, io
import pymupdf
from fontTools.cffLib import CFFFontSet
from fontTools.ttLib import TTFont
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.agl import toUnicode

FONTS = {'ChineseRocksRg-Regular': 'sl-rocks', 'BigJohnPRO-Regular': 'sl-john-r',
         'BigJohnPRO-Bold': 'sl-john-b', 'BigJohnPRO-Light': 'sl-john-l'}


def collect(pdfs):
    """Je Schrift: Glyphname -> (Charstring, Breite) aus allen Teil-Sets aller PDFs."""
    out = {k: {} for k in FONTS}
    for fn in pdfs:
        doc = pymupdf.open(fn); seen = set()
        for p in doc:
            for f in p.get_fonts():
                base = f[3].split('+')[-1]
                if f[0] in seen or base not in FONTS:
                    continue
                seen.add(f[0])
                _, ext, _, buf = doc.extract_font(f[0])
                if ext != 'cff' or not buf:
                    continue
                cf = CFFFontSet(); cf.decompile(io.BytesIO(buf), None)
                top = cf[cf.fontNames[0]]; cs = top.CharStrings
                for name in cs.keys():
                    if name == '.notdef' or name in out[base]:
                        continue
                    c = cs[name]; bp = BoundsPen(cs)
                    c.draw(bp)
                    if bp.bounds is None and name != 'space':
                        continue  # leerer Umriss im Teil-Set
                    out[base][name] = (cs, name, c.width)
    return out


def tt_glyph(cs, name, xform=None):
    pen = TTGlyphPen(None)
    target = Cu2QuPen(pen, 1.0, reverse_direction=True)
    if xform:
        target = TransformPen(target, xform)
    cs[name].draw(target)
    return pen.glyph()


def build(base, glyphs, out):
    order = ['.notdef']; gl = {'.notdef': TTGlyphPen(None).glyph()}; adv = {'.notdef': 500}; cmap = {}

    def add(name, g, w, cp):
        order.append(name); gl[name] = g; adv[name] = w; cmap[cp] = name

    for name, (cs, n, w) in glyphs.items():
        u = toUnicode(name)
        if len(u) != 1:
            continue
        add(name, tt_glyph(cs, n), w, ord(u))
    # Versalien aus Kleinbuchstaben ergänzen (Chinese Rocks: beide Fälle sind Versalien)
    for up in 'ABCDEFGHIJKLMNOPQRSTUVWXYZ':
        lo = up.lower()
        if ord(up) not in cmap and lo in glyphs:
            cs, n, w = glyphs[lo]; add(up + '.alt', tt_glyph(cs, n), w, ord(up))
        if ord(lo) not in cmap and up in glyphs:
            cs, n, w = glyphs[up]; add(lo + '.alt', tt_glyph(cs, n), w, ord(lo))
    # Umlaute: Grundbuchstabe + zwei Punkte (aus dem Punkt-Glyph)
    if 'period' in glyphs:
        dcs, dn, _ = glyphs['period']; bp = BoundsPen(dcs); dcs[dn].draw(bp)
        dx0, dy0, dx1, dy1 = bp.bounds; dw = dx1 - dx0; dh = dy1 - dy0
        for b, ch in (('A', 'Ä'), ('O', 'Ö'), ('U', 'Ü'), ('a', 'ä'), ('o', 'ö'), ('u', 'ü')):
            src = glyphs.get(b) or glyphs.get(b.swapcase())
            if ord(ch) in cmap or not src:
                continue
            cs, n, w = src; bp = BoundsPen(cs); cs[n].draw(bp)
            x0, y0, x1, y1 = bp.bounds
            pen = TTGlyphPen(None); cs[n].draw(Cu2QuPen(pen, 1.0, reverse_direction=True))
            s = 0.8; top = y1 + dh * 0.35; cx = (x0 + x1) / 2; gap = max(dw * 0.75, (x1 - x0) * 0.2)
            for x in (cx - gap - dw * s / 2, cx + gap - dw * s / 2):
                dcs[dn].draw(TransformPen(Cu2QuPen(pen, 1.0, reverse_direction=True),
                                          (s, 0, 0, s, x - dx0 * s, top - dy0 * s)))
            add('uni%04X' % ord(ch), pen.glyph(), w, ord(ch))
        # Ô/ô: Grundbuchstabe + gezeichneter Zirkumflex (Little Khôi)
        for b, ch in (('O', 'Ô'), ('o', 'ô')):
            src = glyphs.get(b) or glyphs.get(b.swapcase())
            if ord(ch) in cmap or not src:
                continue
            cs, n, w = src; bp = BoundsPen(cs); cs[n].draw(bp)
            x0, y0, x1, y1 = bp.bounds
            pen = TTGlyphPen(None); cs[n].draw(Cu2QuPen(pen, 1.0, reverse_direction=True))
            cx = (x0 + x1) / 2; a = (x1 - x0) * 0.32; t = max(dw * 0.9, 40); top = y1 + dh * 0.3; h = a * 0.75
            pen.moveTo((cx - a, top)); pen.lineTo((cx, top + h)); pen.lineTo((cx + a, top))
            pen.lineTo((cx + a - t, top)); pen.lineTo((cx, top + h - t * 0.8)); pen.lineTo((cx - a + t, top)); pen.closePath()
            add('uni%04X' % ord(ch), pen.glyph(), w, ord(ch))
        # Ó/ó: Grundbuchstabe + gezeichneter Akut (Little Khói)
        for b, ch in (('O', 'Ó'), ('o', 'ó')):
            src = glyphs.get(b) or glyphs.get(b.swapcase())
            if ord(ch) in cmap or not src:
                continue
            cs, n, w = src; bp = BoundsPen(cs); cs[n].draw(bp)
            x0, y0, x1, y1 = bp.bounds
            pen = TTGlyphPen(None); cs[n].draw(Cu2QuPen(pen, 1.0, reverse_direction=True))
            cx = (x0 + x1) / 2; t = max(dw * 0.9, 40); top = y1 + dh * 0.3; h = (x1 - x0) * 0.26
            pen.moveTo((cx - t * 0.6, top)); pen.lineTo((cx + t * 0.5, top + h)); pen.lineTo((cx + t * 1.6, top + h)); pen.lineTo((cx + t * 0.4, top)); pen.closePath()
            add('uni%04X' % ord(ch), pen.glyph(), w, ord(ch))
        # ß = SS
        src = glyphs.get('S') or glyphs.get('s')
        if src and ord('ß') not in cmap:
            cs, n, w = src; pen = TTGlyphPen(None)
            cs[n].draw(Cu2QuPen(pen, 1.0, reverse_direction=True))
            cs[n].draw(TransformPen(Cu2QuPen(pen, 1.0, reverse_direction=True), (1, 0, 0, 1, w, 0)))
            add('germandbls', pen.glyph(), w * 2, ord('ß'))
    fb = FontBuilder(1000, isTTF=True)
    fb.setupGlyphOrder(order)
    fb.setupCharacterMap(cmap)
    fb.setupGlyf(gl)
    metrics = {}
    for n in order:
        g = gl[n]; g.recalcBounds(fb.font['glyf']) if hasattr(g, 'recalcBounds') else None
        metrics[n] = (int(round(adv[n])), getattr(g, 'xMin', 0))
    fb.setupHorizontalMetrics(metrics)
    fb.setupHorizontalHeader(ascent=800, descent=-200)
    fam = out
    fb.setupNameTable({'familyName': fam, 'styleName': 'Regular'})
    fb.setupOS2(sTypoAscender=800, sTypoDescender=-200, usWinAscent=900, usWinDescent=250)
    fb.setupPost()
    fb.font.flavor = 'woff2'
    return fb.font, cmap


def main(dest, *pdfs):
    allg = collect(pdfs)
    for base, fn in FONTS.items():
        font, cmap = build(base, allg[base], fn)
        font.save(f'{dest}/{fn}.woff2')
        miss = [c for c in 'ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜÔÓß0123456789:-' if ord(c) not in cmap]
        print(f'{fn}.woff2  Zeichen: {len(cmap)}  fehlt: {"".join(miss) or "–"}')


if __name__ == '__main__':
    main(*sys.argv[1:])
