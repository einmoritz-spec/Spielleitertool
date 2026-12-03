#!/usr/bin/env python3
"""Phase-2-Entwürfe (Cult: Heretic + Cult: Feretory). Erzeugt HTML im Ordner darüber; Screenshots mit shot.py."""
import os, re
D = os.path.dirname(os.path.abspath(__file__)); O = os.path.dirname(D)
P1 = open(os.path.join(D, "../../phase1/src/gen.py")).read()
ICON = re.search(r"ICON = '''(.*?)'''", P1, re.S).group(1)
FNT = "../phase1/src/fonts/"; AF = "../../../../assets/fonts/"

CSS = f'''
@font-face{{font-family:SMono;src:url({FNT}space-mono-latin-400-normal.woff2)}}
@font-face{{font-family:SMono;font-weight:700;src:url({FNT}space-mono-latin-700-normal.woff2)}}
@font-face{{font-family:Frank;src:url({FNT}libre-franklin-latin-400-normal.woff2)}}
@font-face{{font-family:Frank;font-weight:700;src:url({FNT}libre-franklin-latin-700-normal.woff2)}}
@font-face{{font-family:Frank;font-weight:800;src:url({FNT}libre-franklin-latin-800-normal.woff2)}}
@font-face{{font-family:Magu;src:url({FNT}unifrakturmaguntia-latin-400-normal.woff2)}}
@font-face{{font-family:Dirt;src:url({FNT}rubik-dirt-latin-400-normal.woff2)}}
body{{overflow-x:hidden;background:var(--creme)}}
nav.sub{{display:flex;flex-wrap:wrap;padding:0 22px;background:var(--creme);border-bottom:2px solid var(--schwarz)}}
nav.sub button{{padding:9px 14px;font:500 13px/1.2 var(--grotesk);letter-spacing:.06em;text-transform:uppercase;color:#3a3a32;position:relative}}
nav.sub button.on{{background:var(--schwarz);color:var(--gelb)}}
.qz{{display:inline-block;font:700 8.5px/1 var(--grotesk);letter-spacing:.12em;text-transform:uppercase;padding:2px 4px 1px;margin-left:6px;vertical-align:2px;border:1px solid currentColor;opacity:.75}}
.qz.h{{color:#b59a00;background:#fff36a;border-color:#fff36a;opacity:1;color:#111}}
.qz.f{{background:#cfe3ee;border-color:#cfe3ee;color:#111;opacity:1}}
.pg{{font:400 11px var(--grotesk);color:#9a988b;margin-left:8px;text-decoration:underline dotted}}
.ann{{position:absolute;z-index:50;background:var(--pink);color:#fff;font:700 13px/1.3 var(--grotesk);padding:6px 10px;max-width:270px;box-shadow:0 0 0 2px #000}}
.ann b{{display:inline-block;background:#000;color:var(--gelb);padding:0 6px;margin-right:6px}}
'''

def reiter(tabs, on):
    t = "".join('<button class="%s">%s</button>' % ("on" if x == on else "", x) for x in tabs)
    return '<nav class="reiter">' + t + '<span class="sp"></span></nav>'
def sub(items, on):
    return '<nav class="sub">' + "".join('<button class="%s">%s</button>' % ("on" if re.sub("<.*?>", "", a) == on else "", a) for a in items) + '</nav>'
SPIEL = ["Spieltisch", "Abenteuer", "Kreaturen", "Tabellen"]; NACH = ["Die sterbende Welt", "Die Regeln", "Die Verdammten"]

def seite(name, css, body):
    open(os.path.join(O, name), "w").write(f'''<!doctype html><html lang="de"><head><meta charset="utf-8">
<link rel="stylesheet" href="../../../moerkborg/style.css"><style>{CSS}{css}</style></head><body>{ICON}{body}</body></html>''')

def md(s): return re.sub(r"\*(.+?)\*", r"<i>\1</i>", re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", s))

# ============ Klasse: Gotteslästerlicher Singvogel ============
SB = dict(
 intro="Stets Überbringer unwillkommener Klänge, ließ dich deine Berufung als Barde mittellos und verrufen zurück … bis zu jenem reuevollen Tag, an dem ein Wesen von gottlosem Charakter dir das Geschäft deines Lebens anbot. Deine Seele mag schreien, doch deine Kehle singt süß, und dein Beutel noch süßer. Ein kleiner Preis.",
 start="Beginnt mit **4W6×10 s** und **W2 Omen.**", tp="**TP:** Zähigkeit + W6",
 handel=["In einem Abort gleich vor Grift.", "Versteckt vor Wachen in Galgenbeck.", "Im Schlafgemach eines Wästland-Adligen.", "Träumend in einem vergessenen Graben.", "In einer Gefängniszelle in Schleswig.", "Minuten vor dem Erfrieren auf dem Weg nach Alliáns."],
 faeh="Deine gesteigerte Persönlichkeit wiegt eine verschacherte Seele auf: würfle **3W6+2** für Präsenz. Ein hartes Leben hat dich für ein frühes Grab bestimmt: würfle **3W6−2** für Zähigkeit. Würfle W6 auf der Waffentabelle und W3 auf der Rüstungstabelle. Dich umgibt überall eine Aura unnatürlichen Charmes, die Feinde verunsichert und Freunde beruhigt: **Gib eine Anwendung deiner täglichen Mächte aus, um W6 zu einer Moralprobe zu addieren oder davon abzuziehen.**",
 schluss="Als du den Handel um Leib und Seele schlossest, erhieltest du eines (1) der folgenden verfluchten Instrumente:",
 inst=[("Schicksalsdarmpfeifen", "Dieses Gemenge aus zusammengenähten, haarigen Darmsäcken hat hervorstehende Knochenpfeifen. Bläst du hinein, befällt Zuhörer deiner Wahl unirdischer Hunger, als hätten sie eine Woche gehungert."),
       ("Schmerzleier", "Wer dieses Saitending aus Holz und Blut kurbelt, erzeugt ein dröhnendes Summen, das Kreaturen in den Ohren schmerzt, die eine Präsenzprobe SG12 nicht bestehen. In der ersten gespielten Runde W2 Schaden, in den folgenden W4 und mehr."),
       ("Rückgrathülse", "Schlägt jemand diese Trommel aus einem Höllenpanzer, würfle 2W6:<br><b>6+</b> Alle außer dir testen Geschicklichkeit SG14 oder stürzen.<br><b>11</b> Wähle W4 Kreaturen, die dich hören: Ihr Rückgrat bricht wie Reisig. Heute nicht mehr nutzbar.<br><b>12</b> Deine Ohren hören nicht auf zu klingeln: 24 Stunden taub.<br>Taugt auch als Schild."),
       ("Des Teufels Grundwasser", "Das Horn einer beelzebubonischen Kreatur aus den tiefsten Tiefen der Endlosen See. Geblasen füllen sich die Lungen deiner Feinde mit Meerwasser, wenn sie eine Zähigkeitsprobe SG14 nicht bestehen; sie brauchen eine Runde, um es auszuhusten."),
       ("Mund-zu-Mund-Orgel", "Spiele diese knöcherne Maultrommel, und ein gebrochener Zuhörer erhält sofort W4 TP zurück. Er kann nicht sprechen, bis seine TP vollständig zurück sind."),
       ("Laute des grausamen Rohlings", "Angeschlagen vertauscht der Klang dieses axtförmigen Instruments (W8 Schaden) für W6 Tage Stärke und Präsenz aller, die ihn hören. Wiederholtes Zuhören wirkt nicht.")])

KLASSEN = ["Charakter erschaffen", "Waffen & Rüstung", "Ausrüstung", "Gezahnter Deserteur", "Gossengeborener Abschaum", "Esoterischer Einsiedler", "Elendes Königtum", "Ketzerischer Priester", "Okkulter Kräutermeister",
           "Gotteslästerlicher Singvogel<span class='qz h'>Heretic</span>", "Häutender Vikar<span class='qz h'>Heretic</span>", "Verfluchter Hautwandler<span class='qz f'>Feretory</span>", "Prophet des toten Gottes<span class='qz f'>Feretory</span>", "Verlorener Philosoph<span class='qz f'>Feretory</span>",
           "Unheroische Taten<span class='qz h'>Heretic</span>", "Sternzeichen", "Krankheiten & Heilmittel", "Unheilige Wiederkehr"]
def seitenleiste(on):
    return '<aside class="sl">' + "".join('<a class="%s">%s</a>' % ("on" if re.sub("<.*?>", "", k).startswith(on) else "", k) for k in KLASSEN) + '</aside>'
CSS_K = '''
.lay{display:grid;grid-template-columns:230px 1fr;min-height:calc(100vh - 104px)}
.sl{background:var(--gelb);padding:0;display:flex;flex-direction:column}
.sl a{display:block;padding:7px 12px;font:600 12.5px/1.25 var(--grotesk);color:#111;border-bottom:1px solid rgba(0,0,0,.08)}
.sl a.on{background:#111;color:var(--gelb)}
.sl a .qz{font-size:7.5px;padding:1px 3px 0;margin-left:5px;opacity:1}
.sl a.on .qz{background:#fff36a;color:#111}
'''

# --- K-A: Heretic-Look im App-Raster ---
def inst_karten():
    return "".join(f'<div class="hk"><span class="hn">{i+1}.</span><h4>{t}</h4><p>{x}</p></div>' for i, (t, x) in enumerate(SB["inst"]))
body = reiter(NACH, "Die Verdammten") + '<div class="lay">' + seitenleiste("Gotteslästerlicher") + f'''
<main class="hp">
 <div class="hkopf">
  <div class="hbild"><img src="src/img/songbird_bild.png"></div>
  <div class="htxt">
   <img class="siegel" src="src/img/siegel.png">
   <h1 class="htit">Gotteslästerlicher<br>Singvogel<a class="pg">S. 10</a></h1>
   <div class="hunter"><span>Eine Bardenklasse</span> von Karl Druid</div>
   <p class="hintro">{md(SB["intro"])}</p>
   <p class="hmark"><mark>{md(SB["start"])}</mark><br><mark>{md(SB["tp"])}</mark></p>
   <div class="h2sp">
    <div><h3 class="hfr">Ein Handel wurde geschlossen <small>(W6)</small></h3>
     <ol class="hol">{"".join("<li>%s</li>" % x for x in SB["handel"])}</ol></div>
    <div><h3 class="hfr">Fähigkeiten</h3><p class="hm">{md(SB["faeh"])}</p></div>
   </div>
  </div>
 </div>
 <p class="hm hsch">{SB["schluss"]}</p>
 <div class="hgrid">{inst_karten()}</div>
</main></div>
<div class="ann" style="left:270px;top:118px"><b>A</b>App-Raster im Heretic-Look: weißes Papier, gelbe Markierungen, Siegel, Mono-Text, Fraktur-Zwischentitel. Instrumente als Karten.</div>
<div class="ann" style="left:24px;top:640px;max-width:190px"><b>i</b>Neue Klassen stehen bei den alten, kleines Buch-Abzeichen.</div>'''
CSS_H = '''
.hp{background:#fff;padding:26px 34px 40px;color:#111}
.hkopf{display:grid;grid-template-columns:minmax(280px,34%) 1fr;gap:30px}
.hbild img{width:100%;display:block}
.htxt{position:relative}
.siegel{position:absolute;right:0;top:-6px;width:118px}
.htit{margin:0;font:400 50px/.9 Dirt,sans-serif;text-transform:uppercase;letter-spacing:-.01em;max-width:calc(100% - 130px)}
.htit .pg{font-size:11px;letter-spacing:0;vertical-align:top}
.hunter{margin:10px 0 14px;font:400 12px/1 SMono,monospace}
.hunter span{display:inline-block;background:#ffe500;padding:3px 8px;margin-right:8px;font-weight:700;text-transform:uppercase;letter-spacing:.06em}
.hintro{font:700 14px/1.5 SMono,monospace;max-width:640px;margin:0 0 10px}
.hmark{font:400 14px/1.9 SMono,monospace;margin:0 0 16px}
.hmark mark{background:#ffe500;padding:1px 4px}
.h2sp{display:grid;grid-template-columns:1fr 1.25fr;gap:26px}
.hfr{margin:0 0 6px;font:400 25px/1 "MB Fraktur",serif}.hfr small{font-size:.6em}
.hol{margin:0;padding:0;list-style:none;counter-reset:n;font:400 13px/1.45 SMono,monospace}
.hol li{counter-increment:n;padding:3px 0 3px 26px;position:relative;border-bottom:1px solid #ddd}
.hol li::before{content:counter(n);position:absolute;left:4px}
.hm{font:400 13px/1.5 SMono,monospace;margin:0}
.hsch{margin:26px 0 10px;font-style:italic}
.hgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:0;border-top:2px solid #111}
.hk{padding:12px 16px 14px;border-bottom:1px solid #111;border-right:1px solid #111;font:400 12.5px/1.45 SMono,monospace}
.hk:nth-child(3n){border-right:0}
.hk .hn{font:700 13px SMono,monospace}
.hk h4{display:inline;margin:0 0 0 4px;font:700 13px/1.3 SMono,monospace;text-transform:uppercase;letter-spacing:.03em}
.hk p{margin:6px 0 0}
'''
seite("k_a_klasse.html", CSS_K + CSS_H, body)

FIT = "<script>document.fonts.ready.then(function(){document.querySelectorAll('.xb').forEach(function(e){var k=1;while(e.scrollHeight>e.clientHeight+1&&k>.4){k-=.03;e.style.fontSize='calc(var(--fs) * '+k+' * 100cqw / 838.6)'}})})</script>"
# --- K-B: Originalseite nachgebaut (Bildseite + Textseite) ---
W = 838.6; Hh = 595.3
def B(x, y, w, h, html, fs=7, cls=""):
    return f'<div class="xb {cls}" style="left:{x/W*100:.2f}%;top:{y/Hh*100:.2f}%;width:{w/W*100:.2f}%;height:{h/Hh*100:.2f}%;--fs:{fs}">{html}</div>'
xo = 419.3
inst = "".join(B(xo+218, y, 90 if i == 0 else 172, h, f'<b>{i+1}. {t.upper()}</b><br>{x}') for i, ((t, x), (y, h)) in enumerate(zip(SB["inst"], [(46, 118), (170, 66), (242, 110), (357, 64), (429, 46), (482, 56)])))
blocks = (B(xo+28, 30, 180, 104, "Gottes-<br>lästerlicher<br>Singvogel", 25, "tit") + B(xo+80, 134, 80, 10, "EINE BARDENKLASSE", 7.2, "gelb") + B(xo+86, 148, 70, 10, "von <b>Karl Druid</b>", 7.2) +
          B(xo+37, 178, 156, 84, md(SB["intro"]), 7.2, "fett") + B(xo+40, 270, 150, 24, f'<mark>{md(SB["start"])}</mark><br><mark>{md(SB["tp"])}</mark>', 7.2) +
          B(xo+37, 302, 165, 82, '<span class="ofr">Ein Handel wurde geschlossen (W6)</span>' + "".join(f"<br>{i+1}&nbsp;&nbsp;{x}" for i, x in enumerate(SB["handel"])), 7) +
          B(xo+37, 390, 168, 120, '<span class="ofr">Fähigkeiten</span><br>' + md(SB["faeh"]), 7) + B(xo+37, 514, 165, 30, SB["schluss"], 7) + inst)
body = reiter(NACH, "Die Verdammten") + '<div class="lay">' + seitenleiste("Gotteslästerlicher") + f'''
<main class="op"><div class="otit">GOTTESLÄSTERLICHER SINGVOGEL <i>Heretic · Karl Druid</i><a class="pg">S. 10–11</a></div>
<div class="osp"><img src="src/img/songbird_bild.png" class="obild"><img src="src/img/songbird_seite.png" class="oseite">{blocks}</div></main></div>{FIT}
<div class="ann" style="left:600px;top:150px"><b>B</b>Originalseite nachgebaut wie bei den Kurz-Verliesen: Bild + Textseite, deutscher Text an den Originalstellen, Lupe beim Überfahren.</div>'''
CSS_O = '''
.op{background:#e9e6dc;padding:16px 26px 30px}
.otit{font:500 12px/1 var(--grotesk);letter-spacing:.08em;color:#444;margin-bottom:12px}.otit i{color:#888;margin-left:8px}
.osp{position:relative;container-type:inline-size;aspect-ratio:838.6/595.3;max-width:1150px;box-shadow:0 2px 14px rgba(0,0,0,.25)}
.osp img{position:absolute;top:0;height:100%;width:50%}.xbild{left:0}.oseite{left:50%}
.xb{position:absolute;font:400 calc(var(--fs) * 100cqw / 838.6)/1.3 SMono,monospace;color:#111;overflow:hidden}
.xb.tit{font:400 calc(var(--fs) * 100cqw / 838.6)/.86 Dirt,sans-serif;text-transform:uppercase;hyphens:manual}
.xb.gelb{background:#ffe500;text-align:center;font-weight:700}
.xb.fett{font-weight:700}
.xb mark{background:#ffe500}
.xb .ofr{font:400 1.9em/1.2 "MB Fraktur",serif}
'''
seite("k_b_original.html", CSS_K + CSS_O, body)

# ============ Kreaturen ============
KR = [
 dict(img="src/img/bitor_bild.png", t="Moorbitor", typ="Gliederfüßer · Heretic", tp=8, mo="–", rue="Gummiartiges Chitin −W4", ang="Biss W4 + Gift (Zähigkeit SG6 oder Tod)", st="bitor",
      x="Raupenartige, hundertfüßige Gliederfüßer, von Unwissenden und Groben Bitor genannt. Ein typisches Exemplar wird von Stein, Mörtel und Holz etwa zwei Meter lang. Seine bohrerartigen Kiefer triefen vor ätzendem Gift."),
 dict(img="src/img/nurse_bild.png", t="Verfaulte Pflegerin", typ="Untote · Heretic", tp="–", mo="–", rue="–", ang="Unmöglich zu fassen", st="nurse",
      x="Verborgen vor neugierigen Blicken und mit spitzen Fingern hausen die Pflegerinnen unter der Erde. Präsenz SG14, um ihrem Geistesgefängnis zu entkommen; jede Runde sinkt eine zufällige Fähigkeit um 1."),
 dict(img="src/img/eule.png", t="Aaseulen", typ="Sarkash · Feretory", tp=2, mo="–", rue="–", ang="Biss/Klauen W4", st="fer",
      x="Fressen nur, was in der Nacht zuvor gestorben ist."),
 dict(img="src/img/heulbaer.png", t="Heulbären", typ="Sarkash · Feretory", tp=18, mo="–", rue="Fell −W2", ang="Biss/Klauen W8", st="fer",
      x="Man sagt, Heulbären locken Beute, indem sie wie Sterbende wimmern. Manche formen sogar Worte wie „HILFE“."),
]
def kkarte(k):
    return f'''<div class="kk {k["st"]}"><div class="kb"><img src="{k["img"]}"></div><div class="kt"><h3>{k["t"]}</h3><div class="ty">{k["typ"]}</div>
<div class="kw"><b>TP</b> {k["tp"]} · <b>Moral</b> {k["mo"]} · {k["rue"]}<br><b>{k["ang"]}</b></div><p>{k["x"]}</p></div></div>'''
CSS_KR = '''
.kg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px;padding:22px}
.kk{background:#fff;border:2px solid #111;display:flex;flex-direction:column}
.kk .kb{aspect-ratio:4/3;overflow:hidden;background:#111;height:auto}.kk .kb img{width:100%;height:100%;cursor:default;object-fit:cover;object-position:50% 20%}
.kk{color:#111}.kt{padding:10px 12px 12px;font:400 12.5px/1.4 SMono,monospace}
.kt h3{margin:0;font:400 30px/1 var(--plakat);text-transform:uppercase}
.ty{font:500 10.5px var(--grotesk);letter-spacing:.1em;text-transform:uppercase;color:#777;margin:3px 0 8px}
.kw{border-top:2px solid currentColor;border-bottom:1px solid currentColor;padding:5px 0;margin-bottom:6px;font-size:12px}
.kt p{margin:0}
.kk.bitor{background:#14100a;color:#e8e4d8;border-color:#14100a}.kk.bitor h3{font:400 38px/1 "Covered",cursive;color:#3dff2a;text-transform:none}
.kk.nurse{background:#000;color:#f2f2f2;border-color:#000}.kk.nurse h3{color:#fff}.kk.nurse .kw{border-color:#ff4fa3}.kk.nurse .ty{color:#ff4fa3}
.kk.fer{background:#dbeaf2}.kk.fer h3{font:400 30px/1 "MB Fraktur",serif;text-transform:none}.kk.fer .kw b:first-child{background:#ffe500}
@font-face{font-family:Covered;src:url(../../../assets/fonts/mb-covered-by-your-grace-latin-400-normal.woff2)}
'''
SUBK = ["Grundbuch", "Ausgestoßene", "Apokryphen", "Monströse Völker", "Heretic", "Feretory"]
body = reiter(SPIEL, "Kreaturen") + sub(SUBK, "Heretic") + '<div class="kg">' + "".join(kkarte(k) for k in KR) + '</div>' + \
 '<div class="ann" style="left:540px;top:64px"><b>A</b>Je Buch ein eigener Unterpunkt (wie Apokryphen). Jede Karte trägt das Design ihres Buchs: Moorbitor giftgrün auf Schwarz, Pflegerin schwarz/pink, Feretory-Tiere auf hellblauem Papier mit Fraktur.</div>'
seite("q_a_kreaturen.html", CSS_KR, body)
body = reiter(SPIEL, "Kreaturen") + sub(["Alle", "Grundbuch", "Ausgestoßene", "Apokryphen", "Monströse Völker"], "Alle") + \
 '<div class="chips"><span>Quellen:</span><b class="on">Grundbuch</b><b class="on">Apokryphen</b><b class="on h">Heretic</b><b class="on f">Feretory</b><b>Ausgestoßene</b></div>' + \
 '<div class="kg">' + "".join(kkarte(k).replace('<div class="ty">', '<div class="ty"><span class="qz %s">%s</span> ' % (("h", "Heretic") if "Heretic" in k["typ"] else ("f", "Feretory"))) for k in KR) + '</div>' + \
 '<div class="ann" style="left:640px;top:64px"><b>B</b>Alle Kreaturen gemischt, Buch-Abzeichen auf jeder Karte, Quellen-Filter als Schalter.</div>'
seite("q_b_kreaturen.html", CSS_KR + '.chips{display:flex;gap:8px;align-items:center;padding:14px 22px 0;font:500 12px var(--grotesk)}.chips b{font-weight:600;border:1.5px solid #111;padding:4px 10px;color:#777}.chips b.on{color:#111;background:#fff}.chips b.h.on{background:#fff36a}.chips b.f.on{background:#cfe3ee}', body)

# ============ Unheroische Taten (W66) ============
FEATS = [(14, "Blutige Knöchel", "Jahre des Faustkampfs haben deine Hände in tödliche Keulen verwandelt. Sie sind schwer von den Narben Schuldiger und Unschuldiger.", ["Deine waffenlosen Angriffe verursachen W6 Schaden und ignorieren leichte Rüstung. Diese Tat kannst du ein zweites Mal wählen (W8, ignoriert mittlere Rüstung) und ein drittes Mal (W10, ignoriert jede Rüstung).", "Patzt du bei einem waffenlosen Angriff, brichst du dir die Hand und erleidest den Schaden selbst."]),
 (15, "Blutpakt", "Es ist eine grausame Welt, um ganz allein darin zu sein, aber du hast einen Weg gefunden, diesem Schicksal zu entgehen.", ["Schließe einen Blutpakt mit einem willigen Teilnehmer. Ihr könnt euch über jede Entfernung durch Gedanken verständigen. Das vergeht nie. Was einer erlebt, erlebt auch der andere – auch Verletzung und Tod."]),
 (16, "Blutrausch", "Der Rausch des Kampfes macht süchtig. Du jagst ständig diesem Hoch nach. Töten oder getötet werden.", ["Tötet ein Angriff eine Kreatur, musst du dich bewegen und eine weitere angreifen (auch Verbündete) und addierst W6 Schaden je erschlagener Kreatur. Dein Ansturm endet, wenn du nicht tötest; erschöpft fällst du zu Boden und verlierst deinen nächsten Zug."]),
 (21, "Knochenschnitzer", "Du hältst nichts davon, Dinge verkommen zu lassen, auch nicht die Gefallenen.", ["Aus menschlichen Leichen fertigst du Ausrüstung von seltsam hoher Güte: eine W6-Waffe aus den Knochen 1 Leiche, einen Schild aus 5, leichte Rüstung aus 10."]),
 (22, "Schlachter", "Du hast schon Vieh und Geflügel in kleine Stücke gehackt. Menschen sind nicht so anders.", ["Stirbt ein Verbündeter neben dir, teste Geschicklichkeit SG12 für eine rasche, lebensrettende Operation – er ist dann stattdessen gebrochen. Stirbt er doch, machst du aus der Leiche W4 Rationen."]),
 (34, "Unheilsbote", "Du spürst einen dunklen Segen durch deine Adern strömen. Du hast dich der schwarzen Scheibe verschrieben, die die Sonne verdecken wird.", ["Du erhältst maximal 4 Omen statt 2. Solange du lebst, würfelt die SL jeden Tag zwei Elendswürfel."])]
def feat(n, t, fl, rg):
    return f'<div class="ft"><h4><span>{n}.</span> {t}</h4><p class="fl">{fl}</p>' + "".join(f'<p class="rg"><i>⟶</i>{r}</p>' for r in rg) + '</div>'
CSS_F = '''
.fw{color:#111;background:#fff;padding:24px 30px 40px}
.fkopf{display:flex;gap:28px;align-items:flex-end;border-bottom:3px solid #111;padding-bottom:14px;margin-bottom:6px}
.fkopf h1{margin:0;font:800 74px/.8 Frank,sans-serif;letter-spacing:-.04em;text-transform:uppercase;transform:scaleY(1.25);transform-origin:bottom}
.fkopf p{margin:0;font:400 26px/1.05 "MB Fraktur",serif;max-width:360px}
.fkopf .reg{font:400 12.5px/1.5 SMono,monospace;max-width:520px;margin-left:auto}
.fg{display:grid;grid-template-columns:repeat(3,1fr);gap:0}
.ft{padding:14px 18px 16px;border-bottom:1px solid #111;border-right:1px solid #ccc}
.ft:nth-child(3n){border-right:0}
.ft h4{margin:0 0 6px;font:700 17px/1.15 Frank,sans-serif;letter-spacing:-.01em}
.ft h4 span{font-weight:800}
.fl{margin:0 0 8px;font:400 14.5px/1.4 var(--text)}
.rg{margin:0 0 6px;font:italic 400 12.5px/1.45 SMono,monospace;position:relative;padding-left:30px}
.rg i{position:absolute;left:0;font-style:normal;letter-spacing:-.2em;color:#444}
.wtab{display:flex;gap:2px;margin:12px 0 14px;font:700 11px SMono,monospace}
.wtab b{padding:4px 8px;border:1.5px solid #111}.wtab b.on{background:#ffe500}
'''
body = reiter(NACH, "Die Verdammten") + '<div class="lay">' + seitenleiste("Unheroische") + f'''<main class="fw">
<div class="fkopf"><h1>Unheroische<br>Taten</h1><p>Würfle W66 oder erlange eine Tat als erzählerische Errungenschaft.<a class="pg">S. 4–9</a></p>
<div class="reg">Wenn du besser wirst und keine optionale Klasse nutzt, kannst du stattdessen eine Tat würfeln. Du kannst auch eine zusätzliche Tat erhalten, wenn du eine Fähigkeit von 3 oder mehr verbesserst (höchstens 3).</div></div>
<div class="wtab"><b class="on">11–16</b><b>21–26</b><b>31–36</b><b>41–46</b><b>51–56</b><b>61–66</b></div>
<div class="fg">{"".join(feat(*x) for x in FEATS)}</div></main></div>
<div class="ann" style="left:820px;top:128px"><b>i</b>W66 als Raster, Taten als Karten in Heretic-Typo (Grotesk-Titel, Serifen-Text, kursive Mono-Regel mit langem Pfeil).</div>'''
seite("t_taten.html", CSS_K + CSS_F, body)

# ============ Abenteuer: Graves Left Wanting (Leitstand) ============
ORTE = [(1, "Der erwürgte Baum", 12.4, 3.6), (2, "Die Pestgrube", 34.5, 25.5), (3, "Der Ursprungsbrunnen", 12.0, 92), (4, "Maus’ Vomatorium", 77.5, 66),
        ("", "Die Kanalisation des Schattenkönigs", 26, 7), ("", "Bau des Schabenhirten", 31.5, 18), ("", "Katakombengang", 13, 47), ("", "Erhards Grab", 34, 56), ("", "Siebkammer", 70, 51), ("", "Die Hütte des Totengräbers", 90, 92)]
def ort(n, t, x, y, on=False):
    return f'<span class="gl{" on" if on else ""}" style="left:{x}%;top:{y}%">{"<i>%s</i>" % n if n else ""}{t}</span>'
CSS_G = '''
.gl-w{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(380px,1fr);gap:0;background:#ece8dc;min-height:calc(100vh - 150px)}
.gk{position:sticky;top:0;align-self:start;padding:18px}
.gkarte{position:relative;container-type:inline-size;aspect-ratio:2/1.418;background:url(src/img/friedhof_l.png) left/50% 100% no-repeat,url(src/img/friedhof_r.png) right/50% 100% no-repeat;box-shadow:0 2px 10px rgba(0,0,0,.2)}
.gl{position:absolute;transform:translate(-50%,-50%);background:#111;color:#fff;font:700 1.15cqw/1.15 var(--text);text-transform:uppercase;letter-spacing:.04em;padding:.25em .5em;white-space:nowrap;cursor:pointer}
.gl i{display:inline-block;background:#a35aa8;color:#fff;border-radius:50%;width:1.5em;height:1.5em;text-align:center;line-height:1.5em;font-style:normal;margin-right:.4em}
.gl.on{background:#ffe500;color:#111;box-shadow:0 0 0 .3cqw #111}
.gtit{font:400 46px/1 "MB Fraktur",serif;text-align:center;margin:12px 0 2px}.gtit2{text-align:center;font:400 12px SMono,monospace;letter-spacing:.2em}
.gr{background:#fff;padding:26px 34px 40px;color:#111;border-left:2px solid #111}
.gr h2{margin:0;font:400 50px/1 "MB Fraktur",serif}
.gr .the{font:400 13px var(--text);letter-spacing:.3em;text-transform:uppercase}
.gr .st{font:400 16px/1.45 var(--text);margin:8px 0 12px}
.gr ul{margin:0 0 14px;padding-left:18px;font:400 15px/1.5 var(--text)}
.gr h5{margin:16px 0 4px;font:700 14px/1.2 Frank,sans-serif;border-bottom:2px solid #111;padding-bottom:3px}
.gr ol{margin:0;padding:0;list-style:none;font:400 13px/1.4 SMono,monospace}
.gr ol li{display:grid;grid-template-columns:26px 1fr;border-bottom:1px solid #bbb;padding:4px 0}
.gr .sar{font:400 15px/1.45 var(--text)}
.wz{display:flex;gap:6px;margin:14px 0 0;flex-wrap:wrap}.wz b{font:700 11px SMono,monospace;background:#111;color:#fff;padding:5px 8px}
'''
body = reiter(SPIEL, "Abenteuer") + sub(["Rotblack Sludge", "Mordverlies", "Black Bvrn Bridge", "Flails Akimbo", "Forbidden Gate", "Buskstätt", "Vaults of Unfaith", "Tragic Castle", "Graves Left Wanting<span class='qz h'>Heretic</span>", "Sumpfhexe<span class='qz h'>Heretic</span>", "Death Ziggurat<span class='qz f'>Feretory</span>", "Goblin Grinder<span class='qz f'>Feretory</span>"], "Graves Left Wanting") + f'''
<div class="gl-w"><div class="gk"><div class="gkarte">{"".join(ort(n, t, x, y, t == "Die Pestgrube") for n, t, x, y in ORTE)}</div>
<div class="wz"><b>Pfade (W4)</b><b>Zufallsbegegnung (W10)</b><b>Was ihr über Graven-Tosk wisst (W6)</b><b>Sinnestrübungen (W8)</b></div></div>
<div class="gr"><div class="the">Die</div><h2>Pestgrube<a class="pg">S. 22</a></h2>
<p class="st"><i>Widerlicher Gestank. Erleuchtet von Mondlicht in der Farbe saurer Milch. Umringt von suppigem Nebel, dessen Schwaden bisweilen hinabkriechen.</i></p>
<ul><li><b>Leichen</b> in unterschiedlichen Stadien der Verwesung.</li><li><b>Jede Richtung:</b> Der Friedhof.</li><li><b>Westen:</b> Ruinentunnel zu Erhards Grab.</li></ul>
<h5>Die Leichen plündern (W6, zweimal würfeln)</h5>
<ol><li><b>1.</b>3W10 Silber.</li><li><b>2.</b>W4 scheinbar essbare Rationen Trockenfleisch.</li><li><b>3.</b>Anhänger mit dem Bildnis eines mundlosen Mannes.</li><li><b>4.</b>Rostiges, aber brauchbares Kurzschwert (W4 Schaden).</li><li><b>5.</b>3 m Seil, die Schlinge noch fest geknotet.</li><li><b>6.</b>Beutel weißes Pulver (gewinnt automatisch den nächsten Initiativewurf). Enthält W6 Dosen.</li></ol>
</div></div>
<div class="ann" style="left:24px;top:640px;max-width:300px"><b>i</b>Leitstand wie Tragic Castle: Friedhofskarte links (Doppelseite, Namen deutsch auf die Originalbalken), Ort rechts. Szenarien der Cult-Bücher stehen in der Abenteuer-Leiste mit Abzeichen.</div>'''
seite("a_graves.html", CSS_G, body)

# ============ Reisen durch die Sterbenden Lande + Jagd (Feretory) ============
RE = [("Graven-Tosk", 59.6, 37.2), ("Grift", 87.7, 43), ("Galgenbeck", 54.5, 53.4), ("Schleswig", 45.7, 64.3), ("Alliáns", 41.6, 24.3), ("Bergen<br>Chrypt", 16.4, 58.4), ("Tal der<br>unglücklichen<br>Toten", 32.5, 52.6), ("Múr", 72.8, 49.9), ("Die<br>Endlose<br>See", 84, 65.6), ("Die<br>Endlose<br>See", 24, 36.6)]
DI = [("W8+6",51.7,31.4),("W10+10",49.5,40.8),("W6+6",56.9,44.2),("W6+6",63.2,51),("W6+4",79.2,46.1),("W6+5",45.6,52),("W6+4",49.8,58.1),("W8+2",24,55.8),("W10+8",33,60.9),("W12+12",69.3,58.9),("W12+12",36.4,42.9)]
TIERE = [(1, "Aaseulen", "Fressen nur, was in der Nacht zuvor gestorben ist.", "TP 2 · Moral – · Biss/Klauen W4", "src/img/eule.png"),
         (2, "Dolchigel", "Trägt Dolche auf dem Rücken – vielleicht traut er deshalb niemandem und rollt sich gereizt zu einer großen Mordkugel ein.", "TP 14 · Moral 10 · Dolchrücken −W6 · Biss/Dolche W6", ""),
         (3, "Mulchhörnchen (W4)", "Fressen Erde und schmecken ungefähr genauso.", "TP 1 · Moral 3 · Biss/Klauen 1", ""),
         (4, "Skelettelche (W4)", "Tragen ihre Knochen außen. Gut zur Verteidigung, doch stumpfe Waffen richten immer Höchstschaden an.", "TP 9 · Moral 8 · Exoskelett −W6 · Geweih W6", ""),
         (5, "Kehlschlitzer-Grasmücke", "Die winzige (Angriff und Verteidigung SG14) Grasmücke hat den schärfsten Schnabel aller Vögel Sarkashs.", "TP 1 · Moral – · Schnabel W10", ""),
         (6, "Heulbären", "Locken Beute, indem sie wie Sterbende wimmern. Manche formen sogar Worte wie „HILFE“.", "TP 18 · Moral – · Fell −W2 · Biss/Klauen W8", "src/img/heulbaer.png")]
CSS_R = '''
.rw{color:#111;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.35fr);background:#fff;min-height:calc(100vh - 150px)}
.rk{padding:18px 20px;border-right:2px solid #111}
.rkarte{position:relative;container-type:inline-size;aspect-ratio:875/1241;background:url(src/img/reise_karte.png) center/100% 100%;max-height:calc(100vh - 190px);margin:0 auto}
.rd{position:absolute;transform:translate(-50%,-50%);font:700 1.7cqw/1 SMono,monospace;background:#ffe500;padding:.15em .3em}
.ro{position:absolute;transform:translate(-50%,-50%);text-align:center;font:400 1.8cqw/1.1 SMono,monospace;font-weight:700;text-transform:uppercase;white-space:nowrap;padding:.2em .4em;cursor:pointer}
.ro.on{background:#111;color:#ffe500}
.rtit{position:absolute;left:6%;top:7%;font:400 5.6cqw/.95 "MB Fraktur",serif}
.rtx{position:absolute;left:6%;top:23%;width:26%;font:400 1.75cqw/1.4 SMono,monospace}
.rtx mark{background:#ffe500}
.rr{padding:22px 30px}
.rr h2{margin:0;font:400 64px/1 "MB Fraktur",serif;display:flex;align-items:baseline;gap:14px}.rr h2 small{font:400 22px var(--text)}
.rr .einl{font:400 13px/1.5 SMono,monospace;margin:6px 0 16px;max-width:680px}
.tg{display:grid;grid-template-columns:repeat(3,1fr);gap:0;border-top:2px solid #111}
.tq{padding:12px 14px 14px;border-bottom:1px solid #111;border-right:1px solid #111;font:400 14px/1.4 var(--text);color:#111}
.tq:nth-child(3n){border-right:0}
.tq img{width:100%;aspect-ratio:4/3;object-fit:cover;margin-bottom:8px;display:block}
.tq .rn{display:inline-block;background:#ffe500;font:700 13px SMono,monospace;padding:2px 7px;margin-right:6px}
.tq b.rt{font:700 13px/1.2 SMono,monospace;text-transform:uppercase}
.tq .rw2{display:block;margin-top:6px;font:400 12px/1.4 SMono,monospace;border-top:1px solid #999;padding-top:4px}
.rtabs{display:flex;gap:0;margin:0 0 14px;flex-wrap:wrap}.rtabs b{font:500 12px var(--grotesk);letter-spacing:.06em;text-transform:uppercase;padding:6px 10px;border:1.5px solid #111;margin:-1px 0 0 -1px}.rtabs b.on{background:#111;color:#ffe500}
'''
body = reiter(SPIEL, "Tabellen") + sub(["Unterwegs", "Reisen<span class='qz f'>Feretory</span>", "Jagd<span class='qz f'>Feretory</span>", "Anfang", "Verlies", "Verliese", "Etablissements", "Auftragstafeln", "Beschwörungen", "Psalmen", "Gegenstände<span class='qz f'>Feretory</span>"], "Jagd") + f'''
<div class="rw"><div class="rk"><div class="rkarte"><div class="rtit">Reisen durch<br>die Sterbenden<br>Lande</div>
<div class="rtx">Dies sind <mark>Entfernungen in Reisetagen</mark> zwischen den Orten des geschundenen Landes. Abseits bekannter Straßen kann es länger dauern.</div>
{"".join('<span class="ro%s" style="left:%s%%;top:%s%%">%s</span>' % (" on" if t.startswith("Bergen") else "", x, y, t) for t, x, y in RE)}{"".join('<span class="rd" style="left:%s%%;top:%s%%">%s</span>' % (x, y, t) for t, x, y in DI)}</div></div>
<div class="rr"><div class="rtabs">{"".join('<b class="%s">%s</b>' % ("on" if r == "Sarkash" else "", r) for r in ["Tveland", "Sarkash", "Graven-Tosk", "Grift", "Kergüs", "Wästland", "Onda-See", "Tal der unglücklichen Toten", "Bergen Chrypt"])}</div>
<h2>Sarkash <small>W6</small><a class="pg">S. 13</a></h2>
<p class="einl">Wann immer der Magen knurrt und kein Gasthaus in Sicht ist, würfle auf der Tabelle der Gegend, in der ihr seid. Optional: Würfle einen Missgeschick-Wurf (W10).</p>
<div class="tg">{"".join(f'<div class="tq">{"<img src=%s>" % i if i else ""}<span class="rn">{n}</span><b class="rt">{t}</b><br>{x}<span class="rw2">{w}</span></div>' for n, t, x, w, i in TIERE)}</div></div></div>
<div class="ann" style="left:24px;top:700px;max-width:300px"><b>i</b>Feretory-Reise und Jagd als Werkzeug: Karte mit Reisetagen links (Ort anklickbar), rechts die W6-Wildtabelle der Gegend als Karten mit den Buchbildern.</div>'''
seite("r_reise_jagd.html", CSS_R, body)
print("ok")
