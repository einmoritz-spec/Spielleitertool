import pymupdf as fitz, os, json
from PIL import Image
doc=fitz.open("/home/claude/cos/src/sl-scenarios.pdf")
out="/home/claude/cos/out/stormlight/06_stormlight-scenarios"
for s in ["","/_seiten","/_cover"]: os.makedirs(out+s,exist_ok=True)
pages={}
for i in range(doc.page_count):
    p=doc[i].get_pixmap(dpi=300); im=Image.frombytes("RGB",(p.width,p.height),p.samples); pages[i+1]=im
    im.save(f"{out}/_seiten/sl-scenarios_S{i+1:03d}_seite.jpg",quality=88)
pages[1].save(f"{out}/_cover/sl-scenarios_cover-vorne_S001.jpg",quality=90)
pages[27].save(f"{out}/_cover/sl-scenarios_cover-hinten_S027.jpg",quality=90)
boxes=[
(7,(0,.045,1,.535),"a-spark-in-the-supplies_karte-1-galewillow"),
(8,(0,.49,1,1),"a-spark-in-the-supplies_schiff-szene"),
(9,(.55,.53,.93,.955),"great-herdazian-hog-heist_tashgarn"),
(10,(0,0,1,.465),"great-herdazian-hog-heist_karte-2-herdazian-farmstead"),
(11,(.495,.355,.95,.865),"great-herdazian-hog-heist_magnified-pig"),
(13,(0,0,1,1),"reverent-light_prawf-ganzseitig"),
(15,(0,.6,.47,.985),"stolen-masterpiece_fabrial-ring"),
(15,(.79,.435,.975,.525),"stolen-masterpiece_portraet-yretyn"),
(15,(.79,.655,.975,.745),"stolen-masterpiece_portraet-serli"),
(16,(0,.245,1,1),"stolen-masterpiece_investigative-web"),
(17,(.15,.715,1,.965),"stolen-masterpiece_chasing-the-beast"),
(18,(.315,.555,.43,.67),"found-in-the-dark_portraet-finder"),
(19,(.5,0,1,.495),"found-in-the-dark_the-finder"),
(22,(0,.53,1,1),"back-from-the-dead_karte-3-occupied-kholinar"),
(25,(0,.615,1,1),"cost-of-redemption_skybreaker-skirmish"),
]
inv=[]
for p,(a,b,c,d),name in boxes:
    im=pages[p]; W,H=im.size; cr=im.crop((round(a*W),round(b*H),round(c*W),round(d*H)))
    fn=f"sl-scenarios_S{p:03d}_{name}_01.jpg"; cr.save(f"{out}/{fn}",quality=92)
    inv.append(dict(datei=fn,buch="sl-scenarios",pdf_seite=p,seiten=[p],kapitel=name.split("_")[0],ueberschrift=name.split("_")[1],breite=cr.width,hoehe=cr.height,hinweis="aus gerastertem Seitenbild zugeschnitten",design_element=False))
for k in [1,27]:
    inv.append(dict(datei=f"_cover/sl-scenarios_cover-{'vorne' if k==1 else 'hinten'}_S{k:03d}.jpg",buch="sl-scenarios",pdf_seite=k,seiten=[k],kapitel="Cover",ueberschrift="",design_element=False))
json.dump(inv,open(out+"/_inventar.json","w"),indent=1,ensure_ascii=False)
