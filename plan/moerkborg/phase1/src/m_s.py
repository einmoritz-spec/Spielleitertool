A = [
 # id, titel, deutsch, art, bild, fokus, farbe, schrift, status
 ("rotblack", "Rotblack Sludge", "Rotblacks Schlamm", "Grundregelwerk · Verlies", "../../../../moerkborg/img/abenteuer/rotblack-karte.webp", "50% 40%", "#ffe800", "frak", "bereit"),
 ("murder", "Murder Dungeon", "Ein gutes, altmodisches Mordverlies", "Kurz-Verlies · Madeleine Ember", "img/murder.webp", "50% 18%", "#c4332b", "frak", "bereit"),
 ("bridge", "Black Bvrn Bridge", "Die schwarze Brandbrücke", "Kurz-Verlies · vil", "img/bridge.webp", "40% 12%", "#e0218a", "dirt", "bereit"),
 ("flails", "Flails Akimbo", "Flegel beidhändig", "Kurz-Verlies · Pablo Lapena", "img/flails.webp", "30% 14%", "#f5e400", "dirt", "bereit"),
 ("church", "The Church of the Forbidden Gate", "Die Kirche am Verbotenen Tor", "Kurz-Verlies", "img/church.webp", "30% 10%", "#ffffff", "frak", "bereit"),
 ("cleaving", "The Cleaving in Buskstätt", "Die Spaltung von Buskstätt", "Kurz-Verlies", "img/cleaving.webp", "50% 4%", "#d9d6cf", "mono", "bereit"),
 ("vaults", "Vaults of Unfaith", "Gewölbe des Unglaubens", "Kurz-Verlies · Johan Nohr", "img/vaults_spread.webp", "40% 45%", "#ffe500", "frak", "bereit"),
 ("tco", "Tragic Castle Obsession", "Die tragische Burg", "Abenteuer · 1d10+5", "img/tco_cover.webp", "50% 30%", "#b9dcc4", "frak", "bereit"),
 ("dog", "Demon Dog", "Dämonenhund", "Abenteuer · Nightfall Games", "img/demondog.webp", "50% 30%", "#ff3b3b", "dirt", "bau"),
 ("box", "Box of Shadows", "Die Schattenkiste", "Kampagne in Grift", "img/boxofshadows.webp", "50% 30%", "#ffe800", "frak", "bau"),
]
CSS_S = '''
.st-h{display:flex;align-items:baseline;gap:18px;padding:34px 22px 18px}
.st-h b{font:400 64px/1 "MB Fraktur",serif;color:var(--gelb)}
.st-h span{font:400 40px/1 "MB Fraktur",serif;color:#fff}
.frak{font-family:"MB Fraktur",serif}.dirt{font-family:Dirt,sans-serif;text-transform:uppercase}.mono{font-family:SMono,monospace;text-transform:uppercase;letter-spacing:.1em}
/* A: Streifen */
.sa{display:flex;height:600px;margin:0 22px;gap:0;overflow:hidden;border-top:3px solid var(--gelb);border-bottom:3px solid var(--gelb)}
.sa .s{position:relative;flex:1;min-width:0;overflow:hidden;transition:flex .45s cubic-bezier(.2,.7,.2,1);cursor:pointer;background:#000}
.sa .s img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:grayscale(.15) contrast(1.05)}
.sa .s::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 40%,rgba(0,0,0,.86) 100%)}
.sa .s .v{position:absolute;left:50%;bottom:22px;z-index:2;transform:translateX(-50%) rotate(180deg);writing-mode:vertical-rl;white-space:nowrap;font-size:27px;line-height:1;color:var(--c);text-shadow:0 2px 6px #000}
.sa .s.on{flex:6.5}
.sa .s.on img{filter:none}
.sa .s.on .v{display:none}
.sa .s .info{position:absolute;left:26px;right:26px;bottom:24px;z-index:2;display:none;color:#fff}
.sa .s.on .info{display:block}
.sa .info h3{margin:0;font-size:46px;line-height:1;color:var(--c)}
.sa .info .de{font:500 13px var(--grotesk);letter-spacing:.1em;text-transform:uppercase;color:#cfcbbd;margin-top:8px}
.sa .info .art{display:inline-block;margin-top:12px;background:var(--c);color:#000;font:700 11px var(--grotesk);letter-spacing:.12em;text-transform:uppercase;padding:4px 8px}
.sa .s.bau img{filter:grayscale(1) brightness(.45)}
.sa .s.bau .v{color:#8a887d}
/* B: Plakatwand */
.sb{margin:0 22px;display:grid;grid-template-columns:repeat(12,1fr);grid-auto-rows:118px;gap:18px;padding:10px 0 30px}
.sb .p{position:relative;background:#fff;padding:9px 9px 0;box-shadow:0 8px 18px rgba(0,0,0,.55);transform:rotate(var(--r));cursor:pointer;display:flex;flex-direction:column}
.sb .p .im{flex:1;min-height:0;background-size:cover;background-position:var(--f)}
.sb .p .lab{display:flex;align-items:baseline;gap:10px;padding:8px 2px 9px;color:#111}
.sb .p .lab b{font-size:23px;line-height:1}
.sb .p .lab i{font:500 11px var(--grotesk);font-style:normal;letter-spacing:.08em;text-transform:uppercase;color:#77766a;margin-left:auto;white-space:nowrap}
.sb .p::before{content:"";position:absolute;top:-12px;left:50%;width:88px;height:24px;margin-left:-44px;background:rgba(255,232,0,.85);transform:rotate(-3deg);z-index:2}
.sb .p.bau{filter:grayscale(1);opacity:.55}
.sb .p.bau .lab i::after{content:" · in Arbeit"}
.sb .p:hover{transform:rotate(0) scale(1.03);z-index:3}
'''
def streifen():
    h = ""
    for a in A:
        on = " on" if a[0] == "vaults" else ""; bau = " bau" if a[8] == "bau" else ""
        h += f'<div class="s{on}{bau}" style="--c:{a[6]}"><img src="{a[4]}" style="object-position:{a[5]}" alt=""><div class="v {a[7]}">{a[1]}</div><div class="info"><h3 class="{a[7]}">{a[1]}</h3><div class="de">{a[2]}</div><span class="art">{a[3]}</span></div></div>'
    return '<div class="st-h"><b>II</b><span>Abenteuer</span></div><div class="sa">' + h + '</div>'
LAY = {"rotblack": (1, 4, 1, 3), "murder": (5, 3, 1, 3), "bridge": (8, 5, 1, 3), "vaults": (1, 5, 4, 3), "flails": (6, 3, 4, 3), "church": (9, 4, 4, 3), "cleaving": (1, 3, 7, 3), "tco": (4, 3, 7, 3), "dog": (7, 3, 7, 3), "box": (10, 3, 7, 3)}
ROT = {"rotblack": -1.2, "murder": 1.1, "bridge": -.6, "vaults": .7, "flails": -1.4, "church": .9, "cleaving": -.8, "tco": 1.3, "dog": -1, "box": .6}
def plakate():
    h = ""
    for a in A:
        c, w, r, hh = LAY[a[0]]
        h += f'<div class="p{" bau" if a[8]=="bau" else ""}" style="grid-column:{c}/span {w};grid-row:{r}/span {hh};--r:{ROT[a[0]]}deg;--f:{a[5]}"><div class="im" style="background-image:url({a[4]})"></div><div class="lab"><b class="{a[7]}" style="{"color:#111" if a[6] in ("#ffffff","#d9d6cf","#ffe500","#ffe800","#f5e400","#b9dcc4") else "color:"+a[6]}">{a[1]}</b><i>{a[3].split(" · ")[0]}</i></div></div>'
    return '<div class="st-h"><b>II</b><span>Abenteuer</span></div><div class="sb">' + h + '</div>'
seite("s_a_streifen.html", "Abenteuer – Streifen", streifen(), CSS_S, kopf=False)
seite("s_b_plakate.html", "Abenteuer – Plakatwand", plakate(), CSS_S, kopf=False)
