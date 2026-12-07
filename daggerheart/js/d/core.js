/* Daggerheart – Etappe D: gemeinsame Bausteine (Speicher, Werteblöcke, Baum) */
"use strict";
(function(){
var DD = window.DD = {};
DD.RANG = {1:"Stufe 1", 2:"Stufen 2–4", 3:"Stufen 5–7", 4:"Stufen 8–10"};
DD.TYPEN = ["Schläger","Horde","Anführer","Scherge","Fernkampf","Schleicher","Sozial","Solo","Standard","Unterstützung"];
DD.UTYPEN = ["Erkundung","Sozial","Durchquerung","Ereignis"];
DD.ART = {P:"Passiv", A:"Aktion", R:"Reaktion"};
DD.slug = function(s){ return String(s).toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""); };
DD.load = function(k, d){ try{ var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; }catch(e){ return d; } };
DD.save = function(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} };
DD.byId = function(i){ if(!DD._m){ DD._m = {}; (window.DH_GEGNER || []).forEach(function(g){ DD._m[g.i] = g; }); var tb = window.DH_TYPBL || {}; Object.keys(tb).forEach(function(k){ if(!DD._m[tb[k].i]) DD._m[tb[k].i] = tb[k]; }); } return DD._m[i]; };
DD.umgById = function(i){ return (window.DH_UMG || []).filter(function(u){ return u.i === i; })[0]; };
DD.marks = DD.load("dh_d_marks_v1", {});
DD.setMark = function(key, k, n){ var m = DD.marks[key] || (DD.marks[key] = {tp:0, st:0}); m[k] = n; DD.save("dh_d_marks_v1", DD.marks); };
DD.getMark = function(key, k){ return (DD.marks[key] || {})[k] || 0; };
/* Zahl so aufschlagen: Klick auf Feld i (0-basiert) setzt Markierung auf i+1, außer es ist schon die letzte markierte */
DD.klick = function(cur, i){ return cur === i + 1 ? i : i + 1; };

DD.boxes = function(n, mark, k, attrs){
  var h = '<span class="dbx' + (k === "st" ? " s" : "") + '" ' + attrs + ">";
  for(var i = 0; i < n; i++) h += '<i data-k="' + k + '" data-i="' + i + '"' + (i < mark ? ' class="x"' : "") + "></i>";
  return h + "</span>";
};
DD.typLabel = function(g){ return g.t + (g.h ? " (" + g.h + "/TP)" : ""); };
DD.schw = function(g){ return g.s ? (g.s.length > 1 ? g.s[0] + " / " + g.s[1] : String(g.s[0])) : "–"; };
DD.schwLang = function(g){ return g.s ? (g.s.length > 1 ? "Schwer " + g.s[0] + " / Kritisch " + g.s[1] : "Schwer " + g.s[0]) : "Keine"; };
DD.thumb = function(n){ return "img/buch/thumb/" + n + ".webp"; };
DD.full = function(n){ return "img/buch/full/" + n + ".webp"; };
DD.textP = function(t){ return md(t); };

DD.featHTML = function(f, umg){
  var art = DD.ART[f[1]] || f[1];
  var h = '<p class="fl"><b class="fn">' + esc(f[0]) + " – " + art + ":</b> " + md(f[2]) + "</p>";
  if(umg && f[3]) h += '<p class="fq">' + esc(f[3]) + "</p>";
  return h;
};

/* Werteblock eines Gegners wie im Buch. opts: key (Markierungs-Schlüssel), frei (eigenständig), plus (Button) */
DD.blockHTML = function(g, opts){
  opts = opts || {};
  var key = "g:" + g.i, tp = DD.getMark(key, "tp"), st = DD.getMark(key, "st");
  var h = '<div class="dbl' + (opts.frei ? " frei" : "") + '" data-gid="' + esc(g.i) + '"><div class="li">';
  h += "<h3>" + esc(g.n) + '<span class="sa">' + (g.p ? pgl(g.p) : "") + "</span></h3>";
  h += '<div class="tp">' + (g.r ? "Rang " + g.r + " " : "") + esc(DD.typLabel(g)) + "</div>";
  h += '<div class="bes">' + esc(g.b) + "</div>";
  h += '<div class="mot"><b>Motive & Taktik:</b> ' + esc(g.m) + "</div>";
  h += '<div class="dw"><div class="r1"><span><b>Schwierigkeit:</b> ' + g.sw + '</span><span class="tr">|</span><span><b>Schwellen:</b> ' + esc(DD.schwLang(g)) + '</span><span class="tr">|</span><span><b>TP:</b>' + DD.boxes(g.tp, tp, "tp", 'data-m="' + esc(key) + '"') + '</span><span class="tr">|</span><span><b>Stress:</b>' + DD.boxes(g.st, st, "st", 'data-m="' + esc(key) + '"') + "</span></div>";
  if(g.an) h += '<div class="r2"><b>ANG:</b> ' + esc(g.an[0]) + ' <span class="tr">|</span> ' + esc(g.an[1]) + ": " + esc(g.an[2]) + ' <span class="tr">|</span> ' + esc(g.an[3]) + "</div>";
  if(g.e) h += '<div class="r2"><b>Erfahrung:</b> ' + esc(g.e) + "</div>";
  h += "</div>";
  h += '<div class="dmk"><h4>Merkmale</h4>' + g.f.map(function(f){ return DD.featHTML(f); }).join("") + "</div>";
  if(opts.plus !== false && !opts.nurblock) h += '<div class="acts"><button class="btn" data-plus="' + esc(g.i) + '" data-tip="Zur Begegnung hinzufügen">Zur Begegnung</button></div>';
  h += "</div>";
  if(g.img && g.img.length) h += '<div class="re" data-zoom="' + esc(g.img[0]) + '" style="background-image:url(' + DD.full(g.img[0]) + ')"></div>';
  return h + "</div>";
};
DD.umgBlockHTML = function(u){
  var h = '<div class="dbl" data-uid="' + esc(u.i) + '"><div class="li">';
  h += "<h3>" + esc(u.n) + '<span class="sa">' + (u.p ? pgl(u.p) : "") + "</span></h3>";
  h += '<div class="tp">Rang ' + u.r + " " + esc(u.t) + "</div>";
  h += '<div class="bes">' + esc(u.b) + "</div>";
  h += '<div class="mot"><b>Impulse:</b> ' + esc(u.m) + "</div>";
  h += '<div class="dw"><div class="r1"><span><b>Schwierigkeit:</b> ' + esc(u.sw) + "</span></div>";
  if(u.adv) h += '<div class="r2"><b>Mögliche Gegner:</b> ' + esc(u.adv) + "</div>";
  h += "</div>";
  h += '<div class="dmk"><h4>Merkmale</h4>' + u.f.map(function(f){ return DD.featHTML(f, true); }).join("") + "</div></div>";
  if(u.img && u.img.length) h += '<div class="re" data-zoom="' + esc(u.img[0]) + '" style="background-image:url(' + DD.full(u.img[0]) + ')"></div>';
  return h + "</div>";
};

DD.zeileHTML = function(g){
  var th = g.img && g.img.length ? ' style="background-image:url(' + DD.thumb(g.img[0]) + ')"' : "";
  var an = g.an ? esc(g.an[0]) + " · " + esc(g.an[1]) + "<small>" + esc(g.an[2]) + " · " + esc(g.an[3]) + "</small>" : "–";
  return '<div class="dzeile" data-tog="1"><span class="mini"' + th + '></span><span class="nm' + (g.n.length > 16 ? " lg" : "") + '">' + esc(g.n) + '</span><span class="w">' + esc(DD.typLabel(g)) + '<small>Rang ' + g.r + '</small></span><span class="w"><b>' + g.sw + '</b><small>Schw.</small></span><span class="w"><b>' + esc(DD.schw(g)) + '</b><small>Schwellen</small></span><span class="w hm"><b>' + g.tp + '</b><small>TP</small></span><span class="w hm"><b>' + g.st + '</b><small>Stress</small></span><span class="w hm at">' + an + '</span><button class="dp" data-plus="' + esc(g.i) + '" data-tip="Zur Begegnung hinzufügen" aria-label="Zur Begegnung hinzufügen">+</button></div>';
};
DD.umgZeileHTML = function(u){
  var th = u.img && u.img.length ? ' style="background-image:url(' + DD.thumb(u.img[0]) + ')"' : "";
  var sw = typeof u.sw === "number" ? u.sw : "Besonders";
  return '<div class="dzeile" data-tog="1"><span class="mini"' + th + '></span><span class="nm">' + esc(u.n) + '</span><span class="w">' + esc(u.t) + '</span><span class="w"><b' + (typeof u.sw === "number" ? "" : ' class="kl"') + '>' + esc(sw) + '</b><small>Schw.</small></span><span class="w"><b>Rang ' + u.r + '</b><small>' + DD.RANG[u.r] + '</small></span><span class="w hm">' + esc(u.m) + "</span></div>";
};

/* Linker Baum (einklappbar, ‹ am ersten Eintrag). gruppen: [{rk, sub, id, items:[{h, t, s}]}] */
DD.baumHTML = function(gruppen, cur){
  var h = '<aside class="dside">';
  gruppen.forEach(function(g, i){
    var offen = g.open || (cur && g.items && g.items.some(function(it){ return it.h === cur; }));
    h += '<div class="dg' + (offen ? " open" : "") + '"><div class="d1"><a class="rk" data-scroll="' + esc(g.id) + '" data-tree="1">' + esc(g.rk) + (g.sub ? "<small>" + esc(g.sub) + "</small>" : "") + "</a>" + (i === 0 ? '<button class="dfold" data-fold="1" data-tip="Seitenleiste einklappen" aria-label="Einklappen">‹</button>' : "") + "</div>";
    if(g.items) h += '<div class="nl">' + g.items.map(function(it){ return '<a href="#' + it.h + '" data-nl="' + esc(it.h) + '" class="' + (cur === it.h ? "on" : "") + '">' + esc(it.t) + (it.s ? "<em>" + esc(it.s) + "</em>" : "") + "</a>"; }).join("") + "</div>";
    h += "</div>";
  });
  return h + "</aside>";
};
DD.foldBtn = '<button class="dfold fx" data-fold="1" data-tip="Seitenleiste ausklappen" aria-label="Ausklappen">›</button>';
DD.istZu = function(){ return DD.load("dh_d_baum", false); };

/* Delegierte Klicks: Foldern, Markierungen, Plus, Zoom, Zeilen auf/zu */
document.addEventListener("click", function(e){
  var t = e.target, el;
  if((el = t.closest && t.closest("[data-fold]"))){
    var l = document.querySelector(".dly"); if(!l) return;
    var zu = !l.classList.contains("zu"); l.classList.toggle("zu", zu); DD.save("dh_d_baum", zu); return;
  }
  if((el = t.closest && t.closest(".dbx i"))){
    e.stopPropagation();
    var box = el.parentNode, k = el.getAttribute("data-k"), i = +el.getAttribute("data-i"), n = box.children.length, cur = 0;
    for(var j = 0; j < n; j++) if(box.children[j].classList.contains("x")) cur++;
    var neu = DD.klick(cur, i);
    for(j = 0; j < n; j++) box.children[j].classList.toggle("x", j < neu);
    if(box.hasAttribute("data-m")) DD.setMark(box.getAttribute("data-m"), k, neu);
    else if(box.hasAttribute("data-u") && DD.Beg) DD.Beg.setze(box.getAttribute("data-u"), k, neu);
    if(DD.syncMarks) DD.syncMarks(box.getAttribute("data-m"), k, neu, box);
    return;
  }
  if((el = t.closest && t.closest("[data-plus]"))){ e.stopPropagation(); if(DD.Beg) DD.Beg.add(el.getAttribute("data-plus")); return; }
  if((el = t.closest && t.closest("[data-zoom]"))){ var f = el.getAttribute("data-zoom"); modal('<img src="' + DD.full(f) + '" alt="" style="max-width:100%;display:block;margin:0 auto">'); return; }
  if((el = t.closest && t.closest(".dzeile[data-tog]"))){ if(t.closest(".pg")) return; var gr = el.parentNode; if(gr.classList.contains("dgr")) gr.classList.toggle("off"); return; }
  if((el = t.closest && t.closest("[data-scroll]"))){ if(el.hasAttribute("data-tree")) el.closest(".dg").classList.toggle("open"); var s = document.getElementById(el.getAttribute("data-scroll")); if(s) s.scrollIntoView({behavior:"smooth", block:"start"}); }
});
/* Markierungen im Werteblock und in anderen Kopien (Zeile/Block) gleich halten */
DD.syncMarks = function(key, k, n, except){
  if(!key) return;
  document.querySelectorAll('.dbx[data-m="' + key + '"]').forEach(function(b){
    if(b === except || b.firstChild && b.firstChild.getAttribute("data-k") !== k) return;
    for(var j = 0; j < b.children.length; j++) b.children[j].classList.toggle("x", j < n);
  });
};
})();
