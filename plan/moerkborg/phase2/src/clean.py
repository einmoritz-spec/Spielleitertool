import pymupdf as f, sys
H='/mnt/user-data/uploads/Mörk_Borg___Zusatz___Cult_Heretic__EN_.pdf';F='/mnt/user-data/uploads/Mörk_Borg___Zusatz___Cult_Feretory__EN_.pdf'
def clean(pdf,p,out,dpi=150,keep=False,clip=None):
    d=f.open(pdf); pg=d[p-1]
    if not keep:
        for b in pg.get_text('dict')['blocks']:
            for l in b.get('lines',[]):
                for s in l['spans']:
                    if s['text'].strip(): pg.add_redact_annot(f.Rect(s['bbox']))
        pg.apply_redactions(images=f.PDF_REDACT_IMAGE_NONE, graphics=f.PDF_REDACT_LINE_ART_NONE)
    pg.get_pixmap(dpi=dpi,clip=clip).save(out)
clean(H,13,'img/songbird_bild.png',keep=True)
clean(H,12,'img/songbird_seite.png')
clean(H,12,'img/siegel.png',dpi=200,keep=True,clip=f.Rect(300,20,410,130))
clean(H,20,'img/friedhof_l.png'); clean(H,21,'img/friedhof_r.png')
clean(H,62,'img/bitor_l.png'); clean(H,63,'img/bitor_r.png')
clean(H,64,'img/nurse.png')
clean(F,6,'img/reise_karte.png')
clean(F,15,'img/sarkash.png')
clean(F,14,'img/tveland.png')
