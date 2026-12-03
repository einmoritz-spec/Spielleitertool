/* DUKK BÖRG – Ansichten */
"use strict";
(function(){
 function sec(id, items){ var f = items.filter(function(x){ return x[0] === id; })[0]; return f ? id : items[0][0]; }
 function kopf(t, p){ return '<h1 class="dk-h1">' + esc(t) + (p ? pgl(p) : "") + '</h1>'; }
 function h2(t, w, p){ return '<h2 class="dk-h2">' + esc(t) + (p ? pgl(p) : "") + (w ? '<span class="wd">' + esc(w) + '</span>' : "") + '</h2>'; }
 function paras(L){ return L.map(function(x){ return "<p>" + esc(x) + "</p>"; }).join(""); }
 function wtab(liste, kl){ return '<div class="wt ' + (kl || "") + '">' + liste.map(function(t, i){ return '<div class="r"><b>' + (i + 1) + '</b><span>' + esc(t) + '</span></div>'; }).join("") + '</div>'; }
 function chips(w){ return w && w.length ? '<div class="chips">' + w.map(function(x){ return '<span>' + esc(x) + '</span>'; }).join("") + '</div>' : ""; }
 function beute(b){ return b && b.length ? '<ul class="beute">' + b.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join("") + '</ul>' : ""; }

 /* ---------- Start ---------- */
 var KACH = [["erschaffung","Erschaffung","titan"],["klassen","Klassen","schatzjaeger"],["stadt","Die Stadt","burg"],["gegner","Widersacher","maschine"],["gefaehrten","Gefährten","ranger"],["schaetze","Schätze","s11"]];
 VIEWS.start = function(){
  return '<div class="dk-hero"><div class="bg" style="background-image:url(' + IMG("hero") + ')"></div><div class="st"><span class="s1">Das Leben ist wie ein Hurrikan! Hier in …</span><span class="s2">Deine eigenen Reisen erzählen eine andere Geschichte.</span></div></div>' +
   '<div class="dk-kach">' + KACH.map(function(k, i){
    return '<a class="k c' + i + '" onclick="go(\'' + k[0] + '\')"><span class="im" style="background-image:url(' + IMG(k[2]) + ')"></span><h3>' + esc(k[1]) + '</h3></a>';
   }).join("") + '</div>';
 };

 /* ---------- Erschaffung ---------- */
 VIEWS.erschaffung = function(a){
  var it = navItems("erschaffung"), id = sec(a[0], it), b = "";
  if(id === "einstieg"){
   var E = DK.einstieg;
   b = kopf(E.t, E.p) + '<div class="txt">' + paras(E.text) + '</div><div class="wege">' + E.wege.map(function(w, i){ return '<div class="we w' + i + '"><h3>' + esc(w[0]) + '</h3><p>' + esc(w[1]) + '</p></div>'; }).join("") + '</div>';
  }else if(id === "charakter"){
   var C = DK.charakter;
   b = kopf(C.t, C.p) + '<div class="zwei"><div class="txt"><p>' + esc(C.text) + '</p>' + h2(C.art.t, C.art.w) + '<div class="wt">' + C.art.liste.map(function(r){ return '<div class="r"><b>' + esc(r[0]) + '</b><span>' + esc(r[1]) + '</span></div>'; }).join("") + '</div>' +
    h2(C.titel.t, C.titel.w) + '<div class="wt">' + C.titel.liste.map(function(r){ return '<div class="r"><b>' + esc(r[0]) + '</b><span>' + esc(r[1]) + '</span></div>'; }).join("") + '</div></div><img class="skel" src="' + IMG("skelett") + '" alt=""></div>';
  }else{
   var K = DK.clan, N = K.name, F = K.farben, Wp = K.wappen, G = K.gesch;
   b = kopf(K.t, K.p) + '<div class="txt lead">' + paras(K.vor) + '</div>' +
    h2(N.t, N.w) + '<p class="vor">' + esc(N.text) + '</p><div class="nm"><div>' + N.a.map(function(x, i){ return '<span><b>' + (i + 1) + '</b>' + esc(x) + '</span>'; }).join("") + '</div><i>+</i><div>' + N.b.map(function(x, i){ return '<span><b>' + (i + 1) + '</b>' + esc(x) + '</span>'; }).join("") + '</div></div>' +
    h2(F.t, F.w, F.p) + '<p class="vor">' + esc(F.text) + '</p><div class="fg">' + F.liste.map(function(x, i){ return '<span><b>' + (i + 1) + '</b>' + esc(x) + '</span>'; }).join("") + '</div>' +
    h2(Wp.t, Wp.w) + '<p class="vor">' + esc(Wp.text) + '</p><div class="wp">' + [Wp.a, Wp.b, Wp.c].map(function(L){ return '<div>' + L.map(function(x, i){ return '<span><b>' + (i + 1) + '</b>' + esc(x) + '</span>'; }).join("") + '</div>'; }).join("") + '</div>' +
    h2(G.t, G.w, G.p) + '<p class="vor">' + esc(G.text) + '</p><div class="gs">' + G.liste.map(function(x, i){ return '<div class="g g' + (i % 2) + '"><b>' + (i + 1) + '</b><p>' + esc(x) + '</p></div>'; }).join("") + '</div>';
  }
  return lay(sideHtml("erschaffung", id), b);
 };

 /* ---------- Klassen ---------- */
 VIEWS.klassen = function(a){
  var it = navItems("klassen"), id = sec(a[0], it), k = DK.klassen.filter(function(x){ return x.id === id; })[0];
  var b = '<div class="kl" style="--fk:' + k.farbe + '"><div class="kb"><img src="' + IMG(k.bild) + '" alt="" onclick="zoom(this.src)"></div><div class="ki">' + '<h1 class="dk-h1">' + esc(k.n) + pgl(k.p) + '</h1><p class="lead2">' + esc(k.x) + '</p>' +
   '<div class="chips big">' + k.start.map(function(x){ return '<span>' + esc(x) + '</span>'; }).join("") + '</div>' +
   '<div class="faeh">' + k.faeh.map(function(f){ return '<div><h4>' + esc(f[0]) + '</h4><p>' + esc(f[1]) + '</p></div>'; }).join("") + '</div></div></div><div class="tabs">';
  k.tabs.forEach(function(t){ b += '<div class="tb' + (t.lang || k.tabs.length === 1 ? " lang" : "") + (k.tabs.length === 1 ? " two" : "") + '">' + h2(t.t, t.w) + wtab(t.l, t.lang ? "lang" : "") + '</div>'; });
  if(k.bau){
   var B = k.bau;
   b += '<div class="tb bau">' + h2(B.t, B.w) + '<div class="b3">' + B.sp.map(function(s){ return '<div><h4>' + esc(s[0]) + '</h4>' + wtab(s[1]) + '</div>'; }).join("") + '</div></div>';
  }
  b += '</div>';
  return lay(sideHtml("klassen", id), b);
 };

 /* ---------- Die Stadt ---------- */
 VIEWS.stadt = function(a){
  var it = navItems("stadt"), id = sec(a[0], it), b = "";
  if(id === "einfuehrung"){
   var I = DK.intro;
   b = '<div class="zett" style="background-image:url(' + IMG(I.bild) + ')"><div class="bl l"><p class="fr">' + esc(I.links[0]) + '</p><h2 class="tt">' + esc(I.links[1]) + '</h2><p class="fr">' + esc(I.links[2]) + '</p><p>' + esc(I.links[3]) + '</p><p class="sp">' + esc(I.spruch) + '</p></div>' +
    '<div class="bl r">' + I.rechts.map(function(x){ return '<p>' + esc(x) + '</p>'; }).join("") + '<h2 class="tt gro">' + esc(I.schluss) + '</h2></div></div>' + '<span class="pgz">' + pgl(I.p) + '</span>';
  }else if(id === "schicksal"){
   var P = DK.psalmen;
   b = '<div class="psh"><img src="' + IMG(P.bild) + '" alt=""><div>' + kopf(P.t, P.p) + '</div></div><div class="ps">' + P.liste.map(function(p){ return '<div class="pk"><h3>' + esc(p[0]) + '</h3><ol>' + p[1].map(function(v, i){ return '<li><b>' + (i + 1) + '</b>' + esc(v) + '</li>'; }).join("") + '</ol></div>'; }).join("") + '</div><div class="pk p7"><h3>' + esc(P.psalm7[0]) + '</h3><p>' + esc(P.psalm7[1]) + '</p></div>';
  }else{
   b = '<img class="karte" src="' + IMG("karte") + '" alt="" onclick="zoom(this.src)">' + '<div class="og">' + DK.orte.map(function(o, i){
    return '<div class="ok o' + (i % 2) + '"><img src="' + IMG(o.bild) + '" alt="" onclick="zoom(this.src)"><div><h3>' + esc(o.n) + pgl(o.p) + '</h3><p>' + esc(o.x) + '</p></div></div>'; }).join("") + '</div>';
  }
  return lay(sideHtml("stadt", id), b);
 };

 /* ---------- Widersacher ---------- */
 function sub(s){
  return '<div class="sk"><h3>' + esc(s.n) + '</h3>' + chips(s.w) + '<p>' + esc(s.x) + '</p>' + (s.sp ? '<p class="spz"><b>Besonderes:</b> ' + esc(s.sp) + '</p>' : "") + (s.geld ? '<h4>' + esc(s.geld.t) + ' <span class="wd">' + s.geld.w + '</span></h4>' + wtab(s.geld.l) : "") + beute(s.beute) + '</div>';
 }
 VIEWS.gegner = function(a){
  var it = navItems("gegner"), id = sec(a[0], it), k = DK.gegner.filter(function(x){ return x.id === id; })[0];
  var b = '<div class="gd" style="--fk:' + k.farbe + '"><div class="gb"><img src="' + IMG(k.bild) + '" alt="" onclick="zoom(this.src)"></div><div class="gi"><h1 class="dk-h1">' + esc(k.n) + pgl(k.p) + '</h1>' + chips(k.w) + '<p class="lead2">' + esc(k.x) + '</p>' +
   (k.sp ? '<p class="spz"><b>Besonderes:</b> ' + esc(k.sp) + '</p>' : "") + beute(k.beute) + '</div></div>';
  if(k.unter) b += '<div class="subs">' + k.unter.map(sub).join("") + '</div>';
  return lay(sideHtml("gegner", id), b);
 };

 /* ---------- Gefährten ---------- */
 function dt(t, w, L){ return '<div class="dt"><h4>' + esc(t) + ' <span class="wd">' + w + '</span></h4>' + L.map(function(x, i){ return '<div><b>' + (i + 1) + '</b>' + esc(x) + '</div>'; }).join("") + '</div>'; }
 VIEWS.gefaehrten = function(){
  var G = DK.gefaehrten;
  return lay(null, kopf(G.t, G.p) + '<div class="gg">' + G.liste.map(function(g, i){
   return '<div class="gc c' + (i % 3) + '"><div class="gh"><img src="' + IMG(g.bild) + '" alt="" onclick="zoom(this.src)"><div><h3>' + esc(g.n) + pgl(g.p) + '</h3>' + chips(g.w) + '</div></div><p>' + esc(g.x) + '</p><div class="d3">' + dt("Eigenschaft", "W4", g.z) + dt("Spezialität", "W4", g.s) + dt("Schätzt", "W6", g.v) + '</div></div>'; }).join("") + '</div>');
 };

 /* ---------- Schätze ---------- */
 VIEWS.schaetze = function(){
  var S = DK.schaetze;
  return lay(null, kopf(S.t, S.p) + '<div class="wd2">' + S.w + '</div><div class="sg">' + S.liste.map(function(s, i){
   var n = i + 1, pad = n < 10 ? "0" + n : n;
   return '<div class="sc"><span class="num">' + n + '</span><img src="' + IMG("s" + pad) + '" alt="" onclick="zoom(this.src)"><h3>' + esc(s.n) + '</h3><p>' + esc(s.x) + '</p><b class="pr">' + s.s + ' S</b></div>'; }).join("") + '</div>');
 };
})();
