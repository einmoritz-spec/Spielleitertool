/* PORKIN' THE VOID – Spielleiter-Tafel. Hash-Routing: #start · #leere · #schweine · #regeln · #zeug · #schiffe · #kreaturen · #tafeln */
"use strict";
var APP = document.getElementById("app");
function esc(s){ return String(s == null ? "" : s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
function IMG(p){ return "img/" + p + ".webp"; }
var ST = {};
try{ ST = JSON.parse(localStorage.getItem("pv_state_v1") || "{}") || {}; }catch(e){ ST = {}; }
function save(){ try{ localStorage.setItem("pv_state_v1", JSON.stringify(ST)); }catch(e){} }
function go(h){ if(location.hash === "#" + h) render(); else location.hash = h; }
function openBook(id, p){ try{ if(!p) BV.open("pv_core", 1, {ab1:true}); else BV.open("pv_core", p); }catch(e){} }
function pgl(p){ return p ? '<span class="pg" onclick="event.stopPropagation();openBook(null,' + p + ')">S. ' + p + '</span>' : ""; }
window.addEventListener("hashchange", function(){ render(); });
function modal(html){ var m = document.createElement("div"); m.className = "modal"; m.innerHTML = '<div>' + html + '</div>'; m.onclick = function(e){ if(e.target === m) m.remove(); }; document.body.appendChild(m); return m; }
function zoom(src){ var z = document.createElement("div"); z.className = "gzoom"; z.innerHTML = '<img src="' + src + '" alt="">'; z.onclick = function(){ z.remove(); }; document.body.appendChild(z); }

/* ---------- Navigation ---------- */
var TABS = [["leere","Die Leere"],["schweine","Schweinepack"],["regeln","Regeln"],["zeug","Ausrüstung"],["schiffe","Stallschiffe"],["kreaturen","Kreaturen"],["tafeln","Tafeln"]];
function navItems(tab){
  if(tab === "leere") return [["ende","Was das Ende ist"]].concat(PV.orte.map(function(o){ return [o.id, o.t]; })).concat([["herold","Der Herold des Nechrubel"],["kulte","Ketzerische Kulte"],["glaube","Glaube & Regierung"],["voellereien","Die Sieben Völlereien"]]);
  if(tab === "schweine") return [["erschaffung","Erschaffung"],["faehigkeiten","Fähigkeiten"]].concat(PV.klassen.map(function(k){ return [k.id, k.n]; })).concat([["labor","Labor & Akademie"],["kybernetik","Kybernetik"],["psionik","Psionik"]]);
  if(tab === "regeln") return [["gewalt","Gewalt"],["verbessern","Verbessern & Omen"],["schweinshaeute","Schweinshäute"],["leerenwut","Leerenwut"],["gefahren","Gefahren"],["haustiere","Domestizierte Bestien"]];
  if(tab === "zeug") return [["munition","Munition"],["ruestung","Rüstung & Schilde"],["ausruestung","Ausrüstung"],["batterie","Batterien & Datentrüffel"],["hackerset","Hackerset"],["fahrzeuge","Fahrzeuge"],["waffen","Waffen"],["waffenplus","Weitere Waffen"]];
  if(tab === "schiffe") return [["reisen","Die Leere erkunden"],["stallschiffe","Stallschiffe"],["navigation","Reisen & Navigation"],["anomalien","Anomalien"],["grundlagen","Alles über Stallschiffe"],["bau","Erschaffen & Verbessern"],["verbrauch","Verbrauchsgüter"],["verteidigung","Verteidigungen"],["module","Module"],["systeme","Systeme"],["waffen","Waffen"],["kampf","Kampf"],["schaeden","Schäden & Reparatur"],["bord","Entern, Feuer & Meuterei"],["bergung","Bergen & Plündern"],["alien","Alientechnik"],["deck","Deckpläne"]];
  if(tab === "kreaturen") return PV.kreaturen.filter(function(k){ return !/ohrschwein|gosa|koenigin/.test(k.id); }).map(function(k){ return [k.id, k.n]; }).concat([["roboter","Roboter"]]);
  if(tab === "tafeln") return [["schaetze","Techschätze & Fallen"],["leichen","Leichen plündern"],["namen","Namen"],["mission","Missionserschaffer"],["sonnen","Sonnensysteme"],["seuchen","Ansteckung & Krankheit"]];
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
    '<h3>Buch</h3><button class="k" onclick="openMenu(false);openBook(null)">Porkin’ the Void (EN)</button><button class="k" onclick="openMenu(false);modal(BV.settingsHTML())">PDF hochladen …</button>';
}
function openMenu(on){ if(on) buildMenu(); document.getElementById("mmB").classList.toggle("on", on); document.getElementById("mmP").classList.toggle("on", on); }

/* ---------- Suche ---------- */
if(window.GSuche){
  window.sucheOpen = GSuche.open;
  GSuche.skip = {bild:1, id:1};
  GSuche.add(function(add){
    add("Was das Ende ist", "Die Leere", "#leere/ende", [PV.intro, PV.ende]);
    PV.orte.forEach(function(o){ add(o.t, "Orte", "#leere/" + o.id, o); });
    add("Der Herold des Nechrubel", "Die Leere", "#leere/herold", [PV.herold, PV.psalmen]);
    add("Ketzerische Kulte", "Die Leere", "#leere/kulte", [PV.kulte, PV.forderungen]);
    add("Der Einzig Wahre Glaube", "Die Leere", "#leere/glaube", PV.glaube); add("Die Einzig Wahre Regierung", "Die Leere", "#leere/glaube", PV.regierung);
    add("Die Sieben Völlereien", "Die Leere", "#leere/voellereien", PV.voellereien);
    add("Erschaffung", "Schweinepack", "#schweine/erschaffung", PV.erschaffung); add("Fähigkeiten", "Schweinepack", "#schweine/faehigkeiten", [PV.faehigkeiten, PV.sonstiges.tragen, PV.sonstiges.tp]);
    PV.klassen.forEach(function(k){ add(k.n, "Klassen", "#schweine/" + k.id, k); });
    add("Labor & Akademie", "Schweinepack", "#schweine/labor", [PV.sonstiges.labor, PV.akademie]);
    add("Kybernetik", "Schweinepack", "#schweine/kybernetik", PV.kybernetik);
    add("Psionik", "Schweinepack", "#schweine/psionik", PV.psionik);
    PV.psionik.disziplinen.l.forEach(function(d){ add(d.n, "Psionik", "#schweine/psionik", d); });
    add("Gewalt", "Regeln", "#regeln/gewalt", PV.gewalt); add("Verbessern & Omen", "Regeln", "#regeln/verbessern", PV.verbessern);
    add("Schweinshäute", "Regeln", "#regeln/schweinshaeute", PV.schweinshaeute);
    PV.schweinshaeute.stinkend.l.concat(PV.schweinshaeute.duftend.l).forEach(function(x){ add(x[0], "Schweinshäute", "#regeln/schweinshaeute", x); });
    add("Leerenwut", "Regeln", "#regeln/leerenwut", PV.leerenwut); add("Gefahren", "Regeln", "#regeln/gefahren", PV.gefahren);
    PV.haustiere.l.forEach(function(x){ add(x.n, "Domestizierte Bestien", "#regeln/haustiere", x); });
    add("Munition", "Ausrüstung", "#zeug/munition", PV.munition); add("Rüstung & Schilde", "Ausrüstung", "#zeug/ruestung", PV.ruestung);
    PV.ausruestung.items.forEach(function(x){ add(x.n, "Ausrüstung", "#zeug/ausruestung", x); });
    add("Batterien", "Ausrüstung", "#zeug/batterie", [PV.ausruestung.batterie, PV.ausruestung.ueberladen]); add("Datentrüffel", "Ausrüstung", "#zeug/batterie", PV.ausruestung.truffel);
    add("Hackerset", "Ausrüstung", "#zeug/hackerset", PV.hackerset); add("Fahrzeuge", "Ausrüstung", "#zeug/fahrzeuge", PV.fahrzeuge);
    PV.waffen.b.forEach(function(x){ add(x[0], "Waffen", "#zeug/waffen", x); }); PV.waffenPlus.b.forEach(function(x){ add(x.n, "Waffen", "#zeug/waffenplus", x); });
    add("Die Leere erkunden", "Stallschiffe", "#schiffe/reisen", [PV.sch.intro, PV.sch.lj, PV.sch.gross, PV.sch.dist]); add("Stallschiffe", "Stallschiffe", "#schiffe/stallschiffe", [PV.sch.schiffe, PV.sch.kat, PV.sch.klassen, PV.sch.register, PV.sch.crew]);
    add("Reisen & Navigation", "Stallschiffe", "#schiffe/navigation", [PV.sch.reisen, PV.sch.patzer, PV.sch.finders, PV.sch.tor, PV.sch.leerenwandeln, PV.sch.kampfnav, PV.sch.landen, PV.sch.truemmer, PV.sch.rammen]);
    PV.sch.anomalien.l.forEach(function(x){ add(x[0], "Anomalien", "#schiffe/anomalien", x); });
    add("Alles über Stallschiffe", "Stallschiffe", "#schiffe/grundlagen", [PV.sch.faehig, PV.sch.proben, PV.sch.tp, PV.sch.gewalt, PV.sch.treibend, PV.sch.harpune, PV.sch.schaden, PV.sch.verteidigung, PV.sch.waffenpatzer, PV.sch.rast, PV.sch.ressourcen]);
    add("Stallschiff erschaffen", "Stallschiffe", "#schiffe/bau", [PV.sch.bau, PV.sch.hintergrund, PV.sch.quanten, PV.sch.namen, PV.sch.verbessern]);
    add("Verbrauchsgüter", "Stallschiffe", "#schiffe/verbrauch", [PV.sa.intro, PV.sa.muni, PV.sa.batterien, PV.sa.ueberladen, PV.sa.fixkit, PV.sa.pille, PV.sa.medkit, PV.sa.treibstoff]);
    PV.sa.sprengkoepfe.l.forEach(function(x){ add(x[0], "Sprengköpfe", "#schiffe/verbrauch", x); });
    PV.sa.vert.l.forEach(function(x){ add(x.n, "Stallschiff-Verteidigung", "#schiffe/verteidigung", x); }); PV.sa.mod.l.forEach(function(x){ add(x.n, "Stallschiff-Module", "#schiffe/module", x); });
    PV.sa.sys.l.forEach(function(x){ add(x.n, "Stallschiff-Systeme", "#schiffe/systeme", x); }); PV.sa.stinkend.l.concat(PV.sa.duftend.l).forEach(function(x){ add(x[0], "Unwahrscheinliche Exekutiven", "#schiffe/systeme", x); });
    var K3 = PV.sk; [K3.waffen.kin, K3.waffen.en, K3.waffen.dread].forEach(function(g){ g.l.forEach(function(x){ add(x.n, "Stallschiff-Waffen", "#schiffe/waffen", x); }); });
    add("Stallschiff-Kampf", "Stallschiffe", "#schiffe/kampf", [K3.kampf.faehig, K3.kampf.ini, K3.kampf.zug, K3.moral]); K3.kampf.akt.concat(K3.kampf.nach).forEach(function(x){ add(x[0], "Stallschiff-Kampf", "#schiffe/kampf", x); });
    add("Schäden & Reparatur", "Stallschiffe", "#schiffe/schaeden", [K3.kampf.schaden, K3.reparatur, K3.reserve]); K3.ausfall.l.forEach(function(x){ add(x[1], "Systemausfälle", "#schiffe/schaeden", x); });
    add("Entern, Feuer & Meuterei", "Stallschiffe", "#schiffe/bord", [K3.entern, K3.jagd, K3.feuer, K3.meuterei]);
    add("Bergen & Plündern", "Stallschiffe", "#schiffe/bergung", [K3.berg, K3.truemmer, K3.alienbeute, K3.plue]);
    K3.alien.v.forEach(function(v){ v.l.forEach(function(x){ add(x[0], "Alientechnik · " + v.n, "#schiffe/alien", x); }); });
    add("Deckpläne", "Stallschiffe", "#schiffe/deck", ["Kutter Fregatte Hauptdeck"]);
    add("Missionserschaffer", "Tafeln", "#tafeln/mission", PV.kw.mission); add("Sonnensysteme", "Tafeln", "#tafeln/sonnen", [PV.kw.namen, PV.kw.sonne]); add("Ansteckung & Krankheit", "Tafeln", "#tafeln/seuchen", PV.kw.seuche);
    PV.kreaturen.forEach(function(k){ add(k.n, "Kreaturen", "#kreaturen/" + ({ohrschwein:"ohrwackler", gosa:"yogdu", koenigin:"termite"}[k.id] || k.id), k); });
    PV.roboter.forEach(function(r){ add(r.n, "Roboter", "#kreaturen/roboter", r); });
    add("Techschätze & Fallen", "Tafeln", "#tafeln/schaetze", [PV.techschaetze, PV.fallen, PV.anomalien]); add("Leichen plündern", "Tafeln", "#tafeln/leichen", PV.leichen); add("Namen", "Tafeln", "#tafeln/namen", PV.namen);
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
  if(e.key === "m") go("leere/galgenbeck");
  if(e.key === "<") foldSide();
});
