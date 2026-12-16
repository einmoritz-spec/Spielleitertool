"""Trägt alle Dateien unter slayers/ (+ Logo, Info) in FILES von sw.js ein und erhöht VERSION um 1."""
import os, re
R = os.path.join(os.path.dirname(__file__), '..', '..'); os.chdir(R)
L = ['assets/logos/slayers.webp', 'shared/info/slayers.js']
for d, _, fs in os.walk('slayers'):
    for f in sorted(fs): L.append(os.path.join(d, f).replace(os.sep, '/'))
s = open('sw.js').read()
s = re.sub(r'\n  "(slayers/[^"]*|assets/logos/slayers\.webp|shared/info/slayers\.js)",', '', s)
s = s.replace('\n  "slugblaster/index.html",', ''.join('\n  "%s",' % f for f in sorted(L)) + '\n  "slugblaster/index.html",', 1)
s = re.sub(r'const VERSION = "v(\d+)(\w*)";', lambda m: 'const VERSION = "v%d%s";' % (int(m.group(1)) + 1, m.group(2)), s, 1)
open('sw.js', 'w').write(s); print(len(L), 'Dateien,', re.search(r'const VERSION = "[^"]+"', s).group(0))
