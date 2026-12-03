/* VAST GRIMM – Spielleiter-Tafel. Hash-Routing: #start · #versum · #legion · #zeug · #regeln · #wuerms · #biester · #tafeln · #abenteuer */
"use strict";
var APP = document.getElementById("app");
function esc(s){ return String(s == null ? "" : s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
function IMG(p){ return "img/" + p + ".webp"; }
var ST = {};
try{ ST = JSON.parse(localStorage.getItem("vg_state_v1") || "{}") || {}; }catch(e){ ST = {}; }
function save(){ try{ localStorage.setItem("vg_state_v1", JSON.stringify(ST)); }catch(e){} }
function go(h){ if(location.hash === "#" + h) render(); else location.hash = h; }
function openBook(id, p){ try{ if(!p) BV.open("vg_core", 1, {ab1:true}); else BV.open("vg_core", p); }catch(e){} }
function pgl(p){ return p ? '<span class="pg" onclick="event.stopPropagation();openBook(null,' + p + ')">S. ' + p + '</span>' : ""; }
window.addEventListener("hashchange", function(){ render(); });
function modal(html){ var m = document.createElement("div"); m.className = "modal"; m.innerHTML = '<div>' + html + '</div>'; m.onclick = function(e){ if(e.target === m) m.remove(); }; document.body.appendChild(m); return m; }
function zoom(src){ var z = document.createElement("div"); z.className = "gzoom"; z.innerHTML = '<img src="' + src + '" alt="">'; z.onclick = function(){ z.remove(); }; document.body.appendChild(z); }

/* ---------- Navigation ---------- */
var TABS = [["versum","Das Versum"],["legion","Legion"],["zeug","Zeug"],["regeln","Regeln"],["wuerms","Würms"],["biester","Biester"],["tafeln","Tafeln"]];
function navItems(tab){
  if(tab === "versum") return [["lore","Prophezeit und entfesselt"],["karte","Karte"]].concat(VG.orte.map(function(o){ return [o.id, o.t]; })).concat([["endzeiten","Die Endzeiten"]]);
  if(tab === "legion") return [["erschaffung","Erschaffung"]].concat(VG.klassen.map(function(k){ return [k.id, k.n]; })).concat([["herkunft","Jugend, Narben & Eigenheiten"],["legionen","Verdammte Legionen"]]);
  if(tab === "zeug") return [["ausruestung","Startausrüstung"],["waffen","Waffen & Rüstung"],["allgemein","Allgemeine Ausrüstung"],["pharma","Pharmazeutika"]];
  if(tab === "regeln") return [["proben","Proben & Kampf"],["rast","Rast, Moral & Reaktion"],["gefallen","Gefallen & Verbessern"],["neuromantie","Neuromantie & Tribute"],["kataklysmen","Kataklysmische Verdammnisse"],["schiffe","Raumschiffe"],["schnell","Schnellregeln"]];
  if(tab === "wuerms") return [["grimm","Die Grimm"]].concat(VG.wuerms.map(function(w){ return [w.id, w.n + " – " + w.art]; }));
  if(tab === "biester") return VG.biester.map(function(b){ return [b.id, b.n]; }).concat([["pluenderer","Weltraumplünderer"],["mutationen","Tiermutationen"]]);
  if(tab === "tafeln") return [["vorsatz","Schätze, Fallen & Wetter"],["pluendern","Von den Toten stehlen"],["funken","Abenteuer-Funken"],["details","Abenteuer-Details"]];
  if(tab === "abenteuer") return [["auftakt","Tod an Bord der Conundrum"],["begegnungen","Zufallsbegegnungen"],["deck","Hauptdeck"],["unten","Unterdeck"]].concat(VG.conundrum.raeume.filter(function(r){ return r.id !== "M"; }).map(function(r){ return ["r" + r.id, r.id + (r.id === "L" ? " & M" : "") + ". " + r.t]; }));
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
    '<button onclick="openMenu(false);go(\'abenteuer\')">' + esc(VG.conundrum.t) + '</button>' +
    '<h3>Buch</h3><button class="k" onclick="openMenu(false);openBook(null)">Vast Grimm (EN)</button><button class="k" onclick="openMenu(false);modal(BV.settingsHTML())">PDF hochladen …</button>';
}
function openMenu(on){ if(on) buildMenu(); document.getElementById("mmB").classList.toggle("on", on); document.getElementById("mmP").classList.toggle("on", on); }

/* ---------- Suche ---------- */
if(window.GSuche){
  window.sucheOpen = GSuche.open;
  GSuche.skip = {bild:1, id:1, deck:1};
  GSuche.add(function(add){
    add("Prophezeit und entfesselt", "Das Versum", "#versum/lore", [VG.intro, VG.prophezeit, VG.zeit]);
    add("Das Tor der unendlichen Sterne", "Das Versum", "#versum/karte", VG.tor);
    VG.orte.forEach(function(o){ add(o.t, "Orte", "#versum/" + o.id, o); });
    add("Die Endzeiten", "Das Versum", "#versum/endzeiten", VG.endzeiten);
    add("Erschaffung", "Legion", "#legion/erschaffung", [VG.erschaffung, VG.faehigkeiten, VG.tp]);
    VG.klassen.forEach(function(k){ add(k.n, "Klassen", "#legion/" + k.id, k); });
    add("Vergeudete Jugend", "Legion", "#legion/herkunft", VG.jugend); add("Kampfnarben", "Legion", "#legion/herkunft", VG.narben); add("Nervige Eigenheiten", "Legion", "#legion/herkunft", VG.eigenheiten); add("Verdammte Legionen", "Legion", "#legion/legionen", VG.legionen);
    add("Startausrüstung", "Zeug", "#zeug/ausruestung", VG.start); add("Waffen & Rüstung", "Zeug", "#zeug/waffen", [VG.waffen, VG.ruestung, VG.tragen]);
    VG.ausruestung.l.forEach(function(x){ add(x[0], "Ausrüstung", "#zeug/allgemein", x); });
    VG.pharma.l.forEach(function(x){ add(x.n, "Pharmazeutika", "#zeug/pharma", x); });
    add("Proben & Kampf", "Regeln", "#regeln/proben", VG.kampf); add("Rast, Moral & Reaktion", "Regeln", "#regeln/rast", [VG.rast, VG.moral]); add("Gefallen & Verbessern", "Regeln", "#regeln/gefallen", [VG.gefallen, VG.verbessern]);
    add("Neuromantie", "Regeln", "#regeln/neuromantie", VG.neuromantie);
    VG.tribute.verschluesselt.l.concat(VG.tribute.gehackt.l).forEach(function(x){ add(x[0], "Tribute", "#regeln/neuromantie", x); });
    add("Kataklysmische Verdammnisse", "Regeln", "#regeln/kataklysmen", VG.kataklysmen); add("Raumschiffe", "Regeln", "#regeln/schiffe", VG.schiffe); add("Schnellregeln", "Regeln", "#regeln/schnell", VG.schnell);
    add("Die Grimm", "Würms", "#wuerms/grimm", VG.parasit);
    VG.wuerms.forEach(function(w){ add(w.n + " (" + w.art + ")", "Würms", "#wuerms/" + w.id, w); });
    VG.biester.forEach(function(b){ add(b.n, "Biester", "#biester/" + b.id, b); });
    add("Weltraumplünderer", "Biester", "#biester/pluenderer", VG.pluenderer); add("Tiermutationen", "Biester", "#biester/mutationen", VG.mutationen);
    add("Schätze, Fallen & Wetter", "Tafeln", "#tafeln/vorsatz", [VG.schaetze, VG.fallen, VG.wetter, VG.namen]); add("Von den Toten stehlen", "Tafeln", "#tafeln/pluendern", VG.pluendern); add("Abenteuer-Funken", "Tafeln", "#tafeln/funken", VG.funken); add("Abenteuer-Details", "Tafeln", "#tafeln/details", VG.details);
    var D = VG.conundrum;
    add(D.t, "Abenteuer", "#abenteuer/auftakt", [D.bekannt, D.unausweichlich, D.zustand]); add("Zufallsbegegnungen", D.t, "#abenteuer/begegnungen", D.begegnungen);
    D.raeume.forEach(function(r){ add(r.id + ". " + r.t, D.t, "#abenteuer/r" + (r.id === "M" ? "L" : r.id), r); });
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
  if(e.key === "m") go(v === "abenteuer" ? "abenteuer/deck" : "versum/karte");
  if(e.key === "<") foldSide();
});
