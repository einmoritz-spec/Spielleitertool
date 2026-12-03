/* The Box of Shadows (Die Schattenkiste) – Leitstand: links Stadtkarte mit Ortsflächen + Ortsliste, rechts der gewählte Ort (Räume flach untereinander).
   Daten: MB_BOX (js/data/abt-box-*.js). Routen: #abenteuer/box/<ort> */
(function(){
 "use strict";
 var B = window.MB_BOX = window.MB_BOX || {id:"box", buch:"mb_z11", t:"The Box of Shadows", de:"Die Schattenkiste", von:"Alex K. Barton", orte:[]};
 function mdt(s){ return md(s).replace(/&lt;sc&gt;(.*?)&lt;\/sc&gt;/g, '<span class="sk">$1</span>'); }
 function pg(p){ return p ? pgl(p, "S. " + Math.max(1, p - 3), B.buch) : ""; }
 function keys(){ return B.orte.map(function(o){ return o.k; }); }
 function ort(k){ return B.orte.filter(function(o){ return o.k === k; })[0]; }
 function figur(f){
  return '<div class="bx-np">' + (f.img ? '<img src="' + IMG("box/" + f.img) + '" alt="" onclick="zoom(this.src)">' : "") + '<div><b>' + mdt(f.t) + '</b>' + (f.w ? '<span class="w">' + mdt(f.w) + '</span>' : "") + (f.d ? '<p>' + mdt(f.d) + '</p>' : "") + (f.x ? f.x.map(function(x){ return '<p>' + mdt(x) + '</p>'; }).join("") : "") + '</div></div>';
 }
 function tabelle(t){
  return '<h4 class="ls-th">' + mdt(t.t) + (t.w ? ' <i>(' + t.w + ')</i>' : "") + '</h4>' + (t.x ? '<p class="ls-p">' + mdt(t.x) + '</p>' : "") +
   '<ol class="tc-tab">' + t.l.map(function(x){ var m = /^([\d–]+)\|(.*)$/.exec(x); return '<li onclick="this.classList.toggle(\'on\')"' + (m ? ' data-n="' + m[1] + '"' : "") + '>' + mdt(m ? m[2] : x) + '</li>'; }).join("") + '</ol>';
 }
 function kolonnen(t){
  return '<h4 class="ls-th">' + mdt(t.t) + (t.w ? ' <i>(' + t.w + ')</i>' : "") + '</h4>' + (t.x ? '<p class="ls-p">' + mdt(t.x) + '</p>' : "") + '<div class="bx-kol" style="--n:' + t.sp.length + '">' + t.sp.map(function(s){
   return '<div><h5>' + mdt(s.h) + '</h5>' + s.l.map(function(x, i){ var m = /^([\d–]+)\|(.*)$/.exec(x); return '<p><b>' + (m ? m[1] : i + 1) + '</b>' + mdt(m ? m[2] : x) + '</p>'; }).join("") + '</div>';
  }).join("") + '</div>';
 }
 function waren(r){
  return '<div class="bx-waren">' + r.waren.map(function(w){
   return '<div class="bx-ware">' + (w.img ? '<img src="' + IMG("box/" + w.img) + '" alt="" onclick="zoom(this.src)">' : "") + '<div><h5>' + mdt(w.t) + '</h5>' + (w.w ? '<div class="wt">' + mdt(w.w) + '</div>' : "") + (w.x ? '<p>' + mdt(w.x) + '</p>' : "") + '</div>' + (w.preis ? '<span class="preis">' + esc(w.preis) + '</span>' : "") + '</div>';
  }).join("") + '</div>';
 }
 function liste(l){
  return '<div class="bx-basic"><h5>' + mdt(l.t) + '</h5>' + (l.s ? '<small>' + mdt(l.s) + '</small>' : "") + l.z.map(function(z){ return '<div class="z"><span>' + mdt(z[0]) + '</span><i>' + mdt(z[1] || "") + '</i><b>' + mdt(z[2] || "") + '</b></div>'; }).join("") + '</div>';
 }
 function raum(r){
  var h = '<h3 class="tc-h bx-rt">' + (r.nr ? '<span class="bx-nr">' + esc(r.nr) + '</span>' : '<span class="bx-star"></span>') + mdt(r.t) + (r.p ? pg(r.p) : "") + '</h3>';
  if(r.z) h += '<p class="bx-zit">' + mdt(r.z) + '</p>';
  if(r.st) h += '<p class="tc-st">' + mdt(r.st) + '</p>';
  if(r.text) h += '<div class="ls-text">' + r.text.map(function(p){ return '<p>' + mdt(p) + '</p>'; }).join("") + '</div>';
  if(r.x) h += '<ul class="tc-ul bx-ul">' + r.x.map(function(x){ return /^→ /.test(x) ? '<li class="ls-sub">' + mdt(x.slice(2)) + '</li>' : '<li>' + mdt(x) + '</li>'; }).join("") + '</ul>';
  (r.bl || []).forEach(function(b){ h += '<h4 class="ls-th">' + mdt(b.t) + '</h4>' + (b.x || []).map(function(p){ return '<p class="ls-p">' + mdt(p) + '</p>'; }).join(""); });
  (r.bilder || []).forEach(function(m){ h += '<img class="bx-bild" src="' + IMG("box/" + m) + '" alt="" onclick="zoom(this.src)">'; });
  (r.tab || []).forEach(function(t){ h += tabelle(t); });
  (r.kol || []).forEach(function(t){ h += kolonnen(t); });
  if(r.waren) h += waren(r);
  if(r.liste) h += liste(r.liste);
  (r.box || []).forEach(function(b){ h += '<div class="bx-box ' + (b.c || "sw") + '"><h4>' + mdt(b.t) + '</h4><p>' + mdt(b.x) + '</p></div>'; });
  var side = (r.fig || []).map(figur).join("") + (r.kr || []).map(function(k){
   return '<div class="tc-kr"><h6>' + mdt(k.t) + '</h6>' + (k.d ? '<div class="gr">' + mdt(k.d) + '</div>' : "") + (k.w ? '<ul>' + k.w.map(function(x){ return '<li>' + mdt(x) + '</li>'; }).join("") + '</ul>' : "") + '</div>';
  }).join("");
  if(r.grid) return '<div class="tc-raum voll"><div class="tc-main">' + h + '<div class="bx-fg">' + side + '</div></div></div>';
  return '<div class="tc-raum' + (side ? "" : " voll") + '"><div class="tc-main">' + h + '</div>' + (side ? '<div class="tc-side">' + side + '</div>' : "") + '</div>';
 }
 function inhalt(o){
  var h = '<h2 class="tc-h bx-ot">' + (o.kick ? '<span class="ls-kick">' + esc(o.kick) + '</span>' : "") + mdt(o.t) + pg(o.p) + '</h2>';
  if(o.z) h += '<p class="bx-zit">' + mdt(o.z) + '</p>';
  if(o.st) h += '<p class="tc-st">' + mdt(o.st) + '</p>';
  if(o.text) h += '<div class="ls-text">' + o.text.map(function(p){ return '<p>' + mdt(p) + '</p>'; }).join("") + '</div>';
  (o.bl || []).forEach(function(b){ h += '<h4 class="ls-th">' + mdt(b.t) + '</h4>' + (b.x || []).map(function(p){ return '<p class="ls-p">' + mdt(p) + '</p>'; }).join(""); });
  (o.tab || []).forEach(function(t){ h += tabelle(t); });
  (o.kol || []).forEach(function(t){ h += kolonnen(t); });
  (o.box || []).forEach(function(b){ h += '<div class="bx-box ' + (b.c || "sw") + '"><h4>' + mdt(b.t) + '</h4><p>' + mdt(b.x) + '</p></div>'; });
  (o.bilder || []).forEach(function(m){ h += '<img class="bx-bild" src="' + IMG("box/" + m) + '" alt="" onclick="zoom(this.src)">'; });
  (o.raeume || []).forEach(function(r){ h += raum(r); });
  return h;
 }
 window.boxAnsicht = function(a){
  var K = keys(), k = a[0] || (ST.ls || {}).box || K[0]; if(K.indexOf(k) < 0) k = K[0];
  ST.ls = ST.ls || {}; if(ST.ls.box !== k){ ST.ls.box = k; save(); }
  var o = ort(k);
  var hs = (B.marken || []).filter(function(m){ return ort(m.k); }).map(function(m){ return '<i class="h' + (m.k === k ? " on" : "") + '" style="left:' + m.x + '%;top:' + m.y + '%;width:' + m.w + '%;height:' + m.h + '%" data-tip="' + esc(m.t) + '" onclick="go(\'abenteuer/box/' + m.k + '\')"></i>'; }).join("");
  var nav = '<div class="tc-nav bx-nav">' + B.orte.map(function(x){ return '<button class="' + (x.k === k ? "on" : "") + (x.sub ? " sub" : "") + '" onclick="go(\'abenteuer/box/' + x.k + '\')">' + esc(x.nav || x.t) + '</button>'; }).join("") + '</div>';
  var kk = (o.karten || []).map(function(m){ return '<img class="bx-lk" src="' + IMG("box/" + m) + '" alt="" onclick="zoom(this.src)">'; }).join("");
  return '<div class="tc-g ls-g ls-box nomas"><div class="tc-l"><div class="tc-kopf"><div><b>' + esc(B.de) + '</b><i>' + esc(B.t) + ' · ' + esc(B.von) + '</i></div></div>' + nav +
   '<div class="tc-karte ls-karte" style="aspect-ratio:767/567"><img src="' + IMG("box/stadt") + '" alt="">' + hs + '</div>' + kk + '</div><div class="tc-r">' + inhalt(o) + '</div></div>';
 };
 window.addEventListener("keydown", function(e){
  var h = (location.hash || "").slice(1).split("/");
  if(h[0] !== "abenteuer" || h[1] !== "box" || document.querySelector(".modal,.gzoom") || /INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || "") || e.ctrlKey || e.metaKey || e.altKey) return;
  if(e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
  var K = keys(), i = K.indexOf(h[2] || (ST.ls || {}).box || K[0]), n = K[i + (e.key === "ArrowDown" ? 1 : -1)];
  if(n){ go("abenteuer/box/" + n); } e.preventDefault(); e.stopImmediatePropagation();
 }, true);
 MB_VERL.push({id:"box", t:"The Box of Shadows", de:"Die Schattenkiste", kurz:"Box of Shadows", von:"Alex K. Barton", q:"b", buch:"mb_z11", s:1, s2:103, ansicht:function(a){ return boxAnsicht(a); }});
 CULT.QN.b = "Box";
})();
