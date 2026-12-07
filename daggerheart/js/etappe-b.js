/* Daggerheart – Etappe B: gemeinsame Helfer für Domänen, Ausrüstung, Beute (Ansichten: js/b/*.js, Daten: js/data/b/*.js) */
"use strict";
(function(){
  var B = window.DHB = {};
  B.norm = function(s){ return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ß/g, "ss"); };
  B.slug = function(s){ return B.norm(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); };
  B.lvl = function(len){ return len > 700 ? " l3" : len > 520 ? " l2" : len > 380 ? " l1" : ""; };
  /* Absätze und Aufzählungen (Zeilen mit „• “) als HTML; Auszeichnung **fett** / *kursiv* über md() */
  B.paras = function(arr){
    var out = "", ul = "";
    (Array.isArray(arr) ? arr : [arr]).forEach(function(p){
      if(p.indexOf("• ") === 0){ ul += "<li>" + md(p.slice(2)) + "</li>"; return; }
      if(ul){ out += "<ul>" + ul + "</ul>"; ul = ""; }
      out += "<p>" + md(p) + "</p>";
    });
    if(ul) out += "<ul>" + ul + "</ul>";
    return out;
  };
  /* Seitenleiste (SYSTEM_EINBAU §3): items = [{id,t,sub:[[anker,titel]]}], base = "ch/ausruestung" */
  B.sidebar = function(base, items, on){
    var h = "";
    items.forEach(function(it, i){
      var a = it.id === on;
      h += (i === 0 ? '<div class="b-sh">' : "") + '<a class="' + (a ? "on" : "") + '" href="#' + base + "/" + it.id + '">' + esc(it.t) + "</a>" + (i === 0 ? '<button class="fold" aria-label="Seitenleiste einklappen" onclick="DHB.fold(true)">‹</button></div>' : "");
      if(a && it.sub) it.sub.forEach(function(s){ h += '<a class="sub" onclick="DHB.jump(\'' + s[0] + '\')">' + esc(s[1]) + "</a>"; });
    });
    return '<aside class="side b-side" id="bSide">' + h + '</aside><button class="b-open" aria-label="Seitenleiste ausklappen" onclick="DHB.fold(false)">›</button>';
  };
  B.fold = function(zu){
    var w = document.querySelector(".b-wrap"); if(!w) return;
    w.classList.toggle("zu", !!zu); try{ localStorage.setItem("dh_b_side", zu ? "1" : "0"); }catch(e){}
  };
  B.zu = function(){ try{ return localStorage.getItem("dh_b_side") === "1"; }catch(e){ return false; } };
  B.jump = function(id){ var e = document.getElementById(id); if(e) e.scrollIntoView({behavior:"smooth", block:"start"}); };
  B.treffer = function(id){
    setTimeout(function(){ var e = document.getElementById(id); if(!e) return; e.classList.add("treffer"); e.scrollIntoView({block:"center"}); }, 60);
  };
})();
