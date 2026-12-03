/* DEMON DOG – Spielleiter-Tafel. Hash-Routing: #start · #erschaffung[/<id>] · #barone[/<id>] · #regeln[/<id>] · #bestiarium[/<gruppe>[/<id>]] · #baneshire[/<id>] · #tabellen[/<id>] · #bogen */
"use strict";
var APP = document.getElementById("app");
function esc(s){ return String(s == null ? "" : s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
function md(s){ return esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\n/g, "<br>"); }
function IMG(p){ return "img/" + p + ".webp"; }
var ST = {};
try{ ST = JSON.parse(localStorage.getItem("dd_state_v1") || "{}") || {}; }catch(e){ ST = {}; }
function save(){ try{ localStorage.setItem("dd_state_v1", JSON.stringify(ST)); }catch(e){} }
function go(h){ if(location.hash === "#" + h) render(); else location.hash = h; }
function openBook(id, p){ try{ BV.open(id || "dd_core", p || 1); }catch(e){} }
function pgl(p){ return p ? '<span class="pg" onclick="event.stopPropagation();openBook(null,' + p + ')">S. ' + p + '</span>' : ""; }
window.addEventListener("hashchange", function(){ render(); });
function modal(html){ var m = document.createElement("div"); m.className = "modal"; m.innerHTML = '<div>' + html + '</div>'; m.onclick = function(e){ if(e.target === m) m.remove(); }; document.body.appendChild(m); return m; }

/* Lösegeld-Buchstaben (Titel wie im Heft): jedes Wort bleibt zusammen */
var RN_F = ["Anton","Dirt","Frak","Mono","Anton","Dirt"], RN_B = [["#fff200","#111"],["#111","#fff200"],["#fff","#111"],["#111","#ec008c"],["#ec008c","#111"],["#c4161c","#fff"]];
function rn(text, seed){
  var h = "", i = 0; seed = seed || 0;
  String(text).split(" ").forEach(function(w){
    h += "<i>";
    for(var q = 0; q < w.length; q++, i++){
      var k = (i * 7 + seed * 3) % 6, b = RN_B[(i * 5 + seed) % 6];
      h += '<b style="font-family:' + RN_F[k] + ';background:' + b[0] + ';color:' + b[1] + ';transform:rotate(' + (((i * 37 + seed) % 9) - 4) + 'deg)">' + esc(w[q]) + '</b>';
    }
    h += "</i>"; i++;
  });
  return '<span class="rn">' + h + '</span>';
}

/* ---------- Navigation ---------- */
var TABS = [["erschaffung","Erschaffung"],["barone","Barone"],["regeln","Regeln"],["bestiarium","Bestiarium"],["baneshire","Baneshire"],["tabellen","Tabellen"]];
function navItems(tab){
  if(tab === "erschaffung") return [["rueck","Rückzahlung"],["sunden","Sünden"],["baron","Baron & Mal"],["ausr","Ausrüstung"],["werte","Werte"]];
  if(tab === "barone") return [["uebersicht","Die Barone"]].concat(DD.barone.map(function(b){ return [b.id, b.n]; })).concat([["abassol","Abassol"],["aufseher","Der Aufseher"]]);
  if(tab === "regeln") return DD.regeln.map(function(r){ return [r.id, r.t]; });
  if(tab === "baneshire") return [["krieg","Der Ewige Krieg"],["alter","Das Abysmale Zeitalter"],["bane","Baneshire"],["staedte","Städte"],["staedtchen","Marktflecken"],["weiler","Weiler"],["bettler","Bettler"]];
  if(tab === "tabellen") return [["wort","Wortgaben"],["traenke","Tränke des Sorgort"],["stiefel","Zieh die Stiefel an"],["morgen","Der Morgen danach"]];
  return [];
}
function tabsHtml(cur){
  return TABS.map(function(t){ return '<a class="' + (t[0] === cur ? "on" : "") + '" onclick="go(\'' + t[0] + '\')">' + esc(t[1]) + '</a>'; }).join("");
}
function sideHtml(tab, cur){
  return '<nav class="side"><button class="fold" onclick="foldSide()" title="Leiste einklappen">‹</button>' + navItems(tab).map(function(x){ return '<a class="' + (x[0] === cur ? "on" : "") + '" onclick="go(\'' + tab + '/' + x[0] + '\')">' + esc(x[1]) + '</a>'; }).join("") + '</nav>';
}
function foldSide(){ ST.fold = !ST.fold; save(); render(); }
function lay(side, body){
  if(!side) return '<div class="lay solo"><div class="ct">' + body + '</div></div>';
  if(ST.fold) return '<div class="lay fold-on"><button class="fold fx" onclick="foldSide()" title="Leiste ausklappen">›</button><div class="ct">' + body + '</div></div>';
  return '<div class="lay">' + side + '<div class="ct">' + body + '</div></div>';
}
function subbar(items, cur, base){
  return '<div class="ub">' + items.map(function(x){ return '<a class="' + (x[0] === cur ? "on" : "") + '" onclick="go(\'' + base + '/' + x[0] + '\')">' + esc(x[1]) + '</a>'; }).join("") + '</div>';
}

var VIEWS = {};
function render(){
  var h = (location.hash || "#start").slice(1).split("/").map(decodeURIComponent), v = h[0] || "start";
  var kt = document.getElementById("ktabs");
  var cur = VIEWS[v] ? v : "start";
  document.body.classList.toggle("start", cur === "start");
  if(kt) kt.innerHTML = tabsHtml(cur);
  var out = VIEWS[cur] ? VIEWS[cur](h.slice(1)) : "";
  var same = window.__lh === location.hash, y = scrollY; window.__lh = location.hash;
  APP.innerHTML = out; scrollTo(0, same ? y : 0);
}

/* ---------- Menü ---------- */
function buildMenu(){
  document.getElementById("mmP").innerHTML = '<h3>Bereiche</h3>' +
    TABS.map(function(t){ return '<button onclick="openMenu(false);go(\'' + t[0] + '\')">' + esc(t[1]) + '</button>'; }).join("") +
    '<h3>Werkzeuge</h3><button class="k" onclick="openMenu(false);go(\'bogen\')">Hundebogen</button><button class="k" onclick="openMenu(false);if(window.sucheOpen)sucheOpen()">Suche</button>' +
    '<h3>Bücher</h3><button class="k" onclick="openMenu(false);openBook(null,1)">Demon Dog (EN)</button><button class="k" onclick="openMenu(false);modal(BV.settingsHTML())">PDF hochladen …</button>';
}
function openMenu(on){ if(on) buildMenu(); document.getElementById("mmB").classList.toggle("on", on); document.getElementById("mmP").classList.toggle("on", on); }
document.addEventListener("keydown", function(e){
  if(/INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || "") || e.ctrlKey || e.metaKey || e.altKey) return;
  if(e.key === "Escape"){
    var offen = document.querySelector(".modal,.gzoom") || document.getElementById("mmP").classList.contains("on");
    openMenu(false); document.querySelectorAll(".modal,.gzoom").forEach(function(m){ m.remove(); });
    if(!offen && (location.hash || "#start") !== "#start") go("start");
  }
  if(e.key === "h") document.body.classList.toggle("notop");
  if(e.key === "<") foldSide();
});
