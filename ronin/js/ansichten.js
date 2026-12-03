/* RŌNIN – Ansichten (Kapitel-Look: jede Seite in der Vollfarbe ihrer Buchseite, Pinseltitel mit Kanji-Stempel) */
"use strict";
(function(){
 function sec(id, items){ return items.some(function(x){ return x[0] === id; }) ? id : items[0][0]; }
 /* Pinseltitel */
 function ti(t, p, jp, kl){ return '<h1 class="ti ' + (kl || "") + '"><span class="tt">' + esc(t) + '</span>' + (jp ? '<span class="jp">' + esc(jp) + '</span>' : "") + (p ? pgl(p) : "") + '</h1>'; }
 function h2(t, w){ return '<h2 class="h2"><span>' + esc(t) + '</span>' + (w ? '<i class="wd">' + esc(w) + '</i>' : "") + '</h2>'; }
 function P(L, kl){ return (Array.isArray(L) ? L : [L]).map(function(x){ return '<p' + (kl ? ' class="' + kl + '"' : "") + '>' + esc(x) + '</p>'; }).join(""); }
 function img(n, kl){ return '<img class="bi ' + (kl || "") + '" src="' + IMG(n) + '" alt="" onclick="zoom(this.src)">'; }
 function card(t, body, kl){ return '<div class="cd ' + (kl || "") + '">' + (t ? '<h3>' + esc(t) + '</h3>' : "") + body + '</div>'; }
 function kv(L, kl){ return '<div class="cg ' + (kl || "") + '">' + L.map(function(x){ return card(x[0], P(x[1])); }).join("") + '</div>'; }
 function ul(L){ return '<ul class="ul">' + L.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join("") + '</ul>'; }
 function num(i, w){ if(w === "W66") return "" + (Math.floor(i / 6) + 1) + (i % 6 + 1); return "" + (i + 1); }
 /* Würfeltabelle als Raster */
 function wt(T, kl){
  var mx = Math.max.apply(null, T.l.map(function(x){ return (Array.isArray(x) ? x.join(" ") : String(x)).length; }));
  if(kl == null) kl = mx > 90 ? "lang" : mx > 40 ? "mittel" : "";
  return '<div class="wt ' + kl + '">' + (T.t ? '<h3>' + esc(T.t) + (T.w ? '<span class="wd">' + esc(T.w) + '</span>' : "") + '</h3>' : (T.w ? '<h3><span class="wd">' + esc(T.w) + '</span></h3>' : "")) + (T.sub ? '<p class="sub">' + esc(T.sub) + '</p>' : "") +
   '<div class="wl">' + T.l.map(function(x, i){
    var lab = Array.isArray(x) && /^[0-9–:+\-−]+$/.test(x[0]) ? x[0] : num(i, T.w);
    var body = Array.isArray(x) ? (lab === x[0] ? esc(x[1]) : '<b>' + esc(x[0]) + '</b>' + (x[1] ? ' ' + esc(x[1]) : "")) : esc(x);
    return '<div class="r"><i>' + lab + '</i><span>' + body + '</span></div>'; }).join("") + '</div></div>';
 }
 function nl(L){ return '<div class="nl">' + L.map(function(x){ return '<div><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span></div>'; }).join("") + '</div>'; }

 /* ---------- Start ---------- */
 var KACH = [["welt","Kage no Shima","o-palast"],["ronin","Rōnin","cover"],["zeug","Zeug","zeug"],["regeln","Regeln","helm"],["yokai","Yōkai","y-oni"],["tafeln","Tafeln","f-shogunat"]];
 VIEWS.start = function(){
  var D = RO.dschungel;
  return '<div class="s-hero" style="background-image:url(' + IMG("held") + ')"><div class="tx"><img class="lg" src="' + IMG("logo") + '" alt="Rōnin"><p>' + esc(RO.finsternis.motto) + '</p></div></div>' +
   '<div class="s-kach">' + KACH.map(function(k, i){ return '<a class="k" onclick="go(\'' + k[0] + '\')"><span class="im" style="background-image:url(' + IMG(k[2]) + ')"></span><h3>' + esc(k[1]) + '</h3></a>'; }).join("") + '</div>' +
   '<a class="s-abt" onclick="go(\'abenteuer\')"><span class="im" style="background-image:url(' + IMG("a-torii") + ')"></span><span class="tx"><b>' + esc(D.t) + '</b><i>' + esc(D.sub) + '</i></span></a>';
 };

 /* ---------- Kage no Shima ---------- */
 var KARTE = [["markt",294,282,386,334],["palast",310,356,410,416],["kloster",148,414,266,478],["viertel",266,428,352,462],["spieler",204,494,306,552],["hafen",338,520,432,556],["dorf",448,524,588,592],["dojo",106,601,220,670],["festung",586,218,684,254],["",248,94,334,142],["abenteuer",398,780,482,846]];
 var KNAMEN = {markt:"Schwimmender Markt", palast:"Kaiserpalast", kloster:"Kloster der Eisernen Faust", viertel:"Rōnin-Viertel", spieler:"Spielerhöhle", hafen:"Hafen der Toten", dorf:"Verborgenes Dorf der Shinobi", dojo:"Dojo der sieben Schwerter", festung:"Festung der Oni"};
 VIEWS.welt = function(a){
  var it = navItems("welt"), id = sec(a[0], it), b = "";
  window.TH = "welt";
  if(id === "finsternis"){
   window.TH = "finsternis"; var F = RO.finsternis, N = RO.nisshoku;
   b = ti(F.t, F.p, "永夜") + '<p class="motto">' + esc(F.motto) + '</p><div class="zw2"><div>' + P(F.text, "lead") + '</div>' + img("held", "breit") + '</div>' +
    h2(N.t) + '<div class="sp2">' + P(N.text) + '</div>' + '<div class="einl">' + P(RO.einladung.text) + '</div>';
  }else if(id === "karte"){
   window.TH = "karte";
   b = '<div class="kt-wrap"><div class="karte"><img src="' + IMG("karte") + '" alt="" onclick="zoom(this.src)">' +
    KARTE.map(function(k){ var st = 'left:' + (k[1] / 839 * 100).toFixed(2) + '%;top:' + (k[2] / 1191 * 100).toFixed(2) + '%;width:' + ((k[3] - k[1]) / 839 * 100).toFixed(2) + '%;height:' + ((k[4] - k[2]) / 1191 * 100).toFixed(2) + '%';
     var n = k[0] === "abenteuer" ? "Purpurner Dschungel" : k[0] ? KNAMEN[k[0]] : "Gefrorenes Land", z = k[0] === "abenteuer" ? "abenteuer" : "welt/" + k[0];
     return k[0] ? '<a class="hs" style="' + st + '" onclick="go(\'' + z + '\')">' + esc(n) + '</a>' : '<span class="hs ohne" style="' + st + '">' + esc(n) + '</span>'; }).join("") + '</div>' +
    '<div class="leg">' + ti(RO.insel.t, RO.insel.p, "影の島") + P(RO.insel.text) + '</div></div>';
  }else if(id === "kalender"){
   window.TH = "kalender"; var K = RO.kalender;
   b = ti(K.t, K.p, "黒い暦") + '<p class="motto">' + esc(K.motto) + '</p><div class="zw2"><div>' + P(K.regel) + '</div>' + nl(K.wuerfel) + '</div>' +
    '<div class="kal">' + K.l.map(function(x){ return '<div><i>' + esc(x[0]) + '</i><span>' + esc(x[1]) + '</span></div>'; }).join("") + '</div>' +
    '<div class="zw2">' + card(K.ende.t, P(K.ende.text), "ende") + card("", P(K.fluch), "pap") + '</div>';
  }else{
   var o = RO.orte.filter(function(x){ return x.id === id; })[0], f = RO.fraktionen.filter(function(x){ return x.id === id; })[0];
   if(o){
    window.TH = "o-" + o.id;
    b = '<div class="ort">' + '<div class="ol">' + img(o.bild, "obild") + '</div><div class="or">' + ti(o.n, o.p) + P(o.text, "lead") + '</div></div>';
   }else if(f){
    window.TH = "f-" + f.id;
    b = '<div class="fr-kopf">' + img(f.bild, "fbild") + '</div>' + ti(f.n, f.p, f.jp, "gr") + '<div class="sp2">' + P(f.text) + '</div>';
   }
  }
  return lay(sideHtml("welt", id), b);
 };

 /* ---------- Rōnin ---------- */
 var WN = ["Schnelligkeit","Geist","Kraft","Widerstand","Ehre"];
 VIEWS.ronin = function(a){
  var it = navItems("ronin"), id = sec(a[0], it), b = "";
  window.TH = "ronin";
  if(id === "erschaffung"){
   window.TH = "erschaffung"; var E = RO.erschaffung, F = RO.faehigkeiten;
   b = ti("Erschaffung", E.p, "人物") + P(E.intro, "gross") + '<div class="zw2"><div><ol class="schritte">' + E.schritte.map(function(s){ return '<li>' + esc(s) + '</li>'; }).join("") + '</ol>' + card("", P(E.start), "pap") + '</div><div>' + card(E.optional.t, ul(E.optional.l)) + (E.vielfalt ? '<p class="kl">' + esc(E.vielfalt) + '</p>' : "") + '</div></div>' +
    h2("Fähigkeiten") + '<div class="zw2"><div>' + nl(F.l) + '<p>' + esc(F.wurf) + '</p><p class="kl">' + esc(F.eigen) + '</p></div><div>' + wt({w:"3W6", l:F.tab}, "") + card("Ehre", P([F.ehre, F.ehre2, F.grenze]), "pap") + '</div></div>' +
    h2("Die Klassen") + '<div class="kl10">' + RO.klassen.map(function(k){ return '<a onclick="go(\'ronin/' + k.id + '\')"><span class="im" style="background-image:url(' + IMG(k.bild) + ')"></span><b>' + esc(k.n) + '</b></a>'; }).join("") + '</div>';
  }else if(id === "ehre"){
   window.TH = "ehre"; var H = RO.ehre;
   b = ti("Ehre", H.p, "誉") + '<div class="zw2"><div>' + P(H.text, "lead") + '</div><div>' + card("", P([H.luege, H.eigen]), "pap") + '</div></div>' +
    h2("Die Kodizes") + '<div class="kod">' + Object.keys(RO.kodizes).map(function(k){ var C = RO.kodizes[k];
     var kls = RO.klassen.filter(function(x){ return x.kodex === k; }).map(function(x){ return x.n; }).join(", ");
     return '<div class="cd"><h3>' + esc(C.n) + '<span class="jp">' + esc(C.jp) + '</span>' + pgl(C.p) + '</h3>' + (kls ? '<p class="kls">' + esc(kls) + '</p>' : "") + '<div class="kw">' + C.l.map(function(x, i){ return '<div><i>' + (i + 1) + '</i><span><b>' + esc(x[0]) + '</b> ' + esc(x[1]) + '</span></div>'; }).join("") + '</div></div>'; }).join("") + '</div>';
  }else if(id === "optional"){
   window.TH = "optional"; var O = RO.optional;
   b = ti("Optionale Tabellen", O.p) + '<div class="zw2">' + ["leiden","koerper","gewohnheiten","chroniken"].map(function(k){ return wt(O[k]); }).join("") + '</div>';
  }else{
   var k = RO.klassen.filter(function(x){ return x.id === id; })[0];
   if(k){
    window.TH = "k-" + k.id; var C = RO.kodizes[k.kodex];
    b = '<div class="kl-kopf">' + img(k.bild, "kbild") + '<div class="kl-tx">' + ti(k.n, k.p, "", "gr") +
     '<div class="werte">' + WN.map(function(w){ return '<span><i>' + w + '</i><b>' + esc(k.werte[w]) + '</b></span>'; }).join("") + '<span><i>TP</i><b>' + esc(k.tp) + '</b></span><span><i>Tugenden</i><b>' + esc(k.tug) + '</b></span></div>' +
     P(k.text, "lead") + '<div class="stbox">' + '<h4>' + esc(k.besitz.t) + '</h4>' + ul(k.besitz.l) + (k.hinweis ? '<p class="kl">' + esc(k.hinweis) + '</p>' : "") + '</div></div></div>' +
     wt({t:"Merkmale", w:"W6", l:k.merkmale}, "lang zwei") +
     (C ? '<div class="kod ein"><div class="cd"><h3>' + esc(C.n) + '<span class="jp">' + esc(C.jp) + '</span></h3><div class="kw">' + C.l.map(function(x, i){ return '<div><i>' + (i + 1) + '</i><span><b>' + esc(x[0]) + '</b> ' + esc(x[1]) + '</span></div>'; }).join("") + '</div></div></div>' : "");
   }
  }
  return lay(sideHtml("ronin", id), b);
 };

 /* ---------- Zeug ---------- */
 VIEWS.zeug = function(a){
  var it = navItems("zeug"), id = sec(a[0], it), b = "";
  window.TH = "zeug";
  if(id === "ausruestung"){
   var S = RO.start, R = RO.ruestung, W = RO.startwaffen;
   b = ti("Startausrüstung", S.p, "装備") + '<p class="motto">' + esc(S.motto) + '</p><div class="zw2">' + wt({t:"Behälter", w:S.behaelter.w, l:S.behaelter.l}) + wt({t:"Ausrüstung", w:S.dinge.w, l:S.dinge.l}) + '</div>' +
    '<div class="zw2">' + wt({t:"Waffen", w:W.w, sub:W.hinweis + " · " + W.waffenlos, l:W.l}) + '<div class="wt lang"><h3>Rüstung<span class="wd">' + R.w + '</span></h3><p class="sub">' + esc(R.hinweis) + '</p><div class="wl">' + R.l.map(function(x, i){ return '<div class="r"><i>' + (i + 1) + '</i><span><b>' + esc(x.n) + '</b> ' + esc(x.t) + (x.stil ? '<em class="stil">' + x.stil.map(function(s){ return '<u>' + esc(s[0]) + '</u> ' + esc(s[1]); }).join(" · ") + '</em>' : "") + '</span></div>'; }).join("") + '</div></div></div>' +
    img("zeug", "breit voll");
  }else if(id === "preise"){
   window.TH = "preise"; var Pr = RO.preise;
   b = ti("Preise & Waffen", Pr.p, "値段") + h2("Waffen") + '<div class="waf">' + Pr.waffen.map(function(w){ return '<div><b>' + esc(w[0]) + '</b><span class="dm">' + esc(w[2]) + '</span><span>' + esc(w[3]) + (w[4] ? ' <em>' + (w[4] === "f" ? "Fernkampf" : "Nah- & Fernkampf") + '</em>' : "") + '</span><i>' + esc(w[1]) + ' Ryō</i></div>'; }).join("") + '</div><p class="kl">' + esc(Pr.improvisiert) + '</p>' +
    h2("Ausrüstung") + '<div class="preise">' + Pr.zeug.map(function(x){ return '<div><span><b>' + esc(x[0]) + '</b> ' + esc(x[2]) + '</span><i>' + esc(x[1]) + ' Ryō</i></div>'; }).join("") + '</div>' +
    '<div class="zw3">' + card("Anheuern", '<div class="preise ein">' + Pr.miete.map(function(x){ return '<div><span>' + esc(x[1]) + '</span><i>' + esc(x[0]) + ' Ryō</i></div>'; }).join("") + '</div>') +
    card("Dienste", '<div class="preise ein">' + Pr.dienste.map(function(x){ return '<div><span>' + esc(x[1]) + '</span><i>' + esc(x[0]) + ' Ryō</i></div>'; }).join("") + '</div>') +
    card("Tiere & Reparatur", '<div class="preise ein">' + Pr.tiere.map(function(x){ return '<div><span>' + esc(x[0]) + '</span><i>' + esc(x[1]) + ' Ryō</i></div>'; }).join("") + Pr.reparatur.l.map(function(x){ return '<div><span>Rüstung ' + esc(x[0]) + '</span><i>' + esc(x[1]) + ' Ryō</i></div>'; }).join("") + '</div><p class="kl">' + esc(Pr.reparatur.hinweis) + '</p>') + '</div>';
  }else if(id === "texte"){
   window.TH = "texte"; var T = RO.texte;
   b = ti(T.t, T.p, "経典") + '<div class="zw2"><div>' + P(T.text.slice(0, 3), "lead") + '</div><div>' + P(T.text.slice(3)) + '<p class="kl">' + esc(T.grenze) + '</p></div></div>' +
    '<div class="zw2">' + wt({t:T.ungesehen.t, w:T.ungesehen.w, l:T.ungesehen.l}, "lang") + wt({t:T.shintai.t, w:T.shintai.w, l:T.shintai.l}, "lang") + '</div>';
  }else if(id === "kami"){
   window.TH = "kami"; var K = RO.kami;
   b = ti(K.t, K.p, K.jp) + '<p class="gross">' + esc(K.text) + '</p>' + wt({w:K.w, l:K.l}, "lang zwei");
  }
  return lay(sideHtml("zeug", id), b);
 };

 /* ---------- Regeln ---------- */
 VIEWS.regeln = function(a){
  var it = navItems("regeln"), id = sec(a[0], it), b = "", R = RO.regeln;
  window.TH = "regeln";
  if(id === "proben"){
   b = ti("Proben", R.proben.p, "試練") + '<div class="zw2"><div>' + P(R.proben.text, "lead") + '</div>' + wt({l:R.proben.sg.map(function(x){ return [x[0].replace("SG", ""), x[1]]; }), t:"Schwierigkeitsgrade"}, "") + '</div>' +
    '<div class="zw2">' + card("Tragen", P(R.tragen.text)) + card("Ehre", P(R.ehre.text)) + '</div>';
  }else if(id === "kampf"){
   window.TH = "kampf"; var K = R.kampf;
   b = ti(K.t, K.p, K.jp) + '<div class="zw2"><div>' + P([K.initiative, K.wuerfe], "lead") + '<p class="kl">' + esc(K.runden) + '</p></div>' + nl(K.tab) + '</div>' +
    '<div class="zw2">' + card(K.krit.t + " · " + K.krit.sub, nl(K.krit.l)) + card(K.patzer.t + " · " + K.patzer.sub, nl(K.patzer.l)) + '</div><p class="kl">' + esc(K.ruestung) + '</p>' +
    '<div class="zw2">' + card(R.parade.t, P(R.parade.text), "rot") + '<div>' + h2("Trefferpunkte") + '<p>' + esc(R.tp.start) + '</p>' + nl(R.tp.stufen) + wt({t:"Gebrochen", w:R.tp.gebrochen.w, l:R.tp.gebrochen.l}, "lang") + '</div></div>';
  }else if(id === "duell"){
   window.TH = "duell"; var D = R.duell;
   b = ti(D.t, D.p, D.jp) + '<p class="gross">' + esc(D.text) + '</p><div class="zw3">' + D.l.map(function(x){ return '<div class="cd duz"><span class="z">' + esc(x.z) + '</span><h3>' + esc(x.n) + '</h3><p>' + esc(x.t) + '</p><p class="rr">' + esc(x.r) + '</p></div>'; }).join("") + '</div>' +
    '<div class="zw2"><div>' + h2("Moral") + '<p>' + esc(R.moral.text) + '</p>' + wt({w:"W6", l:R.moral.l}, "") + '</div><div>' + h2("Reaktion") + '<p>' + esc(R.reaktion.text) + '</p>' + wt({w:"2W6", l:R.reaktion.l}, "") + '</div></div>' +
    h2(R.blutfehde.t) + '<div class="sp2">' + P(R.blutfehde.text) + '</div>';
  }else if(id === "tod"){
   window.TH = "tod"; var S = R.seppuku, A = R.auferstehung;
   b = ti(S.t, S.p, S.jp) + '<p class="warn">' + esc(S.warn) + '</p><div class="zw2"><div>' + P(S.text) + '</div><div>' + nl(S.folgen) + card("", P(S.wurf), "pap") + '<p class="kl">' + esc(S.hinweis) + '</p></div></div>' +
    ti(A.t, A.p, A.jp) + '<div class="zw2"><div>' + P(A.text, "lead") + ul(A.regeln) + '</div><div>' + [A.sieg, A.niederlage].map(function(x){ return '<div class="cd"><h3>' + esc(x.t) + '</h3><p class="motto">' + esc(x.motto) + '</p><p>' + esc(x.text) + '</p></div>'; }).join("") + '</div></div>' +
    h2("Neue Figur") + ul(A.neu) + '<p class="motto">' + esc(A.schluss) + '</p>';
  }else if(id === "rast"){
   window.TH = "rast";
   b = ti(R.rast.t, R.rast.p, "休息") + kv(R.rast.l, "f4") + '<div class="zw2"><div>' + h2(R.meditation.t) + P(R.meditation.text) + h2(R.haiku.t) + P(R.haiku.text) + '</div><div>' + h2(R.tugenden.t) + P(R.tugenden.text) + wt({l:R.tugenden.nutzen}, "") + '</div></div>';
  }else if(id === "verbessern"){
   window.TH = "verbessern"; var V = R.verbessern, S2 = R.sensei;
   b = ti(V.t, V.p, V.jp) + '<p class="gross">' + esc(V.text) + '</p>' + kv(V.l) +
    ti(S2.t, S2.p, S2.jp) + '<div class="zw2"><div class="gedicht">' + S2.gedicht.map(function(x){ return '<span>' + esc(x) + '</span>'; }).join("") + '</div><div>' + P(S2.text) + '</div></div>';
  }
  return lay(sideHtml("regeln", id), b);
 };

 /* ---------- Yōkai ---------- */
 function kreatur(k){
  return '<div class="kr" id="k-' + k.id + '">' + img(k.bild, "kbi") + '<div class="krt"><h2>' + esc(k.n) + pgl(k.p) + '</h2>' + (k.titel ? '<p class="kl">' + esc(k.titel) + '</p>' : "") +
   '<div class="sb"><span><i>TP</i><b>' + k.tp + '</b></span><span><i>Moral</i><b>' + k.moral + '</b></span><span><i>Rüstung</i><b>' + esc(k.ruest) + '</b></span></div>' +
   '<p class="ang">' + k.ang.map(esc).join(" · ") + '</p>' + k.sp.map(function(s){ return '<p class="spz">' + (s[0] ? '<b>' + esc(s[0]) + ':</b> ' : "") + esc(s[1]) + '</p>'; }).join("") +
   (k.tab ? wt({w:k.tab.w, l:k.tab.l}, "") : "") + P(k.text, "kt") + '</div></div>';
 }
 VIEWS.yokai = function(a){
  var it = navItems("yokai"), id = sec(a[0], it), G = RO.gruppen.filter(function(g){ return g.id === id; })[0];
  window.TH = "y-" + id;
  var b = ti(G.t, G.p, {yokai:"妖怪", legendaer:"伝説", yomi:"黄泉"}[id]) + '<div class="krs">' + RO.kreaturen.filter(function(k){ return k.g === id; }).map(kreatur).join("") + '</div>';
  if(a[1]) setTimeout(function(){ var e = document.getElementById("k-" + a[1]); if(e) e.scrollIntoView({block:"start"}); }, 30);
  return lay(sideHtml("yokai", id), b);
 };

 /* ---------- Tafeln ---------- */
 VIEWS.tafeln = function(a){
  var it = navItems("tafeln"), id = sec(a[0], it), b = "";
  window.TH = "tafeln-" + id;
  if(id === "vorne"){
   var N = RO.namen;
   b = ti("Namen & Schreine", N.p, "名前") + '<div class="wt namen"><h3>' + esc(N.t) + '<span class="wd">' + N.w + '</span></h3><p class="sub">' + esc(N.sub) + '</p><div class="nam"><div><h4>Vorname</h4>' + N.vor.map(function(x, i){ return '<div class="r"><i>' + (i + 1) + '</i><span>' + esc(x) + '</span></div>'; }).join("") + '</div><div><h4>Nachname</h4>' + N.nach.map(function(x, i){ return '<div class="r"><i>' + (i + 1) + '</i><span>' + esc(x) + '</span></div>'; }).join("") + '</div><div class="b2"><h4>Beiname</h4>' + N.bei.map(function(x, i){ return '<div class="r"><i>' + (i + 1) + '</i><span><b>' + esc(x[0]) + '</b> ' + esc(x[1]) + '</span></div>'; }).join("") + '</div></div></div>' +
    '<div class="zw2">' + wt(RO.verletzung) + wt(RO.schreine) + wt(RO.schaetze) + wt(RO.wetter) + '</div>' + wt(RO.forderungen, "mittel zwei");
  }else{
   b = ti("Begegnungen & Beute", RO.begegnungen.p, "遭遇") + wt(RO.begegnungen, "lang zwei") + wt(RO.pluendern, "dicht w66") + wt(RO.fallen, "lang zwei");
  }
  return lay(sideHtml("tafeln", id), b);
 };

 /* ---------- Abenteuer ---------- */
 var JK = [[1,420,250],[2,420,377],[3,215,377],[4,420,514],[5,625,377],[6,625,514],[7,215,583],[8,420,652],[9,420,827],[10,325,827],[11,420,945],[12,420,1064]];
 var JW = [["1 Tag",420,312],["½ Tag",521,373],["½ Tag",317,372],["1 Tag",314,443],["1 Tag",624,443],["½ Tag",522,512],["½ Tag",317,545],["½ Tag",318,613],["1 Tag",420,723]];
 function feind(f){ return '<div class="cd fd"><h3>' + esc(f.n) + '</h3><p class="sbz">' + esc(f.w) + '</p><p class="spz"><b>Spezial:</b> ' + esc(f.s) + '</p>' + (f.text ? '<p>' + esc(f.text) + '</p>' : "") + (f.beute ? '<p class="spz"><b>Beute:</b> ' + esc(f.beute) + '</p>' : "") + '</div>'; }
 VIEWS.abenteuer = function(a){
  var it = navItems("abenteuer"), id = sec(a[0], it), b = "", D = RO.dschungel;
  window.TH = "abenteuer";
  if(id === "auftakt"){
   var A = D.auftakt;
   b = ti(D.t, D.p, "真紅密林") + '<p class="kl">' + esc(D.sub) + '</p><div class="zw2"><div>' + P(A.text) + '<blockquote>' + esc(A.rede) + '</blockquote>' + P(A.text2) + '</div>' + img("a-torii", "breit") + '</div>' +
    '<div class="zw2"><div>' + h2(D.blutregen.t) + '<p>' + esc(D.blutregen.text) + '</p>' + wt({t:D.blutregen.nacht.t, l:D.blutregen.nacht.l}, "lang") + '</div><div>' + h2(D.gesetz.t) + '<p>' + esc(D.gesetz.text) + '</p>' + card(D.beute.t, ul(D.beute.l), "pap") + '</div></div>' +
    '<div class="zw2">' + wt(D.flora) + wt(D.klaenge) + '</div>';
  }else if(id === "karte"){
   window.TH = "dkarte";
   b = '<div class="kt-wrap"><div class="karte jk"><img src="' + IMG("a-karte") + '" alt="" onclick="zoom(this.src)">' +
    JK.map(function(k){ return '<a class="jn" style="left:' + (k[1] / 839 * 100).toFixed(2) + '%;top:' + (k[2] / 1191 * 100).toFixed(2) + '%" onclick="go(\'abenteuer/o' + k[0] + '\')" title="' + esc(D.orte[k[0] - 1].t) + '">' + k[0] + '</a>'; }).join("") +
    JW.map(function(k){ return '<span class="jw" style="left:' + (k[1] / 839 * 100).toFixed(2) + '%;top:' + (k[2] / 1191 * 100).toFixed(2) + '%">' + k[0] + '</span>'; }).join("") +
    '<span class="jt" style="left:69%;top:66.8%">Scharlachroter Tempel</span><span class="jh" style="left:69.9%;top:71.6%">' + esc(D.karte.hinweis) + '</span></div>' +
    '<div class="leg">' + ti(D.karte.t, 124) + D.orte.map(function(o){ return '<a onclick="go(\'abenteuer/o' + o.n + '\')"><span class="nr">' + o.n + '</span><b>' + esc(o.t) + '</b></a>'; }).join("") + '</div></div>';
  }else if(id === "begegnungen"){
   var B = D.begegnungen;
   b = ti(B.t, B.p, "遭遇") + '<div class="cg zw">' + B.l.map(function(x, i){ return '<div class="cd fd"><h3><span class="nr">' + (i + 1) + '</span>' + esc(x.n) + '</h3><p class="sbz">' + esc(x.w) + '</p><p class="spz"><b>Spezial:</b> ' + esc(x.s) + '</p>' + wt({t:"Beute", w:"W6", l:x.bt}, "") + '</div>'; }).join("") + '</div>' +
    wt(D.leichenbeute, "") ;
  }else if(id === "siegel"){
   var S = D.siegel;
   b = ti(S.t, 123, "封印") + '<div class="sgl">' + S.l.map(function(x, i){ return '<div><i>' + ["I","II","III","IV","V","VI","VII"][i] + '</i><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span></div>'; }).join("") + '</div><p class="kl">' + esc(S.hinweis) + '</p><p class="kl">' + esc(S.hinweis7) + '</p>';
  }else{
   var o = D.orte.filter(function(x){ return "o" + x.n === id; })[0];
   if(o){
    b = (o.n === 9 ? ti(D.tempel.t, D.tempel.p) + '<div class="sp2 tempel">' + P(D.tempel.text) + '</div>' : "") +
     '<h1 class="ti on"><span class="nr">' + o.n + '</span><span class="tt">' + esc(o.t) + '</span></h1>' + '<p class="gross">' + esc(o.text) + '</p>' +
     '<div class="zw2"><div>' + ul(o.l) + '</div><div>' + (o.feinde || []).map(feind).join("") + (o.tab ? wt(o.tab, "") : "") + (o.laden ? '<div class="cd"><h3>' + esc(o.laden.t) + '</h3><div class="preise ein">' + o.laden.l.map(function(x){ return '<div><span><b>' + esc(x[0]) + '</b> ' + esc(x[1]) + '</span><i>' + esc(x[2]) + ' Ryō</i></div>'; }).join("") + '</div><p class="kl">' + esc(o.laden.hinweis) + '</p></div>' : "") +
     (o.n === 8 ? img("a-zwillinge", "breit") : "") + '</div></div>';
   }
  }
  return lay(sideHtml("abenteuer", id), b);
 };
})();
