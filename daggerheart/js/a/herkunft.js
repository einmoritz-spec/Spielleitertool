/* Etappe A – Abstammungen und Gemeinschaften: Raster, Detailseiten, Mischabstammung */
"use strict";
(function(){
var DHA = window.DHA;
var AB = ["klank","drakona","zwerg","elf","fee","faun","firbolg","fungril","galapa","riese","goblin","halbling","mensch","infernis","katari","ork","ribbet","simiah"];
var GE = ["hochgeborene","wissensgeborene","ordnungsgeborene","kammgeborene","seegeborene","listgeborene","untergeborene","wandergeborene","wildgeborene"];
DHA.AB = AB; DHA.GE = GE;
function bilder(id){ return DHA.bild[id] || []; }
var HAUPT={firbolg:"abstammung-firbolg-s59-2",ork:"abstammung-ork-s68-2",ribbet:"abstammung-ribbet-s69-2"};
function haupt(id){ if(HAUPT[id]) return [HAUPT[id]]; var b = bilder(id).filter(function(x){ return !x[3] && !/-2$/.test(x[0]); }); return b[0] || bilder(id)[0]; }
/* ---------- Raster ---------- */
function rasterAb(){
  var hi = DHA.hi.ab;
  var tiles = AB.map(function(id){
    var A = DHA.ab[id], h = haupt(id);
    return '<a class="abt" href="#ch/abstammungen/' + id + '"><span class="ab-bild"><img loading="lazy" src="' + DHA.bimg(h[0]) + '" alt=""></span><span class="n">' + esc(A.name) + "</span></a>";
  }).join("");
  var m = haupt("mischung");
  return '<div class="aw herk"><header class="lk gk0"><h1>Abstammungen</h1></header><div class="hein">' + hi.p.map(function(p){ return "<p>" + md(p) + "</p>"; }).join("") + '</div><div class="agrid">' + tiles + "</div>" +
    '<a class="misch" href="#ch/abstammungen/mischung"><span class="mb"><img loading="lazy" src="' + DHA.bimg(m[0]) + '" alt=""></span><span class="mt"><b>Mischabstammung</b><span>Du willst einen Charakter, der mehrere Abstammungen verbindet? Wähle zwei Merkmale aus der Ahnenreihe deines Charakters.</span></span></a></div>';
}
function rasterGe(){
  var hi = DHA.hi.ge;
  var tiles = GE.map(function(id){
    var G = DHA.ge[id];
    return '<a class="gt" href="#ch/gemeinschaften/' + id + '" style="background-image:url(' + DHA.kimg("gemeinschaft-" + id + "-karte") + ')"><span class="n">' + esc(G.name) + "</span></a>";
  }).join("");
  return '<div class="aw herk"><header class="lk gk0"><h1>Gemeinschaften</h1></header><div class="hein">' + hi.p.map(function(p){ return "<p>" + md(p) + "</p>"; }).join("") + '</div><div class="tip tbreit"><b>Tipp</b>' + md(hi.tip) + '</div><div class="ggrid">' + tiles + "</div></div>";
}
/* ---------- Detail ---------- */
function galerie(id, nurSkizzen){
  var L = bilder(id); if(nurSkizzen) L = L.filter(function(x){ return x[3]; }); if(!L.length) return "";
  var haupts = L.filter(function(x){ return !x[3]; }), sk = L.filter(function(x){ return x[3]; });
  var fig = function(x, c){ return '<figure class="gaf ' + c + '" onclick="aZoom(\'' + DHA.bimg(x[0]) + '\')"><img loading="lazy" src="' + DHA.bimg(x[0]) + '" alt="" width="' + x[1] + '" height="' + x[2] + '"></figure>'; };
  return '<div class="agal">' + haupts.map(function(x){ return fig(x, "il"); }).join("") + (sk.length ? '<div class="sk">' + sk.map(function(x){ return fig(x, "sz"); }).join("") + "</div>" : "") + "</div>";
}
function detailAb(id){
  var A = DHA.ab[id] || DHA.ab.klank; id = A.id;
  AB.forEach(function(x){ DHA.ab[x]._cur = x === id; });
  var wl = '<div class="wahl herk" id="wahl">' + AB.map(function(x){ var h = haupt(x); return '<a class="' + (x === id ? "an" : "") + '" href="#ch/abstammungen/' + x + '" title="' + esc(DHA.ab[x].name) + '"><span class="rund" style="background-image:url(' + DHA.bimg(h[0]) + ')"></span>' + esc(DHA.ab[x].name) + "</a>"; }).join("") + "</div>";
  var panel = '<div class="dunkel hd"><h1>' + esc(A.name) + pgl(A.seite) + "</h1>" + A.text.map(function(p){ return '<p class="ein">' + md(p) + "</p>"; }).join("") +
    '<div class="mk"><span class="lab">Abstammungsmerkmale</span>' + A.merk.map(function(m){ return '<div class="mf"><b>' + esc(m.n) + "</b>" + DHA.paras(m.t) + "</div>"; }).join("") + "</div>" +
    '<a class="zl" href="#ch/abstammungen/mischung">Mischabstammung ›</a></div>';
  return '<div class="aw herk det">' + wl + '<div class="seite">' + panel + '<div class="hell">' + galerie(id) + "</div></div></div>";
}
function detailMisch(){
  var A = DHA.ab.mischung, id = "mischung";
  var wl = '<div class="wahl herk" id="wahl">' + AB.map(function(x){ var h = haupt(x); return '<a href="#ch/abstammungen/' + x + '"><span class="rund" style="background-image:url(' + DHA.bimg(h[0]) + ')"></span>' + esc(DHA.ab[x].name) + "</a>"; }).join("") + "</div>";
  var panel = '<div class="dunkel hd"><h1>Misch&shy;abstammung' + pgl(A.seite) + "</h1>" + A.text.map(function(p){ return '<p class="ein">' + md(p) + "</p>"; }).join("") +
    A.schritte.map(function(s){ return '<div class="mk"><span class="lab">' + esc(s.n) + "</span>" + DHA.paras(s.t) + "</div>"; }).join("") +
    '<div class="mk"><span class="lab">Beispiele</span><ul class="bsl">' + A.bsp.map(function(b){ return "<li>" + esc(b) + "</li>"; }).join("") + "</ul></div></div>";
  return '<div class="aw herk det">' + wl + '<div class="seite">' + panel + '<div class="hell">' + galerie(id) + "</div></div></div>";
}
function detailGe(id){
  var G = DHA.ge[id] || DHA.ge.hochgeborene; id = G.id;
  var wl = '<div class="wahl herk gw" id="wahl">' + GE.map(function(x){ return '<a class="' + (x === id ? "an" : "") + '" href="#ch/gemeinschaften/' + x + '"><span class="rund" style="background-image:url(' + DHA.kimg("gemeinschaft-" + x + "-karte") + ')"></span>' + esc(DHA.ge[x].name) + "</a>"; }).join("") + "</div>";
  var panel = '<div class="dunkel hd"><h1>' + esc(G.name) + pgl(G.seite) + "</h1>" + G.text.map(function(p){ return '<p class="ein">' + md(p) + "</p>"; }).join("") +
    '<p class="ein adj"><b>' + esc(G.name) + "</b> sind oft " + G.adj.map(esc).join(", ").replace(/, ([^,]+)$/, " und $1") + ".</p>" +
    '<div class="mk"><span class="lab">Gemeinschaftsmerkmal</span><div class="mf"><b>' + esc(G.merk.n) + "</b>" + DHA.paras(G.merk.t) + "</div></div></div>";
  var karte = '<figure class="gaf il kartebild" onclick="aZoom(\'' + DHA.kimg("gemeinschaft-" + id + "-karte") + '\')"><img src="' + DHA.kimg("gemeinschaft-" + id + "-karte") + '" alt=""></figure>';
  return '<div class="aw herk det">' + wl + '<div class="seite">' + panel + '<div class="hell">' + karte + galerie(id, true) + "</div></div></div>";
}
DHA.viewAbstammungen = function(args){ if(!args[0]) return rasterAb(); if(args[0] === "mischung") return detailMisch(); if(!DHA.ab[args[0]]) return rasterAb(); return detailAb(args[0]); };
DHA.viewGemeinschaften = function(args){ if(!args[0] || !DHA.ge[args[0]]) return rasterGe(); return detailGe(args[0]); };
/* Suche */
GSuche.add(function(add){
  AB.forEach(function(id){ var A = DHA.ab[id]; add(A.name + " › Abstammung", "Abstammungen", "#ch/abstammungen/" + id, [A.name, A.en, A.text, A.merk]); });
  add("Mischabstammung", "Abstammungen", "#ch/abstammungen/mischung", [DHA.ab.mischung.name, DHA.ab.mischung.en, DHA.ab.mischung.text, DHA.ab.mischung.schritte]);
  GE.forEach(function(id){ var G = DHA.ge[id]; add(G.name + " › Gemeinschaft", "Gemeinschaften", "#ch/gemeinschaften/" + id, [G.name, G.en, G.text, G.adj, G.merk]); });
  var e = DHA.er; e.forEach(function(x){ add("Erschaffung › " + x.t, "Charaktere", "#ch/erschaffung/" + x.id, [x.t, x.b]); });
  add("Erschaffung › Beispielcharakter", "Charaktere", "#ch/erschaffung/beispiel", [DHA.bsp.t, DHA.bsp.bogen, DHA.bsp.leit]);
  DHA.sp.forEach(function(x){ add("Spielerhinweise › " + x.t, "Charaktere", "#ch/erschaffung/" + x.id, [x.t, x.ein, x.b]); });
  DHA.au.s.forEach(function(x){ add("Aufstieg › " + x.t, "Charaktere", "#ch/aufstieg/" + x.id, [x.t, x.b]); });
  add("Aufstieg › Aufstiegsoptionen nach Rang", "Charaktere", "#ch/aufstieg/optionen", [DHA.au.raenge]);
});
})();
