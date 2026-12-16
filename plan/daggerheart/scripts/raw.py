import pymupdf as f, io, sys
from PIL import Image
SRC='../../quellen/daggerheart/daggerheart-core.pdf'
d=f.open(SRC)
def pil(x):
    pix=f.Pixmap(d,x)
    if pix.colorspace and pix.colorspace.n==4: pix=f.Pixmap(f.csRGB,pix)
    if pix.alpha: pix=f.Pixmap(pix,0)
    return Image.open(io.BytesIO(pix.tobytes('png'))).convert('RGB')
def raw(p, outpre, minpx=300000, skip=(3000,2254)):
    res=[]
    for im in d[p-1].get_images(full=True):
        x,sm,w,h=im[0],im[1],im[2],im[3]
        if w*h<minpx or (w,h)==skip or (w==3000 and h in (2254,2255)): continue
        img=pil(x)
        if sm:
            m=f.Pixmap(d,sm); mi=Image.frombytes('L',(m.width,m.height),m.samples).resize(img.size)
            img=img.convert('RGBA'); img.putalpha(mi)
        fn=f'{outpre}_{x}_{w}x{h}.png'; img.save(fn); res.append(fn)
    return res
if __name__=='__main__':
    out=sys.argv[1]
    for a in sys.argv[2:]: print(a, raw(int(a), f'{out}/r{int(a):03d}'))
