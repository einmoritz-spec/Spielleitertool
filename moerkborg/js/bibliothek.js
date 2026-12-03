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
 function ziel(b){ return b.status === "bereit" ? (/^\.\./.test(b.route) ? "location.href='" + b.route + "'" : "go('" + b.route + "')") : "openBook('" + b.buch + "'," + (b.p || 1) + ")"; }
 function pdfk(b){ return b.buch ? '<button class="nb-pdf" title="Original-PDF öffnen" onclick="event.stopPropagation();openBook(\'' + b.buch + '\',' + (b.p || 1) + ')">PDF</button>' : ""; }
 function schriften(){
  function li(l){ return l.map(function(x){ return '<li onclick="event.stopPropagation();go(\'' + x[1] + '\')">' + x[0] + '</li>'; }).join(""); }
  return '<div class="nb-duo"><div class="nb-s core" onclick="go(\'nach/welt\')"><h3>Grundregelwerk</h3><ul>' +
   li([["Die sterbende Welt","nach/welt"],["Regeln & Mächte","nach/regeln"],["Die Verdammten","nach/verdammte"],["Kreaturen","kreaturen"],["Rotblack Sludge","abenteuer/rotblack"],["Tabellen","tabellen"]]) + '</ul></div>' +
   '<div class="nb-s apo" onclick="go(\'nach/verdammte/sternzeichen\')"><h3>Apokryphen</h3><ul>' +
   li([["Sternzeichen & Krankheiten","nach/verdammte/sternzeichen"],["Monströse Völker","kreaturen"],["Verliese & Auftragstafeln","tabellen/verliese"],["d86 Beschwörungen","tabellen/besch"]]) + '</ul></div></div>';
 }
 function streifen(){
  return '<div class="nb-ab">' + MB_BIB.abenteuer.map(function(b){
   return '<div class="nb-a' + (b.status === "bereit" ? "" : " pdf") + '" onclick="' + ziel(b) + '"><div class="im" style="background-image:url(' + IMG(b.bild) + ');background-position:' + (b.f || "50% 30%") + '"></div>' +
    '<div class="lab"><b class="s-' + (b.s || "frak") + '">' + esc(b.t) + '</b><i>' + esc(b.de) + '</i></div></div>';
  }).join("") + '</div>';
 }
 var HB = {"Cy_Borg":"../cyborg/img/titel.webp","Ronin":"../ronin/img/held.webp","Bork Borg":"../bork/img/titel.webp","Orc Borg":"../orc/img/orks.webp","Fisk Borg":"../fisk/img/hero.webp","Star Borg":"../star/img/titel.webp","Blood Borg":"../blood/img/held.webp","Dukk Borg":"../dukk/img/hero.webp","Vast Grimm":"../vast/img/held.webp","Porkin the Void":"../pork/img/held.webp","Sölitary Depths":"../depths/img/titel.webp"};
 function kachel(b, kl){
  var bild = HB[b.t], bereit = b.status === "bereit";
  return '<div class="nb-k ' + (kl || "") + (bereit ? "" : " pdf") + '" onclick="' + ziel(b) + '">' + (bild ? '<div class="im" style="background-image:url(' + bild + ')"></div>' : "") +
   '<div class="nm ' + (/^h\d$/.test(kl || "") ? kl : "") + '"><b>' + esc(b.t) + '</b>' + (b.sub ? '<i>' + esc(b.sub) + '</i>' : "") + (bereit ? "" : '<i>Nur PDF</i>') + '</div>' + (bereit ? pdfk(b) : "") + '</div>';
 }
 function hacks(){ return '<div class="nb-hk">' + MB_BIB.hacks.map(function(b){ return kachel(b, b.c); }).join("") + '</div>'; }
 function collage(){
  var L = MB_BIB.zusatz.slice().sort(function(x, y){ return (y.status === "bereit") - (x.status === "bereit"); });
  return '<div class="nb-zs">' + L.map(function(b){ return kachel(b, "z " + b.f); }).join("") + '</div>';
 }
 function fuss(){
  return '<section class="bi-fuss">' + MB_BIB.material.map(function(b){ return '<div class="bi-fz" onclick="' + (b.route ? "go('" + b.route + "')" : "openBook('" + b.buch + "',1)") + '"><h5>' + esc(b.t) + '</h5></div>'; }).join("") +
   '<div class="bi-reg"><h5>Nachschlagen</h5><a onclick="go(\'nach/welt\')"><i>I</i>Die sterbende Welt</a><a onclick="go(\'nach/regeln\')"><i>II</i>Die Regeln</a><a onclick="go(\'nach/verdammte\')"><i>III</i>Die Verdammten</a><a onclick="go(\'tabellen\')"><i>IV</i>Tabellen</a><a onclick="go(\'register\')"><i>V</i>Register</a></div></section>';
 }
 window.viewBib = function(){
  return '<div class="bi nb">' + hero() + '<section class="bi-band">' + kopf("I", "Die Schriften") + schriften() + '</section>' +
   '<section class="bi-band" id="bi-hacks">' + kopf("II", "Hacks") + hacks() + '</section>' +
   '<section class="bi-band" id="bi-zusatz">' + kopf("III", "Zusatz") + collage() + '</section>' +
   '<section class="bi-band" id="bi-abenteuer">' + kopf("IV", "Abenteuer") + streifen() + '</section>' + fuss() + '</div>';
 };
})();
