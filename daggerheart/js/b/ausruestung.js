/* Daggerheart – #ch/ausruestung[/regeln|primaer|sekundaer|ruestungen|rollstuhl[/<eintrag>]]: Regeln S. 112–114, Waffen- und Rüstungstabellen S. 115–128 */
"use strict";
(function(){
  var BASE = "ch/ausruestung", T = {}, RW = ["Nahkampf", "sehr nah", "nah", "weit", "sehr weit"];
  var RANG = [[1, "Rang 1", "Stufe 1"], [2, "Rang 2", "Stufen 2–4"], [3, "Rang 3", "Stufen 5–7"], [4, "Rang 4", "Stufen 8–10"]];
  var ART = ["phys.", "mag.", "phys. oder mag."];
  var NAV = [
    {id: "regeln", t: "Regeln", sub: [["ar-wechseln", "Ausrüstung wechseln"], ["ar-waffen", "Waffen verwenden"], ["ar-werte", "Waffenwerte"], ["ar-ruestung", "Rüstung verwenden"]]},
    {id: "primaer", t: "Primäre Waffen"}, {id: "sekundaer", t: "Sekundäre Waffen"}, {id: "ruestungen", t: "Rüstungen"}, {id: "rollstuhl", t: "Kampfrollstuhl"}
  ];
  var waffen = null, ruest = null;
  function slug(r, pre){ return pre + DHB.slug(r.en); }
  function ladeW(){
    if(waffen) return waffen; waffen = [];
    [1, 2, 3, 4].forEach(function(t){ (DH_WAFFEN[t] || []).forEach(function(w, i){ w.id = slug(w, "w-"); w.o = t * 1000 + i; waffen.push(w); }); });
    return waffen;
  }
  function ladeR(){
    if(ruest) return ruest; ruest = [];
    [1, 2, 3, 4].forEach(function(t){ (DH_RUESTUNG[t] || []).forEach(function(w, i){ w.id = slug(w, "r-"); w.o = t * 1000 + i; ruest.push(w); }); });
    return ruest;
  }
  function rollstuehle(){ DH_ROLLSTUHL.forEach(function(w, i){ w.id = slug(w, "s-"); w.o = i; }); return DH_ROLLSTUHL; }
  function avg(s){ var m = /^(\d*)W(\d+)(?:\+(\d+))?/.exec(s); return m ? (+(m[1] || 1)) * (+m[2] + 1) / 2 + (+(m[3] || 0)) : 0; }
  function mk(s){ if(!s) return "—"; var i = s.indexOf(": "); return i < 0 ? esc(s) : "<b>" + esc(s.slice(0, i)) + ":</b> " + esc(s.slice(i + 2)); }
  function rg(r){ return '<span class="rg" title="' + RANG[r - 1][2] + '">Rang ' + r + "</span>"; }
  function nm(w){ return '<span class="nm">' + esc(w.n) + "<small>" + esc(w.en) + "</small></span>"; }
  function cmpS(a, b){ return String(a).localeCompare(String(b), "de"); }

  /* ---------- generische sortier- und filterbare Tabelle ---------- */
  function tab(id, cfg){
    cfg.f = {}; cfg.q = ""; cfg.sk = cfg.sort; cfg.sd = 1; T[id] = cfg;
    var fl = cfg.filters.map(function(f){
      return '<div class="b-fg"><span class="lab">' + esc(f.t) + "</span>" + f.opts.map(function(o){ return '<span class="b-chip" data-f="' + f.k + '" data-v="' + esc(o[0]) + '"' + (o[2] ? ' title="' + esc(o[2]) + '"' : "") + ' onclick="DHB.tf(\'' + id + "','" + f.k + "','" + String(o[0]).replace(/'/g, "\\'") + '\')">' + esc(o[1]) + "</span>"; }).join("") + "</div>";
    }).join("");
    var th = cfg.cols.map(function(c){ return '<th data-k="' + c.k + '" onclick="DHB.ts(\'' + id + "','" + c.k + '\')">' + c.t + '<span class="pf"></span></th>'; }).join("");
    return '<div class="b-tf" id="tf-' + id + '">' + fl + '<div class="b-fg"><input class="b-suche" type="search" placeholder="Suche" oninput="DHB.tq(\'' + id + '\',this.value)"></div><span class="b-reset" style="display:none" onclick="DHB.tr(\'' + id + '\')">Zurücksetzen</span><span class="b-zahl"></span></div>' +
      '<table class="b-tab" id="tb-' + id + '"><thead><tr>' + th + "</tr></thead><tbody></tbody></table>";
  }
  function draw(id){
    var c = T[id], bar = document.getElementById("tf-" + id), tb = document.getElementById("tb-" + id); if(!bar || !tb) return;
    var q = DHB.norm(c.q).split(/\s+/).filter(Boolean);
    var L = c.rows.filter(function(r){
      for(var i = 0; i < c.filters.length; i++){ var f = c.filters[i], v = c.f[f.k]; if(v && v.length && !f.test(r, v)) return false; }
      if(q.length){ var t = DHB.norm(c.text(r)); for(var j = 0; j < q.length; j++) if(t.indexOf(q[j]) < 0) return false; }
      return true;
    });
    var col = c.cols.filter(function(x){ return x.k === c.sk; })[0];
    L.sort(function(a, b){ var r = col.cmp(a, b); return (r || a.o - b.o) * (r ? c.sd : 1); });
    tb.querySelector("tbody").innerHTML = L.length ? L.map(c.row).join("") : '<tr><td colspan="' + c.cols.length + '" class="b-leerz">Nichts passt zu diesen Filtern.</td></tr>';
    [].forEach.call(tb.querySelectorAll("th"), function(h){ h.querySelector(".pf").textContent = h.dataset.k === c.sk ? (c.sd > 0 ? "▲" : "▼") : ""; });
    [].forEach.call(bar.querySelectorAll(".b-chip"), function(e){ var v = c.f[e.dataset.f]; e.classList.toggle("an", !!v && v.indexOf(e.dataset.v) >= 0); });
    var any = c.q || Object.keys(c.f).some(function(k){ return c.f[k].length; });
    bar.querySelector(".b-reset").style.display = any ? "" : "none";
    bar.querySelector(".b-zahl").textContent = L.length + " Einträge";
  }
  DHB.tf = function(id, k, v){ var c = T[id], a = c.f[k] = c.f[k] || [], i = a.indexOf(v); if(i >= 0) a.splice(i, 1); else a.push(v); draw(id); };
  DHB.ts = function(id, k){ var c = T[id]; if(c.sk === k) c.sd = -c.sd; else { c.sk = k; c.sd = 1; } draw(id); };
  DHB.tq = function(id, v){ T[id].q = v; draw(id); };
  DHB.tr = function(id){ var c = T[id]; c.f = {}; c.q = ""; var i = document.querySelector("#tf-" + id + " .b-suche"); if(i) i.value = ""; draw(id); };

  var rangF = {k: "r", t: "Rang", opts: RANG.map(function(r){ return [String(r[0]), r[1], r[2]]; }), test: function(w, v){ return v.indexOf(String(w.r)) >= 0; }};
  function waffenCols(){ return [
    {k: "n", t: "Name", cmp: function(a, b){ return cmpS(a.n, b.n); }},
    {k: "r", t: "Rang", cmp: function(a, b){ return a.r - b.r; }},
    {k: "at", t: "Attribut", cmp: function(a, b){ return cmpS(a.at, b.at); }},
    {k: "rw", t: "Reichweite", cmp: function(a, b){ return RW.indexOf(a.rw) - RW.indexOf(b.rw); }},
    {k: "sc", t: "Schaden", cmp: function(a, b){ return avg(a.sc) - avg(b.sc); }},
    {k: "ha", t: "Belastung", cmp: function(a, b){ return a.ha - b.ha; }},
    {k: "mk", t: "Merkmal", cmp: function(a, b){ return cmpS(a.mk, b.mk); }}
  ]; }
  function waffeRow(w){
    return '<tr id="' + w.id + '"><td>' + nm(w) + "</td><td>" + rg(w.r) + '</td><td class="z">' + esc(w.at) + '</td><td class="z">' + esc(w.rw) + '</td><td class="z2">' + esc(w.sc) + ' <span class="' + (w.mg ? "m" : "") + '">' + ART[w.mg] + '</span></td><td class="z">' + (w.ha === 1 ? "Einhändig" : "Zweihändig") + '</td><td class="mk">' + mk(w.mk) + "</td></tr>";
  }
  function waffenTab(id, rows){
    var at = {}, rw = {}; rows.forEach(function(w){ at[w.at] = 1; rw[w.rw] = 1; });
    return tab(id, {rows: rows, cols: waffenCols(), sort: "r", row: waffeRow, text: function(w){ return [w.n, w.en, w.at, w.rw, w.mk, w.sc].join(" "); },
      filters: [rangF,
        {k: "mg", t: "Schadensart", opts: [["0", "Physisch"], ["1", "Magisch"]], test: function(w, v){ return v.some(function(x){ return +x === w.mg || w.mg === 2; }); }},
        {k: "ha", t: "Belastung", opts: [["1", "Einhändig"], ["2", "Zweihändig"]], test: function(w, v){ return v.indexOf(String(w.ha)) >= 0; }},
        {k: "at", t: "Attribut", opts: Object.keys(at).sort(cmpS).map(function(x){ return [x, x]; }), test: function(w, v){ return v.indexOf(w.at) >= 0; }},
        {k: "rw", t: "Reichweite", opts: RW.filter(function(x){ return rw[x]; }).map(function(x){ return [x, x]; }), test: function(w, v){ return v.indexOf(w.rw) >= 0; }}]});
  }

  /* ---------- Seiten ---------- */
  function blocks(x){
    return x.map(function(b){
      if(b.h) return "<h3>" + esc(b.h) + "</h3>";
      if(b.p) return "<p>" + md(b.p) + "</p>";
      if(b.li) return "<ul>" + b.li.map(function(l){ return "<li>" + md(l) + "</li>"; }).join("") + "</ul>";
      if(b.bsp) return '<p class="b-bsp">' + md(b.bsp) + "</p>";
      if(b.tab) return '<table class="b-ex"><thead><tr>' + b.tab[0].map(function(h){ return "<th>" + esc(h) + "</th>"; }).join("") + "</tr></thead><tbody><tr>" + b.tab[1].map(function(c){ return "<td>" + esc(c) + "</td>"; }).join("") + "</tr></tbody></table>";
      return "";
    }).join("");
  }
  function regelSek(r){ return '<section class="b-sek" id="ar-' + r.id + '"><h2>' + esc(r.t) + pgl(r.p) + '</h2><div class="b-lt">' + blocks(r.x) + "</div></section>"; }
  var SEITE = {
    regeln: function(){ return "<h1>Regeln</h1><div class=\"strich\"></div>" + DH_AUSR_REGELN.slice(0, 4).map(regelSek).join(""); },
    primaer: function(a){
      var rows = ladeW().filter(function(w){ return w.a === "p"; });
      return "<h1>Primäre Waffen" + pgl(115) + '</h1><div class="strich"></div><p class="b-hinw">Spieler können bei der Charaktererschaffung eine primäre Waffe von Rang 1 wählen. Die SL kann im Laufe der Kampagne weitere Waffen verfügbar machen, wenn die SC aufsteigen. Alle magischen Waffen erfordern ein Zauberattribut.</p>' + waffenTab("p", rows);
    },
    sekundaer: function(){
      var rows = ladeW().filter(function(w){ return w.a === "s"; });
      return "<h1>Sekundäre Waffen" + pgl(124) + '</h1><div class="strich"></div><p class="b-hinw">Spieler können bei der Charaktererschaffung eine sekundäre Waffe von Rang 1 wählen. Die SL kann im Laufe der Kampagne weitere Waffen verfügbar machen, wenn die SC aufsteigen.</p>' + waffenTab("s", rows);
    },
    ruestungen: function(){
      var rows = ladeR();
      var h = "<h1>Rüstungen" + pgl(126) + '</h1><div class="strich"></div><p class="b-hinw">Spieler können bei der Charaktererschaffung eine Rüstung von Rang 1 wählen. Die SL kann im Laufe der Kampagne weitere Rüstungen verfügbar machen, wenn die SC aufsteigen.</p>';
      return h + tab("r", {rows: rows, sort: "r", text: function(w){ return [w.n, w.en, w.mk].join(" "); },
        cols: [
          {k: "n", t: "Name", cmp: function(a, b){ return cmpS(a.n, b.n); }},
          {k: "r", t: "Rang", cmp: function(a, b){ return a.r - b.r; }},
          {k: "sw", t: "Grundschwellen", cmp: function(a, b){ return a.sw[0] - b.sw[0] || a.sw[1] - b.sw[1]; }},
          {k: "w", t: "Grundwert", cmp: function(a, b){ return a.w - b.w; }},
          {k: "mk", t: "Merkmal", cmp: function(a, b){ return cmpS(a.mk, b.mk); }}],
        row: function(w){ return '<tr id="' + w.id + '"><td>' + nm(w) + "</td><td>" + rg(w.r) + '</td><td class="z">' + w.sw[0] + " / " + w.sw[1] + '</td><td class="z">' + w.w + '</td><td class="mk">' + mk(w.mk) + "</td></tr>"; },
        filters: [rangF, {k: "mk", t: "Merkmal", opts: [["1", "mit Merkmal"], ["0", "ohne"]], test: function(w, v){ return v.some(function(x){ return (x === "1") === !!w.mk; }); }}]});
    },
    rollstuhl: function(){
      var r = DH_AUSR_REGELN[4], rows = rollstuehle();
      var tb = tab("s", {rows: rows, sort: "r", text: function(w){ return [w.n, w.en, w.mk].join(" "); },
        cols: waffenCols(),
        row: waffeRow,
        filters: [rangF, {k: "m", t: "Modell", opts: [["leicht", "Leichtrahmen"], ["schwer", "Schwerrahmen"], ["arkan", "Arkanrahmen"]], test: function(w, v){ return v.indexOf(w.m) >= 0; }}]});
      return "<h1>" + esc(r.t) + pgl(r.p) + '</h1><div class="strich"></div><div class="b-lt">' + blocks(r.x) + "</div><section class=\"b-sek\" style=\"margin-top:20px\"><h2>Rollstuhlmodelle" + pgl(123) + "</h2>" + tb + "</section>";
    }
  };
  DH.view("ch/ausruestung", function(a){
    var id = SEITE[a[0]] ? a[0] : "regeln";
    T = {};
    var main = SEITE[id](a);
    if(a[1]) DHB.treffer(a[1]);
    return '<div class="b-seite lese"><div class="b-wrap' + (DHB.zu() ? " zu" : "") + '">' + DHB.sidebar(BASE, NAV, id) + '<div class="b-main">' + main + "</div></div></div>";
  });
  /* Tabellen nach dem Rendern füllen (ohne afterRender, damit sich Etappen nicht überschreiben) */
  var vw = DH.views["ch/ausruestung"];
  DH.view("ch/ausruestung", function(a){ var h = vw(a); setTimeout(function(){ Object.keys(T).forEach(draw); }, 0); return h; });

  GSuche.add(function(add){
    ladeW().forEach(function(w){ add(w.n, "Waffen", "#" + BASE + "/" + (w.a === "p" ? "primaer" : "sekundaer") + "/" + w.id, [w.n, w.en, "Rang " + w.r, w.at, w.rw, w.sc, w.mk]); });
    ladeR().forEach(function(w){ add(w.n, "Rüstungen", "#" + BASE + "/ruestungen/" + w.id, [w.n, w.en, "Rang " + w.r, w.mk]); });
    rollstuehle().forEach(function(w){ add(w.n, "Waffen", "#" + BASE + "/rollstuhl/" + w.id, [w.n, w.en, "Kampfrollstuhl", w.mk]); });
    DH_AUSR_REGELN.forEach(function(r){ add("Ausrüstung › " + r.t, "Charaktere", "#" + BASE + "/" + (r.id === "rollstuhl" ? "rollstuhl" : "regeln"), [r.t, r.x]); });
  });
})();
