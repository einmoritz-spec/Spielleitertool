import math, sys
from PIL import Image, ImageDraw, ImageFont
sys.path.insert(0,'/home/claude/mbtools'); from bogen_hand import word
F='/tmp/fnt/ttf/'
base=Image.open('/tmp/bg/ret.png').convert('RGB'); W,H=base.size; S=W/595.276
d=ImageDraw.Draw(base)
INK=(35,31,32); WH=(255,255,255)
def fnt(n,pt): return ImageFont.truetype(F+n,round(pt*S))
MONO='space-mono-latin-400-normal.ttf'; MONOB='space-mono-latin-700-normal.ttf'; FRAK='unifrakturcook-latin-700-normal.ttf'
def txt(x,base_y,t,f,pt,col=INK,anchor='ls',sp=0):
    F_=fnt(f,pt)
    if not sp: d.text((x*S,base_y*S),t,font=F_,fill=col,anchor=anchor); return
    cx=x*S
    for ch in t:
        d.text((cx,base_y*S),ch,font=F_,fill=col,anchor='ls'); cx+=F_.getlength(ch)+sp*S
# 1 Trefferpunkte – Bogen über dem Schädel
R=100.5; xc,yc=279.8,128.9; t="TREFFERPUNKTE"; step=5.25; n=len(t)
F_=fnt(MONOB,8)
for i,ch in enumerate(t):
    s=(i-(n-1)/2)*step; phi=s/R
    cx=xc+R*math.sin(phi); cy=yc-R*math.cos(phi)
    g=Image.new('RGBA',(80,80),(0,0,0,0)); ImageDraw.Draw(g).text((40,40),ch,font=F_,fill=INK+(255,),anchor='mm')
    g=g.rotate(-math.degrees(phi),resample=Image.BICUBIC)
    base.paste(g,(round(cx*S)-40,round(cy*S)-40),g)
txt(292.2,85.6,"Aktuell",MONO,8,anchor='rs'); txt(299.2,85.6,"Max",MONO,8)
# 2 Kästen links
txt(27.2,49.4,"Name",FRAK,12.2)
txt(31.2,77.6,"Beschreibung",MONO,8)
txt(33.4,195.7,"Klasse",MONOB,8)
# 3 rechts oben
txt(357.2,30.3,"Waffe",MONO,8); txt(358.9,69.1,"Waffe",MONO,8)
txt(355.6,111.0,"Rüstung",FRAK,9.7)
for cx in (527.2,543.1,558.9): txt(cx,107.4,str((527.2,543.1,558.9).index(cx)+1),MONO,7,anchor="ms")
for i,cx in enumerate((471.3,484.65,498.25,510.7,523.75,537.2)): txt(cx,393.0,str(i+1),MONO,7,anchor="ms")
for cx,w in ((526.7,"−W2"),(542.6,"−W4"),(558.5,"−W6")): txt(cx,118.0,w,MONO,6.6,anchor='ms')
txt(358.6,143.0,"Ausrüstung",FRAK,20.3,col=WH)
for i,z in enumerate(["Stärke + 8 Gegenstände, sonst","SG+2 auf Proben auf Geschick-","lichkeit und Stärke"]): txt(462.5,133.0+i*6.6,z,MONO,5.9,col=WH)
# 4 unten
txt(235.0,366.0,"Omen",FRAK,13.9); txt(387.5,389.0,"Silber",FRAK,13.9)
txt(466.6,381.4,"Heimsuchungen",MONO,8,col=WH)
txt(22.4,410.3,"Präsenz SG12, sonst −W2 TP und 1 Std. keine Mächte.",MONO,5.45,col=WH)
txt(351.6,409.2,"Max. Schaden, neu würfeln, −W6 Schaden, SG −4, kein Krit/Patzer",MONO,5.65,col=WH)
# 5 gemalte Wörter (Rock Salt, gestaucht, mit Tropfen) – Zielkästen in 1654er-Koordinaten
k=W/1654
def hand(t,box,rot,seed,sx=0.5,size=150,stroke=4,dr=True):
    im=word(t,'rock-salt-latin-400-normal.ttf',size,sx=sx,rot=rot,seed=seed,stroke=stroke,drips=dr)
    im=im.crop(im.getbbox())
    x0,y0,x1,y1=[v*k for v in box]; bw,bh=x1-x0,y1-y0
    s=min(bw/im.width,bh/im.height); im=im.resize((max(1,int(im.width*s)),max(1,int(im.height*s))),Image.LANCZOS)
    blk=Image.new('RGB',im.size,(18,18,18)); base.paste(blk,(int(x0+(bw-im.width)*0.15),int(y0+(bh-im.height)/2)),im)
hand("STÄRKE",(652,362,828,470),3,2)
hand("GESCHICK-",(648,484,806,542),2,3,sx=0.5,stroke=6); hand("LICHKEIT",(654,540,800,598),1,4,sx=0.5,stroke=6)
hand("PRÄSENZ",(640,620,818,742),2,5)
hand("ZÄHIGKEIT",(640,764,838,874),-9,6,stroke=5)
hand("MÄCHTE",(86,736,200,775),1,7,sx=0.62,stroke=4,dr=False)
hand("Präsenz + W4-mal am Tag",(214,744,404,772),-2,8,sx=0.62,stroke=1,dr=False,size=90)
base.save('/tmp/bg/bogen_de.png')
base.crop((int(560*k),int(330*k),int(1000*k),int(900*k))).save('/tmp/bg/z1.png')
base.crop((int(960*k),int(240*k),int(1654*k),int(360*k))).resize((1040,180)).save('/tmp/bg/z2.png')
base.resize((1654,1166),Image.LANCZOS).save('/tmp/bg/bogen_de_s.png')
