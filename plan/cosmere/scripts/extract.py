"""Extract all illustrations from a Cosmere PDF.
usage: python3 -I extract.py <slug> <outdir>
"""
import sys, os, re, json, collections, unicodedata
import pymupdf as fitz
from PIL import Image
import io

slug, outdir = sys.argv[1], sys.argv[2]
src = f"/home/claude/cos/src/{slug}.pdf"
doc = fitz.open(src)
os.makedirs(outdir, exist_ok=True)
os.makedirs(os.path.join(outdir, "_design"), exist_ok=True)

STOP = {"the","a","an","of","and","to","in","on","for","with","by","at","from"}

def slugify(s, maxw=6):
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
    s = s.lower().replace("’", "").replace("'", "")
    words = re.findall(r"[a-z0-9]+", s)
    words = [w for w in words if w not in STOP] or words
    return "-".join(words[:maxw])

# ---------- text helpers ----------
def page_text_info(page):
    d = page.get_text("dict")
    spans = []
    for b in d["blocks"]:
        if b.get("type") != 0: continue
        for l in b["lines"]:
            t = "".join(s["text"] for s in l["spans"]).strip()
            if not t: continue
            s0 = max(l["spans"], key=lambda s: len(s["text"].strip()))
            spans.append(dict(text=t, size=round(s0["size"],1), font=s0["font"],
                              bbox=fitz.Rect(l["bbox"])))
    return spans

# body size per book
sizes = collections.Counter()
for i in range(0, doc.page_count, max(1, doc.page_count // 40)):
    for s in page_text_info(doc[i]):
        sizes[s["size"]] += len(s["text"])
body = sizes.most_common(1)[0][0] if sizes else 10

ARTIST = re.compile(r"^[A-ZÀ-Ý’'\.\- ]{5,}(AND [A-ZÀ-Ý’'\.\- ]+)?$")

def is_noise(t):
    t2 = t.strip()
    if re.fullmatch(r"[\d\s\|]+", t2): return True
    if "Order #" in t2: return True
    return False

def chapter_of(page, spans):
    H = page.rect.height
    cands = [s for s in spans if (s["bbox"].y0 > H*0.92 or s["bbox"].y1 < H*0.06)
             and not is_noise(s["text"]) and len(s["text"]) > 3]
    if not cands: return ""
    t = max(cands, key=lambda s: len(s["text"]))["text"]
    t = re.sub(r"^\d+\s*|\s*\d+$", "", t)
    return t

def headings(spans):
    hs = [dict(s) for s in spans if (s["size"] >= body * 1.25 or (s["size"] >= body * 1.1 and "Bold" in s["font"]))
            and len(s["text"]) > 1 and not is_noise(s["text"]) and not ARTIST.match(s["text"])
            and not re.match(r"(Do you|Success|Failure|Gain|Page|Chapter \d+$)", s["text"])]
    # merge stacked lines of same style
    hs.sort(key=lambda h: (h["bbox"].y0, h["bbox"].x0))
    out = []
    for h in hs:
        if out and out[-1]["size"] == h["size"] and 0 <= h["bbox"].y0 - out[-1]["bbox"].y1 < h["size"] * 0.8 \
           and abs(out[-1]["bbox"].x0 - h["bbox"].x0) < 30:
            out[-1]["text"] += " " + h["text"]; out[-1]["bbox"] = out[-1]["bbox"] | h["bbox"]
        else: out.append(h)
    for h in out: h["text"] = re.sub(r"^Roleplaying\s+", "", h["text"])
    return out

def caption(spans, bbox):
    cx0, cx1 = bbox.x0 - 15, bbox.x1 + 15
    best = None
    for s in spans:
        b = s["bbox"]; t = s["text"]
        if ARTIST.match(t) or is_noise(t) or len(t) > 70 or len(t) < 3: continue
        c = (b.x0 + b.x1) / 2
        if not (cx0 <= c <= cx1): continue
        if b.width > bbox.width + 60: continue
        # directly below the image, or inside its lower part (labels on art)
        if bbox.y1 - 30 <= b.y0 <= bbox.y1 + 22:
            d = abs(b.y0 - bbox.y1)
            if best is None or d < best[0]: best = (d, t)
    return best[1] if best else ""

def label_for(page, spans, bbox):
    cap = caption(spans, bbox)
    if cap and len(cap.split()) <= 6: return cap
    hs = headings(spans)
    best = None
    # heading inside image area (e.g. names on portraits) or nearest above in same horizontal band
    for h in hs:
        hb = h["bbox"]
        horiz = min(hb.x1, bbox.x1) - max(hb.x0, bbox.x0) > -40
        if hb.y1 <= bbox.y1 + 5 and horiz:
            dist = max(0, bbox.y0 - hb.y1)
            if best is None or dist < best[0]:
                best = (dist, h["text"])
    if best is None and hs:
        best = (0, min(hs, key=lambda h: h["bbox"].y0)["text"])
    return best[1] if best else ""

def artist_for(spans, bbox):
    out = []
    for s in spans:
        if ARTIST.match(s["text"]) and len(s["text"]) < 60:
            r = fitz.Rect(bbox); r.x0 -= 30; r.y0 -= 30; r.x1 += 30; r.y1 += 30
            if r.intersects(s["bbox"]): out.append(s["text"].title())
    return ", ".join(out)

# ---------- gather placements ----------
place = collections.defaultdict(list)    # xref -> [(pno, bbox)]
info = {}
for pno in range(doc.page_count):
    p = doc[pno]
    for ii in p.get_image_info(xrefs=True):
        x = ii["xref"]
        if not x: continue
        bb = fitz.Rect(ii["bbox"])
        if bb.is_empty or bb.width < 3 or bb.height < 3: continue
        place[x].append((pno, bb))
        info[x] = (ii["width"], ii["height"])

def load_pix(x):
    try:
        pix = fitz.Pixmap(doc, x)
    except Exception:
        return None
    try:
        smask = doc.xref_get_key(x, "SMask")
        if smask[0] == "xref":
            sx = int(smask[1].split()[0])
            m = fitz.Pixmap(doc, sx)
            if m.width != pix.width or m.height != pix.height:
                mi = Image.frombytes("L", (m.width, m.height), m.samples)
                mi = mi.resize((pix.width, pix.height))
                m = fitz.Pixmap(fitz.csGRAY, fitz.IRect(0,0,pix.width,pix.height), False)
                m = None
                base = to_pil(pix)
                base.putalpha(mi)
                return base
            if pix.alpha: pix = fitz.Pixmap(pix, 0)
            if pix.colorspace and pix.colorspace.n > 3:
                pix = fitz.Pixmap(fitz.csRGB, pix)
            pix = fitz.Pixmap(pix, m)
    except Exception as e:
        pass
    return to_pil(pix)

def to_pil(pix):
    if pix.colorspace is None:   # stencil mask
        return None
    if pix.colorspace.n > 3 or pix.colorspace.name not in ("DeviceRGB", "DeviceGray"):
        try: pix = fitz.Pixmap(fitz.csRGB, pix)
        except Exception: pass
    mode = {1: "L", 3: "RGB"}.get(pix.colorspace.n, "RGB")
    if pix.alpha:
        im = Image.frombytes(mode + "A" if mode == "L" else "RGBA", (pix.width, pix.height), pix.samples)
    else:
        im = Image.frombytes(mode, (pix.width, pix.height), pix.samples)
    return im

def keep_size(w, h):
    return max(w, h) >= 200 and min(w, h) >= 20 and w * h >= 30000

def finalize(im):
    if im.mode in ("RGBA", "LA"):
        a = im.getchannel("A")
        lo, hi = a.getextrema()
        if lo >= 250:
            return im.convert("RGB"), "jpg"
        if hi <= 5:
            return None, None          # fully transparent -> junk
        return im, "png"
    if im.mode not in ("RGB", "L"): im = im.convert("RGB")
    return im, "jpg"

def colorbins(im):
    t = im.convert("RGBA").resize((96, 96))
    px = [p for p in t.getdata() if p[3] > 128]
    if not px: return 0
    return len(set((r >> 5, g >> 5, b >> 5) for r, g, b, a in px))

def is_blank(im):
    g = im.convert("L").resize((64, 64))
    lo, hi = g.getextrema()
    if im.mode in ("RGBA",):
        a = im.getchannel("A").resize((64,64))
        if a.getextrema()[1] <= 5: return True
    return hi - lo < 6

# ---------- spreads: different xrefs split over facing pages ----------
W = doc[0].rect.width
def is_left(pno):  # 0-based; pdf page 1 alone, then 2|3, 4|5 ...
    return (pno + 1) % 2 == 0

stitched_into = {}   # right xref -> left xref
pairs = {}
by_page = collections.defaultdict(list)
for x, pl in place.items():
    for pno, bb in pl: by_page[pno].append((x, bb))
for pno in range(doc.page_count - 1):
    if not is_left(pno): continue
    pw = doc[pno].rect.width
    L = [(x, bb) for x, bb in by_page[pno] if bb.x1 >= pw - 3 and keep_size(*info[x]) and len(place[x]) <= 2]
    R = [(x, bb) for x, bb in by_page[pno + 1] if bb.x0 <= 3 and keep_size(*info[x]) and len(place[x]) <= 2]
    for xl, bl in L:
        for xr, br in R:
            if xl == xr: continue
            if abs(bl.y0 - br.y0) < 8 and abs(bl.y1 - br.y1) < 8 and xr not in stitched_into:
                pairs[xl] = (xr, bl, br); stitched_into[xr] = xl

# ---------- export ----------
inventory = []
counter = collections.Counter()
text_cache = {}
def spans_of(pno):
    if pno not in text_cache: text_cache[pno] = page_text_info(doc[pno])
    return text_cache[pno]

for x in sorted(place, key=lambda x: (place[x][0][0], place[x][0][1].y0, place[x][0][1].x0)):
    if x in stitched_into: continue
    w, h = info[x]
    if not keep_size(w, h): continue
    pages = sorted({p for p, _ in place[x]})
    design = len(pages) >= 3
    pno, bb = place[x][0]
    im = load_pix(x)
    if im is None: continue
    spread = False
    if x in pairs:
        xr, bl, br = pairs[x]
        imr = load_pix(xr)
        if imr is not None and colorbins(im) >= 25 and colorbins(imr) >= 25:
            # scale right half to same height, widths proportional to placement
            H = max(im.height, imr.height)
            def sc(i): return i if i.height == H else i.resize((round(i.width * H / i.height), H))
            a, b = sc(im), sc(imr)
            mode = "RGBA" if "A" in a.mode or "A" in b.mode else "RGB"
            new = Image.new(mode, (a.width + b.width, H))
            new.paste(a.convert(mode), (0, 0)); new.paste(b.convert(mode), (a.width, 0))
            im = new; spread = True
    elif len(pages) == 2 and pages[1] == pages[0] + 1 and is_left(pages[0]):
        spread = True    # same image placed across both halves
    elif bb.width > W * 1.3:
        spread = True
    if is_blank(im): continue
    if not design and colorbins(im) < 25:
        design = True
    im, ext = finalize(im)
    if im is None: continue
    spans = spans_of(pno)
    chap = chapter_of(doc[pno], spans)
    lab = label_for(doc[pno], spans, bb)
    artist = artist_for(spans, bb)
    fullpage = bb.width >= doc[pno].rect.width * 0.9 and bb.height >= doc[pno].rect.height * 0.9
    parts = [slug, f"S{pno+1:03d}"]
    if spread: parts[-1] += f"-{pno+2:03d}"
    if design:
        kind = "textur" if (w * h > 1500 * 1500) else "ornament"
        parts += [kind, f"{w}x{h}"]
        name = "_".join(parts)
        sub = "_design"
    else:
        tag = []
        if spread: tag.append("doppelseite")
        elif fullpage: tag.append("ganzseitig")
        lab_s = slugify(lab, 5)
        chap_s = slugify(chap, 4)
        if chap_s and chap_s != lab_s: tag.append(chap_s)
        if lab_s: tag.append(lab_s)
        name = "_".join(parts + tag)
        sub = ""
    counter[name] += 1
    name = f"{name}_{counter[name]:02d}"
    path = os.path.join(outdir, sub, f"{name}.{ext}")
    if ext == "jpg":
        im.convert("RGB").save(path, quality=92, optimize=True)
    else:
        im.save(path, optimize=False, compress_level=6)
    inventory.append(dict(datei=os.path.join(sub, f"{name}.{ext}"), buch=slug, pdf_seite=pno+1,
        seiten=pages, kapitel=chap, ueberschrift=lab, kuenstler=artist,
        breite=im.width, hoehe=im.height, transparent=(ext == "png"),
        doppelseite=spread, ganzseitig=fullpage, design_element=design,
        position=[round(v) for v in bb]))

# covers: render first and last page as seen
os.makedirs(os.path.join(outdir, "_cover"), exist_ok=True)
for pno, nm in [(0, "vorne"), (doc.page_count - 1, "hinten")]:
    pix = doc[pno].get_pixmap(dpi=150)
    fn = f"{slug}_cover-{nm}_S{pno+1:03d}.jpg"
    Image.frombytes("RGB", (pix.width, pix.height), pix.samples).save(os.path.join(outdir, "_cover", fn), quality=90)
    inventory.append(dict(datei=f"_cover/{fn}", buch=slug, pdf_seite=pno+1, seiten=[pno+1], kapitel="Cover", ueberschrift=nm,
        kuenstler="", breite=pix.width, hoehe=pix.height, transparent=False, doppelseite=False, ganzseitig=True, design_element=False, position=[]))
json.dump(inventory, open(os.path.join(outdir, "_inventar.json"), "w"), ensure_ascii=False, indent=1)
print(slug, "exported", len(inventory), "spreads stitched", len(pairs), "body", body)
