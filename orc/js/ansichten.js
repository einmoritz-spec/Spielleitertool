/* ORC BORG – Ansichten */
"use strict";
(function(){
 function sec(id, items){ var f = items.filter(function(x){ return x[0] === id; })[0]; return f ? id : items[0][0]; }
 function h1(t, p){ return '<h1 class="o-h1">' + esc(t) + (p ? pgl(p) : "") + '</h1>'; }
 function h2(t, w){ return '<h2 class="o-h2">' + esc(t) + (w ? '<span class="wd">' + esc(w) + '</span>' : "") + '</h2>'; }
 function P(L){ return (Array.isArray(L) ? L : [L]).map(function(x){ return "<p>" + esc(x) + "</p>"; }).join(""); }
 function nl(L, kl){ return '<div class="nl ' + (kl || "") + '">' + L.map(function(t, i){ return '<div class="r"><b>' + (i + 1) + '</b><span>' + esc(t) + '</span></div>'; }).join("") + '</div>'; }
 function tab2(rows, kl){ return '<div class="nl ' + (kl || "") + '">' + rows.map(function(r){ return '<div class="r"><b>' + esc(r[0]) + '</b><span>' + esc(r[1]) + '</span></div>'; }).join("") + '</div>'; }
 function chips(w){ return w && w.length ? '<div class="chips">' + w.map(function(x){ return '<span>' + esc(x) + '</span>'; }).join("") + '</div>' : ""; }

 /* ---------- Start ---------- */
 var KACH = [["wrack","Das Wrack","doom"],["erschaffung","Erschaffung","schaedel"],["kraefte","Kräfte","gott4"],["kloppen","Kloppen","waffen"],["gegner","Gegner","daemonen"],["karten","Karten hacken","pilot"],["bogen","Ork-Bogen","orcborg"]];
 VIEWS.start = function(){
  return '<div class="o-hero"><div class="bg" style="background-image:url(' + IMG("orks") + ')"></div><div class="st"><span class="s1">Du bist ein ORK.</span><span class="s2">Wir sehen uns im HIMMEL.</span></div></div>' +
   '<div class="o-kach">' + KACH.map(function(k, i){
    return '<a class="k c' + i + '" onclick="go(\'' + k[0] + '\')"><span class="im" style="background-image:url(' + IMG(k[2]) + ')"></span><h3>' + esc(k[1]) + '</h3></a>'; }).join("") + '</div>';
 };

 /* ---------- Das Wrack ---------- */
 VIEWS.wrack = function(a){
  var it = navItems("wrack"), id = sec(a[0], it), b = "";
  if(id === "wrack"){
   var W = OR.wrack, E = OR.einstieg;
   b = '<div class="zwei"><div>' + h1(W.t, W.p) + '<p class="lead">Das Wrack ' + esc(W.text[0]) + '</p><p class="lead du">' + esc(W.du) + '</p></div><img class="bi" src="' + IMG("titel") + '" alt="" onclick="zoom(this.src)"></div>' +
    h2(W.schiffe.t) + '<div class="sg">' + W.schiffe.liste.map(function(s, i){ return '<div class="sc' + (s[2] ? " gross" : "") + '"><h3>' + esc(s[0]) + '</h3><p>' + esc(s[1]) + '</p></div>'; }).join("") + '</div>';
  }else if(id === "untergang"){
   var U = OR.untergang;
   b = '<div class="zwei rev"><img class="bi" src="' + IMG("doom") + '" alt="" onclick="zoom(this.src)"><div>' + h1(U.t, U.p) + '<p class="lead">' + esc(U.licht) + '</p><p>' + esc(U.wuerfel) + '</p>' +
    '<div class="kette">' + U.stufen.map(function(s){ return '<div><b>' + esc(s[0]) + '</b><span>' + esc(s[1]) + '</span></div>'; }).join("") + '</div><p class="kl">' + esc(U.regel) + '</p></div></div>';
  }else{
   var U2 = OR.untergang;
   b = h1(U2.titel, 6) + '<p class="von">' + esc(U2.von) + '</p><div class="pg6">' + U2.tab.map(function(r){ return '<div class="pr"><b>' + esc(r[0]) + '</b><span>' + esc(r[1]) + '</span></div>'; }).join("") + '</div>' +
    '<div class="pr ende"><b>' + esc(U2.ende[0]) + '</b><span>' + esc(U2.ende[1]) + '</span></div>';
  }
  return lay(sideHtml("wrack", id), b);
 };

 /* ---------- Erschaffung ---------- */
 VIEWS.erschaffung = function(a){
  var it = navItems("erschaffung"), id = sec(a[0], it), b = "", F = OR.fae;
  if(id === "werte"){
   b = '<div class="zwei"><div>' + h1(F.t, F.p) + '<div class="txt">' + P(F.text) + '</div><div class="fk">' + F.faehig.map(function(f){ return '<div><h3>' + esc(f[0]) + '</h3><p>' + esc(f[1]) + '</p></div>'; }).join("") + '</div></div>' +
    '<div>' + h2("Modifikator") + tab2(F.werte, "kurz") + '<p class="kl">' + esc(F.tp) + '</p></div></div>' +
    '<p class="kl">' + esc(F.dann) + '</p>' + h2(F.proben.t) + '<div class="zwei"><div class="txt">' + P(F.proben.text) + '</div>' + tab2(F.proben.sg, "kurz") + '</div>';
  }else if(id === "herkunft"){
   var H = OR.herkunft, M = OR.merkmale;
   b = h1(H.t, H.p) + '<p class="kl">' + esc(H.vor) + '</p><div class="zwei"><div>' + h2(H.t, H.w) + nl(H.liste) + '</div><div>' + h2(M.t, M.w) + nl(M.liste) + '</div></div>';
  }else if(id === "zeug"){
   var Z = OR.zeug, S = OR.musik;
   b = h1(Z.t, Z.p) + '<div class="zwei"><div>' + h2(Z.t, Z.w) + nl(Z.liste) + '</div><div>' + h2(S.t, S.w) + '<p class="kl">' + esc(S.vor) + '</p>' + '<div class="nl">' + S.liste.map(function(s, i){ return '<div class="r"><b>' + (i + 1) + '</b><span><em>' + esc(s[0]) + '</em> · ' + esc(s[1]) + '</span></div>'; }).join("") + '</div>' + h2(S.gen.t, S.gen.w) + nl(S.gen.liste) + '</div></div>';
  }else if(id === "ausruestung"){
   var R = OR.ruest, Wf = OR.waffen;
   b = h1(R.t, R.p) + '<p class="kl">' + esc(R.w) + '</p><div class="ruest">' + R.liste.map(function(r, i){ return '<div><b>' + (i + 1) + '</b><h3>' + esc(r[0]) + '</h3><p>' + esc(r[1]) + '</p></div>'; }).join("") + '</div>' +
    h2(Wf.t, Wf.w.replace("W12, aber W6, wenn du mit einer Kraft (einem orkischen Gebet oder einer Technozauberei-Rune) startest", "W12; W6 mit Kraft")) + '<p class="kl">' + esc(Wf.vor) + '</p><div class="waf">' + Wf.liste.map(function(w, i){ return '<div><b>' + (i + 1) + '</b><h3>' + esc(w[0]) + '</h3><span class="sw">' + esc(w[1]) + '</span>' + (w[2] ? '<p>' + esc(w[2]) + '</p>' : "") + '</div>'; }).join("") + '</div>';
  }else if(id === "wunder"){
   var Wu = OR.wunder, Au = OR.aufstieg;
   b = '<div class="zwei"><div>' + h1(Wu.t, Wu.p) + '<div class="txt">' + P(Wu.text) + '</div><h2 class="o-h2">' + esc(Wu.wahl) + '</h2>' + nl(Wu.liste, "kurz") + '</div><div>' + h1(Au.t) + '<p class="kl">' + esc(Au.text) + '</p><ul class="pk">' + Au.liste.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join("") + '</ul>' + tab2(Au.tab, "kurz") + '</div></div>';
  }else{
   var O = OR.orcborg;
   b = '<div class="zwei rev"><img class="bi" src="' + IMG("orcborg") + '" alt="" onclick="zoom(this.src)"><div>' + h1(O.t, O.p) + '<p class="kl">' + esc(O.vor) + '</p><p class="lead">' + esc(O.text) + '</p><ul class="pk">' + O.start.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join("") + '</ul></div></div>' +
    h2(O.auch) + '<div class="vz">' + O.vorzug.map(function(v){ return '<div><b>' + v[0] + '</b><h3>' + esc(v[1]) + '</h3><p>' + esc(v[2]) + '</p></div>'; }).join("") + '</div>' + h2(O.herkunft.t, O.herkunft.w) + nl(O.herkunft.liste);
  }
  return lay(sideHtml("erschaffung", id), b);
 };

 /* ---------- Kräfte ---------- */
 function kk(L){ return '<div class="kg">' + L.map(function(r, i){ return '<div class="kc c' + (i % 2) + '"><b>' + (i + 1) + '</b><div><h3>' + esc(r[0]) + '</h3><p>' + esc(r[1]) + '</p></div></div>'; }).join("") + '</div>'; }
 VIEWS.kraefte = function(a){
  var it = navItems("kraefte"), id = sec(a[0], it), K = OR.kraefte, b = "";
  if(id === "kraefte") b = h1(K.t, K.p) + '<div class="txt lead2">' + P(K.text) + '</div>';
  else if(id === "runen") b = h1(K.runen.t, K.runen.p) + '<p class="kl">' + esc(K.runen.vor) + '</p>' + kk(K.runen.liste);
  else if(id === "gebete") b = h1(K.gebete.t, K.gebete.p) + '<p class="kl">' + esc(K.gebete.vor) + '</p>' + kk(K.gebete.liste);
  else b = h1(K.goetter.t, K.goetter.p) + '<div class="gott">' + K.goetter.liste.map(function(g, i){ return '<div class="gc"><img src="' + IMG("gott" + (i + 1)) + '" alt=""><div><h3>' + esc(g[0]) + '</h3><p>' + esc(g[1]) + '</p></div></div>'; }).join("") + '</div>';
  return lay(sideHtml("kraefte", id), b);
 };

 /* ---------- Kloppen ---------- */
 VIEWS.kloppen = function(a){
  var it = navItems("kloppen"), id = sec(a[0], it), K = OR.kloppen, b = "";
  function box(t){ return '<div class="bx"><h3>' + esc(t.t) + '</h3><p>' + esc(t.text) + '</p></div>'; }
  if(id === "kampf"){
   b = h1(K.t, K.p) + '<div class="ab3">' + K.aktionen.map(box).join("") + '</div><div class="ab2"><div class="bx k"><h4>Angriff</h4>' + box(K.kritA) + box(K.patzA) + '</div><div class="bx k"><h4>Verteidigung</h4>' + box(K.kritV) + box(K.patzV) + '</div></div><p class="kl">' + esc(K.treffer) + '</p>' +
    '<div class="zwei"><div>' + box(K.ini) + box(K.runde) + '</div><div>' + h2(K.reaktion.t) + '<p class="kl">' + esc(K.reaktion.text) + '</p>' + tab2(K.reaktion.liste, "kurz") + '</div></div>';
  }else if(id === "moral"){
   b = h1(K.moral.t, 17) + '<div class="txt">' + P(K.moral.text) + '</div><ul class="pk">' + K.moral.wenn.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join("") + '</ul><div class="txt">' + P(K.moral.ergebnis) + '</div>' +
    h2(K.tp.t) + '<div class="txt">' + P(K.tp.text) + '</div>' + box(K.heilen);
  }else{
   b = '<div class="zwei"><div>' + h1(K.verst.t, 18) + '<p class="wdz">' + esc(K.verst.w) + '</p>' + nl(K.verst.liste) + '</div><div>' + h1(K.macken.t) + '<p class="wdz">' + esc(K.macken.w) + '</p>' + nl(K.macken.liste) + '</div></div>';
  }
  return lay(sideHtml("kloppen", id), b);
 };

 /* ---------- Gegner ---------- */
 function mon(m){ return '<div class="mo"><h3>' + esc(m.n) + '</h3>' + chips(m.w) + (m.x ? '<p>' + esc(m.x) + '</p>' : "") + (m.s ? '<p class="spz"><b>Besonderes:</b> ' + esc(m.s) + '</p>' : "") + '</div>'; }
 VIEWS.gegner = function(a){
  var it = navItems("gegner"), id = sec(a[0], it), k = OR.gegner.filter(function(x){ return x.id === id; })[0], b;
  b = '<div class="gd" style="--fk:' + k.farbe + '"><div class="gb"><img src="' + IMG(k.bild) + '" alt="" onclick="zoom(this.src)"></div><div class="gi">' + h1(k.n, k.p) + '<p class="lead">' + esc(k.x) + '</p></div></div>';
  if(k.regeln) b += '<div class="rg">' + k.regeln.map(function(r){ return '<p>' + esc(r[0]) + '</p>'; }).join("") + '</div>';
  b += '<div class="mg">' + k.liste.map(mon).join("") + '</div>';
  if(k.krit) b += h2(k.krit.t, k.krit.w) + nl(k.krit.liste);
  return lay(sideHtml("gegner", id), b);
 };

 /* ---------- Karten hacken ---------- */
 VIEWS.karten = function(a){
  var it = navItems("karten"), id = sec(a[0], it), K = OR.karten, b = "";
  if(id === "hacken"){
   b = h1(K.t, K.p) + '<p class="lead">' + esc(K.text) + '</p><p class="kl">' + esc(K.zusatz) + '</p><div class="ka">' + K.art.map(function(x){
     return '<div class="kt"><h3>' + esc(x.t) + '</h3>' + (x.x ? '<p>' + esc(x.x) + '</p>' : "") + (x.stufen ? x.stufen.map(function(s){ return '<h4>' + esc(s[0]) + '</h4><p>' + esc(s[1]) + '</p>'; }).join("") : "") + '</div>'; }).join("") + '</div>' +
    '<div class="zwei"><div>' + h2(K.eingang.t, "W6") + '<p class="kl">' + esc(K.eingang.vor) + '</p>' + nl(K.eingang.liste) + '</div><div>' + h2(K.nach.t, K.nach.w) + nl(K.nach.liste) + '</div></div>';
  }else{
   var A = K.auftrag;
   b = h1(A.t, A.p) + '<div class="txt">' + P(A.text) + '</div>' + h2("Aufträge", A.w) + nl(A.liste);
  }
  return lay(sideHtml("karten", id), b);
 };
})();
