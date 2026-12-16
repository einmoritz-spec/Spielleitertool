import sys, os, json, numpy as np
from PIL import Image
d=sys.argv[1]; invp=f"{d}/_inventar.json"; inv=json.load(open(invp))
def h(p):
    im=Image.open(p).convert("RGBA"); bg=Image.new("RGBA",im.size,(255,255,255,255)); bg.alpha_composite(im)
    g=np.asarray(bg.convert("L").resize((17,16),Image.LANCZOS)).astype(int)
    return (g[:,1:]>g[:,:-1]).flatten(), im.size[0]*im.size[1]
items=[e for e in inv if not e.get("design_element") and not e["datei"].startswith("_") and os.path.exists(f"{d}/{e['datei']}")]
hs=[(e,)+h(f"{d}/{e['datei']}") for e in items]
removed=set()
for i in range(len(hs)):
    if hs[i][0]["datei"] in removed: continue
    for j in range(i+1,len(hs)):
        if hs[j][0]["datei"] in removed: continue
        if (hs[i][1]!=hs[j][1]).sum()<=12:
            # keep larger
            a,b=(hs[i],hs[j]) if hs[i][2]>=hs[j][2] else (hs[j],hs[i])
            removed.add(b[0]["datei"]); a[0].setdefault("auch_auf_seiten",[]).append(b[0]["pdf_seite"])
            print("dup", b[0]["datei"], "~", a[0]["datei"])
os.makedirs(f"/home/claude/cos/look/dups/{os.path.basename(d.rstrip('/'))}",exist_ok=True)
for f in removed: os.rename(f"{d}/{f}", f"/home/claude/cos/look/dups/{os.path.basename(d.rstrip('/'))}/{f}")
inv=[e for e in inv if e["datei"] not in removed]
json.dump(inv,open(invp,"w"),ensure_ascii=False,indent=1)
print(len(removed),"removed")
