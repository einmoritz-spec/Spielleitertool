/* PORKIN' THE VOID – Ansichten (Kapitel-Look: Schreibmaschinentext auf schwarzem All, weiße Regelseiten, Magenta-Seiten) */
"use strict";
(function(){
 function sec(id, items){ return items.some(function(x){ return x[0] === id; }) ? id : items[0][0]; }
 function ti(t, p, kl){ return '<h1 class="ti ' + (kl || "") + '"><span class="tt">' + esc(t) + '</span>' + (p ? pgl(p) : "") + '</h1>'; }
 function h2(t, w){ return '<h2 class="h2"><span>' + esc(t) + '</span>' + (w ? '<i class="wd">' + esc(w) + '</i>' : "") + '</h2>'; }
 function P(L, kl){ return (Array.isArray(L) ? L : [L]).map(function(x){ return '<p' + (kl ? ' class="' + kl + '"' : "") + '>' + esc(x) + '</p>'; }).join(""); }
 function img(n, kl){ return '<img class="bi ' + (kl || "") + '" src="' + IMG(n) + '" alt="" onclick="zoom(this.src)">'; }
 function card(t, body, kl){ return '<div class="cd ' + (kl || "") + '">' + (t ? '<h3>' + esc(t) + '</h3>' : "") + body + '</div>'; }
 function nl(L){ return '<div class="nl">' + L.map(function(x){ return '<div><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span></div>'; }).join("") + '</div>'; }
 function num(i, w){ if(w === "W66") return "" + (Math.floor(i / 6) + 1) + (i % 6 + 1); return "" + (i + 1); }
 function wt(T, kl){
  var mx = Math.max.apply(null, T.l.map(function(x){ return (Array.isArray(x) ? x.join(" ") : String(x)).length; }));
  if(kl == null) kl = mx > 90 ? "lang" : mx > 40 ? "mittel" : "";
  return '<div class="wt ' + kl + '">' + (T.t || T.w ? '<h3>' + esc(T.t || "") + (T.w ? '<span class="wd">' + esc(T.w) + '</span>' : "") + '</h3>' : "") + (T.sub ? '<p class="sub">' + esc(T.sub) + '</p>' : "") +
   '<div class="wl">' + T.l.map(function(x, i){
    var lab = Array.isArray(x) && /^[0-9–:+\-−]+$/.test(x[0]) ? x[0] : num(i, T.w);
    var body = Array.isArray(x) ? (lab === x[0] ? esc(x[1]) : (x[0] ? '<b>' + esc(x[0]) + '</b> ' : "") + esc(x[1])) : esc(x);
    return '<div class="r"><i>' + lab + '</i><span>' + body + '</span></div>'; }).join("") + '</div></div>';
 }
 function stat(w){ return '<div class="sb">' + w.split(" · ").map(function(s){ var m = s.match(/^(TP|Moral)\s+(.+)$/); return m ? '<span><i>' + m[1] + '</i><b>' + esc(m[2]) + '</b></span>' : '<span class="lg"><b>' + esc(s) + '</b></span>'; }).join("") + '</div>'; }
 var RM = ["I","II","III","IV","V","VI","VII"];

 /* ---------- Start ---------- */
 var KACH = [["leere","Die Leere","o-galgenbeck"],["schweine","Schweinepack","k-keiler"],["regeln","Regeln","k-erhaben"],["zeug","Ausrüstung","k-musketier"],["kreaturen","Kreaturen","c-basiliskin"],["tafeln","Tafeln","k-verschleiert"]];
 VIEWS.start = function(){
  return '<div class="s-hero" style="background-image:url(' + IMG("held") + ')"><div class="tx"><img class="lg" src="' + IMG("logo") + '" alt="Porkin’ the Void"><p>' + esc(PV.intro.motto) + '</p></div></div>' +
   '<div class="s-kach">' + KACH.map(function(k){ return '<a class="k" onclick="go(\'' + k[0] + '\')"><span class="im" style="background-image:url(' + IMG(k[2]) + ')"></span><h3>' + esc(k[1]) + '</h3></a>'; }).join("") + '</div>' +
   '<div class="s-intro"><div>' + P(PV.intro.text.slice(0, 2)) + '</div><div>' + P(PV.intro.text.slice(2)) + '</div></div>';
 };

 /* ---------- Die Leere ---------- */
 VIEWS.leere = function(a){
  var it = navItems("leere"), id = sec(a[0], it), b = "";
  window.TH = "leere";
  if(id === "ende"){
   var E = PV.ende;
   b = ti(E.t, E.p) + '<div class="ende">' + E.l.map(function(x, i){ return '<div class="cd"><span class="rz">' + RM[i] + '</span><p>' + esc(x) + '</p></div>'; }).join("") + '</div>' + img("ende", "breit");
  }else if(id === "herold"){
   window.TH = "herold"; var H = PV.herold, Ps = PV.psalmen;
   b = '<div class="ort"><div class="ol">' + img("herold", "obild") + '</div><div class="or">' + ti(H.t, H.p) + P(H.text, "lead") + '</div></div>' +
    ti(Ps.t, Ps.p) + '<p class="sub">' + esc(Ps.sub) + '</p><div class="psalm">' + RM.map(function(r, n){
     var L = Ps.l.filter(function(x){ return x[0].split(":")[0] === String(n + 1); }); if(n === 6) L = L.concat([Ps.letzter]);
     return '<div class="cd"><h3>Psalm ' + r + '</h3>' + L.map(function(x){ return '<p><i>' + esc(x[0]) + '</i> ' + esc(x[1]) + '</p>'; }).join("") + '</div>'; }).join("") + '</div>';
  }else if(id === "kulte"){
   window.TH = "kulte"; var K = PV.kulte, F = PV.forderungen;
   b = ti(K.t, K.p) + '<div class="cg zw3">' + K.l.map(function(x){ return card(x[0], P(x[1])); }).join("") + '</div>' +
    '<div class="kult2"><div>' + wt({t:F.t, w:F.w, l:F.l}, "mittel") + '</div>' + img("basilisk", "voll") + '</div>';
  }else if(id === "glaube"){
   window.TH = "glaube"; var G = PV.glaube, R = PV.regierung;
   b = '<div class="kl-kopf glb">' + img("glaube", "kbild") + '<div>' + ti(G.t, G.p) + P(G.text, "lead") + nl(G.l) + '</div></div>' +
    '<div class="mag">' + ti(R.t, R.p) + P(R.text, "lead") + '<div class="cg zw3">' + R.l.map(function(x){ return card(x[0], P(x[1])); }).join("") + '</div></div>';
  }else if(id === "voellereien"){
   window.TH = "voellereien"; var V = PV.voellereien;
   b = ti(V.t, V.p) + '<p class="gross">' + esc(V.text) + '</p><div class="cg vo">' + V.l.map(function(x, i){ return '<div class="cd"><span class="rz">' + RM[i] + '</span><p>' + esc(x) + '</p></div>'; }).join("") + '</div>';
  }else{
   var o = PV.orte.filter(function(x){ return x.id === id; })[0];
   if(o){
    window.TH = "o-" + o.id; var bi = {galgenbeck:1, bergen:1, kern:1, dominion:1}[o.id];
    b = bi ? '<div class="ort"><div class="ol">' + img("o-" + o.id, "obild") + '</div><div class="or">' + ti(o.t, o.p) + P(o.text, "lead") + '</div></div>'
      : ti(o.t, o.p) + '<div class="sp2">' + P(o.text) + '</div>';
   }
  }
  return lay(sideHtml("leere", id), b);
 };

 /* ---------- Schweinepack ---------- */
 VIEWS.schweine = function(a){
  var it = navItems("schweine"), id = sec(a[0], it), b = "";
  window.TH = "weiss";
  if(id === "erschaffung"){
   var E = PV.erschaffung;
   b = ti("Eine Spielfigur erschaffen", E.p) + '<div class="kl-kopf er">' + '<div>' + P(E.text, "lead") + wt(E.a, "mittel") + '</div>' + img("erschaffung", "kbild") + '</div>' +
    '<div class="zw2">' + wt(E.b, "lang") + wt(E.c, "lang") + '</div>' +
    h2("Waffen") + '<p>' + esc(E.waffen) + '</p><div class="zw3">' + wt(E.nah, "") + wt(E.fern, "") + '<div>' + wt(E.ruestung, "lang") + '</div></div>' +
    '<div class="zw2">' + card("Rüstungsstufen", '<ul class="ul">' + E.stufen.map(function(s){ return '<li>' + esc(s) + '</li>'; }).join("") + '</ul>') + card("Schweinshaut", P(E.schweinshaut)) + '</div>' +
    h2("Klassen") + '<p>' + esc(PV.klassenwahl.text) + '</p><div class="kl10">' + PV.klassen.map(function(k){ return '<a onclick="go(\'schweine/' + k.id + '\')"><span class="im" style="background-image:url(' + IMG("k-" + k.id) + ')"></span><b>' + esc(k.n) + '</b></a>'; }).join("") + '</div>';
  }else if(id === "faehigkeiten"){
   var F = PV.faehigkeiten, S = PV.sonstiges;
   b = ti("Fähigkeiten", F.p) + '<div class="zw2"><div>' + nl(F.l) + '<p>' + esc(F.wurf) + '</p></div><div>' + wt({t:"Fähigkeitswert", w:"3W6", l:F.tab}, "") + card("Tragkraft", P(S.tragen)) + card("Trefferpunkte", P(S.tp)) + '</div></div>' +
    card(F.punkte.t, P(F.punkte.text), "opt2") + '<div class="por">' + [1,2,3,4,5,6,7,8].map(function(n){ return img("s" + n); }).join("") + '</div>';
  }else if(id === "labor"){
   var L = PV.sonstiges.labor, A = PV.akademie;
   b = ti(L.t, PV.sonstiges.p) + '<div class="zw2"><div>' + P(L.text.slice(0, 2), "lead") + '</div><div>' + P(L.text.slice(2)) + '</div></div>' +
    ti(A.t, A.p) + '<p class="gross">' + esc(A.text) + '</p>' + wt({w:A.w, l:A.l}, "lang zwei");
  }else if(id === "kybernetik"){
   var C = PV.kybernetik, Hk = C.hacken, K = C.kosten;
   b = ti(C.t, C.p) + '<div class="zw2">' + P(C.text, "lead") + '</div>' +
    '<div class="zw2">' + card(Hk.t, P(Hk.text)) + '<div>' + wt(C.boost, "lang") +
    '<h3 class="tt3">' + esc(K.t) + '</h3><table class="tab"><tr><th></th>' + K.spalten.map(function(s){ return '<th>' + esc(s) + '</th>'; }).join("") + '</tr>' + K.l.map(function(r){ return '<tr><th>' + esc(r[0]) + '</th>' + r.slice(1).map(function(c){ return '<td>' + esc(c) + '</td>'; }).join("") + '</tr>'; }).join("") + '</table></div></div>';
  }else if(id === "psionik"){
   var Q = PV.psionik, D = Q.disziplinen;
   b = '<div class="kl-kopf er"><div>' + ti(Q.t, Q.p) + P(Q.text, "lead") + '<div class="zw2">' + wt(Q.trauma, "lang") + wt(Q.patzer, "lang") + '</div></div>' + img("psionik", "kbild") + '</div>' +
    h2(D.t, D.w) + '<p>' + esc(D.text) + '</p><div class="cg zw3">' + D.l.map(function(d, i){ return '<div class="cd"><h3><u>' + (i + 1) + '</u>' + esc(d.n) + '</h3><p class="sub">' + esc(d.sub) + '</p>' + d.k.map(function(x){ return '<p><i class="wn">' + esc(x[0]) + '</i> <b>' + esc(x[1]) + '.</b> ' + esc(x[2]) + '</p>'; }).join("") + '</div>'; }).join("") + '</div>';
  }else{
   var k = PV.klassen.filter(function(x){ return x.id === id; })[0];
   if(k){
    window.TH = "k-" + k.id;
    b = '<div class="kl-kopf">' + img("k-" + k.id, "kbild") + '<div class="kl-tx">' + ti(k.n, k.p, "gr") +
     '<div class="werte"><span><i>Schlempe</i><b>' + esc(k.schlempe) + '</b></span><span><i>Omen</i><b>' + esc(k.omen) + '</b></span><span><i>TP</i><b>' + esc(k.tp) + '</b></span></div>' +
     P(k.text, "lead") + (k.kurz ? '<p class="ang">' + esc(k.kurz) + '</p>' : "") + card("", P(k.werte), "rand") + wt(k.herkunft, "lang") + '</div></div>' +
     wt({t:"Spezialitäten", w:"W6", sub:k.id === "borstenruecken" ? "Würfle zweimal." : "", l:k.spez}, "lang zwei");
   }
  }
  return lay(sideHtml("schweine", id), b);
 };

 /* ---------- Regeln ---------- */
 VIEWS.regeln = function(a){
  var it = navItems("regeln"), id = sec(a[0], it), b = "";
  window.TH = "weiss";
  if(id === "gewalt"){
   var G = PV.gewalt;
   b = ti(G.t, G.p) + '<div class="zw2"><div>' + P(G.proben, "lead") + wt({t:"Schwierigkeitsgrade", l:G.sg}, "lang") + '</div><div>' + card("Initiative", P(G.initiative)) + P(G.wuerfe) + nl(G.tab) + wt(G.gebrochen, "lang") + '</div></div>' +
    '<div class="zw2">' + card(G.krit.t, P(G.krit.angriff) + '<ol class="ol6">' + G.krit.l.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join("") + '</ol><p class="kl"><b>Verteidigung:</b> ' + esc(G.krit.vert) + '</p>') +
    card(G.patzer.t, P(G.patzer.angriff) + '<table class="tab kl6"><tr><th></th><th>Nahkampf</th><th>Fernkampf</th></tr>' + G.patzer.l.map(function(x, i){ return '<tr><th>' + (i + 1) + '</th><td>' + esc(x[0]) + '</td><td>' + esc(x[1]) + '</td></tr>'; }).join("") + '</table><p class="kl"><b>Verteidigung:</b> ' + esc(G.patzer.vert) + '</p>') + '</div>' +
    '<div class="cg zw3">' + G.weiteres.map(function(x){ return card(x[0], P(x[1])); }).join("") + '</div>' +
    '<div class="zw2"><div>' + h2("Moral") + P(G.moral) + '</div><div>' + h2("Reaktion", "2W6") + '<p class="kl">' + esc(G.reaktionText) + '</p>' + nl(G.reaktion) + '</div></div>' + card("Optionale Regel: Explodierende Schadenswürfel", P(G.explodierend), "opt2");
  }else if(id === "verbessern"){
   var V = PV.verbessern;
   b = ti("Ein Schwein verbessern", V.p) + '<p class="gross">' + esc(V.text) + '</p><div class="cg zw">' + V.l.map(function(x){ return card(x[0], P(x[1])); }).join("") + '</div>' +
    '<div class="zw2">' + wt(V.fund, "mittel") + card("Omen", P(V.omen), "rand") + '</div>';
  }else if(id === "schweinshaeute"){
   var S = PV.schweinshaeute;
   b = '<div class="kl-kopf er"><div>' + ti(S.t, S.p) + P(S.text, "lead") + '</div>' + img("schweinshaut", "kbild") + '</div><div class="zw2">' + wt(S.stinkend, "lang") + wt(S.duftend, "lang") + '</div>';
  }else if(id === "leerenwut"){
   var W = PV.leerenwut;
   b = ti(W.t, W.p) + '<div class="zw2"><div>' + P(W.text, "lead") + '</div><div>' + nl(W.stufen) + card("Patzer", P(W.patzer)) + '</div></div>' +
    h2("Auslöser") + '<p>' + esc(W.ausloeserText) + '</p><div class="cg zw3">' + W.ausloeser.map(function(x){ return '<div class="cd"><p>' + esc(x) + '</p></div>'; }).join("") + '</div>';
  }else if(id === "gefahren"){
   window.TH = "gefahren"; var Gf = PV.gefahren;
   b = ti(Gf.t, Gf.p) + '<p class="gross">' + esc(Gf.text) + '</p><div class="cg zw">' + Gf.l.map(function(x){ return card(x[0], P(x[1])); }).join("") + '</div>' + img("galaxie", "breit");
  }else if(id === "haustiere"){
   window.TH = "gefahren"; var Hs = PV.haustiere, HB = ["h-huemawn","h-matschyak","h-spidoc"];
   b = ti(Hs.t, Hs.p) + '<p class="gross">' + esc(Hs.text) + '</p><div class="krs drei">' + Hs.l.map(function(x, i){ return '<div class="kr">' + img(HB[i], "kbi") + '<div><h2>' + esc(x.n) + '</h2><p class="preis">' + esc(x.preis) + ' Schlempe</p>' + P(x.text) + stat(x.w) + (x.s ? '<p class="spz"><b>Spezial:</b> ' + esc(x.s) + '</p>' : "") + '</div></div>'; }).join("") + '</div>';
  }
  return lay(sideHtml("regeln", id), b);
 };

 /* ---------- Ausrüstung ---------- */
 var ZB = {"Schweinesack":"a-sack","Pökelfleisch":"a-fleisch","Laserschneider":"a-laser","Mahlzeitpille":"a-mahlzeit","Schweineohr":"a-ohr","Stinkhübsch":"a-stink","Swinetech-Streichholz":"a-streichholz","Swinetech-Magnetenterhaken":"a-haken","Swinetech-Riechvisionsbrille":"a-brille","Swinetech-Fackel":"a-fackel"};
 var WB = {"Fritteuse":"w-fritteuse","Schinder":"w-schinder","Grazooka":"w-grazooka","Nadler":"w-nadler","Hacker":"w-hacker","Schweinespieß":"w-spiess","Ringelschwanz":"w-ringel","Picker":"w-picker","Kotelett":"w-kotelett","Schwartenschneider":"w-schwarten","Borstenrücken-Rasiermesser":"w-rasier","Schweinepiekser":"w-piekser","Vibroklinge":"w-vibrodolch"};
 var XB = {"Amp-Kanone":"x-amp","Todesscheibe":"x-scheibe","Augenficker":"x-augen","Harfendraht":"x-harfe","Heißhand-Bumm":"x-bumm","M42A-Impulswaffe":"x-m42","Phasenplasma-Waffe":"x-plasma","Railgun":"x-railgun","Schreipistole":"x-schrei","Sprazer-Gewehr":"x-sprazer"};
 function preisKarten(L){ return '<div class="pr">' + L.map(function(x){ return '<div><span>' + esc(x[0]) + '</span><i>' + esc(x[1]) + '</i></div>'; }).join("") + '</div>'; }
 function gk(n, t, bild, k){ return '<div class="cd gk">' + (bild ? '<img class="gi" src="' + IMG(bild) + '" alt="" onclick="zoom(this.src)">' : "") + '<div><h3>' + esc(n) + '</h3>' + (t ? '<p>' + esc(t) + '</p>' : "") + (k ? '<ul class="ul">' + k.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join("") + '</ul>' : "") + '</div></div>'; }
 VIEWS.zeug = function(a){
  var it = navItems("zeug"), id = sec(a[0], it), b = "";
  window.TH = "weiss";
  if(id === "munition"){
   var M = PV.munition;
   b = ti(M.t, M.p) + '<p class="lead">' + esc(PV.zeugIntro.text) + '</p><div class="zw2"><div>' + P(M.text) + '<div class="por2">' + img("m-kugeln") + img("m-nadler") + img("m-rakete") + '</div></div><div>' + h2("Preise", "Schlempe") + preisKarten(M.preise) + '</div></div>' +
    '<div class="mas">' + M.arten.map(function(x){ return card(x.n, nl(x.l)); }).join("") + '</div>';
  }else if(id === "ruestung"){
   var R = PV.ruestung;
   b = ti(R.t, R.p) + '<div class="zw2"><div>' + P(R.text, "lead") + '</div><div>' + preisKarten(R.preise) + '</div></div><div class="zw2">' + card("Rüstungsstufen", '<ul class="ul">' + R.stufen.map(function(s){ return '<li>' + esc(s) + '</li>'; }).join("") + '</ul>') + card("Besondere Verbesserungen", nl(R.besonders)) + '</div>' +
    '<div class="cg zw">' + R.schilde.map(function(x, i){ return gk(x[0], x[1], i ? "" : "r-bubbler"); }).join("") + '</div>';
  }else if(id === "ausruestung"){
   window.TH = "gelb"; var A = PV.ausruestung;
   b = ti(A.t, A.p) + preisKarten(A.preise) + '<div class="cg" style="margin-top:18px">' + A.items.map(function(x){ return gk(x.n, x.t, ZB[x.n]); }).join("") + '</div>';
  }else if(id === "batterie"){
   window.TH = "gelb"; var A2 = PV.ausruestung, B = A2.batterie, O = A2.ueberladen, T = A2.truffel, S = T.schnueffler;
   b = '<div class="kl-kopf er"><div>' + ti(B.t, 130) + P(B.text, "lead") + nl(B.l) + '</div>' + img("a-batterie", "kbild") + '</div>' +
    h2(O.t) + '<div class="sp2">' + P(O.text) + '</div>' + card("Überladungsboni", '<ul class="ul">' + O.boni.map(function(s){ return '<li>' + esc(s) + '</li>'; }).join("") + '</ul>') +
    ti(T.t, T.p) + '<div class="zw2"><div>' + P(T.text, "lead") + '</div><div>' + nl(T.essen) + '<p class="warn">' + esc(T.tod) + '</p></div></div>' +
    '<p>' + esc(T.minimum) + '</p><div class="cg zw">' + T.marken.map(function(s){ return '<div class="cd"><p>' + esc(s) + '</p></div>'; }).join("") + '</div>' +
    '<div class="kl-kopf er">' + '<div>' + h2(S.t) + P(S.text) + '</div>' + img("a-schnueffler", "kbild") + '</div>';
  }else if(id === "hackerset"){
   window.TH = "gelb"; var H = PV.hackerset;
   b = '<div class="kl-kopf er"><div>' + ti(H.t, H.p) + P(H.text, "lead") + '</div>' + img("a-hacker", "kbild") + '</div>' +
    '<div class="zw2"><div>' + h2("Die Mark hacken") + P(H.mark.text) + '<p class="warn">' + H.mark.l.map(esc).join(" · ") + '</p><p class="kl">' + esc(H.mark.beispiel) + '</p></div><div>' + P(H.tab.text) + '</div></div>' +
    '<table class="tab hk"><tr>' + H.tab.spalten.map(function(s){ return '<th>' + esc(s) + '</th>'; }).join("") + '</tr>' + H.tab.l.map(function(r){ return '<tr><th>' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td></tr>'; }).join("") + '</table>';
  }else if(id === "fahrzeuge"){
   var F = PV.fahrzeuge;
   b = ti(F.t, F.p) + preisKarten(F.preise) + '<div class="cg zw" style="margin-top:18px">' + F.l.map(function(x){ return gk(x.n, x.t, "", x.k); }).join("") + '</div>';
  }else if(id === "waffen"){
   var W = PV.waffen;
   b = ti(W.t, W.p) + '<p class="sub">' + esc(W.hinweis) + '</p><table class="tab wf"><tr>' + W.w.map(function(s){ return '<th>' + esc(s) + '</th>'; }).join("") + '</tr>' + W.l.map(function(r){ return '<tr><td><b>' + esc(r[0]) + '</b></td><td>' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td><td>' + esc(r[3]) + '</td></tr>'; }).join("") + '</table>' +
    '<div class="cg">' + W.b.map(function(x){ return gk(x[0], x[1], WB[x[0]]); }).join("") + '</div>';
  }else if(id === "waffenplus"){
   var X = PV.waffenPlus;
   b = ti(X.t, X.p) + preisKarten(X.preise) + '<div class="cg" style="margin-top:18px">' + X.b.map(function(x){ return gk(x.n, x.t, XB[x.n], x.k); }).join("") + '</div>';
  }
  return lay(sideHtml("zeug", id), b);
 };

 /* ---------- Kreaturen ---------- */
 var NEBEN = {ohrwackler:["ohrschwein"], yogdu:["gosa"], termite:["koenigin"]};
 function kreatur(k){
  return (k.w ? stat(k.w) : "") + P(k.text) + (k.s ? '<p class="spz"><b>Spezial:</b> ' + esc(k.s) + '</p>' : "") +
   (k.varianten ? '<div class="cg zw">' + k.varianten.map(function(v){ return '<div class="cd var"><h3>' + esc(v[0]) + '</h3>' + stat(v[1]) + (v[2] ? P(v[2]) : "") + '</div>'; }).join("") + '</div>' : "");
 }
 VIEWS.kreaturen = function(a){
  var it = navItems("kreaturen"), id = sec(a[0], it), b = "";
  window.TH = "kreaturen";
  if(id === "roboter"){
   var R = PV.roboterIntro;
   b = ti("Roboter", R.p) + '<p class="gross">' + esc(R.text) + '</p><div class="krs">' + PV.roboter.map(function(r){
    var bn = {kumpel:"r-kumpel", klinge:"r-klinge", stress:"r-stress", saustall:"r-saustall", strahl:"r-strahl"}[r.id];
    return '<div class="kr rb' + (bn ? "" : " ohne") + '">' + (bn ? img(bn, "kbi weiss") : "") + '<div><h2>' + esc(r.n) + '</h2>' + kreatur(r) + '</div></div>'; }).join("") + '</div>';
  }else{
   var k = PV.kreaturen.filter(function(x){ return x.id === id; })[0];
   if(k){
    var bild = ["basiliskin","charlotteaner","puppe","ohrwackler","ferkelbombe","termite","milbe","schweinepack","prophet","ribsgespenst","geist","mundi","quieker","kriegsschwein","yogdu","zomborg"].indexOf(k.id) >= 0;
    var neben = (NEBEN[k.id] || []).map(function(n){ var x = PV.kreaturen.filter(function(y){ return y.id === n; })[0]; return '<div class="cd neben"><h3>' + esc(x.n) + '</h3>' + kreatur(x) + '</div>'; }).join("");
    b = bild ? '<div class="ort kreat"><div class="ol">' + img("c-" + k.id, "obild") + '</div><div class="or">' + ti(k.n, k.p) + kreatur(k) + neben + '</div></div>'
      : ti(k.n, k.p) + '<div class="ohnebild">' + kreatur(k) + neben + '</div>';
   }
  }
  return lay(sideHtml("kreaturen", id), b);
 };

 /* ---------- Tafeln ---------- */
 VIEWS.tafeln = function(a){
  var it = navItems("tafeln"), id = sec(a[0], it), b = "";
  window.TH = "tafeln";
  if(id === "schaetze"){
   var T = PV.techschaetze;
   b = ti(T.t) + '<p class="gross">' + esc(T.text) + '</p>' + wt({w:T.w, l:T.l}, "lang zwei") + wt(PV.fallen, "lang zwei") + wt(PV.anomalien, "");
  }else if(id === "leichen"){
   var L = PV.leichen;
   b = ti(L.t) + '<p class="gross">' + esc(L.sub) + '</p>' + wt({w:L.w, l:L.l}, "lang zwei");
  }else if(id === "namen"){
   var N = PV.namen;
   b = ti(N.t) + '<p class="gross">' + esc(N.sub) + '</p><div class="nam">' + N.l.map(function(sp, i){ return '<div><h4>' + (i + 1) + '</h4>' + sp.map(function(n, j){ return '<div class="r"><i>' + (j + 1) + '</i>' + esc(n) + '</div>'; }).join("") + '</div>'; }).join("") + '</div>';
  }
  return lay(sideHtml("tafeln", id), b);
 };
})();
