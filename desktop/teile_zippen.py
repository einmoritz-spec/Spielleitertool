"""Packt einen Ordner in mehrere eigenständige ZIPs (je höchstens GRENZE MB Inhalt).
Teil 1 enthält immer das Programm (alles außer resources/app/www) und die Haupt-Website.
Aufruf: python3 teile_zippen.py <Ausgabeordner> <Ordnername> <Grenze in MB>"""
import os, sys, zipfile
out, name, grenze = sys.argv[1], sys.argv[2], int(sys.argv[3]) * 1024 * 1024
root = os.path.join(out, name)
www = os.path.join("resources", "app", "www")

def dateien(rel):
    basis = os.path.join(root, rel)
    if os.path.isfile(basis): return [(rel, os.path.getsize(basis))]
    r = []
    for d, _, fs in os.walk(basis):
        for f in fs:
            p = os.path.join(d, f); r.append((os.path.relpath(p, root), os.path.getsize(p)))
    return r

# Bausteine: Programm, dann je Website die Ordner einzeln (damit große Websites geteilt werden können)
programm = []
for e in sorted(os.listdir(root)):
    if e != "resources": programm += dateien(e)
for e in sorted(os.listdir(os.path.join(root, "resources"))):
    if e != "app": programm += dateien(os.path.join("resources", e))
for e in sorted(os.listdir(os.path.join(root, "resources", "app"))):
    if e != "www": programm += dateien(os.path.join("resources", "app", e))
bausteine = [("Programm", programm)]
for site in sorted(os.listdir(os.path.join(root, www))):
    for e in sorted(os.listdir(os.path.join(root, www, site))):
        bausteine.append((site + "/" + e, dateien(os.path.join(www, site, e))))

teile, akt, groesse = [], [], 0
for _, fs in bausteine:
    g = sum(s for _, s in fs)
    if akt and groesse + g > grenze:
        teile.append(akt); akt, groesse = [], 0
    akt += fs; groesse += g
if akt: teile.append(akt)

for i, fs in enumerate(teile, 1):
    z = os.path.join(out, f"{name}-Windows-Teil{i}-von-{len(teile)}.zip")
    with zipfile.ZipFile(z, "w", zipfile.ZIP_DEFLATED, compresslevel=6) as zf:
        for rel, _ in fs:
            p = os.path.join(root, rel)
            ext = os.path.splitext(rel)[1].lower()
            art = zipfile.ZIP_STORED if ext in (".webp", ".jpg", ".jpeg", ".png", ".mp3", ".mp4", ".pdf", ".woff2") else zipfile.ZIP_DEFLATED
            zf.write(p, os.path.join(name, rel), compress_type=art)
    print(os.path.basename(z), round(os.path.getsize(z) / 1048576), "MB")
