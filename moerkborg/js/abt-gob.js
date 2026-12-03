/* Goblin Grinder – Leitstand: Mühlenturm links (runde Stockwerk-Pläne), Raum in der Mitte, rechts Notiz, Goblin-Zähler, Figuren. Routen: #abenteuer/goblin/<schlüssel> */
(function(){
 "use strict";
 var G = window.MB_GOB;
 function mdt(s){ return md(s); }
 function keys(){ return G.eintraege.map(function(e){ return e.k; }); }
 window.MB_LS = window.MB_LS || {}; MB_LS.goblin = { id:"goblin", buch:G.buch, eintraege:G.eintraege };
 window.gobZaehler = function(i){ ST.gob = (ST.gob === i + 1) ? i : i + 1; save(); go("abenteuer/goblin/" + (ST.ls && ST.ls.goblin || "einstieg")); };
 window.gobAnsicht = function(a){
  var K = keys(), k = a[0] || (ST.ls || {}).goblin || K[0]; if(K.indexOf(k) < 0) k = K[0];
  ST.ls = ST.ls || {}; if(ST.ls.goblin !== k){ ST.ls.goblin = k; save(); }
  var e = G.eintraege[K.indexOf(k)];
  var turm = G.turm.map(function(s){
   var on = k === s.k || k === s.k2;
   var zonen = s.k2 ? '<i class="gb-z o" onclick="go(\'abenteuer/goblin/' + s.k2 + '\')" data-tip="1b Kanonenkugel"></i><i class="gb-z u" onclick="go(\'abenteuer/goblin/' + s.k + '\')" data-tip="1a Barrikade"></i>' : '<i class="gb-z a" onclick="go(\'abenteuer/goblin/' + s.k + '\')"></i>';
   return '<div class="gb-st' + (on ? " on" : "") + '"><img src="' + IMG("abt/" + s.img) + '" alt="">' + zonen + '<span>' + esc(s.t) + '</span></div>';
  }).join("");
  var kn = '<div class="gb-kn">' + [["einstieg","Einstieg"],["figuren","Figuren"],["laden","Apotheke"],["muehle","Mühle"]].map(function(x){ return '<button class="' + (k === x[0] ? "on" : "") + '" onclick="go(\'abenteuer/goblin/' + x[0] + '\')">' + x[1] + '</button>'; }).join("") + '</div>';
  var z = ""; for(var i = 0; i < 10; i++) z += '<i class="' + (i < (ST.gob || 0) ? "x" : "") + '" onclick="gobZaehler(' + i + ')"></i>';
  var fig = G.figuren.map(function(f){ return '<div class="gb-np"><b>' + esc(f.t) + '</b><em>' + esc(f.d) + '</em><div class="w">' + mdt(f.w) + '</div>' + (f.x ? '<p>' + mdt(f.x) + '</p>' : "") + '</div>'; }).join("");
  return '<div class="gb-g nomas"><div class="gb-l"><h3>Die verfallene Mühle</h3>' + kn + turm + '</div><div class="gb-m">' + lsEintrag(MB_LS.goblin, e) + '</div>' +
   '<div class="gb-r"><div class="gb-note"><small>NOTIZ</small>' + mdt(G.note) + '</div><h4>Neue Goblins</h4><div class="gb-ctr">' + z + '</div><h4>Figuren</h4>' + fig + '</div></div>';
 };
 window.addEventListener("keydown", function(e){
  var h = (location.hash || "").slice(1).split("/");
  if(h[0] !== "abenteuer" || h[1] !== "goblin" || document.querySelector(".modal,.gzoom") || /INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || "") || e.ctrlKey || e.metaKey || e.altKey) return;
  if(e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
  var K = keys(), i = K.indexOf(h[2] || (ST.ls || {}).goblin || K[0]), n = K[i + (e.key === "ArrowDown" ? 1 : -1)];
  if(n){ go("abenteuer/goblin/" + n); } e.preventDefault(); e.stopImmediatePropagation();
 }, true);
})();
