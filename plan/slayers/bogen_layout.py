"""Erzeugt aus den Bogen-Seiten des Corebooks (PDF 92–95) je Klasse ein SVG nur mit den Formen (ohne Text)
und slayers/js/data/bogen-layout.js mit den Positionen aller Beschriftungen (pt, Seite 396×612).
Aufruf: python3 -I bogen_layout.py <Corebook.pdf> <slayers-Ordner>"""
import sys, json, fitz
pdf, ziel = sys.argv[1], sys.argv[2]
K = {91: 'klinge', 92: 'revolverheld', 93: 'arkanist', 94: 'taktiker'}
out = {}
for pn, k in K.items():
    d = fitz.open(pdf); p = d[pn]
    lab, par = [], []
    for b in p.get_text('dict')['blocks']:
        for l in b.get('lines', []):
            sp = l['spans']; t = ''.join(s['text'] for s in sp).strip()
            if not t: continue
            f = sp[0]['font']; x0, y0, x1, y1 = l['bbox']
            e = {'x': round(x0, 1), 'y': round(y0, 1), 'w': round(x1 - x0, 1), 'h': round(y1 - y0, 1), 's': round(sp[0]['size'], 1), 't': t,
                 'f': 'rocks' if 'Rocks' in f else ('john' if 'John' in f else 'abhaya'), 'b': int(any('Bold' in s['font'] for s in sp)), 'c': '#%06x' % sp[0]['color']}
            (par if e['f'] == 'abhaya' else lab).append(e)
            p.add_redact_annot(l['bbox'])
    p.apply_redactions(images=fitz.PDF_REDACT_IMAGE_NONE, graphics=0)
    svg = p.get_svg_image(text_as_path=True)
    open(f'{ziel}/img/bogen/{k}.svg', 'w').write(svg)
    eis, dunkel = [], []
    for x in p.get_drawings():
        c = x.get('fill'); r = x['rect']; R = [round(r.x0, 1), round(r.y0, 1), round(r.width, 1), round(r.height, 1)]
        if c and 0.8 < c[0] < 0.9 and c[2] > 0.9: eis.append(R)
        elif c and 0.2 < c[0] < 0.3 and 0.4 < c[2] < 0.5 and r.width > 8 and r.height > 8: dunkel.append(R)
    out[k] = {'lab': lab, 'par': par, 'eis': eis, 'dunkel': dunkel}
open(f'{ziel}/js/data/bogen-layout.js', 'w').write('/* Erzeugt mit plan/slayers/bogen_layout.py – Positionen der Bogen-Beschriftungen (pt) */\nwindow.SL = window.SL || {};\nSL.bogenLayout = ' + json.dumps(out, ensure_ascii=False) + ';\n')
print({k: (len(v['lab']), len(v['par']), len(v['eis'])) for k, v in out.items()})
