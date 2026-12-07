/* Daggerheart – Etappe D: Kampfleitfaden, Gegnertypen, Improvisieren */
"use strict";
(function(){
function ps(arr){ return arr.map(function(t){ return "<p>" + md(t) + "</p>"; }).join(""); }
function absatz(t){ return String(t).split(/\n\n/).map(function(x){ return "<p>" + md(x) + "</p>"; }).join(""); }
function pk(p){ return p ? pgl(p) : ""; }

/* ---------- Kampfleitfaden ---------- */
var KEY = "dh_d_kampf_v1";
function ks(){ var s = DD.load(KEY, null) || {}; if(!s.sc) s.sc = 4; if(!s.adj) s.adj = []; if(!s.k) s.k = {}; return s; }
function calcHTML(){
  var K = window.DH_KAMPF, s = ks(), basis = 3 * s.sc + 2, adj = 0, ausg = 0;
  K.anp.forEach(function(a, i){ if(s.adj[i]) adj += a[1]; });
  var pts = basis + adj;
  var h = '<div><h3>Spielende Gruppe</h3><div class="anz"><button class="sm" data-kc="sm" aria-label="Weniger SC">−</button><b>' + s.sc + '</b><button class="sm" data-kc="sp" aria-label="Mehr SC">+</button><span>SC im Kampf</span></div>';
  h += '<div class="erg">' + pts + '<small>Kampfpunkte</small></div><div class="fo">(3 × ' + s.sc + ") + 2 = " + basis + (adj ? (adj > 0 ? " + " : " − ") + Math.abs(adj) : "") + "</div>";
  h += "<h3>Anpassungen</h3>" + K.anp.map(function(a, i){ return '<label><input type="checkbox" data-kc="adj" data-i="' + i + '"' + (s.adj[i] ? " checked" : "") + "><span>" + esc(a[0]) + "</span></label>"; }).join("") + "</div>";
  h += "<div><h3>Gegner nach Kosten</h3>";
  K.kosten.forEach(function(k, i){
    var n = s.k[k[0]] || 0, sum = n * k[2]; ausg += sum;
    h += '<div class="zeile2"><span class="t">' + esc(k[0]) + "<small>" + esc(k[1]) + '</small></span><button class="sm" data-kc="km" data-n="' + esc(k[0]) + '" aria-label="Weniger">−</button><span class="zn">' + n + '</span><button class="sm" data-kc="kp" data-n="' + esc(k[0]) + '" aria-label="Mehr">+</button><span class="k">' + sum + "</span></div>";
  });
  var rest = pts - ausg;
  h += '<div class="rest"><span>Ausgegeben ' + ausg + " von " + pts + "</span><b" + (rest < 0 ? ' class="neg"' : "") + ">Übrig " + rest + "</b></div></div>";
  return h;
}
DH.view("ge/kampfleitfaden", function(){
  var K = window.DH_KAMPF;
  var h = '<div class="dly ohne"><div class="dmain dpage"><h2 class="dh">Kampfleitfaden' + pk(K.p) + "</h2><div class=\"dsec\">" + ps(K.ein) + "</div>";
  h += '<div class="dcalc" id="dcalc">' + calcHTML() + "</div>";
  h += '<div class="dsec"><div class="dcz">' + md(K.hinweis) + "</div><div class=\"dcz\">" + md(K.tipp) + "</div>";
  h += "<h3>Beispiel</h3><div class=\"dbsp\">" + ps(K.bspT) + "</div></div></div></div>";
  return h;
});
document.addEventListener("click", function(e){
  var el = e.target.closest && e.target.closest("[data-kc]"); if(!el || !el.closest("#dcalc")) return;
  var a = el.getAttribute("data-kc"), s = ks();
  if(a === "sm") s.sc = Math.max(1, s.sc - 1); else if(a === "sp") s.sc = Math.min(12, s.sc + 1);
  else if(a === "kp"){ var n = el.getAttribute("data-n"); s.k[n] = (s.k[n] || 0) + 1; }
  else if(a === "km"){ var m = el.getAttribute("data-n"); s.k[m] = Math.max(0, (s.k[m] || 0) - 1); }
  else if(a === "adj"){ s.adj[+el.getAttribute("data-i")] = el.checked; }
  DD.save(KEY, s);
  if(a !== "adj") document.getElementById("dcalc").innerHTML = calcHTML(); else document.getElementById("dcalc").innerHTML = calcHTML();
});

/* ---------- Gegnertypen ---------- */
function typKarte(t){
  var h = '<section class="dtyp" id="dt-' + t.id + '"><h2>' + esc(t.n) + pk(t.p) + "</h2>";
  h += '<p class="ein">' + md(t.ein) + "</p>" + absatz(t.mech);
  var g = DD.byId(t.arch.ref);
  h += "<h3>Beispiel: " + esc(g ? g.n : t.arch.ref) + "</h3><p>" + md(t.arch.t) + "</p>";
  if(g) h += DD.blockHTML(g, {frei:true});
  if(t.arch.extra) h += "<p>" + md(t.arch.extra) + "</p>";
  h += "<h3>" + esc(t.eigen.t) + "</h3><p>" + md(t.eigen.x) + "</p>";
  var bl = (window.DH_TYPBL || {})[t.selbst.bl];
  h += '<h3 class="bs">Selbst erschaffen' + (bl ? ": " + esc(bl.n) : "") + "</h3><p>" + md(t.selbst.x) + "</p><ul>" + t.selbst.pk.map(function(x){ return "<li>" + md(x) + "</li>"; }).join("") + "</ul><p>" + md(t.selbst.s) + "</p>";
  if(bl) h += DD.blockHTML(bl, {frei:true});
  return h + "</section>";
}
DH.view("ge/typen", function(args){
  var A = window.DH_TYPEN_ALLG, T = window.DH_TYPEN, cur = args[0] ? "ge/typen/" + args[0] : "";
  var gr = [{rk:"Allgemein", open:1, id:"dt-a0", items:A.map(function(a, i){ return {h:"ge/typen/a" + i, t:a.h}; })}, {rk:"Die Typen", open:1, id:"dt-" + T[0].id, items:T.map(function(t){ return {h:"ge/typen/" + t.id, t:t.n}; })}];
  var h = '<div class="dly' + (DD.istZu() ? " zu" : "") + '" data-v="typen">' + DD.baumHTML(gr, cur) + DD.foldBtn + '<div class="dmain dpage">';
  A.forEach(function(a, i){
    h += '<section class="dsec" id="dt-a' + i + '"><h2>' + esc(a.h) + pk(a.p) + "</h2>" + a.ps.map(function(t){ return "<p>" + md(t) + "</p>"; }).join("") + "</section>";
  });
  T.forEach(function(t){ h += typKarte(t); });
  return h + "</div></div>";
});
DD.nachTypen = function(){
  var r = (location.hash || "").slice(1).split("/"); if(r[0] !== "ge" || r[1] !== "typen" || !r[2]) return;
  var el = document.getElementById("dt-" + r[2]); if(el){ setTimeout(function(){ el.scrollIntoView({block:"start"}); }, 30); setTimeout(function(){ el.scrollIntoView({block:"start"}); }, 450); }
};

/* ---------- Improvisieren ---------- */
DH.view("ge/improvisieren", function(){
  var I = window.DH_IMPRO, t = I.tab;
  var h = '<div class="dly ohne"><div class="dmain dpage"><h2 class="dh">Gegner improvisieren' + pk(I.p) + '</h2><div class="dsec">' + ps(I.ein) + "</div>";
  h += '<div class="dsec"><h3>' + esc(t.t) + '</h3><table class="dtab"><tr>' + t.kopf.map(function(k){ return "<th>" + esc(k) + "</th>"; }).join("") + "</tr>" + t.zeilen.map(function(z){ return "<tr>" + z.map(function(c){ return "<td>" + esc(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</table></div>";
  I.ab.forEach(function(a){ h += '<div class="dsec"><h3>' + esc(a.h) + "</h3>" + ps(a.ps) + "</div>"; });
  return h + "</div></div>";
});
})();
