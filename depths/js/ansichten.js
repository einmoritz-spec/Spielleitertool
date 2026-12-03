/* SÖLITARY DEPTHS – Ansichten (Buch-Look: weißes Papier, schwarze Tusche, Fraktur gelb auf schwarzem Pinselbalken) */
"use strict";
(function(){
 function sec(id, items){ return items.some(function(x){ return x[0] === id; }) ? id : items[0][0]; }
 function ti(t, p){ return '<h1 class="ti"><span>' + esc(t) + '</span></h1>' + (p ? '<div class="tp">' + pgl(p) + '</div>' : ""); }
 function h2(t, w){ return '<h2 class="h2">' + esc(t) + (w ? ' <i class="wd">' + esc(w) + '</i>' : "") + '</h2>'; }
 function P(L, kl){ return (Array.isArray(L) ? L : [L]).map(function(x){ return '<p' + (kl ? ' class="' + kl + '"' : "") + '>' + esc(x) + '</p>'; }).join(""); }
 function img(n, kl){ return '<img class="bi ' + (kl || "") + '" src="' + IMG(n) + '" alt="" onclick="zoom(this.src)">'; }
 function fk(h, n, kl){ return '<div class="fk ' + (kl || "") + '"><img class="fki" src="' + IMG(n) + '" alt="" onclick="zoom(this.src)">' + h + '</div>'; }
 function card(t, body, kl){ return '<div class="cd ' + (kl || "") + '">' + (t ? '<h3>' + esc(t) + '</h3>' : "") + body + '</div>'; }
 function nl(L){ return '<div class="nl">' + L.map(function(x){ return '<div><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span></div>'; }).join("") + '</div>'; }
 function ul(L){ return '<ul class="ul">' + L.map(function(s){ return '<li>' + esc(s) + '</li>'; }).join("") + '</ul>'; }
 function liste(T, w){
  var W = w === "" ? "" : (w || T.w);
  return '<div class="li">' + (T.t ? '<h3>' + esc(T.t) + (W ? ' <i class="wd">' + esc(W) + '</i>' : "") + '</h3>' : "") + '<ol>' + T.l.map(function(x, i){
   var lab = String(i + 1), tx;
   if(!Array.isArray(x)) tx = esc(x);
   else if(x.length === 3){ lab = x[0]; tx = '<b>' + esc(x[1]) + '</b> ' + esc(x[2]); }
   else if(/^[0-9–+<>±−\- ABDK]+$/.test(x[0])){ lab = x[0]; tx = esc(x[1]); }
   else tx = '<b>' + esc(x[0]) + ':</b> ' + esc(x[1]);
   return '<li><i>' + esc(lab) + '</i><span>' + tx + '</span></li>'; }).join("") + '</ol></div>';
 }
 function tbl(sp, rows, kl){ return '<table class="st ' + (kl || "") + '"><thead><tr>' + sp.map(function(c){ return '<th>' + esc(c) + '</th>'; }).join("") + '</tr></thead><tbody>' + rows.map(function(r){ return '<tr>' + r.map(function(c){ return '<td>' + esc(c) + '</td>'; }).join("") + '</tr>'; }).join("") + '</tbody></table>'; }
 function gn(L, n){ n = n || (L.length === 4 ? 2 : Math.min(L.length, 3)); return '<div class="cg" style="grid-template-columns:repeat(' + n + ',minmax(0,1fr))">' + L.join("") + '</div>'; }
 function zw(a, b){ return '<div class="zw2"><div>' + a + '</div><div>' + b + '</div></div>'; }
 function suit(s){ return esc(s).replace(/[♦♥]/g, function(c){ return '<u>' + c + '</u>'; }); }

 /* ---------- Start ---------- */
 var KACH = [["orakel","Orakel","tor"],["verliese","Verliese","falle"],["gegner","Gegner","kobold"],["ueberland","Überland","koenig"]];
 VIEWS.start = function(){
  return '<div class="s-hero"><div class="bg" style="background-image:url(' + IMG("wald") + ')"></div><img class="cov" src="' + IMG("titel") + '" alt="" onclick="zoom(this.src)">' +
   '<div class="tx"><h1>Sölitary Depths</h1><p>Eine Ergänzung zu Sölitary Defilement von Chaoclypse</p></div></div>' +
   '<div class="s-kach">' + KACH.map(function(k){ return '<a class="k" onclick="go(\'' + k[0] + '\')"><span class="im" style="background-image:url(' + IMG(k[2]) + ')"></span><h3><span>' + esc(k[1]) + '</span></h3></a>'; }).join("") + '</div>' +
   '<div class="s-intro">' + zw(ti(SD.intro.t) + P(SD.intro.text), ti(SD.nutzung.t) + P(SD.nutzung.text) + nl(SD.nutzung.l)) + '</div>';
 };

 /* ---------- Orakel ---------- */
 VIEWS.orakel = function(a){
  var it = navItems("orakel"), id = sec(a[0], it), b = "";
  if(id === "orakel"){
   var O = SD.orakel, G = SD.orakelsg;
   b = ti(O.t, O.p) + zw(P(O.text) + nl(O.l) + P(O.ende), liste(O.fokus)) +
    h2(G.t) + zw(P(G.text), G.bsp.map(function(x){ return '<p class="bsp">' + esc(x) + '</p>'; }).join("") + h2(G.mehr.t) + P(G.mehr.text) + ul(G.mehr.l) + '<p class="kl">' + esc(G.mehr.fuss) + '</p>');
  }else{
   var C = SD.chaos;
   function grid(L){ var s = '<div class="cp">'; for(var c = 0; c < 5; c++){ s += '<div>'; for(var r = 0; r < 20; r++){ var n = c * 20 + r; s += '<div><i>' + (n + 1) + '</i>' + esc(L[n]) + '</div>'; } s += '</div>'; } return s + '</div>'; }
   b = ti(C.t, C.p) + grid(C.verben) + grid(C.dinge);
  }
  return lay(sideHtml("orakel", id), b);
 };

 /* ---------- Verliese ---------- */
 VIEWS.verliese = function(a){
  var it = navItems("verliese"), id = sec(a[0], it), b = "";
  if(id === "bs"){
   var B = SD.bs, O = SD.bsorakel;
   b = fk(ti(B.t, B.p) + P(B.text.slice(0, 2)) + nl(B.l) + P(B.text.slice(2)), "tor", "schmal") + h2(O.t) + zw(P(O.text) + nl(O.l), P(O.ende));
  }else if(id === "begegnung"){
   var E = SD.begegnung, T = SD.tueren;
   b = ti(E.t, E.p) + P(E.text) + gn(E.l.map(function(x){ return card(x.n, '<p class="lead">' + esc(x.t) + '</p>' + ul(x.k)); }), 3) +
    fk(h2(T.t) + P(T.text) + nl(T.l), "tuer", "schmal");
  }else if(id === "folgen"){
   var F = SD.folgen, G = SD.gefahr, L = SD.laerm;
   b = ti(F.t, F.p) + zw(P(F.text) + liste({l:F.l}) + '<p class="kl">' + esc(F.ende) + '</p>', h2(G.t, G.w) + P(G.text) + liste({l:G.l})) +
    fk(h2(L.t) + P(L.text), "gnom", "schmal");
  }else if(id === "fallen"){
   var Fa = SD.fallen;
   function fc(x, i, kl){ return '<div class="cd fa"><h3><i>' + (i + 1) + '</i>' + esc(x.n) + '</h3>' + (x.z ? '<p class="zug">' + esc(x.z) + '</p>' : "") + (x.text ? '<p>' + esc(x.text) + '</p>' : "") +
    (x.tt ? '<p><b>Teiltreffer:</b> ' + esc(x.tt) + '</p>' : "") + (x.f ? '<p><b>Fehlschlag:</b> ' + esc(x.f) + '</p>' : "") + '</div>'; }
   b = fk(ti(Fa.t, Fa.p) + P(Fa.text) + nl(Fa.l) + P(Fa.ende) + nl(Fa.ende2), "falle", "schmal") +
    h2(Fa.normal.t, Fa.normal.w) + gn(Fa.normal.l.map(fc), 4) + h2(Fa.besonders.t, Fa.besonders.w) + gn(Fa.besonders.l.map(fc), 4);
  }
  return lay(sideHtml("verliese", id), b);
 };

 /* ---------- Gegner ---------- */
 VIEWS.gegner = function(a){
  var it = navItems("gegner"), id = sec(a[0], it), b = "";
  if(id === "kampf"){
   var K = SD.kampfmod, W = SD.werte;
   b = fk(ti(K.t, K.p) + P(K.text) + liste({l:K.l}, "") , "kobold", "schmal") + h2(W.t) + P(W.text) + tbl(W.spalten, W.l, "zahl");
  }else{
   var S = SD.selten;
   b = fk(ti(S.t, S.p) + P(S.text) + h2(S.vorb.t) + P(S.vorb.text) + h2(S.deut.t) + P(S.deut.text), "brut", "schmal") +
    zw(h2(S.karte1.t) + P(S.karte1.text) + liste({l:S.karte1.l}), h2(S.karte2.t) + liste({l:S.karte2.l})) +
    h2(S.absicht.t) + '<div class="su">' + S.absicht.l.map(function(x){ return '<div><i>' + suit(x[0]) + '</i><span>' + esc(x[1]) + '</span></div>'; }).join("") + '</div>' +
    h2(S.faeh.t) + nl(S.faeh.l) +
    h2(S.spezial.t) + P(S.spezial.text) + '<div class="su">' + S.spezial.l.map(function(x){ return '<div><i>' + suit(x[0]) + '</i><span>' + esc(x[1]) + '</span></div>'; }).join("") + '</div>' +
    '<div class="bspk">' + img("schaedel") + '<div class="hand"><h3>' + esc(S.bsp.t) + '</h3>' + S.bsp.l.map(function(x){ return '<div>– ' + esc(x) + '</div>'; }).join("") + '</div></div>' +
    zw(h2(S.schwerer.t, S.schwerer.w) + P(S.schwerer.text) + liste({l:S.schwerer.l}), h2(S.leichter.t) + P(S.leichter.text) + liste({l:S.leichter.l}));
  }
  return lay(sideHtml("gegner", id), b);
 };

 /* ---------- Überland ---------- */
 VIEWS.ueberland = function(a){
  var it = navItems("ueberland"), id = sec(a[0], it), b = "";
  if(id === "erkundung"){
   var E = SD.erkundung;
   b = fk(ti(E.t, E.p) + P(E.text, "lead") + gn(E.l.slice(0, 2).map(function(x){ return card(x[0], P(x[1])); }), 1), "wald", "schmal") + gn(E.l.slice(2).map(function(x){ return card(x[0], P(x[1])); }), 3);
  }else if(id === "reise"){
   var R = SD.reise, B = R.bestimmen;
   b = ti(R.t, R.p) + zw(h2(R.hex.t) + P(R.hex.text) + h2(B.t) + P(B.text) + liste({l:B.l}) + P(B.dann) + ul(B.w1) + P(B.dann2) + ul(B.w2),
    h2(R.info.t) + P(R.info.text) + h2(R.story.t) + P(R.story.text) + liste({l:R.story.l}) + h2(R.notiz.t) + ul(R.notiz.l) + h2(R.tipps.t) + ul(R.tipps.l));
  }else if(id === "eigene"){
   var Ei = SD.eigene, Wt = SD.weiter;
   b = ti(Ei.t, Ei.p) + P(Ei.text) + h2(Wt.t) + P(Wt.text) + ul(Wt.l);
  }else{
   var r = SD.regionen.filter(function(x){ return x.id === id; })[0];
   function L(t, w, l){ return liste({t:t, l:l}, w); }
   b = '<h1 class="ti rg"><span>' + esc(r.n) + '<small>' + esc(r.sub) + '<br>Begegnungsstufe: ' + r.stufe + '</small></span></h1><div class="tp">' + pgl(r.p) + '</div>' +
    '<div class="rg3">' + L("Merkmal", "W10", r.merkmal) + L("Örtlichkeit", "W10", r.ort) + L("Fund", "W10", r.fund) + '</div>' +
    '<div class="rg3' + (r.bild ? "" : " ohne") + '">' + L("Monster", "W6", r.monster) + L("NSC-Berufe", "W10", r.berufe) + (r.bild ? '<div class="rbild">' + img(r.bild) + '</div>' : "") + '</div>';
  }
  return lay(sideHtml("ueberland", id), b);
 };
})();
