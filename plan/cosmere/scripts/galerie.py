"""Extrahierte Bilder -> cosmere/img/gal/<buch>/{full,thumb}/*.webp + cosmere/js/data/bilder-<buch>.js"""
import sys, os, json, re
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
REPO="/home/claude/spielleitertool/cosmere"
BOOKS=[("sl-first-step","stormlight/01_the-first-step","The First Step",0,"cos_sl"),
("sl-welcome","stormlight/02_welcome-to-roshar","Welcome to Roshar",0,"cos_sl"),
("sl-handbook","stormlight/03_stormlight-handbook","Stormlight Handbook",4,"cos_sl"),
("sl-world-guide","stormlight/04_stormlight-world-guide","World Guide",4,"cos_sl"),
("sl-stonewalkers","stormlight/05_stonewalkers","Stonewalkers",3,"cos_sl"),
("sl-scenarios","stormlight/06_stormlight-scenarios","Scenarios",0,"cos_sl"),
("mb-handbook","mistborn/01_mistborn-handbook","Mistborn Handbook",3,"cos_mb"),
("mb-world-guide","mistborn/02_mistborn-world-guide","World Guide",3,"cos_mb"),
("mb-legacy","mistborn/03_mistborn-legacy","Legacy",3,"cos_mb")]
only=sys.argv[1:]
for slug,d,name,off,gk in BOOKS:
    if only and slug not in only: continue
    src="/home/claude/cos/out/"+d; inv=json.load(open(src+"/_inventar.json"))
    od=f"{REPO}/img/gal/{slug}"; os.makedirs(od+"/full",exist_ok=True); os.makedirs(od+"/thumb",exist_ok=True)
    items=[]
    inv=[e for e in inv if not e.get("design_element") and not e["datei"].startswith("_design") and not ("hinten" in e["datei"])]
    inv.sort(key=lambda e:(e["pdf_seite"], e["datei"].startswith("_cover")==False))
    for e in inv:
        p=src+"/"+e["datei"]
        if not os.path.exists(p): continue
        base=os.path.basename(p).rsplit(".",1)[0]
        nm=base.replace(slug+"_","").lower()
        nm=re.sub(r"_(chapter|part|appendix)-\d*-?","_",nm)
        nm=re.sub(r"[^a-z0-9]+","-",nm).strip("-")[:90]
        im=Image.open(p); tr=im.mode in("RGBA","LA","P")
        im=im.convert("RGBA" if tr else "RGB")
        if tr and im.getchannel("A").getextrema()[0]>=250: im=im.convert("RGB"); tr=False
        f=im.copy(); f.thumbnail((1500,1500)); f.save(f"{od}/full/{nm}.webp",quality=80,method=4)
        t=im.copy(); t.thumbnail((640,380)); t.save(f"{od}/thumb/{nm}.webp",quality=72,method=4)
        bs=e["pdf_seite"]-off
        items.append([nm,f.width,f.height,bs,1 if tr else 0])
    js=f'/* {name} – Bilder ({len(items)}): [datei, breite, höhe, buchseite, freigestellt] */\n'
    js+=f'(window.COS_BILDER = window.COS_BILDER || {{}})["{slug}"] = {json.dumps(items,ensure_ascii=False)};\n'
    js+=f'Galerie.reg("{gk}", {{key:"{slug}", name:"{name}", dir:"img/gal/{slug}/", items:COS_BILDER["{slug}"].map(function(b){{ return [b[0], b[1], b[2], b[3] > 0 ? "S. " + b[3] : ""]; }})}});\n'
    open(f"{REPO}/js/data/bilder-{slug}.js","w").write(js)
    print(slug,len(items))
