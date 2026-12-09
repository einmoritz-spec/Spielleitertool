/* Cosmere – Router und Gerüst.
   Routen: #start (Cosmere) · #cos/<thema> · #sl | #mb (Startseiten) · #<set>/<bereich>[/<unter>] · #<set>/a/<abenteuer>[/<teil>] */
"use strict";
var APP = document.getElementById("app");
function esc(s){ return String(s == null ? "" : s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
function go(h){ if(location.hash === "#" + h) render(); else location.hash = h; }
window.addEventListener("hashchange", function(){ render(); });
var COS_CUR = "sl";   /* aktuelles Untersetting (für Buch-Knopf, Galerie, Menü) */

/* ---------- Bücher ---------- */
BV.init({ libBase:"../bookviewer/lib/", defaultBook:"sl-handbook",
  books:Object.keys(COS_BUECHER).map(function(k){ var b = COS_BUECHER[k]; return {key:k, name:b.name, off:b.off}; }),
  openSettings:function(){ openMenu(true); } });
function openBook(k, p){ try{ BV.open(k, p || 1); }catch(e){} }
function pgl(buch, p, txt){ return '<span class="pg" onclick="event.stopPropagation();openBook(\'' + buch + "'," + p + ')">' + (txt || "S. " + p) + "</span>"; }
function buecherVon(set){ return Object.keys(COS_BUECHER).filter(function(k){ return !set || COS_BUECHER[k].set === set; }); }
window.gmBook = function(){
  var L = buecherVon(location.hash.length > 1 && !/^#(start|cos)/.test(location.hash) ? COS_CUR : null);
  return {name:"Buch", books:L.map(function(k){ return {name:COS_BUECHER[k].name, sub:COS_BUECHER[k].sub, open:function(){ openBook(k, 1); }}; })};
};
window.gmGalerie = function(){ if(window.Galerie) Galerie.open(COS_CUR === "mb" ? "cos_mb" : "cos_sl"); };

/* ---------- Bilder eines Buchs in einem Seitenbereich ---------- */
function bilderIn(buch, von, bis){
  var L = (window.COS_BILDER || {})[buch] || [];
  return L.filter(function(b){ return b[3] >= von && b[3] <= bis; });
}
function bildPfad(buch, b, gross){ return "img/gal/" + buch + "/" + (gross ? "full/" : "thumb/") + b[0] + ".webp"; }
function bildOk(b){ return b[1] * b[2] >= 60000 && b[1] < 4 * b[2] && b[1] > .3 * b[2] && !/brotherwise|dragonsteel|roleplaying-game|cover-|skizze|acknowledgments|cosmererpg-com|your-path-radiance|index-terms|^s041-02$|^s022-world-01$/.test(b[0]); }
/* Bilder eines Abschnitts, die im Text noch nicht vorkommen: elegant am Ende des Abschnitts statt als Kapitelstreifen */
function abschnittBilder(buch, von, bis, benutzt){
  var D = window.COS_BILDDUP || {}, gesehen = {};
  Object.keys(D).forEach(function(n){ if(benutzt.indexOf(n) >= 0) gesehen[D[n]] = 1; });
  return bilderIn(buch, von, bis).filter(function(b){ if(!bildOk(b) || benutzt.indexOf(b[0]) >= 0) return false; var g = D[b[0]]; if(g){ if(gesehen[g]) return false; gesehen[g] = 1; } return true; }).slice(0, 6).map(function(b){ return {r:b[1] / b[2], tr:!!b[4], w:b[1], h:b[2], src:bildPfad(buch, b), gross:bildPfad(buch, b, 1)}; });
}
function bildStreifen(buch, von, bis, titel, held){
  var D = window.COS_BILDDUP || {}, hg = held ? D[held] : 0;
  var L = bilderIn(buch, von, bis).filter(function(b){ return bildOk(b) && !(buch === "sl-scenarios" && /portraet|chasing-the-beast/.test(b[0])) && !(hg && D[b[0]] === hg); }); if(!L.length) return "";
  return '<div class="bilderzeile' + (titel ? "" : " ohne") + '">' + (titel ? '<h2>' + esc(titel) + '</h2>' : "") + '<div class="bz">' + L.map(function(b){
    return '<img loading="lazy" class="' + (b[4] ? "tr" : "") + '" style="--r:' + (b[1] / b[2]).toFixed(3) + '" src="' + bildPfad(buch, b) + '" width="' + Math.round(190 * b[1] / b[2]) + '" height="190" alt="" onclick="zoom(\'' + bildPfad(buch, b, 1) + '\')">';
  }).join("") + "</div></div>";
}
/* erstes passendes Bild eines Bereichs (für Kacheln): Figuren/Illustrationen vor Kleinkram */
function erstesBild(buch, von, bis){
  var L = bilderIn(buch, von, bis).filter(function(b){ return b[1] * b[2] > 160000 && bildOk(b); });
  if(!L.length) L = bilderIn(buch, von, bis).filter(bildOk);
  L.sort(function(a, b){ return (b[1] * b[2]) - (a[1] * a[2]); });
  return L[0] ? bildPfad(buch, L[0]) : "";
}
function zoom(src){ var d = document.createElement("div"); d.className = "zoom"; d.onclick = function(){ d.remove(); }; d.innerHTML = '<img src="' + src + '" alt="">'; document.body.appendChild(d); }
/* Ende eines Abschnitts = Seite vor dem nächsten Eintrag desselben Buchs */
function bisSeite(liste, i, sonst){ var n = liste[i + 1]; return n ? Math.max(liste[i][2], n[2] - 1) : sonst; }

/* ---------- Ansichten ---------- */
function finde(set, bid){ return COS_SET[set].bereiche.filter(function(b){ return b.id === bid; })[0]; }
function viewBereich(set, bid, uid, akt){
  var B = finde(set, bid); if(!B) return null;
  var u = B.unter.filter(function(x){ return x[0] === uid; })[0] || B.unter[0];
  var buch = u[3], teile = u[5], art = u[6] || "";
  /* Ende des Unterpunkts: nächster Unterpunkt im selben Buch */
  var alle = []; COS_SET[set].bereiche.forEach(function(b){ b.unter.forEach(function(x){ if(x[3] === buch) alle.push(x[4]); }); });
  alle.sort(function(a, b){ return a - b; });
  var nach = alle.filter(function(p){ return p > u[4]; })[0], ende = nach ? nach - 1 : u[4] + 12;
  if(teile) ende = Math.max(ende, teile[teile.length - 1][2] + 1);
  if(u[0] === "karte") ende = u[4] + 1;
  var h = '<div class="kkopf"><div><h1>' + esc(u[1]) + '</h1><div class="en">' + esc(u[2]) + " · " + esc(COS_BUECHER[buch].name) + "</div></div>" + pgl(buch, u[4]) + "</div>";
  if(u[0] === "karte" && window.COS_ATLAS && COS_ATLAS[set]) return {html:atlasHtml(), unter:B.unter.map(function(x){ return [set + "/" + bid + "/" + x[0], x[1], x === u]; }), tab:bid, atlas:set};
  if(u[0] === "bogen" && window.COS_BOGEN && COS_BOGEN[set]) return {html:COS_BOGEN[set].view(), unter:B.unter.map(function(x){ return [set + "/" + bid + "/" + x[0], x[1], x === u]; }), tab:bid, bogen:1};
  var KK = window.COS && COS.K[set] && COS.K[set][u[0]];
  if(KK){
    h += kapHtml(KK, buch, akt);
    return {html:h, unter:B.unter.map(function(x){ return [set + "/" + bid + "/" + x[0], x[1], x === u]; }), tab:bid, kap:1};
  }
  if(teile){
    h += '<div class="kacheln ' + art + '">' + teile.map(function(t, i){
      var bis = bisSeite(teile, i, ende), img = t[3] ? "img/" + t[3] + ".webp" : erstesBild(buch, t[2], bis);
      var aus = art === "banner" && t[1] === "Bondsmith" ? " aus" : "";
      var era = t[4] ? '<span class="era e' + t[4] + '">Ära ' + t[4] + "</span>" : "";
      return '<div class="kachel' + aus + '" onclick="openBook(\'' + buch + "'," + t[2] + ')">' + era + '<div class="kb' + (img ? "" : " leer") + '"' + (img ? ' style="background-image:url(' + img + ')"' : "") + '></div><div class="kt"><h3>' + esc(t[0]) + '</h3><div class="ko"><span>' + (t[1] !== t[0] ? esc(t[1]) : "") + "</span>" + pgl(buch, t[2]) + "</div></div></div>";
    }).join("") + "</div>";
  }
  if(!teile) h += bildStreifen(buch, u[4], ende, "");
  return {html:h, unter:B.unter.map(function(x){ return [set + "/" + bid + "/" + x[0], x[1], x === u]; }), tab:bid};
}
function findeA(set, aid){ return COS_SET[set].abenteuer.filter(function(a){ return a.id === aid; })[0]; }
function viewAbenteuer(set, aid, ti, akt){
  var A = findeA(set, aid); if(!A) return null;
  var buch = A.buch, last = A.bis || (A.teile ? A.teile[A.teile.length - 1][2] + 30 : A.p);
  var held = '<div class="aheld" style="background-image:url(img/' + A.bild + '.webp)"><div class="at"><small>' + esc(A.art) + "</small><h1>" + esc(A.en) + '</h1><div class="de">' + esc(A.de) + "</div></div>" + pgl(buch, A.p || A.teile[0][2]) + "</div>";
  if(!A.teile) return {html:held + bildStreifen(buch, A.p, A.bis, "", A.bild)};
  var i = ti != null && ti !== "" ? parseInt(ti, 10) : -1;
  if(i >= 0 && A.teile[i] && A.id === "firststep" && window.FS) return FS.view(set, A, i);
  if(i >= 0 && A.teile[i]){
    var t = A.teile[i], bis = bisSeite(A.teile, i, last);
    var h = '<div class="kkopf"><div><h1>' + esc(t[1].replace(/^(Chapter|Part|Appendix) [\dA-Z]+: /, "")) + '</h1><div class="en">' + esc(t[0]) + " · " + esc(A.en) + "</div></div>" + pgl(buch, t[2]) + "</div>";
    var KA = window.COS && COS.K[set] && COS.K[set][aid + "-" + i];
    if(KA) return {html:h + kapHtml(KA, buch, akt), unter:aUnter(set, A, i), kap:1};
    return {html:h + bildStreifen(buch, t[2], bis, "Bilder und Karten"), unter:aUnter(set, A, i)};
  }
  var k = '<div class="kacheln">' + A.teile.map(function(t, j){
    var bis = bisSeite(A.teile, j, last), img = t[3] ? "img/" + t[3] + ".webp" : erstesBild(buch, t[2], bis);
    var era = t[4] ? '<span class="era e' + t[4] + '">Ära ' + t[4] + "</span>" : "";
    return '<div class="kachel" onclick="go(\'' + set + "/a/" + aid + "/" + j + '\')">' + era + '<div class="kb' + (img ? "" : " leer") + '"' + (img ? ' style="background-image:url(' + img + ')"' : "") + '></div><div class="kt"><h3>' + esc(t[1].replace(/^(Chapter|Part|Appendix) [\dA-Z]+: /, "")) + '</h3><div class="ko"><span>' + esc(t[0]) + "</span>" + pgl(buch, t[2]) + "</div></div></div>";
  }).join("") + "</div>";
  return {html:held + k, unter:aUnter(set, A, -1)};
}
function aUnter(set, A, i){
  return [[set + "/a/" + A.id, "Übersicht", i < 0]].concat(A.teile.map(function(t, j){ return [set + "/a/" + A.id + "/" + j, t[0].replace(/ · .*$/, "").replace(/^Kapitel /, "Kap. ").replace(/^Anhang /, "Anh. ").replace(/^Charaktere erschaffen$/, "Charaktere"), j === i]; }));
}
function viewThema(id){
  var T = COS_THEMEN.filter(function(t){ return t.id === id; })[0]; if(!T) return null;
  var h = '<div class="kkopf"><div><h1>' + esc(T.t) + '</h1><div class="en">Cosmere</div></div></div><div class="kacheln">' + T.quellen.map(function(q){
    var img = erstesBild(q[0], q[1], q[1] + 3);
    return '<div class="kachel" onclick="openBook(\'' + q[0] + "'," + q[1] + ')"><div class="kb' + (img ? "" : " leer") + '"' + (img ? ' style="background-image:url(' + img + ')"' : "") + '></div><div class="kt"><h3>' + esc(COS_BUECHER[q[0]].name) + '</h3><div class="ko"><span>' + esc(q[2]) + "</span>" + pgl(q[0], q[1]) + "</div></div></div>";
  }).join("") + "</div>";
  T.quellen.forEach(function(q){ h += bildStreifen(q[0], q[1], q[1] + 3, COS_BUECHER[q[0]].name); });
  return {html:h};
}

/* ---------- Render ---------- */
function render(){
  var h = (location.hash || "#start").slice(1).split("/").map(decodeURIComponent), v = h[0] || "start", r = null, cls = "";
  if(v === "sl" || v === "mb") COS_CUR = v;
  if(v === "start"){ cls = "cos start"; r = {html:viewCos()}; }
  else if(v === "cos"){ cls = "sl"; r = viewThema(h[1]); }
  else if((v === "sl" || v === "mb") && !h[1]){ cls = v + " start " + v + "start"; r = {html:v === "sl" ? viewSlStart() : viewMbStart()}; }
  else if(v === "sl" || v === "mb"){
    cls = v;
    if(h[1] === "a") r = viewAbenteuer(v, h[2], h[3], h[4]);
    else{ var B = finde(v, h[1]); if(B && !h[2]){ location.replace("#" + v + "/" + B.id + "/" + B.unter[0][0]); return; } r = viewBereich(v, h[1], h[2], h[3]); }
  }
  if(!r){ location.replace("#start"); return; }
  var same = window.__lh === location.hash, y = scrollY; window.__lh = location.hash;
  if(!r.atlas && document.fullscreenElement && document.body.classList.contains("atvoll")) document.exitFullscreen();
  document.body.className = cls + (r.atlas && document.body.classList.contains("atvoll") ? " atvoll" : "") + (r.atlas ? " atlasm" : "") + (r.unter ? " mitunter" : "") + (document.body.classList.contains("weg") ? " weg" : "");
  var start = / start/.test(" " + cls);
  APP.className = start ? "" : "inhalt";
  APP.innerHTML = r.html; scrollTo(0, same ? y : 0);
  kopf(v, r);
  window.onresize = null; if(r.atlas) atlasInit(r.atlas, h[3]);
  window.onscroll = null; if(r.kap){ kapSpy(); if(window.mradInit) mradInit(); if(window.metallThema) metallThema(); if(window.ordenThema) ordenThema(); if(window.wogenThema) wogenThema(); if(window.geboreneThema) geboreneThema(); if(window.heldenThema) heldenThema(); if(window.uebersichtThema) uebersichtThema(); if(window.shadesmarThema) shadesmarThema(); if(window.tiereThema) tiereThema(); if(window.rosharThema) rosharThema(); if(window.heroldeThema) heroldeThema(); if(window.geschichteThema) geschichteThema(); if(window.bestiariumThema) bestiariumThema(); if(window.buehneThema) buehneThema(); if(window.mkThema) mkThema(); if(window.bildFit) bildFit(); }
  if(r.kap && window.__kapEl){ var ke = window.__kapEl; window.__kapEl = null; setTimeout(function(){ kapEl(ke); }, 120); }
  if(v === "sl" && !h[1]) streifenInit();
  if(r.bogen && window.COS_BOGEN) COS_BOGEN[v].nach();
  document.title = v === "sl" ? "Stormlight" : v === "mb" ? "Mistborn" : "Cosmere";
  soloNach();
}
/* ---------- Einzelansicht teilen: große Übersichten als eigener, sauberer Link (?solo) ---------- */
/* ?solo = immer Einzelansicht (Knopf). ?teil = steht auf Übersichten automatisch in der Adresse: wer das Tool auf diesem Gerät
   schon normal benutzt hat, sieht die volle Seite, ein Empfänger des geteilten Links nur die Übersicht. */
var EIGEN = false; try{ EIGEN = localStorage.getItem("cos_eigen") === "1"; }catch(e){}
var SOLO = /(^|[?&])solo(=|&|$)/.test(location.search) || (/(^|[?&])teil(=|&|$)/.test(location.search) && !EIGEN);
if(!SOLO){ try{ localStorage.setItem("cos_eigen", "1"); }catch(e){} }
if(SOLO){ document.documentElement.classList.add("solo"); if(Math.min(screen.width || 9999, matchMedia("(max-width:760px)").matches ? 0 : 9999) <= 760) document.documentElement.classList.add("mob"); var vpm = document.querySelector("meta[name=viewport]"); if(vpm) vpm.setAttribute("content", "width=device-width, initial-scale=1, viewport-fit=cover"); }
function teilZiel(){ var L = ["#kmb", ".phk", ".spz", ".mkw", ".umk", ".axl", "section.kvoll"]; for(var i = 0; i < L.length; i++){ var z = APP.querySelector(L[i]); if(z) return z; } return null; }
function soloNach(){
  var alt = document.getElementById("teilKnopf"); if(alt) alt.remove();
  var z = teilZiel();
  if(!SOLO && history.replaceState){ var q = z ? "?teil" : "", u = location.pathname + q + location.hash; if(location.search !== q) history.replaceState(history.state, "", u); }
  if(!z) return;
  if(SOLO){
    for(var e = z; e && e !== APP && e.parentNode; e = e.parentNode) [].forEach.call(e.parentNode.children, function(x){ if(x !== e) x.classList.add("soloweg"); });
    [].forEach.call(document.querySelectorAll(".kap"), function(k){ k.classList.add("zu"); });
    if(z.id === "kmb" && window.mradVoll) z.classList.add("voll"), document.body.classList.add("mrvoll");
    return;
  }
  var b = document.createElement("button"); b.id = "teilKnopf"; b.className = "teilk"; b.setAttribute("aria-label", "Ansicht teilen");
  b.innerHTML = '<svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.3 10.7l7.4-4.3M8.3 13.3l7.4 4.3"/></svg><em>Ansicht teilen</em>';
  b.onclick = teilAnsicht; document.body.appendChild(b);
}
function teilAnsicht(){
  var url = location.href.split("#")[0].split("?")[0] + "?solo" + location.hash.replace(/\/s\/.*/, "");
  var t = function(x){ var d = document.createElement("div"); d.className = "teiltoast"; d.textContent = x; document.body.appendChild(d); setTimeout(function(){ d.remove(); }, 2400); };
  if(navigator.share && matchMedia("(pointer:coarse)").matches){ navigator.share({title:document.title, url:url}).catch(function(){}); return; }
  if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(function(){ t("Link kopiert"); }, function(){ prompt("Link zum Teilen:", url); });
  else prompt("Link zum Teilen:", url);
}
function cosHome(){ var v = (location.hash || "#start").slice(1).split("/")[0]; go(v === "sl" || v === "mb" ? v : "start"); }
function kopf(v, r){
  var set = v === "sl" || v === "mb" ? v : null;
  document.getElementById("brandImg").innerHTML = set
    ? '<img src="img/logo/' + (set === "sl" ? "stormlight" : "mistborn") + '-emblem.webp" alt=""><img class="wm" src="img/logo/' + (set === "sl" ? "stormlight" : "mistborn") + '-wort.webp" alt="' + COS_SET[set].name + '">'
    : '<img src="img/logo/cosmere.webp" alt="Cosmere" style="height:34px">';
  document.getElementById("ktabs").innerHTML = set ? COS_SET[set].bereiche.map(function(b){ return '<a class="' + (r.tab === b.id ? "on" : "") + '" onclick="go(\'' + set + "/" + b.id + '\')">' + esc(b.t) + "</a>"; }).join("") : "";
  document.getElementById("unter").classList.toggle("dicht", (r.unter || []).length > 12);
  document.getElementById("unter").innerHTML = (r.unter || []).map(function(x){ return '<a class="' + (x[2] ? "on" : "") + '" onclick="go(\'' + x[0] + '\')">' + esc(x[1]) + "</a>"; }).join("");
}

/* ---------- Burger-Menü ---------- */
function buildMenu(){
  var set = COS_CUR, S = COS_SET[set], h = "<h3>Cosmere</h3><button onclick=\"openMenu(false);go('start')\">Übersicht</button>" +
    "<button onclick=\"openMenu(false);go('sl')\">Stormlight</button><button onclick=\"openMenu(false);go('mb')\">Mistborn</button>";
  h += "<h3>Abenteuer</h3>" + S.abenteuer.map(function(a){ return '<button onclick="openMenu(false);go(\'' + set + "/a/" + a.id + '\')">' + esc(a.en) + "</button>"; }).join("");
  h += "<h3>Bücher</h3>" + buecherVon(set).map(function(k){ return '<button onclick="openMenu(false);openBook(\'' + k + '\',1)">' + esc(COS_BUECHER[k].name) + "<i>EN</i></button>"; }).join("");
  h += '<h3>PDF</h3><button onclick="openMenu(false);pdfDialog()">PDFs hochladen …</button>';
  document.getElementById("mmP").innerHTML = h;
}
function pdfDialog(){
  var m = document.createElement("div"); m.className = "zoom"; m.style.cursor = "default";
  m.innerHTML = '<div style="background:#fff;color:#16233f;max-width:640px;width:92vw;max-height:88vh;overflow:auto;padding:20px 24px;border-radius:10px">' + BV.settingsHTML() + "</div>";
  m.onclick = function(e){ if(e.target === m) m.remove(); }; document.body.appendChild(m);
}
function openMenu(on){ if(on) buildMenu(); document.getElementById("mmB").classList.toggle("on", on); document.getElementById("mmP").classList.toggle("on", on); }

/* ---------- Tasten: Esc zurück, h Kopfzeile ---------- */
document.addEventListener("keydown", function(e){
  if(/INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || "") || e.ctrlKey || e.metaKey || e.altKey) return;
  if(e.key === "Escape"){
    if(document.body.classList.contains("atvoll") && window.atVoll){ atVoll(false); return; }
    var z = document.querySelector(".zoom"), m = document.getElementById("mmP").classList.contains("on");
    if(z || m){ if(z) z.remove(); openMenu(false); return; }
    if(document.querySelector(".gal,#bvOverlay:not([hidden])")) return;
    var h = (location.hash || "#start").slice(1).split("/");
    if(h[0] === "start" || h[0] === "") return;
    if(h[0] === "cos" || h.length === 1) go("start");
    else if(h[1] === "a" && h[3] != null) go(h.slice(0, 3).join("/"));
    else go(h[0]);
  }
  if(e.key === "h" || e.key === "H") document.body.classList.toggle("weg");
  if((e.key === "m" || e.key === "M") && window.COS_ATLAS){ var s = COS_CUR || "sl"; if(COS_ATLAS[s]) go(s + "/welt/karte"); }
});
render();
