/* Cult-Ansichten (Mörk Borg Cult: Heretic / Feretory): Klassen und Unheroische Taten im Look der Bücher. */
var CULT = {};
CULT.QN = {h:"Heretic", f:"Feretory"};
CULT.QG = {reisen:"f", jagd:"f", generator:"f", reliquiar:"f", krimskrams:"f", gasthaus:"f", haendler:"h", pulver:"h", samen:"h"};
CULT.qz = function(q){ return q ? '<span class="qz ' + q + '">' + CULT.QN[q] + '</span>' : ""; };
CULT.tab = function(t){
 var mehr = t.sp && t.sp.length > 1;
 var kopf = t.sp && t.sp.some(function(s){ return s; }) ? '<li class="kp"><span></span>' + t.sp.map(function(s){ return '<b>' + esc(s) + '</b>'; }).join("") + '</li>' : "";
 return '<div class="cu-tab' + (mehr ? " m" + t.sp.length : "") + '"><h3 class="cu-fr">' + esc(t.h) + ' <small>(' + esc(t.w) + ')</small></h3><ol>' + kopf +
  t.r.map(function(r, i){ return '<li><span class="n">' + (i + 1) + '</span>' + (Array.isArray(r) ? r.map(function(c){ return '<span>' + md(c) + '</span>'; }).join("") : '<span>' + md(r) + '</span>') + '</li>'; }).join("") + '</ol></div>';
};
CULT.karten = function(k, cls){
 return '<div class="cu-k ' + (cls || "") + '">' + k.map(function(c, i){ return '<div class="ck"><h4><span>' + (i + 1) + '.</span> ' + esc(c.h) + '</h4><p>' + md(c.x) + '</p></div>'; }).join("") + '</div>';
};
CULT.klasse = function(e){
 var lang = e.tab.length > 1 && e.tab[1].r.length < 12 && !e.tab[1].sp, tabs = (lang ? e.tab.slice(0, 1) : e.tab).map(CULT.tab).join(""), rechts = lang ? e.tab.slice(1).map(CULT.tab).join("") : "";
 var kopf = '<div class="cu-kopf"><div class="cu-bild"><img src="' + IMG(e.bild) + '" alt="" onclick="zoom(this.src)"></div><div class="cu-txt">' +
  (e.q === "m" ? "" : '<img class="cu-siegel" src="' + IMG("cult/siegel") + '" alt="">') +
  '<h1 class="cu-tit t-' + e.tf + '">' + esc(e.tt || e.t) + '</h1>' +
  '<div class="cu-unter">' + (e.art ? '<span>' + esc(e.art) + '</span>' : "") + (e.von ? 'von ' + esc(e.von) : "") + pgl(e.p, 0, e.b) + '</div>' +
  '<p class="cu-intro">' + md(e.intro) + '</p>' +
  (e.start || e.tp ? '<p class="cu-mark">' + (e.start ? '<mark>' + md(e.start) + '</mark>' : "") + (e.start && e.tp ? '<br>' : "") + (e.tp ? '<mark>' + md(e.tp) + '</mark>' : "") + '</p>' : "") +
  '<div class="cu-2sp"><div>' + tabs + '</div><div><h3 class="cu-fr">Fähigkeiten</h3><p class="cu-m">' + md(e.faeh) + '</p>' + (rechts ? '<div class="cu-re">' + rechts + '</div>' : "") + '</div></div>' +
  '</div></div>';
 var kh = e.kh ? (/\(W\d\)$/.test(e.kh) ? '<h3 class="cu-fr cu-kh">' + esc(e.kh.replace(/ \((W\d)\)$/, "")) + ' <small>(' + e.kh.match(/\((W\d)\)$/)[1] + ')</small></h3>' : '<p class="cu-m cu-sch">' + md(e.kh) + '</p>') : "";
 var zus = "";
 if(e.zus){ var z = e.zus; zus = '<section class="cu-zus"><h2>' + esc(z.h) + pgl(z.p, 0, e.b) + '</h2><p>' + md(z.x) + '</p><h3 class="cu-fr">' + esc(z.w) + '</h3>' + CULT.karten(z.k, "c5") + '</section>'; }
 return '<div class="cu nomas">' + kopf + kh + CULT.karten(e.k, e.k.length === 8 ? "c4" : "") + zus + '</div>';
};
CULT.taten = function(e){
 var T = MB_TATEN, grp = {};
 T.t.forEach(function(t){ var g = String(t[0])[0]; (grp[g] = grp[g] || []).push(t); });
 var sprung = Object.keys(grp).map(function(g){ return '<b onclick="document.getElementById(\'tg' + g + '\').scrollIntoView({behavior:\'smooth\',block:\'start\'})">' + g + '1–' + g + '6</b>'; }).join("");
 var karten = Object.keys(grp).map(function(g){
  return grp[g].map(function(t, i){ return '<div class="ct"' + (i ? "" : ' id="tg' + g + '"') + '><h4><span>' + t[0] + '.</span> ' + esc(t[1]) + '</h4>' + (t[2] ? '<p class="fl">' + md(t[2]) + '</p>' : "") + t[3].map(function(r){ return '<p class="rg"><i>⟶</i>' + md(r) + '</p>'; }).join("") + '</div>'; }).join("");
 }).join("");
 return '<div class="cu cu-taten nomas"><div class="ct-kopf"><img src="' + IMG(e.bild) + '" alt="" onclick="zoom(this.src)"><div><h1>Unheroische<br>Taten</h1><div class="cu-unter"><span>Optionale Aufstiegsregeln</span>von Johnny Carhat' + pgl(T.p, 0, e.b) + '</div>' +
  '<p class="ct-w">' + esc(T.einl[0]) + '</p>' + T.einl.slice(1).map(function(x){ return '<p class="cu-m">' + md(x) + '</p>'; }).join("") + '<div class="ct-sp">' + sprung + '</div></div></div>' +
  '<div class="ct-g">' + karten + '</div></div>';
};
/* Tabellen: Reisen (Karte + Tabellen) und Jagd (Wild je Gegend) aus Cult: Feretory */
CULT.ttab = function(t){
 return '<section class="cr-t' + (t.breit ? " breit" : "") + '"><h3>' + esc(t.h) + ' <small>' + esc(t.w) + '</small></h3>' + (t.x ? '<p class="cr-x">' + md(t.x) + '</p>' : "") +
  '<div class="cr-z">' + t.r.map(function(r){ return '<div class="r" onclick="this.classList.toggle(\'sel\')"><b>' + esc(r[0]) + '</b><span>' + md(r[1]) + '</span></div>'; }).join("") + '</div></section>';
};
CULT.reisen = function(){
 var R = MB_REISEN;
 var karte = '<div class="cr-karte" style="background-image:url(' + IMG(R.bild) + ')">' +
  '<div class="cr-tit">' + esc(R.titel) + '</div><div class="cr-tx"><mark>' + esc(R.karte) + '</mark></div>' +
  R.orte.map(function(o){ return '<span class="cr-o" style="left:' + o[1] + '%;top:' + o[2] + '%">' + o[0] + '</span>'; }).join("") +
  R.tage.map(function(o){ return '<span class="cr-d" style="left:' + o[1] + '%;top:' + o[2] + '%">' + o[0] + '</span>'; }).join("") +
  '<div class="cr-fu"><p>' + esc(R.klein) + '</p><p>' + esc(R.wetter) + '</p></div></div>';
 return '<div class="cr nomas"><div class="cr-l">' + karte + '</div><div class="cr-r"><h2 class="cr-h">Unterwegs' + pgl(R.p, 0, R.buch) + '</h2>' +
  '<ul class="cr-li">' + R.liste.map(function(x){ return '<li>' + md(x) + '</li>'; }).join("") + '</ul><div class="cr-g">' + R.t.map(CULT.ttab).join("") + '</div></div></div>';
};
CULT.jagd = function(gid){
 var J = MB_JAGD, g = J.g.filter(function(x){ return x.id === gid; })[0] || J.g[0];
 var tabs = '<div class="cj-tabs">' + J.g.map(function(x){ return '<button class="' + (x === g ? "on" : "") + '" onclick="go(\'tabellen/jagd/' + x.id + '\')">' + esc(x.t) + '</button>'; }).join("") + '</div>';
 var karten = g.w.map(function(w){
  var st = [w[5] !== "" ? "TP " + w[5] : "", w[6] !== "" ? "Moral " + w[6] : "", w[7], w[8]].filter(Boolean).join(" · ");
  return '<div class="cj-k" onclick="this.classList.toggle(\'sel\')">' + (w[10] ? '<img src="' + IMG("kreaturen/cult/" + w[10]) + '" alt="">' : "") +
   '<div class="cj-kt"><span class="cj-n">' + w[0] + '</span><b>' + esc(w[2]) + (w[3] ? ' <small>(' + esc(w[3]) + ')</small>' : "") + '</b></div><p>' + md(w[4]) + '</p>' +
   (w[9] ? '<p class="cj-b"><b>Besonders:</b> ' + md(w[9]) + '</p>' : "") + (st ? '<div class="cj-w">' + esc(st) + '</div>' : "") + '</div>';
 }).join("");
 return '<div class="cj nomas"><div class="cj-kopf"><div><h2>' + esc(g.t) + ' <small>W6</small>' + pgl(g.p, 0, J.buch) + '</h2>' + J.einl.map(function(x){ return '<p>' + md(x) + '</p>'; }).join("") + '</div>' +
  '<div class="cj-side">' + CULT.ttab({h:"Jagdmissgeschicke", w:"W10", r:J.pannen.map(function(x, i){ return [String(i + 1), x]; })}) + '</div></div>' + tabs +
  '<div class="cj-g">' + karten + '</div><div class="cj-bauch">' + CULT.ttab({h:"Im Bauch der Bestie findet ihr …", w:"W10", x:J.bauchFn, r:J.bauch.map(function(x, i){ return [String(i + 1), x]; })}) + '</div></div>';
};

/* ───────── Weitere Tabellen (js/data/tabellen-cult.js) ───────── */
CULT.cxz = function(r, cls){ return '<div class="cx-z' + (cls ? " " + cls : "") + '">' + r.map(function(x){ return '<div class="r" onclick="this.classList.toggle(\'sel\')"><b>' + esc(x[0]) + '</b><span>' + md(x[1]) + '</span></div>'; }).join("") + '</div>'; };
CULT.cxn = function(l){ return l.map(function(t, i){ return [String(i + 1), t]; }); };
CULT.cxh = function(t, w, cls){ return '<h3 class="cx-h ' + (cls || "") + '"><span>' + esc(t) + '</span>' + (w ? ' <small>' + esc(w) + '</small>' : "") + '</h3>'; };
CULT.samen = function(){
 var S = MB_CT.samen, N = S.name, M = S.mitglied;
 var name = '<section class="cx-t"><h3 class="cx-h fr"><span>Sein Name</span> <small>' + N.w + '</small> <em>' + esc(N.u) + '</em></h3><div class="cx-paar">' +
  N.a.map(function(a, i){ return '<div class="r" onclick="this.classList.toggle(\'sel\')"><b>' + (i + 1) + '</b><span>' + esc(a) + '</span><span>' + esc(N.b[i]) + '</span></div>'; }).join("") + '</div></section>';
 var mit = '<section class="cx-t cx-m"><h3 class="cx-h"><span>' + esc(M.h) + '</span> <small>' + M.w + '</small></h3><div class="cx-drei">' +
  M.a.map(function(a, i){ return '<div class="r" onclick="this.classList.toggle(\'sel\')"><b>' + (i + 1) + '</b><span>' + esc(a) + '</span><span>' + esc(M.b[i]) + '</span><span>' + esc(M.c[i]) + '</span><b>' + (i + 1) + '</b></div>'; }).join("") + '</div></section>';
 function lst(t, cls){ return '<section class="cx-t ' + (cls || "") + '">' + CULT.cxh(t.h, t.w, "fr") + (t.fn ? '' : '') + CULT.cxz(t.r.map(function(r, i){ return Array.isArray(r) ? r : [String(i + 1), r]; })) + (t.fn ? '<p class="cx-fn">' + esc(t.fn) + '</p>' : "") + '</section>'; }
 return '<div class="cx cx-gelb nomas"><h2 class="cx-gt">' + esc(S.titel) + '</h2><div class="cx-sg">' +
  '<div class="cx-c1">' + name + lst({h:"Der Kult ist …", w:"W10", r:S.ist.r}, "") + mit + lst({h:"Hauptquartier", w:"W10", r:S.sitz.r}, "") + '</div>' +
  '<div class="cx-c2">' + lst(S.felder) + lst(S.hass) + '</div></div></div>';
};
CULT.haendler = function(oid){
 var H = MB_CT.haendler, o = H.orte.filter(function(x){ return x.id === oid; })[0] || H.orte[0];
 var tabs = '<div class="cj-tabs">' + H.orte.map(function(x){ return '<button class="' + (x === o ? "on" : "") + '" onclick="go(\'tabellen/haendler/' + x.id + '\')">' + esc(x.t) + '</button>'; }).join("") + '</div>';
 var kopf = '<div class="cj-kopf cx-hk"><div><h2 class="cx-ht">' + esc(H.titel) + pgl(H.p, 0, H.buch) + '</h2>' + H.geschichte.map(function(x){ return '<p>' + md(x) + '</p>'; }).join("") + '</div>' +
  '<aside class="cx-bl"><h3 class="cx-h fr"><span>' + esc(H.name) + '</span></h3><div class="cx-wv">' + esc(H.werte) + '</div>' +
  H.regeln.map(function(r){ return '<p><b>' + esc(r[0]) + '</b> ' + md(r[1]) + '</p>'; }).join("") +
  CULT.cxz(CULT.cxn(H.seele), "kl") + '<p><b>' + esc(H.kauft[0]) + '</b> ' + md(H.kauft[1]) + '</p></aside></div>';
 var karten = o.w.map(function(w){ return '<div class="cj-k" onclick="this.classList.toggle(\'sel\')"><div class="cj-kt"><span class="cj-n">' + w[0] + '</span><b>' + esc(w[1]) + '</b></div>' + md(w[2]).replace(/^<p>|<\/p>$/g, "") + '</div>'; }).join("");
 return '<div class="cj cx-w nomas">' + kopf + '<h3 class="cx-h"><span>Was er heute feilbietet</span> <small>' + esc(o.t) + ' · W6</small></h3>' + tabs + '<div class="cj-g">' + karten + '</div></div>';
};
CULT.pulver = function(){
 var P = MB_CT.pulver;
 var w = P.w.map(function(x){ return '<div class="cx-pw" onclick="this.classList.toggle(\'sel\')"><b>' + esc(x[0]) + '</b><p>' + md(x[1]) + '</p><span>' + esc(x[2]) + '</span></div>'; }).join("");
 return '<div class="cx cx-gelb cx-pv nomas"><div class="cx-pk"><h2 class="cx-gt">' + esc(P.titel) + pgl(P.p, 0, P.buch) + '</h2><div class="cx-pi"><p class="cx-von">' + esc(P.von) + '</p><p><b>' + esc(P.einl) + '</b></p><ul>' +
  P.merk.map(function(m){ return '<li>' + md(m) + '</li>'; }).join("") + '</ul><div class="cx-mu"><b>Munition</b>' + P.munition.map(function(m){ return '<div><span>' + esc(m[0]) + '</span><i>' + esc(m[1]) + '</i></div>'; }).join("") + '</div></div></div>' +
  '<div class="cx-pg">' + w + '</div><p class="cx-merke"><i>' + esc(P.merke[0]) + '</i> ' + esc(P.merke[1]) + '</p></div>';
};
CULT.gen = function(){
 var G = MB_CT.gen, W = G.wert;
 var abc = '<div class="cx-abc">' + [["A", G.a, ""], ["B", G.b, "mit"], ["C", G.c, "es …"]].map(function(t){
  return '<section class="cx-t"><h3 class="cx-h"><span>Tabelle ' + t[0] + '</span> <small>W12</small> ' + (t[2] ? '<em>' + t[2] + '</em>' : "") + '</h3>' + CULT.cxz(CULT.cxn(t[1])) + '</section>'; }).join("") + '</div>';
 var regel = '<div class="cx-gr"><section class="cx-t"><h3 class="cx-h"><span>' + esc(W.h) + '</span></h3>' + W.t.map(function(x){ return '<p>' + md(x) + '</p>'; }).join("") +
  '<p>' + md(W.ruestung[0]) + '</p>' + CULT.cxz(W.rt, "kl") + '<p>' + W.tp.map(md).join("</p><p>") + '</p><p class="cx-fu">' + esc(W.fu) + '</p></section>' +
  '<section class="cx-t"><h3 class="cx-h"><span>Schaden nach niedrigstem W12</span></h3>' + CULT.cxz(W.schaden, "kl") + '</section></div>';
 return '<div class="cx cx-gelb nomas"><h2 class="cx-gt">' + esc(G.titel) + '</h2><p class="cx-von">' + esc(G.kopf) + '</p>' + abc + regel +
  '<div class="cx-sg"><section class="cx-t">' + CULT.cxh(G.will.h, G.will.w, "fr") + CULT.cxz(CULT.cxn(G.will.r)) + '</section><section class="cx-t">' + CULT.cxh(G.zug.h, G.zug.w, "fr") + CULT.cxz(G.zug.r) + '</section></div></div>';
};
CULT.reliq = function(){
 var R = MB_CT.reliq;
 var k = R.w.map(function(w){ return '<article class="cx-rk" onclick="this.classList.toggle(\'sel\')"><span class="cx-rn">' + w[0] + '</span><h4>' + esc(w[1]) + '</h4><p class="cx-au">von ' + esc(w[2]) + '</p>' + md(w[3]) + '</article>'; }).join("");
 return '<div class="cx cx-rl nomas"><h2 class="cx-gt">' + esc(R.titel) + pgl(R.p, 0, R.buch) + '</h2><p class="cx-von">' + esc(R.sub) + '</p><div class="cx-rg">' + k + '</div></div>';
};
CULT.w100 = function(){
 var Q = MB_CT.w100;
 return '<div class="cx cx-sw nomas"><div class="cx-swk"><h2 class="cx-gt">' + esc(Q.titel) + pgl(Q.p, 0, Q.buch) + '</h2><p class="cx-von">' + esc(Q.von) + '</p></div><div class="cx-sl">' +
  Q.r.map(function(t, i){ return '<div class="r" onclick="this.classList.toggle(\'sel\')"><b>' + (i === 99 ? "00" : (i < 9 ? "0" : "") + (i + 1)) + '</b><span>' + esc(t) + '</span></div>'; }).join("") + '</div></div>';
};
CULT.gasthaus = function(){
 var G = MB_CT.gasthaus, S = G.spiel;
 function t(x){ return '<section class="cx-ka"><h3 class="cx-h"><span>' + esc(x.h) + '</span> <small>' + esc(x.w) + '</small></h3>' + CULT.cxz(CULT.cxn(x.r)) + '</section>'; }
 var gaeste = '<section class="cx-ka cx-gae"><h3 class="cx-h"><span>' + esc(G.gaeste.h) + '</span> <small>' + esc(G.gaeste.w) + '</small></h3><div class="cx-z kl2">' + G.gaeste.r.map(function(x, i){ return '<div class="r" onclick="this.classList.toggle(\'sel\')"><b>' + (i + 1) + '</b><span>' + esc(x) + '</span></div>'; }).join("") + '</div></section>';
 var spiel = '<section class="cx-ka cx-sp"><p class="cx-von">' + esc(S.k) + '</p><h2 class="cx-gt">' + esc(S.t) + '</h2>' + S.regeln.map(function(r, i){ return '<p class="' + (i ? "sk2" : "") + '">' + md(r) + '</p>'; }).join("") +
  '<h3 class="cx-h"><span>Gewinnkombinationen</span></h3><div class="cx-kb">' + S.kombi.map(function(k){ return '<div onclick="this.classList.toggle(\'sel\')"><span class="cx-wu">' + (/^\d \d( \d)?$/.test(k[0]) ? k[0].split(" ").map(function(d){ return '<i>' + d + '</i>'; }).join("") : '<small>' + esc(k[0]) + '</small>') + '</span><p>' + esc(k[1]) + '</p></div>'; }).join("") + '</div>' +
  '<p><b>' + esc(S.abschaum[0]) + '</b><br>' + esc(S.abschaum[1]) + '</p><p><b>' + esc(S.ratte[0]) + '</b><br>' + esc(S.ratte[1]) + '</p><p class="cx-fn">' + esc(S.fn) + '</p></section>';
 var nm = G.namen, namen = '<section class="cx-ka cx-nm"><h3 class="cx-h"><span>' + esc(nm.h) + '</span></h3><p>' + esc(nm.x) + '</p><div class="cx-nl">' + nm.sp.map(function(sp, i){ return '<div><b>W4 ' + (i + 1) + '</b>' + sp.map(function(n, j){ return '<span onclick="this.classList.toggle(\'sel\')"><i>' + (j + 1) + '</i> ' + esc(n) + '</span>'; }).join("") + '</div>'; }).join("") + '</div></section>';
 return '<div class="cx cx-rot nomas"><div class="cx-gk"><div class="cx-gl">' + t(G.karte) + t(G.arm) + '</div><div class="cx-schild"><span>Gasthaus</span><b>' + esc(G.titel) + '</b></div></div>' + t(G.zuck) + gaeste + '<div class="cx-g2">' + spiel + namen + '</div></div>';
};

/* ───────── Heretic S. 34–35: Du bist verflucht ───────── */
CULT.fluch = function(){
 var F = MB_CT.fluch;
 function t(x){ return '<section class="cx-fk"><h3 class="cx-h"><span>' + esc(x.h) + '</span> <small>' + esc(x.w) + '</small></h3><div class="cx-fz">' + x.r.map(function(s, i){ return '<div class="r" onclick="this.classList.toggle(\'sel\')"><b>' + (i + 1) + '.</b><span>' + md(s) + '</span></div>'; }).join("") + '</div></section>'; }
 return '<div class="cx cx-sw cx-fl nomas"><div class="cx-swk"><h2 class="cx-gt">' + esc(F.titel) + pgl(F.p, 0, F.buch) + '</h2><p class="cx-von">' + esc(F.von) + '</p></div><div class="cx-flg"><div class="a">' + t(F.was) + '</div><div class="b">' + t(F.wer) + t(F.preis) + '</div><div class="c">' + t(F.wie) + '</div></div></div>';
};
CULT.QG.fluch = "h";

/* ───────── Innistrad × Mörk Borg: Ausrüstung ───────── */
CULT.QN.i = "Innistrad"; CULT.QG.innis = "i";
CULT.innis = function(sid){
 var I = MB_CT.innis, A = I.abs.filter(function(x){ return x.id === sid; })[0] || I.abs[0];
 function zeile(s, i){ var m = String(s).match(/^([^|]{1,8})\|([\s\S]*)$/); return '<div class="r" onclick="this.classList.toggle(\'sel\')"><b>' + (m ? m[1] : i + 1) + '</b><span>' + md(m ? m[2] : s) + '</span></div>'; }
 var chips = '<nav class="ix-n">' + I.abs.map(function(x){ return '<button class="' + (x === A ? "on" : "") + '" onclick="go(\'tabellen/innis/' + x.id + '\')">' + esc(x.h) + '</button>'; }).join("") + '</nav>';
 var kopf = '<h2 class="cx-gt">' + esc(A.h) + (A.w ? ' <small>' + A.w + '</small>' : "") + pgl(A.p, 0, I.buch) + '</h2>' + (A.intro ? '<p class="ix-i">' + md(A.intro) + '</p>' : "");
 var tabs = (A.tab || []).map(function(t){ return '<section class="cx-fk"><h3 class="cx-h"><span>' + esc(t.h) + '</span> <small>' + t.w + '</small></h3><div class="cx-fz">' + t.r.map(zeile).join("") + '</div></section>'; }).join("");
 var zl = A.zl ? '<div class="cx-fz ix-zl">' + A.zl.map(zeile).join("") + '</div>' : "";
 return '<div class="cx cx-sw cx-fl cx-ix nomas"><div class="cx-swk">' + chips + kopf + '</div>' + (A.zl ? zl : '<div class="ix-g">' + tabs + '</div>') + '</div>';
};

/* ───────── Book of Misery: Tabellen (Patzer, Waffen) ───────── */
CULT.QN.m = "Misery"; CULT.QG.misery = "m";
CULT.misery = function(){
 var M = MB_CT.mis;
 function zeile(s, i){ return '<div class="r" onclick="this.classList.toggle(\'sel\')"><b>' + (i + 1) + '</b><span>' + md(s) + '</span></div>'; }
 var pz = M.patzer.map(function(t){ return '<section class="cx-fk"><h3 class="cx-h"><span>' + esc(t.h) + '</span> <small>' + t.w + '</small>' + pgl(t.p, 0, "mb_z10") + '</h3>' + (t.sub ? '<p class="ix-i">' + esc(t.sub) + '</p>' : "") + '<div class="cx-fz">' + t.r.map(zeile).join("") + '</div></section>'; }).join("");
 var wf = '<section class="cx-fk ix-w"><h3 class="cx-h"><span>Weitere Waffen</span>' + pgl(18, 0, "mb_z10") + '</h3><div class="cx-fz">' + M.waffen.map(function(w){ return '<div class="r" onclick="this.classList.toggle(\'sel\')"><b>' + esc(w.w) + '</b><span>' + esc(w.n) + '</span></div>'; }).join("") + '</div></section>';
 return '<div class="cx cx-sw cx-fl cx-ix nomas"><div class="cx-swk"><h2 class="cx-gt">Book of Misery</h2><p class="cx-von">Exalted Funeral</p></div><div class="ix-g">' + pz + wf + '</div></div>';
};
