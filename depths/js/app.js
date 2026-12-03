/* SÖLITARY DEPTHS – Spielleiter-Tafel. Hash-Routing: #start · #orakel · #verliese · #gegner · #ueberland */
"use strict";
var APP = document.getElementById("app");
function esc(s){ return String(s == null ? "" : s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
function IMG(p){ return "img/" + p + ".webp"; }
var ST = {};
try{ ST = JSON.parse(localStorage.getItem("sd_state_v1") || "{}") || {}; }catch(e){ ST = {}; }
function save(){ try{ localStorage.setItem("sd_state_v1", JSON.stringify(ST)); }catch(e){} }
function go(h){ if(location.hash === "#" + h) render(); else location.hash = h; }
function openBook(id, p){ try{ if(!p) BV.open("sd_core", 1, {ab1:true}); else BV.open("sd_core", p); }catch(e){} }
function pgl(p){ return p ? '<span class="pg" onclick="event.stopPropagation();openBook(null,' + p + ')">S. ' + p + '</span>' : ""; }
window.addEventListener("hashchange", function(){ render(); });
function modal(html){ var m = document.createElement("div"); m.className = "modal"; m.innerHTML = '<div>' + html + '</div>'; m.onclick = function(e){ if(e.target === m) m.remove(); }; document.body.appendChild(m); return m; }
function zoom(src){ var z = document.createElement("div"); z.className = "gzoom"; z.innerHTML = '<img src="' + src + '" alt="">'; z.onclick = function(){ z.remove(); }; document.body.appendChild(z); }

/* ---------- Navigation ---------- */
var TABS = [["orakel","Orakel"],["verliese","Verliese"],["gegner","Gegner"],["ueberland","Überland"]];
function navItems(tab){
  if(tab === "orakel") return [["orakel","Orakel"],["chaos","Chaos-Vorzeichen"]];
  if(tab === "verliese") return [["bs","Bedrohungsstufe"],["begegnung","Gegner & Hindernisse"],["folgen","Folgen & Gefahren"],["fallen","Fallen"]];
  if(tab === "gegner") return [["kampf","Kampfmodifikatoren & Werte"],["selten","Seltene Monster"]];
  if(tab === "ueberland") return [["erkundung","Überlanderkundung"],["reise","Reiseregeln"]].concat(SD.regionen.map(function(r){ return [r.id, r.n]; })).concat([["eigene","Eigene Regionen"]]);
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
    '<h3>Buch</h3><button class="k" onclick="openMenu(false);openBook(null)">Sölitary Depths (EN)</button><button class="k" onclick="openMenu(false);modal(BV.settingsHTML())">PDF hochladen …</button>';
}
function openMenu(on){ if(on) buildMenu(); document.getElementById("mmB").classList.toggle("on", on); document.getElementById("mmP").classList.toggle("on", on); }

/* ---------- Suche ---------- */
if(window.GSuche){
  window.sucheOpen = GSuche.open;
  GSuche.add(function(add){
    add("Einführung", "Sölitary Depths", "#start", [SD.intro, SD.nutzung]);
    add("Orakel", "Orakel", "#orakel/orakel", [SD.nutzung, SD.orakel, SD.orakelsg]); add("Fokus des Zufallsereignisses", "Orakel", "#orakel/orakel", SD.orakel.fokus);
    add("Chaos-Vorzeichen", "Orakel", "#orakel/chaos", [SD.chaos.verben, SD.chaos.dinge]);
    add("Bedrohungsstufe", "Verliese", "#verliese/bs", [SD.bs, SD.bsorakel]);
    add("Gegnern begegnen", "Verliese", "#verliese/begegnung", SD.begegnung); add("Verschlossene Türen/Hindernisse", "Verliese", "#verliese/begegnung", SD.tueren);
    add("Folgen eines Teiltreffers", "Verliese", "#verliese/folgen", SD.folgen); add("Eine Gefahr enthüllen", "Verliese", "#verliese/folgen", SD.gefahr); add("Zeit verschwenden/Lärm machen", "Verliese", "#verliese/folgen", SD.laerm);
    add("Fallen", "Verliese", "#verliese/fallen", SD.fallen.text); SD.fallen.normal.l.concat(SD.fallen.besonders.l).forEach(function(x){ add(x.n, "Fallen", "#verliese/fallen", x); });
    SD.kampfmod.l.forEach(function(x){ add(x[0], "Kampfmodifikatoren", "#gegner/kampf", x); }); add("Werte-Generator für Gegner", "Gegner", "#gegner/kampf", SD.werte);
    add("Seltene Monster", "Gegner", "#gegner/selten", SD.selten);
    add("Überlanderkundung", "Überland", "#ueberland/erkundung", SD.erkundung); add("Reiseregeln", "Überland", "#ueberland/reise", SD.reise);
    SD.regionen.forEach(function(r){ add(r.n, "Regionen", "#ueberland/" + r.id, r); });
    add("Eigene Regionen", "Überland", "#ueberland/eigene", [SD.eigene, SD.weiter]);
  });
}else window.sucheOpen = function(){};

document.addEventListener("keydown", function(e){
  if(/INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || "") || e.altKey || e.metaKey) return;
  if(document.querySelector(".gs")) return;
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
  if(e.key === "f"){ e.preventDefault(); sucheOpen(); }
    if(e.key === "<") foldSide();
});
