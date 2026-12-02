from PIL import Image,ImageDraw,ImageFont,ImageFilter
import random
F='/tmp/fnt/ttf/'
def word(txt,font,size,sx=0.6,rot=-3,drips=True,seed=1,stroke=0):
    f=ImageFont.truetype(F+font,size)
    l,t,r,b=f.getbbox(txt,stroke_width=stroke)
    im=Image.new('L',(r-l+40,b-t+size),0); d=ImageDraw.Draw(im)
    d.text((20-l,10-t),txt,font=f,fill=255,stroke_width=stroke,stroke_fill=255)
    if drips:
        random.seed(seed)
        px=im.load(); w,h=im.size
        bottom=[max([y for y in range(h) if px[x,y]>128],default=-1) for x in range(w)]
        for x in range(2,w-2,max(3,int(size*0.12))):
            if bottom[x]>0 and random.random()<0.35:
                L=random.randint(int(size*0.08),int(size*0.38)); wd=random.randint(max(2,size//28),max(3,size//14))
                y0=bottom[x]-2
                d.rectangle([x-wd//2,y0,x+wd//2,y0+L],fill=255); d.ellipse([x-wd//2-1,y0+L-wd//2,x+wd//2+1,y0+L+wd//2+1],fill=255)
    im=im.resize((int(im.width*sx),im.height),Image.LANCZOS).rotate(rot,expand=True,resample=Image.BICUBIC)
    return im.point(lambda v:255 if v>110 else 0)
if __name__=='__main__':
    orig=Image.open('/tmp/bg/pr.png').convert('L')
    rows=[orig]
    for fnt,sx,st in [('permanent-marker-latin-400-normal.ttf',0.55,0),('rock-salt-latin-400-normal.ttf',0.6,3),('caveat-brush-latin-400-normal.ttf',0.62,0),('rubik-wet-paint-latin-400-normal.ttf',0.5,0)]:
        rows.append(Image.eval(word('STÄRKE',fnt,120,sx=sx,stroke=st),lambda v:255-v))
    W=max(r.width for r in rows);Ht=sum(r.height for r in rows)
    out=Image.new('L',(W,Ht),255);y=0
    for r in rows: out.paste(r,(0,y)); y+=r.height
    out.save('/tmp/bg/handprobe.png')
