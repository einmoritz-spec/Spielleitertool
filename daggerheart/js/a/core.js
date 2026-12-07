/* Etappe A – gemeinsame Bausteine (Charaktere): Textblöcke, Lese-Layout mit Seitenleiste, Bilder */
"use strict";
(function(){
var DHA = window.DHA = window.DHA || {k:{}, ab:{}, ge:{}};
DHA.dom = function(key){ return DH_DOMAENEN.filter(function(d){ return d[3] === key; })[0]; };
DHA.klasse = function(id){ return DH_KLASSEN.filter(function(k){ return k[0] === id; })[0]; };
DHA.bimg = function(f){ return "img/buch/full/" + f + ".webp"; };
DHA.kimg = function(f){ return "img/karten/full/" + f + ".webp"; };
/* Absätze (Leerzeile) und Zeilenumbrüche */
DHA.paras = function(t){ return String(t).split(/\n\n/).map(function(p){ return "<p>" + md(p) + "</p>"; }).join(""); };
DHA.li = function(l){ return "<ul>" + l.map(function(x){ return "<li>" + md(x) + "</li>"; }).join("") + "</ul>"; };
/* Merkmal: fetter Name, Text, Liste */
DHA.feat = function(f){
  return '<div class="ft"><p><b>' + esc(f.n) + (f.t ? ":</b> " + md(String(f.t).split(/\n\n/)[0]) : "</b>") + "</p>" +
    String(f.t || "").split(/\n\n/).slice(1).map(function(p){ return "<p>" + md(p) + "</p>"; }).join("") +
    (f.l ? DHA.li(f.l) : "") + (f.tip ? '<p class="tipp"><b>Tipp:</b> ' + md(f.tip) + "</p>" : "") + "</div>";
};
DHA.wimpel = function(k){ var hell = k === "bone" || k === "splendor"; return '<i class="wimpel' + (hell ? " hl" : "") + '" style="background-image:url(' + UI("banner-" + k) + ')"><img src="' + UI("ico-" + k) + '" alt=""></i>'; };
/* Lightbox (Esc schließt über die Modal-Klasse) */
window.aZoom = function(src){ var m = modal('<img src="' + esc(src) + '" alt="">'); m.classList.add("alb"); };
DHA.fig = function(f, kl){ var w = DHA.bildInfo(f); return '<figure class="fig ' + (kl || "") + '" onclick="aZoom(\'' + DHA.bimg(f) + '\')"><img loading="lazy" src="' + DHA.bimg(f) + '" alt=""' + (w ? ' width="' + w[0] + '" height="' + w[1] + '"' : "") + "></figure>"; };
DHA.bildInfo = function(f){ var r = null; Object.keys(DHA.bild || {}).forEach(function(k){ DHA.bild[k].forEach(function(x){ if(x[0] === f) r = [x[1], x[2]]; }); }); return r; };

/* ---------- Textblöcke (Lesekapitel) ---------- */
DHA.blocks = function(B, ctx){
  var out = "", subs = [], n = 0;
  ctx = ctx || {};
  B.forEach(function(b){
    if(b.h){ var id = "ah" + (n++); subs.push([id, b.h]); out += '<h3 class="uh" id="' + id + '">' + esc(b.h) + "</h3>"; }
    else if(b.p) out += "<p>" + md(b.p) + "</p>";
    else if(b.von) out += '<p class="von">' + esc(b.von) + "</p>";
    else if(b.ul) out += DHA.li(b.ul);
    else if(b.tip) out += '<div class="tip"><b>Tipp</b>' + md(b.tip) + "</div>";
    else if(b.big) out += '<div class="big">' + esc(b.big) + "</div>";
    else if(b.dl) out += '<div class="dlg">' + b.dl.map(function(x){ return '<div class="dli"><h4>' + esc(x[0]) + "</h4><p>" + md(x[1]) + "</p></div>"; }).join("") + "</div>";
    else if(b.chips) out += '<div class="chips">' + b.chips.map(function(c){ return '<a href="#ch/' + b.to + "/" + DHA.slug(c) + '">' + esc(c) + "</a>"; }).join("") + "</div>";
    else if(b.klassen) out += DHA.klassenUebersicht();
    else if(b.rang) out += '<div class="rangreihe">' + b.rang.map(function(r){ return "<div><b>" + esc(r[0]) + "</b><span>" + esc(r[1]) + "</span></div>"; }).join("") + "</div>";
    else if(b.raenge) out += DHA.aufstiegKarten();
  });
  return {html: out, subs: subs};
};
DHA.slug = function(n){ return n.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); };
DHA.klassenUebersicht = function(){
  return '<div class="kluebs">' + DH_KLASSEN.map(function(k){
    var K = DHA.k[k[0]]; if(!K) return "";
    return '<a class="kc" href="#ch/klassen/' + k[0] + '"><h4>' + esc(K.name) + '</h4><div class="doms">' + DHA.wimpel(k[3]) + DHA.wimpel(k[4]) + "</div>" +
      K.unter.map(function(u){ return "<p><b>" + esc(u.name) + "</b><br>" + esc(u.wozu) + "</p>"; }).join("") + "</a>";
  }).join("") + "</div>";
};

/* ---------- Lese-Layout: schmale Seitenleiste (‹ rechts neben dem ersten Eintrag), einklappbar, sticky ---------- */
DHA.zu = false; try{ DHA.zu = localStorage.getItem("dh_a_side") === "1"; }catch(e){}
window.aFold = function(){ DHA.zu = !DHA.zu; try{ localStorage.setItem("dh_a_side", DHA.zu ? "1" : "0"); }catch(e){} var w = document.querySelector(".aw.lese"); if(w) w.classList.toggle("zu", DHA.zu); var f = document.querySelector(".aw .side .fold"); if(f) f.textContent = DHA.zu ? "›" : "‹"; };
document.addEventListener("click", function(e){
  var s = e.target.closest && e.target.closest("[data-go]"); if(!s) return;
  var el = document.getElementById(s.getAttribute("data-go")); if(!el) return;
  var y = el.getBoundingClientRect().top + scrollY - 128; scrollTo({top: y, behavior: "smooth"});
});
/* items: [{id, label, sub}], cur: aktive id, subs: [[anker, titel]] der aktuellen Seite */
DHA.lese = function(base, items, cur, subs, inner){
  var nav = items.map(function(it, i){
    var on = it.id === cur;
    var a = '<a class="' + (on ? "on" : "") + '" href="#' + base + "/" + it.id + '">' + (it.num ? "<em>" + it.num + "</em>" : "") + esc(it.label) + "</a>";
    var sb = on && subs && subs.length > 1 ? '<div class="subs">' + subs.map(function(s){ return '<span data-go="' + s[0] + '">' + esc(s[1]) + "</span>"; }).join("") + "</div>" : "";
    return '<div class="si">' + (i === 0 ? '<div class="s1">' + a + '<button class="fold" onclick="aFold()" aria-label="Seitenleiste einklappen">' + (DHA.zu ? "›" : "‹") + "</button></div>" : a) + sb + "</div>";
  }).join("");
  return '<div class="aw lese' + (DHA.zu ? " zu" : "") + '"><nav class="side">' + nav + '</nav><section class="txt">' + inner + "</section></div>";
};
/* Kopf einer Lesekapitel-Seite: Titel (Eveleth dünn) + Seitenangabe */
DHA.kopf = function(t, s, num){ return '<header class="lk"><h1>' + (num ? "<em>" + num + "</em>" : "") + esc(t) + "</h1>" + (s ? pgl(s) : "") + "</header>"; };
})();
