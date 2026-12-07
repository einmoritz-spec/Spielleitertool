/* Daggerheart – Etappe E: Kampagnenrahmen (#kr/<rahmen>/<abschnitt>).
   Kern: Mini-Auszeichnung der Datendateien (js/data/e/*.js) → HTML, Kopf, Abschnitte, Zähler-Bausteine.
   Datenformat je Rahmen: window.DH_E.<id ohne "-"> = { orte:[], autor, ton:[], themen:[], insp:[], pitch, abs:{ <abschnitt>:{ s:[Buchseiten], t:`Text` } } }
   Mini-Auszeichnung (Zeilen; Leerzeile trennt Absätze):
     ~ Text                       kleine graue Einleitung            # Titel / ## Titel   Zwischenüberschrift
     - Punkt                      Liste                               sonst: Absatz (**fett**, *kursiv*)
     @karte Titel … @end          Karte (darf @tabelle, @werte, @marken … enthalten)
     @raster … @end              Karten nebeneinander
     @tabelle Titel[|2]           Kopfzeile "A | B | C", Zeilen, Zeilen ohne "|" = Anmerkung; "¶" = Zeilenumbruch; |2 = schmal; @end
     @werte NAME|Untertitel       Gegnerwerte im Buchlook: "> " Beschreibung, "Schlüssel: Wert | …", "# Merkmale", "+ Name – Passiv|Aktion|Reaktion: Text"; @end
     @marken Titel · @kaesten Titel|n · @siphon · @modul · @chips a|b|c     Bausteine (Zähler je SC werden im Browser gespeichert) */
(function(){
"use strict";
var DHE = window.DHE = window.DHE || {};

/* ---------- Hilfen ---------- */
function key(id){ return String(id).replace(/-/g, ""); }
function daten(id){ return (window.DH_E || {})[key(id)]; }
function rahmenOf(id){ return (window.DH_RAHMEN || []).filter(function(r){ return r.id === id; })[0]; }
function ld(k, d){ try{ var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; }catch(e){ return d; } }
function sv(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
function slug(s){ return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ß/g, "ss").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
function cell(s){ return md(s).replace(/¶/g, "<br>"); }
DHE.key = key; DHE.daten = daten; DHE.rahmenOf = rahmenOf; DHE.ld = ld; DHE.sv = sv; DHE.slug = slug;

/* SC-Namen je Rahmen (für Zähler); bearbeitbar */
DHE.sc = function(rid){ var a = ld("dh_e_sc_" + rid, null); return (a && a.length) ? a : ["SC 1", "SC 2", "SC 3", "SC 4"]; };
DHE.setSc = function(rid, a){ sv("dh_e_sc_" + rid, a); };

/* ---------- Bilder (Buchseite → Datei) ---------- */
var BILD = {
  welkwald: {255:"s255", 256:"s256-skizze", 258:"s258-skizze", 259:"s259", 260:"s260", 261:"s261"},
  "fuenf-banner": {263:"s263", 264:"s264-skizze", 265:"s265", 266:"s266-skizze", 269:"s269-skizze"},
  bestienfest: {271:"s271-skizze", 273:"s273-skizze", 274:"s274-skizze", 279:"s279-skizze"},
  umbra: {282:"s282-skizze", 284:"s284-skizze", 285:"s285", 286:"s286-skizze", 287:"s287-skizze", 288:"s288-skizze", 289:"s289"},
  motherboard: {291:"s291-skizze", 292:"s292-skizze", 293:"s293-skizze", 294:"s294-skizze", 295:"s295-skizze", 296:"s296", 297:"s297-skizze", 299:"s299-skizze", 300:"s300", 301:"s301-skizze", 302:"s302-skizze", 303:"s303", 307:"s307"},
  koloss: {310:"s310-skizze", 311:"s311-skizze", 312:"s312-skizze", 315:"s315-skizze", 318:"s318", 319:"s319", 320:"s320-skizze", 321:"s321-skizze", 323:"s323", 324:"s324", 325:"s325", 326:"s326-skizze"}
};
function bild(rid, f, art){ return "img/buch/" + art + "/rahmen-" + rid + "-" + f + ".webp"; }
DHE.kartePfad = function(rid, art){ return bild(rid, "karte", art || "full"); };
function bilderDe(rid, d){ /* Bilder der Seiten dieses Abschnitts */
  var m = BILD[rid] || {}, out = [];
  (d.s || []).forEach(function(p){ if(m[p]) out.push({p: p, f: m[p]}); });
  return out;
}

/* ---------- Mini-Auszeichnung → Baum ---------- */
function parse(text){
  var lines = String(text).replace(/\r/g, "").split("\n"), pos = 0;
  function block(stopEnd){
    var out = [], para = [], list = [];
    function flush(){
      if(para.length){ out.push({t: "p", x: para.join("\n")}); para = []; }
      if(list.length){ out.push({t: "ul", x: list}); list = []; }
    }
    while(pos < lines.length){
      var l = lines[pos], m;
      if(/^@end\s*$/.test(l)){ pos++; if(stopEnd){ flush(); return out; } continue; }
      if(!l.trim()){ flush(); pos++; continue; }
      if((m = l.match(/^@(\w+)\s*(.*)$/))){
        flush(); pos++;
        var d = m[1], arg = m[2].trim();
        if(d === "karte") out.push({t: "karte", ti: arg, k: block(true)});
        else if(d === "raster") out.push({t: "raster", k: block(true)});
        else if(d === "tabelle") out.push(tabelle(arg));
        else if(d === "werte") out.push(werte(arg));
        else if(d === "marken") out.push({t: "marken", ti: arg});
        else if(d === "kaesten"){ var q = arg.split("|"); out.push({t: "kaesten", ti: q[0], n: parseInt(q[1], 10) || 6}); }
        else if(d === "siphon") out.push({t: "siphon"});
        else if(d === "modul") out.push({t: "modul"});
        else if(d === "chips") out.push({t: "chips", x: arg.split("|")});
        continue;
      }
      if(l.charAt(0) === "~"){ flush(); out.push({t: "intro", x: l.slice(1).trim()}); pos++; continue; }
      if((m = l.match(/^(#{1,2})\s+(.*)$/))){ flush(); out.push({t: m[1].length === 1 ? "h3" : "h4", x: m[2]}); pos++; continue; }
      if(/^-\s+/.test(l)){ if(para.length){ out.push({t: "p", x: para.join("\n")}); para = []; } list.push(l.replace(/^-\s+/, "")); pos++; continue; }
      if(list.length){ out.push({t: "ul", x: list}); list = []; }
      para.push(l); pos++;
    }
    flush(); return out;
  }
  function tabelle(arg){
    var ti = arg, schmal = false, m = arg.match(/^(.*)\|(\d+)$/);
    if(m){ ti = m[1]; schmal = true; }
    var n = {t: "tab", ti: ti.trim(), schmal: schmal, kopf: null, z: [], vor: [], nach: []};
    while(pos < lines.length){
      var l = lines[pos++];
      if(/^@end\s*$/.test(l)) break;
      if(!l.trim()) continue;
      if(l.indexOf("|") < 0){ (n.kopf ? n.nach : n.vor).push(l); continue; }
      var c = l.split("|").map(function(s){ return s.trim(); });
      if(!n.kopf) n.kopf = c; else n.z.push(c);
    }
    return n;
  }
  function werte(arg){
    var q = arg.split("|"), n = {t: "werte", ti: q[0].trim(), sub: (q[1] || "").trim(), desc: [], zeilen: [], teile: []};
    var cur = null;
    while(pos < lines.length){
      var l = lines[pos++], m;
      if(/^@end\s*$/.test(l)) break;
      if(!l.trim()) continue;
      if(l.charAt(0) === ">"){ n.desc.push(l.replace(/^>\s*/, "")); continue; }
      if((m = l.match(/^#\s+(.*)$/))){ cur = {h: m[1], f: []}; n.teile.push(cur); continue; }
      if((m = l.match(/^\+\s*(.+?)\s+[–-]\s+(Passiv|Aktion|Reaktion):\s*(.*)$/))){
        if(!cur){ cur = {h: "Merkmale", f: []}; n.teile.push(cur); }
        cur.f.push({n: m[1], a: m[2], x: m[3]}); continue;
      }
      if(l.charAt(0) === "+"){ if(!cur){ cur = {h: "Merkmale", f: []}; n.teile.push(cur); } cur.f.push({n: "", a: "", x: l.replace(/^\+\s*/, "")}); continue; }
      n.zeilen.push(l.split(/\s+\|\s+/).map(function(p){ var i = p.indexOf(":"); return i > 0 && i < 40 ? [p.slice(0, i).trim(), p.slice(i + 1).trim()] : ["", p.trim()]; }));
    }
    return n;
  }
  return block(false);
}
DHE.parse = parse;

/* ---------- Baum → HTML ---------- */
function rend(nodes, c){
  return nodes.map(function(n){ return rendNode(n, c); }).join("");
}
function rendNode(n, c){
  switch(n.t){
    case "intro": return '<p class="e-intro">' + md(n.x) + "</p>";
    case "h3": return "<h3>" + esc(n.x) + "</h3>";
    case "h4": return "<h4>" + esc(n.x) + "</h4>";
    case "p": return "<p>" + md(n.x) + "</p>";
    case "ul": return "<ul>" + n.x.map(function(x){ return "<li>" + md(x) + "</li>"; }).join("") + "</ul>";
    case "karte": return '<section class="e-karte">' + (n.ti ? "<h4>" + esc(n.ti) + "</h4>" : "") + rend(n.k, c) + "</section>";
    case "raster": return '<div class="e-raster">' + rend(n.k, c) + "</div>";
    case "tab": return tab(n);
    case "werte": return werteHTML(n, c);
    case "marken": return '<div class="e-w" data-w="marken" data-r="' + c.rid + '" data-k="' + slug(n.ti) + '" data-ti="' + esc(n.ti) + '" data-n="5"></div>';
    case "kaesten": return '<div class="e-w" data-w="marken" data-r="' + c.rid + '" data-k="' + slug(n.ti) + '" data-ti="' + esc(n.ti) + '" data-n="' + n.n + '" data-fix="1"></div>';
    case "siphon": return '<div class="e-w" data-w="siphon" data-r="' + c.rid + '"></div>';
    case "modul": return '<div class="e-w" data-w="modul" data-r="' + c.rid + '"></div>';
    case "chips": return '<div class="e-chipsl">' + n.x.map(function(x){ return "<span>" + esc(x.trim()) + "</span>"; }).join("") + "</div>";
  }
  return "";
}
function tab(n){
  var h = n.kopf ? "<thead><tr>" + n.kopf.map(function(x){ return "<th>" + cell(x) + "</th>"; }).join("") + "</tr></thead>" : "";
  var b = "<tbody>" + n.z.map(function(r){ return "<tr>" + r.map(function(x){ return "<td>" + cell(x) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody>";
  return '<div class="e-tab' + (n.schmal ? " schmal" : "") + '">' + (n.ti ? "<h4>" + esc(n.ti) + "</h4>" : "") +
    n.vor.map(function(x){ return '<p class="e-note">' + md(x) + "</p>"; }).join("") +
    '<div class="sc"><table>' + h + b + "</table></div>" +
    n.nach.map(function(x){ return '<p class="e-note">' + md(x) + "</p>"; }).join("") + "</div>";
}
function werteHTML(n, c){
  var id = slug(n.ti), rows = n.zeilen.map(function(r){
    return '<div class="z">' + r.map(function(p){
      var k = p[0], v = p[1];
      if(k === "TP"){ var m = v.match(/^(\d+)(.*)$/); if(m) return '<span class="kv"><b>TP</b> ' + tpBoxen(c.rid, id + "-" + (c.nr = (c.nr || 0) + 1), parseInt(m[1], 10)) + (m[2] ? " <small>" + esc(m[2].trim()) + "</small>" : "") + "</span>"; }
      return '<span class="kv">' + (k ? "<b>" + esc(k) + "</b> " : "") + cell(v) + "</span>";
    }).join('<span class="tr">|</span>') + "</div>";
  }).join("");
  var teile = n.teile.map(function(t){
    return '<div class="mk"><h5>' + esc(t.h) + "</h5>" + t.f.map(function(f){
      return '<p class="f">' + (f.n ? "<b>" + esc(f.n) + "</b> – <i>" + f.a + "</i>: " : "") + md(f.x) + "</p>";
    }).join("") + "</div>";
  }).join("");
  return '<article class="e-werte"><header><h4>' + esc(n.ti) + "</h4>" + (n.sub ? "<span>" + esc(n.sub) + "</span>" : "") + '</header><div class="kr">' +
    (n.desc.length ? '<p class="d">' + md(n.desc.join("\n")) + "</p>" : "") + rows + teile + "</div></article>";
}
function tpBoxen(rid, id, n){
  var k = "dh_e_tp_" + rid + "_" + id, v = ld(k, 0), s = "";
  for(var i = 1; i <= n; i++) s += '<i class="' + (i <= v ? "x" : "") + '" data-i="' + i + '"></i>';
  return '<span class="e-tp" data-k="' + k + '" data-n="' + n + '" title="Trefferpunkte – klicken zum Markieren">' + s + "</span>";
}

/* ---------- Kopf, Überblick, Abschnitte ---------- */
function absName(a){ var x = (window.DH_RAHMEN_ABS || []).filter(function(y){ return y[0] === a; })[0]; return x ? x[1] : a; }
function pgs(d){ var s = d.s || []; return s.length ? pgl(s[0], "S. " + s[0] + (s.length > 1 && s[s.length - 1] !== s[0] ? "–" + s[s.length - 1] : "")) : ""; }
function kopf(R, D, mini){
  var k = "", i;
  for(i = 1; i <= 4; i++) k += '<i class="' + (i <= R.k ? "" : "o") + '"></i>';
  return '<div class="e-kopf' + (mini ? " klein mini" : "") + '" style="background-image:url(' + UI("rahmen-" + R.bild) + ')"><div class="in">' +
    '<h1 title="' + esc(R.en) + '"><small>Kampagnenrahmen' + (D && D.autor ? " · " + esc(D.autor) : "") + "</small>" + esc(R.t) + pgl(R.p, "S. " + R.p) + "</h1>" +
    '<div class="lead">' + esc(R.z) + "</div>" +
    '<div class="komp" title="Komplexität ' + R.k + ' von 4"><span>Komplexität</span>' + k + "</div></div></div>";
}
function bilder(rid, d){
  var b = bilderDe(rid, d);
  if(!b.length) return "";
  return '<div class="e-bilder">' + b.map(function(x){
    return '<a class="bb" href="javascript:void 0" data-zoom="' + bild(rid, x.f, "full") + '" title="Buchseite ' + x.p + '"><img loading="lazy" src="' + bild(rid, x.f, "thumb") + '" alt="Buchseite ' + x.p + '"><span>S. ' + x.p + "</span></a>";
  }).join("") + "</div>";
}
function seite(rid, ab){
  var R = rahmenOf(rid), D = daten(rid);
  if(!R) return '<div class="platz"><h1>Kampagnenrahmen</h1></div>';
  if(!D) return kopf(R, null) + '<div class="e-seite"><div class="e-main"><p class="e-intro">Die Daten dieses Kampagnenrahmens konnten nicht geladen werden.</p></div></div>';
  var c = {rid: rid}, h = "", side = "", A = D.abs[ab] || {s: [], t: ""};
  if(ab === "karte"){
    return kopf(R, D, true) + '<div class="e-seite kart"><div class="e-main">' + DHE.karteHTML(rid, D, R) + "</div></div>";
  }
  if(ab === "ueberblick"){
    h = '<h2>Der Pitch</h2><div class="e-pitch">' + md(D.pitch) + "</div>" +
      "<h2>Überblick " + pgs(A) + '</h2><div class="e-text">' + rend(parse(A.t), c) + "</div>" +
      '<p class="e-hinweis"><a href="javascript:void 0" data-e="was">Was ist ein Kampagnenrahmen?</a></p>';
    side = '<h3>Ton &amp; Gefühl</h3><div class="e-chips">' + D.ton.map(function(x){ return "<span>" + esc(x) + "</span>"; }).join("") + "</div>" +
      '<h3>Themen</h3><div class="e-chips t">' + D.themen.map(function(x){ return "<span>" + esc(x) + "</span>"; }).join("") + "</div>" +
      '<h3>Inspiration</h3><ul class="e-insp">' + D.insp.map(function(x){ return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" +
      '<h3>Karte</h3><a class="e-kthumb" href="#kr/' + rid + '/karte" title="Karte öffnen (Taste M)"><img src="' + bild(rid, "karte", "thumb") + '" alt="Karte"></a>' +
      bilder(rid, A);
  } else {
    h = "<h2>" + esc(absName(ab)) + " " + pgs(A) + '</h2><div class="e-text">' + rend(parse(A.t), c) + "</div>";
    side = bilder(rid, A);
  }
  return kopf(R, D) + '<div class="e-seite' + (ab === "mechanik" ? " breit" : "") + '"><div class="e-main">' + h + '</div><aside class="e-side">' + side + "</aside></div>";
}
DHE.seite = seite;

/* ---------- „Was ist ein Kampagnenrahmen?“ (Buch S. 253) ---------- */
var WAS = [
 ["p", "Wenn ihr eine Daggerheart-Kampagne beginnt, möchtet ihr vielleicht mit einem Kampagnenrahmen starten. Diese Rahmen bieten Inspiration, Werkzeuge und Mechaniken, um die Geschichte zu unterstützen, die euer Tisch erzählen wird. Ihr könnt einen der Kampagnenrahmen auf den folgenden Seiten wählen oder ihre Struktur als Anregung für einen eigenen nutzen."],
 ["p", "Jeder Kampagnenrahmen hat eine Komplexitätsstufe, die angibt, wie anspruchsvoll die Kampagne zu leiten ist. Kampagnenrahmen mit niedrigerer Komplexitätsstufe liegen oft mitten in dem Genre, für das Daggerheart gemacht ist, und haben nicht viele zusätzliche Mechaniken, die zu beachten sind. Kampagnenrahmen mit höherer Komplexitätsstufe verschieben das Genre der Kampagne oft über die Grenzen traditioneller Fantasy hinaus, enthalten tiefergehende Mechaniken, die umgesetzt werden müssen, und erfordern eine SL, die sich damit wohlfühlt, neue Spielelemente (oft als „Homebrewing“ bekannt) zu erschaffen – etwa Gegnerwerte, Ausrüstung und ähnliche Inhalte für ihre Spieler."],
 ["p", "Jeder Kampagnenrahmen enthält die folgenden Abschnitte."],
 ["ul", ["Einen Pitch, den ihr den Spielern präsentiert", "Vorschläge für Ton, Gefühl, Themen und kulturelle Inspirationen, die ihn geprägt haben", "Einen Überblick über den Hintergrund der Kampagne", "Hinweise, wie bestimmte Gemeinschaften, Abstammungen und Klassen in das Setting passen", "Grundsätze, die Spieler und SL während der Kampagne bedenken sollten", "Besonderheiten des Settings", "Einen auslösenden Vorfall, um die Kampagne zu starten", "Besondere Mechaniken für die Kampagne", "Fragen für die Session Zero"]],
 ["p", "Die Karte jedes Kampagnenrahmens findet ihr im Anhang oder unter www.daggerheart.com/downloads."],
 ["h", "Kampagnenrahmen im Überblick"],
 ["p", "Die folgenden Schritte zeigen die wichtigen Teile eines Kampagnenrahmens und beschreiben, wie ihr mit einem Rahmen eine neue Kampagne beginnt."],
 ["s", "Schritt 1: Die Kampagne vorstellen", "Nutzt den Pitch, um euren Spielern eine kurze Vorstellung davon zu geben, wie die Kampagne wird. Ihr könnt auch aus dem Abschnitt Inspiration schöpfen (streicht oder ergänzt, wie ihr mögt) und Ton & Gefühl sowie Themen teilen. Beantwortet alle Fragen, die sie haben könnten, und stellt sicher, dass sie an der Kampagne interessiert sind."],
 ["s", "Schritt 2: Die Grundlagen vermitteln", "Sobald die Spieler an Bord sind, gebt ihnen den Überblick und die Grundsätze für Spieler. Ihr könnt ihnen auch eure Grundsätze für die SL vorlesen. Gebt ihnen außerdem alle Informationen aus den Besonderheiten, die ihr für relevant haltet, sowie alle Kampagnenmechaniken, die sie kennen sollten."],
 ["s", "Schritt 3: Die Charaktere begleiten", "Während sie überlegen, was für Charaktere sie erschaffen wollen, könnt ihr die Informationen aus den Abschnitten zu Gemeinschaften, Abstammungen und Klassen weitergeben, soweit sie passen. Alles auf einmal kann überwältigend sein; besprecht es daher mit euren Spielern, sobald es relevant wird."],
 ["s", "Schritt 4: Die Karte erstellen", "Sobald die Spieler ihre Charaktere erschaffen haben, reicht eine Kopie der Karte des Kampagnenrahmens am Tisch herum und tragt gemeinsam Orte ein – entweder aus der vorhandenen Liste oder aus eurer Fantasie. Folgt im Übrigen der üblichen Vorbereitung der Session Zero."],
 ["s", "Schritt 5: Eine Session Zero abhalten", "Wählt beliebige Session-Zero-Fragen aus dem Kampagnenrahmen und stellt sie euren Spielern."],
 ["s", "Schritt 6: Das Abenteuer beginnen", "Nutzt schließlich den vorgegebenen auslösenden Vorfall – oder schreibt einen eigenen –, um die Kampagne zu starten!"],
 ["p", "Jeder Kampagnenrahmen im folgenden Abschnitt wurde von einem eigenen Autorenteam geschrieben und ist auf die Bedürfnisse der Kampagne zugeschnitten, die er unterstützt. Daher unterscheiden sich Stil, Stimme, Komplexität und Herangehensweise stärker als in anderen Teilen dieses Buches. Nutzt diese Rahmen als Inspiration, wenn ihr eigene Kampagnen entwickelt. Wir wollen nicht, dass ihr in eine starre Vorlage gezwängt werdet; baut also die Teile aus, die für euren Tisch funktionieren, und lasst den Rest fallen."]
];
DHE.was = function(){
  var h = '<h3 class="e-mh3">Was ist ein Kampagnenrahmen? ' + pgl(253) + "</h3>";
  WAS.forEach(function(w){
    if(w[0] === "p") h += "<p>" + esc(w[1]) + "</p>";
    else if(w[0] === "ul") h += "<ul>" + w[1].map(function(x){ return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
    else if(w[0] === "h") h += "<h4>" + esc(w[1]) + "</h4>";
    else h += "<p><b>" + esc(w[1]) + "</b><br>" + esc(w[2]) + "</p>";
  });
  var m = modal(h); m.classList.add("e-was");
};

/* ---------- Zähler-Bausteine (Marken je SC, Siphon) ---------- */
function scKopf(titel, hint){
  return '<div class="e-wh"><b>' + esc(titel) + "</b><span>" + hint + '</span><button type="button" data-act="scplus" title="Spielercharakter hinzufügen">+ SC</button><button type="button" data-act="scminus" title="Letzten SC entfernen">− SC</button></div>';
}
function fuellen(el){
  var w = el.getAttribute("data-w"), rid = el.getAttribute("data-r");
  if(w === "marken") return fuellMarken(el, rid);
  if(w === "siphon") return fuellSiphon(el, rid);
  if(w === "modul" && DHE.modulFuellen) return DHE.modulFuellen(el, rid);
}
function fuellMarken(el, rid){
  var k = "dh_e_m_" + rid + "_" + el.getAttribute("data-k"), fix = el.getAttribute("data-fix"), n0 = parseInt(el.getAttribute("data-n"), 10) || 5;
  var sc = DHE.sc(rid), v = ld(k, []);
  var h = scKopf(el.getAttribute("data-ti"), "pro SC · wird gespeichert") + '<div class="e-mgrid">';
  sc.forEach(function(name, i){
    var c = v[i] || 0, tot = fix ? n0 : Math.max(n0, c), pt = "";
    for(var j = 1; j <= tot; j++) pt += '<i class="' + (j <= c ? "x" : "") + '" data-i="' + i + '" data-v="' + j + '"></i>';
    h += '<div class="e-sc"><span class="nm" contenteditable="true" spellcheck="false" data-i="' + i + '" title="Namen ändern">' + esc(name) + '</span><span class="e-dots">' + pt + '</span><span class="e-cnt"><button type="button" data-act="m-" data-i="' + i + '">−</button><b>' + c + (fix ? "/" + n0 : "") + '</b><button type="button" data-act="m+" data-i="' + i + '">+</button></span></div>';
  });
  el.innerHTML = h + "</div>";
}
var SIPH = 10;
function fuellSiphon(el, rid){
  var k = "dh_e_siphon_" + rid, s = ld(k, {b: 1, m: 0, w: ""});
  var bx = "";
  for(var i = 1; i <= SIPH; i++) bx += '<i class="' + (i <= s.b ? "x" : "") + '" data-v="' + i + '"></i>';
  var hoch = Math.ceil(s.m / 2);
  el.innerHTML = '<div class="e-wh"><b>Kudamats Macht &amp; Abzugsleiste</b><span>wird gespeichert</span><button type="button" data-act="s-reset">Zurücksetzen</button></div>' +
    '<div class="e-siph"><div class="l"><h5>Abzugsleiste</h5><span class="e-dots">' + bx + '</span><div class="bt"><button type="button" data-act="s-kurz">Kurze Rast (+1)</button><button type="button" data-act="s-lang">Lange Rast (+2)</button><button type="button" data-act="s-wurf">Würfeln und Macht erhöhen</button></div>' +
    (s.w ? '<p class="w">' + s.w + "</p>" : '<p class="w gr">Wirft ' + Math.max(1, s.b) + " W12; die höchste Zahl wird zu Kudamats Macht addiert, danach springt die Leiste auf 1 zurück.</p>") + "</div>" +
    '<div class="r"><h5>Kudamats Macht</h5><div class="mach"><button type="button" data-act="s-m-">−</button><b>' + s.m + '</b><button type="button" data-act="s-m+">+</button></div><div class="bar"><i style="width:' + Math.min(100, s.m) + '%"></i></div>' +
    '<p class="gr">Bei 100 (oder nach dem neunten Koloss) bricht Kudamat hervor: Schwelle kritisch <b>' + s.m + "</b>, Schwelle schwer <b>" + hoch + "</b>.</p></div></div>";
}
DHE.fill = function(root){ (root || document).querySelectorAll(".e-w").forEach(fuellen); };

document.addEventListener("click", function(e){
  var t = e.target, el;
  if(!t || !t.closest) return;
  if((el = t.closest("[data-zoom]"))){ var zm = modal('<img class="e-zimg" src="' + el.getAttribute("data-zoom") + '" alt="">'); zm.classList.add("e-zm"); return; }
  if((el = t.closest("[data-e=was]"))){ DHE.was(); return; }
  if(t.matches(".e-tp i")){
    var tp = t.parentNode, k = tp.getAttribute("data-k"), i = parseInt(t.getAttribute("data-i"), 10), v = ld(k, 0);
    v = v === i ? i - 1 : i; sv(k, v);
    tp.querySelectorAll("i").forEach(function(b, j){ b.classList.toggle("x", j < v); });
    return;
  }
  var w = t.closest(".e-w");
  if(!w) return;
  var wk = w.getAttribute("data-w"), rid = w.getAttribute("data-r");
  if(wk === "marken"){
    var key2 = "dh_e_m_" + rid + "_" + w.getAttribute("data-k"), v2 = ld(key2, []), fix = w.getAttribute("data-fix"), n0 = parseInt(w.getAttribute("data-n"), 10) || 5;
    var a = t.getAttribute("data-act"), idx = parseInt(t.getAttribute("data-i"), 10);
    if(t.matches(".e-dots i")){ var vv = parseInt(t.getAttribute("data-v"), 10); v2[idx] = (v2[idx] === vv) ? vv - 1 : vv; sv(key2, v2); fuellMarken(w, rid); return; }
    if(a === "m+" || a === "m-"){ var c = (v2[idx] || 0) + (a === "m+" ? 1 : -1); v2[idx] = Math.max(0, fix ? Math.min(n0, c) : c); sv(key2, v2); fuellMarken(w, rid); return; }
    if(a === "scplus"){ var s = DHE.sc(rid); s.push("SC " + (s.length + 1)); DHE.setSc(rid, s); DHE.fill(); return; }
    if(a === "scminus"){ var s2 = DHE.sc(rid); if(s2.length > 1){ s2.pop(); DHE.setSc(rid, s2); DHE.fill(); } return; }
    return;
  }
  if(wk === "siphon"){
    var sk = "dh_e_siphon_" + rid, st = ld(sk, {b: 1, m: 0, w: ""}), ac = t.getAttribute("data-act");
    if(ac !== "s-wurf") st.w = "";
    if(t.matches(".e-dots i")){ var bv = parseInt(t.getAttribute("data-v"), 10); st.b = st.b === bv ? bv - 1 : bv; }
    else if(ac === "s-kurz") st.b = Math.min(SIPH, st.b + 1);
    else if(ac === "s-lang") st.b = Math.min(SIPH, st.b + 2);
    else if(ac === "s-m+") st.m = Math.min(999, st.m + 1);
    else if(ac === "s-m-") st.m = Math.max(0, st.m - 1);
    else if(ac === "s-reset") st = {b: 1, m: 0, w: ""};
    else if(ac === "s-wurf"){
      var n = Math.max(1, st.b), r = [], mx = 0;
      for(var q = 0; q < n; q++){ var x = 1 + Math.floor(Math.random() * 12); r.push(x); if(x > mx) mx = x; }
      st.m += mx; st.b = 1; st.w = "Gewürfelt: " + r.join(", ") + " → höchster Wert <b>" + mx + "</b>, Macht jetzt " + st.m + ".";
    } else return;
    sv(sk, st); fuellSiphon(w, rid); return;
  }
  if(wk === "modul" && DHE.modulKlick) DHE.modulKlick(w, rid, t);
});
/* SC-Namen bearbeiten */
document.addEventListener("focusout", function(e){
  var t = e.target; if(!t || !t.matches || !t.matches(".e-sc .nm")) return;
  var w = t.closest(".e-w"), rid = w.getAttribute("data-r"), s = DHE.sc(rid), i = parseInt(t.getAttribute("data-i"), 10), nm = t.textContent.trim() || ("SC " + (i + 1));
  if(s[i] !== nm){ s[i] = nm; DHE.setSc(rid, s); DHE.fill(); }
});
document.addEventListener("keydown", function(e){ var t = e.target; if(e.key === "Enter" && t && t.matches && t.matches(".e-sc .nm")){ e.preventDefault(); t.blur(); } });

})();
