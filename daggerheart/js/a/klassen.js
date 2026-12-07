/* Etappe A – Klassen (Entwurf m2-klasse): Klassenwahl, dunkles Klassen-Paneel, Unterklassen-Karten, Fragen, Tierformen, Gefährte */
"use strict";
(function(){
var DHA = window.DHA;
var RUND = {barde:"30% 18%", druide:"50% 30%", hueter:"60% 15%", waldlaeufer:"40% 25%", schurke:"50% 20%", seraph:"45% 8%", zauberer:"45% 10%", krieger:"42% 10%", magier:"48% 15%"};
var KUNST = {barde:"30% 100%", druide:"50% 100%", hueter:"62% 100%", waldlaeufer:"75% 100%", schurke:"45% 100%", seraph:"50% 60%", zauberer:"50% 100%", krieger:"45% 100%", magier:"50% 100%"};
var GEN = {barde:"Barden", druide:"Druiden", hueter:"Wächters", waldlaeufer:"Waldläufers", schurke:"Schurken", seraph:"Seraphs", zauberer:"Zauberers", krieger:"Kriegers", magier:"Magiers"};
var RANG = {1:"Stufe 1", 2:"Stufe 2–4", 3:"Stufe 5–7", 4:"Stufe 8–10"};
function stufe(titel, fs){
  return '<div class="stufe"><h4>' + titel + "</h4>" + fs.map(DHA.feat).join("") + "</div>";
}
function ukKarte(u){
  return '<article class="ukk"><div class="kopfb"><div class="bild" style="background-image:url(' + DHA.kimg("unterklasse-" + u.bild + "-grundlage") + ')"></div><div class="kt"><h3>' + esc(u.name) + pgl(u.seite) + '</h3><div class="wozu">' + esc(u.wozu) + "</div>" +
    (u.attr ? '<div class="zt"><b>Zauberattribut</b>' + esc(u.attr) + "</div>" : "") + "</div></div>" +
    stufe("Grundlage", u.g) + stufe("Spezialisierung", u.s) + stufe("Meisterschaft", u.m) + "</article>";
}
function tierformen(tf){
  var h = '<section class="ext"><h2>Tierformen' + pgl(32) + '</h2><div class="extein">' + DHA.paras(tf.ein) + DHA.li(tf.l) + "</div>";
  tf.rang.forEach(function(R){
    h += '<h3 class="rh"><span>Rang ' + R.r + "</span> " + RANG[R.r] + '</h3><div class="tfg">' + R.f.map(function(f){
      return '<article class="tf' + (f.sp ? " spz" : "") + '"><h4>' + esc(f.n) + '</h4><div class="tfe">' + esc(f.b) + "</div>" +
        (f.a ? '<div class="tfw"><b>' + esc(f.a) + "</b><b>Ausweichwert " + esc(f.e) + "</b></div>" : "") +
        (f.w ? '<div class="tfa">' + esc(f.w) + "</div>" : "") +
        (f.v ? '<p class="tfv"><b>Vorteil auf:</b> ' + esc(f.v) + "</p>" : "") +
        f.m.map(function(m){ return '<div class="ft"><p><b>' + esc(m[0]) + ":</b> " + md(m[1]) + "</p></div>"; }).join("") + (f.l ? DHA.li(f.l) : "") + "</article>";
    }).join("") + "</div>";
  });
  return h + "</section>";
}
function gefaehrte(g){
  var h = '<section class="ext"><h2>' + esc(g.n) + pgl(g.seite) + '</h2><div class="extein"><p>' + md(g.ein) + '</p></div><div class="gfg">' +
    g.schritte.map(function(s){ return '<article class="gk"><h4>' + esc(s.n) + "</h4>" + DHA.paras(s.t) + (s.bsp ? '<p class="bsp">' + esc(s.bsp) + "</p>" : "") + "</article>"; }).join("") + "</div>";
  h += '<h3 class="rh">' + esc(g.arbeit.n) + '</h3><div class="extein"><p>' + md(g.arbeit.t) + '</p></div><div class="gfg g3">' + g.arbeit.a.map(function(s){ return '<article class="gk"><h4>' + esc(s.n) + "</h4>" + DHA.paras(s.t) + "</article>"; }).join("") + "</div>";
  h += '<h3 class="rh">' + esc(g.aufstieg.n) + '</h3><div class="extein"><p>' + md(g.aufstieg.t) + '</p></div><div class="gfg g4">' + g.aufstieg.o.map(function(o){ return '<article class="gk"><h4>' + esc(o[0]) + "</h4><p>" + md(o[1]) + "</p></article>"; }).join("") + "</div>";
  return h + "</section>";
}
function viewKlassen(args){
  var id = args[0], K = DHA.k[id] || DHA.k.barde; id = K.id;
  var wahl = DH_KLASSEN.map(function(k){
    return '<a class="' + (k[0] === id ? "an" : "") + '" href="#ch/klassen/' + k[0] + '"><span class="rund" style="background-image:url(' + UI("klasse-" + k[0]) + ");background-position:" + RUND[k[0]] + '"></span>' + esc(k[1]) + "</a>";
  }).join("");
  var doms = K.dom.map(function(d){ var D = DHA.dom(d); return '<a href="#ch/domaenen/' + D[0] + '">' + DHA.wimpel(d) + esc(D[1]) + "</a>"; }).join("");
  var dunkel = '<div class="dunkel"><h1>' + esc(K.name) + pgl(K.seite) + "</h1><p class=\"ein\">" + md(K.ein) + "</p>" +
    '<div class="werte"><div><span class="lab">Domänen</span><div class="doms">' + doms + '</div></div><div><span class="lab">Klassengegenstände</span><span class="ki">' + esc(K.items) + '</span></div><div><span class="lab">Start-Ausweichwert</span><span class="z">' + K.ausweich + '</span></div><div><span class="lab">Start-Trefferpunkte</span><span class="z">' + K.tp + "</span></div></div>" +
    '<div class="mk"><span class="lab">Hoffnungsmerkmal</span><p><b>' + esc(K.hoffnung.n) + ":</b> " + md(K.hoffnung.t) + "</p></div>" +
    K.merkmale.map(function(m){ return '<div class="mk"><span class="lab">Klassenmerkmal · ' + esc(m.n) + "</span>" + DHA.paras(m.t) + (m.l ? DHA.li(m.l) : "") + (m.tip ? '<p class="tipp"><b>Tipp:</b> ' + md(m.tip) + "</p>" : "") + "</div>"; }).join("") +
    '<div class="kunst" style="background-image:url(' + UI("klasse-" + id) + ");background-position:" + KUNST[id] + '"></div></div>';
  var hell = '<div class="hell"><h2>Unterklassen des ' + GEN[id] + '</h2><p class="wahlsatz">' + esc(K.wahl) + '</p><div class="uk">' + K.unter.map(ukKarte).join("") + "</div>" +
    '<div class="fragen"><div class="fr"><h3>Hintergrundfragen</h3>' + DHA.li(K.fragen) + '</div><div class="fr"><h3>Verbindungen</h3>' + DHA.li(K.verb) + "</div></div></div>";
  return '<div class="aw klp"><div class="wahl" id="wahl">' + wahl + '</div><div class="seite">' + dunkel + hell + "</div>" + (K.tf ? tierformen(K.tf) : "") + (K.gef ? gefaehrte(K.gef) : "") + "</div>";
}
DHA.viewKlassen = viewKlassen;
/* Suche */
GSuche.add(function(add){
  DH_KLASSEN.forEach(function(kc){
    var K = DHA.k[kc[0]]; if(!K) return;
    add(K.name + " › Klasse", "Klassen", "#ch/klassen/" + K.id, [K.name, K.en, K.ein, K.items, K.hoffnung, K.merkmale, K.fragen, K.verb]);
    K.unter.forEach(function(u){ add(K.name + " › " + u.name, "Klassen", "#ch/klassen/" + K.id, [u.name, u.en, u.wozu, u.attr, u.g, u.s, u.m]); });
    if(K.tf) K.tf.rang.forEach(function(R){ R.f.forEach(function(f){ add("Tierform › " + f.n, "Klassen", "#ch/klassen/druide", [f.n, f.en, f.b, f.v, f.m, f.l]); }); });
    if(K.gef){ add("Waldläufer-Gefährte", "Klassen", "#ch/klassen/waldlaeufer", [K.gef.n, K.gef.en, K.gef.ein, K.gef.schritte, K.gef.arbeit, K.gef.aufstieg]); }
  });
});
})();
