"""Trägt alle slayers/js/data/*.js als <script> in slayers/index.html ein (zwischen <!--DATEN--> … <!--/DATEN-->)."""
import os, re
R = os.path.join(os.path.dirname(__file__), '..', '..', 'slayers')
fs = sorted(f for f in os.listdir(os.path.join(R, 'js/data')) if f.endswith('.js') and f != 'galerie.js')
p = os.path.join(R, 'index.html'); s = open(p).read()
tags = '<!--DATEN-->\n' + ''.join('<script src="js/data/%s"></script>\n' % f for f in fs) + '<!--/DATEN-->'
s = re.sub(r'<!--DATEN-->(.*?<!--/DATEN-->)?', tags, s, count=1, flags=re.S)
open(p, 'w').write(s); print(len(fs), 'Datendateien')
