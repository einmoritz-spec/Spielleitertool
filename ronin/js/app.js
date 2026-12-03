/* RŌNIN – Spielleiter-Tafel. Hash-Routing: #start · #welt · #ronin · #zeug · #regeln · #yokai · #tafeln · #abenteuer */
"use strict";
var APP = document.getElementById("app");
function esc(s){ return String(s == null ? "" : s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
function IMG(p){ return "img/" + p + ".webp"; }
var ST = {};
try{ ST = JSON.parse(localStorage.getItem("ro_state_v1") || "{}") || {}; }catch(e){ ST = {}; }
function save(){ try{ localStorage.setItem("ro_state_v1", JSON.stringify(ST)); }catch(e){} }
function go(h){ if(location.hash === "#" + h) render(); else location.hash = h; }
function openBook(id, p){ try{ if(!p) BV.open("ro_core", 1, {ab1:true}); else BV.open("ro_core", p); }catch(e){} }
function pgl(p){ return p ? '<span class="pg" onclick="event.stopPropagation();openBook(null,' + p + ')">S. ' + p + '</span>' : ""; }
window.addEventListener("hashchange", function(){ render(); });
function modal(html){ var m = document.createElement("div"); m.className = "modal"; m.innerHTML = '<div>' + html + '</div>'; m.onclick = function(e){ if(e.target === m) m.remove(); }; document.body.appendChild(m); return m; }
function zoom(src){ var z = document.createElement("div"); z.className = "gzoom"; z.innerHTML = '<img src="' + src + '" alt="">'; z.onclick = function(){ z.remove(); }; document.body.appendChild(z); }

/* ---------- Navigation ---------- */
var TABS = [["welt","Kage no Shima"],["ronin","Rōnin"],["zeug","Zeug"],["regeln","Regeln"],["yokai","Yōkai"],["tafeln","Tafeln"]];
function navItems(tab){
  if(tab === "welt") return [["finsternis","Die endlose Finsternis"],["karte","Karte"]].concat(RO.orte.map(function(o){ return [o.id, o.n]; })).concat(RO.fraktionen.map(function(f){ return [f.id, f.n]; })).concat([["kalender","Schwarzer Kalender"]]);
  if(tab === "ronin") return [["erschaffung","Erschaffung"]].concat(RO.klassen.map(function(k){ return [k.id, k.n]; })).concat([["ehre","Ehre & Kodizes"],["optional","Optionale Tabellen"]]);
  if(tab === "zeug") return [["ausruestung","Startausrüstung"],["preise","Preise & Waffen"],["texte","Texte"],["kami","Der Zorn der Kami"]];
  if(tab === "regeln") return [["proben","Proben, Tragen & Ehre"],["kampf","Kampf"],["duell","Duelle, Moral & Fehde"],["tod","Seppuku & Wiederauferstehung"],["rast","Rast & Meditation"],["verbessern","Verbessern"]];
  if(tab === "yokai") return RO.gruppen.map(function(g){ return [g.id, g.t]; });
  if(tab === "tafeln") return [["vorne","Namen & Schreine"],["hinten","Begegnungen & Beute"]];
  if(tab === "abenteuer") return [["auftakt","Der purpurne Dschungel"],["karte","Dschungelkarte"]].concat(RO.dschungel.orte.map(function(o){ return ["o" + o.n, o.n + ". " + o.t]; })).concat([["begegnungen","Zufallsbegegnungen"],["siegel","Heilige Siegel"]]);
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
    '<button onclick="openMenu(false);go(\'abenteuer\')">' + esc(RO.dschungel.t) + '</button>' +
    '<h3>Buch</h3><button class="k" onclick="openMenu(false);openBook(null)">Rōnin (EN)</button><button class="k" onclick="openMenu(false);modal(BV.settingsHTML())">PDF hochladen …</button>';
}
function openMenu(on){ if(on) buildMenu(); document.getElementById("mmB").classList.toggle("on", on); document.getElementById("mmP").classList.toggle("on", on); }

/* ---------- Suche ---------- */
if(window.GSuche){
  window.sucheOpen = GSuche.open;
  GSuche.skip = {bild:1, id:1, en:1, g:1, kodex:1};
  GSuche.add(function(add){
    add("Die endlose Finsternis", "Kage no Shima", "#welt/finsternis", [RO.finsternis, RO.nisshoku, RO.einladung]);
    add("Kage no Shima", "Kage no Shima", "#welt/karte", RO.insel);
    RO.orte.forEach(function(o){ add(o.n, "Orte", "#welt/" + o.id, o); });
    RO.fraktionen.forEach(function(f){ add(f.n, "Fraktionen", "#welt/" + f.id, f); });
    add("Schwarzer Kalender", "Kage no Shima", "#welt/kalender", RO.kalender);
    add("Erschaffung", "Rōnin", "#ronin/erschaffung", [RO.erschaffung, RO.faehigkeiten]);
    RO.klassen.forEach(function(k){ add(k.n, "Klassen", "#ronin/" + k.id, k); });
    add("Ehre", "Rōnin", "#ronin/ehre", RO.ehre);
    Object.keys(RO.kodizes).forEach(function(k){ add(RO.kodizes[k].n, "Kodizes", "#ronin/ehre", RO.kodizes[k]); });
    Object.keys(RO.optional).forEach(function(k){ if(RO.optional[k].t) add(RO.optional[k].t, "Optionale Tabellen", "#ronin/optional", RO.optional[k]); });
    add("Startausrüstung", "Zeug", "#zeug/ausruestung", [RO.start, RO.ruestung, RO.startwaffen]);
    add("Preise & Waffen", "Zeug", "#zeug/preise", RO.preise);
    RO.texte.ungesehen.l.concat(RO.texte.shintai.l).forEach(function(t){ add(t[0], "Texte", "#zeug/texte", t); });
    add("Der Zorn der Kami", "Zeug", "#zeug/kami", RO.kami);
    var R = RO.regeln;
    [["proben",[R.proben,R.tragen,R.ehre]],["kampf",[R.kampf,R.parade,R.tp]],["duell",[R.duell,R.moral,R.reaktion,R.blutfehde]],["tod",[R.seppuku,R.auferstehung]],["rast",[R.rast,R.meditation,R.haiku,R.tugenden]],["verbessern",[R.verbessern,R.sensei]]].forEach(function(x){
      var n = navItems("regeln").filter(function(y){ return y[0] === x[0]; })[0][1]; add(n, "Regeln", "#regeln/" + x[0], x[1]); });
    RO.kreaturen.forEach(function(k){ add(k.n, "Yōkai", "#yokai/" + k.g + "/" + k.id, k); });
    ["namen","verletzung","schreine","schaetze","wetter","forderungen"].forEach(function(k){ add(RO[k].t, "Tafeln", "#tafeln/vorne", RO[k]); });
    ["begegnungen","pluendern","fallen"].forEach(function(k){ add(RO[k].t, "Tafeln", "#tafeln/hinten", RO[k]); });
    var D = RO.dschungel;
    add(D.t, "Abenteuer", "#abenteuer/auftakt", [D.auftakt, D.blutregen, D.gesetz, D.beute, D.flora, D.klaenge]);
    D.orte.forEach(function(o){ add(o.n + ". " + o.t, D.t, "#abenteuer/o" + o.n, o); });
    add("Zufallsbegegnungen", D.t, "#abenteuer/begegnungen", [D.begegnungen, D.leichenbeute]); add("Heilige Siegel", D.t, "#abenteuer/siegel", D.siegel);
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
  if(e.key === "m") go(v === "abenteuer" ? "abenteuer/karte" : "welt/karte");
  if(e.key === "<") foldSide();
});
