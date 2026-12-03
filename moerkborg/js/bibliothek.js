/* MÖRK BORG – Startseite „Bibliothek“: Kopf mit Kalender, Plakate, Abenteuer-Streifen, Zettel-Collage, Hack-Bänder. */
"use strict";
(function(){
 function aktion(b){ return b.status === "bereit" ? (/^\.\./.test(b.route) ? "location.href='" + b.route + "'" : "go('" + b.route + "')") : "openBook('" + b.buch + "',1)"; }
 function stempel(b){ return '<span class="bi-st ' + (b.status === "bereit" ? "ok" : "pdf") + '">' + (b.status === "bereit" ? "Spielbereit" : "Nur PDF") + '</span>'; }
 function kopf(n, t){ return '<div class="bi-kopf"><span class="bi-n">' + n + '</span><h2>' + t + '</h2></div>'; }
 function hero(){
  var kk = ST.kal || {}, ein = kk.ein || {}, sg = "";
  for(var p = 1; p <= 6; p++){ var hat = false; for(var q = 1; q <= 6; q++) if(ein[p + ":" + q]) hat = true; sg += '<span class="' + (hat ? "x" : "") + '">' + p + '</span>'; }
  sg += '<span class="e' + (ein["7:7"] ? " x" : "") + '">7:7</span>';
  return '<section class="bi-hero"><img src="' + IMG("start/cover-skelett") + '" alt=""><h1>Mörk<br>Borg</h1><div class="bi-uhr">' + sg + '</div>' +
   '<div class="bi-los" onclick="go(\'spiel\')">Zum Spieltisch →<small>Tag ' + (kk.n || 1) + '</small></div></section>';
 }
 function schriften(){
  function li(l){ return l.map(function(x){ return '<li onclick="event.stopPropagation();go(\'' + x[1] + '\')">' + x[0] + '</li>'; }).join(""); }
  return '<div class="bi-duo"><div class="bi-pl core" onclick="go(\'nach/welt\')"><h3>Das Grund-<br>regelwerk</h3><ul>' +
   li([["Die sterbende Welt","nach/welt"],["Die Regeln & Mächte","nach/regeln"],["Die Verdammten","nach/verdammte"],["Kreaturen","kreaturen"],["Rotblack Sludge","abenteuer"]]) +
   '</ul><span class="bi-st ok">Spielbereit</span></div>' +
   '<div class="bi-pl apo" onclick="go(\'nach/verdammte/sternzeichen\')"><h3>Apokryphen</h3><ul>' +
   li([["Sternzeichen & Krankheiten","nach/verdammte/sternzeichen"],["Monströse Völker","kreaturen"],["Verliese, Etablissements, Auftragstafeln","tabellen/verliese"],["d86 Beschwörungen","tabellen/besch"]]) +
   '</ul><span class="bi-st ok">Spielbereit</span></div></div>';
 }
 /* Abenteuer als Plakatwand: jedes Plakat im Stil seines Hefts, Originaltitel + deutscher Untertitel */
 function streifen(){
  var rot = [-1.2, 1.1, -.6, .7, -1.4, .9, -.8, 1.3, -1, .6];
  return '<div class="bi-pl">' + MB_BIB.abenteuer.map(function(b, i){
   var bereit = b.status === "bereit", g = b.g || [1, 3, 1];
   var klick = bereit ? (/^\.\./.test(b.route) ? "location.href='" + b.route + "'" : "go('" + b.route + "')") : "openBook('" + b.buch + "'," + (b.p || 1) + ")";
   return '<div class="p' + (bereit ? "" : " pdf") + '" style="grid-column:' + g[0] + '/span ' + g[1] + ';grid-row:' + g[2] + '/span 3;--r:' + rot[i % rot.length] + 'deg" onclick="' + klick + '">' +
    '<div class="im" style="background-image:url(' + IMG(b.bild) + ');background-position:' + (b.f || "50% 30%") + '"></div>' +
    '<div class="lab"><b class="s-' + (b.s || "frak") + '" style="color:' + (b.c || "#111") + '">' + esc(b.t) + '</b><i>' + esc(b.de) + '</i></div>' +
    (bereit ? "" : '<span class="bi-st pdf">Nur PDF</span>') + '</div>';
  }).join("") + '</div>';
 }
 function collage(){
  var rot = [-1.5, 1.2, -2, .8, -.6, 2, -1, 1.6, 1, -1.4, .5];
  return '<div class="bi-coll">' + MB_BIB.zusatz.map(function(b, i){
   return '<div class="bi-z ' + b.f + ' ' + (b.g || "") + '" style="transform:rotate(' + rot[i % rot.length] + 'deg)" onclick="' + aktion({status:"pdf", buch:b.buch}) + '"><h5>' + esc(b.t) + '</h5>' + (b.sub ? '<div class="art">' + esc(b.sub) + '</div>' : "") + '<span class="bi-st pdf">PDF</span></div>';
  }).join("") + '</div>';
 }
 function hacks(){
  return '<div class="bi-hacks">' + MB_BIB.hacks.map(function(b){ return '<div class="bi-hk ' + b.c + '" onclick="openBook(\'' + b.buch + '\',1)"><b>' + esc(b.t) + '</b><em>PDF</em></div>'; }).join("") + '</div>';
 }
 function fuss(){
  return '<section class="bi-fuss">' + MB_BIB.material.map(function(b){ return '<div class="bi-fz" onclick="' + (b.route ? "go('" + b.route + "')" : "openBook('" + b.buch + "',1)") + '"><h5>' + esc(b.t) + '</h5></div>'; }).join("") +
   '<div class="bi-reg"><h5>Nachschlagen</h5><a onclick="go(\'nach/welt\')"><i>I</i>Die sterbende Welt</a><a onclick="go(\'nach/regeln\')"><i>II</i>Die Regeln</a><a onclick="go(\'nach/verdammte\')"><i>III</i>Die Verdammten</a><a onclick="go(\'tabellen\')"><i>IV</i>Tabellen</a><a onclick="go(\'register\')"><i>V</i>Register</a></div></section>';
 }
 window.viewBib = function(){
  return '<div class="bi">' + hero() + '<section class="bi-band">' + kopf("I", "Die Schriften") + schriften() + '</section>' +
   '<section class="bi-band" id="bi-abenteuer">' + kopf("II", "Abenteuer") + streifen() + '</section>' +
   '<section class="bi-band" id="bi-zusatz">' + kopf("III", "Zusatz") + collage() + '</section>' +
   '<section class="bi-band bi-hb" id="bi-hacks">' + kopf("IV", "Hacks") + hacks() + '</section>' + fuss() + '</div>';
 };
})();
