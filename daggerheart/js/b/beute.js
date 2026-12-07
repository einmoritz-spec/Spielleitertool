/* Daggerheart – #ch/beute[/gegenstaende|verbrauch[/<Wurf>]]: Beute S. 129–133 – Würfelleitfaden und Karten */
"use strict";
(function(){
  var BASE = "ch/beute", Q = "";
  var NAV = [{id: "gegenstaende", t: "Gegenstände", sub: [["bt-leitfaden", "Würfelleitfaden"]]}, {id: "verbrauch", t: "Verbrauchsgüter", sub: [["bt-leitfaden", "Würfelleitfaden"], ["bt-benutzen", "Verbrauchsgüter benutzen"]]}];
  function nn(w){ return (w < 10 ? "0" : "") + w; }
  function karte(k, kind){
    return '<div class="b-ct" id="bt-' + kind + "-" + k.w + '" data-t="' + esc(DHB.norm(k.n + " " + k.en + " " + k.x)) + '"><div class="kp"><span class="no">' + nn(k.w) + "</span><h3>" + esc(k.n) + "<small style=\"display:block;font-weight:400;font-size:11.5px;color:#a0968a;margin-top:1px\">" + esc(k.en) + "</small></h3>" + pgl(k.p) + "</div><p>" + md(k.x) + "</p></div>";
  }
  function leitfaden(L){
    return '<div class="b-lf">' + L.map(function(r){ return "<div><b>" + esc(r.s) + "</b><i>" + esc(r.w) + "</i><p>" + esc(r.x) + "</p></div>"; }).join("") + "</div>";
  }
  function seite(kind){
    var R = DH_BEUTE_REGELN, g = kind === "gegenstaende", data = g ? DH_BEUTE_G : DH_BEUTE_V, r = g ? R.gegenstaende : R.verbrauch;
    var h = "<h1>" + (g ? "Gegenstände" : "Verbrauchsgüter") + pgl(r.p) + '</h1><div class="strich"></div><p class="b-hinw">' + esc(R.einleitung.x) + "</p>";
    h += '<section class="b-sek" id="bt-leitfaden">' + r.x.map(function(x){ return '<p class="b-hinw" style="margin-bottom:8px">' + esc(x) + "</p>"; }).join("") + leitfaden(r.leitfaden) + "</section>";
    h += '<section class="b-sek" id="bt-karten"><div class="b-tf" style="position:static;border:0;padding:0 0 4px"><div class="b-fg"><input class="b-suche" type="search" placeholder="Suche" oninput="DHB.bq(this.value)"></div><span class="b-zahl" id="bZ2"></span></div><div class="b-cg" id="bCG">' + data.map(function(k){ return karte(k, kind); }).join("") + "</div></section>";
    if(!g) h += '<section class="b-sek" id="bt-benutzen"><div class="b-benutzen"><h3>Verbrauchsgüter benutzen' + pgl(R.benutzen.p) + "</h3>" + esc(R.benutzen.x) + "</div></section>";
    return h;
  }
  DHB.bq = function(v){
    var q = DHB.norm(v).split(/\s+/).filter(Boolean), n = 0;
    [].forEach.call(document.querySelectorAll("#bCG .b-ct"), function(e){ var ok = q.every(function(t){ return e.dataset.t.indexOf(t) >= 0; }); e.style.display = ok ? "" : "none"; if(ok) n++; });
    document.getElementById("bZ2").textContent = q.length ? n + " Treffer" : "";
  };
  DH.view("ch/beute", function(a){
    var id = a[0] === "verbrauch" ? "verbrauch" : "gegenstaende";
    if(a[1]) DHB.treffer("bt-" + id + "-" + parseInt(a[1], 10));
    return '<div class="b-seite lese"><div class="b-wrap' + (DHB.zu() ? " zu" : "") + '">' + DHB.sidebar(BASE, NAV, id) + '<div class="b-main">' + seite(id) + "</div></div></div>";
  });
  GSuche.add(function(add){
    DH_BEUTE_G.forEach(function(k){ add(k.n, "Beute", "#" + BASE + "/gegenstaende/" + k.w, [k.n, k.en, "Gegenstand", k.x]); });
    DH_BEUTE_V.forEach(function(k){ add(k.n, "Beute", "#" + BASE + "/verbrauch/" + k.w, [k.n, k.en, "Verbrauchsgut", k.x]); });
  });
})();
