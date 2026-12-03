/* BLOOD BORG – Spielleiter-Tafel. Hash-Routing: #start · #scab · #vampire · #zeug · #regeln · #magie · #gegner · #daten · #abenteuer · #bogen */
"use strict";
var APP = document.getElementById("app");
function esc(s){ return String(s == null ? "" : s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
function IMG(p){ return "img/" + p + ".webp"; }
var ST = {};
try{ ST = JSON.parse(localStorage.getItem("bb_state_v1") || "{}") || {}; }catch(e){ ST = {}; }
function save(){ try{ localStorage.setItem("bb_state_v1", JSON.stringify(ST)); }catch(e){} }
function go(h){ if(location.hash === "#" + h) render(); else location.hash = h; }
function openBook(id, p){ try{ if(!p) BV.open("bb_core", 1, {ab1:true}); else BV.open("bb_core", p); }catch(e){} }
function pgl(p){ return p ? '<span class="pg" onclick="event.stopPropagation();openBook(null,' + p + ')">S. ' + p + '</span>' : ""; }
window.addEventListener("hashchange", function(){ render(); });
function modal(html){ var m = document.createElement("div"); m.className = "modal"; m.innerHTML = '<div>' + html + '</div>'; m.onclick = function(e){ if(e.target === m) m.remove(); }; document.body.appendChild(m); return m; }
function zoom(src){ var z = document.createElement("div"); z.className = "gzoom"; z.innerHTML = '<img src="' + src + '" alt="">'; z.onclick = function(){ z.remove(); }; document.body.appendChild(z); }

/* ---------- Navigation ---------- */
var TABS = [["scab","Scab"],["vampire","Vampire"],["zeug","Zeug"],["regeln","Regeln"],["magie","Magie"],["gegner","Feinde"],["daten","Ephemera"],["bogen","Bögen"]];
function navItems(tab){
  if(tab === "scab") return [["willkommen","Willkommen in Scab"],["maechte","Die Mächte"],["stadt","Sonnenkiller & Kanäle"],["karte","Karte"]].concat(BB.bezirke.map(function(b){ return [b.id, b.n]; })).concat([["fraktionen","Fraktionen"],["radio","Radio WSCB"],["unterwegs","Unterwegs"],["dazwischen","Das Dazwischen"]]);
  if(tab === "vampire") return [["untot","Das Leben in Trümmern"],["erschaffung","Erschaffung"]].concat(BB.klassen.map(function(k){ return [k.id, k.n]; })).concat([["start","Startzeug & Verwandlung"],["eigen","Eigenheiten & Namen"],["gejagt","Du wirst gejagt"]]);
  if(tab === "zeug") return [["ausruestung","Inventar & Ausrüstung"],["waffen","Waffen"],["muell","Mülltauchen"]];
  if(tab === "regeln") return [["vorbereitung","Spielvorbereitung"],["sicherheit","Sicherheit"],["proben","Fähigkeiten & Proben"],["blut","Blut"],["gewalt","Gewalt"],["versprechen","Versprechen & Reaktion"],["tod","Tod & Schlummer"],["rudel","Euer Rudel"],["auszeit","Auszeit"],["referenz","Regelübersicht"]];
  if(tab === "magie") return [["zines","Zauber-Zines"],["flueche","Flüche"]];
  if(tab === "gegner") return BB.feinde.map(function(g){ return [g.id, g.t]; });
  if(tab === "daten") return [["haken","Aufhänger"],["drogen","Drogen"],["nsc","NSC"],["orte","Orte & Blutgeschmack"]];
  if(tab === "abenteuer") return [["oben","Razzia im Normalo-Nachtclub – Erdgeschoss"],["unten","Razzia im Normalo-Nachtclub – Keller"]];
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
    '<button onclick="openMenu(false);go(\'abenteuer\')">Razzia im Normalo-Nachtclub</button>' +
    '<h3>Buch</h3><button class="k" onclick="openMenu(false);openBook(null)">Blood Borg (EN)</button><button class="k" onclick="openMenu(false);modal(BV.settingsHTML())">PDF hochladen …</button>';
}
function openMenu(on){ if(on) buildMenu(); document.getElementById("mmB").classList.toggle("on", on); document.getElementById("mmP").classList.toggle("on", on); }

/* ---------- Suche ---------- */
if(window.GSuche){
  window.sucheOpen = GSuche.open;
  GSuche.skip = {bild:1, farbe:1, id:1, karte:1};
  GSuche.add(function(add){
    navItems("scab").concat([]).forEach(function(x){ add(x[1], "Scab", "#scab/" + x[0], null); });
    BB.bezirke.forEach(function(b){ add(b.n, "Scab", "#scab/" + b.id, b); });
    add("Die Mächte", "Scab", "#scab/maechte", BB.scab.maechte); add("Rat der Drei", "Scab", "#scab/maechte", BB.scab.rat); add("Polizei", "Scab", "#scab/maechte", BB.scab.polizei); add("Schwarzmarkt", "Scab", "#scab/maechte", BB.scab.schwarzmarkt);
    add("Sonnenkiller & Kanäle", "Scab", "#scab/stadt", [BB.scab.sonnenkiller, BB.scab.kanaele, BB.scab.kampf]);
    add("Fraktionen", "Scab", "#scab/fraktionen", BB.fraktionen); add("Radio WSCB", "Scab", "#scab/radio", BB.radio);
    add("Unterwegs", "Scab", "#scab/unterwegs", [BB.unterwegs.fahrzeuge, BB.unterwegs.oepnv, BB.unterwegs.laufen]); add("Das Dazwischen", "Scab", "#scab/dazwischen", BB.unterwegs.zwischen);
    BB.klassen.forEach(function(k){ add(k.n, "Vampire", "#vampire/" + k.id, k); });
    add("Erschaffung", "Vampire", "#vampire/erschaffung", BB.erschaffung); add("Startzeug & Verwandlung", "Vampire", "#vampire/start", [BB.startzeug, BB.verwandelt]);
    add("Eigenheiten & Namen", "Vampire", "#vampire/eigen", [BB.eigenheiten, BB.namen, BB.vorher]); add("Du wirst gejagt", "Vampire", "#vampire/gejagt", BB.jaeger);
    add("Das Leben in Trümmern", "Vampire", "#vampire/untot", [BB.kapitel, BB.lied]);
    add("Inventar & Ausrüstung", "Zeug", "#zeug/ausruestung", [BB.inventar, BB.zeug]); add("Waffen", "Zeug", "#zeug/waffen", BB.waffen); add("Mülltauchen", "Zeug", "#zeug/muell", BB.muell);
    var R = BB.regeln;
    add("Spielvorbereitung", "Regeln", "#regeln/vorbereitung", BB.setup); add("Sicherheit", "Regeln", "#regeln/sicherheit", BB.sicherheit); add("Fähigkeiten & Proben", "Regeln", "#regeln/proben", [R.faehig, R.proben, R.sg, R.vorteil, R.jederwurf, R.krank]);
    add("Blut", "Regeln", "#regeln/blut", R.blut); add("Gewalt", "Regeln", "#regeln/gewalt", R.gewalt); add("Versprechen & Reaktion", "Regeln", "#regeln/versprechen", [R.versprechen, R.gewalt.reaktion]);
    add("Tod & Schlummer", "Regeln", "#regeln/tod", R.tod); add("Ermutigung", "Regeln", "#regeln/tod", R.ermutigung); add("Euer Rudel", "Regeln", "#regeln/rudel", [BB.rudel.text, BB.rudel.squat, BB.rudel.inventar]); add("Auszeit", "Regeln", "#regeln/auszeit", BB.rudel.auszeit);
    BB.zines.l.forEach(function(z){ add(z[0], "Zauber-Zines", "#magie/zines", z); });
    BB.flueche.l.forEach(function(z){ add(z[0], "Flüche", "#magie/flueche", z); });
    BB.feinde.forEach(function(g){ g.l.forEach(function(f){ add(f.n.replace("*", ""), "Feinde", "#gegner/" + g.id, f); }); });
    add("Aufhänger", "Ephemera", "#daten/haken", BB.haken); add("Drogen", "Ephemera", "#daten/drogen", BB.drogen); add("NSC", "Ephemera", "#daten/nsc", BB.nsc); add("Orte & Blutgeschmack", "Ephemera", "#daten/orte", [BB.orte, BB.geschmack]);
    BB.razzia.ebenen.forEach(function(e, i){ e.raeume.forEach(function(r){ add(r.n + ". " + r.t, "Razzia im Normalo-Nachtclub", "#abenteuer/" + (i ? "unten" : "oben"), r); }); });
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
  if(e.key === "m") go("scab/karte");
  if(e.key === "<") foldSide();
});
