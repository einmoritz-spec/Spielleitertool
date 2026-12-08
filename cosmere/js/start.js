/* Cosmere – die drei Startseiten: Cosmere (zwei Tore), Stormlight, Mistborn */
"use strict";
function IM(p){ return "img/" + p + ".webp"; }

function viewCos(){
  var fuss = COS_THEMEN.map(function(t){ return '<a onclick="go(\'cos/' + t.id + '\')">' + esc(t.t) + "</a>"; }).join("");
  return '<div class="cos-buehne"><div class="himmel"></div><div class="nebel"></div>' +
    '<div class="cos-titel"><img src="img/logo/cosmere.webp" alt="Cosmere Roleplaying Game"></div>' +
    '<div class="tore">' +
      '<a class="tor sl" style="width:389px;height:522px" onclick="go(\'sl\')">' +
        '<div class="grund"></div>' +
        '<div class="bild" style="left:17.7%;top:13.2%;width:64.6%;height:48.2%;background-image:url(' + IM("start/sl-medaillon") + ')"></div>' +
        '<img class="rahmen" src="img/logo/stormlight-rahmen.webp" alt="">' +
        '<div class="name" style="top:71.5%">STORMLIGHT</div><div class="welt" style="top:84.5%">Roshar</div></a>' +
      '<a class="tor mb" style="width:454px;height:588px;margin-top:-30px" onclick="go(\'mb\')">' +
        '<div class="grund"></div>' +
        '<div class="bild" style="left:20.5%;top:16.2%;width:59%;height:45.6%;background-image:url(' + IM("start/mb-medaillon") + ')"></div>' +
        '<img class="rahmen" src="img/logo/mistborn-rahmen.webp" alt="">' +
        '<div class="bild oben" style="left:21.1%;top:16.75%;width:57.6%;height:44.5%;background-image:url(' + IM("start/mb-medaillon") + ')"></div>' +
        '<img src="img/logo/mistborn-emblem.webp" alt="" style="position:absolute;z-index:3;left:43.4%;top:55.6%;width:13.2%">' +
        '<div class="name" style="top:69.5%">MISTBORN</div><div class="welt" style="top:83%">Scadrial</div></a>' +
    '</div><div class="cos-fuss">' + fuss + '</div></div>';
}

/* Bereichs-Einstiege: Unterpunkte als ruhige Liste (zwei kurze Einträge teilen sich eine Zeile) */
function berListe(set, b){
  var u = b.unter, z = [], i = 0;
  while(i < u.length){
    var a = u[i], n = u[i + 1];
    if(n && a[1].length + n[1].length < 22 && u.length > 6){ z.push([a, n]); i += 2; } else { z.push([a]); i++; }
  }
  return "<ul>" + z.map(function(r){ return "<li>" + r.map(function(x){ return '<a onclick="event.stopPropagation();go(\'' + set + "/" + b.id + "/" + x[0] + '\')">' + esc(x[1]) + "</a>"; }).join(" · ") + "</li>"; }).join("") + "</ul>";
}

function viewSlStart(){
  var S = COS_SET.sl;
  var ber = S.bereiche.map(function(b){
    return '<div class="ber" onclick="go(\'sl/' + b.id + '\')"><div class="bogen" style="background-image:url(' + IM(b.bild) + ')"></div><h3>' + esc(b.t.toUpperCase()) + "</h3>" + berListe("sl", b) + "</div>";
  }).join("");
  var A = S.abenteuer, fs = A[0], sw = A[1], sc = A.slice(2);
  function st(a, cls, pos){
    return '<div class="st' + (cls ? " " + cls : "") + '" data-g="' + (a.teile && a.id !== "firststep" ? "k" : a.id === "firststep" ? "k" : "s") + '" style="background-image:url(' + IM(a.bild) + ");background-position:" + (pos || "50% 30%") + '" onclick="go(\'sl/a/' + a.id + '\')"><div class="art">' + esc(a.art) + '</div><div class="t">' + esc(a.en) + "<small>" + esc(a.de) + "</small></div></div>";
  }
  return '<div class="held sl"><div class="marke"><img class="em" src="img/logo/stormlight-emblem.webp" alt=""><div><img class="wm" src="img/logo/stormlight-wort.webp" alt="Stormlight"><div class="uz">Roschar</div></div></div></div>' +
    '<section class="ss"><div class="kz">Bereiche</div><div class="bereiche sl">' + ber + "</div>" +
    '<div class="kz" style="margin-top:58px">Abenteuer</div>' +
    '<div class="gruppen"><div style="width:44%">Kampagne</div><div style="width:2%;border:0"></div><div style="width:54%">Szenarien</div></div>' +
    '<div class="streifen" id="slStreifen">' + st(fs, "zweig") + st(sw, "offen") + '<div class="lk"></div>' +
      sc.map(function(a, i){ return st(a, "", i === 1 ? "50% 20%" : "50% 30%"); }).join("") + "</div></section>";
}

function viewMbStart(){
  var S = COS_SET.mb;
  var ber = S.bereiche.map(function(b){
    return '<div class="ber" onclick="go(\'mb/' + b.id + '\')"><div class="b" style="background-image:url(' + IM(b.bild) + ')"></div><h3>' + esc(b.t.toUpperCase()) + "</h3>" + berListe("mb", b) + "</div>";
  }).join("");
  var L = S.abenteuer[0], kap = L.teile.filter(function(t){ return /^Kapitel/.test(t[0]); });
  var kp = kap.map(function(t, i){
    var de = t[0].replace(/^Kapitel \d+ · /, ""), en = t[1].replace(/^Chapter \d+: /, "");
    return '<div class="kp" style="background-image:url(' + IM(t[3]) + ')" onclick="go(\'mb/a/legacy/' + (i + 2) + '\')"><div class="n">' + (i + 1) + '</div><div class="t">' + esc(en) + "<small>" + esc(de) + "</small></div></div>";
  }).join("");
  return '<div class="held mb"><div class="h h1" onclick="go(\'mb/welt/schauplaetze1\')"></div><div class="h h2" onclick="go(\'mb/welt/schauplaetze2\')"></div>' +
    '<div class="boden"></div><div class="naht"></div><div class="naht2"></div>' +
    '<div class="aera" style="left:84px"><b>Ära 1</b>Luthadel · Das Letzte Reich</div>' +
    '<div class="aera" style="right:84px;text-align:right"><b>Ära 2</b>Elendel · Das Becken</div>' +
    '<div class="marke"><img class="em" src="img/logo/mistborn-emblem.webp" alt=""><img class="wm" src="img/logo/mistborn-wort.webp" alt="Mistborn"></div></div>' +
    '<section class="ss"><div class="kz" style="margin-top:40px">Bereiche</div><div class="bereiche mb">' + ber + "</div>" +
    '<div class="kz" style="margin-top:56px">Abenteuer</div><div class="legacy">' +
      '<div class="lmed" onclick="go(\'mb/a/legacy\')"><div class="k"></div><div class="t">LEGACY</div><div class="d">Vermächtnis</div><div class="s">Kampagne · 9 Kapitel</div></div>' +
      '<div class="zeit"><div class="baender"><div style="flex:4;border-color:var(--mb-rot)">Ära 1</div><div style="flex:5;border-color:#7d8fa6">Ära 2</div></div><div class="kapitel">' + kp + "</div></div></div></section>";
}

/* Bildstreifen: Hover öffnet ein Abenteuer, Verlassen kehrt zu Stonewalkers zurück */
function streifenInit(){
  var s = document.getElementById("slStreifen"); if(!s) return;
  var all = [].slice.call(s.querySelectorAll(".st")), def = all[1];
  all.forEach(function(e){ e.addEventListener("mouseenter", function(){ all.forEach(function(x){ x.classList.toggle("offen", x === e); }); }); });
  s.addEventListener("mouseleave", function(){ all.forEach(function(x){ x.classList.toggle("offen", x === def); }); });
}
