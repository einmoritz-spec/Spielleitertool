/* Cult-Ansichten (Mörk Borg Cult: Heretic / Feretory): Klassen und Unheroische Taten im Look der Bücher. */
var CULT = {};
CULT.QN = {h:"Heretic", f:"Feretory"};
CULT.qz = function(q){ return q ? '<span class="qz ' + q + '">' + CULT.QN[q] + '</span>' : ""; };
CULT.tab = function(t){
 var mehr = t.sp && t.sp.length > 1;
 var kopf = t.sp && t.sp.some(function(s){ return s; }) ? '<li class="kp"><span></span>' + t.sp.map(function(s){ return '<b>' + esc(s) + '</b>'; }).join("") + '</li>' : "";
 return '<div class="cu-tab' + (mehr ? " m" + t.sp.length : "") + '"><h3 class="cu-fr">' + esc(t.h) + ' <small>(' + esc(t.w) + ')</small></h3><ol>' + kopf +
  t.r.map(function(r, i){ return '<li><span class="n">' + (i + 1) + '</span>' + (Array.isArray(r) ? r.map(function(c){ return '<span>' + md(c) + '</span>'; }).join("") : '<span>' + md(r) + '</span>') + '</li>'; }).join("") + '</ol></div>';
};
CULT.karten = function(k, cls){
 return '<div class="cu-k ' + (cls || "") + '">' + k.map(function(c, i){ return '<div class="ck"><h4><span>' + (i + 1) + '.</span> ' + esc(c.h) + '</h4><p>' + md(c.x) + '</p></div>'; }).join("") + '</div>';
};
CULT.klasse = function(e){
 var lang = e.tab.length > 1 && e.tab[1].r.length < 12 && !e.tab[1].sp, tabs = (lang ? e.tab.slice(0, 1) : e.tab).map(CULT.tab).join(""), rechts = lang ? e.tab.slice(1).map(CULT.tab).join("") : "";
 var kopf = '<div class="cu-kopf"><div class="cu-bild"><img src="' + IMG(e.bild) + '" alt="" onclick="zoom(this.src)"></div><div class="cu-txt">' +
  '<img class="cu-siegel" src="' + IMG("cult/siegel") + '" alt="">' +
  '<h1 class="cu-tit t-' + e.tf + '">' + esc(e.tt || e.t) + '</h1>' +
  '<div class="cu-unter">' + (e.art ? '<span>' + esc(e.art) + '</span>' : "") + (e.von ? 'von ' + esc(e.von) : "") + pgl(e.p, 0, e.b) + '</div>' +
  '<p class="cu-intro">' + md(e.intro) + '</p>' +
  '<p class="cu-mark"><mark>' + md(e.start) + '</mark><br><mark>' + md(e.tp) + '</mark></p>' +
  '<div class="cu-2sp"><div>' + tabs + '</div><div><h3 class="cu-fr">Fähigkeiten</h3><p class="cu-m">' + md(e.faeh) + '</p>' + (rechts ? '<div class="cu-re">' + rechts + '</div>' : "") + '</div></div>' +
  '</div></div>';
 var kh = e.kh ? (/\(W\d\)$/.test(e.kh) ? '<h3 class="cu-fr cu-kh">' + esc(e.kh.replace(/ \((W\d)\)$/, "")) + ' <small>(' + e.kh.match(/\((W\d)\)$/)[1] + ')</small></h3>' : '<p class="cu-m cu-sch">' + md(e.kh) + '</p>') : "";
 var zus = "";
 if(e.zus){ var z = e.zus; zus = '<section class="cu-zus"><h2>' + esc(z.h) + pgl(z.p, 0, e.b) + '</h2><p>' + md(z.x) + '</p><h3 class="cu-fr">' + esc(z.w) + '</h3>' + CULT.karten(z.k, "c5") + '</section>'; }
 return '<div class="cu nomas">' + kopf + kh + CULT.karten(e.k, e.k.length === 8 ? "c4" : "") + zus + '</div>';
};
CULT.taten = function(e){
 var T = MB_TATEN, grp = {};
 T.t.forEach(function(t){ var g = String(t[0])[0]; (grp[g] = grp[g] || []).push(t); });
 var sprung = Object.keys(grp).map(function(g){ return '<b onclick="document.getElementById(\'tg' + g + '\').scrollIntoView({behavior:\'smooth\',block:\'start\'})">' + g + '1–' + g + '6</b>'; }).join("");
 var karten = Object.keys(grp).map(function(g){
  return grp[g].map(function(t, i){ return '<div class="ct"' + (i ? "" : ' id="tg' + g + '"') + '><h4><span>' + t[0] + '.</span> ' + esc(t[1]) + '</h4>' + (t[2] ? '<p class="fl">' + md(t[2]) + '</p>' : "") + t[3].map(function(r){ return '<p class="rg"><i>⟶</i>' + md(r) + '</p>'; }).join("") + '</div>'; }).join("");
 }).join("");
 return '<div class="cu cu-taten nomas"><div class="ct-kopf"><img src="' + IMG(e.bild) + '" alt="" onclick="zoom(this.src)"><div><h1>Unheroische<br>Taten</h1><div class="cu-unter"><span>Optionale Aufstiegsregeln</span>von Johnny Carhat' + pgl(T.p, 0, e.b) + '</div>' +
  '<p class="ct-w">' + esc(T.einl[0]) + '</p>' + T.einl.slice(1).map(function(x){ return '<p class="cu-m">' + md(x) + '</p>'; }).join("") + '<div class="ct-sp">' + sprung + '</div></div></div>' +
  '<div class="ct-g">' + karten + '</div></div>';
};
