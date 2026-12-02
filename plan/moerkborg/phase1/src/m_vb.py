CSS_VB = '''
.vb{background:#fff;padding:0 0 40px}
.vb-k{position:relative;container-type:inline-size;aspect-ratio:1190.55/724;background:url(img/vaults_spread.webp) top/100% auto no-repeat;margin:0 22px}
.vb-k .lb{position:absolute;white-space:nowrap;background:#ffe500;font:400 1.15cqw/1 Brush,cursive;text-transform:uppercase;padding:.3cqw .55cqw .15cqw;cursor:pointer;color:#0c0c0c;transform:translateY(-12%)}
.vb-k .lb.r{transform:translate(-100%,-12%)}
.vb-k .lb i{font:700 .8cqw/1 var(--grotesk);font-style:normal;background:#0c0c0c;color:#ffe500;padding:.1cqw .35cqw;margin-right:.45cqw;vertical-align:.12cqw}
.vb-k .vc-tt{position:absolute;left:4.03%;top:7.0%;display:flex;flex-direction:column;align-items:flex-start}
.vb-k .vc-tt b{background:#ffe500;font:400 3.55cqw/1 "MB Fraktur",serif;padding:.1cqw 1.2cqw .45cqw;min-width:23.45cqw}
.vb-k .vc-tt i{font:500 .95cqw var(--grotesk);letter-spacing:.08em;text-transform:uppercase;color:#77766a;font-style:normal;margin-top:.5cqw}
.vb-in{display:grid;grid-template-columns:1.6fr 1fr;gap:32px;margin:10px 22px 26px;padding-top:18px;border-top:3px solid #111}
.vb-in p{margin:0}
.vb-in .seil{display:block;font:400 13px SMono,monospace;margin-top:8px}
.vb-in .notiz{font:400 14px/1.35 Frank,sans-serif;border-left:2px solid #111;padding-left:10px;align-self:start}
.vb-g{display:grid;grid-template-columns:repeat(4,1fr);gap:26px 26px;margin:0 22px}
.vb-c{border-top:3px solid #111;padding-top:12px}
.vb-c .vbar{font-size:18px}
.vb-c .nr{font:700 11px var(--grotesk);background:#0c0c0c;color:#ffe500;padding:2px 6px;margin-right:8px;vertical-align:3px}
.vb-c .vul{font-size:12.5px}
.vb-c .vstat{font-size:13px}
.vb-c.on{outline:3px solid #ffe500;outline-offset:8px}
.vb-2{display:grid;grid-template-columns:1fr 2fr;gap:26px;margin:30px 22px 0}
.vb-2 .vc-ev{display:grid;grid-template-columns:38px 1fr;gap:4px 8px;font:400 12.5px/1.4 SMono,monospace}
.vb-2 .vc-ev .x{text-decoration:line-through;color:#a3a29a}
.vb-ik{display:grid;grid-template-columns:200px 1fr;gap:20px}
.vb-ik h3{margin:0;font:400 34px/.95 "MB Fraktur",serif}
.vb-ik p{margin:0 0 10px;font:400 13.5px/1.4 Frank,sans-serif}
.vb-st{display:grid;grid-template-columns:repeat(6,1fr);gap:8px;grid-column:1/-1}
.vb-st div{border-top:3px solid #111;padding-top:5px;font:400 12.5px/1.3 Frank,sans-serif}
.vb-st div b{display:block;font:800 11.5px/1.2 Frank,sans-serif;text-transform:uppercase}
'''
reihenfolge = ["aas", "spiegel", "altar", "kanal", "schmaus", "versteck", "gefaesse", "kolumbarium"]
R = {r["id"]: r for r in data["raeume"]}
def lab2(r, nr):
    x, y, w, h = r["kopf"]; rechts = x > 900; lx = (x + w) if rechts else x
    return f'<span class="lb{" r" if rechts else ""}" style="left:{lx/1190.55*100:.2f}%;top:{y/724*100:.2f}%;min-width:{w/1190.55*100:.2f}%"><i>{nr}</i>{r["t"]}</span>'
lbl = "".join(lab2(R[i], n + 1) for n, i in enumerate(reihenfolge)) + lab2({"t": "Zufallsereignisse", "kopf": data["ereignisse"]["kopf"]}, "W6")
def karte(r, nr):
    k = "".join(f'<div class="vstat"><b class="n">{q["t"]}</b><span class="w">{q["w"]}</span><br>{q["a"]}</div>' for q in r.get("kreatur", []))
    return f'<div class="vb-c{" on" if r["id"]=="kanal" else ""}"><span class="nr">{nr}</span><span class="vbar">{r["t"]}</span><ul class="vul">' + "".join(f"<li>{md2(x)}</li>" for x in r["x"]) + "</ul>" + k + "</div>"
grid = "".join(karte(R[i], n + 1) for n, i in enumerate(reihenfolge))
ev = data["ereignisse"]; ik = data["ikono"]
evh = f'<div class="vb-c"><span class="vbar">Zufallsereignisse</span><span class="pg">{ev["w"]}</span><p class="vul" style="margin:8px 0">{ev["u"]}</p><div class="vc-ev">' + "".join(f'<b>{r[0]}</b><span class="{"x" if r[0]=="2" else ""}">{r[1]}</span>' for r in ev["rows"]) + "</div></div>"
ikh = f'<div class="vb-c vb-ik"><h3>{ik["t"]}</h3><div><p>{md2(ik["x"])}</p><p><b>{ik["vor"]}</b></p></div><div class="vb-st">' + "".join(f"<div><b>{s[0]}</b>{s[1]}</div>" for s in ik["stufen"]) + f'</div><p style="grid-column:1/-1;margin:0"><b>{ik["schluss"]}</b></p></div>'
body = f'''<div class="vb vk"><div class="vb-k"><div class="vc-tt"><b>Vaults of Unfaith</b><i>Gewölbe des Unglaubens</i></div>{lbl}</div>
<div class="vb-in"><p class="vintro">{md2(data["intro"])}<span class="seil">{data["seil"]}</span></p><div class="notiz">{md2(data["notiz"])}</div></div>
<div class="vb-g">{grid}</div><div class="vb-2">{evh}{ikh}</div></div>'''
seite("v_b_raster.html", "Vaults – Karte + Raumkarten", body, CSS_VB)
