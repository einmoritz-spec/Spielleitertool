/* Daggerheart – Etappe E: Motherboard-Modulbogen (Anhang, Buch S. 353) als ausfüllbarer Bogen je SC.
   Gespeichert in localStorage: dh_e_mod_<rahmen> = { a: aktiver SC, d: { <SC-Nr>: {name, desc, attr, rng, typ, slots[5], open[5], built{}, scrap{}} } } */
(function(){
"use strict";
var DHE = window.DHE = window.DHE || {};
var ld = function(k, d){ return DHE.ld(k, d); }, sv = function(k, v){ DHE.sv(k, v); };

var ATTR = ["Beweglichkeit", "Stärke", "Finesse", "Instinkt", "Präsenz", "Wissen"];
var RNG = [["Nahkampf", "W12+1"], ["Nah", "W10"], ["Sehr nah", "W10+2"], ["Weit", "W8+1"], ["Sehr weit", "W6+1"]];
var SCRAP = [
  ["Splitter (W6)", [["gear", "Zahnrad"], ["coil", "Spule"], ["wire", "Draht"], ["trigger", "Auslöser"], ["lens", "Linse"], ["crystal", "Kristall"]]],
  ["Metalle (W8)", [["alu", "Aluminium"], ["copper", "Kupfer"], ["cobalt", "Kobalt"], ["silver", "Silber"], ["platinum", "Platin"], ["gold", "Gold"]]],
  ["Bauteile (W10)", [["fuse", "Sicherung"], ["circuit", "Schaltkreis"], ["disc", "Scheibe"], ["relay", "Relais"], ["capacitor", "Kondensator"], ["battery", "Batterie"]]],
  ["Relikte", [["relic", "Relikte"]]]
];
var NAME = {}; SCRAP.forEach(function(g){ g[1].forEach(function(x){ NAME[x[0]] = x[1]; }); });
/* id, Name (Original), Wirkung, Schrott, Vorkompilierung (Rang) */
var AUG = [
  ["force", "Kraft", "+1 auf den Schaden", {gear: 3, lens: 2, alu: 4, capacitor: 1}, 0],
  ["guard", "Schutz", "+1 auf den Rüstungswert", {wire: 3, silver: 2, platinum: 2, fuse: 3}, 0],
  ["converge", "Bündelung", "+1 auf Angriffswürfe", {coil: 4, crystal: 2, gold: 5, disc: 3}, 0],
  ["amplify", "Verstärkung", "Bei einem erfolgreichen Angriff wirf einen zusätzlichen Schadenswürfel und lass das niedrigste Ergebnis weg.", {crystal: 4, cobalt: 4, copper: 4, capacitor: 4}, 0],
  ["scope", "Reichweite", "Erhöhe die Reichweite um eine Stufe (Nahkampf zu sehr nah, nah zu weit usw.).", {lens: 5, silver: 3, circuit: 2, relay: 2}, 0],
  ["deny", "Abwehr", "+2 auf den Rüstungswert", {coil: 6, wire: 3, copper: 2, battery: 4}, 0],
  ["target", "Zielen", "+2 auf Angriffswürfe", {wire: 10, gold: 7, fuse: 5, circuit: 5, battery: 2}, 0],
  ["split", "Teilen", "Wenn du einen Angriff ausführst, markiere 1 Stress, um ein weiteres Ziel in Reichweite anzugreifen.", {gear: 12, lens: 5, alu: 15, relay: 9}, 0],
  ["fix", "Reparatur", "Wenn du schweren Schaden verursachst, lösche 1 Trefferpunkt.", {coil: 6, wire: 4, crystal: 1, cobalt: 5, silver: 5, relay: 7, battery: 2}, 0],
  ["scare", "Schrecken", "Wenn du bei einem Angriff einen kritischen Erfolg erzielst, muss das Ziel 1 Stress markieren.", {trigger: 6, copper: 8, alu: 9, disc: 10}, 0],
  ["sear", "Versengen", "+2 auf den Schaden", {trigger: 11, platinum: 11, circuit: 11, disc: 7}, 2],
  ["absorb", "Absorbieren", "Du kannst gegen eingehenden Schaden ein zusätzliches Rüstungsfeld markieren.", {gear: 26, gold: 13, relay: 15, battery: 8}, 2],
  ["kick", "Tritt", "Bei einem erfolgreichen Angriff kannst du 2 Stress markieren, damit das Ziel 1 zusätzlichen Trefferpunkt markieren muss.", {trigger: 33, crystal: 13, cobalt: 23, disc: 16}, 2],
  ["block", "Blockade", "+3 auf den Rüstungswert; −1 auf den Ausweichwert", {crystal: 27, alu: 67, relay: 33, capacitor: 4, battery: 5}, 3],
  ["zip", "Sprint", "Bewege dich als Teil eines Angriffs bis in weite Reichweite.", {coil: 37, silver: 43, fuse: 67, capacitor: 12}, 3],
  ["bury", "Begraben", "+3 auf den Schaden", {trigger: 28, circuit: 28, relay: 28, relic: 1}, 3],
  ["follow", "Verfolgen", "Markiere 2 Stress, um deinen Angriff neu zu würfeln.", {gear: 75, lens: 67, copper: 30, circuit: 33}, 4],
  ["override", "Überschreiben", "Angriffswürfe haben Vorteil.", {wire: 63, gold: 71, disc: 58, relic: 5}, 4]
];
var AUGI = {}; AUG.forEach(function(a){ AUGI[a[0]] = a; });
var SLOT_RANG = [0, 0, 2, 3, 4];

function leer(){ return {name: "", desc: "", attr: "", rng: -1, typ: "", slots: ["", "", "", "", ""], open: [1, 1, 0, 0, 0], built: {}, scrap: {}, q: 0}; }
function zustand(rid){ var z = ld("dh_e_mod_" + rid, null); return z && z.d ? z : {a: 0, d: {}}; }
function bogen(z, i){ var b = z.d[i]; if(!b){ b = z.d[i] = leer(); } return b; }
function reichtAus(b, a){ var ok = true; Object.keys(a[3]).forEach(function(k){ if((b.scrap[k] || 0) < a[3][k]) ok = false; }); return ok; }
var PL = {gear: "Zahnräder", coil: "Spulen", wire: "Drähte", lens: "Linsen", crystal: "Kristalle", fuse: "Sicherungen", circuit: "Schaltkreise", disc: "Scheiben", capacitor: "Kondensatoren", battery: "Batterien", relic: "Relikte"};
function schrottText(a){ return Object.keys(a[3]).map(function(k){ var n = a[3][k]; return n + " " + (n > 1 && PL[k] ? PL[k] : (k === "relic" ? "Relikt" : NAME[k])); }).join(", "); }

DHE.modulFuellen = function(el, rid){
  var z = zustand(rid), sc = DHE.sc(rid);
  if(z.a >= sc.length) z.a = 0;
  var b = bogen(z, z.a), h = "";
  h += '<div class="e-wh"><b>Motherboard-Modulbogen</b><span>Anhang S. 353 · je SC, wird gespeichert</span></div>';
  h += '<div class="e-mtabs">' + sc.map(function(n, i){ return '<button type="button" data-act="mod-sc" data-i="' + i + '" class="' + (i === z.a ? "on" : "") + '">' + esc(n) + "</button>"; }).join("") + "</div>";
  h += '<div class="e-mod"><div class="c1"><label class="f"><span>Name</span><input type="text" data-f="name" value="' + esc(b.name) + '" placeholder="Name der Ikonis"></label>' +
    '<label class="f"><span>Beschreibung</span><input type="text" data-f="desc" value="' + esc(b.desc) + '" placeholder="Aussehen, Besonderheiten"></label>' +
    "<h5>Ikonis</h5>" +
    '<div class="f"><span>Charakterwert wählen</span><div class="rd">' + ATTR.map(function(a){ return '<button type="button" data-act="mod-attr" data-v="' + a + '" class="' + (b.attr === a ? "on" : "") + '">' + a + "</button>"; }).join("") + "</div></div>" +
    '<div class="f"><span>Reichweite und Schadenswürfel wählen</span><div class="rd">' + RNG.map(function(r, i){ return '<button type="button" data-act="mod-rng" data-v="' + i + '" class="' + (b.rng === i ? "on" : "") + '">' + r[0] + " · " + r[1] + "</button>"; }).join("") + "</div></div>" +
    '<div class="f"><span>Schadensart wählen</span><div class="rd">' + ["Physisch", "Tech"].map(function(a){ return '<button type="button" data-act="mod-typ" data-v="' + a + '" class="' + (b.typ === a ? "on" : "") + '">' + a + "</button>"; }).join("") + "</div></div>" +
    '<p class="e-note"><b>Verbunden:</b> Du erhältst einen Bonus auf deine Schadenswürfe in Höhe deiner Stufe.</p>' +
    '<div class="f"><span>Aktuelles Quantum</span><div class="zl"><button type="button" data-act="mod-q-">−</button><b>' + (b.q || 0) + '</b><button type="button" data-act="mod-q+">+</button></div></div></div>';
  /* Augmente */
  h += '<div class="c2"><h5>Eingebaute Augmente</h5><p class="e-note">Beginne mit zwei Feldern. Schalte pro Rang ein weiteres frei.</p><div class="slots">';
  for(var i = 0; i < 5; i++){
    if(!b.open[i]) { h += '<div class="sl zu"><button type="button" data-act="mod-open" data-i="' + i + '">Feld ' + (i + 1) + " freischalten (Rang " + SLOT_RANG[i] + ")</button></div>"; continue; }
    var opt = '<option value="">– leer –</option>' + AUG.filter(function(a){ return b.built[a[0]]; }).map(function(a){ return '<option value="' + a[0] + '"' + (b.slots[i] === a[0] ? " selected" : "") + ">" + a[1] + "</option>"; }).join("");
    var gew = b.slots[i] && AUGI[b.slots[i]];
    h += '<div class="sl"><span class="n">' + (i + 1) + '</span><select data-f="slot" data-i="' + i + '">' + opt + "</select>" + (gew ? "<small>" + esc(gew[2]) + "</small>" : "") + "</div>";
  }
  h += "</div>";
  /* Schrott */
  h += "<h5>Schrottsammlung</h5>";
  SCRAP.forEach(function(g){
    h += '<div class="sg"><h6>' + g[0] + "</h6>" + g[1].map(function(x){
      return '<span class="si"><span>' + x[1] + '</span><button type="button" data-act="mod-s-" data-k="' + x[0] + '">−</button><b>' + (b.scrap[x[0]] || 0) + '</b><button type="button" data-act="mod-s+" data-k="' + x[0] + '">+</button></span>';
    }).join("") + "</div>";
  });
  h += "</div></div>";
  /* Augment-Liste */
  h += '<div class="e-tab"><h4>Augmente</h4><p class="e-note">„Gebaut“ markieren, sobald das Augment hergestellt ist (Schrott wird nicht automatisch abgezogen). „Baubar“ erscheint, wenn die Schrottsammlung ausreicht.</p><div class="sc"><table class="e-aug"><thead><tr><th>Gebaut</th><th>Augment</th><th>Wirkung</th><th>Schrott</th><th>Vorkompilierung</th></tr></thead><tbody>';
  AUG.forEach(function(a){
    var gebaut = !!b.built[a[0]], bau = !gebaut && reichtAus(b, a);
    h += '<tr class="' + (gebaut ? "gb" : "") + '"><td><button type="button" class="ck ' + (gebaut ? "on" : "") + '" data-act="mod-built" data-k="' + a[0] + '" aria-label="gebaut"></button></td><td><b>' + a[1] + "</b>" + (bau ? ' <em class="bb">baubar</em>' : "") + "</td><td>" + esc(a[2]) + "</td><td>" + esc(schrottText(a)) + "</td><td>" + (a[4] ? "Rang " + a[4] : "–") + "</td></tr>";
  });
  h += "</tbody></table></div></div>";
  el.innerHTML = h;
};

DHE.modulKlick = function(w, rid, t){
  var b = t.closest("[data-act]"); if(!b) return;
  var a = b.getAttribute("data-act"); if(a.indexOf("mod-") !== 0) return;
  var z = zustand(rid), d = bogen(z, z.a), v = b.getAttribute("data-v"), k = b.getAttribute("data-k"), i = parseInt(b.getAttribute("data-i"), 10);
  if(a === "mod-sc") z.a = i;
  else if(a === "mod-attr") d.attr = d.attr === v ? "" : v;
  else if(a === "mod-rng") d.rng = d.rng === +v ? -1 : +v;
  else if(a === "mod-typ") d.typ = d.typ === v ? "" : v;
  else if(a === "mod-open") d.open[i] = 1;
  else if(a === "mod-built"){ d.built[k] = d.built[k] ? 0 : 1; if(!d.built[k]) d.slots = d.slots.map(function(s){ return s === k ? "" : s; }); }
  else if(a === "mod-s+") d.scrap[k] = (d.scrap[k] || 0) + 1;
  else if(a === "mod-s-") d.scrap[k] = Math.max(0, (d.scrap[k] || 0) - 1);
  else if(a === "mod-q+") d.q = (d.q || 0) + 1;
  else if(a === "mod-q-") d.q = Math.max(0, (d.q || 0) - 1);
  else return;
  sv("dh_e_mod_" + rid, z); DHE.modulFuellen(w, rid);
};
function aenderung(e){
  var t = e.target, w = t.closest && t.closest('.e-w[data-w="modul"]'); if(!w || !t.getAttribute("data-f")) return;
  var rid = w.getAttribute("data-r"), z = zustand(rid), d = bogen(z, z.a), f = t.getAttribute("data-f");
  if(f === "name") d.name = t.value; else if(f === "desc") d.desc = t.value;
  else if(f === "slot"){ d.slots[parseInt(t.getAttribute("data-i"), 10)] = t.value; sv("dh_e_mod_" + rid, z); DHE.modulFuellen(w, rid); return; }
  sv("dh_e_mod_" + rid, z);
}
document.addEventListener("input", aenderung);
document.addEventListener("change", aenderung);
})();
