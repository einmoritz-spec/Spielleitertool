import pymupdf as f, sys
SRC='../../quellen/daggerheart/daggerheart-core.pdf'
d=f.open(SRC)
def clean(p):
    n=f.open(); n.insert_pdf(d,from_page=p-1,to_page=p-1); pg=n[0]
    pg.add_redact_annot(pg.rect)
    pg.apply_redactions(images=f.PDF_REDACT_IMAGE_NONE, graphics=f.PDF_REDACT_LINE_ART_NONE, text=f.PDF_REDACT_TEXT_REMOVE)
    return n,pg
def art(p,out,dpi=150,clip=None,minarea=20000):
    n,pg=clean(p); R=pg.rect; res=[]
    if clip: pg.get_pixmap(dpi=dpi,clip=f.Rect(clip)).save(out); return
    bs=[]
    for inf in pg.get_image_info():
        b=f.Rect(inf['bbox'])&R
        if b.width*b.height<minarea or b.width*b.height>0.85*R.width*R.height: continue
        bs.append(b)
    bs.sort(key=lambda b:-b.width*b.height)
    for i,b in enumerate(bs[:4]):
        o=out.replace('.jpg',f'_{i}.jpg'); pg.get_pixmap(dpi=dpi,clip=b).save(o); res.append((o,[round(x) for x in b]))
    return res
if __name__=='__main__':
    for a in sys.argv[1:]:
        p=int(a); print(art(p,f'/home/claude/dh/art/c{p:03d}.jpg'))
