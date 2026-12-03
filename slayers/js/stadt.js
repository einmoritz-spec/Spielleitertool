/* SLAYERS – Die Stadt: Textseiten, Bezirks-Übersicht, Bezirks-Seite */
window.SL_KARTEN = window.SL_KARTEN || {};
function hexMix(a, b, t){ function p(h){ h = h.replace("#", ""); return [0, 2, 4].map(function(i){ return parseInt(h.substr(i, 2), 16); }); } var A = p(a), B = p(b); return "#" + A.map(function(x, i){ return ("0" + Math.round(x * (1 - t) + B[i] * t).toString(16)).slice(-2); }).join(""); }
function bzFarben(id){
  var I = BZ_INFO[id] || ["", "#7fd0e6"], c = I[1], c2 = I[2] || hexMix(c, "#000000", .35), alm = BZ_ALM.indexOf(id) >= 0;
  var bg = alm ? hexMix(c2, "#0c0a10", .86) : "#161d38";
  return { c: c, c2: c2, bg: bg, bg2: hexMix(bg, c, .1), rand: hexMix(bg, c, .25) };
}
VIEWS.stadt = function(P){
  var k = P[1] || "";
  if(k === "bezirk") return bezirkView(P[2]);
  if(k === "plan"){ setTheme("stadt"); return kopf("stadt", "stadt/plan") + (window.stadtplanView ? stadtplanView(P) : ""); }
  setTheme("stadt");
  if(k === "bezirke") return kopf("stadt", "stadt/bezirke") + bezirkeView();
  if(k === "erschaffen") return kopf("stadt", "stadt/erschaffen") + seiteView("stadt/erschaffen", "stadt/erschaffen");
  return kopf("stadt", "stadt") + seiteView("stadt/stadt", "stadt", { tiefe: 1, kopf: '<div class="kopfbild nacht"><img src="img/stadt.webp" alt=""><h1>Die Stadt</h1></div>' });
};
/* „stadt“ hat keinen Unterpfad – Abschnitte hängen direkt an: #stadt/<abschnitt> */
(function(){ var alt = VIEWS.stadt; VIEWS.stadt = function(P){ if(P[1] && !/^(bezirk|plan|bezirke|erschaffen)$/.test(P[1])) return kopf("stadt", "stadt") + (setTheme("stadt"), seiteView("stadt/stadt", "stadt", { tiefe: 1 })); return alt(P); }; })();

function bzKarte(id, alm){
  var B = SL.bezirke[id] || {}, F = bzFarben(id);
  return '<div class="p" style="--c:' + F.c + '" onclick="go(\'stadt/bezirk/' + id + '\')"><div class="b"><img src="img/bz-' + id + '.webp" alt=""></div><div class="n">' + esc(bzName(id).toUpperCase()) + '</div>' +
    (B.autor ? '<div class="a">' + esc(B.autor) + '</div>' : "") + '</div>';
}
function bezirkeView(){
  var I = SL.seiten["stadt/bezirke-intro"];
  var h = '<div class="bzwrap">';
  if(I && I.abschnitte) h += '<div class="bzintro">' + I.abschnitte.map(function(a){ return fmt(a.html); }).join("") + '</div>';
  h += '<h3 class="zwt">Grundbuch</h3><div class="g">' + BZ_CORE.map(function(b){ return bzKarte(b); }).join("") + '</div>';
  h += '<h3 class="zwt">Almanach</h3><div class="g alm">' + BZ_ALM.map(function(b){ return bzKarte(b, 1); }).join("") + '</div></div>';
  return h;
}
function bzLeiste(id){
  var alm = BZ_ALM.indexOf(id) >= 0, L = alm ? BZ_ALM : BZ_CORE;
  return '<nav class="bzl"><a class="grp' + (alm ? "" : " on") + '" onclick="go(\'stadt/bezirk/' + BZ_CORE[0] + '\')">GRUNDBUCH</a><a class="grp' + (alm ? " on" : "") + '" onclick="go(\'stadt/bezirk/' + BZ_ALM[0] + '\')">ALMANACH</a><span class="t"></span>' +
    L.map(function(b){ return '<a class="' + (b === id ? "on" : "") + '" onclick="go(\'stadt/bezirk/' + b + '\')">' + esc(bzName(b).toUpperCase()) + '</a>'; }).join("") + '</nav>';
}
function bzOrt(o){ return '<div class="ort" id="ort-' + o.nr + '" data-nr="' + o.nr + '" onmouseenter="bzPin(' + o.nr + ',1)" onmouseleave="bzPin(' + o.nr + ',0)"><h4><em>' + o.nr + '</em>' + esc(o.name) + '</h4>' + fmt(o.text) + '</div>'; }
function bzPin(nr, on){
  document.querySelectorAll('.pin[data-nr="' + nr + '"]').forEach(function(p){ p.classList.toggle("on", !!on); });
  document.querySelectorAll('.ort[data-nr="' + nr + '"]').forEach(function(p){ p.classList.toggle("on", !!on); });
}
function bzPinKlick(nr){ var o = document.getElementById("ort-" + nr); if(o) window.scrollTo({ top: o.getBoundingClientRect().top + scrollY - 160, behavior: "smooth" }); }
function bezirkView(id){
  setTheme("bezirk");
  var B = SL.bezirke[id], F = bzFarben(id), alm = BZ_ALM.indexOf(id) >= 0, K = SL_KARTEN[id];
  var st = document.body.style; st.setProperty("--bzbg", F.bg);
  var h = kopf("stadt", "stadt/bezirke") + bzLeiste(id);
  if(!B) return h + '<div class="leer">Inhalt folgt …</div>';
  h += '<div class="bz" style="--c:' + F.c + ';--c2:' + F.c2 + ';--bg:' + F.bg + ';--bg2:' + F.bg2 + ';--rand:' + F.rand + '">';
  h += '<div class="plakat"><img src="img/bz-' + id + '.webp" alt="' + esc(B.name) + '"><div class="intro">' + fmt(B.einleitung) + '</div>' +
    (B.autor ? '<div class="aut">' + (alm ? "VON " : "") + esc(B.autor.toUpperCase()) + szl(B.buch, B.s) + '</div>' : '<div class="aut">' + szl(B.buch, B.s) + '</div>') + '</div>';
  h += '<div class="haupt">';
  if(B.motto) h += '<div class="motto">' + fmt(B.motto) + '</div>';
  if(K){
    h += '<div class="karte"><img src="' + K.img + '" alt="Karte ' + esc(B.name) + '">' + (B.orte || []).map(function(o){
      var p = K.pins && K.pins[o.nr]; if(!p) return "";
      return '<div class="pin" data-nr="' + o.nr + '" style="left:' + p[0] + '%;top:' + p[1] + '%" onmouseenter="bzPin(' + o.nr + ',1)" onmouseleave="bzPin(' + o.nr + ',0)" onclick="bzPinKlick(' + o.nr + ')">' + o.nr + '<span>' + esc(o.name.toUpperCase()) + '</span></div>';
    }).join("") + '</div>';
  }
  if(B.orte && B.orte.length) h += '<h3 class="bzh">Schlüsselorte</h3><div class="orte">' + B.orte.map(bzOrt).join("") + '</div>';
  h += '</div><div class="unten">';
  var spalten = [];
  if(B.reise) spalten.push('<div><h3 class="bzh">Reiseführer</h3>' + fmt(B.reise) + '</div>');
  var fn = "";
  if(B.fraktionen && B.fraktionen.length) fn += '<h3 class="bzh">Fraktionen</h3>' + B.fraktionen.map(function(f){ return '<div class="fr"><b>' + esc(f.name.toUpperCase()) + '</b>' + fmt(f.text) + '</div>'; }).join("");
  if(B.nsc && B.nsc.length) fn += '<h3 class="bzh">NSC</h3>' + B.nsc.map(function(f){ return '<div class="fr"><b>' + esc(f.name.toUpperCase()) + '</b>' + (f.rolle ? ' <i class="rolle">' + esc(f.rolle) + '</i>' : "") + fmt(f.text) + '</div>'; }).join("");
  if(fn) spalten.push('<div>' + fn + '</div>');
  if(B.geruechte && B.geruechte.length){
    var k = "bz:" + id, weg = ST.get("hw", {})[k] || [];
    spalten.push('<div><h3 class="bzh">Gerüchte</h3>' + B.geruechte.map(function(g, i){ return '<div class="ger' + (weg.indexOf(i) >= 0 ? " weg" : "") + '" data-k="' + k + '" data-i="' + i + '" title="Klicken: als genutzt markieren">' + fmt(g) + '</div>'; }).join("") + '</div>');
  }
  h += '<div class="sp' + spalten.length + '">' + spalten.join("") + '</div>';
  (B.extra || []).forEach(function(x){ h += '<div class="bzextra"><h3 class="bzh">' + esc(x.titel) + '</h3>' + fmt(x.html) + '</div>'; });
  return h + '</div></div>';
}
