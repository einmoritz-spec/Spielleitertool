/* SLAYERS – Jagden (S. 59–73) und Bestiarium (S. 74–89) */
var JAGD_KOPF = { untot: ["jagd-untot-kopf.webp", "0 -150px"], kult: ["jagd-kult.webp", "0 -230px"], ruf: ["jagd-ruf.webp", "0 -300px"] };
function jagdView(id){
  var J = SL.jagden[id];
  if(!J) return '<div class="leer">Inhalt folgt …</div>';
  var A = J.abschnitte || [], sub = HP[2], gi = 0;
  var G = gruppen(A);
  if(sub) G.forEach(function(g, i){ g.forEach(function(a){ if(a.id === sub) gi = i; }); });
  if(sub && G[gi] && G[gi][0].id !== sub) SL._nach = function(){ slZu(sub); };
  var g = G[gi] || [], ids = [];
  g.forEach(function(a){
    (a.monster || []).forEach(function(m){ if(ids.indexOf(m) < 0) ids.push(m); });
    String(a.html || "").replace(/\{M:([a-z0-9-]+)\}/g, function(_, m){ if(ids.indexOf(m) < 0) ids.push(m); });
  });
  ids = ids.filter(function(m){ return monster(m); });
  var kt = ids.length ? '<span class="knopf gold kt" onclick="SL_KT.addViele([' + ids.map(function(m){ return "'" + m + "'"; }).join(",") + '],this)">+ Kampftafel: alle Gegner</span>' : "";
  var kb = JAGD_KOPF[id] || [];
  var h = '<div class="kb"><img src="img/' + kb[0] + '" alt="" style="top:' + (kb[1] || "0").split(" ")[1] + '"><h1>' + esc(J.titel) + '</h1><div class="bz">' + esc((J.untertitel || J.en || "").toUpperCase()) + '</div></div>';
  h += '<div class="seite jagd">' + seitenleiste("jagden/" + id, G, gi, kt) + '<div class="inhalt"><div class="inh"><div class="txt">' +
    g.map(function(a){ return '<section class="abs" id="a-' + a.id + '"><h2>' + esc(a.titel) + szl(J.buch || "core", a.s) + '</h2>' + fmt(String(a.html || "").replace(/\{M:[a-z0-9-]+\}/g, "")) + '</section>'; }).join("") +
    '</div><div class="monst">' + ids.map(function(m){ return mkarte(monster(m)); }).join("") + '</div></div></div></div>';
  return h;
}
VIEWS.jagden = function(P){
  var k = P[1] || "entwerfen";
  if(k === "entwerfen"){ setTheme("regeln"); return kopf("jagden", "jagden/entwerfen") + seiteView("jagden/entwerfen", "jagden/entwerfen", { kopf: '<div class="kopfbild" style="background:#121a1e"><img src="img/jagd-kroko.webp" alt="" style="top:-260px;width:50%"><h1>Die Jagd</h1></div>' }); }
  setTheme("jagden");
  return kopf("jagden", "jagden/" + k) + jagdView(k);
};

/* ---------- Bestiarium ---------- */
function jagdMonster(){
  var ids = [];
  Object.keys(SL.jagden).forEach(function(j){ (SL.jagden[j].abschnitte || []).forEach(function(a){
    (a.monster || []).forEach(function(m){ if(ids.indexOf(m) < 0) ids.push(m); });
    String(a.html || "").replace(/\{M:([a-z0-9-]+)\}/g, function(_, m){ if(ids.indexOf(m) < 0) ids.push(m); });
  }); });
  SL.monster.forEach(function(m){ if(/^jagd-/.test(m.quelle) && ids.indexOf(m.id) < 0) ids.push(m.id); });
  return ids.map(monster).filter(Boolean);
}
function bestListe(jagd){
  return jagd ? jagdMonster() : SL.monster.filter(function(m){ return m.quelle === "bestiarium"; });
}
function zahl(x){ var n = parseFloat(x); return isNaN(n) ? 999 : n; }
VIEWS.bestiarium = function(P){
  setTheme("bestiarium");
  var jagd = P[1] === "jagden", ord = ST.get("bord", "az"), L = bestListe(jagd).slice();
  if(ord === "lp") L.sort(function(a, b){ return zahl(a.lp) - zahl(b.lp) || a.name.localeCompare(b.name, "de"); });
  else if(ord === "tempo") L.sort(function(a, b){ return zahl(a.tempo) - zahl(b.tempo) || a.name.localeCompare(b.name, "de"); });
  else if(ord === "az") L.sort(function(a, b){ return a.name.localeCompare(b.name, "de"); });
  var r = '<i>ORDNEN</i>' + [["az", "A–Z"], ["lp", "LP"], ["tempo", "TEMPO"], ["buch", "BUCH"]].map(function(o){ return '<a class="' + (ord === o[0] ? "on" : "") + '" onclick="ST.set(\'bord\',\'' + o[0] + '\');render()">' + o[1] + '</a>'; }).join("");
  var h = kopf("bestiarium", jagd ? "bestiarium/jagden" : "bestiarium", r) + '<div class="bwrap"><div class="bspalten" id="bsp">';
  var intro = !jagd && SL.seiten["bestiarium/intro"];
  if(intro) h += '<div class="bintro">' + intro.abschnitte.map(function(a){ return fmt(a.html); }).join("") + '</div>';
  h += L.map(function(m){ return mkarte(m, { herk: jagd }); }).join("") + '</div>';
  h += '<aside class="reg"><h3>' + (jagd ? "Aus den Jagden" : "Bestiarium") + '</h3><input class="such" id="bsuch" placeholder="Monster suchen …" oninput="bFilter(this.value)" autocomplete="off"><ul>' +
    L.map(function(m){ return '<li data-id="' + m.id + '" onclick="bZu(\'' + m.id + '\')">' + esc(m.name) + '<span>' + esc(m.lp) + '·' + esc(m.tempo) + '</span></li>'; }).join("") + '</ul>' +
    (jagd ? "" : '<div class="bild"><img src="img/sl-art3.webp" alt=""></div>') + '</aside></div>';
  if(P[2]) SL._nach = function(){ bZu(P[2]); };
  return h;
};
function bZu(id){
  var e = document.getElementById("mk-" + id); if(!e) return;
  document.querySelectorAll(".mk.hl").forEach(function(x){ x.classList.remove("hl"); }); e.classList.add("hl");
  window.scrollTo({ top: e.getBoundingClientRect().top + scrollY - 130, behavior: "smooth" });
  document.querySelectorAll(".reg li").forEach(function(li){ li.classList.toggle("on", li.dataset.id === id); });
}
function bFilter(q){
  q = String(q || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  document.querySelectorAll("#bsp .mk").forEach(function(e){ var t = e.textContent.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); e.style.display = !q || t.indexOf(q) >= 0 ? "" : "none"; });
  document.querySelectorAll(".reg li").forEach(function(li){ var e = document.getElementById("mk-" + li.dataset.id); li.style.display = e && e.style.display === "none" ? "none" : ""; });
}
