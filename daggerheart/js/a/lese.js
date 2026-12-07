/* Etappe A – Erschaffung, Beispielcharakter, Spielerhinweise, Aufstieg */
"use strict";
(function(){
var DHA = window.DHA;
/* ---------- Erschaffung ---------- */
function erItems(){
  var L = DHA.er.map(function(e){ return {id: e.id, label: e.t, num: e.n}; });
  L.push({id: "beispiel", label: "Beispielcharakter"});
  DHA.sp.forEach(function(s){ L.push({id: s.id, label: s.t}); });
  return L;
}
function viewErschaffung(args){
  var id = args[0] || "einstieg", items = erItems();
  if(!items.some(function(i){ return i.id === id; })) id = "einstieg";
  var e = DHA.er.filter(function(x){ return x.id === id; })[0] || DHA.sp.filter(function(x){ return x.id === id; })[0], html, subs = [];
  if(id === "beispiel"){
    html = DHA.kopf("Beispielcharakter", 22) + '<p class="ein">' + md(DHA.bsp.t) + "</p>" + '<div class="tip"><b>Tipp</b>' + md(DHA.bsp.tip) + "</div>" + beispiel();
    subs = [["ab-bogen", "Charakterbogen"], ["ab-leit", "Charakterleitfaden"], ["ab-fragen", "Hintergrundfragen und Verbindungen"]];
  } else {
    var B = DHA.blocks(e.b); subs = B.subs;
    html = DHA.kopf(e.t, e.s, e.n) + (e.ein ? '<p class="ein">' + md(e.ein) + "</p>" : "") + (e.img && !e.wide ? DHA.fig(e.img, "re") : "") + '<div class="lt">' + B.html + "</div>" + (e.img && e.wide ? DHA.fig(e.img, "wide") : "") + (e.img2 ? DHA.fig(e.img2, "wide") : "");
  }
  return DHA.lese("ch/erschaffung", items, id, subs, html);
}
function beispiel(){
  var b = DHA.bsp.bogen, l = DHA.bsp.leit, K = DHA.k.zauberer, d1 = DHA.dom(b.dom[0]), d2 = DHA.dom(b.dom[1]);
  function boxen(n, extra){ var s = ""; for(var i = 0; i < n; i++) s += "<i></i>"; for(i = 0; i < extra; i++) s += '<i class="leer"></i>'; return '<span class="bx">' + s + "</span>"; }
  var h = '<div class="bsb" id="ab-bogen"><div class="bk"><div class="kn"><h2>' + esc(b.klasse) + '</h2><span><span class="dm">' + DHA.wimpel(b.dom[0]) + DHA.wimpel(b.dom[1]) + "</span>" + esc(d1[1]) + " &amp; " + esc(d2[1]) + "</span></div>" +
    '<div class="kf"><div><label>Name</label>' + esc(b.name) + "</div><div><label>Pronomen</label>" + esc(b.pron) + "</div><div><label>Herkunft</label>" + esc(b.herkunft) + "</div><div><label>Unterklasse</label>" + esc(b.unter) + '</div><div class="st"><label>Stufe</label>' + b.stufe + "</div></div></div>";
  h += '<div class="b1"><div class="sch"><b>' + b.ausweich + "</b><label>Ausweichwert</label><small>" + esc(b.ausweichHinweis) + '</small></div><div class="sch"><b>' + b.ruestung + "</b><label>Rüstung</label></div>" +
    b.attr.map(function(a){ return '<div class="at"><label>' + esc(a[0]) + "</label><b>" + esc(a[1]) + "</b><small>" + esc(a[2]).replace(/ · /g, "<br>") + "</small></div>"; }).join("") + "</div>";
  h += '<div class="b2"><div class="bx2"><h4>Schaden &amp; Gesundheit</h4><div class="schw">' + b.schw.map(function(s){ return "<div><label>" + esc(s[0]) + "</label><b>" + (s[1] || "") + "</b><small>" + esc(s[2]) + "</small></div>"; }).join("") + "</div>" +
    '<p class="zl"><label>TP</label>' + boxen(b.tp, 6) + '</p><p class="zl"><label>Stress</label>' + boxen(b.stress, 6) + "</p></div>" +
    '<div class="bx2"><h4>Hoffnung</h4><p class="zl"><span class="rb">' + "<i></i><i></i>" + '<i class="leer"></i><i class="leer"></i><i class="leer"></i><i class="leer"></i></span></p><p>' + md(b.hoffnungsmerkmal) + "</p></div>" +
    '<div class="bx2"><h4>Erfahrung</h4>' + b.erf.map(function(x){ return '<p class="ez"><span>' + esc(x[0]) + "</span><b>" + x[1] + "</b></p>"; }).join("") + "</div></div>";
  h += '<div class="b2"><div class="bx2"><h4>Aktive Waffen</h4><p class="wz"><b>Primär</b> ' + esc(b.waffe[0]) + " · " + esc(b.waffe[1]) + " · " + esc(b.waffe[2]) + '</p><p class="wz"><b>Zweit</b> –</p></div>' +
    '<div class="bx2"><h4>Aktive Rüstung</h4><p class="wz">' + esc(b.rue[0]) + " · Grundschwellen " + esc(b.rue[1]) + " · Grundwert " + esc(b.rue[2]) + '</p></div>' +
    '<div class="bx2"><h4>Inventar</h4>' + b.inv.map(function(x){ return '<p class="wz">' + esc(x) + "</p>"; }).join("") + "</div></div>";
  h += '<div class="bx2 kmk"><h4>Klassenmerkmal</h4><div class="kmg">' + K.merkmale.map(function(m){ return "<div><b>" + esc(m.n) + "</b>" + DHA.paras(m.t) + (m.l ? DHA.li(m.l) : "") + "</div>"; }).join("") + "</div></div></div>";
  /* Charakterleitfaden */
  h += '<div class="bsb leit" id="ab-leit"><div class="bk"><div class="kn"><h2>' + esc(b.klasse) + "</h2><span>Charakterleitfaden</span></div><p class=\"lein\">" + esc(l.ein) + "</p></div>";
  h += '<div class="b3"><div class="bx2">' + l.vorschlag.map(function(v){ return "<h4>" + esc(v[0]) + "</h4><p>" + esc(v[1]) + "</p>"; }).join("") + "</div>" +
    '<div class="bx2"><h4>Inventar</h4><p><b>Nimm:</b> ' + esc(l.inv.nimm) + "</p><p><b>Wähle dann zwischen:</b> " + l.inv.dann.map(esc).join(" ODER ") + "</p><p><b>Und entweder:</b> " + l.inv.und.map(esc).join(" ODER ") + "</p></div>" +
    '<div class="bx2"><h4>Charakterbeschreibung</h4><p class="hint">Wähle eins (oder mehr) aus jeder Zeile oder schreibe deine eigene Beschreibung.</p>' + l.besch.map(function(x){ return "<p><b>" + esc(x[0]) + ":</b> " + esc(x[1]).split(", ").map(function(w){ return x[2].split(", ").indexOf(w) >= 0 ? "<u>" + w + "</u>" : w; }).join(", ") + "</p>"; }).join("") + "</div></div>";
  h += '<div class="b4" id="ab-fragen"><div class="bx2"><h4>Hintergrundfragen</h4>' + l.fragen.map(function(f){ return '<p class="fq">' + esc(f[0]) + '</p><p class="fa">' + esc(f[1]) + "</p>"; }).join("") + '</div><div class="bx2"><h4>Verbindungen</h4>' + l.verb.map(function(f){ return '<p class="fq">' + esc(f[0]) + '</p><p class="fa">' + esc(f[1]) + "</p>"; }).join("") + "</div></div></div>";
  return h;
}
/* ---------- Aufstieg ---------- */
DHA.aufstiegKarten = function(){
  var A = DHA.au;
  return '<div class="rkarten">' + A.raenge.map(function(r){
    return '<div class="rk"><div class="rkk"><h4>Rang ' + (r.r) + "<span>" + esc(r.st) + "</span></h4><p>" + esc(r.ent) + "</p></div><p class=\"re\">" + esc(r.ein) + "</p><ul>" +
      r.o.map(function(o){ var bx = ""; for(var i = 0; i < o[0]; i++) bx += "<i></i>"; return "<li><span class=\"bxs" + (o[2] ? " dbl" : "") + '">' + bx + "</span><span>" + esc(o[1]) + "</span></li>"; }).join("") +
      '</ul><p class="rf">' + esc(A.fuss) + "</p></div>";
  }).join("") + "</div>";
};
function viewAufstieg(args){
  var A = DHA.au, id = args[0] || "ueberblick", e = A.s.filter(function(x){ return x.id === id; })[0] || A.s[0];
  var B = DHA.blocks(e.b);
  var html = DHA.kopf(e.t, e.s) + (e.id === "ueberblick" ? '<p class="ein">' + md(A.ein) + "</p>" + DHA.fig("aufstieg-s109", "re") : "") + '<div class="lt">' + B.html + "</div>";
  return DHA.lese("ch/aufstieg", A.s.map(function(s){ return {id: s.id, label: s.t}; }), e.id, B.subs, html);
}
DHA.viewErschaffung = viewErschaffung; DHA.viewAufstieg = viewAufstieg;
})();
