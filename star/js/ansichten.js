/* STAR BORG – Ansichten */
"use strict";
(function(){
 var KA = {bot:"#ffe619", kopfgeld:"#62cde3", magi:"#d9ac3a", schmuggler:"#ffffff", techniker:"#ffffff", jungspund:"#f0b03a"};
 function sec(id, items){ var f = items.filter(function(x){ return x[0] === id; })[0]; return f ? id : items[0][0]; }
 function h1(t, p){ return '<h1 class="s-h1">' + esc(t) + (p ? pgl(p) : "") + '</h1>'; }
 function h2(t, w){ return '<h2 class="s-h2">' + esc(t) + (w ? '<span class="wd">' + esc(w) + '</span>' : "") + '</h2>'; }
 function P(L){ return (Array.isArray(L) ? L : [L]).map(function(x){ return "<p>" + esc(x) + "</p>"; }).join(""); }
 function nl(L, kl){ return '<div class="nl ' + (kl || "") + '">' + L.map(function(t, i){ return '<div class="r"><b>' + (i + 1) + '</b><span>' + esc(t) + '</span></div>'; }).join("") + '</div>'; }
 function kv(rows, kl){ return '<div class="nl ' + (kl || "") + '">' + rows.map(function(r){ return '<div class="r"><b>' + esc(r[0]) + '</b><span>' + esc(r[1]) + '</span></div>'; }).join("") + '</div>'; }
 function img(n, kl){ return '<img class="bi ' + (kl || "") + '" src="' + IMG(n) + '" alt="" onclick="zoom(this.src)">'; }
 function cards(L, kl){ return '<div class="cg ' + (kl || "") + '">' + L.map(function(x, i){ return '<div class="cd"><b>' + (i + 1) + '</b><h3>' + esc(x[0]) + '</h3>' + (x[1] ? '<p>' + esc(x[1]) + '</p>' : "") + '</div>'; }).join("") + '</div>'; }
 function wg(rows){ return '<div class="wp">' + rows.map(function(w){ return '<div class="wc">' + (w[0] ? '<b>' + esc(w[0]) + '</b>' : '<b class="x">–</b>') + '<h3>' + esc(w[1]) + '</h3>' + (w[2] ? '<small>' + esc(w[2]) + '</small>' : "") + '</div>'; }).join("") + '</div>'; }

 /* ---------- Start ---------- */
 var KACH = [["rebell","Rebell werden","holo"],["klassen","Klassen","titel"],["regeln","Regeln","planet"],["raumschiff","Raumschiff","schiff"],["ausruestung","Ausrüstung","bits"],["namen","Namen","spezies"]];
 VIEWS.start = function(){
  return '<div class="s-hero"><div class="tx"><img class="lg" src="' + IMG("logo") + '" alt="Star Borg"><p>Rette die Galaxis,<br>oder stirb beim Versuch …</p></div><div class="cv"><img src="' + IMG("titel") + '" alt=""></div></div>' +
   '<div class="s-kach">' + KACH.map(function(k, i){
    return '<a class="k c' + i + '" onclick="go(\'' + k[0] + '\')"><span class="im" style="background-image:url(' + IMG(k[2]) + ')"></span><h3>' + esc(k[1]) + '</h3></a>'; }).join("") + '</div>';
 };

 /* ---------- Rebell werden ---------- */
 VIEWS.rebell = function(a){
  var it = navItems("rebell"), id = sec(a[0], it), b = "";
  if(id === "lage"){
   var L = SB.lage;
   b = '<div class="crawl">' + L.absaetze.map(function(x){ return '<p>' + esc(x) + '</p>'; }).join("") + '<p class="end">' + esc(L.schluss) + '</p></div>';
  }else if(id === "erschaffen"){
   var E = SB.erschaffen, K = E.krempel;
   b = '<div class="zwei"><div>' + h1(E.t, E.p) + '<div class="flow">' + E.schritte.map(function(s, i){ return '<div class="fs' + (i === E.schritte.length - 1 ? " last" : "") + '">' + esc(s) + '</div>'; }).join("") + '</div></div>' + img("holo", "hoch") + '</div>' +
    '<div class="zwei rev">' + img("bits", "hoch") + '<div>' + h2(E.bits.t) + '<p class="kl">' + esc(E.bits.text) + '</p><p class="kl">' + esc(E.bits.regel) + '</p>' + kv(E.bits.liste, "kurz") + '</div></div>' +
    h2(K.t, K.w) + '<div class="drei">' + K.tabellen.map(function(t){ return '<div><h3 class="s-h3">' + esc(t.t) + '</h3>' + nl(t.liste) + '</div>'; }).join("") + '</div>' +
    '<div class="bx">' + '<h3>' + esc(E.schiff.t) + '</h3><p>' + esc(E.schiff.text) + '</p></div>';
  }else if(id === "werte"){
   var W = SB.werte;
   b = h1(W.t, W.p) + '<div class="fk">' + W.faehig.map(function(f){ return '<div><h3>' + esc(f[0]) + '</h3><p>' + esc(f[1]) + '</p></div>'; }).join("") + '</div>' +
    '<div class="zwei"><div class="txt">' + P(W.text) + '</div><div>' + h2("Summe → Wert") + '<div class="sw7">' + W.tab.map(function(r){ return '<div><span>' + esc(r[0]) + '</span><b>' + esc(r[1]) + '</b></div>'; }).join("") + '</div></div></div>' +
    '<div class="zwei"><div class="bx"><h3>' + esc(W.tp.t) + '</h3><p>' + esc(W.tp.text) + '</p></div><div class="bx"><h3>' + esc(W.trag.t) + '</h3>' + P(W.trag.text) + '</div></div>';
  }else if(id === "spezies"){
   var S = SB.spezies;
   b = '<div class="zwei sp">' + img("spezies", "weiss") + '<div>' + h1(S.t, S.p) + '<p class="wdz">' + esc(S.w) + '</p>' + nl(S.liste.map(function(x){ return x[0]; })) + '</div></div>';
  }else{
   var M = SB.motivation;
   b = h1(M.t, M.p) + '<p class="kl">' + esc(M.vor) + '</p>' + cards(M.liste.map(function(t){ return [t, ""]; }), "mot").replace(/<h3>/g, '<p class="mt">').replace(/<\/h3>/g, '</p>') + '<p class="ruf">' + esc(M.ruf) + '</p>';
  }
  return lay(sideHtml("rebell", id), b);
 };

 /* ---------- Klassen ---------- */
 function tabBlock(t, ka){
  return h2(t.t, "W" + t.l.length) + (t.vor ? '<p class="kl">' + esc(t.vor) + '</p>' : "") + '<div class="cg" style="--ka:' + ka + '">' + t.l.map(function(x, i){
   return '<div class="cd"><b>' + (i + 1) + '</b>' + (x[0] ? '<h3>' + esc(x[0]) + '</h3>' : "") + (x[1] ? '<p>' + esc(x[1]) + '</p>' : "") + '</div>'; }).join("") + '</div>';
 }
 VIEWS.klassen = function(a){
  var it = navItems("klassen"), id = sec(a[0], it), k = SB.klassen.filter(function(x){ return x.id === id; })[0], ka = KA[id];
  var wide = id === "jungspund";
  var bilder = img(k.bild, wide ? "breit" : "kl") + (k.bild2 ? img(k.bild2, "kl2") : "");
  var b = '<div class="kh' + (wide ? " wide" : "") + (id === "schmuggler" || id === "techniker" ? " dk" : "") + '" style="--fb:' + k.fb + ';--ft:' + k.ft + ';--fa:' + k.fa + '">' + (wide ? bilder : '<div class="bb">' + bilder + '</div>') +
   '<div class="kx"><h1 class="s-h1"><i>' + k.nr + '.</i> ' + esc(k.n) + pgl(k.p) + '</h1><p class="vor">' + esc(k.vor) + '</p>' +
   '<div class="eg">' + k.eig.map(function(e){ return '<div><h3>' + esc(e[0]) + '</h3><p>' + esc(e[1]) + '</p></div>'; }).join("") + '</div>' +
   (k.kunst ? '<div class="eg ku">' + k.kunst.map(function(e){ return '<div><h3>' + esc(e[0]) + '</h3><p>' + esc(e[1]) + '</p></div>'; }).join("") + '</div>' : "") + '</div></div>' +
   k.tab.map(function(t){ return tabBlock(t, ka); }).join("") +
   h2("Wenn du die Galaxis rettest") + '<p class="kl">Wähle eine Option:</p><div class="cg ret" style="--ka:' + ka + '">' + k.ret.map(function(r){ return '<div class="cd"><h3>' + esc(r[0]) + '</h3><p>' + esc(r[1]) + '</p></div>'; }).join("") + '</div>';
  return lay(sideHtml("klassen", id), b);
 };

 /* ---------- Regeln ---------- */
 VIEWS.regeln = function(a){
  var it = navItems("regeln"), id = sec(a[0], it), b = "";
  if(id === "proben"){
   var P1 = SB.proben;
   b = h1(P1.t, P1.p) + '<p class="lead">' + esc(P1.text) + '</p><div class="sg6">' + P1.sg.map(function(r){ return '<div><b>' + r[0] + '</b><span>' + esc(r[1]) + '</span></div>'; }).join("") + '</div>' +
    '<div class="zwei"><div class="bx"><h3>' + esc(P1.krit.t) + '</h3>' + P1.krit.liste.map(function(r){ return '<p><b>' + esc(r[0]) + ':</b> ' + esc(r[1]) + '</p>'; }).join("") + '</div><div class="bx"><h3>' + esc(P1.patzer.t) + '</h3><p>' + esc(P1.patzer.text) + '</p></div></div>' +
    '<div class="zwei"><div class="bx k"><h3>' + esc(P1.vor.t) + '</h3><p>' + esc(P1.vor.text) + '</p></div><div class="bx k"><h3>' + esc(P1.nach.t) + '</h3><p>' + esc(P1.nach.text) + '</p></div></div>';
  }else if(id === "schicksal"){
   var S = SB.schicksal;
   b = h1(S.t, S.p) + '<h2 class="s-h2 gross">' + esc(S.titel) + '</h2><div class="txt">' + P(S.text) + '</div>' + h2(S.ausgeben) + '<div class="cg k3">' + S.liste.map(function(x){ return '<div class="cd"><p class="mt">' + esc(x) + '</p></div>'; }).join("") + '</div>';
  }else if(id === "kampf"){
   var K = SB.kampf;
   b = h1(K.t, K.p) + '<div class="zwei"><div>' + h2(K.ini.t) + '<p class="kl">' + esc(K.ini.text) + '</p>' + kv(K.ini.liste, "kurz") + '</div><div class="bx"><h3>' + esc(K.runden.t) + '</h3><p>' + esc(K.runden.text) + '</p></div></div>' +
    h2(K.proben.t) + '<div class="txt">' + P(K.proben.text) + '</div><div class="cg k4">' + K.proben.liste.map(function(x){ return '<div class="cd"><h3>' + esc(x[0]) + '</h3><p>' + esc(x[1]) + '</p></div>'; }).join("") + '</div>' +
    '<div class="zwei"><div class="bx"><h3>' + esc(K.deckung.t) + '</h3>' + P(K.deckung.text) + '</div><div class="bx"><h3>' + esc(K.sperr.t) + '</h3><p>' + esc(K.sperr.text) + '</p></div></div>' +
    h2(K.ruest.t) + '<div class="cg k3">' + K.ruest.liste.map(function(x){ return '<div class="cd"><b class="st">' + esc(x[0]) + '</b><h3>' + esc(x[1]) + '</h3><p>' + esc(x[2]) + '</p></div>'; }).join("") + '</div><p class="kl">' + esc(K.ruest.text) + '</p>';
  }else if(id === "rast"){
   var R = SB.rast;
   b = h1(R.t, R.p) + h2(R.rast.t) + '<div class="cg k3">' + R.rast.liste.map(function(x){ return '<div class="cd"><h3>' + esc(x[0]) + '</h3><p>' + esc(x[1]) + '</p></div>'; }).join("") + '</div>' + '<div class="txt">' + P(R.rast.text) + '</div>' +
    '<div class="bx k"><h3>' + esc(R.aufstieg.t) + '</h3><p>' + esc(R.aufstieg.text) + '</p></div>';
  }else{
   var Z = SB.zerbrochen;
   b = '<div class="zwei rev">' + img("planet", "kl") + '<div>' + h1(Z.t, Z.p) + '<p class="kl">' + esc(Z.vor) + '</p>' + h2("Würfle", Z.w) + cards(Z.liste, "eins") + '</div></div>';
  }
  return lay(sideHtml("regeln", id), b);
 };

 /* ---------- Raumschiff ---------- */
 VIEWS.raumschiff = function(a){
  var it = navItems("raumschiff"), id = sec(a[0], it), b = "";
  if(id === "raumkampf"){
   var R = SB.raumkampf;
   b = '<div class="zwei rev">' + img("schiff", "hoch") + '<div>' + h1(R.t, R.p) + '<div class="txt">' + P(R.text) + '</div><div class="sg6 drei3">' + R.stufen.map(function(r){ return '<div><b>' + esc(r[0]) + '</b><span>' + esc(r[1]) + '</span></div>'; }).join("") + '</div><div class="txt">' + P(R.nach) + '</div></div></div>';
  }else if(id === "stationen"){
   var S = SB.stationen;
   b = h1(S.t, S.p) + '<div class="st4">' + S.liste.map(function(st){ return '<div class="stn"><h3>' + esc(st.n) + '<small>' + esc(st.w) + '</small></h3>' + st.a.map(function(x){ return '<p><b>' + esc(x[0]) + '</b>' + esc(x[1]) + '</p>'; }).join("") + '</div>'; }).join("") + '</div>' +
    h2(S.umbau.t) + '<p class="kl">' + esc(S.umbau.vor) + '</p><div class="cg k4">' + S.umbau.liste.map(function(x){ return '<div class="cd"><h3>' + esc(x[0]) + '</h3><p>' + esc(x[1]) + '</p></div>'; }).join("") + '</div>';
  }else{
   var A = SB.aufruesten;
   b = h1(A.t, A.p) + '<h2 class="s-h2 gross">' + esc(A.titel) + '</h2><p class="kl">' + esc(A.text) + '</p>' + A.gruppen.map(function(g){ return h2(g.t) + wg(g.liste); }).join("");
  }
  return lay(sideHtml("raumschiff", id), b);
 };

 /* ---------- Ausrüstung ---------- */
 VIEWS.ausruestung = function(a){
  var it = navItems("ausruestung"), id = sec(a[0], it), b = "";
  if(id === "waffen"){
   var W = SB.waffen;
   b = h1(W.t, W.p) + W.gruppen.map(function(g){ return h2(g.t) + wg(g.liste); }).join("");
  }else{
   var Z = SB.zeug;
   b = h1(Z.t, Z.p) + h2(Z.zeug.t) + '<div class="wp">' + Z.zeug.liste.map(function(x){ return '<div class="wc"><h3>' + esc(x[0]) + '</h3>' + (x[1] ? '<small>' + esc(x[1]) + '</small>' : "") + '</div>'; }).join("") + '</div>' +
    h2(Z.ruest.t) + '<div class="cg k3">' + Z.ruest.liste.map(function(x){ return '<div class="cd"><h3>' + esc(x[0]) + '</h3><p><b>' + esc(x[1]) + '</b></p><p>' + esc(x[2]) + '</p></div>'; }).join("") + '</div>' +
    h2(Z.merk.t) + '<div class="cg k5">' + Z.merk.liste.map(function(x){ return '<div class="cd"><h3>' + esc(x[0]) + '</h3><p>' + esc(x[1]) + '</p></div>'; }).join("") + '</div><p class="kl">' + esc(Z.merk.text) + '</p>';
  }
  return lay(sideHtml("ausruestung", id), b);
 };

 /* ---------- Namen ---------- */
 VIEWS.namen = function(){
  var N = SB.namen;
  function paar(t){ return '<div><h3 class="s-h3">' + esc(t.t) + '<span class="wd">' + t.w + '</span></h3><div class="nl">' + t.a.map(function(x, i){ return '<div class="r"><b>' + (i + 1) + '</b><span>' + esc(x) + (/-$/.test(x) ? '' : ' ') + '<em>' + esc(t.b[i]) + '</em></span></div>'; }).join("") + '</div></div>'; }
  var b = h1(N.t, N.p) + '<div class="nm">' + N.listen.map(function(l){ return '<div><h3 class="s-h3">' + esc(l.t) + '<span class="wd">W10</span></h3>' + nl(l.l) + '</div>'; }).join("") + '</div>' +
   '<div class="zwei">' + paar(N.schiffe) + paar(N.bots) + '</div>';
  return lay("", "<div class=\"pad\">" + b + "</div>");
 };
})();
