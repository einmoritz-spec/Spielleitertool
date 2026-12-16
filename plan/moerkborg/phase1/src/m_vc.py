CSS_VC = '''
.vc-g{display:grid;grid-template-columns:minmax(0,63fr) minmax(0,37fr);gap:0;background:#fff;min-height:calc(100vh - 150px)}
.vc-l{position:sticky;top:0;align-self:start;padding:14px 10px 14px 22px}
.vc-k{position:relative;container-type:inline-size;aspect-ratio:1190.55/724;background:url(img/vaults_spread.webp) top/100% auto no-repeat}
.vc-k .lb{position:absolute;display:flex;align-items:center;white-space:nowrap;background:#ffe500;font:400 max(12px,1.18cqw)/1 Brush,cursive;text-transform:uppercase;padding:.25cqw .5cqw .1cqw;cursor:pointer;color:#0c0c0c;transform:translateY(-12%)}
.vc-k .lb.r{transform:translate(-100%,-12%)}
.vc-k .lb.on{background:#0c0c0c;color:#ffe500;box-shadow:0 0 0 .25cqw #ffe500}
.vc-k .vc-tt{position:absolute;left:4.03%;top:7.0%;display:flex;flex-direction:column;align-items:flex-start;border:0}
.vc-k .vc-tt b{background:#ffe500;font:400 3.55cqw/1 "MB Fraktur",serif;padding:.1cqw 1.2cqw .45cqw;min-width:23.45cqw}
.vc-k .vc-tt i{font:500 .95cqw var(--grotesk);letter-spacing:.08em;text-transform:uppercase;color:#77766a;font-style:normal;margin-top:.5cqw}
.vc-r{padding:18px 26px 26px 18px;display:flex;flex-direction:column;gap:18px;border-left:2px solid #111}
.vc-r .vbar{font-size:24px;padding:7px 12px 4px}
.vc-r .vul{font-size:15px;line-height:1.5}
.vc-r .vstat{font-size:14.5px}
.vc-box{border:2px solid #111;padding:12px 14px}
.vc-box h4{margin:0 0 8px;display:flex;align-items:center;gap:10px;font:400 15px/1 Brush,cursive;text-transform:uppercase}
.vc-box h4 em{font:700 11px var(--grotesk);font-style:normal;color:#77766a;letter-spacing:.08em}
.vc-ev{display:grid;grid-template-columns:38px 1fr;gap:3px 8px;font:400 12.5px/1.38 SMono,monospace}
.vc-ev b{font:700 13px SMono,monospace}
.vc-ev .x{text-decoration:line-through;color:#a3a29a}
.vc-st{display:grid;grid-template-columns:repeat(3,1fr);gap:8px 8px}
.vc-st div{border-top:3px solid #111;padding:5px 6px 6px 0;font:400 12px/1.32 Frank,sans-serif;color:#555}
.vc-st div b{display:block;font:800 10.5px/1.2 Frank,sans-serif;text-transform:uppercase;color:#111;margin-bottom:2px}
.vc-st div.on{background:#111;color:#eee;border-color:#ffe500;padding:5px 6px 6px}
.vc-st div.on b{color:#ffe500}

.vc-intro{display:grid;grid-template-columns:1fr 240px;gap:24px;margin:18px 6px 0 0;align-items:start}
.vc-intro p{margin:0}
.vc-intro .seil{font:400 13px SMono,monospace;margin-top:8px;display:block}
.vc-intro .notiz{font:400 13.5px/1.35 Frank,sans-serif;border-left:2px solid #111;padding-left:10px}
'''
sel = [r for r in data["raeume"] if r["id"] == "kanal"][0]
lbls = "".join(label(r, r["id"] == "kanal") for r in data["raeume"]) + label({"t": "Zufallsereignisse", "kopf": data["ereignisse"]["kopf"]})
krea = "".join(f'<div class="vstat"><b class="n">{k["t"]}</b><span class="w">{k["w"]}</span><br>{k["a"]}</div>' for k in sel.get("kreatur", []))
raum = f'<div><span class="vbar">{sel["t"]}</span><span class="pg">S. 94</span><ul class="vul">' + "".join(f"<li>{md2(x)}</li>" for x in sel["x"]) + "</ul>" + krea + "</div>"
ev = data["ereignisse"]
evh = f'<div class="vc-box"><h4>Zufallsereignisse <em>{ev["w"]} · alle 15 Minuten</em></h4><div class="vc-ev">' + "".join(f'<b>{r[0]}</b><span class="{"x" if r[0]=="2" else ""}">{r[1]}</span>' for r in ev["rows"]) + "</div></div>"
ik = data["ikono"]
ikh = '<div class="vc-box"><h4>Miasmische Ikonoklasten <em>verschmolzen: 2</em></h4><div class="vc-st">' + "".join(f'<div class="{"on" if i==1 else ""}"><b>{s[0]}</b>{s[1]}</div>' for i, s in enumerate(ik["stufen"])) + "</div></div>"
body = f'''<div class="vc-g vk"><div class="vc-l"><div class="vc-k"><div class="vc-tt"><b>Vaults of Unfaith</b><i>Gewölbe des Unglaubens</i></div>{lbls}</div><div class="vc-intro"><p class="vintro">{md2(data['intro']).replace('<b><i>','<b><i>')}<span class="seil">{data['seil']}</span></p><div class="notiz">{md2(data['notiz'])}</div></div></div>
<div class="vc-r">{raum}{evh}{ikh}</div></div>'''
seite("v_c_leitstand.html", "Vaults – Leitstand", body, CSS_VC)
