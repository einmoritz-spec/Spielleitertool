/* DAGGERHEART – Hash-Router. Routen:
   #start · #ch/<unter>[/<id>] · #re/<unter> · #sl/<unter> · #ge/<unter>[/<id>] · #kr/<rahmen>/<abschnitt>
   Spätere Etappen registrieren ihre Ansichten mit  DH.view("ch/klassen", function(args){ return html; })
   (Schlüssel = "<bereich>/<unter>" oder "<bereich>"; args = Rest der Route nach dem Schlüssel). Siehe plan/daggerheart/DATENFORMAT.md */
"use strict";
var APP = document.getElementById("app");
function esc(s){ return String(s == null ? "" : s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
function md(s){ return esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*(.+?)\*/g, "<i>$1</i>").replace(/\n/g, "<br>"); }
function UI(n){ return "img/ui/" + n + ".webp"; }
function go(h){ if(location.hash === "#" + h) render(); else location.hash = h; }
function openBook(p){ try{ BV.open("dh_core", p || 1); }catch(e){} }
/* Seitenlink „S. 12“ (Buchseite; PDF-Seite = Buchseite + 1) – dezent, nur in Detailansichten */
function pgl(p, txt){ var n = parseInt(String(p || "").replace(/\D/g, ""), 10); return n ? '<span class="pg" onclick="event.stopPropagation();openBook(' + n + ')">' + (txt || "S. " + n) + "</span>" : ""; }
window.addEventListener("hashchange", function(){ render(); });
function modal(html){
  var m = document.createElement("div"); m.className = "modal"; m.innerHTML = "<div>" + html + "</div>";
  m.onclick = function(e){ if(e.target === m) m.remove(); };
  document.body.appendChild(m); return m;
}

var DH = window.DH = {views: {}, view: function(k, fn){ DH.views[k] = fn; }};
function nav(id){ return DH_NAV.filter(function(n){ return n.id === id; })[0]; }
function rahmen(id){ return DH_RAHMEN.filter(function(r){ return r.id === id; })[0]; }

/* ---------- Startseite (Entwurf m1) ---------- */
function wimpel(k){ var hell = k === "bone" || k === "splendor"; return '<span class="wimpel' + (hell ? " dunkel" : "") + '" style="background-image:url(' + UI("banner-" + k) + ')"><img src="' + UI("ico-" + k) + '" alt=""></span>'; }
function viewStart(){
  var ber = DH_NAV.map(function(n){
    return '<div class="ber"><a class="bild" href="#' + n.id + "/" + n.unter[0][0] + '" style="background-image:url(' + UI(n.bild) + ");background-position:" + n.pos + '"><h3>' + esc(n.t) + "</h3></a><ul>" +
      n.start.map(function(s){ return '<li><a href="#' + n.id + "/" + s[1] + '">' + esc(s[0]) + "</a></li>"; }).join("") + "</ul></div>";
  }).join("");
  var kl = DH_KLASSEN.map(function(k){
    return '<a class="kl" href="#ch/klassen/' + k[0] + '"><img class="f" src="' + UI("klasse-" + k[0]) + '" alt="" style="' + (k[5] || "") + '"><span class="fuss"><span class="n">' + esc(k[1]) + '</span><span class="dom">' + wimpel(k[3]) + wimpel(k[4]) + "</span></span></a>";
  }).join("");
  var dom = DH_DOMAENEN.map(function(d){
    return '<a class="do" href="#ch/domaenen/' + d[0] + '"><span class="b' + (d[4] ? " dunkel" : "") + '" style="background-image:url(' + UI("banner-" + d[3]) + ')"><img src="' + UI("ico-" + d[3]) + '" alt=""></span><span class="n">' + esc(d[1]) + "</span></a>";
  }).join("");
  var ra = DH_RAHMEN.map(function(r, i){
    return '<a class="ra' + (i === 0 ? " auf" : "") + '" href="#kr/' + r.id + '/ueberblick" style="background-image:url(' + UI("rahmen-" + r.bild) + ')"><span class="n">' + esc(r.t) + '<span class="k">' + "<i></i>".repeat(r.k) + '</span><span class="p">' + esc(r.z) + "</span></span></a>";
  }).join("");
  return '<div class="held"></div><div class="wrap"><div class="bereiche">' + ber + '</div>' +
    '<section class="sek"><h2 class="zt">Klassen</h2><div class="strich"></div><div class="klassen">' + kl + "</div></section>" +
    '<section class="sek"><h2 class="zt">Domänen</h2><div class="strich"></div><div class="domaenen">' + dom + "</div></section>" +
    '<section class="sek"><h2 class="zt">Kampagnenrahmen</h2><div class="strich"></div><div class="rahmen">' + ra + "</div></section></div>";
}
function startNach(){
  var R = document.querySelectorAll(".rahmen .ra");
  [].forEach.call(R, function(e){ e.onmouseenter = function(){ [].forEach.call(R, function(x){ x.classList.remove("auf"); }); e.classList.add("auf"); }; });
}

/* ---------- Platzhalter (bis die Etappe gebaut ist): nur der Name ---------- */
function viewPlatz(titel){ return '<div class="platz"><h1>' + esc(titel) + "</h1></div>"; }

/* ---------- Render ---------- */
function route(){ var p = (location.hash || "#start").slice(1).split("/").filter(Boolean).map(decodeURIComponent); return p.length ? p : ["start"]; }
function render(){
  var h = route(), b = h[0], out = "", y = scrollY, same = window.__lh === location.hash; window.__lh = location.hash;
  var N = nav(b), R = b === "kr" ? rahmen(h[1]) : null;
  document.body.classList.toggle("start", b === "start" || (!N && !R));
  if(b === "start" || (!N && !R)){ out = viewStart(); h = ["start"]; }
  else if(R){
    var ab = h[2] || "ueberblick", fn = DH.views["kr/" + ab] || DH.views["kr"];
    out = fn ? fn(h.slice(1)) : viewPlatz(R.t);
  } else {
    var u = N.unter.filter(function(x){ return x[0] === h[1]; })[0] || N.unter[0];
    if(!h[1] || h[1] !== u[0]){ location.replace("#" + b + "/" + u[0]); return; }
    var f = DH.views[b + "/" + u[0]] || DH.views[b];
    out = f ? f(h.slice(2)) : viewPlatz(u[1]);
  }
  APP.innerHTML = out; scrollTo(0, same ? y : 0);
  if(h[0] === "start") startNach();
  leisten(h);
  if(window.afterRender) afterRender();
}
/* Kopfzeile: vier Bereiche als Reiter; der aktive geht in die Unterleiste über. Kampagnenrahmen: eigene Leiste mit den Buchabschnitten */
function leisten(h){
  var tabs = document.getElementById("ktabs"), un = document.getElementById("unter"), b = h[0], N = nav(b), R = b === "kr" ? rahmen(h[1]) : null;
  tabs.innerHTML = b === "start" ? "" : DH_NAV.map(function(n){ return '<a href="#' + n.id + "/" + n.unter[0][0] + '" class="' + (n.id === b ? "on" : "") + '">' + esc(n.t) + "</a>"; }).join("");
  var L = N ? N.unter.map(function(u){ return [b + "/" + u[0], u[1], u[0] === (h[1] || N.unter[0][0])]; }) : R ? DH_RAHMEN_ABS.map(function(a){ return ["kr/" + R.id + "/" + a[0], a[1], a[0] === (h[2] || "ueberblick")]; }) : [];
  un.innerHTML = L.map(function(l){ return '<a href="#' + l[0] + '" class="' + (l[2] ? "on" : "") + '">' + esc(l[1]) + "</a>"; }).join("");
  document.body.classList.toggle("mitunter", L.length > 1);
  document.body.classList.toggle("rahmenleiste", !!R);
  var t = b === "start" ? "Daggerheart" : (R ? R.t : N.t) + " – Daggerheart"; document.title = t;
}
function buildMenu(){
  document.getElementById("mmP").innerHTML = "<h3>Bereiche</h3>" + DH_NAV.map(function(n){ return '<button onclick="openMenu(false);go(\'' + n.id + "/" + n.unter[0][0] + '\')">' + esc(n.t) + "</button>"; }).join("") +
    "<h3>Kampagnenrahmen</h3>" + DH_RAHMEN.map(function(r){ return '<button onclick="openMenu(false);go(\'kr/' + r.id + '/ueberblick\')">' + esc(r.t) + "</button>"; }).join("") +
    "<h3>Buch</h3>" + DH_BUECHER.map(function(b){ return '<button onclick="openMenu(false);openBook(1)">' + esc(b.name) + "<i>" + b.lang + "</i></button>"; }).join("") +
    '<h3>PDF</h3><button onclick="openMenu(false);modal(BV.settingsHTML())">PDF hochladen …</button>';
}
function openMenu(on){ if(on) buildMenu(); document.getElementById("mmB").classList.toggle("on", on); document.getElementById("mmP").classList.toggle("on", on); }

document.addEventListener("keydown", function(e){
  if(/INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || "") || e.ctrlKey || e.metaKey || e.altKey) return;
  if(e.key === "Escape"){
    var offen = document.querySelector(".modal,.gzoom,.gal") || document.getElementById("mmP").classList.contains("on");
    openMenu(false); document.querySelectorAll(".modal,.gzoom").forEach(function(m){ m.remove(); });
    if(!offen && route()[0] !== "start") go("start");
  }
});
/* Taste h: Kopfzeile und Leiste aus/ein; am oberen Rand holt die Maus sie zurück */
(function(){
  var aus = false, t = 0;
  function setze(v){ document.body.classList.toggle("weg", v); }
  document.addEventListener("keydown", function(e){
    if(/INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || "") || e.ctrlKey || e.metaKey || e.altKey) return;
    if(e.key === "h" || e.key === "H"){ aus = !aus; setze(aus); }
  });
  document.addEventListener("mousemove", function(e){
    if(!aus) return;
    if(e.clientY < 24){ clearTimeout(t); setze(false); }
    else if(e.clientY > 130 && !document.body.classList.contains("weg")){ clearTimeout(t); t = setTimeout(function(){ if(aus) setze(true); }, 250); }
  });
})();
