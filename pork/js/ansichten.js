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
 var KACH = [["leere","Die Leere","o-galgenbeck"],["schweine","Schweinepack","k-keiler"],["regeln","Regeln","k-erhaben"],["zeug","Ausrüstung","k-musketier"],["schiffe","Stallschiffe","s-leere"],["kreaturen","Kreaturen","c-basiliskin"],["tafeln","Tafeln","k-verschleiert"]];
 VIEWS.start = function(){
  return '<div class="s-hero" style="background-image:url(' + IMG("held") + ')"><div class="tx"><img class="lg" src="' + IMG("logo") + '" alt="Porkin’ the Void"><p>' + esc(PV.intro.motto) + '</p></div></div>' +
   '<div class="s-kach" style="--n:' + KACH.length + '">' + KACH.map(function(k){ return '<a class="k" onclick="go(\'' + k[0] + '\')"><span class="im" style="background-image:url(' + IMG(k[2]) + ')"></span><h3>' + esc(k[1]) + '</h3></a>'; }).join("") + '</div>' +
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

  var ZB = {"Schweinesack":"a-sack","Pökelfleisch":"a-fleisch","Laserschneider":"a-laser","Mahlzeitpille":"a-mahlzeit","Schweineohr":"a-ohr","Stinkhübsch":"a-stink","Swinetech-Streichholz":"a-streichholz","Swinetech-Magnetenterhaken":"a-haken","Swinetech-Riechvisionsbrille":"a-brille","Swinetech-Fackel":"a-fackel"};
 var WB = {"Fritteuse":"w-fritteuse","Schinder":"w-schinder","Grazooka":"w-grazooka","Nadler":"w-nadler","Hacker":"w-hacker","Schweinespieß":"w-spiess","Ringelschwanz":"w-ringel","Picker":"w-picker","Kotelett":"w-kotelett","Schwartenschneider":"w-schwarten","Borstenrücken-Rasiermesser":"w-rasier","Schweinepiekser":"w-piekser","Vibroklinge":"w-vibrodolch"};
 var XB = {"Amp-Kanone":"x-amp","Todesscheibe":"x-scheibe","Augenficker":"x-augen","Harfendraht":"x-harfe","Heißhand-Bumm":"x-bumm","M42A-Impulswaffe":"x-m42","Phasenplasma-Waffe":"x-plasma","Railgun":"x-railgun","Schreipistole":"x-schrei","Sprazer-Gewehr":"x-sprazer"};

 function pf(P2, keys){ /* Preise zu einer Karte: alle Einträge, die mit einem der Schlüssel beginnen */
  var out = [];
  P2.forEach(function(x){ keys.forEach(function(k){ if(x[0].indexOf(k) === 0 && !out.some(function(o){ return o[2] === x[0]; })){ var l = x[0].slice(k.length).replace(/^[,\s]+/, ""); out.push([l, x[1], x[0]]); } }); });
  return out;
 }
 function chips(L){ return L && L.length ? '<div class="chp">' + L.map(function(x){ return '<span>' + (x[0] ? '<em>' + esc(x[0]) + '</em>' : "") + '<b>' + esc(x[1]) + '</b></span>'; }).join("") + '</div>' : ""; }
 function gk(n, t, bild, k, ch, kl){ return '<div class="cd gk ' + (kl || "") + '">' + (bild ? '<img class="gi" src="' + IMG(bild) + '" alt="" onclick="zoom(this.src)">' : "") + '<div><h3>' + esc(n) + '</h3>' + chips(ch) + (t ? '<p>' + esc(t) + '</p>' : "") + (k ? '<ul class="ul">' + k.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join("") + '</ul>' : "") + '</div></div>'; }
 function pk(x){ return x[1] ? [["Preis", x[1] + " Schlempe"]] : []; }
 VIEWS.zeug = function(a){
  var it = navItems("zeug"), id = sec(a[0], it), b = "";
  window.TH = "weiss";
  if(id === "munition"){
   var M = PV.munition, MK = {"Kugeln":["Kugelmagazin","Lenkgeschoss"],"Hamiumstäbe":["Hamiumstab-Magazin"],"Nadeln":["Nadelmagazin"],"Plasma":["Plasma"],"Raketen":["Rakete"]};
   b = ti(M.t, M.p) + '<div class="zw2"><div>' + P(PV.zeugIntro.text, "lead") + '</div><div>' + P(M.text) + '</div></div><div class="mas">' + M.arten.map(function(x){
    var pr = pf(M.preise, MK[x.n]);
    return '<div class="cd"><h3>' + esc(x.n) + '</h3><div class="nl">' + x.l.map(function(e){
     var p = pr.filter(function(q){ var l = q[0].toLowerCase(), n = e[0].toLowerCase(); return l === n || (n === "vergiftet" && l.indexOf("vergiftet") >= 0) || (n === "lenkgeschoss" && q[2] === "Lenkgeschoss") || (n === "panzerbrechend" && l === "panzerbrechend"); })[0];
     return '<div><b>' + esc(e[0]) + (p ? '<u>' + esc(p[1]) + '</u>' : "") + '</b><span>' + esc(e[1]) + '</span></div>'; }).join("") + '</div></div>'; }).join("") + '</div><div class="por2">' + img("m-kugeln") + img("m-nadler") + img("m-rakete") + '</div>';
  }else if(id === "ruestung"){
   var R = PV.ruestung, grp = [["Tierhaut",["Tierhaut"]],["Hamium",["Hamium"]],["Netz & Technik",["Mark-I-Netz","Mark-II-Netz","Mark-III-Netz","Mark-IV"]],["SIS-Anzüge",["SIS-Anzug"]],["Krawall & Stase",["Krawall","SCHWEINS"]],["Leerenanzüge",["Leerenanzug"]]];
   b = ti(R.t, R.p) + '<div class="zw2"><div>' + P(R.text, "lead") + '</div><div>' + card("Rüstungsstufen", '<ul class="ul">' + R.stufen.map(function(s){ return '<li>' + esc(s) + '</li>'; }).join("") + '</ul>') + '</div></div>' +
    '<div class="cg cm">' + grp.map(function(g){ var L = []; R.preise.forEach(function(x){ if(g[1].some(function(k){ return x[0].indexOf(k) === 0; })) L.push(x); });
     return '<div class="cd"><h3>' + g[0] + '</h3><div class="pr1">' + L.map(function(x){ return '<div><span>' + esc(x[0]) + '</span><i>' + esc(x[1]) + '</i></div>'; }).join("") + '</div></div>'; }).join("") + '</div>' +
    h2("Besondere Verbesserungen") + '<div class="cg zw cm">' + R.besonders.map(function(x){ return gk(x[0], x[1]); }).join("") + '</div>' +
    h2("Schilde") + '<div class="cg zw cm">' + R.schilde.map(function(x, i){ return gk(x[0], x[1], i ? "" : "r-bubbler", null, pk(R.preise.filter(function(p){ return p[0] === x[0]; })[0] || [])); }).join("") + '</div>';
  }else if(id === "ausruestung"){
   window.TH = "gelb"; var A = PV.ausruestung, SK = {"Pökelfleisch":["Pökelfleisch"],"Schwebekarren":["Schwebekarren"],"Hyposprüher":["Hyposprüher"],"Reparaturset":["Reparaturset"],"Laserschneider":["Laserschneider"],"Saustrick":["Saustrick"],"Magnethandschellen":["Magnethandschellen"],"Mahlzeitpille":["Mahlzeitpille"],"Stimmungspille":["Stimmungspille"],"Schweinesack":["Schweinesack"],"Schweineohr":["Schweineohr"],"Braunes Gift":["Braunes Gift"],"Stinkhübsch":["Stinkhübsch"],"SCHWEINS-Weste":["SCHWEINS-Weste"],"Swinetech-Magnetenterhaken":["Swinetech-Magnetenterhaken"],"Swinetech-Streichholz":["Swinetech-Streichholz"],"Swinetech-Riechvisionsbrille":["Swinetech-Riechvisionsbrille"],"Swinetech-Fackel":["Swinetech-Fackel"]};
   b = ti(A.t, A.p) + '<div class="cg cm">' + A.items.map(function(x){ var ch = pf(A.preise, SK[x.n] || []); if(x.n === "Stinkhübsch") ch = ch.map(function(c){ return [c[0].replace("„Kaum von Kacke zu unterscheiden“","kaum von Kacke zu unterscheiden"), c[1]]; });
    return gk(x.n, x.t, ZB[x.n], null, ch.map(function(c){ return [c[0], c[1]]; })); }).join("") + '</div>';
  }else if(id === "batterie"){
   window.TH = "gelb"; var A2 = PV.ausruestung, B = A2.batterie, O = A2.ueberladen, T = A2.truffel, S = T.schnueffler;
   var pp = function(n){ return (A2.preise.filter(function(x){ return x[0] === n; })[0] || ["", ""])[1]; };
   b = '<div class="kl-kopf er"><div>' + ti(B.t, 130) + chips([["Preis", pp("Batterie") + " Schlempe"]]) + P(B.text, "lead") + nl(B.l) + '</div>' + img("a-batterie", "kbild") + '</div>' +
    h2(O.t) + '<div class="sp2">' + P(O.text) + '</div>' + card("Überladungsboni", '<ul class="ul">' + O.boni.map(function(s){ return '<li>' + esc(s) + '</li>'; }).join("") + '</ul>') +
    ti(T.t, T.p) + chips([["Information", pp("Datentrüffel, Information")], ["Akademie", pp("Datentrüffel, Akademie")], ["Fähigkeit", pp("Datentrüffel, Fähigkeit")], ["Psionik", pp("Datentrüffel, Psionik")]]) + '<div class="zw2"><div>' + P(T.text, "lead") + '</div><div>' + nl(T.essen) + '<p class="warn">' + esc(T.tod) + '</p></div></div>' +
    '<p>' + esc(T.minimum) + '</p><div class="cg zw">' + T.marken.map(function(s){ return '<div class="cd"><p>' + esc(s) + '</p></div>'; }).join("") + '</div>' +
    '<div class="kl-kopf er"><div>' + h2(S.t) + chips([["Preis", pp("Datentrüffel-Schnüffler") + " Schlempe"]]) + P(S.text) + '</div>' + img("a-schnueffler", "kbild") + '</div>';
  }else if(id === "hackerset"){
   window.TH = "gelb"; var H = PV.hackerset;
   b = '<div class="kl-kopf er"><div>' + ti(H.t, H.p) + chips([["Preis", "100 Schlempe"]]) + P(H.text, "lead") + '</div>' + img("a-hacker", "kbild") + '</div>' +
    '<div class="zw2"><div>' + h2("Die Mark hacken") + P(H.mark.text) + '<p class="warn">' + H.mark.l.map(esc).join(" · ") + '</p><p class="kl">' + esc(H.mark.beispiel) + '</p></div><div>' + h2("Gegenstände hacken") + P(H.tab.text) + '</div></div>' +
    '<div class="hkg">' + H.tab.l.map(function(r){ return '<div class="hk1' + (r[2] === "Ja" ? " ja" : "") + '"><b>' + esc(r[0]) + '</b><span>' + esc(r[1]) + '</span>' + (r[2] === "Ja" ? '<u>Mark änderbar</u>' : "") + '</div>'; }).join("") + '</div>';
  }else if(id === "fahrzeuge"){
   var F = PV.fahrzeuge;
   b = ti(F.t, F.p) + '<div class="cg zw cm">' + F.l.map(function(x){ return gk(x.n, x.t, "", x.k, pf(F.preise, [x.n]).map(function(c){ return [c[0], c[1]]; })); }).join("") + '</div>';
  }else if(id === "waffen"){
   var W = PV.waffen, AL = {"Vibroklinge":["Vibromesser","Vibroschwert"]};
   b = ti(W.t, W.p) + '<p class="sub">' + esc(W.hinweis) + '</p><div class="cg cm">' + W.b.map(function(x){
    var keys = AL[x[0]] || [x[0]], rows = W.l.filter(function(r){ return keys.some(function(k){ return r[0] === k || r[0].indexOf(k + ",") === 0; }); });
    var tb = '<table class="mt">' + rows.map(function(r){ var nm = r[0].indexOf(",") > 0 ? r[0].slice(r[0].indexOf(",") + 1).trim() : r[0]; return '<tr>' + (rows.length === 1 ? "" : '<td>' + esc(nm) + '</td>') + '<td>' + esc(r[1]) + (r[1] === "1" || r[1] === "2" ? (r[1] === "1" ? " Hand" : " Hände") : "") + '</td><td>' + esc(r[2]) + '</td><td>' + esc(r[3]) + '</td></tr>'; }).join("") + '</table>';
    return '<div class="cd gk w"><div><h3>' + esc(x[0]) + '</h3>' + tb + '<p class="wt2">' + (WB[x[0]] ? '<img class="gi fr" src="' + IMG(WB[x[0]]) + '" alt="" onclick="zoom(this.src)">' : "") + esc(x[1]) + '</p></div></div>'; }).join("") + '</div>';
  }else if(id === "waffenplus"){
   var X = PV.waffenPlus, XK = {"Amp-Kanone":["Amp-Kanone"],"Todesscheibe":["Todesscheibe"],"Augenficker":["Augenficker"],"Flammenwerfer":["Flammenwerfer"],"Granate":["Granate"],"Harfendraht":["Harfendraht"],"Heißhand-Bumm":["Heißhand-Bumm"],"M42A-Impulswaffe":["M42A-Impuls"],"Mini-Atombombe":["Mini-Atombombe"],"Neutronen-Pack":["Neutronen-Pack"],"Phasenplasma-Waffe":["Phasenplasma"],"Railgun":["Railgun"],"Schreipistole":["Schreipistole"],"Sprazer-Pistole":["Sprazer-Pistole"],"Sprazer-Gewehr":["Sprazer-Gewehr"]};
   b = ti(X.t, X.p) + '<div class="cg cm">' + X.b.map(function(x){ return gk(x.n, x.t, XB[x.n], x.k, pf(X.preise, XK[x.n] || []).map(function(c){ return [c[0].replace(/^(Pistole|Gewehr)\s*/, "$1 ").trim(), c[1]]; })); }).join("") + '</div>';
  }
  return lay(sideHtml("zeug", id), b);
 };

 /* ---------- Kreaturen ---------- */
 var NEBEN = {ohrwackler:["ohrschwein"], yogdu:["gosa"], termite:["koenigin"]};
 function kreatur(k){
  return (k.w ? stat(k.w) : "") + P(k.text) + (k.s ? '<p class="spz"><b>Spezial:</b> ' + esc(k.s) + '</p>' : "") +
   (k.varianten ? '<div class="cg zw cm">' + k.varianten.map(function(v){ return '<div class="cd var"><h3>' + esc(v[0]) + '</h3>' + stat(v[1]) + (v[2] ? P(v[2]) : "") + '</div>'; }).join("") + '</div>' : "");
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
  }else if(id === "mission"){
   var Mi = PV.kw.mission, ztab = function(T){ return wt({t:T.t, w:T.w, l:T.l.map(function(x){ return x.length === 2 && !/^[0-9–]+$/.test(x[0]) ? x : x; })}, "lang"); };
   b = fk(ti(Mi.t, Mi.p) + P(Mi.text, "lead"), "s-ameise") +
    '<div class="zw2"><div>' + ztab(Mi.auftraggeber) + wt(Mi.schurke, "mittel") + wt(Mi.schurkenziel, "mittel") + '</div><div>' + h2(Mi.ziele.t, Mi.ziele.w) + Mi.ziele.gruppen.map(function(g){ return wt({t:g.t, w:g.w, l:g.l}, "lang"); }).join("") + '</div></div>' +
    wt(Mi.ort, "lang zwei") +
    h2(Mi.beispiele.t) + gn(Mi.beispiele.l.map(function(x){ return card(x.n, '<p class="kl">' + esc(x.rolls) + '</p><p>' + esc(x.plot) + '</p>'); }));
  }else if(id === "sonnen"){
   var Na = PV.kw.namen, So = PV.kw.sonne, Pn = So.planeten;
   b = fk(ti(Na.t, Na.p) + P(Na.text, "lead"), "s-spirale") +
    '<div class="wt d66"><h3>' + esc("Galaxien und Sterne") + '<span class="wd">W66</span></h3><div class="wl">' + Na.l.map(function(x){ return '<div class="r"><i>' + x[0] + '</i><span><b>' + esc(x[1]) + '</b> ' + esc(x[2]) + '</span></div>'; }).join("") + '</div></div>' +
    fk(ti(So.t, So.p) + P(So.text, "lead"), "s-system") + tbl(So.spalten, So.l) + nl(So.erkl) +
    fk(h2(Pn.t) + P(Pn.text), "s-gasriese") + tbl(Pn.spalten, Pn.l) +
    '<div class="zw2"><div>' + h2(So.monde.t) + P(So.monde.text) + tbl(So.monde.spalten, So.monde.l, "kurz") + '</div><div>' + h2(So.leben.t) + P(So.leben.text) + tbl(So.leben.spalten, So.leben.l, "kurz") + '</div></div>' +
    [So.kolonie, So.verloren, So.primitiv, So.fortgeschritten].map(function(T){ return h2(T.t) + tbl(T.spalten, T.l); }).join("");
  }else if(id === "seuchen"){
   var Se = PV.kw.seuche;
   b = fk(ti(Se.t, Se.p) + P(Se.text, "lead") + nl(Se.l), "s-falter") +
    h2("Krankheiten benennen", "5W10") + tbl(Se.spalten, Se.tab) + '<p class="kl">' + esc(Se.bsp) + '</p>';
  }
  return lay(sideHtml("tafeln", id), b);
 };

 /* ---------- Stallschiffe ---------- */
 function tbl(sp, rows, kl){ return '<table class="st ' + (kl || "") + '"><thead><tr>' + sp.map(function(c){ return '<th>' + esc(c) + '</th>'; }).join("") + '</tr></thead><tbody>' + rows.map(function(r){ return '<tr>' + r.map(function(c, i){ return '<td' + (i === 0 ? ' class="f"' : "") + '>' + esc(c) + '</td>'; }).join("") + '</tr>'; }).join("") + '</tbody></table>'; }
 function ol(L){ return '<ol class="ol">' + L.map(function(s){ return '<li>' + esc(s) + '</li>'; }).join("") + '</ol>'; }
 function ul(L){ return '<ul class="ul">' + L.map(function(s){ return '<li>' + esc(s) + '</li>'; }).join("") + '</ul>'; }
 function pr(p){ if(!p) return []; if(!/Schlempe|abhängig/.test(p)) p = p.replace(/^(\S+) pro (.*)$/, "$1 Schlempe pro $2"); if(!/Schlempe|abhängig/.test(p)) p += " Schlempe"; return [["Preis", p]]; }
 function ausf(x){ return (x.ausfall ? '<p class="ausf"><b>Modulausfall:</b> ' + esc(x.ausfall) + '</p>' : "") + (x.schaden ? '<p class="ausf"><b>Modulschaden' + (x.w ? " (" + esc(x.w) + ")" : " (W4)") + ':</b></p>' + ol(x.schaden) + (x.hinweis ? '<p class="ausf">' + esc(x.hinweis) + '</p>' : "") : "") + (x.schadentext ? '<p class="ausf"><b>Modulschaden:</b> ' + esc(x.schadentext) + '</p>' : ""); }
 function wd(t, w, L){ return wt({t: t, w: w, l: L}); }
 VIEWS.schiffe = function(a){
  var it = navItems("schiffe"), id = sec(a[0], it), b = "", S = PV.sch, A = PV.sa;
  window.TH = /^(reisen|stallschiffe|navigation|anomalien)$/.test(id) ? "leere" : "weiss";
  if(id === "reisen"){
   b = fk(ti(S.intro.t, S.intro.p) + P(S.intro.text, "lead"), "s-leere") +
    h2(S.lj.t) + P(S.lj.text) + tbl(S.lj.spalten, S.lj.l, "zahl") +
    fk(h2(S.gross.t) + P(S.gross.text), "s-galaxie") +
    h2(S.dist.t) + '<div class="zw2"><div>' + P(S.dist.text[0]) + '</div><div>' + P(S.dist.text[1]) + '</div></div>';
  }else if(id === "stallschiffe"){
   b = ti(S.schiffe.t) + '<div class="zw2"><div>' + P(S.schiffe.text, "lead") + '</div><div>' + img("s-sch3", "sch") + '</div></div>' +
    h2(S.kat.t) + '<div class="cg">' + S.kat.l.map(function(x){ return card(x[0], '<p>' + esc(x[1]) + '</p>'); }).join("") + '</div>' +
    h2(S.klassen.t) + '<div class="zw2"><div>' + P(S.klassen.text) + '</div><div>' + img("s-sch1", "sch") + '</div></div>' + tbl(S.klassen.spalten, S.klassen.l) +
    h2(S.register.t) + P(S.register.text) + h2(S.crew.t) + P(S.crew.text) +
    '<div class="cg cm">' + S.crew.l.map(function(x){ return card(x[0], '<p>' + esc(x[1]) + '</p>'); }).join("") + '</div>';
  }else if(id === "navigation"){
   var T = S.tor;
   b = ti("Reisen & Navigation", S.reisen.p) + fk(h2(S.reisen.t) + P(S.reisen.text), "s-astronaut") +
    '<div class="zw2"><div>' + wd(S.patzer.t, S.patzer.w, S.patzer.l) + '<p class="kl">' + esc(S.patzer.text) + '</p></div><div>' + h2(S.finders.t) + P(S.finders.text) + '</div></div>' +
    fk(h2(T.t) + P(T.text) + h3t(T.nutzen.t) + P(T.nutzen.text) + nl(T.nutzen.l) + P(T.nutzen.ende), "s-tor") +
    '<div class="zw2"><div>' + h2(S.leerenwandeln.t) + P(S.leerenwandeln.text) + h2(S.kampfnav.t) + P(S.kampfnav.text) + nl(S.kampfnav.l) + '</div><div>' + h2(S.landen.t) + P(S.landen.text) + nl(S.landen.l) + tbl(["Bedingungen", "SG", "Beispiele"], S.landen.tab) + '</div></div>' +
    fk(h2(S.truemmer.t) + P(S.truemmer.text), "s-truemmer") + tbl(S.truemmer.spalten, S.truemmer.l) +
    h2(S.rammen.t) + '<div class="zw2"><div>' + P(S.rammen.text) + '<p class="kl">' + esc(S.rammen.bsp) + '</p></div>' + tbl(S.rammen.spalten, S.rammen.l) + '</div>';
  }else if(id === "anomalien"){
   var AN = S.anomalien;
   b = '<div class="kl-kopf er"><div>' + ti(AN.t, AN.p) + P(AN.text, "lead") + '</div>' + img("s-nebel", "kbild") + '</div><div class="cg cm">' + AN.l.map(function(x){ return card(x[0], '<p>' + esc(x[1]) + '</p>'); }).join("") + '</div>';
  }else if(id === "grundlagen"){
   var F = S.faehig;
   b = ti("Alles über Stallschiffe", F.p) + '<div class="zw2"><div><h2 class="h2"><span>' + esc(F.t) + '</span></h2>' + nl(F.l) + P(F.text) + '</div><div>' + tbl(F.tab.spalten, F.tab.l, "kurz") + '</div></div>' +
    tbl(F.klassen.spalten, F.klassen.l) +
    '<div class="zw2"><div>' + h2(S.proben.t) + P(S.proben.text) + h2(S.tp.t) + P(S.tp.text) + '</div><div>' + img("s-sch2", "sch") + h2(S.gewalt.t) + P(S.gewalt.text) + h3t(S.gewalt.ini.t) + P(S.gewalt.ini.text) + '</div></div>' +
    h2(S.treibend.t) + '<p>' + esc(S.treibend.text) + '</p>' + wd("", "W4", S.treibend.l) +
    '<div class="zw2"><div>' + h2(S.harpune.t) + P(S.harpune.text) + h2(S.schaden.t) + P(S.schaden.text) + tbl(S.schaden.spalten, S.schaden.l, "kurz") + '</div><div>' + h2(S.verteidigung.t) + nl(S.verteidigung.l) + wd(S.waffenpatzer.t, S.waffenpatzer.w, S.waffenpatzer.l) + '</div></div>' +
    '<div class="zw2"><div>' + h2(S.runde.t) + P(S.runde.text) + h2(S.rast.t, S.rast.p ? "" : "") + P(S.rast.text) + nl(S.rast.l) + '</div><div>' + h2(S.ressourcen.t) + P(S.ressourcen.text) + '</div></div>';
  }else if(id === "bau"){
   var Bu = S.bau, V = S.verbessern;
   b = fk(ti(Bu.t, Bu.p) + ol(Bu.schritte), "s-sch4") + tbl(Bu.spalten, Bu.l) +
    '<div class="zw2"><div>' + wd(S.hintergrund.t, "W10", S.hintergrund.l) + '</div><div>' + h2(S.quanten.t) + P(S.quanten.text) + ul(S.quanten.l) + '</div></div>' +
    h2(S.namen.t) + '<div class="zw2"><div>' + P(S.namen.text) + '</div><div>' + tbl(S.namen.spalten, S.namen.l, "kurz") + '</div></div>' +
    h2(V.t) + '<div class="zw2"><div>' + P(V.text) + '</div><div>' + P(V.ende) + '</div></div><div class="cg">' + V.l.map(function(x){ return card(x[0], '<p>' + esc(x[1]) + '</p>'); }).join("") + '</div>';
  }else if(id === "verbrauch"){
   var Bt = A.batterien, Ue = A.ueberladen, Fx = A.fixkit, Tr = A.treibstoff;
   b = fk(ti(A.intro.t, A.intro.p) + P(A.intro.text, "lead"), "s-sonne") +
    h2(A.muni.t) + P(A.muni.text) + h2("Sprengköpfe") + '<div class="cg cm">' + A.sprengkoepfe.l.map(function(x){ return gk(x[0], x[1], "", null, [["Preis", x[2] + " Schlempe"]]); }).join("") + '</div>' +
    '<div class="zw2"><div>' + h2(Bt.t) + chips(pr(Bt.preis)) + P(Bt.text) + nl(Bt.l) + '</div><div>' + h2(Ue.t) + P(Ue.text) + card("Überladungsboni", ul(Ue.boni)) + '</div></div>' +
    '<div class="cg cm">' + gk(Fx.t, "", "", null, [["Preis", Fx.preis]]).replace(/<\/div><\/div>$/, P(Fx.text) + nl(Fx.l) + P(Fx.ende) + "</div></div>") +
    gk(A.pille.t, A.pille.text, "s-pille", null, pr(A.pille.preis)) + gk(A.medkit.t, A.medkit.text, "", null, pr(A.medkit.preis)) +
    gk(Tr.t, "", "", null, [["Preis", Tr.preis]]).replace(/<\/div><\/div>$/, P(Tr.text) + nl(Tr.l) + ul(Tr.ende) + "</div></div>") + '</div>';
  }else if(id === "verteidigung"){
   b = '<div class="kl-kopf er"><div>' + ti(A.vert.t, A.vert.p) + P(A.vert.text, "lead") + '</div>' + img("s-sch5", "sch") + '</div><div class="cg cm">' + A.vert.l.map(function(x){ return gk(x.n, x.text, "", x.k, pr(x.preis)); }).join("") + '</div>';
  }else if(id === "module"){
   b = '<div class="kl-kopf er"><div>' + ti(A.mod.t, A.mod.p) + P(A.mod.text, "lead") + '</div>' + img("s-sch6", "sch") + '</div><div class="cg cm">' + A.mod.l.map(function(x){
    var ex = x.sorten ? '<div class="sort">' + x.sorten.map(function(s){ return '<div><b>' + esc(s[0]) + '</b><u>' + esc(pr(s[2])[0][1]) + '</u><span>' + esc(s[1]) + '</span></div>'; }).join("") + '</div>' : "";
    return gk(x.n, x.text, "", null, pr(x.preis)).replace(/<\/div><\/div>$/, ex + ausf(x) + "</div></div>"); }).join("") + '</div>';
  }else if(id === "systeme"){
   var Sy = A.sys;
   b = ti(Sy.t, Sy.p) + '<div class="cg cm">' + Sy.l.map(function(x){
    var body = "", t0 = x.text;
    if(Array.isArray(t0)) body = P(t0.filter(function(_, i){ return !(x.gesetze && i === 1); }).map(function(s){ return s; }));
    else if(t0) body = '<p>' + esc(t0) + '</p>';
    if(x.gesetze) body = P(t0[0]) + ol(x.gesetze) + P(t0.slice(1));
    if(x.tab) body += tbl(x.tab.spalten, x.tab.l, "kurz");
    if(x.sub) body += '<div class="sort">' + x.sub.map(function(s){ return '<div><b>' + esc(s[0]) + '</b><u>' + esc(pr(s[1])[0][1]) + '</u><span>' + esc(s[2] || s[1]) + '</span></div>'; }).join("") + '</div>';
    return '<div class="cd gk"><div><h3>' + esc(x.n) + '</h3>' + (x.preis ? chips(pr(x.preis)) : "") + body + '</div></div>'; }).join("") + '</div>' +
    '<div class="zw2"><div>' + wd(A.stinkend.t, A.stinkend.w, A.stinkend.l) + '</div><div>' + wd(A.duftend.t, A.duftend.w, A.duftend.l) + '</div></div>';
  }else if(id === "waffen"){
   var W = PV.sk.waffen;
   b = fk(ti(W.t, W.p) + P(W.text, "lead"), "s-sch7") +
    [W.kin, W.en, W.dread].map(function(g){ return h2(g.t) + P(g.text) + gn(g.l.map(function(x){ return gk(x.n, x.text, "", null, [["Preis", x.preis]]); })); }).join("");
  }else if(id === "kampf"){
   var K = PV.sk.kampf, M = PV.sk.moral;
   b = fk(ti(K.t, M.p) + P(K.faehig, "lead"), "s-schlacht") +
    '<div class="zw2"><div>' + h2("Initiative") + P(K.ini) + h2("Ablauf einer Kampfrunde") + ol(K.zug) + P(K.zugtext) + h2("Nach dem Kampf") + nl(K.nach) + '</div><div>' + h2(M.t) + P(M.text.slice(0, 2)) + nl(M.kontrolle) + P(M.text.slice(2)) + '</div></div>' +
    h2("Besatzungsaktionen") + '<div class="cg cm">' + K.akt.map(function(x){ return card(x[0], '<p>' + esc(x[1]) + '</p>'); }).join("") + '</div>' +
    '';
  }else if(id === "schaeden"){
   var Sd = PV.sk.kampf.schaden, Au = PV.sk.ausfall, R = PV.sk.reparatur, Rs = PV.sk.reserve;
   b = fk(ti(Sd.t, 223) + P(Sd.text, "lead"), "s-station") +
    '<div class="wt lang zwei"><h3>' + esc(Au.t) + '<span class="wd">' + Au.w + '</span></h3><div class="wl">' + Au.l.map(function(x){ return '<div class="r"><i>' + x[0] + '</i><span><b>' + esc(x[1]) + '</b> ' + esc(x[2]) + '</span></div>'; }).join("") + '</div></div><p class="kl">' + esc(Au.fuss) + '</p>' +
    '<div class="zw2"><div>' + h2(R.t) + P(R.text) + nl(R.l) + P(R.ende) + '</div><div>' + h2(Rs.t) + P(Rs.text) + nl(Rs.l) + h3t(R.impro.t) + P(R.impro.text) + nl(R.impro.l) + '</div></div>';
  }else if(id === "bord"){
   var E = PV.sk.entern, J = PV.sk.jagd, Fe = PV.sk.feuer, Mu = PV.sk.meuterei;
   b = fk(ti(E.t, 227) + P(E.text, "lead"), "s-flotte") + gn(E.l.map(function(x){ return card(x[0], '<p>' + esc(x[1]) + '</p>'); })) +
    '<div class="zw2"><div>' + h2(J.t) + P(J.text) + ol(J.l) + '</div><div>' + h2(Fe.t) + P(Fe.text) + nl(Fe.l) + '</div></div>' +
    h2(Mu.t) + '<div class="zw2"><div>' + P(Mu.text.slice(0, 1)) + '</div><div>' + P(Mu.text.slice(1)) + '</div></div>';
  }else if(id === "bergung"){
   var Bg = PV.sk.berg, Tm = PV.sk.truemmer, Ab = PV.sk.alienbeute, Pl = PV.sk.plue;
   b = fk(ti(Bg.t, Bg.p) + P(Bg.text, "lead"), "s-planetnebel") +
    '<div class="zw2"><div>' + tbl(Bg.spalten, Bg.l) + '</div><div>' + nl(Bg.erg) + '</div></div>' +
    h2(Tm.t, Tm.w) + tbl(Tm.spalten, Tm.l) + '<p class="kl">' + esc(Tm.fuss) + '</p>' +
    h2(Ab.t, Ab.w) + tbl(Ab.spalten, Ab.l) +
    h2(Pl.t) + P(Pl.text) + '<div class="zw2"><div>' + h3t(Pl.atem.t) + tbl(Pl.atem.spalten, Pl.atem.l) + '</div><div>' + h3t(Pl.nicht.t) + tbl(Pl.nicht.spalten, Pl.nicht.l) + '</div></div>';
  }else if(id === "alien"){
   var Al = PV.sk.alien;
   b = fk(ti(Al.t, Al.p) + P(Al.text, "lead"), "s-schwarzloch") +
    Al.v.map(function(v){ return h2(v.n) + P(v.text) + gn(v.l.map(function(x){ return card(x[0], '<p>' + esc(x[1]) + '</p>'); })); }).join("");
  }else if(id === "deck"){
   var DK = [["deck-kutter","Hauptdeck · Stallschiff der Kutterklasse",[["Cockpit",48,25],["Kälteschlafkapseln",48.7,32.7],["Leitungen",56,41.3],["Treibstoff",39.5,48],["Küche",53.2,48],["Leitungen",49.2,54.7],["Leitungen",53.8,61.7],["Bucht",48.6,66.4],["Deckluke",40.2,70],["Laderaum",56,74.7]]],
    ["deck-fregatte","Hauptdeck · Stallschiff der Fregattenklasse",[["Drohnenlager",37,9.6],["Cockpit",50,11.3],["Kälteschlafkapseln",63.5,6.7],["Leitungen",65,13.8],["Leitungen",40,27.9],["Küche",60,32.8],["Leitungen",38.5,39.1],["Leitungen",60.8,39.1],["Dekontamination & Haupteingang",49.2,48.5],["Leitungen",32.5,64.7],["Schlafraum",43,64.8],["Schlafraum",58,64.8],["Leitungen",67.7,64],["Laderaum",35.5,85.1],["Krankenstation",46,85.8],["Munition",55.5,82.3],["Luke zu den unteren Decks",64.5,85.1]]]];
   b = ti("Deckpläne", PV.kw.deck.p) + DK.map(function(d){ return h2(d[1]) + '<div class="deck"><img src="' + IMG(d[0]) + '" alt="" onclick="zoom(this.src)">' + d[2].map(function(l){ return '<span style="left:' + l[1] + '%;top:' + l[2] + '%">' + esc(l[0]) + '</span>'; }).join("") + '</div>'; }).join("");
  }
  return lay(sideHtml("schiffe", id), b);
 };
 function fk(h, n){ return '<div class="fk"><img class="fki" src="' + IMG(n) + '" alt="" onclick="zoom(this.src)">' + h + '</div>'; }
 function gn(L){ var n = L.length === 4 ? 2 : Math.min(L.length, 3); return '<div class="cg gn" style="grid-template-columns:repeat(' + n + ',minmax(0,1fr))">' + L.join("") + '</div>'; }
 function h3t(t){ return '<h3 class="h3t">' + esc(t) + '</h3>'; }
})();
