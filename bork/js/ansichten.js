/* BORK BORG – Ansichten */
"use strict";
(function(){
 function sec(id, items){ var f = items.filter(function(x){ return x[0] === id; })[0]; return f ? id : items[0][0]; }
 function kopf(t, p, extra){ return '<h1 class="bk-h1">' + esc(t) + (p ? pgl(p) : "") + '</h1>' + (extra || ""); }
 function paras(L){ return L.map(function(x){ return "<p>" + esc(x) + "</p>"; }).join(""); }
 function bildz(n){ return '<img class="bk-im" src="' + IMG(n) + '" alt="" onclick="zoom(this.src)">'; }
 function wtab(w, liste){
  return '<div class="wt">' + (w ? '<span class="wd">' + esc(w) + '</span>' : '') + liste.map(function(t, i){ return '<div class="r"><b>' + (i + 1) + '</b><span>' + esc(t) + '</span></div>'; }).join("") + '</div>';
 }

 /* ---------- Startseite ---------- */
 var KACH = [
  ["hunde","Wolf wie ich","W12 Hunderassen","borzoi","sw"],["zeug","Hundezeug","Haken, Zähne, Rüstung","struppig","gr"],["klasse","Kynanthrop","Optionale Klasse","chow","sw"],
  ["spielen","Schimmernde Felder","Hunde spielen","samojede","gr"],["abenteuer","Zwinger von Galgenbeck","Abenteuer","karte","sw"]];
 VIEWS.start = function(){
  return '<div class="bk-hero"><div class="bg" style="background-image:url(' + IMG("titel") + ')"></div><div class="ht"><h1>Bork<br>Borg</h1><p>Die <mark>bravsten Jungs</mark> in den übelsten Zeiten</p></div></div>' +
   '<div class="bk-kach">' + KACH.map(function(k){
    return '<a class="k ' + k[4] + '" onclick="go(\'' + k[0] + '\')"><span class="im" style="background-image:url(' + IMG(k[3]) + ')"></span><h3>' + esc(k[1]) + '<i><mark>' + esc(k[2]) + '</mark></i></h3></a>';
   }).join("") + '</div>';
 };

 /* ---------- Hunde ---------- */
 function hundKarte(h){
  return '<div class="hk' + (h.bild ? " mit" : "") + '"><div class="kp"><b class="n">' + h.n + '</b><h3>' + esc(h.t) + pgl(h.p) + '</h3></div>' +
   (h.bild ? '<img class="hb" src="' + IMG(h.bild) + '" alt="" onclick="zoom(this.src)">' : '') +
   '<div class="wl"><span>TP ' + h.tp + '</span><span>Moral ' + h.mo + '</span><span>' + esc(h.w) + '</span></div>' +
   '<p class="fl">' + esc(h.x) + '</p>' + (h.sp.length ? '<ul>' + h.sp.map(function(s){ return '<li>' + esc(s) + '</li>'; }).join("") + '</ul>' : '') + '</div>';
 }
 VIEWS.hunde = function(a){
  var it = navItems("hunde"), id = sec(a[0], it), b;
  if(id === "mond"){
   b = '<div class="zwei-sp"><div>' + kopf(BK.ende.t, BK.ende.p) + '<div class="txt">' + paras(BK.ende.text) + '</div></div>' + bildz("chow") + '</div>' +
    kopf(BK.mond.t, BK.mond.p) + '<div class="txt">' + paras(BK.mond.text) + '</div>';
  }else{
   b = kopf(BK.wolf.t, BK.wolf.p, '<div class="wd2">' + esc(BK.wolf.wuerfel) + '</div>') + '<div class="txt wide">' + paras(BK.wolf.text) + '</div><div class="hg">' + BK.hunde.map(hundKarte).join("") + '</div>';
  }
  return lay(sideHtml("hunde", id), b);
 };

 /* ---------- Hundezeug ---------- */
 VIEWS.zeug = function(){
  var Z = BK.zeug;
  return lay(null, kopf(Z.t, Z.p, '<div class="wd2">' + esc(Z.wuerfel) + '</div>') + '<div class="txt wide"><p>' + esc(Z.text) + '</p></div><div class="zg">' + Z.liste.map(function(z, i){
   return '<div class="zk"><b class="n">' + (i + 1) + '</b><div><h3>' + esc(z[0]) + '</h3><span class="pr">' + z[1] + ' S</span><p>' + esc(z[2]) + '</p></div></div>'; }).join("") + '</div>');
 };

 /* ---------- Klasse ---------- */
 VIEWS.klasse = function(){
  var K = BK.klasse, H = K.herkunft, F = K.faehig;
  var b = '<div class="opt">' + esc(K.opt) + '</div>' + kopf(K.t, K.p) + '<div class="txt wide">' + paras(K.text) + '</div>' +
   '<div class="wl big"><span>' + esc(K.start) + '</span><span>TP: ' + esc(K.tp) + '</span></div>' +
   '<div class="zwei-sp ob"><div><h2 class="bk-h2">' + esc(H.t) + '<span class="wd">' + H.w + '</span></h2>' + wtab("", H.liste).replace('<div class="wt">', '<div class="wt lang">') + '</div>' +
   '<div><h2 class="bk-h2">' + esc(F.t) + pgl(F.p) + '</h2><div class="fz">' + F.fest.map(function(f){ return '<div class="fk"><h4>' + esc(f[0]) + '</h4><p>' + esc(f[1]) + '</p></div>'; }).join("") + '</div></div></div>' +
   '<h2 class="bk-h2">Fähigkeit<span class="wd">' + F.w + '</span></h2><div class="fg">' + F.liste.map(function(f, i){ return '<div class="fk n"><h4><b>' + (i + 1) + '</b>' + esc(f[0]) + '</h4><p>' + esc(f[1]) + '</p></div>'; }).join("") + '</div>';
  return lay(null, b);
 };

 /* ---------- Hunde spielen ---------- */
 VIEWS.spielen = function(){
  var S = BK.spielen, M = S.mini, A = S.art;
  var b = kopf(S.t, S.p) + '<p class="vor">' + esc(S.vor) + '</p><div class="rg">' + S.regeln.map(function(r, i){ return '<div class="rk"><b>' + (i + 1) + '</b><p>' + esc(r) + '</p></div>'; }).join("") + '</div>' +
   '<h2 class="bk-h2">Miniklassen' + pgl(M.p) + '<span class="wd">' + M.w + '</span></h2><p class="vor">' + esc(M.vor) + '</p><div class="fg">' + M.liste.map(function(f, i){ return '<div class="fk n"><h4><b>' + (i + 1) + '</b>' + esc(f[0]) + '</h4><p>' + esc(f[1]) + '</p></div>'; }).join("") + '</div>' +
   '<div class="zwei-sp ob"><div><h2 class="bk-h2">Art des Hundes<span class="wd">' + A.w + '</span></h2><p class="vor">' + esc(A.vor) + '</p>' + wtab("", A.liste) + '</div>' + bildz("scottie") + '</div>';
  return lay(null, b);
 };

 /* ---------- Abenteuer ---------- */
 function kasten(c, t, x){ return '<div class="kast ' + c + '"><h4>' + esc(t) + '</h4><p>' + esc(x) + '</p></div>'; }
 function raum(r, bild){
  var b = '<div class="rkopf"><b class="n">' + r.n + '</b><h1 class="bk-h1">' + esc(r.t) + pgl(r.p) + '</h1></div>' +
   '<p class="lesen">' + esc(r.lesen) + '</p><div class="rcols"><div>' +
   '<ul class="pk">' + r.punkte.map(function(p){ return '<li><b>' + esc(p[0]) + '.</b> ' + esc(p[1]) + '</li>'; }).join("") + '</ul>' +
   (r.fall || []).map(function(f){ return kasten("gelb", f[0], f[1]); }).join("") + '</div><div>' +
   r.gegner.map(function(g){ return '<div class="gk"><h3>' + esc(g[0]) + '</h3><p>' + esc(g[1]) + '</p><div class="wl st"><span>' + esc(g[2]) + '</span></div></div>'; }).join("") +
   (bild ? bildz(bild) : "") + '</div></div>';
  return b;
 }
 var RBILD = {zwinger:"collie", empfang:"setter"};
 VIEWS.abenteuer = function(a){
  var it = navItems("abenteuer"), id = sec(a[0], it), A = BK.abt, b;
  if(id === "einfuehrung"){
   b = kopf(A.t, A.p) + '<div class="zwei-sp"><div class="txt">' + paras(A.einl) + '</div><img class="bk-im karte" src="' + IMG(A.karte) + '" alt="" onclick="zoom(this.src)"></div>' +
    '<h2 class="bk-h2">' + esc(A.warum.t) + '<span class="wd">' + A.warum.w + '</span></h2>' + wtab("", A.warum.liste).replace('<div class="wt">', '<div class="wt lang">') +
    '<div class="zwei-sp ob"><div><h2 class="bk-h2">' + esc(A.los.t) + '</h2><div class="txt">' + paras(A.los.text) + '</div></div><div><h2 class="bk-h2">' + esc(A.hunde.t) + pgl(A.hunde.p) + '</h2><p class="vor">' + esc(A.hunde.text) + '</p><div class="wt lang">' + A.hunde.liste.map(function(l){ return '<div class="r"><b>' + l[0] + '</b><span>' + esc(l[1]) + '</span></div>'; }).join("") + '</div><p class="vor">' + esc(A.hunde.nach) + '</p></div></div>';
  }else if(id === "ende"){
   b = kopf(A.ende.t, A.ende.p) + '<div class="txt wide">' + paras(A.ende.text) + '</div>';
  }else{
   var r = A.raeume.filter(function(x){ return x.id === id; })[0] || A.raeume[0];
   b = raum(r, RBILD[r.id]);
  }
  return lay(sideHtml("abenteuer", id), b);
 };
})();
