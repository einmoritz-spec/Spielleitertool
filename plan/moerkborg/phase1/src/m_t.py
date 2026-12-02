# Tragic Castle Obsession – Burgkarte (2 Seiten, 874 × 612 pt), Klickflächen in % der Karte
HS = {1:(14.6,53.9,18.6,20.6),2:(24.6,44.3,7.6,9.4),3:(32.5,44.3,6.6,16),4:(14.6,44,10,9.8),5:(7.5,42.5,7.4,10.7),9:(14.6,29.8,10,11.6),10:(25,30.2,14.3,11.4),11:(10.7,17.6,4,23),12:(20.4,12.5,11.6,14.8),
      "5b":(60.6,22.2,8.4,12.4),6:(68.6,21.8,10,28.4),7:(78.6,24.4,6,26),8:(69.6,8.2,14,13),"12b":(59.3,53,12,20.4),13:(71.4,59,6.2,11.4),14:(77.5,66.8,13.6,21)}
NAMEN = {1:"Bröckelnder Hof",2:"Die Sargwerkstatt",3:"Halle des Reiters",4:"Gruft des Nokturnux",5:"Treppenhaus der Verfluchten Glocken",6:"Festsaal",7:"Kapelle des Iudas Nechrochristus",8:"Die Knochengrube",9:"Spukschlafgemach",10:"Bibliothek",11:"Zernagter Gang",12:"Endlose Wendeltreppe",13:"Sternwarte der Heimsuchungen",14:"Die Grube der Amra"}
R1 = {"nr":1,"t":"Bröckelnder Hof","st":["Stinkt nach Verwesung.","Irgendwo summen Fliegen, unterbrochen von gedämpftem Heulen."],
 "x":["Große **Risse** ziehen sich kreuz und quer durch den Hof.","Bei näherem Hinsehen: **riesige Fliegen,** die in die Risse hinein- und herausschwirren.","Bestialische **Wasserspeier** ragen aus den Mauern.",
      "<span class=sk>Nordosten:</span> Eine schlichte Holztür zur **Sargwerkstatt** (dahinter Sägen und Hämmern).","<span class=sk>Nordwesten:</span> **Großes Doppeltor** mit kunstvollen **Eisenbeschlägen** zur **Gruft des Nokturnux.**"],
 "extra":[("Den Hof überqueren","Der Boden bröckelt weg und gibt den Blick auf einen stinkenden Tümpel drei Meter tiefer frei. Der Tümpel ist voller **Seelenschlamm.**")],
 "kr":[("Seelenschlamm","Eine dicke, tiefrote Flüssigkeit. Stöhnende Phantasmen bilden sich an ihrer Oberfläche und greifen nach den Lebenden.",["**W6 Schaden** plus **Arkane Katastrophe** bei Berührung","Schwer zu durchschwimmen: **Geschicklichkeit SG14** oder ertrinken und sich den Phantasmen anschließen."],"")]}
R2 = {"nr":2,"t":"Die Sargwerkstatt","st":["Sägen, Hämmern.","Der Geruch von frischem Sägemehl."],
 "x":["Sägen, Hämmer, Drechselbänke und andere **Höllenwerkzeuge** schweben durch die Luft, eifrig bei der Arbeit.","Holzbretter liegen zwischen Haufen von Sägemehl verstreut.","**Zwei halbfertige Särge** stehen in der Mitte.","**Ein fertiger Sarg** lehnt in der Ecke. Er ist geschlossen.",
      "<span class=sk>Süden:</span> Zum **Bröckelnden Hof.**","<span class=sk>Osten:</span> Ein **Bogen** zur **Halle des Reiters.**"],
 "tab":("Den Sarg öffnen (W4)",["Eine verdorrte Leiche mit einer **unreinen Schriftrolle** in den Händen.","Ein Schädel, durchbohrt von einem **Runendolch** (W4+2). Er sitzt auf einem vollständig bekleideten Körper aus Wachs.","Ein Leichentuch – darunter **W2 Vampiraffen.**","Ein grobes hölzernes **Abbild eines Körpers.** Hohl und gefüllt mit scharfen Zähnen."]),
 "kr":[("W4 Höllenwerkzeuge","Bei Störung **Reaktion prüfen.**",["**TP** 3 · **Moral** 8 · **keine Rüstung**","**Schlagen/Sägen/Mahlen** W4","**Besonderes:** Bei 1 von 4 regnen jede Runde fliegende Nägel auf die Gruppe. SG14 zum Ausweichen, W2 Schaden."],""),
       ("Vampiraffe","",["**TP** 3 · **Moral** 6 · **keine Rüstung**","**Klaue/Biss** W4","**Besonderes:** Zu 50 % zähmbar, wenn man ihn mit Menschenblut füttert. Wer gebissen wird: Zähigkeit SG13 oder der **Vampirseuche** verfallen."],"img/tco_affe.webp")]}
CSS_T = '''
@font-face{font-family:KJV;src:url(fonts/unifrakturmaguntia-latin-400-normal.woff2)}
.tc{--mint:#bfe0c8;background:#fff;color:#151515}
.tc .md b{font-weight:700}
.tk{position:relative;container-type:inline-size;aspect-ratio:874/612;background:url(img/tco_karte.webp) center/100% auto no-repeat}
.tk .h{position:absolute;cursor:pointer;mix-blend-mode:multiply}
.tk .h:hover{background:rgba(255,232,0,.45)}
.tk .h.on{background:#fff200}
.tk .tc-nm{position:absolute;font:400 1.5cqw/1 KJV,serif;color:#111}
.trh{display:flex;align-items:baseline;gap:.4em;margin:0 0 4px;font:400 40px/1 KJV,serif}
.trh .pg{font-size:11px}
.stim{font:italic 400 17px/1.4 var(--text);margin:6px 0 0}
.dots{border:0;border-top:2px dotted #333;margin:12px 0}
.tul{margin:0;padding-left:20px;font:400 16.5px/1.5 var(--text)}
.tul li{margin:0 0 4px}
.sk{font-variant:small-caps;font-weight:700;letter-spacing:.04em;text-decoration:underline;text-underline-offset:2px}
.tex{margin:14px 0 0;font:400 16.5px/1.5 var(--text)}
.tex b.k{font-variant:small-caps;letter-spacing:.04em}
.tab{counter-reset:n;margin:6px 0 0;padding:0;list-style:none;font:400 16px/1.45 var(--text)}
.tab li{counter-increment:n;padding-left:28px;position:relative;margin:0 0 4px;cursor:pointer}
.tab li::before{content:counter(n) ".";position:absolute;left:0;font-weight:700}
.tab li.on{background:#fff200}
.tc-kr{font:400 14px/1.38 Frank,sans-serif;border-top:2px solid #111;padding-top:8px}
.tc-kr h6{margin:0;font:800 15px/1.2 Frank,sans-serif}
.tc-kr .gr{color:#8a8a8a}
.tc-kr ul{list-style:none;margin:4px 0 0;padding:0}.tc-kr li{padding-left:12px;position:relative}.tc-kr li::before{content:"▸";position:absolute;left:0;font-size:10px;top:3px}
.tc-kr img{width:62%;display:block;margin:10px auto 0}
/* A: Leitstand */
.ta{display:grid;grid-template-columns:minmax(0,52fr) minmax(0,48fr);min-height:calc(100vh - 140px)}
.ta .l{padding:16px 16px 20px 22px;position:sticky;top:0;align-self:start;border-right:2px solid #111}
.ta .tc-tt{display:flex;align-items:center;gap:16px;margin:0 0 6px}
.ta .tc-tt img{width:62px;border:1px solid #111}
.ta .tc-tt b{font:400 40px/1 KJV,serif}.ta .tc-tt i{display:block;font:500 12px var(--grotesk);font-style:normal;color:#8a887d;letter-spacing:.08em;text-transform:uppercase;margin-top:4px}
.ta .tc-reg{display:grid;grid-template-columns:repeat(2,1fr);gap:2px 18px;font:400 13px/1.45 SMono,monospace;margin-top:6px}
.ta .tc-reg span.on{background:#fff200}
.ta .seuche{margin-top:10px;background:var(--mint);padding:10px 12px;font:400 13.5px/1.4 var(--text);border:2px solid #111}
.ta .seuche b.t{font:400 20px KJV,serif;display:block}
.ta .tc-r{padding:18px 26px 24px 26px;display:grid;grid-template-columns:1fr 250px;gap:0 24px;align-content:start}
.ta .tc-r .main{grid-column:1}
.ta .tc-r .side{grid-column:2;display:flex;flex-direction:column;gap:16px}
/* B: Buchfluss */
.tb{display:grid;grid-template-columns:230px 1fr;min-height:calc(100vh - 140px)}
.tb .sl{background:var(--mint);border-right:2px solid #111;padding:10px 0;position:sticky;top:0;align-self:start;height:calc(100vh - 140px)}
.tb .sl a{display:flex;gap:8px;padding:5px 16px;font:400 13px/1.25 var(--text);color:#111;text-decoration:none}
.tb .sl a b{width:20px;font:400 16px KJV,serif}
.tb .sl a.on{background:#111;color:#fff}
.tb .sl a.k{font:500 11px var(--grotesk);letter-spacing:.08em;text-transform:uppercase;color:#3d4a40;padding-top:12px}
.tb .sl .s2{color:#8a9a8e;font-size:11px;padding:0 16px 0 44px;line-height:1.5}
.tb .c{padding:22px 30px 40px}
.tb .room{display:grid;grid-template-columns:290px 1fr;gap:30px;padding:10px 0 34px;border-bottom:2px dotted #333;margin-bottom:28px}
.tb .room .side{display:flex;flex-direction:column;gap:16px}
.tc-mini{position:relative;aspect-ratio:375.8/477;overflow:hidden;border:1px solid #ddd}.tc-mini img{position:absolute;left:0;top:-10.26%;width:232.6%}
.tc-mini .h{position:absolute;background:#fff200;mix-blend-mode:multiply;z-index:1}
.mwrap{position:relative}.mwrap .tc-mini{filter:none}
'''
def md3(s): return re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", s)
def hs(on, cls="h"):
    out = ""
    for k, (x, y, w, h) in HS.items():
        nr = int(str(k).rstrip("b"))
        out += f'<span class="{cls}{" on" if nr == on else ""}" style="left:{x}%;top:{y}%;width:{w}%;height:{h}%" title="{nr}. {NAMEN[nr]}"></span>'
    return out
def kr(k):
    return f'<div class="tc-kr"><h6>{k[0]}</h6>' + (f'<div class="gr">{md3(k[1])}</div>' if k[1] else "") + "<ul>" + "".join(f"<li>{md3(x)}</li>" for x in k[2]) + "</ul>" + (f'<img src="{k[3]}" alt="">' if k[3] else "") + "</div>"
def raumtext(R):
    h = f'<h2 class="trh">{R["nr"]}. {R["t"]}<span class="pg">S. {5 + R["nr"]}</span></h2><p class="stim">' + "<br>".join(R["st"]) + '</p><hr class="dots"><ul class="tul">' + "".join(f"<li>{md3(x)}</li>" for x in R["x"]) + "</ul>"
    for t, x in R.get("extra", []): h += f'<p class="tex"><b class="k">{t}:</b> {md3(x)}</p>'
    if "tab" in R: h += f'<p class="tex"><b class="k">{R["tab"][0]}:</b></p><ol class="tab">' + "".join(f'<li class="{"on" if i == 2 else ""}">{md3(x)}</li>' for i, x in enumerate(R["tab"][1])) + "</ol>"
    return h
reg = "".join(f'<span class="{"on" if n == 2 else ""}">{n:>2}. {NAMEN[n]}</span>' for n in range(1, 15))
ta = f'''<div class="ta tc"><div class="l"><div class="tc-tt"><img src="img/tco_cover.webp" alt=""><div><b>Tragic Castle Obsession</b><i>Die tragische Burg · Hort der Amra</i></div></div>
<div class="tk">{hs(2)}</div><div class="tc-reg">{reg}</div>
<div class="seuche"><b class="t">Der verfluchte Mond</b>Würfelt jemand außerhalb des Kampfes eine 1, wird ein zufälliger Gegenstand in seinem Besitz zum Vampir! Vampirische Gegenstände: 2 TP, 2W6 Moral …</div></div>
<div class="tc-r"><div class="main">{raumtext(R2)}</div><div class="side">{"".join(kr(k) for k in R2["kr"])}</div></div></div>'''
seite("t_a_leitstand.html", "Tragic Castle – Leitstand", ta, CSS_T, on="Tragic Castle")
def mini(nr):
    # Ausschnitt linke Burghälfte (0–43 % der Karte)
    out = ""
    for k, (x, y, w, h) in HS.items():
        n = int(str(k).rstrip("b"))
        if n == nr and x < 43: out += f'<span class="h" style="left:{x/43*100:.2f}%;top:{(y-8)/78*100:.2f}%;width:{w/43*100:.2f}%;height:{h/78*100:.2f}%"></span>'
    return f'<div class="tc-mini"><img src="img/tco_karte.webp" alt="">{out}</div>'
sl = '<a class="k">Einstieg</a><a>Warum sucht ihr die Burg?</a><a>Der verfluchte Mond</a><a>Vampirseuche · Gaben & Flüche</a><a class="k">Die Burg</a>' + "".join(f'<a class="{"on" if n == 1 else ""}"><b>{n}</b>{NAMEN[n]}</a>' + ('<div class="s2">Seelenschlamm</div>' if n == 1 else "") for n in range(1, 15))
rooms = ""
for R in (R1, R2):
    rooms += f'<div class="room"><div class="side">{mini(R["nr"])}{"".join(kr(k) for k in R["kr"])}</div><div>{raumtext(R)}</div></div>'
tb = f'<div class="tb tc"><nav class="sl">{sl}</nav><div class="c">{rooms}</div></div>'
seite("t_b_buch.html", "Tragic Castle – Buchfluss", tb, CSS_T, on="Tragic Castle")
