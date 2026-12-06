"""Move real illustrations wrongly sorted into _design back to the main folder.
usage: python3 reclass.py <bookdir> [--dry]"""
import sys, os, json, colorsys, re
import numpy as np
from PIL import Image
d = sys.argv[1]; dry = "--dry" in sys.argv
inv = json.load(open(f"{d}/_inventar.json"))
def feats(path):
    im = Image.open(path).convert("RGBA"); im.thumbnail((256, 256))
    a = np.asarray(im).astype(float)
    al = a[..., 3] > 128
    cov = al.mean()
    rgb = a[..., :3][al]
    if len(rgb) == 0: return None
    mx, mn = rgb.max(1), rgb.min(1)
    sat = ((mx - mn) / (mx + 1)).mean()
    q = [tuple(x) for x in (rgb.astype(int) >> 5).tolist()]
    from collections import Counter
    cnt = Counter(q); bins = len(cnt)
    top2 = sum(c for _, c in cnt.most_common(2)) / len(q)
    g = np.asarray(im.convert("L")).astype(float)
    m = al[:, 1:] & al[:, :-1]
    edge = np.abs(np.diff(g, axis=1))[m].mean() if m.any() else 0
    lumstd = g[al].std()
    return dict(top2=top2, cov=cov, sat=sat, bins=bins, edge=edge, lumstd=lumstd, w=im.width, h=im.height)
moved = []
for e in inv:
    if not e.get("design_element") or len(e.get("seiten", [])) >= 3: continue
    p = os.path.join(d, e["datei"])
    if not os.path.exists(p): continue
    f = feats(p)
    if f is None: continue
    ar = max(f["w"], f["h"]) / max(1, min(f["w"], f["h"]))
    smoke = f["cov"] < 0.35 and f["sat"] < 0.1
    paint = (f["bins"] < 14 and f["lumstd"] < 40) or (f["bins"] < 30 and f["top2"] > 0.8)
    flat = f["edge"] < 2.5
    strip = ar > 3.2 and f["bins"] < 26
    drip = f["cov"] > 0.95 and f["lumstd"] > 75 and f["sat"] > 0.2 and f["bins"] < 30
    if smoke or paint or flat or strip or drip: continue
    moved.append((e, f))
for e, f in moved:
    old = os.path.join(d, e["datei"])
    base = os.path.basename(old)
    import unicodedata
    def sl(t, n):
        t = unicodedata.normalize("NFKD", t or "").encode("ascii", "ignore").decode().lower()
        w = [x for x in re.findall(r"[a-z0-9]+", t) if x not in {"the","a","an","of","and","to","in","on","for","with","by"}]
        return "-".join(w[:n])
    pre = re.match(r"^(.*?_S\d{3}(?:-\d{3})?)_", base).group(1)
    ext = base.rsplit(".", 1)[1]
    parts = [pre] + [x for x in (sl(e.get("kapitel"), 4), sl(e.get("ueberschrift"), 5)) if x]
    if f["sat"] < 0.06: parts.append("skizze")
    stem = "_".join(dict.fromkeys(parts)); k = 1
    while os.path.exists(os.path.join(d, f"{stem}_{k:02d}.{ext}")): k += 1
    new = f"{stem}_{k:02d}.{ext}"
    print("->", base, "=>", new, {k: round(v, 2) for k, v in f.items()})
    if not dry:
        os.rename(old, os.path.join(d, new))
        e["datei"] = new; e["design_element"] = False
if not dry:
    json.dump(inv, open(f"{d}/_inventar.json", "w"), ensure_ascii=False, indent=1)
print(len(moved), "moved")
