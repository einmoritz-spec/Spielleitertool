#!/usr/bin/env python3
"""Cosmere – Rohtext je Kapitel für die Übersetzung.
python3 -I rohtext.py <pdf> <slug> <zielordner>
- entfernt Kopf-/Fußzeilen und Künstlernamen
- setzt Marker für die Aktionssymbole (Vektorgrafiken im PDF):
  {A1} 1 Aktion · {A2} 2 Aktionen · {A3} 3 Aktionen · {FREI} freie Aktion · {REAKT} Reaktion
  {PASSIV} immer aktiv · {SPEZ} Sonderaktivierung · {OPP} Opportunity · {KOMP} Complication
- jede Seite beginnt mit  === S. <Buchseite> (PDF <n>) ===
- teilt nach Kapiteln (Seiten, deren größte Überschrift mit Chapter/Appendix/Introduction/Part beginnt)
"""
import sys, os, re, collections, json
import pymupdf as fitz

pdf, slug, out = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(out, exist_ok=True)
for f in os.listdir(out):
    if f.endswith(".txt") or f == "_kapitel.json": os.remove(os.path.join(out, f))
doc = fitz.open(pdf)

def icon_token(d):
    r = d["rect"]
    if not (3 < r.width < 22 and 3 < r.height < 14) or not d.get("fill"): return None
    sig = "".join(i[0] for i in d["items"]); n = len(sig)
    if set(sig) == {"l"}:
        if n == 3: return "{A1}"
        if n == 6: return "{FREI}"
        if n == 7: return "{A2}"
        if n == 10: return "{SPEZ}"
        if n == 11: return "{A3}"
        if n >= 30: return "{KOMP}"
    if n == 14 and "c" in sig: return "{REAKT}"
    if n == 22 and sig.startswith("cll"): return "{PASSIV}"
    if n == 30 and sig.startswith("cccc"): return "{OPP}"
    return None

ARTIST = re.compile(r"^[A-ZÀ-Ý’'\.\- ]{5,}( AND [A-ZÀ-Ý’'\.\- ]+)?$")

def page_text(pno):
    p = doc[pno]; H = p.rect.height; W = p.rect.width
    icons = []
    for d in p.get_drawings():
        t = icon_token(d)
        if t and 0 <= d["rect"].x0 <= W: icons.append((d["rect"], t))
    lines = []; used = set()
    for b in p.get_text("rawdict")["blocks"]:
        if b.get("type") != 0: continue
        blines = []
        for l in b["lines"]:
            chars = [ch for s in l["spans"] for ch in s["chars"]]
            if not chars: continue
            lb = fitz.Rect(l["bbox"])
            txt = "".join(ch["c"] for ch in chars)
            # icons on this line
            ins = []
            for k, (r, t) in enumerate(icons):
                if k in used: continue
                cy = (r.y0 + r.y1) / 2
                if lb.y0 - 2 <= cy <= lb.y1 + 2 and lb.x0 - 16 <= r.x0 <= lb.x1 + 16:
                    pos = sum(1 for ch in chars if (ch["bbox"][0] + ch["bbox"][2]) / 2 < (r.x0 + r.x1) / 2)
                    ins.append((pos, t)); used.add(k)
            for pos, t in sorted(ins, reverse=True):
                txt = txt[:pos] + " " + t + " " + txt[pos:]
            txt = re.sub(r"[ \t   ]+", " ", txt).strip()
            if not txt: continue
            if lb.y0 > H * 0.935 or lb.y1 < H * 0.045: continue        # Kopf/Fuß
            if ARTIST.match(txt) and len(txt) < 60: continue          # Künstler
            if "Order #" in txt: continue
            blines.append(txt)
        if blines: lines.append("\n".join(blines))
    # Icons ohne Textzeile (z. B. neben „Activation:“ am Zeilenende) – als eigene Zeile
    rest = [t for k, (r, t) in enumerate(icons) if k not in used]
    txt = "\n\n".join(lines)
    txt = re.sub(r"(?<=\w)­\n?(?=\w)", "", txt)      # weiche Trennstriche
    return txt, rest

# Seitenversatz: Fußzeilen-Seitenzahlen
offs = collections.Counter()
for pno in range(doc.page_count):
    p = doc[pno]; H = p.rect.height
    for b in p.get_text("dict")["blocks"]:
        for l in b.get("lines", []):
            t = "".join(s["text"] for s in l["spans"]).strip()
            m = re.search(r"(?:^|\s)(\d{1,3})$", t)
            if m and l["bbox"][1] > H * 0.92:
                offs[pno + 1 - int(m.group(1))] += 1
off = offs.most_common(1)[0][0] if offs else 0

# Kapitelanfänge
starts = []
for pno in range(doc.page_count):
    d = doc[pno].get_text("dict"); big = None
    for b in d["blocks"]:
        for l in b.get("lines", []):
            for s in l["spans"]:
                if s["text"].strip() and (big is None or s["size"] > big[0]): big = (s["size"], s["text"].strip())
    hit = None
    for b in d["blocks"]:
        for l in b.get("lines", []):
            t = "".join(s["text"] for s in l["spans"]).strip(); sz = max((s["size"] for s in l["spans"]), default=0)
            if sz >= 14 and re.match(r"^(Chapter \d+|Appendix [A-Z]|Appendix|Introduction|Part \d+)\s*:?\s*$", t): hit = hit or t.rstrip(": ")
    if hit and hit not in [x[1] for x in starts]:
        starts.append((pno, hit))
# Überschrift der Kapitelseite holen (Zeile nach „Chapter N“)
chap = []
for pno, t in starts:
    lines = [x for x in doc[pno].get_text().split("\n") if x.strip()]
    name = t
    for i, x in enumerate(lines):
        if x.strip().rstrip(": ") == t:
            nxt = lines[i + 1].strip().lstrip(": ") if i + 1 < len(lines) else ""
            name = (t + ": " + nxt) if t != "Introduction" else t; break
    chap.append((pno, re.sub(r"\s+", " ", name)))
if not chap or chap[0][0] > 0: chap.insert(0, (0, "Vorspann"))
meta = {"slug": slug, "versatz_pdf_minus_buch": off, "kapitel": []}
for i, (pno, name) in enumerate(chap):
    end = chap[i + 1][0] if i + 1 < len(chap) else doc.page_count
    fn = f"{i:02d}_" + re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")[:50] + ".txt"
    with open(os.path.join(out, fn), "w") as f:
        for p in range(pno, end):
            txt, rest = page_text(p)
            f.write(f"\n=== S. {p + 1 - off} (PDF {p + 1}) ===\n{txt}\n" + (("[Symbole ohne Zeile: " + " ".join(rest) + "]\n") if rest else ""))
    meta["kapitel"].append({"datei": fn, "titel": name, "pdf_von": pno + 1, "pdf_bis": end, "buch_von": pno + 1 - off})
json.dump(meta, open(os.path.join(out, "_kapitel.json"), "w"), ensure_ascii=False, indent=1)
print(slug, "Versatz", off, "Kapitel", len(chap))
