/* Daggerheart – Etappe C: Lesekapitel (Regeln, Spielleitung). Datenformat siehe js/data/c/*.js
   DH_C[<unter>] = {titel, abschnitte:[{id, t, en, s, bl:[Block…]}]}
   Blöcke: "Text" · ["h",t] · ["h4",t] · ["ul",[…]] · ["ol",[…]] · ["kasten",titel,[Block…],{s:Seite}] · ["raster",spalten,[[titel,[Block…]|text],…]]
           ["tab",titel,[Kopf…],[[Zeile…],…]] · ["bild",datei,"r"|"rs"|"l"|"b"|"m"] · ["dlg",[[Sprecher,Text],…]] · ["zitat",Text] · ["fn",Text] */
"use strict";
(function(){
  var DHC = window.DH_C = window.DH_C || {};
  var BER = {re: "Regeln", sl: "Spielleitung"};
  var SERIE = /^(Phase|Teil|Schritt|Stufe|Runde|Tag)\s*\d/i;

  function strip(s){ return String(s).replace(/\*/g, ""); }
  function tlen(x){
    if(x == null) return 0;
    if(typeof x === "string") return x.length;
    if(Array.isArray(x)){ var n = 0; x.forEach(function(y){ n += tlen(y); }); return n; }
    return 0;
  }
  /* Kurze Abschnitte zu Gruppen zusammenfassen (Seitenleisten-Eintrag + flach untereinander) */
  function gruppen(list){
    var out = [], g = null, tot = 0;
    list.forEach(function(a){
      var n = tlen(a.bl), reihe = SERIE.test(a.t) || (g && SERIE.test(g.items[0].t));
      if(g && !reihe && tot < 4000 && tot + n <= 8500){ g.items.push(a); tot += n; return; }
      g = {items: [a]}; tot = n; out.push(g);
    });
    return out;
  }

  function inl(s){ return md(s); }
  function bild(b){
    var k = b[2] || "r", f = b[1];
    return '<figure class="cb cb-' + k + '"><img src="img/buch/full/' + esc(f) + '.webp" alt="" loading="lazy" onclick="DHC.zoom(this)"></figure>';
  }
  function blk(b){
    if(typeof b === "string") return inh(b);
    switch(b[0]){
      case "p": return b[1] ? inh(b[1]) : "";
      case "h": return "<h3>" + inl(b[1]) + "</h3>";
      case "h4": return "<h4>" + inl(b[1]) + "</h4>";
      case "ul": return "<ul>" + b[1].map(function(x){ return "<li>" + inl(x) + "</li>"; }).join("") + "</ul>";
      case "ol": return "<ol>" + b[1].map(function(x){ return "<li>" + inl(x) + "</li>"; }).join("") + "</ol>";
      case "zitat": return '<blockquote class="cz">' + inl(b[1]) + "</blockquote>";
      case "fn": return '<p class="cfn">' + inl(b[1]) + "</p>";
      case "bild": return bild(b);
      case "kasten": return '<div class="kk"><h4>' + inl(b[1]) + "</h4>" + (b[3] && b[3].s ? '<span class="kks">' + pgl(b[3].s) + "</span>" : "") + inh(b[2]) + "</div>";
      case "raster": return '<div class="cr c' + b[1] + '">' + b[2].map(function(k){ return '<div class="kk"><h4>' + inl(k[0]) + "</h4>" + inh(k[1]) + "</div>"; }).join("") + "</div>";
      case "tab": return '<div class="ct">' + (b[1] ? "<h4>" + inl(b[1]) + "</h4>" : "") + '<table><thead><tr>' + b[2].map(function(h){ return "<th>" + inl(h) + "</th>"; }).join("") + "</tr></thead><tbody>" +
        b[3].map(function(r){ return "<tr>" + r.map(function(c, i){ return (i === 0 ? "<th>" : "<td>") + inl(c) + (i === 0 ? "</th>" : "</td>"); }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
      case "dlg": return '<div class="cd">' + b[1].map(function(z){ return '<div class="dz' + (z[0] ? "" : " reg") + '">' + (z[0] ? '<b class="dw">' + esc(z[0]) + "</b>" : "") + "<span>" + inl(z[1]) + "</span></div>"; }).join("") + "</div>";
    }
    return "";
  }
  function inh(x){ return typeof x === "string" ? x.split("\n\n").map(function(t){ return "<p>" + inl(t) + "</p>"; }).join("") : (x || []).map(blk).join(""); }

  function flatten(x, out){
    if(typeof x === "string"){ if(!/^(h|h4|ul|ol|kasten|raster|tab|bild|dlg|zitat|fn|r|rs|l|b|m)$/.test(x) && !/^[0-9]$/.test(x)) out.push(x); }
    else if(Array.isArray(x)){ if(x[0] === "bild") return out; x.forEach(function(y){ flatten(y, out); }); }
    return out;
  }

  /* Seitenansicht eines Unterpunkts */
  function view(bereich, unter){
    return function(args){
      var D = DHC[unter];
      if(!D) return '<div class="platz"><h1>' + esc(unter) + "</h1></div>";
      var G = gruppen(D.abschnitte), want = args[0], gi = 0, jump = null;
      G.forEach(function(g, i){ g.items.forEach(function(a){ if(a.id === want){ gi = i; if(a !== g.items[0]) jump = a.id; } }); });
      var g = G[gi], base = "#" + bereich + "/" + unter + "/";
      var mehr = G.length > 1;
      var side = "";
      if(mehr){
        side = '<aside class="nside side" id="cside">' + G.map(function(x, i){
          var f = x.items[0], on = i === gi;
          var l = '<a class="ni' + (on ? " on" : "") + '" href="' + base + f.id + '" title="' + esc(f.t) + '">' + esc(f.t.split(":")[0]) + "</a>";
          if(i === 0) l = '<div class="ni1">' + l + '<button class="fold" type="button" title="Seitenleiste einklappen" onclick="DHC.fold(true)">‹</button></div>';
          if(on && x.items.length > 1) l += '<div class="njs">' + x.items.slice(1).map(function(y){ return '<a class="nj" href="' + base + y.id + '" data-j="' + y.id + '">' + esc(y.t.split(":")[0]) + "</a>"; }).join("") + "</div>";
          return l;
        }).join("") + "</aside>";
      }
      var f0 = g.items[0];
      var main = '<div class="cmain"><div class="cpg">' + (f0.s ? pgl(f0.s) : "") + "</div>" + g.items.map(function(a, i){
        return '<section class="ci" id="ci-' + a.id + '"><h2>' + inl(a.t) + "</h2>" + a.bl.map(blk).join("") + '<div class="cclr"></div></section>';
      }).join("") + "</div>";
      var zu = false; try{ zu = mehr && localStorage.getItem("dh_c_side") === "1"; }catch(e){}
      setTimeout(function(){ DHC_API.nach(jump); }, 0);
      return '<div class="clay' + (mehr ? "" : " ohne") + (zu ? " zu" : "") + '" id="clay">' + side +
        (mehr ? '<button class="fold fx" type="button" title="Seitenleiste ausklappen" onclick="DHC.fold(false)">›</button>' : "") + main + "</div>";
    };
  }
  var DHC_API = window.DHC = {
    fold: function(zu){ var l = document.getElementById("clay"); if(!l) return; l.classList.toggle("zu", zu); try{ localStorage.setItem("dh_c_side", zu ? "1" : "0"); }catch(e){} },
    nach: function(jump){
      if(!jump) return;
      var e = document.getElementById("ci-" + jump); if(!e) return;
      var off = (parseInt(getComputedStyle(document.body).getPropertyValue("--TOP")) || 62) + 60;
      var top = e.getBoundingClientRect().top + scrollY - (document.querySelector(".unter") && document.body.classList.contains("mitunter") ? 44 : 0) - off;
      scrollTo(0, Math.max(0, top));
    },
    zoom: function(img){
      var m = document.createElement("div"); m.className = "gzoom czoom"; m.innerHTML = '<img src="' + img.src.replace("/thumb/", "/full/") + '" alt="">';
      m.onclick = function(){ m.remove(); }; document.body.appendChild(m);
    }
  };
  /* Zusammenhängende Seitenleiste: Scroll-Spy – der Abschnitt im Bild wird in der Unterliste hervorgehoben */
  window.addEventListener("scroll", function(){
    var js = document.querySelectorAll("#cside .nj"); if(!js.length) return;
    var secs = document.querySelectorAll(".cmain .ci"), cur = null, lim = (parseInt(getComputedStyle(document.body).getPropertyValue("--TOP")) || 62) + 120;
    [].forEach.call(secs, function(s){ if(s.getBoundingClientRect().top <= lim) cur = s.id.slice(3); });
    [].forEach.call(js, function(j){ j.classList.toggle("cur", j.getAttribute("data-j") === cur); });
  }, {passive: true});

  /* Registrierung: Ansichten + Suche */
  DHC_API.reg = function(bereich, unter, daten){
    DHC[unter] = daten;
    DH.view(bereich + "/" + unter, view(bereich, unter));
    GSuche.add(function(add){
      daten.abschnitte.forEach(function(a){
        add(BER[bereich] + " › " + a.t, BER[bereich], "#" + bereich + "/" + unter + "/" + a.id, [a.t, a.en || "", flatten(a.bl, []).join(" ")]);
      });
    });
  };
})();
