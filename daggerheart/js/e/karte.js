/* Daggerheart – Etappe E: Karte eines Kampagnenrahmens (#kr/<rahmen>/karte).
   Große Buchkarte + Ortsliste als Chips. Ein Chip lässt sich auf die Karte ziehen (oder: Chip anklicken, dann auf die Karte klicken)
   und wird dort zu einer benannten Markierung. Markierungen: ziehbar, Rechtsklick (oder langes Drücken) entfernt sie.
   Gespeichert je Rahmen in localStorage: dh_e_pins_<rahmen> = [{n, x, y}] (x/y in Prozent der Karte), dh_e_orte_<rahmen> = eigene Orte. */
(function(){
"use strict";
var DHE = window.DHE = window.DHE || {};
var ld = function(k, d){ return DHE.ld(k, d); }, sv = function(k, v){ DHE.sv(k, v); };

DHE.karteHTML = function(rid, D, R){
  var pins = ld("dh_e_pins_" + rid, []), eig = ld("dh_e_orte_" + rid, []);
  var orte = (D.orte || []).concat(eig);
  var chips = orte.map(function(o, i){
    var g = pins.some(function(p){ return p.n === o; });
    return '<span class="e-ort' + (g ? " gesetzt" : "") + '" data-n="' + esc(o) + '"' + (i >= (D.orte || []).length ? ' data-eig="1"' : "") + ' title="Auf die Karte ziehen oder anklicken und dann auf die Karte klicken">' + esc(o) + "</span>";
  }).join("");
  return '<h2>Karte ' + pgl(R.p) + '</h2><div class="e-kk" data-r="' + rid + '">' +
    '<div class="e-kmap"><img src="' + DHE.kartePfad(rid, "full") + '" alt="Karte von ' + esc(R.t) + '" draggable="false"><div class="e-pins"></div></div>' +
    '<aside class="e-korte"><h3>Orte</h3>' +
    
    '<div class="e-chipsk">' + chips + "</div>" +
    '<form class="e-neu"><input type="text" maxlength="40" placeholder="Eigener Ort …" aria-label="Eigener Ort"><button type="submit">Hinzufügen</button></form>' +
    '<button type="button" class="e-leer" data-k="leer">Alle Markierungen entfernen</button></aside></div>';
};

var drag = null, gewaehlt = null;

function kk(){ return document.querySelector(".e-kk"); }
function pinsRender(){
  var K = kk(); if(!K) return;
  var rid = K.getAttribute("data-r"), pins = ld("dh_e_pins_" + rid, []), P = K.querySelector(".e-pins");
  P.innerHTML = pins.map(function(p, i){
    return '<div class="e-pin" data-i="' + i + '" style="left:' + p.x + "%;top:" + p.y + '%"><i></i><span>' + esc(p.n) + "</span></div>";
  }).join("");
  K.querySelectorAll(".e-ort").forEach(function(c){
    c.classList.toggle("gesetzt", pins.some(function(p){ return p.n === c.getAttribute("data-n"); }));
  });
}
function setzen(name, cx, cy){
  var K = kk(); if(!K) return false;
  var M = K.querySelector(".e-kmap"), r = M.getBoundingClientRect();
  if(cx < r.left || cx > r.right || cy < r.top || cy > r.bottom) return false;
  var rid = K.getAttribute("data-r"), pins = ld("dh_e_pins_" + rid, []);
  pins = pins.filter(function(p){ return p.n !== name; });
  pins.push({n: name, x: +((cx - r.left) / r.width * 100).toFixed(2), y: +((cy - r.top) / r.height * 100).toFixed(2)});
  sv("dh_e_pins_" + rid, pins); pinsRender(); return true;
}
function geist(txt, x, y){
  var g = document.createElement("div"); g.className = "e-ghost"; g.textContent = txt; document.body.appendChild(g); pos(g, x, y); return g;
}
function pos(g, x, y){ g.style.left = x + "px"; g.style.top = y + "px"; }

document.addEventListener("pointerdown", function(e){
  var K = kk(); if(!K || e.button > 0) return;
  var t = e.target, c = t.closest && t.closest(".e-ort"), p = t.closest && t.closest(".e-pin");
  if(c){
    drag = {art: "chip", n: c.getAttribute("data-n"), x0: e.clientX, y0: e.clientY, ghost: null, el: c};
  } else if(p){
    var M = K.querySelector(".e-kmap");
    drag = {art: "pin", i: parseInt(p.getAttribute("data-i"), 10), el: p, r: M.getBoundingClientRect(), moved: false, x0: e.clientX, y0: e.clientY, lang: null};
    if(e.pointerType === "touch") drag.lang = setTimeout(function(){ if(drag && drag.art === "pin" && !drag.moved){ pinWeg(drag.i); drag = null; } }, 700);
    try{ p.setPointerCapture(e.pointerId); }catch(x){}
    e.preventDefault();
  }
});
document.addEventListener("pointermove", function(e){
  if(!drag) return;
  var dx = e.clientX - drag.x0, dy = e.clientY - drag.y0, weit = dx * dx + dy * dy > 25;
  if(drag.art === "chip"){
    if(!drag.ghost && weit){ drag.ghost = geist(drag.n, e.clientX, e.clientY); document.body.classList.add("e-zieht"); }
    if(drag.ghost){ pos(drag.ghost, e.clientX, e.clientY); e.preventDefault(); }
  } else if(drag.art === "pin" && weit){
    drag.moved = true; if(drag.lang){ clearTimeout(drag.lang); drag.lang = null; }
    var r = drag.r, x = Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100)), y = Math.max(0, Math.min(100, (e.clientY - r.top) / r.height * 100));
    drag.el.style.left = x + "%"; drag.el.style.top = y + "%"; drag.x = x; drag.y = y;
  }
}, {passive: false});
document.addEventListener("pointerup", function(e){
  if(!drag) return;
  var d = drag; drag = null;
  if(d.lang) clearTimeout(d.lang);
  document.body.classList.remove("e-zieht");
  if(d.art === "chip"){
    if(d.ghost){ d.ghost.remove(); setzen(d.n, e.clientX, e.clientY); }
    else { /* Klick: auswählen / abwählen; bereits gesetzt → Markierung blinken lassen */
      if(d.el.classList.contains("gesetzt")){ blink(d.n); return; }
      var an = gewaehlt === d.n; auswahl(an ? null : d.n);
    }
  } else if(d.art === "pin" && d.moved){
    var K = kk(), rid = K.getAttribute("data-r"), pins = ld("dh_e_pins_" + rid, []);
    if(pins[d.i]){ pins[d.i].x = +d.x.toFixed(2); pins[d.i].y = +d.y.toFixed(2); sv("dh_e_pins_" + rid, pins); }
  }
});
document.addEventListener("pointercancel", function(){ if(drag && drag.ghost) drag.ghost.remove(); if(drag && drag.lang) clearTimeout(drag.lang); document.body.classList.remove("e-zieht"); drag = null; });
function auswahl(n){
  gewaehlt = n;
  document.querySelectorAll(".e-ort").forEach(function(c){ c.classList.toggle("an", n !== null && c.getAttribute("data-n") === n); });
  var M = document.querySelector(".e-kmap"); if(M) M.classList.toggle("ziel", n !== null);
}
function blink(n){
  document.querySelectorAll(".e-pin").forEach(function(p){ if(p.textContent === n){ p.classList.add("blink"); setTimeout(function(){ p.classList.remove("blink"); }, 1400); p.scrollIntoView({block: "center", behavior: "smooth"}); } });
}
function pinWeg(i){
  var K = kk(); if(!K) return; var rid = K.getAttribute("data-r"), pins = ld("dh_e_pins_" + rid, []);
  pins.splice(i, 1); sv("dh_e_pins_" + rid, pins); pinsRender();
}
document.addEventListener("click", function(e){
  var t = e.target;
  if(gewaehlt && t.closest && t.closest(".e-kmap") && !t.closest(".e-pin")){ if(setzen(gewaehlt, e.clientX, e.clientY)) auswahl(null); return; }
  if(t.matches && t.matches(".e-leer")){
    var K = kk(); if(K && confirm("Alle Markierungen dieser Karte entfernen?")){ sv("dh_e_pins_" + K.getAttribute("data-r"), []); pinsRender(); }
  }
});
document.addEventListener("contextmenu", function(e){
  var p = e.target.closest && e.target.closest(".e-pin"); if(!p) return;
  e.preventDefault(); pinWeg(parseInt(p.getAttribute("data-i"), 10));
});
document.addEventListener("submit", function(e){
  var f = e.target; if(!f.matches || !f.matches(".e-neu")) return; e.preventDefault();
  var inp = f.querySelector("input"), n = inp.value.trim(), K = kk(); if(!n || !K) return;
  var rid = K.getAttribute("data-r"), D = DHE.daten(rid), eig = ld("dh_e_orte_" + rid, []);
  if((D.orte || []).concat(eig).indexOf(n) < 0){ eig.push(n); sv("dh_e_orte_" + rid, eig); }
  var C = K.querySelector(".e-chipsk"), s = document.createElement("span");
  if(!C.querySelector('.e-ort[data-n="' + n.replace(/"/g, '\\"') + '"]')){ s.className = "e-ort"; s.setAttribute("data-n", n); s.setAttribute("data-eig", "1"); s.textContent = n; C.appendChild(s); }
  inp.value = "";
});
/* nach jedem Rendern der Karte: Markierungen zeichnen */
DHE.karteInit = function(){ gewaehlt = null; pinsRender(); };
})();
