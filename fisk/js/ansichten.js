/* FISK BORG – Ansichten */
"use strict";
(function(){
 var UM = FK.orte.umg;
 function sec(id, items){ var f = items.filter(function(x){ return x[0] === id; })[0]; return f ? id : items[0][0]; }
 function h1(t, p){ return '<h1 class="f-h1"><span class="t">' + esc(t) + '</span>' + (p ? pgl(p) : "") + '</h1>'; }
 function h2(t, w){ return '<h2 class="f-h2">' + esc(t) + (w ? '<span class="wd">' + esc(w) + '</span>' : "") + '</h2>'; }
 function P(L, kl){ return (Array.isArray(L) ? L : [L]).map(function(x){ return '<p class="' + (kl || "") + '">' + esc(x) + '</p>'; }).join(""); }
 function img(n, kl){ return '<img class="bi ' + (kl || "") + '" src="' + IMG(n) + '" alt="" onclick="zoom(this.src)">'; }
 function nl(L){ return '<div class="nl">' + L.map(function(t, i){ return '<div class="r"><b>' + (i + 1) + '</b><span>' + esc(t) + '</span></div>'; }).join("") + '</div>'; }
 function wuerfel(w){ return w ? '<span class="wd">' + esc(w) + '</span>' : ""; }

 /* ---------- Start ---------- */
 var KACH = [["angeln","Angeln","hero2"],["ausruestung","Ruten & Köder","ruten1"],["faenge","Fänge","koeder"],["klasse","Klasse","angler"],["abenteuer","Abenteuer","larry"]];
 VIEWS.start = function(){
  return '<div class="f-hero"><div class="tx"><img class="lg" src="' + IMG("logo-dunkel") + '" alt="Fisk Borg"><p>Brutales Angeln<br>in einer verfluchten Welt</p></div><div class="cv"><img src="' + IMG("hero") + '" alt=""></div></div>' +
   '<div class="f-kach">' + KACH.map(function(k, i){
    return '<a class="k c' + i + '" onclick="go(\'' + k[0] + '\')"><span class="im" style="background-image:url(' + IMG(k[2]) + ')"></span><h3>' + esc(k[1]) + '</h3></a>'; }).join("") + '</div>';
 };

 /* ---------- Angeln ---------- */
 VIEWS.angeln = function(a){
  var it = navItems("angeln"), id = sec(a[0], it), b = "";
  if(id === "einstieg"){
   var E = FK.einstieg;
   b = '<div class="zwei"><div>' + h1("Einstieg", E.p) + '<div class="szene">' + E.szene.map(function(x){ return '<p>' + esc(x) + '</p>'; }).join("") + '</div></div>' +
    '<div>' + img("fisch", "fisch") + '</div></div>' +
    '<div class="zwei"><div class="bx"><h3>' + esc(E.alles.t) + '</h3>' + P(E.alles.text) + '</div><div class="bx r"><h3>' + esc(E.warum.t) + '</h3><p class="fr">' + esc(E.warum.frage) + '</p><p><i>' + esc(E.warum.antwort) + '</i></p><ul>' + E.warum.liste.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join("") + '</ul></div></div>';
  }else if(id === "anfang"){
   var A = FK.anfang;
   b = h1("Verbindung", A.p) + '<p class="lead">' + esc(A.vor) + '</p><div class="schritte">' + A.schritte.map(function(s, i){ return '<div class="st"><b>' + (i + 1) + '</b><h3>' + esc(s[0]) + '</h3><p>' + esc(s[1]) + '</p></div>'; }).join("") + '</div><p class="lead nach">' + esc(A.nach) + '</p>';
  }else if(id === "kampf"){
   var K = FK.kampf;
   b = h1("Fisk-Kampf", K.p) + '<div class="zwei"><div class="txt">' + P(K.absaetze.slice(0, 5)) + '</div><div class="txt">' + P(K.absaetze.slice(5)) + '<p class="hw">' + esc(K.hinweis) + '</p></div></div>';
  }else if(id === "praktiken"){
   var R = FK.praktiken;
   b = h1("Praktiken", R.p) + '<p class="lead">' + esc(R.vor) + '</p><div class="prak">' + R.liste.map(function(x, i){ return '<div class="bx ' + (i % 2 ? "r" : "") + '"><h3>' + esc(x[0]) + '</h3><p>' + esc(x[1]) + '</p></div>'; }).join("") + '</div>';
  }else if(id === "orte"){
   var O = FK.orte;
   b = h1("Angelplätze", O.p) + '<div class="zwei"><div class="txt">' + P(O.vor) + '<div class="stufen">' + O.stufen.map(function(s){ return '<div><span class="wd">' + esc(s[1]) + '</span><b>' + esc(s[0]) + '</b><span>' + esc(s[2]) + '</span></div>'; }).join("") + '</div>' + P(O.nach) + '</div>' +
    '<div class="orte">' + O.liste.map(function(x, i){ return '<div class="ot h' + x[2] + '"><b>' + (i + 1) + '</b><h3>' + esc(x[0]) + '</h3><small>' + esc(x[1]) + ' · ' + esc(UM[x[2]]) + '</small></div>'; }).join("") + '</div></div>';
  }else{
   var L = FK.alt, F = L.fisk;
   b = h1("Alternativregeln", L.p) + '<p class="lead">' + esc(L.vor) + '</p><div class="zwei alt"><div><div class="kt fisk"><h3>' + esc(F.n) + '</h3><div class="sv"><span><i>TP</i>' + F.tp + '</span><span><i>Moral</i>' + F.moral + '</span><span class="br"><i>Rüstung</i>' + esc(F.ruestung) + '</span></div><p class="an">' + esc(F.angriff) + '</p><p class="bs">' + esc(F.text) + '</p><div class="bl"><b>Besonderes</b><p>' + esc(F.bes) + '</p></div></div></div>' + img("larry", "hoch") + '</div>';
  }
  return lay(sideHtml("angeln", id), b);
 };

 /* ---------- Ausrüstung ---------- */
 VIEWS.ausruestung = function(a){
  var it = navItems("ausruestung"), id = sec(a[0], it), b = "";
  if(id === "ruten"){
   var R = FK.ruten;
   b = h1("Ruten", R.p) + '<div class="zwei rt"><div class="txt">' + P(R.vor) + '<div class="rb">' + img("ruten1", "rb1") + img("ruten2", "rb1") + img("ruten3", "rb1") + '</div></div><div></div></div>' +
    '<div class="rg">' + R.liste.map(function(x, i){ return '<div class="rk"><b>' + (i + 1) + '</b><h3>' + esc(x[0]) + '</h3><span class="pr">' + esc(x[1]) + '</span><p>' + esc(x[2]) + '</p></div>'; }).join("") + '</div>';
  }else{
   var Q = FK.koeder;
   b = '<div class="zwei kz"><div>' + h1("Köder", Q.p) + P(Q.vor, "lead") + '<div class="kg">' + Q.liste.map(function(x, i){ return '<div class="kd k' + i + '"><h3>' + esc(x[0]) + '</h3><span class="pr">' + esc(x[1]) + '</span><p>' + esc(x[2]) + '</p></div>'; }).join("") + '</div></div>' + img("koeder", "hoch") + '</div>';
  }
  return lay(sideHtml("ausruestung", id), b);
 };

 /* ---------- Fänge ---------- */
 var FB = {w66:{"12":"krake","36":"hirnlaeufer","63":"malk"}, w20:{"1":"gavial","4":"schildkroete","5":"taucher","6":"gegenselbst","7":"wels","10":"aale","11":"baelziege","13":"hai","16":"laterne","18":"bandwurm","19":"stiefel","20":"spinne"}, w12:{"1":"aal","7":"wal"}};
 var FW = {w66:["Wertlose Exemplare","W66",14], w20:["Elende Wichte","W20",28], w12:["Verdammte Leviathane","W12",37]};
 window.fkToggle = function(el){ el.classList.toggle("open"); };
 window.fkFilter = function(u){ var g = document.querySelector(".fg"); if(!g) return; g.dataset.f = u;
  document.querySelectorAll(".flt a").forEach(function(a){ a.classList.toggle("on", a.dataset.u === u); });
  g.querySelectorAll(".fc").forEach(function(c){ c.style.display = (u === "A" || c.dataset.u === u || c.dataset.u === "B") ? "" : "none"; }); };
 function fang(tab, e){
  var bild = FB[tab][e[0]], u = e[2];
  var blk = function(t, x){ return x && x !== "–" ? '<div class="bl"><b>' + t + '</b><p>' + esc(x) + '</p></div>' : ""; };
  return '<div class="fc h' + u + '" data-u="' + u + '" onclick="fkToggle(this)"><div class="kp"><b class="nr">' + esc(e[0]) + '</b><h3>' + esc(e[1]) + '</h3><span class="um">' + esc(UM[u]) + '</span></div>' +
   '<div class="sv"><span><i>TP</i>' + esc(e[3]) + '</span><span><i>SG</i>' + esc(e[4]) + ' <em>' + esc(e[5]) + '</em></span><span><i>Zeit</i>' + esc(e[6]) + '</span></div>' +
   '<div class="dt">' + (bild ? '<img class="fi" src="' + IMG("f-" + bild) + '" alt="">' : "") + '<p class="bs">' + esc(e[7]) + '</p>' + blk("Besonderes", e[8]) + blk("Folge", e[9]) + blk("Belohnung", e[10]) + '</div></div>';
 }
 VIEWS.faenge = function(a){
  var it = navItems("faenge"), id = sec(a[0], it), b = "";
  if(id === "w10"){
   var S = FK.rollen;
   b = h1("Salzverkrustete Schriftrollen", S.p) + '<p class="lead">' + esc(S.hinweis) + '</p><div class="rg sr">' + S.liste.map(function(x, i){ return '<div class="rk"><b>' + (i + 1) + '</b><h3>' + esc(x[0]) + '</h3><p>' + esc(x[1]) + '</p></div>'; }).join("") + '</div>';
  }else{
   var W = FW[id];
   b = h1(W[0], W[2]) + '<div class="flt"><a class="on" data-u="A" onclick="fkFilter(\'A\')">Alle</a><a data-u="W" onclick="fkFilter(\'W\')">Wässrig</a><a data-u="H" onclick="fkFilter(\'H\')">Halde</a><a data-u="O" onclick="fkFilter(\'O\')">Organisch</a></div>' +
    '<div class="fg" data-f="A">' + FK[id].map(function(e){ return fang(id, e); }).join("") + '</div>';
  }
  return lay(sideHtml("faenge", id), b);
 };

 /* ---------- Klasse ---------- */
 VIEWS.klasse = function(a){
  var it = navItems("klasse"), id = sec(a[0], it), b = "";
  if(id === "angler"){
   var K = FK.klasse;
   b = '<div class="kh"><div class="bb">' + img("angler", "kl") + '</div><div class="kx"><h1 class="f-h1">' + esc(K.name) + pgl(K.p) + '</h1><p class="lead">' + esc(K.text) + '</p>' +
    '<h3 class="f-h3">Du beginnst mit</h3><ul class="start">' + K.start.map(function(s){ return '<li>' + esc(s) + '</li>'; }).join("") + '</ul><div class="bx r"><b>' + esc(K.sondern) + '</b></div></div></div>' +
    '<div class="zwei"><div>' + h2("Frühere Laufbahnen", "W6") + nl(K.karrieren) + '</div><div>' + h2("Fähigkeiten") + '<div class="fkl">' + K.faehigkeiten.map(function(f){ return '<div class="bx"><h3>' + esc(f[0]) + '</h3><p>' + esc(f[1]) + '</p></div>'; }).join("") + '</div></div></div>' +
    h2(K.beginn.vor.replace(/:$/, ""), "W6") + '<div class="rg sr">' + K.beginn.liste.map(function(x, i){ return '<div class="rk"><b>' + (i + 1) + '</b><h3>' + esc(x[0]) + '</h3><p>' + esc(x[1]) + '</p></div>'; }).join("") + '</div>';
  }else{
   var M = FK.mannschaft;
   b = h1("Ertrunkene Mannschaft", M.p) + '<div class="txt">' + P(M.vor) + '</div><div class="rg mn">' + M.liste.map(function(x, i){ return '<div class="rk"><b>' + (i + 1) + '</b><h3>' + esc(x[0]) + '</h3><p>' + esc(x[1]) + '</p></div>'; }).join("") + '</div>';
  }
  return lay(sideHtml("klasse", id), b);
 };

 /* ---------- Abenteuer ---------- */
 function tabelle(T){ return h2(T.t, T.w) + nl(T.liste); }
 function ortKarte(o){
  var pk = o.punkte.map(function(x){ return '<div class="pu"><b>' + esc(x[0]) + '</b><p>' + esc(x[1]) + '</p></div>'; }).join("");
  var su = o.suche ? '<div class="su"><h4>' + esc(o.suche.t) + wuerfel(o.suche.w) + '</h4>' + nl(o.suche.liste) + '</div>' : "";
  var ex = o.extra ? '<div class="bx r"><h3>' + esc(o.extra.t) + '</h3><p>' + esc(o.extra.text) + '</p></div>' : "";
  return '<section class="ort"><div class="oh"><b>' + o.nr + '</b><div><h2>' + esc(o.n) + '</h2><p>' + esc(o.kurz || "") + '</p></div></div><div class="ob"><div class="pk">' + pk + '</div>' + (su || ex ? '<div class="sx">' + su + ex + '</div>' : "") + '</div></section>';
 }
 VIEWS.abenteuer = function(a){
  var it = navItems("abenteuer"), id = sec(a[0], it), A = FK.abenteuer, b = "";
  if(id === "ziel"){
   b = '<div class="zwei"><div>' + h1(A.name, A.p) + '<div class="szene">' + A.ziel.map(function(x){ return '<p>' + esc(x) + '</p>'; }).join("") + '</div></div><div>' + img("grendel2", "hoch gr") + '</div></div>' +
    h2("Was hier geschah") + '<div class="txt cols">' + A.geschehen.map(function(x){ return '<p>' + esc(x) + '</p>'; }).join("") + '</div>' + tabelle(A.begegnung);
  }else if(id === "trellestad"){
   b = h2(A.rasten.t) + '<div class="txt">' + P(A.rasten.text) + '</div><div class="zwei"><div class="zf">' + h2(A.zufall.t, A.zufall.w) + '<div class="rg zr">' + A.zufall.liste.map(function(x, i){ return '<div class="rk"><b>' + (i + 1) + '</b><h3>' + esc(x[0]) + '</h3><p>' + esc(x[1]) + '</p></div>'; }).join("") + '</div></div><div>' + h2(A.ersatz.t, A.ersatz.w) + '<div class="txt">' + P(A.ersatz.text) + '</div>' + nl(A.ersatz.liste) + '</div></div>';
  }else if(id === "plaetze"){
   b = '<div class="kt-map"><img class="bi karte" src="' + IMG("karte") + '" alt="" onclick="zoom(this.src)"><ol>' + A.karte.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join("") + '</ol></div>' + A.orte.map(ortKarte).join("");
  }else{
   b = '<div class="zwei"><div>' + h1(A.grendel.t) + '<div class="txt">' + P(A.grendel.text) + '</div></div><div>' + h2(A.gegenueber.t) + '<div class="txt">' + P(A.gegenueber.text) + '</div></div></div>' +
    '<div class="bx r yl"><h3>' + esc(A.yllwraeth.t) + '</h3>' + P(A.yllwraeth.text) + '</div>' + img("grendel", "hoch gr");
  }
  return lay(sideHtml("abenteuer", id), b);
 };
})();
