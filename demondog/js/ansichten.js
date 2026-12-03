/* DEMON DOG – Ansichten */
"use strict";
(function(){
 function sec(id, items){ var f = items.filter(function(x){ return x[0] === id; })[0]; return f ? id : items[0][0]; }
 function kopf(t, p){ return '<h1 class="dd-h1">' + esc(t) + (p ? pgl(p) : "") + '</h1>'; }
 function paras(L){ return L.map(function(x){ return "<p>" + md(x) + "</p>"; }).join(""); }
 function kast(h, x, w){ return '<div class="kast"><h4>' + esc(h) + '</h4><p>' + md(x) + (w ? '<br><b class="gl">' + esc(w) + '</b>' : '') + '</p></div>'; }
 /* nummerierte Würfeltabelle; labels optional (z. B. „2–7“) */
 function wt(h, w, x, von){
  return '<div class="wt">' + (h || w ? '<h3>' + esc(h) + (w ? '<span class="wd">' + esc(w) + '</span>' : '') + '</h3>' : '') + x.map(function(t, i){ return '<div class="r"><b>' + esc(von ? von[i] : i + 1) + '</b><span>' + md(t) + '</span></div>'; }).join("") + '</div>';
 }

 /* ---------- Startseite ---------- */
 var KACH = [
  ["erschaffung","Werde mein Hund","punk","#ec8a1f"],["barone","Die Dämonenbarone","blortsyth","#0d0d0d"],["regeln","Wie man’s macht","hound","#222"],
  ["bestiarium","Scheußliche Viecher","behemoth","#fff200"],["baneshire","Baneshire","koenigsgarde","#c4161c"],["tabellen","Zieh die Stiefel an","rellvoxx","#111"]];
 VIEWS.start = function(){
  return '<div class="dd-hero"><div class="bg" style="background-image:url(' + IMG("titel") + ')"></div><div class="tag">Eine Punk-Geschichte von Rache und Erlösung</div><div class="hand">Verdammnis vor Knechtschaft!</div></div>' +
   '<div class="dd-kach">' + KACH.map(function(k, i){
    return '<a class="k" style="background:' + k[3] + '" onclick="go(\'' + k[0] + '\')"><span class="im" style="background-image:url(' + IMG(k[2]) + ')"></span><h3>' + (i === 0 ? rn(k[1], 3) : '<span class="lb">' + esc(k[1]) + '</span>') + '</h3></a>';
   }).join("") + '</div>';
 };

 /* ---------- Erschaffung ---------- */
 VIEWS.erschaffung = function(a){
  var it = navItems("erschaffung"), id = sec(a[0], it), E = DD.erschaffung, b = "";
  if(id === "rueck"){
   b = kopf(E.rueck.t, E.rueck.p) + '<div class="txt2">' + paras(E.rueck.text) + '</div><h2 class="dd-h2">' + rn("WERDE MEIN HUND", 1) + '</h2><div class="sch">' +
    E.rueck.schritte.map(function(s){ return '<div class="z"><span class="n">' + s[0] + '</span><span class="l">' + esc(s[1]) + '</span><span class="l">' + esc(s[2]) + '</span><span class="l w">' + esc(s[3]) + '</span></div>'; }).join("") + '</div><p class="schl">' + esc(E.rueck.schluss) + '</p>';
  }else if(id === "sunden"){
   b = kopf(E.sunden.t, E.sunden.p) + '<div class="wd2">' + esc(E.sunden.wuerfel) + '</div><div class="sunden">' + E.sunden.liste.map(function(s, i){ return '<div class="sk"><h4><b>' + (i + 1) + '</b>' + esc(s[0]) + '</h4><p>' + esc(s[1]) + '</p></div>'; }).join("") + '</div>';
  }else if(id === "baron"){
   b = kopf(E.baron.t, E.baron.p) + '<div class="txt2">' + paras([E.baron.text]) + '</div><div class="chips">' + E.baron.liste.map(function(n, i){ var bb = DD.barone[i]; return '<a onclick="go(\'barone/' + bb.id + '\')"><b>' + (i + 1) + '</b>' + esc(n) + '</a>'; }).join("") + '</div>' +
    '<h2 class="dd-h2">' + esc(E.mal.t) + pgl(E.mal.p) + '<span class="wd">' + esc(E.mal.wuerfel) + '</span></h2><div class="txt2">' + paras([E.mal.text]) + '</div><div class="mal">' + E.mal.liste.map(function(m, i){ return '<div class="mk"><h4><b>' + (i + 1) + '</b>' + esc(m[0]) + '</h4><p>' + esc(m[1]) + '</p></div>'; }).join("") + '</div>';
  }else if(id === "ausr"){
   var A = E.ausr, W = E.waffen, R = E.ruestung;
   b = kopf(A.t, A.p) + '<div class="txt2">' + paras([A.text]) + '</div><div class="zwei"><div>' + wt("Was bekomme ich?", "W20", A.w20) + '</div><div>' + wt("", "W6", A.w6) + '</div></div>' +
    '<h2 class="dd-h2">' + esc(W.t) + pgl(W.p) + '<span class="wd">' + esc(W.wuerfel) + '</span></h2><div class="waffen">' + W.liste.map(function(w, i){ return '<div class="wk"><b class="n">' + (i + 1) + '</b><div><h4>' + esc(w[0]) + '</h4><p>' + esc(w[1]) + '</p></div><span class="sch2">' + esc(w[2]) + '</span></div>'; }).join("") + '</div>' +
    '<h2 class="dd-h2">' + esc(R.t) + pgl(R.p) + '</h2><div class="txt2">' + paras([R.text]) + '</div><div class="rue">' + R.liste.map(function(r, i){ return '<div class="rk"><b class="n">' + (i + 1) + '</b><div><h4>' + esc(r[0]) + '</h4><p>' + esc(r[1]) + '</p></div><span>' + esc(r[2]) + '</span><span>' + esc(r[3]) + '</span></div>'; }).join("") + '</div><div class="txt2">' + paras(R.fuss) + '</div>';
  }else{
   var V = E.werte;
   b = kopf(V.t, V.p) + '<div class="txt2">' + paras([V.text]) + '</div><div class="vier">' + V.liste.map(function(w){ return '<div class="vk"><h4>' + esc(w[0]) + '</h4><p>' + esc(w[1]) + '</p></div>'; }).join("") + '</div>' +
    '<h3 class="dd-h3">Proben</h3><div class="txt2">' + paras([V.proben]) + '</div><div class="zwei"><div><h3 class="dd-h3">Schwierigkeitsgrad (SG)</h3>' + V.sg.map(function(s){ return '<div class="r2"><b>' + s[0] + '</b><span>' + esc(s[1]) + '</span></div>'; }).join("") + '</div>' +
    '<div><h3 class="dd-h3">Wert → Modifikator</h3>' + V.modt.map(function(s){ return '<div class="r2"><b>' + s[0] + '</b><span>' + esc(s[1]) + '</span></div>'; }).join("") + '</div></div><div class="txt2">' + paras([V.mod]) + '</div>' +
    '<div class="tpf"><span>Trefferpunkte</span><b>' + esc(E.tp.x) + '</b></div>';
  }
  return lay(sideHtml("erschaffung", id), b);
 };

 /* ---------- Barone ---------- */
 function baronKarte(b){ return '<a class="bc" onclick="go(\'barone/' + b.id + '\')"><span class="im" style="background-image:url(' + IMG(b.id) + ')"></span><h3>' + esc(b.n) + '</h3><small>' + esc(b.titel) + '</small></a>'; }
 VIEWS.barone = function(a){
  var it = navItems("barone"), id = sec(a[0], it), b = "";
  if(id === "uebersicht"){
   var K = DD.knar;
   b = kopf(K.t, K.p) + '<blockquote class="zit">' + esc(K.zitat) + '</blockquote><div class="txt2">' + paras(K.text) + '</div><div class="bgr">' + DD.barone.map(baronKarte).join("") + baronKarte({id:"abassol", n:DD.abassol.n, titel:DD.abassol.titel}) + '</div>';
  }else if(id === "abassol"){
   var A = DD.abassol;
   b = '<div class="bkopf"><div class="bim" style="background-image:url(' + IMG("abassol") + ');aspect-ratio:760/1077"></div><div><h1 class="bname">' + esc(A.n) + pgl(A.p) + '</h1><div class="rotz">' + esc(A.titel) + '</div><div class="txt2">' + paras(A.text) + '</div></div></div>';
  }else if(id === "aufseher"){
   var S = DD.aufseher;
   b = kopf(S.t, S.p) + '<blockquote class="zit">' + esc(S.rede) + '</blockquote><div class="txt2">' + paras(S.text) + '</div>' +
    '<h3 class="dd-h3">Der Aufseher kann für dich …</h3><div class="kann">' + S.kann.map(function(x, i){ return '<div><b>' + (i + 1) + '</b>' + esc(x) + '</div>'; }).join("") + '</div><div class="txt2">' + paras(S.gunst) + '</div>' +
    '<h2 class="dd-h2">' + esc(S.anf.t) + pgl(S.anf.p) + '</h2><div class="txt2">' + paras(S.anf.text) + '</div>';
  }else{
   var B = DD.barone.filter(function(x){ return x.id === id; })[0];
   b = '<div class="bkopf"><div class="bim" style="background-image:url(' + IMG(B.id) + ')"></div><div><h1 class="bname">' + esc(B.n) + pgl(B.p) + '</h1><div class="rotz">' + esc(B.titel) + '</div><div class="motto">' + esc(B.motto) + '</div><div class="txt2"><p>' + esc(B.text) + '</p></div><div class="ruf">' + esc(B.ruf) + '</div></div></div>' +
    '<div class="kz3">' + kast("Ritus", B.ritus, B.ritusw) + kast("Gunst", B.gunst) + '</div>' +
    '<h2 class="dd-h2">Fleißarbeit<span class="wd">W10</span></h2><div class="fw">' + B.fleiss.map(function(t, i){ return '<div><b>' + (i + 1) + '</b><span>' + esc(t) + '</span></div>'; }).join("") + '</div>';
  }
  return lay(sideHtml("barone", id), b);
 };

 /* ---------- Regeln ---------- */
 function block(x){
  switch(x.t){
   case "p": return "<p>" + md(x.x) + "</p>";
   case "h": return '<h3 class="dd-h3">' + esc(x.x) + '</h3>';
   case "ul": return '<ul class="bul">' + x.x.map(function(t){ return "<li>" + md(t) + "</li>"; }).join("") + "</ul>";
   case "kv": return '<div class="kvg">' + x.x.map(function(r){ return '<div><b>' + esc(r[0]) + '</b><span>' + esc(r[1]) + '</span></div>'; }).join("") + '</div>';
   case "w": return wt(x.h, x.w, x.x, x.von);
   case "gabe": return '<div class="gabe"><h3>' + esc(x.h) + '</h3>' + x.x.map(function(t, i){ return '<div class="r"><b>' + (i + 1) + '</b><span>' + md(t) + '</span></div>'; }).join("") + '<p class="n">' + esc(x.n) + '</p></div>';
  }
  return "";
 }
 VIEWS.regeln = function(a){
  var it = navItems("regeln"), id = sec(a[0], it), R = DD.regeln.filter(function(r){ return r.id === id; })[0];
  var b = kopf(R.t, R.p) + '<div class="rg">' + R.b.map(block).join("") + '</div>';
  return lay(sideHtml("regeln", id), b);
 };

 /* ---------- Bestiarium ---------- */
 var BG = [["viecher","Scheußliche Viecher"],["kerle","Mürrische Kerle"],["wuffis","Wuffis"],["ihr","Die da oben"]];
 var BILD = {ratte:"rat", geschwuer:"geschwuer", gorger:"gorger", loiter:"loiter", gobshite:"gobshite", grabklopfer:"grabklopfer", drache:"drache", gespenst:"gespenst", nagefleisch:"nagefleisch", klapper:"klapper", zelot:"zelot", folterer:"folterer", steuer:"steuer", schmutz:"schmutz", beinbrecher:"beinbrecher", schreiber:"schreiber", nutjob:"nutjob", seuchenhund:"hound", behemoth:"behemoth", imp:"imp", koenigsgarde:"koenigsgarde"};
 function bild(k){ return BILD[k.id] || null; }
 function werte(k){
  var s = [];
  if(k.tp != null) s.push("TP " + k.tp); if(k.moral) s.push("Moral " + k.moral);
  if(k.rue && k.rue[1]) s.push(k.rue[0] + " " + k.rue[1]); (k.angr || []).forEach(function(x){ s.push(x[0] + " " + x[1]); });
  return s;
 }
 function bkarte(k){
  var im = bild(k), f = k.farbe || "schwarz";
  return '<a class="kr ' + f + (im ? "" : " ohne") + '" onclick="go(\'bestiarium/' + k.g + '/' + k.id + '\')">' + (im ? '<span class="im" style="background-image:url(' + IMG(im) + ')"></span>' : '') + '<div class="ft"><h3>' + esc(k.n) + '</h3><div class="w">' + esc(werte(k).slice(0, 3).join(" · ")) + '</div></div></a>';
 }
 function bdetail(k){
  var im = bild(k), w = werte(k);
  return '<div class="bd ' + (k.farbe || "schwarz") + '">' + (im ? '<div class="bim2" style="background-image:url(' + IMG(im) + ')"></div>' : '') + '<div class="bt"><h1>' + esc(k.n) + pgl(k.p) + '</h1>' + (k.zitat ? '<div class="zq">' + esc(k.zitat) + '</div>' : '') + paras(k.text || []) +
   (w.length ? '<div class="wl">' + w.map(function(x){ return '<span>' + esc(x) + '</span>'; }).join("") + '</div>' : '') +
   (k.sp || []).map(function(s){ return kast(s[0], s[1]); }).join("") + (k.w ? wt(k.w.h, "", k.w.z.map(function(z){ return z[1]; }), k.w.z.map(function(z){ return z[0]; })) : "") + (k.rand ? '<div class="rand">' + esc(k.rand) + '</div>' : '') + '</div></div>';
 }
 VIEWS.bestiarium = function(a){
  var g = a[0] || "viecher", id = a[1], body = "", sub = subbar(BG, g, "bestiarium");
  if(g === "ihr"){
   body = kopf(DD.ihr.t, DD.ihr.p) + '<div class="ihr">' + DD.ihr.liste.map(function(x){ return '<div class="ik"><h3>' + esc(x[0]) + '</h3><p>' + esc(x[1]) + '</p></div>'; }).join("") + '</div>';
   return sub + lay(null, body);
  }
  var G = DD.bestGruppen.filter(function(x){ return x.id === g; })[0] || DD.bestGruppen[0], L = DD.best.filter(function(k){ return k.g === G.id; });
  if(G.id === "wuffis"){
   var T = L[0];
   body = kopf(G.t, G.p) + '<div class="tiere">' + T.tiere.map(function(t){ return '<div class="tk"><h3>' + esc(t[0]) + '</h3><i>' + esc(t[1]) + '</i><div class="w">' + esc(t[2]) + '</div></div>'; }).join("") + '</div>';
   return sub + lay(null, body);
  }
  var k = id && L.filter(function(x){ return x.id === id; })[0];
  if(k){
   var side = '<nav class="side"><button class="fold" onclick="foldSide()" title="Leiste einklappen">‹</button>' + L.map(function(x){ return '<a class="' + (x.id === id ? "on" : "") + '" onclick="go(\'bestiarium/' + G.id + '/' + x.id + '\')">' + esc(x.n) + '</a>'; }).join("") + '</nav>';
   return sub + lay(side, bdetail(k));
  }
  body = (G.zitat ? '<blockquote class="zit sm">' + esc(G.zitat) + '</blockquote>' : '') + '<div class="kg">' + L.map(bkarte).join("") + '</div>';
  return sub + lay(null, body);
 };

 /* ---------- Baneshire ---------- */
 function ort(o){ return '<div class="ok"><h3>' + esc(o[0]) + pgl(o[3]) + '</h3><p>' + esc(o[1]) + '</p>' + (o[2] ? '<div class="hand">' + esc(o[2]) + '</div>' : '') + '</div>'; }
 VIEWS.baneshire = function(a){
  var it = navItems("baneshire"), id = sec(a[0], it), W = DD.welt, b = "";
  if(id === "krieg") b = kopf(W.krieg.t, W.krieg.p) + '<div class="txt2">' + paras(W.krieg.text) + '</div>';
  else if(id === "alter") b = kopf(W.alter.t, W.alter.p) + '<blockquote class="zit">' + esc(W.alter.zitat) + '</blockquote><div class="txt2">' + paras(W.alter.text) + '</div>';
  else if(id === "bane") b = kopf(W.bane.t, W.bane.p) + '<div class="txt2">' + paras(W.bane.text) + '</div><div class="ocg">' + W.orte.map(function(o){ return '<a class="ob" onclick="go(\'baneshire/' + o.id + '\')"><h3>' + esc(o.t) + '</h3><small>' + o.liste.map(function(x){ return esc(x[0]); }).join(" · ") + '</small></a>'; }).join("") + '</div>';
  else if(id === "bettler"){
   var B = W.bettler;
   b = kopf(B.t, B.p) + '<div class="txt2">' + paras(B.text) + '</div><div class="zwei"><div>' + wt("Krimskrams", "W10", B.krims) + '</div><div>' + wt("Dreckige kleine Geheimnisse", "W20", B.geheim) + '</div></div>';
  }else{
   var O = W.orte.filter(function(o){ return o.id === id; })[0];
   b = kopf(O.t, O.p) + '<div class="txt2">' + paras([O.text]) + '</div><div class="orte">' + O.liste.map(ort).join("") + '</div>';
  }
  return lay(sideHtml("baneshire", id), b);
 };

 /* ---------- Tabellen ---------- */
 VIEWS.tabellen = function(a){
  var it = navItems("tabellen"), id = sec(a[0], it), T = DD.tab, b = "";
  if(id === "wort" || id === "traenke"){ var t = T[id]; b = kopf(t.t + (t.sub ? " – " + t.sub : ""), t.p) + '<div class="wd2">' + t.w + '</div>' + wt("", "", t.x); }
  else if(id === "stiefel"){
   var S = T.stiefel;
   b = kopf(S.t + " – " + S.sub, S.p) + '<div class="txt2"><p>' + esc(S.kopf) + '</p></div><div class="stg">' + S.x.map(function(r){ return '<div class="r"><b>' + r[0] + '</b><span>' + esc(r[1]) + '</span></div>'; }).join("") + '</div>';
  }else{
   var M = T.morgen;
   b = kopf(M.t, M.p) + '<div class="txt2"><p>' + esc(M.kopf) + '</p></div><div class="drei"><div>' + wt(M.a.h, M.a.w, M.a.x) + '</div><div>' + wt(M.b.h, M.b.w, M.b.x) + '</div><div>' + wt(M.c.h, M.c.w, M.c.x) + '</div></div><h2 class="dd-h2">' + rn(M.titel, 2) + '</h2>';
  }
  return lay(sideHtml("tabellen", id), b);
 };

 /* ---------- Suche ---------- */
 if(window.GSuche){
  window.sucheOpen = GSuche.open;
  GSuche.add(function(add){
   var E = DD.erschaffung; add("Rückzahlung", "Erschaffung", "#erschaffung/rueck", E.rueck); add("Sogenannte Sünden", "Erschaffung", "#erschaffung/sunden", E.sunden); add("Mal des Barons", "Erschaffung", "#erschaffung/baron", [E.baron, E.mal]);
   add("Ausrüstung · Waffen · Rüstung", "Erschaffung", "#erschaffung/ausr", [E.ausr, E.waffen, E.ruestung]); add("Werte", "Erschaffung", "#erschaffung/werte", E.werte);
   DD.barone.forEach(function(b){ add(b.n, "Barone", "#barone/" + b.id, b); }); add("Abassol", "Barone", "#barone/abassol", DD.abassol); add("Der Aufseher", "Barone", "#barone/aufseher", DD.aufseher); add("Die Dämonenbarone", "Barone", "#barone/uebersicht", DD.knar);
   DD.regeln.forEach(function(r){ add(r.t, "Regeln", "#regeln/" + r.id, r.b); });
   DD.best.forEach(function(k){ add(k.n, "Bestiarium", "#bestiarium/" + k.g + "/" + k.id, k); }); add("Die da oben", "Bestiarium", "#bestiarium/ihr", DD.ihr);
   Object.keys(DD.welt).forEach(function(k){ var o = DD.welt[k]; if(k === "orte") o.forEach(function(x){ add(x.t, "Baneshire", "#baneshire/" + x.id, x); }); else add(o.t, "Baneshire", "#baneshire/" + (k === "bane" ? "bane" : k), o); });
   Object.keys(DD.tab).forEach(function(k){ add(DD.tab[k].t, "Tabellen", "#tabellen/" + k, DD.tab[k]); });
  });
 }
})();
