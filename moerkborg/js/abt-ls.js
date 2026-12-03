/* Leitstand für Cult-Szenarien (Karte links mit Ortsmarken, rechts der gewählte Ort). Daten: MB_LS[id]. Routen: #abenteuer/<id>/<schlüssel> */
(function(){
 "use strict";
 function mdt(s){ return md(s).replace(/&lt;sc&gt;(.*?)&lt;\/sc&gt;/g, '<span class="sk">$1</span>'); }
 function keys(L){ return L.eintraege.map(function(e){ return e.k; }); }
 function pg(L, p){ return p ? pgl(p, 0, L.buch) : ""; }
 function kreatur(k){
  return '<div class="tc-kr"><h6>' + mdt(k.t) + '</h6>' + (k.d ? '<div class="gr">' + mdt(k.d) + '</div>' : "") + (k.w ? '<ul>' + k.w.map(function(x){ return '<li>' + mdt(x) + '</li>'; }).join("") + '</ul>' : "") + '</div>';
 }
 function tabelle(t){
  return '<h4 class="ls-th">' + mdt(t.t) + (t.w ? ' <i>(' + t.w + ')</i>' : "") + '</h4>' + (t.x ? '<p class="ls-p">' + mdt(t.x) + '</p>' : "") +
   '<ol class="tc-tab">' + t.l.map(function(x){ var m = /^([\d–]+)\|(.*)$/.exec(x); return '<li onclick="this.classList.toggle(\'on\')"' + (m ? ' data-n="' + m[1] + '"' : "") + '>' + mdt(m ? m[2] : x) + '</li>'; }).join("") + '</ol>';
 }
 function eintrag(L, e){
  var h = '<h2 class="tc-h">' + (e.kick ? '<span class="ls-kick">' + esc(e.kick) + '</span>' : "") + esc(e.t) + pg(L, e.p) + '</h2>';
  if(e.st) h += '<p class="tc-st">' + mdt(e.st) + '</p>';
  if(e.st || e.x) h += '<hr class="tc-dots">';
  if(e.text) h += '<div class="ls-text">' + e.text.map(function(p){ return '<p>' + mdt(p) + '</p>'; }).join("") + '</div>';
  var gift = L.gift && (ST.ls || {}).gift;
  function li(x){ return /^→ /.test(x) ? '<li class="ls-sub">' + mdt(x.slice(2)) + '</li>' : '<li>' + mdt(x) + '</li>'; }
  if(e.x) h += '<ul class="tc-ul">' + e.x.map(li).join("") + '</ul>';
  if(gift && e.ev) h += '<div class="ls-ev">' + e.ev.map(function(x){ return '<p><b>◆</b> ' + mdt(x) + '</p>'; }).join("") + '</div>';
  (e.bl || []).forEach(function(b){ h += '<h4 class="ls-th">' + mdt(b.t) + '</h4>' + (b.x || []).map(function(p){ return '<p class="ls-p">' + mdt(p) + '</p>'; }).join("") + (b.tab ? tabelle(b.tab) : ""); });
  (e.tab || []).forEach(function(t){ h += tabelle(t); });
  var side = e.krgrid ? "" : (e.kr || []).map(kreatur).join("");
  if(e.krgrid) h += '<div class="ls-krg">' + e.kr.map(kreatur).join("") + '</div>';
  return '<div class="tc-raum' + (side ? "" : " voll") + '"><div class="tc-main">' + h + '</div>' + (side ? '<div class="tc-side">' + side + '</div>' : "") + '</div>';
 }

 window.lsEintrag = eintrag;
 window.lsAnsicht = function(L, a){
  var K = keys(L), k = a[0] || (ST.ls || {})[L.id] || K[0]; if(K.indexOf(k) < 0) k = K[0];
  ST.ls = ST.ls || {}; if(ST.ls[L.id] !== k){ ST.ls[L.id] = k; save(); }
  var e = L.eintraege[K.indexOf(k)];
  var gift = L.gift && (ST.ls || {}).gift;
  var mk = L.marken.map(function(m){ return m.html ? '<div class="' + (m.cls || "") + '" style="left:' + m.x + '%;top:' + m.y + '%">' + m.html + '</div>' : m.hex ? '<span class="ls-hex" style="left:' + m.x + '%;top:' + m.y + '%">◆</span>' : m.txt ? '<span class="ls-txt" style="left:' + m.x + '%;top:' + m.y + '%;' + (m.st || "") + '">' + esc(m.t) + '</span>' : '<span class="gl' + (m.k === k ? " on" : "") + '" style="left:' + m.x + '%;top:' + m.y + '%" onclick="go(\'abenteuer/' + L.id + '/' + m.k + '\')">' + (m.n ? '<i>' + m.n + '</i>' : "") + esc(m.t).replace("|", "<br>") + '</span>'; }).join("");
  var nav = '<div class="tc-nav">' + L.eintraege.map(function(x){ return '<button class="' + (x.k === k ? "on" : "") + '" onclick="go(\'abenteuer/' + L.id + '/' + x.k + '\')">' + (x.n ? '<b>' + x.n + '</b>' : "") + esc(x.nav || x.t) + '</button>'; }).join("") + '</div>';
  return '<div class="tc-g ls-g ls-' + L.id + ' nomas"><div class="tc-l"><div class="tc-kopf"><div><b>' + esc(L.t) + '</b><i>' + esc(L.de) + (L.von ? ' · ' + esc(L.von) : "") + '</i></div></div>' +
   '<div class="tc-karte ls-karte" style="aspect-ratio:' + L.ratio + '"><img src="' + IMG(L.karte) + '" alt="">' + mk + '</div>' + nav + '</div><div class="tc-r">' + (L.gift ? '<button class="ls-gift' + (gift ? " an" : "") + '" onclick="ST.ls=ST.ls||{};ST.ls.gift=!ST.ls.gift;save();go(\'abenteuer/' + L.id + '/' + k + '\')">◆ ' + esc(L.gift) + ': ' + (gift ? "an" : "aus") + '</button>' : "") + eintrag(L, e) + '</div></div>';
 };
 window.addEventListener("keydown", function(e){
  var h = (location.hash || "").slice(1).split("/"), L = window.MB_LS && MB_LS[h[1]];
  if(h[0] !== "abenteuer" || !L || document.querySelector(".modal,.gzoom") || /INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || "") || e.ctrlKey || e.metaKey || e.altKey) return;
  if(e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
  var K = keys(L), i = K.indexOf(h[2] || (ST.ls || {})[L.id] || K[0]), n = K[i + (e.key === "ArrowDown" ? 1 : -1)];
  if(n){ go("abenteuer/" + L.id + "/" + n); } e.preventDefault(); e.stopImmediatePropagation();
 }, true);
})();
