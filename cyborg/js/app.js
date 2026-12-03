/* CY_BORG – Spielleiter-Tafel. Hash-Routing: #start · #stadt · #punks · #zeug · #regeln · #gegner · #daten · #abenteuer */
"use strict";
var APP = document.getElementById("app");
function esc(s){ return String(s == null ? "" : s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
function IMG(p){ return "img/" + p + ".webp"; }
var ST = {};
try{ ST = JSON.parse(localStorage.getItem("cy_state_v1") || "{}") || {}; }catch(e){ ST = {}; }
function save(){ try{ localStorage.setItem("cy_state_v1", JSON.stringify(ST)); }catch(e){} }
function go(h){ if(location.hash === "#" + h) render(); else location.hash = h; }
function openBook(id, p){ id = id || "cb_core"; var q = !p ? 1 : id === "cb_core" ? Math.floor((p + 6) / 2) : p; try{ BV.open(id, q); }catch(e){} }
function pgl(p, b){ return p ? '<span class="pg" onclick="event.stopPropagation();openBook(' + (b ? "'" + b + "'" : "null") + ',' + p + ')">' + (b === "cb_gp" ? "GP " : "") + 'S. ' + p + '</span>' : ""; }
window.addEventListener("hashchange", function(){ render(); });
function modal(html){ var m = document.createElement("div"); m.className = "modal"; m.innerHTML = '<div>' + html + '</div>'; m.onclick = function(e){ if(e.target === m) m.remove(); }; document.body.appendChild(m); return m; }
function zoom(src){ var z = document.createElement("div"); z.className = "gzoom"; z.innerHTML = '<img src="' + src + '" alt="">'; z.onclick = function(){ z.remove(); }; document.body.appendChild(z); }

/* ---------- Navigation ---------- */
var TABS = [["stadt","Die Stadt"],["punks","Punks"],["zeug","Zeug"],["regeln","Regeln"],["gegner","Gegner"],["daten","Daten"],["abenteuer","Abenteuer"]];
function navItems(tab){
  if(tab === "stadt") return [["welt","Die kaputte Welt"],["karte","Karte"],["feind","Der Feind"]].concat(CB.bezirke.map(function(b){ return [b.id, b.n]; })).concat([["verkehr","Öffentlicher Verkehr"],["kulte","Kulte"],["treff","Arcadia & Störfunk"],["schlagzeilen","Elende Schlagzeilen"]]);
  if(tab === "punks") return [["erschaffung","Erschaffung"],["faehig","Fähigkeiten & Proben"]].concat(CB.klassen.map(function(k){ return [k.id, k.n]; })).concat(CB.gp.klassen.map(function(k){ return [k.id, k.n]; })).concat([["tabellen","Stil & Merkmale"],["start","Waffen, Rüstung & Schulden"]]);
  if(tab === "zeug") return [["ausruestung","Ausrüstung"],["waffen","Waffen"],["booster","Booster-Mods"],["drogen","Drogen"],["cybertech","Cybertech"],["apps","Apps"],["rueckschlaege","Rückschläge"],["nano","Nano-Kräfte"],["befall","Befall"]];
  if(tab === "regeln") return [["aussetzer","Aussetzer"],["tp","Trefferpunkte & Cy-Wut"],["kampf","Kampf"],["mods","Optionale Kampfmods"],["zeit","Zeit, Rast & Moral"],["aufstieg","Aufstieg"],["referenz","Systemreferenz"]];
  if(tab === "gegner") return CB.gegner.map(function(g){ return [g.id, g.t]; }).concat([["punks","Gossenpunks"]]);
  if(tab === "daten") return [["nsc","NSC-Tabellen"],["auftrag","Auftragsgenerator"],["ortsmerkmale","Ortsmerkmale"],["konzern","Konzern & Kult"],["stadtereignisse","Stadtereignisse"],["netzereignisse","Netzereignisse"],["hilfen","Namen & Taschenflusen"],["befallen","Befallene Gegenstände"],["sprech","CY_SPRECH"]];
  if(tab === "abenteuer") return [["lucky","Lucky Flight – Der Job"],["raeume","Lucky Flight – Räume"],["lazarus","Lazarus Labs"],["gruft","Gruft des Technomanten"]];
  return [];
}
function tabsHtml(cur){
  return TABS.map(function(t){ return '<a class="' + (t[0] === cur ? "on" : "") + '" onclick="go(\'' + t[0] + '\')">' + esc(t[1]) + '</a>'; }).join("");
}
function sideHtml(tab, cur){
  return '<nav class="side"><button class="fold" onclick="foldSide()" title="Leiste einklappen">‹</button>' + navItems(tab).map(function(x){
    var t = x[1], i = t.indexOf(" – "), h = i > 0 ? '<span>' + esc(t.slice(0, i)) + '</span><small>' + esc(t.slice(i + 3)) + '</small>' : esc(t);
    return '<a class="' + (x[0] === cur ? "on" : "") + '" onclick="go(\'' + tab + '/' + x[0] + '\')">' + h + '</a>'; }).join("") + '</nav>';
}
function foldSide(){ ST.fold = !ST.fold; save(); render(); }
function lay(side, body){
  if(!side) return '<div class="lay solo"><div class="ct">' + body + '</div></div>';
  if(ST.fold) return '<div class="lay fold-on"><button class="fold fx" onclick="foldSide()" title="Leiste ausklappen">›</button><div class="ct">' + body + '</div></div>';
  return '<div class="lay">' + side + '<div class="ct">' + body + '</div></div>';
}
var VIEWS = {};
function render(){
  var h = (location.hash || "#start").slice(1).split("/").map(decodeURIComponent), v = h[0] || "start";
  var kt = document.getElementById("ktabs");
  var cur = VIEWS[v] ? v : "start";
  document.body.classList.toggle("start", cur === "start");
  if(kt) kt.innerHTML = tabsHtml(cur);
  window.TH = "";
  var out = VIEWS[cur] ? VIEWS[cur](h.slice(1)) : "";
  document.body.setAttribute("data-th", window.TH || cur);
  var same = window.__lh === location.hash, y = scrollY; window.__lh = location.hash;
  APP.innerHTML = out; scrollTo(0, same ? y : 0);
}

/* ---------- Menü ---------- */
function buildMenu(){
  document.getElementById("mmP").innerHTML = '<h3>Bereiche</h3>' +
    TABS.map(function(t){ return '<button onclick="openMenu(false);go(\'' + t[0] + '\')">' + esc(t[1]) + '</button>'; }).join("") +
    '<h3>Bücher</h3><button class="k" onclick="openMenu(false);openBook(null,1)">Cy_Borg (EN)</button><button class="k" onclick="openMenu(false);openBook(\'cb_gp\',1)">Gutter PVNKS (EN)</button><button class="k" onclick="openMenu(false);openBook(\'cb_map\',1)">Cy Map (EN)</button><button class="k" onclick="openMenu(false);modal(BV.settingsHTML())">PDF hochladen …</button>';
}
function openMenu(on){ if(on) buildMenu(); document.getElementById("mmB").classList.toggle("on", on); document.getElementById("mmP").classList.toggle("on", on); }
document.addEventListener("keydown", function(e){
  if(/INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || "") || e.altKey || e.metaKey) return;
  var h = (location.hash || "#start").slice(1).split("/"), v = h[0];
  if(e.ctrlKey){
    var ti = TABS.map(function(t){ return t[0]; }).indexOf(v);
    if(e.key === "ArrowRight" || e.key === "ArrowLeft"){ e.preventDefault(); ti = ti < 0 ? 0 : Math.max(0, Math.min(TABS.length - 1, ti + (e.key === "ArrowRight" ? 1 : -1))); go(TABS[ti][0]); }
    return;
  }
  if(e.key === "ArrowDown" || e.key === "ArrowUp"){
    var it = navItems(v); if(!it.length) return;
    var ids = it.map(function(x){ return x[0]; }), i = Math.max(0, ids.indexOf(h[1] || ids[0]));
    i = Math.max(0, Math.min(ids.length - 1, i + (e.key === "ArrowDown" ? 1 : -1))); e.preventDefault(); go(v + "/" + ids[i]);
  }
  if(e.key === "Escape"){
    var offen = document.querySelector(".modal,.gzoom") || document.getElementById("mmP").classList.contains("on");
    openMenu(false); document.querySelectorAll(".modal,.gzoom").forEach(function(m){ m.remove(); });
    if(!offen && (location.hash || "#start") !== "#start") go("start");
  }
  if(e.key === "h") document.body.classList.toggle("notop");
  if(e.key === "<") foldSide();
});
