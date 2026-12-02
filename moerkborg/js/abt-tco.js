/* Tragic Castle Obsession – Leitstand: Burgkarte links (Raum gelb markiert), rechts der gewählte Raum wie im Buch. Routen: #abenteuer/tco/<einstieg|seuche|1–14|finale> */
(function(){
 "use strict";
 var T = MB_TCO;
 function mdt(s){ return md(s).replace(/&lt;sc&gt;(.*?)&lt;\/sc&gt;/g, '<span class="sk">$1</span>'); }
 function KEYS(){ return ["einstieg", "seuche"].concat(T.raeume.map(function(r){ return String(r.nr); })).concat(["finale"]); }
 function pg(p){ return pgl(p, 0, "mb_tco"); }
 function gabe(){ return '<button class="tc-gabe" onclick="go(\'abenteuer/tco/seuche\')" data-tip="Gaben und Flüche: W4 auf einer der Tabellen">A</button>'; }
 function kreatur(k){
  return '<div class="tc-kr"><h6>' + mdt(k.t) + '</h6>' + (k.d ? '<div class="gr">' + mdt(k.d) + '</div>' : "") + '<ul>' + k.w.map(function(x){ return /^\d\. /.test(x) ? '<li class="n">' + mdt(x) + '</li>' : '<li>' + mdt(x) + '</li>'; }).join("") + '</ul>' + (k.img ? '<img src="' + IMG("abt/" + k.img) + '" alt="" onclick="zoom(this.src)">' : "") + '</div>';
 }
 function aktion(a){
  var h = '<div class="tc-ak"><p><span class="sk">' + esc(a.t) + (a.w ? " (" + a.w + ")" : "") + ':</span> ' + (a.x ? mdt(a.x) : "") + '</p>';
  if(a.l) h += '<ol class="tc-tab">' + a.l.map(function(x){ var m = /^([\d–]+)\|(.*)$/.exec(x); return '<li onclick="this.classList.toggle(\'on\')"' + (m ? ' data-n="' + m[1] + '"' : "") + '>' + mdt(m ? m[2] : x) + '</li>'; }).join("") + '</ol>';
  if(a.img) h += '<img class="tc-ill" src="' + IMG("abt/" + a.img) + '" alt="" onclick="zoom(this.src)">';
  if(a.ziel) h += '<button class="tc-weiter" onclick="go(\'abenteuer/tco/' + a.ziel + '\')">Die Burg erwacht</button>';
  return h + '</div>';
 }
 function raum(r){
  var main = '<h2 class="tc-h">' + r.nr + '. ' + esc(r.t) + (r.gabe ? gabe() : "") + pg(r.p) + '</h2><p class="tc-st">' + r.st.map(esc).join("<br>") + '</p><hr class="tc-dots"><ul class="tc-ul">' + r.x.map(function(x){ return '<li>' + mdt(x) + '</li>'; }).join("") + '</ul>' + (r.ak || []).map(aktion).join("");
  var side = (r.kr || []).map(kreatur).join("");
  return '<div class="tc-raum' + (side ? "" : " voll") + '"><div class="tc-main">' + main + '</div>' + (side ? '<div class="tc-side">' + side + '</div>' : "") + '</div>';
 }
 function karten(t, l, cls){ return '<div class="tc-karten ' + (cls || "") + '">' + l.map(function(x, i){ return '<div class="tc-kt" onclick="this.classList.toggle(\'on\')"><b class="n">' + (i + 1) + '</b>' + (Array.isArray(x) ? '<h6>' + mdt(x[0]) + '</h6><p>' + mdt(x[1]) + '</p>' : '<p>' + mdt(x) + '</p>') + '</div>'; }).join("") + '</div>'; }
 function einstieg(){
  var E = T.einstieg;
  return '<div class="tc-ein"><div class="tc-vers">' + E.kopf.map(function(z){ return '<div>' + mdt(z) + '</div>'; }).join("") + pg(E.p) + '</div><div class="tc-text">' + E.x.map(function(p){ return '<p>' + mdt(p) + '</p>'; }).join("") + '</div></div>' +
   '<h3 class="tc-h3">' + esc(E.warum.t) + ' <i>' + E.warum.w + '</i></h3>' + karten("", E.warum.l, "vier klick") +
   '<div class="tc-mond"><h3 class="tc-h3">' + esc(E.mond.t) + '</h3><p>' + mdt(E.mond.x) + '</p></div>';
 }
 function seuche(){
  var S = T.seuche, G = S.gaben;
  return '<h2 class="tc-h">' + esc(S.t) + pg(S.p) + '</h2><div class="tc-text zwei">' + S.x.map(function(p){ return '<p>' + mdt(p) + '</p>'; }).join("") + '</div>' +
   '<h3 class="tc-h3">' + esc(G.t) + gabe() + '</h3><p class="tc-u">' + esc(G.u) + '</p>' +
   '<h4 class="tc-h4">' + esc(G.gew.t) + '</h4>' + karten("", G.gew.l, "vier klick") + '<h4 class="tc-h4">' + esc(G.sel.t) + '</h4>' + karten("", G.sel.l, "vier klick") +
   '<h3 class="tc-h3">' + esc(S.relikte.t) + '</h3>' + karten("", S.relikte.l, "vier klick");
 }
 function finale(){
  var F = T.finale;
  return '<div class="tc-fin"><img src="' + IMG("abt/" + F.img) + '" alt="" onclick="zoom(this.src)"><div><h2 class="tc-h">' + esc(F.t) + pg(F.p) + '</h2><p class="tc-st">' + esc(F.u) + '</p><hr class="tc-dots">' + F.x.map(function(p){ return '<p class="tc-p">' + mdt(p) + '</p>'; }).join("") +
   '<h3 class="tc-h3">' + esc(F.danach.t) + '</h3><p class="tc-p">' + mdt(F.danach.x) + '</p><p class="tc-fin-ende">.fin.</p></div></div><img class="tc-ave" src="' + IMG("abt/" + F.schluss) + '" alt="" onclick="zoom(this.src)">';
 }
 window.tcoAnsicht = function(a){
  var k = a[0] || ST.tco || "einstieg"; if(KEYS().indexOf(k) < 0) k = "einstieg";
  if(ST.tco !== k){ ST.tco = k; save(); }
  var nr = +k || 0;
  var hs = ""; Object.keys(T.hs).forEach(function(n){ T.hs[n].forEach(function(r){ hs += '<span class="h' + (+n === nr ? " on" : "") + '" style="left:' + r[0] + '%;top:' + r[1] + '%;width:' + r[2] + '%;height:' + r[3] + '%" onclick="go(\'abenteuer/tco/' + n + '\')" data-tip="' + n + '. ' + esc(T.raeume[n - 1].t) + '"></span>'; }); });
  var nav = '<div class="tc-nav"><button class="x' + (k === "einstieg" ? " on" : "") + '" onclick="go(\'abenteuer/tco/einstieg\')">Einstieg</button><button class="x' + (k === "seuche" ? " on" : "") + '" onclick="go(\'abenteuer/tco/seuche\')">Vampirseuche · Gaben &amp; Flüche</button>' +
   T.raeume.map(function(r){ return '<button class="' + (r.nr === nr ? "on" : "") + '" onclick="go(\'abenteuer/tco/' + r.nr + '\')"><b>' + r.nr + '</b>' + esc(r.t) + '</button>'; }).join("") +
   '<button class="x' + (k === "finale" ? " on" : "") + '" onclick="go(\'abenteuer/tco/finale\')">Die Burg erwacht</button></div>';
  var inh = k === "einstieg" ? einstieg() : k === "seuche" ? seuche() : k === "finale" ? finale() : raum(T.raeume[nr - 1]);
  return '<div class="tc-g nomas"><div class="tc-l"><div class="tc-kopf"><img src="' + IMG("abt/tco-cover") + '" alt="" onclick="zoom(this.src)"><div><b>Tragic Castle Obsession</b><i>' + esc(T.de) + ' · ' + esc(T.von) + '</i></div></div>' +
   '<div class="tc-karte"><img src="' + IMG("abt/tco-burgkarte") + '" alt="">' + hs + '</div>' + nav + '</div><div class="tc-r">' + inh + '</div></div>';
 };
 window.addEventListener("keydown", function(e){
  var h = (location.hash || "").slice(1).split("/");
  if(h[0] !== "abenteuer" || h[1] !== "tco" || document.querySelector(".modal,.gzoom") || /INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || "") || e.ctrlKey || e.metaKey || e.altKey) return;
  if(e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
  var L = KEYS(), i = L.indexOf(h[2] || ST.tco || "einstieg"), n = L[i + (e.key === "ArrowDown" ? 1 : -1)];
  if(n){ go("abenteuer/tco/" + n); } e.preventDefault(); e.stopImmediatePropagation();
 }, true);
})();
