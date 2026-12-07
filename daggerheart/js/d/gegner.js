/* Daggerheart – Etappe D: Ansichten #ge/gegner und #ge/umgebungen */
"use strict";
(function(){
var F = DD.F = {gegner:{typ:{}, q:""}, umgebungen:{typ:{}, q:""}};

function chips(liste, f){
  return liste.map(function(t){ return '<button class="dchip' + (f.typ[t] ? " an" : "") + '" data-typ="' + esc(t) + '">' + esc(t) + "</button>"; }).join("");
}
function lay(inner, zuFold){ return inner; }

DH.view("ge/gegner", function(args){
  var all = window.DH_GEGNER || [], cur = args[0] ? "ge/gegner/" + args[0] : "", f = F.gegner;
  var gr = [1,2,3,4].map(function(r){
    var l = all.filter(function(g){ return g.r === r; });
    return {rk:"Rang " + r, sub:DD.RANG[r], id:"dg-r" + r, items:l.map(function(g){ return {h:"ge/gegner/" + g.i, t:g.n}; })};
  });
  var h = '<div class="dly beg' + (DD.istZu() ? " zu" : "") + '" data-v="gegner">' + DD.baumHTML(gr, cur) + DD.foldBtn + '<div class="dmain" data-bereich="gegner"><h2 class="dh">Gegner</h2>';
  h += '<div class="dtop"><input class="sf" type="search" placeholder="Suchen …" aria-label="Gegner suchen" value="' + esc(f.q) + '">' + chips(DD.TYPEN, f) + '<span class="dcnt"></span></div>';
  [1,2,3,4].forEach(function(r){
    h += '<h3 class="drh" id="dg-r' + r + '">Rang ' + r + "<small>" + DD.RANG[r] + "</small></h3>";
    all.filter(function(g){ return g.r === r; }).forEach(function(g){
      h += '<div class="dgr" id="dg-' + esc(g.i) + '" data-id="' + esc(g.i) + '" data-t="' + esc(g.t) + '" data-s="' + esc((g.n + " " + g.en + " " + g.t).toLowerCase()) + '">' + DD.zeileHTML(g) + DD.blockHTML(g) + "</div>";
    });
  });
  h += '</div><aside class="dbeg-sp">' + DD.Beg.hostHTML() + "</aside></div>";
  return h;
});

DH.view("ge/umgebungen", function(args){
  var all = window.DH_UMG || [], cur = args[0] ? "ge/umgebungen/" + args[0] : "", f = F.umgebungen;
  var gr = [1,2,3,4].map(function(r){
    var l = all.filter(function(g){ return g.r === r; });
    return {rk:"Rang " + r, sub:DD.RANG[r], id:"du-r" + r, items:l.map(function(g){ return {h:"ge/umgebungen/" + g.i, t:g.n}; })};
  });
  var h = '<div class="dly beg' + (DD.istZu() ? " zu" : "") + '" data-v="umgebungen">' + DD.baumHTML(gr, cur) + DD.foldBtn + '<div class="dmain dumg" data-bereich="umgebungen"><h2 class="dh">Umgebungen</h2>';
  h += '<div class="dtop"><input class="sf" type="search" placeholder="Suchen …" aria-label="Umgebungen suchen" value="' + esc(f.q) + '">' + chips(DD.UTYPEN, f) + '<span class="dcnt"></span></div>';
  [1,2,3,4].forEach(function(r){
    var l = all.filter(function(g){ return g.r === r; }); if(!l.length) return;
    h += '<h3 class="drh" id="du-r' + r + '">Rang ' + r + "<small>" + DD.RANG[r] + "</small></h3>";
    l.forEach(function(g){
      h += '<div class="dgr" id="du-' + esc(g.i) + '" data-id="' + esc(g.i) + '" data-t="' + esc(g.t) + '" data-s="' + esc((g.n + " " + g.en + " " + g.t + " " + g.m).toLowerCase()) + '">' + DD.umgZeileHTML(g) + DD.umgBlockHTML(g) + "</div>";
    });
  });
  h += '</div><aside class="dbeg-sp">' + DD.Beg.hostHTML() + "</aside></div>";
  return h;
});

/* Filter per DOM, damit Begegnung und Markierungen erhalten bleiben */
function filtern(){
  var v = document.querySelector('.dly[data-v="gegner"],.dly[data-v="umgebungen"]'); if(!v) return;
  var f = F[v.getAttribute("data-v")], q = f.q.trim().toLowerCase(), any = Object.keys(f.typ).some(function(k){ return f.typ[k]; });
  var n = 0, ges = 0;
  v.querySelectorAll(".dgr").forEach(function(d){
    var ok = (!any || f.typ[d.getAttribute("data-t")]) && (!q || d.getAttribute("data-s").indexOf(q) >= 0);
    d.classList.toggle("weg", !ok); ges++; if(ok) n++;
  });
  v.querySelectorAll(".drh").forEach(function(h){
    var nx = h.nextElementSibling, vis = false;
    while(nx && !nx.classList.contains("drh")){ if(nx.classList.contains("dgr") && !nx.classList.contains("weg")) vis = true; nx = nx.nextElementSibling; }
    h.style.display = vis ? "" : "none";
  });
  v.querySelectorAll(".nl a[data-nl]").forEach(function(a){
    var id = a.getAttribute("data-nl").split("/")[2], d = document.getElementById((v.getAttribute("data-v") === "gegner" ? "dg-" : "du-") + id);
    a.style.display = d && d.classList.contains("weg") ? "none" : "";
  });
  var c = v.querySelector(".dcnt"); if(c) c.textContent = (any || q) ? n + " von " + ges : ges + (v.getAttribute("data-v") === "gegner" ? " Gegner" : " Umgebungen");
}
document.addEventListener("click", function(e){
  var c = e.target.closest && e.target.closest(".dchip[data-typ]"); if(!c) return;
  var v = c.closest(".dly[data-v]"), f = F[v.getAttribute("data-v")], t = c.getAttribute("data-typ");
  f.typ[t] = !f.typ[t]; c.classList.toggle("an", f.typ[t]); filtern();
});
document.addEventListener("input", function(e){
  var s = e.target.closest && e.target.closest(".dtop .sf"); if(!s) return;
  F[s.closest(".dly[data-v]").getAttribute("data-v")].q = s.value; filtern();
});

/* nach dem Rendern: Filter anwenden, Zielgegner öffnen und hinscrollen */
DD.nachGegner = function(){
  var v = document.querySelector('.dly[data-v="gegner"],.dly[data-v="umgebungen"]'); if(!v) return;
  filtern();
  var r = (location.hash || "").slice(1).split("/").map(decodeURIComponent), id = r[2];
  if(id){
    var d = document.getElementById((v.getAttribute("data-v") === "gegner" ? "dg-" : "du-") + id);
    if(d){ d.classList.remove("weg"); d.classList.add("off"); var h = d.previousElementSibling; setTimeout(function(){ d.scrollIntoView({block:"start"}); }, 30); setTimeout(function(){ d.scrollIntoView({block:"start"}); }, 450); }
  }
};
})();
