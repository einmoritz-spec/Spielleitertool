/* SLAYERS – Kern: Router, Kopfzeile, Unterleiste, Seitenleiste, Monsterkarten, Seitenlinks */
window.SL = window.SL || {};
SL.seiten = SL.seiten || {}; SL.klassen = SL.klassen || {}; SL.bezirke = SL.bezirke || {};
SL.monster = SL.monster || []; SL.jagden = SL.jagden || {}; SL.zauber = SL.zauber || []; SL.fluch = SL.fluch || [];

var BUECHER = { core: { id: "slayers_core", name: "Slayers – Grundbuch", off: 2 }, alm: { id: "slayers_alm", name: "Slayers Almanac", off: 3 } };
function esc(s){ return String(s == null ? "" : s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
function go(h){ if(location.hash === "#" + h) render(); else location.hash = h; }
function openBook(b, s){ var B = BUECHER[b] || BUECHER.core; window.SL_BUCH = b; try{ BV.open(B.id, (s || 1) + B.off); }catch(e){} }
function szl(b, s){ return s ? '<a class="sz" data-b="' + (b || "core") + '" data-s="' + s + '">S. ' + s + '</a>' : ""; }
var ST = (function(){ var k = "sl_state_v1", o = {}; try{ o = JSON.parse(localStorage.getItem(k) || "{}"); }catch(e){} return { get: function(n, d){ return n in o ? o[n] : d; }, set: function(n, v){ o[n] = v; try{ localStorage.setItem(k, JSON.stringify(o)); }catch(e){} } }; })();

/* Papier-Risskante (wie die ausgerissenen Ränder im Buch) */
function riss(seed, farbe){
  var s = seed || 7, pts = [];
  function r(){ s = (s * 9301 + 49297) % 233280; return s / 233280; }
  for(var x = 1000; x >= 0; x -= 6 + r() * 14) pts.push(x.toFixed(1) + " " + (2 + r() * 6.5).toFixed(1));
  return '<div class="riss u"><svg viewBox="0 0 1000 9" preserveAspectRatio="none"><path fill="' + farbe + '" d="M0 0 H1000 V' + pts.join(" L") + ' L0 4 Z"/></svg></div>';
}

/* ---------- Bereiche ---------- */
var REITER = [
  { id: "stadt", name: "Die Stadt", unter: [["stadt", "Die Stadt"], ["stadt/erschaffen", "Die Stadt erschaffen"], ["stadt/bezirke", "Bezirke"], ["stadt/plan", "Stadtplan"]] },
  { id: "regeln", name: "Regeln", unter: [["regeln/grund", "Grundregeln"], ["regeln/kampf", "Kampf"], ["regeln/charakter", "Charaktere"], ["regeln/uebersicht", "Regelübersicht"]] },
  { id: "klassen", name: "Klassen", unter: [["klassen/klinge", "Klinge"], ["klassen/revolverheld", "Revolverheld"], ["klassen/arkanist", "Arkanist"], ["klassen/taktiker", "Taktiker"], ["klassen/boegen", "Charakterbögen"]] },
  { id: "jagden", name: "Jagden", unter: [["jagden/entwerfen", "Eine Jagd entwerfen"], ["jagden/untot", "Herr der (Un)toten"], ["jagden/kult", "Kult der Ausgerenkten Hand"], ["jagden/ruf", "Reputation"]] },
  { id: "bestiarium", name: "Bestiarium", unter: [["bestiarium", "Bestiarium"], ["bestiarium/jagden", "Aus den Jagden"]] },
  { id: "leitung", name: "Spielleitung", unter: [["leitung/rat", "Ratschläge"], ["leitung/monster", "Monster erschaffen"], ["leitung/jagd", "Eine Jagd entwerfen"], ["leitung/tafel", "Kampftafel"]] }
];
var VIEWS = {};
var HP = [];   /* aktuelle Hash-Teile */

function kopf(reiterId, unterHash, rechts){
  var h = "";
  REITER.forEach(function(r){ h += '<a class="' + (r.id === reiterId ? "on" : "") + '" onclick="go(\'' + r.unter[0][0] + '\')">' + esc(r.name.toUpperCase()) + '</a>'; });
  document.getElementById("ktabs").innerHTML = reiterId ? h : "";
  if(!reiterId) return "";
  var R = REITER.filter(function(r){ return r.id === reiterId; })[0];
  var u = '<nav class="unter" id="unter">' + R.unter.map(function(x){
    var on = unterHash === x[0];
    return '<a class="' + (on ? "on" : "") + '" onclick="go(\'' + x[0] + '\')">' + esc(x[1].toUpperCase()) + '</a>';
  }).join("") + (rechts ? '<span class="rechts">' + rechts + '</span>' : "") + riss(11, "#dae5f2") + '</nav>';
  return u;
}

function setTheme(t){ document.body.className = document.body.className.replace(/\bth-\S+/g, "").trim() + " th-" + t; }

function render(){
  var h = (location.hash || "#start").slice(1) || "start";
  HP = h.split("/").map(decodeURIComponent);
  var v = VIEWS[HP[0]] || VIEWS.start;
  document.body.style.removeProperty("--bzbg");
  var app = document.getElementById("app");
  var out = v(HP) || "";
  app.innerHTML = out;
  wireUp(app);
  if(!window.__slScroll) window.scrollTo(0, 0);
  window.__slScroll = false;
  if(SL._nach){ var f = SL._nach; SL._nach = null; setTimeout(f, 30); }
  document.title = "Slayers" + (document.querySelector("#unter a.on") ? " – " + document.querySelector("#unter a.on").textContent.charAt(0) + document.querySelector("#unter a.on").textContent.slice(1).toLowerCase() : "");
}
window.addEventListener("hashchange", render);

/* ---------- Text-Aufbereitung ---------- */
var HWZ = 0;
function fmt(html, ctx){
  return String(html || "")
    .replace(/\{S:(\d+)\}/g, function(_, n){ return szl("core", +n); })
    .replace(/\{A:(\d+)\}/g, function(_, n){ return szl("alm", +n); })
    .replace(/\{M:([a-z0-9-]+)\}/g, function(_, id){ var m = monster(id); return m ? '<div class="mk-ein">' + mkarte(m) + '</div>' : ""; })
    .replace(/<ul class="hw">/g, function(){ return '<ul class="hw" data-k="' + (ctx || location.hash) + '#' + (HWZ++) + '">'; });
}
function wireUp(root){
  HWZ = 0;
  root.querySelectorAll("ul.hw").forEach(function(ul){
    var k = ul.dataset.k, weg = ST.get("hw", {})[k] || [];
    [].forEach.call(ul.children, function(li, i){ if(weg.indexOf(i) >= 0) li.classList.add("weg"); });
  });
}
document.addEventListener("click", function(e){
  var a = e.target.closest && e.target.closest(".sz[data-s]");
  if(a){ e.preventDefault(); e.stopPropagation(); openBook(a.dataset.b, +a.dataset.s); return; }
  var li = e.target.closest && e.target.closest("ul.hw>li, .ger[data-k]");
  if(li && !e.target.closest("a")){
    var k, i;
    if(li.classList.contains("ger")){ k = li.dataset.k; i = +li.dataset.i; }
    else { k = li.parentNode.dataset.k; i = [].indexOf.call(li.parentNode.children, li); }
    var all = ST.get("hw", {}), L = all[k] || [], p = L.indexOf(i);
    if(p >= 0) L.splice(p, 1); else L.push(i);
    all[k] = L; ST.set("hw", all); li.classList.toggle("weg", p < 0);
  }
}, true);

/* ---------- Monster ---------- */
function monster(id){ for(var i = 0; i < SL.monster.length; i++) if(SL.monster[i].id === id) return SL.monster[i]; return null; }
var QUELLE = { "bestiarium": "Bestiarium", "jagd-untot": "Herr der (Un)toten", "jagd-kult": "Kult der Ausgerenkten Hand", "jagd-ruf": "Reputation", "bezirk": "Bezirk", "leitung": "Monster erschaffen" };
function mkarte(m, opt){
  opt = opt || {};
  function liste(L){ return (L || []).map(function(a){ return '<div class="ak">' + (a[0] ? '<b>' + esc(a[0]) + ':</b> ' : "") + fmt(a[1]) + '</div>'; }).join(""); }
  var h = '<div class="mk" id="mk-' + m.id + '" data-id="' + m.id + '"><div class="kz"><span class="name">' + esc(m.name) + '</span><span class="wt">LP<b>' + esc(m.lp) + '</b>TEMPO<b>' + esc(m.tempo) + '</b></span></div>';
  if(m.text) h += '<p>' + fmt(m.text) + '</p>';
  if(m.passiv && m.passiv.length) h += '<span class="lb">PASSIV</span>' + liste(m.passiv);
  if(m.aktionen && m.aktionen.liste && m.aktionen.liste.length) h += '<span class="lb">AKTIONEN' + (m.aktionen.n ? ": " + esc(m.aktionen.n) : "") + (m.aktionen.zusatz ? ' <small>' + esc(m.aktionen.zusatz) + '</small>' : "") + '</span>' + liste(m.aktionen.liste);
  if(m.reaktion && m.reaktion.length) h += '<span class="lb">REAKTION</span>' + liste(m.reaktion);
  (m.sonst || []).forEach(function(x){ h += '<span class="lb">' + esc(x.titel) + '</span><div class="ak">' + fmt(x.text) + '</div>'; });
  var dazu = SL_KT.hat(m.id);
  h += '<div class="fuss">' + (opt.herk && QUELLE[m.quelle] ? '<span class="herk">' + esc(m.quelle === "bezirk" && m.bezirk && SL.bezirke[m.bezirk] ? SL.bezirke[m.bezirk].name : QUELLE[m.quelle]) + '</span>' : "") + szl(m.buch, m.s) +
    '<span class="plus' + (dazu ? " ok" : "") + '" onclick="event.stopPropagation();SL_KT.add(\'' + m.id + '\',this)" title="Zur Kampftafel hinzufügen">' + (dazu ? "✓ " : "+ ") + 'KAMPFTAFEL</span></div></div>';
  return h;
}
/* Kampftafel-Schnittstelle (wird in kampftafel.js ausgebaut) */
var SL_KT = window.SL_KT || { hat: function(){ return 0; }, add: function(){}, addViele: function(){} };

/* ---------- Seiten mit Seitenleiste ---------- */
function plain(h){ return String(h || "").replace(/<[^>]+>/g, " ").replace(/\{[SAM]:[^}]+\}/g, "").replace(/\s+/g, " ").trim(); }
function gruppen(abs){
  var G = [], cur = null, len = 0;
  abs.forEach(function(a){
    var l = plain(a.html).length, numm = /^(Akt|Teil|Schritt|Phase)\b|^\d/.test(a.titel || "");
    if(cur && !numm && !cur.numm && len < 1300 && (l < 900 || len < 500)){ cur.L.push(a); len += l; return; }
    cur = { L: [a], numm: numm }; len = l; G.push(cur);
  });
  return G.map(function(g){ return g.L; });
}
function titelKurz(t){ return String(t || "").split(":")[0]; }
function seitenleiste(base, G, gi, extra){
  var h = '<nav class="sl" id="sl">';
  G.forEach(function(g, i){
    var a = '<a class="' + (i === gi ? "on" : "") + '" onclick="go(\'' + base + "/" + g[0].id + '\')">' + esc(titelKurz(g[0].titel)) + '</a>';
    h += i === 0 ? '<div class="erst">' + a + '<button class="fold fx" onclick="slFold()" title="Seitenleiste einklappen (<)" aria-label="Seitenleiste einklappen">‹</button></div>' : a;
    if(i === gi && g.length > 1) h += '<div class="unterp">' + g.slice(1).map(function(x){ return '<span onclick="slZu(\'' + x.id + '\')">' + esc(titelKurz(x.titel)) + '</span>'; }).join("") + '</div>';
  });
  return h + (extra || "") + '</nav>';
}
function slFold(){ var z = !document.body.classList.contains("sl-zu"); document.body.classList.toggle("sl-zu", z); ST.set("slzu", z); }
function slZu(id){ var e = document.getElementById("a-" + id); if(e) window.scrollTo({ top: e.getBoundingClientRect().top + scrollY - 120, behavior: "smooth" }); }
function absHtml(a, buch, opt){
  opt = opt || {};
  var l = plain(a.html).length, spalten = opt.spalten !== false && l > 1400 && !/<table/.test(a.html);
  return '<section class="abs" id="a-' + a.id + '"><h2>' + esc(a.titel) + szl(a.buch || buch, a.s) + '</h2>' +
    '<div class="' + (spalten ? "spalten" : "einsp") + '">' + fmt(a.html) + '</div></section>';
}
function seiteView(key, base, opt){
  opt = opt || {};
  var S = SL.seiten[key];
  if(!S) return '<div class="leer">Inhalt folgt …</div>';
  var G = gruppen(S.abschnitte || []), sub = HP[opt.tiefe || 2], gi = 0;
  if(sub) G.forEach(function(g, i){ g.forEach(function(a){ if(a.id === sub) gi = i; }); });
  if(sub && G[gi] && G[gi][0].id !== sub) SL._nach = function(){ slZu(sub); };
  var g = G[gi] || [];
  return '<div class="seite">' + seitenleiste(base, G, gi, opt.slExtra) + '<div class="inhalt">' + (opt.kopf && gi === 0 ? opt.kopf : "") +
    g.map(function(a){ return absHtml(a, S.buch, opt); }).join("") + '</div></div>';
}

/* ---------- Startseite ---------- */
var JAGD_KARTEN = [["untot", "Herr der (Un)toten", "jagd-untot-kopf.webp", "The Barrows"], ["kult", "Kult der Ausgerenkten Hand", "jagd-kult.webp", "Revulsion"], ["ruf", "Reputation", "jagd-ruf.webp", "Opaline"]];
var BZ_CORE = ["slayers-row", "wych-wood", "librarium", "underground", "chromatic-bazaar", "agora", "wharf"];
var BZ_ALM = ["ancients-arch", "boca-de-lobo", "the-canvas", "gaspardly-hollow", "the-graveway", "janus", "little-khoi", "the-orchard", "third-inochian", "vihara-jagat"];
VIEWS.start = function(){
  setTheme("start"); kopf("");
  var B = [
    ["stadt", "Die Stadt", "bezirke-collage.webp", "object-position:50% 20%", "#1d2546"],
    ["regeln", "Regeln", "regel4.webp", "object-position:50% 0;height:150%", "#232934"],
    ["klassen", "Klassen", "kl-klinge.webp", "object-position:62% 10%;transform:scale(1.25);transform-origin:60% 15%", "#6f846f"],
    ["jagden", "Jagden", "jagd-kroko.webp", "object-position:50% 40%", "#121a1e"],
    ["bestiarium", "Bestiarium", "sl-art3.webp", "object-position:50% 12%", "#2b2a40"],
    ["leitung", "Spielleitung", "sl-art1.webp", "object-position:50% 20%", "#2f3a2a"]
  ];
  var h = '<section class="held"><img class="bg" src="img/rueckseite-gross.webp" alt=""><div class="inh"><img src="../assets/logos/slayers.webp" alt="Slayers"><div class="zeile">Monsterjagd in einer verfluchten Stadt.<br><span>Also, an die Arbeit.</span></div></div></section>';
  h += '<div class="bereiche">' + B.map(function(b){
    var R = REITER.filter(function(r){ return r.id === b[0]; })[0];
    return '<div class="ber" style="--b:' + b[4] + '" onclick="go(\'' + R.unter[0][0] + '\')"><div class="bild"><img src="img/' + b[2] + '" style="' + b[3] + '" alt=""></div><h2>' + b[1] + '</h2><ul>' +
      R.unter.map(function(u){ return '<li onclick="event.stopPropagation();go(\'' + u[0] + '\')">' + esc(u[1]) + '</li>'; }).join("") + '</ul></div>';
  }).join("") + '</div>';
  h += '<section class="abschn"><h3>Jagden</h3><div class="jagden3">' + JAGD_KARTEN.map(function(j){
    return '<div class="jg" onclick="go(\'jagden/' + j[0] + '\')"><img src="img/' + j[2] + '" alt=""><h4>' + j[1] + '</h4><div class="bz">' + j[3] + '</div></div>';
  }).join("") + '</div>';
  h += '<h3 style="margin-top:44px">Bezirke</h3><div class="bezstreifen">' + BZ_CORE.map(function(b){ return '<div onclick="go(\'stadt/bezirk/' + b + '\')" title="' + esc(bzName(b)) + '"><img src="img/bz-' + b + '.webp" alt="' + esc(bzName(b)) + '"></div>'; }).join("") + '</div><div class="lbl"><span>GRUNDBUCH</span></div>';
  h += '<div class="bezstreifen alm">' + BZ_ALM.map(function(b){ return '<div onclick="go(\'stadt/bezirk/' + b + '\')" title="' + esc(bzName(b)) + '"><img src="img/bz-' + b + '.webp" alt="' + esc(bzName(b)) + '"></div>'; }).join("") + '</div><div class="lbl"><span>ALMANACH</span></div></section>';
  return h;
};
var BZ_INFO = {
  "slayers-row": ["Slayer’s Row", "#58bea0"], "wych-wood": ["Wych Wood", "#f9be3e"], "librarium": ["Librarium", "#ef7022"], "underground": ["Underground", "#d7df22"],
  "chromatic-bazaar": ["Chromatic Bazaar", "#92268f", "#4eadbc"], "agora": ["Agora", "#be1e2d"], "wharf": ["The Wharf", "#f7954b"],
  "ancients-arch": ["Ancient’s Arch", "#cc7e2c"], "boca-de-lobo": ["Boca de Lobo", "#edc22f"], "the-canvas": ["The Canvas", "#66cdee"], "gaspardly-hollow": ["Gaspardly Hollow", "#bcdfb8", "#bb68a9"],
  "the-graveway": ["The Graveway", "#9dbc6c"], "janus": ["Janus", "#f2693d", "#a1374e"], "little-khoi": ["Little Khói", "#eb4624", "#6cbe45"], "the-orchard": ["The Orchard", "#cec334"],
  "third-inochian": ["The Third Inochian", "#7561ab"], "vihara-jagat": ["Vikara Jagat", "#38bdaf", "#d47184"]
};
function bzName(id){ return (SL.bezirke[id] && SL.bezirke[id].name) || (BZ_INFO[id] || [id])[0]; }

/* ---------- Text-Bereiche ---------- */
VIEWS.regeln = function(P){
  var k = P[1] || "grund";
  setTheme(k === "kampf" ? "kampf" : "regeln");
  var kb = k === "kampf" ? '<div class="kopfbild"><img src="img/kampf.webp" alt=""><h1>Kampf</h1></div>' : k === "grund" ? '<div class="kopfbild" style="background:#232934"><img src="img/regel4.webp" alt="" style="top:-60px"><h1>Grundregeln</h1></div>' : "";
  return kopf("regeln", "regeln/" + k) + seiteView("regeln/" + k, "regeln/" + k, { kopf: kb });
};
VIEWS.leitung = function(P){
  var k = P[1] || "rat";
  if(k === "tafel"){ setTheme("tafel"); return kopf("leitung", "leitung/tafel") + (window.kampftafelView ? kampftafelView(P) : ""); }
  setTheme("leitung");
  if(k === "jagd") return kopf("leitung", "leitung/jagd") + seiteView("jagden/entwerfen", "leitung/jagd");
  return kopf("leitung", "leitung/" + k) + seiteView("leitung/" + k, "leitung/" + k);
};

/* ---------- Burger-Menü ---------- */
function buildMenu(){
  var h = '<button class="zu" onclick="openMenu(false)" aria-label="Schließen">✕</button><h3>Slayers</h3>';
  REITER.forEach(function(r){ h += '<h4>' + esc(r.name) + '</h4>' + r.unter.map(function(u){ return '<a onclick="openMenu(false);go(\'' + u[0] + '\')">' + esc(u[1]) + '</a>'; }).join(""); });
  h += '<h4>Bücher</h4><a onclick="openMenu(false);openBook(\'core\',1)">Grundbuch (EN)</a><a onclick="openMenu(false);openBook(\'alm\',1)">Almanac (EN)</a>';
  h += '<h4>Werkzeuge</h4><a onclick="openMenu(false);window.Galerie&&Galerie.open(\'slayers\')">Galerie</a><a onclick="openMenu(false);window.sucheOpen&&sucheOpen()">Suche <small style="opacity:.5">(f)</small></a>';
  h += '<p style="margin-top:22px">Slayers von Spencer Campbell (Gila RPGs), CC BY 4.0. Almanac: Spencer Campbell u. a.</p>';
  document.getElementById("mmP").innerHTML = h;
}
function openMenu(on){ if(on) buildMenu(); document.getElementById("mmB").classList.toggle("on", on); document.getElementById("mmP").classList.toggle("on", on); }
document.addEventListener("keydown", function(e){
  if(/INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || "") || (e.target && e.target.isContentEditable) || e.ctrlKey || e.metaKey || e.altKey) return;
  if(e.key === "Escape"){
    var offen = document.querySelector(".modal,.gzoom") || document.getElementById("mmP").classList.contains("on");
    openMenu(false); document.querySelectorAll(".modal,.gzoom").forEach(function(m){ m.remove(); });
    if(!offen && HP[0] !== "start"){ var p = HP.slice(); p.pop(); go(p.length ? p.join("/") : "start"); }
  }
});
if(ST.get("slzu", false)) document.body.classList.add("sl-zu");
