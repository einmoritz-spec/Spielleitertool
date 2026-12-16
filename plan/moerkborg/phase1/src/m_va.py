CSS_VA = '''
.va{background:#fff;padding:10px 22px 30px}
.va-k{position:relative;container-type:inline-size;aspect-ratio:1190.55/841.89;background:url(img/vaults_spread.webp) top/100% auto no-repeat}
.va-k .bl{position:absolute;font:400 calc(var(--fs)*100cqw/1190.55)/1.32 SMono,monospace;color:#111;transform-origin:top left;transition:transform .2s,box-shadow .2s;background:transparent}
.va-k .bl:hover,.va-k .bl.zoom{transform:scale(1.55);z-index:5;background:#fff;box-shadow:0 0 0 6px #fff,0 0 0 8px #111}
.va-k .bl h5{margin:0 0 .3em;display:inline-block;background:#ffe500;font:400 calc(13.5*100cqw/1190.55)/1 Brush,cursive;text-transform:uppercase;padding:.1em .25em 0}
.va-k .bl ul{list-style:none;margin:0;padding:0}.va-k .bl li{padding-left:.9em;position:relative}.va-k .bl li::before{content:"•";position:absolute;left:0}
.va-k .st{font-family:Frank,sans-serif;line-height:1.25}
.va-k .st b.n{font-weight:800;text-transform:uppercase;display:block}
.va-k .va-tt{position:absolute;left:4.6%;top:5.2%;font:400 calc(50*100cqw/1190.55)/1 "MB Fraktur",serif}
.va-k .in{position:absolute;left:3.5%;top:10.8%;width:25.3%;font:400 calc(9.5*100cqw/1190.55)/1.3 var(--text);text-align:center}
.va-k .wh{color:#fff}
'''
def blk(x, y, w, inner, fs=8, cls="", zoom=False):
    return f'<div class="bl {cls}{" zoom" if zoom else ""}" style="left:{x/1190.55*100:.2f}%;top:{y/841.89*100:.2f}%;width:{w/1190.55*100:.2f}%;--fs:{fs}">{inner}</div>'
def room(r, zoom=False):
    x, y, w, h = r["b"]
    fs = 7.0 if r["id"] in ("aas", "versteck", "kolumbarium") else 7.4 if r["id"] in ("schmaus", "kanal", "gefaesse") else 8
    return blk(x, y, w, f'<h5>{r["t"]}</h5><ul>' + "".join(f"<li>{md2(t)}</li>" for t in r["x"]) + "</ul>", fs, "", zoom)
bl = "".join(room(r, r["id"] == "spiegel") for r in data["raeume"])
ev = data["ereignisse"]
bl += blk(382, 671, 178, f'<h5>{ev["t"]}</h5><div>{ev["u"]} ({ev["w"]})</div>' + "".join(f"<div><b>{r[0]}.</b> {r[1]}</div>" for r in ev["rows"]), 7.6)
ik = data["ikono"]
bl += blk(628, 668, 120, f'<div style="font:400 calc(19*100cqw/1190.55)/.95 \'MB Fraktur\',serif">{ik["t"]}</div>', 19)
bl += blk(750, 675, 237, f'<div class="st">{md2(ik["x"])}</div>', 7.6)
bl += blk(631, 742, 520, f'<div class="st"><b>{ik["vor"]}</b></div>', 7.4)
for i, s in enumerate(ik["stufen"]):
    bl += blk(631 + i * 88, 758, 84, f'<div class="st"><b class="n">{s[0]}</b>{s[1]}</div>', 7.2)
bl += blk(631, 809, 520, f'<div class="st"><b>{ik["schluss"]}</b></div>', 7.4)
POS = {"Leichenfüßer":(434.3,186,104,""),"Hungriger Zombie":(210.7,718.5,136,""),"Inquisitorin Wakta von den Mauern":(919.4,179.9,141,""),"Skelettdiener":(874,327.7,83,"wh"),"Geist in der Urne":(1008.3,665.7,115,"")}
for r in data["raeume"]:
    for q in r.get("kreatur", []):
        x, y, w, c = POS[q["t"]]
        bl += blk(x, y, w, f'<div class="st {c}"><b class="n">{q["t"]}</b><b>{q["w"]}</b><br>{q["a"]}</div>', 7.2)
bl += blk(293, 166, 70, f'<div class="st">{md2(data["notiz"])}</div>', 7.4)
body = f'''<div class="va vk"><div class="va-k"><div class="va-tt">Vaults of Unfaith</div><div class="in">{md2(data["intro"])}<div style="font:400 calc(8.6*100cqw/1190.55) SMono,monospace;margin-top:.4em">{data["seil"]}</div></div>{bl}</div></div>'''
seite("v_a_original.html", "Vaults – Originalseite", body, CSS_VA)
