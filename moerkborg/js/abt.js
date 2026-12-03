/* MÖRK BORG – Abenteuer-Reiter: Unterleiste mit allen Abenteuern + Originalseiten-Nachbau der Kurz-Verliese.
   Daten: js/data/abt-<id>.js → MB_VERL.push({id, t, de, kurz, s, W, H, bild, bl:[Block…]})
   Block: {x, y, w, h (pt auf der Doppelseite), f: Schrift (mono|grot|brush|frak|lese|typ|dirt|magu|hand), fs: pt, c: Farbe, rot: Grad,
           a: Ausrichtung, k: Überschrift, ks: Stil der Überschrift, nr: Raumnummer, t: [Absätze; „• “ = Aufzählung, „1. “ = Nummer], html: fertiges HTML, z: Lupenhintergrund} */
var MB_VERL = window.MB_VERL || [];
(function(){
 "use strict";
 var ALT = VIEWS.abenteuer;   /* Rotblack Sludge (Grundbuch) */
 function abt(id){ return MB_VERL.filter(function(a){ return a.id === id; })[0]; }
 function liste(){ return [{id:"rotblack", kurz:"Rotblack Sludge"}].concat(MB_VERL.filter(function(a){ return !a.versteckt; })).concat(window.MB_ABT_SPAETER || []); }
 window.abtSub = function(cur){
  return '<nav class="sub abt-sub">' + liste().map(function(a){
   return '<button class="' + (a.id === cur ? "on" : "") + (a.bau ? " grau" : "") + '"' + (a.bau ? " disabled" : ' onclick="go(\'abenteuer/' + a.id + '\')"') + '>' + esc(a.kurz || a.t) + (a.q && window.CULT ? CULT.qz(a.q) : "") + '</button>';
  }).join("") + '</nav>';
 };
 function mdl(s){ return md(s).replace(/&lt;(\/?)(u|span|sc|br|i|b|small)([^&]*)&gt;/g, function(m, sl, t, r){ return "<" + sl + (t === "sc" ? "span" : t) + (t === "sc" && !sl ? ' class="ab-sc"' : r.replace(/&quot;/g, '"')) + ">"; }); }
 function block(b, A, i){
  var W = A.W, H = A.H;
  if(b.bar){ var q = b.bar, ob = b.ob != null ? b.ob : (b.fs || 16) * .5; var bw = b.bw || 1; b = Object.assign({}, b, {x:q[0] - q[2] / 2, y:q[1] - q[3] / 2 - ob, w:q[2] * bw, h:q[3] + ob - (b.ub != null ? b.ub : 1.5), rot:q[4] || 0, kl:"bar"}); }
  if(A.bb && b.rot && !b.nobb && b.kl !== "bar"){ var sn = Math.abs(Math.sin(b.rot * Math.PI / 180)) * b.w; b = Object.assign({}, b, {y:b.rot < 0 ? b.y + sn : b.y, h:Math.max(b.h - sn, b.h * .5)}); }
  var st = "left:" + (b.x / W * 100).toFixed(3) + "%;top:" + (b.y / H * 100).toFixed(3) + "%;width:" + (b.w / W * 100).toFixed(3) + "%;--hh:" + (b.h / W * 100).toFixed(3) + "cqw;--fs:" + (b.fs || 8) + ";" + (b.c ? "color:" + b.c + ";" : "") + (b.rot ? "--rot:" + b.rot + "deg;" : "") + (b.a ? "text-align:" + b.a + ";" : "") + (b.z ? "--zb:" + b.z + ";" : "") + (b.lh ? "line-height:" + b.lh + ";" : "");
  var cls = "ab-b f-" + (b.f || "mono") + (b.x + b.w / 2 > W * .62 ? " re" : "") + (b.y > H * .62 ? " un" : "") + (b.rot ? " rot" : "") + (b.frei ? " frei" : "") + (b.nw ? " nw" : "") + (b.kl ? " " + b.kl : "");
  var h = "";
  if(b.k) h += '<div class="ab-k ' + (b.ks || A.ks || "") + '">' + (b.nr ? '<i class="ab-nr">' + b.nr + '</i>' : "") + mdl(b.k) + (b.p ? pgl(b.p, 0, A.buch) : "") + '</div>';
  if(b.html) h += b.kl === "bar" ? "<span>" + b.html + "</span>" : b.html;
  if(b.t) h += b.t.map(function(t){
   if(/^• /.test(t)) return '<p class="li">' + mdl(t.slice(2)) + '</p>';
   if(/^\d+(–\d+)?\. /.test(t)){ var m = /^(\S+) (.*)$/.exec(t); return '<p class="nu"><b>' + m[1] + '</b> ' + mdl(m[2]) + '</p>'; }
   return '<p>' + mdl(t) + '</p>';
  }).join("");
  return '<div class="' + cls + '" style="' + st + '" data-i="' + i + '">' + h + '</div>';
 }
 function seite(A){
  var titel = '<div class="ab-tt"><span>' + esc(A.de) + '</span>' + (A.von ? '<i>' + esc(A.von) + '</i>' : "") + pgl(A.s, "S. " + A.s + (A.s2 ? "–" + A.s2 : ""), A.buch) + '</div>';
  return '<div class="ab-w nomas ab-' + A.id + '">' + titel + '<div class="ab-sp" style="aspect-ratio:' + A.W + '/' + A.H + ';background-image:url(' + IMG(A.bild) + ')">' + A.bl.map(function(b, i){ return block(b, A, i); }).join("") + '</div></div>';
 }
 /* Text in den Originalkasten einpassen: Schrift stufenweise verkleinern */
 function einpassen(){
  document.querySelectorAll(".ab-sp .ab-b:not(.frei)").forEach(function(el){
   var k = 1; el.style.setProperty("--k", 1); el.style.height = "var(--hh)";
   var soll = el.clientHeight;
   var bar = el.classList.contains("bar");
   while(((!bar && el.scrollHeight > soll + 1) || el.scrollWidth > el.clientWidth + 1) && k > .5){ k -= .03; el.style.setProperty("--k", k.toFixed(2)); }
   el.style.height = el.classList.contains("bar") ? "var(--hh)" : "";
  });
 }
 window.abtEinpassen = einpassen;
 var t0; window.addEventListener("resize", function(){ clearTimeout(t0); t0 = setTimeout(function(){ if(document.querySelector(".ab-sp")) einpassen(); }, 120); });
 VIEWS.abenteuer = function(a){
  var id = a[0];
  if(!id && ST.abt && ST.abt !== "rotblack" && abt(ST.abt)) id = ST.abt;
  var A = abt(id);
  if(A){ if(ST.abt !== A.id){ ST.abt = A.id; save(); } window.MB_BOOK = A.buch || window.MB_BOOK; setTimeout(einpassen, 0); return abtSub(A.id) + (A.ansicht ? A.ansicht(a.slice(1), A) : seite(A)); }
  if(id === "rotblack"){ if(ST.abt !== "rotblack"){ ST.abt = "rotblack"; save(); } return abtSub("rotblack") + ALT(a.slice(1)); }
  return abtSub("rotblack") + ALT(a);
 };
})();
