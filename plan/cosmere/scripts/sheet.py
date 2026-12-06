import sys, os, glob
from PIL import Image, ImageDraw, ImageFont
d = sys.argv[1]; out = sys.argv[2]; per = int(sys.argv[3]) if len(sys.argv) > 3 else 30
files = sorted(f for f in glob.glob(os.path.join(d, "*")) if f.endswith((".jpg", ".png")))
T = int(os.environ.get("T","220")); cols = int(os.environ.get("C","6"))
font = ImageFont.load_default()
def checker(w, h):
    c = Image.new("RGB", (w, h), (200, 200, 200)); dr = ImageDraw.Draw(c)
    for y in range(0, h, 12):
        for x in range(0, w, 12):
            if (x // 12 + y // 12) % 2: dr.rectangle([x, y, x + 11, y + 11], fill=(235, 235, 235))
    return c
for k in range(0, len(files), per):
    chunk = files[k:k + per]
    rows = (len(chunk) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * (T + 10), rows * (T + 40)), "white")
    dr = ImageDraw.Draw(sheet)
    for i, f in enumerate(chunk):
        im = Image.open(f); im.thumbnail((T, T))
        x = (i % cols) * (T + 10); y = (i // cols) * (T + 40)
        bg = checker(im.width, im.height)
        if im.mode in ("RGBA", "LA"): bg.paste(im, (0, 0), im.convert("RGBA"))
        else: bg.paste(im.convert("RGB"))
        sheet.paste(bg, (x, y))
        n = os.path.basename(f)
        dr.text((x, y + T + 2), f"{k+i}: " + n[:38], fill="black", font=font)
        dr.text((x, y + T + 14), n[38:76], fill="black", font=font)
    sheet.save(f"{out}_{k//per:02d}.jpg", quality=80)
print(len(files))
