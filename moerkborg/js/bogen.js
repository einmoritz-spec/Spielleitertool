/* MÖRK BORG – Charakterbogen im Original-Look (Character Sheet), deutsch, ausfüllbar, als ausfüllbares PDF (A4 quer).
   Mehrere Bögen als Chips, Zufall nach den Buchregeln (S. 18–25, 46–57), Vorlagen = Klassen, Teilen per Link, Datei sichern/laden. */
(function(){
  "use strict";
  var KEY = "mb_bogen_v1", DB, D, W = MB_BOGEN_W, H = MB_BOGEN_H;
  function nid(){ return "c" + Date.now().toString(36) + Math.floor(Math.random() * 999); }
  function eintrag(){ var e = DB.l.filter(function(x){ return x.id === DB.cur; })[0] || DB.l[0]; DB.cur = e.id; return e; }
  function laden(){
    try{ DB = JSON.parse(localStorage.getItem(KEY)); }catch(e){ DB = null; }
    if(!DB || !DB.l || !DB.l.length){ var e = {id: nid(), d: {}}; DB = {l: [e], cur: e.id}; }
    D = eintrag().d;
  }
  function sichern(){ eintrag().d = D; try{ localStorage.setItem(KEY, JSON.stringify(DB)); }catch(e){} }
  function gefuellt(o){ return Object.keys(o || {}).some(function(k){ return o[k] !== "" && o[k] != null && o[k] !== 0 && !(Array.isArray(o[k]) && !o[k].length); }); }
  /* neuer Eintrag – ein leerer aktueller Bogen wird wiederverwendet, ein gefüllter nie überschrieben */
  function neu(o){
    if(!gefuellt(D)){ D = o || {}; sichern(); return; }
    var e = {id: nid(), d: o || {}}; DB.l.push(e); DB.cur = e.id; D = e.d; sichern();
  }
  laden();
  function nur(t){ return String(t == null ? "" : t).replace(/\*\*?/g, ""); }
  function neuZeichnen(){ if(/^#bogen/.test(location.hash)) render(); }

  /* ---------- Daten aus dem Buch ---------- */
  function regel(id){ return (window.MB_REGELN || []).filter(function(r){ return r.id === id; })[0]; }
  function bloecke(r){ var a = []; (r ? r.s : []).forEach(function(s){ (s.x || []).forEach(function(b){ a.push({h: s.h, b: b}); }); }); return a; }
  var KL = [["deserteur", 10], ["abschaum", 6], ["einsiedler", 4], ["koenigtum", 6], ["priester", 8], ["kraeutermeister", 6]];
  var KL_CULT = [["singvogel", 6, "Cult: Heretic"], ["vikar", 4, "Cult: Heretic"], ["hautwandler", 8, "Cult: Feretory"], ["bleicher", 6, "Cult: Feretory"], ["prophet", 4, "Cult: Feretory"], ["philosoph", 4, "Cult: Feretory"]];
  KL = KL.concat(KL_CULT);
  var MOD = {deserteur: {staerke: 2, geschick: -1, praesenz: -1}, abschaum: {staerke: -2}, einsiedler: {praesenz: 2, staerke: -2},
    koenigtum: {}, priester: {praesenz: 2, staerke: -2}, kraeutermeister: {zaehigkeit: 2, staerke: -2},
    singvogel: {praesenz: 2, zaehigkeit: -2}, vikar: {geschick: -2, praesenz: 2}, hautwandler: {praesenz: -2, staerke: 1, zaehigkeit: 1},
    bleicher: {}, prophet: {praesenz: 2, zaehigkeit: -2}, philosoph: {praesenz: 2, staerke: -2}};
  var REG = {deserteur: {silber: 2, omen: 2, waffe: 10, ruest: 4, analph: 1}, abschaum: {silber: 1, omen: 2, waffe: 6, ruest: 2},
    einsiedler: {silber: 1, omen: 4, waffe: 4, ruest: 2, rolle: 1}, koenigtum: {silber: 4, omen: 2, waffe: 8, ruest: 4, keinSchwer: 1, zwei: 1},
    priester: {silber: 3, omen: 4, waffe: 8, ruest: 4}, kraeutermeister: {silber: 2, omen: 2, waffe: 6, ruest: 2, absude: 1},
    singvogel: {silber: 4, omen: 2, waffe: 6, ruest: 3}, vikar: {silber: 1, omen: 4, waffe: 8, ruest: 1, unrein: 2},
    hautwandler: {silber: 2, omen: 2, waffe: 6, ruest: 2}, bleicher: {silber: 1, omen: 4, waffe: 6, ruest: 2, analph: 1, nach: {geschick: 1, praesenz: 1, zaehigkeit: -2}},
    prophet: {silber: 1, mal: 5, omen: 3, waffe: 4, ruest: 2, zwei: 1}, philosoph: {silber: 1, omen: 4, waffe: 6, ruest: 2, tafel: 1}};
  function klasse(id){
    var r = regel(id); if(!r) return null;
    var b = bloecke(r), start = (b[0] && b[0].b.x) || "", intro = (b[1] && b[1].b.x) || "";
    var karten = b.filter(function(x){ return x.b.t === "cards"; });
    var hk = b.filter(function(x){ return x.b.t === "liste" || x.b.t === "tab"; });
    var sp = b.filter(function(x){ return x.b.t === "spalten"; })[0];
    return {id: id, t: r.t, p: r.p, start: nur(start), intro: nur(intro), karten: karten.length ? karten[0].b.x : [], kartenKopf: karten.length ? karten[0].h : "",
      spalten: sp ? {h: sp.h, x: sp.b.x} : null,
      herkunft: hk.length ? {h: hk[0].h, x: hk.reduce(function(a, q){ return a.concat(q.h === hk[0].h ? (q.b.t === "liste" ? q.b.x : q.b.rows.map(function(z){ return z[1]; })) : []); }, [])} : null};
  }
  function tabZeilen(rid, kopf){
    var r = [], z = 0;
    bloecke(regel(rid)).forEach(function(x){ if(x.b.t === "tab" && (!kopf || x.h.indexOf(kopf) === 0)){ r = r.concat(x.b.rows.map(function(q){ return nur(q[1]); })); z++; } });
    return r;
  }
  function startTabellen(){ var s = bloecke(regel("erschaffen")).filter(function(x){ return x.b.t === "tab"; }); return s.map(function(x){ return x.b.rows.map(function(q){ return q[1]; }); }); }
  function rollen(art){ var r = bloecke(regel(art)).filter(function(x){ return x.b.t === "cards"; }); return r.length ? r[0].b.x : []; }
  function liste(kopf){ var f = null; bloecke(regel("tabellen")).forEach(function(x){ if(!f && x.h.indexOf(kopf) === 0 && x.b.t === "liste") f = x.b.x.map(nur); }); return f || []; }
  function preise(){ var a = []; bloecke(regel("ausruestung")).forEach(function(x){ if(x.b.t === "preis") a = a.concat(x.b.x); }); return a; }

  /* ---------- Felder ---------- */
  function pc(v, g){ return (v / g * 100).toFixed(3) + "%"; }
  function cq(pt){ return (pt * 100 / W).toFixed(3) + "cqw"; }
  var MIT_WAHL = {klasse: "klasse", waffe0: "waffe", waffe1: "waffe", ruestung: "ruestung", macht0: "macht", macht1: "macht", macht2: "macht", macht3: "macht", beschr: "beschr", name: "name"};
  function groesse(f, v){
    var pt = f[6], art = f[5];
    if(art === "zahl" || !v) return pt;
    if(art === "multi"){ var fl = f[3] * f[4], need = v.length * pt * pt * .42 * 1.15; while(need > fl && pt > 4.6){ pt -= .2; need = v.length * pt * pt * .42 * 1.15; } return pt; }
    var cap = f[3] / (pt * .42); return v.length > cap ? Math.max(5.2, pt * cap / v.length) : pt;
  }
  function feld(f){
    var k = f[0], v = D[k] == null ? "" : String(D[k]), art = f[5], pt = groesse(f, v);
    var st = "left:" + pc(f[1], W) + ";top:" + pc(f[2], H) + ";width:" + pc(f[3], W) + ";height:" + pc(f[4], H) + ";font-size:" + cq(pt);
    var cls = "mbf" + (art ? " " + art : ""), w = MIT_WAHL[k] || (/^aus\d/.test(k) ? "aus" : "");
    var dd = w && art !== "wahl" ? '<button type="button" class="mbf-dd noprint" style="left:' + pc(f[1] + f[3] - 9, W) + ';top:' + pc(f[2] + (art === "multi" ? 0 : (f[4] - 9) / 2), H) + '" data-k="' + k + '" data-w="' + w + '" onclick="mbbWahl(this,event)" aria-label="Auswahl"><svg viewBox="0 0 10 10"><path d="M2 3.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></button>' : "";
    if(art === "wahl") return '<button type="button" class="' + cls + '" style="' + st + '" data-k="' + k + '" data-w="' + w + '" onclick="mbbWahl(this,event)">' + esc(v) + '</button>';
    if(art === "multi") return '<textarea class="' + cls + '" style="' + st + '" data-k="' + k + '" oninput="mbbSetze(this)" spellcheck="false">' + esc(v) + '</textarea>' + dd;
    return '<input class="' + cls + '" style="' + st + '" value="' + esc(v) + '" data-k="' + k + '" oninput="mbbSetze(this)" autocomplete="off" spellcheck="false"' + (art === "zahl" ? ' inputmode="text"' : "") + '>' + dd;
  }
  function kreis(k, xy, r, an, tip){
    return '<button type="button" class="mbk ' + k.split(":")[0] + (an ? " an" : "") + '" style="left:' + pc(xy[0] - r, W) + ';top:' + pc(xy[1] - r, H) + ';width:' + pc(2 * r, W) + ';height:' + pc(2 * r, H) + '" data-k="' + k + '" onclick="mbbKreis(this)" aria-label="' + tip + '"></button>';
  }
  window.mbbSetze = function(el){
    var k = el.dataset.k; D[k] = el.value; sichern();
    var f = MB_BOGEN_F.filter(function(x){ return x[0] === k; })[0]; if(f) el.style.fontSize = cq(groesse(f, el.value));
    if(k === "name") chipsNeu();
  };
  window.mbbKreis = function(el){
    var k = el.dataset.k.split(":"), n = +k[1];
    if(k[0] === "stufe"){ D.stufe = D.stufe === n ? 0 : n; }
    else if(k[0] === "heim"){ var h = D.heim || 0; D.heim = h === n ? n - 1 : n; if(D.heim < 6) D.siegel = 0; }
    else if(k[0] === "siegel"){ if((D.heim || 0) < 6 && !D.siegel){ toast("Erst alle sechs Heimsuchungen markieren."); return; } D.siegel = D.siegel ? 0 : 1; }
    sichern(); neuZeichnen();
  };

  /* ---------- Chips ---------- */
  function chipName(e){ return (e.d.name || "").trim() || "Neuer Charakter"; }
  function chips(){
    return '<div class="mbb-chips">' + DB.l.map(function(e){
      var on = e.id === DB.cur;
      return '<span class="mbb-chip' + (on ? " on" : "") + '"><button type="button" onclick="mbbChip(\'' + e.id + '\')">' + esc(chipName(e)) + '</button>' + (on ? '<button type="button" class="x" data-tip="Bogen löschen" aria-label="Bogen löschen" onclick="mbbDel(\'' + e.id + '\')">×</button>' : "") + '</span>';
    }).join("") + '<button type="button" class="mbb-plus" data-tip="Neuer Bogen" aria-label="Neuer Bogen" onclick="mbbPlus()">+</button></div>';
  }
  function chipsNeu(){ var c = document.querySelector(".mbb-chips"); if(c) c.outerHTML = chips(); }
  window.mbbChip = function(id){ sichern(); DB.cur = id; D = eintrag().d; sichern(); neuZeichnen(); };
  window.mbbPlus = function(){ var e = {id: nid(), d: {}}; DB.l.push(e); DB.cur = e.id; D = e.d; sichern(); neuZeichnen(); };
  window.mbbDel = function(id){
    var e = DB.l.filter(function(x){ return x.id === id; })[0]; if(!e) return;
    if(gefuellt(e.d) && !confirm("Diesen Bogen löschen?")) return;
    DB.l = DB.l.filter(function(x){ return x.id !== id; }); if(!DB.l.length) DB.l.push({id: nid(), d: {}});
    DB.cur = DB.l[DB.l.length - 1].id; D = eintrag().d; sichern(); neuZeichnen();
  };
  window.mbbLeeren = function(){ if(gefuellt(D) && !confirm("Alle Einträge auf diesem Bogen löschen?")) return; D = {}; sichern(); neuZeichnen(); };

  /* ---------- Ansicht ---------- */
  var IK = {
    vor: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6"/><circle cx="17.5" cy="9" r="2.4"/><path d="M17 14.2c2.6.2 4.5 2.2 4.5 5.3"/></svg>',
    zufall: '<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="3"/><circle cx="8.5" cy="8.5" r=".9" class="f"/><circle cx="15.5" cy="8.5" r=".9" class="f"/><circle cx="12" cy="12" r=".9" class="f"/><circle cx="8.5" cy="15.5" r=".9" class="f"/><circle cx="15.5" cy="15.5" r=".9" class="f"/></svg>',
    leer: '<svg viewBox="0 0 24 24"><path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1"/><path d="M3.5 4v5h5"/></svg>',
    teilen: '<svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.3 10.7l7.4-4.3M8.3 13.3l7.4 4.3"/></svg>',
    ab: '<svg viewBox="0 0 24 24"><path d="M12 4v11"/><path d="M7 11l5 5 5-5"/><path d="M5 20h14"/></svg>',
    auf: '<svg viewBox="0 0 24 24"><path d="M12 16V5"/><path d="M7 9l5-5 5 5"/><path d="M5 20h14"/></svg>',
    pdf: '<svg viewBox="0 0 24 24"><path d="M5 3h11l4 4v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M7.5 3v5h8V3"/><rect x="7" y="13" width="10" height="8"/></svg>'
  };
  VIEWS.bogen = function(){
    var K = MB_BOGEN_K;
    var kreise = K.stufe.map(function(xy, i){ return kreis("stufe:" + (i + 1), xy, K.stufeR, D.stufe === i + 1, "Rüstungsstufe " + (i + 1)); }).join("") +
      K.heim.map(function(xy, i){ return kreis("heim:" + (i + 1), xy, K.heimR, (D.heim || 0) > i, "Heimsuchung " + (i + 1)); }).join("") +
      kreis("siegel:7", K.siegel, K.siegelR, !!D.siegel, "Siebte Heimsuchung");
    return '<div class="mbb-wrap"><div class="mbb-leiste">' + chips() +
      '<span class="mbb-vorw"><button class="ib" onclick="mbbVorPop(event)" data-tip="Klasse wählen und auswürfeln" aria-label="Vorlagen">' + IK.vor + '</button><div class="mbb-vorpop" hidden></div></span>' +
      '<button class="ib" onclick="mbbZufall()" data-tip="Zufälliger Charakter" aria-label="Zufälliger Charakter">' + IK.zufall + '</button>' +
      '<button class="ib" onclick="mbbLeeren()" data-tip="Leeren" aria-label="Leeren">' + IK.leer + '</button>' +
      '<button class="ib" onclick="mbbLink()" data-tip="Link teilen" aria-label="Link teilen">' + IK.teilen + '</button>' +
      '<button class="ib" onclick="mbbJsonOut()" data-tip="Als Datei sichern" aria-label="Als Datei sichern">' + IK.ab + '</button>' +
      '<label class="ib" data-tip="Datei laden" aria-label="Datei laden">' + IK.auf + '<input type="file" accept=".json,application/json" hidden onchange="mbbJsonIn(this)"></label>' +
      '<button class="ib" onclick="mbbPdf(this)" data-tip="Als PDF speichern" aria-label="Als PDF speichern">' + IK.pdf + '</button>' +
      '</div><div class="mbb-pg"><div class="mbb"><img class="bg" src="img/bogen/bogen.webp" alt="" draggable="false">' + MB_BOGEN_F.map(feld).join("") + kreise + '</div></div></div>';
  };

  /* ---------- Auswahllisten: Kategorien (zugeklappt) + Suche + „i“ seitlich angedockt ---------- */
  function popWeg(){ document.querySelectorAll(".mbb-pop,.mbb-info").forEach(function(e){ e.remove(); }); }
  document.addEventListener("click", function(e){ if(!e.target.closest(".mbb-pop,.mbb-info")) popWeg(); });
  document.addEventListener("keydown", function(e){ if(e.key === "Escape" && document.querySelector(".mbb-pop,.mbb-info,.mbb-vorpop:not([hidden])")){ popWeg(); document.querySelectorAll(".mbb-vorpop").forEach(function(p){ p.hidden = true; }); e.stopPropagation(); e.preventDefault(); } }, true);
  function info(btn, titel, text){
    var old = document.querySelector(".mbb-info"); if(old){ var gleich = old.dataset.t === titel; old.remove(); document.querySelectorAll(".mbb-pop .i.sel").forEach(function(x){ x.classList.remove("sel"); }); if(gleich) return; }
    btn.classList.add("sel");
    var pop = btn.closest(".mbb-pop"), q = pop.getBoundingClientRect(), c = document.createElement("div"); c.className = "mbb-info"; c.dataset.t = titel;
    c.innerHTML = "<b>" + esc(titel) + "</b><p>" + md(text) + "</p>";
    var re = q.right + 340 < innerWidth; c.style.top = q.top + "px"; c.style.maxHeight = q.height + "px"; c.style.left = (re ? q.right - 1 : q.left - 340 + 1) + "px"; c.classList.add(re ? "re" : "li");
    document.body.appendChild(c);
  }
  /* G = [{kat, x:[{n, v, info, sub}]}] */
  function popListe(el, G, wahl, o){
    o = o || {};
    var offen = document.querySelector(".mbb-pop"), same = offen && offen.dataset.k === el.dataset.k; popWeg(); if(same) return;
    var r = el.getBoundingClientRect(), p = document.createElement("div"), breit = o.breit || 340;
    p.className = "mbb-pop"; p.dataset.k = el.dataset.k; p.style.width = breit + "px";
    p.style.left = Math.max(8, Math.min(r.left, innerWidth - breit - 10)) + "px"; p.style.top = (r.bottom + 4) + "px";
    var viele = G.length > 1, alle = [];
    G.forEach(function(g, gi){ g.x.forEach(function(it, ii){ alle.push({g: gi, i: ii, it: it}); }); });
    function zeile(a){ var it = a.it; return '<div class="z"><button class="n" data-a="' + a.g + ":" + a.i + '">' + esc(it.n) + (it.sub ? '<i>' + esc(it.sub) + '</i>' : "") + '</button>' + (it.info && nur(it.info) !== it.n ? '<button class="i" data-a="' + a.g + ":" + a.i + '" aria-label="Info">i</button>' : "") + '</div>'; }
    function fuell(q){
      q = (q || "").trim().toLowerCase();
      var h = "";
      if(q){ var t = alle.filter(function(a){ return (a.it.n + " " + (a.it.sub || "") + " " + (a.it.info || "")).toLowerCase().indexOf(q) > -1; });
        h = t.length ? t.map(zeile).join("") : '<div class="leer">Nichts gefunden.</div>'; }
      else h = G.map(function(g, gi){ var z = alle.filter(function(a){ return a.g === gi; }).map(zeile).join("");
        return viele ? '<div class="pkat' + (g.auf ? " auf" : "") + '"><button class="pk" data-g="' + gi + '">' + esc(g.kat) + '<em>' + g.x.length + '</em></button><div class="pkz">' + z + '</div></div>' : z; }).join("");
      p.querySelector(".lst").innerHTML = (o.keine ? '<div class="z"><button class="n" data-a="x">– keine –</button></div>' : "") + h;
    }
    p.innerHTML = '<input class="such" placeholder="Suchen …" autocomplete="off"><div class="lst"></div>';
    document.body.appendChild(p); fuell("");
    var hh = p.getBoundingClientRect().height; if(r.bottom + 4 + hh > innerHeight) p.style.top = Math.max(8, Math.min(r.top - hh - 4, innerHeight - hh - 8)) + "px";
    p.querySelector(".such").addEventListener("input", function(){ var o2 = document.querySelector(".mbb-info"); if(o2) o2.remove(); fuell(this.value); });
    p.addEventListener("click", function(ev){
      ev.stopPropagation(); var b = ev.target.closest("button"); if(!b) return;
      if(b.classList.contains("pk")){ var k = b.parentNode; k.classList.toggle("auf"); G[+b.dataset.g].auf = k.classList.contains("auf"); return; }
      if(b.dataset.a === "x"){ wahl(null); popWeg(); return; }
      var a = b.dataset.a.split(":"), it = G[+a[0]].x[+a[1]];
      if(b.classList.contains("i")){ info(b, it.n, it.info); return; }
      wahl(it); popWeg();
    });
    if(!("ontouchstart" in window)) setTimeout(function(){ p.querySelector(".such").focus(); }, 20);
  }
  function auswahlKlassen(){
    function g(liste, kat, auf){ return {kat: kat, auf: auf, x: liste.map(function(k){ var c = klasse(k[0]); return c ? {n: c.t, v: c.id, info: c.start + "\n\n" + c.intro} : null; }).filter(Boolean)}; }
    return [g(KL.filter(function(k){ return !k[2]; }), "Grundbuch", 1), g(KL.filter(function(k){ return k[2] === "Cult: Heretic"; }), "Cult: Heretic"), g(KL.filter(function(k){ return k[2] === "Cult: Feretory"; }), "Cult: Feretory")];
  }
  function auswahlWaffen(){
    var w = tabZeilen("waffen", "Waffen"), r = tabZeilen("waffen", "Rüstung");
    return [{kat: "Waffen", auf: 1, x: w.map(function(t){ return {n: t}; })}, {kat: "Rüstung", x: r.map(function(t){ return {n: t}; })}];
  }
  function auswahlRuestung(){ var r = tabZeilen("waffen", "Rüstung"); return [{kat: "Rüstung", auf: 1, x: r.map(function(t, i){ return {n: kurzRuest(t), v: i, info: t}; }).concat([{n: "Schild (−1 Schaden)", v: "schild", info: "Schild −1 Schaden · 20s. Du kannst entscheiden, den gesamten Schaden eines Angriffs zu ignorieren, aber der Schild zerbricht."}])}]; }
  function kurzRuest(t){ var m = /^(keine Rüstung|leicht|mittel|schwer)/.exec(t); var d = /(−W\d)/.exec(t); return m ? (m[1] === "keine Rüstung" ? "keine Rüstung" : m[1].charAt(0).toUpperCase() + m[1].slice(1) + " (" + d[1] + ")") : t; }
  function auswahlRollen(){
    function g(art, kat){ return {kat: kat, x: rollen(art).map(function(c){ return {n: c.h, info: c.b, sub: ""}; })}; }
    var a = [g("unrein", "Unreine Schriftrollen"), g("heilig", "Heilige Schriftrollen")];
    var c = klasse(D.klasseId || ""); if(c && c.id === "kraeutermeister") a.push({kat: "Absude", x: c.karten.map(function(k){ return {n: k.h, info: k.b}; })});
    return a;
  }
  function auswahlAus(){
    var st = startTabellen(), G = [];
    var namen = ["Startausrüstung W6", "Startausrüstung W12 (1)", "Startausrüstung W12 (2)"];
    st.forEach(function(rows, i){ G.push({kat: namen[i] || "Startausrüstung", x: rows.map(function(t){ return {n: kurzAus(t), info: nur(t)}; })}); });
    G.push({kat: "Gegenstände", x: preise().map(function(p){ return {n: p[0], sub: p[1], info: p[2] ? p[0] + " · " + p[1] + ". " + p[2] : ""}; })});
    var c = klasse(D.klasseId || ""); if(c && c.karten.length) G.unshift({kat: c.t, auf: 1, x: c.karten.map(function(k){ return {n: k.h, info: k.b}; })});
    return G;
  }
  function kurzAus(roh){ var t = nur(roh).replace(/normal große /g, ""); if(t.length > 30){ var f = String(roh).match(/\*\*([^*]+)\*\*/g); if(f) return f.map(nur).join(" ").replace(/[,.]\s*$/, "").replace(/,\s*$/, ""); } return t.length > 44 ? t.replace(/\s*\([^)]*\)/g, "") : t; }
  function auswahlBeschr(){
    var c = klasse(D.klasseId || ""), G = [];
    if(c && c.herkunft) G.push({kat: c.t + " · " + nur(c.herkunft.h).replace(/\s*W\d+$/, "").replace(/\s*…$/, ""), auf: 1, x: c.herkunft.x.map(function(t){ return {n: nur(t)}; })});
    [["Schreckliche Eigenschaften", "Schreckliche"], ["Gebrochene Körper", "Gebrochene"], ["Schlechte Angewohnheiten", "Schlechte"]].forEach(function(q){ G.push({kat: q[0], x: liste(q[1]).map(function(t){ return {n: t}; })}); });
    return G;
  }
  function auswahlNamen(){ var n = []; (MB_VORSATZ.namen.spalten || []).forEach(function(s){ n = n.concat(s); }); n.sort(); return [{kat: "Namen", auf: 1, x: n.map(function(t){ return {n: t}; })}]; }
  window.mbbWahl = function(el, e){
    e.stopPropagation(); var k = el.dataset.k, w = el.dataset.w;
    function setze(v){ D[k] = v; sichern(); neuZeichnen(); }
    function anhaengen(v){ var a = (D[k] || "").trim(); D[k] = a ? a + (/[.!?]$/.test(a) ? " " : ". ") + v : v; sichern(); neuZeichnen(); }
    if(w === "klasse") popListe(el, auswahlKlassen(), function(it){
      if(!it){ delete D.klasse; delete D.klasseId; sichern(); neuZeichnen(); return; }
      D.klasse = it.n; D.klasseId = it.v; sichern(); neuZeichnen(); }, {keine: 1, breit: 320});
    else if(w === "waffe") popListe(el, auswahlWaffen(), function(it){ setze(it.n); });
    else if(w === "ruestung") popListe(el, auswahlRuestung(), function(it){
      D.ruestung = it.n; if(it.v !== "schild"){ D.stufe = it.v || 0; } sichern(); neuZeichnen(); });
    else if(w === "macht") popListe(el, auswahlRollen(), function(it){ setze(it.n + ": " + nur(it.info)); }, {breit: 360});
    else if(w === "aus") popListe(el, auswahlAus(), function(it){ setze(it.n); }, {breit: 380});
    else if(w === "beschr") popListe(el, auswahlBeschr(), function(it){ anhaengen(it.n); }, {breit: 420});
    else if(w === "name") popListe(el, auswahlNamen(), function(it){ setze(it.n); }, {breit: 240});
  };

  /* ---------- Zufall nach den Buchregeln ---------- */
  function w(n){ return 1 + Math.floor(Math.random() * n); }
  function wn(k, n){ var s = 0; for(var i = 0; i < k; i++) s += w(n); return s; }
  function pick(a){ return a[Math.floor(Math.random() * a.length)]; }
  function wert(s){ return s <= 4 ? -3 : s <= 6 ? -2 : s <= 8 ? -1 : s <= 12 ? 0 : s <= 14 ? 1 : s <= 16 ? 2 : 3; }
  function vz(n){ return n > 0 ? "+" + n : n < 0 ? "−" + (-n) : "±0"; }
  function zahl(t){ return parseInt(String(t || "0").replace("−", "-").replace("±", ""), 10) || 0; }
  function charakter(kid){
    var o = {}, c = kid ? klasse(kid) : null, R = kid ? REG[kid] : {silber: 2, omen: 2, waffe: 10, ruest: 4}, M = kid ? MOD[kid] : {};
    o.name = pick([].concat.apply([], MB_VORSATZ.namen.spalten));
    /* Fähigkeiten: 3W6 (+ Klassenanpassung); ohne Klasse dürfen zwei Fähigkeiten 4W6 (niedrigster gestrichen) würfeln */
    var F = ["staerke", "geschick", "praesenz", "zaehigkeit"], vier = kid ? [] : F.slice().sort(function(){ return Math.random() - .5; }).slice(0, 2);
    F.forEach(function(f){
      var s; if(vier.indexOf(f) > -1){ var a = [w(6), w(6), w(6), w(6)].sort(); s = a[1] + a[2] + a[3]; } else s = wn(3, 6);
      o[f] = vz(Math.max(-3, Math.min(3, wert(s + (M[f] || 0)) + ((R.nach || {})[f] || 0))));
    });
    var tp = Math.max(1, zahl(o.zaehigkeit) + w(kid ? KL.filter(function(k){ return k[0] === kid; })[0][1] : 8));
    o.tp = String(tp); o.tpmax = String(tp);
    o.omen = String(w(R.omen)); o.silber = String(wn(R.silber, 6) * (R.mal || 10));
    /* Startausrüstung: W6, W12, W12 – Schriftrollen wandern zu den Mächten */
    var tg = w(4), aus = ["Wasserschlauch", tg + (tg === 1 ? " Tag" : " Tage") + " Proviant"], maechte = [], st = startTabellen();
    function rolle(art){ var r = pick(rollen(art)); maechte.push(r.h + " (" + (art === "unrein" ? "unrein" : "heilig") + "): " + nur(r.b)); }
    st.forEach(function(rows, i){
      var t = rows[w(rows.length) - 1];
      if(i === 0 && /^nichts/.test(nur(t))) return;
      if(/unreine Schriftrolle/.test(nur(t))){ if(R.analph) t = rows[0]; else { rolle("unrein"); return; } }
      if(/heilige Schriftrolle/.test(nur(t))){ if(R.analph) t = rows[5]; else { rolle("heilig"); return; } }
      aus.push(kurzAus(t));
    });
    if(R.rolle) rolle(pick(["unrein", "heilig"]));
    if(R.unrein){ for(var ur = w(R.unrein); ur > 0; ur--) rolle("unrein"); }
    var mitRolle = maechte.length > 0;
    var wt = tabZeilen("waffen", "Waffen"), rt = tabZeilen("waffen", "Rüstung");
    var wd = R.waffe === 10 && mitRolle ? 6 : R.waffe, rd = R.ruest === 4 && mitRolle ? 2 : R.ruest;
    o.waffe0 = kurzAus(wt[w(Math.min(wd, wt.length)) - 1]);
    var rw; do { rw = w(rd); } while(R.keinSchwer && rw === 4);
    o.ruestung = kurzRuest(rt[rw - 1]); o.stufe = rw - 1;
    /* Klasse: Besitz/Spezialität aus der Klassenliste, Herkunft in die Beschreibung */
    var besch = [];
    if(c){
      o.klasse = c.t; o.klasseId = c.id;
      var kt = [];
      if(R.absude){ var ab = c.karten.slice().sort(function(){ return Math.random() - .5; }).slice(0, 2); kt.push("Absude heute: " + ab.map(function(k){ return k.h; }).join(", ") + " (W4 Dosen)"); }
      else if(c.karten.length){ var ks = c.karten.slice().sort(function(){ return Math.random() - .5; }).slice(0, R.zwei ? 2 : 1); ks.forEach(function(k){ kt.push(k.h + ": " + nur(k.b)); }); }
      o.klassetext = kt.join("\n");
      if(R.tafel) aus.unshift("Tafel der Ockerdunkelheit");
      if(c.spalten){ besch.push(nur(c.spalten.h).replace(/\s*\d?W\d+$/, "").replace(/\s*…$/, "").trim() + ": " + c.spalten.x.map(function(sp){ return pick(sp); }).join(" ") + "."); }
      if(c.herkunft){ var hk = nur(c.herkunft.h).replace(/\s*W\d+$/, "").trim(), hx = nur(pick(c.herkunft.x)).trim(); besch.push(/…$/.test(hk) ? hk.replace(/\s*…$/, " ") + hx.replace(/\.?$/, ".") : hk + ": " + hx.charAt(0).toLowerCase() + hx.slice(1).replace(/\.?$/, ".")); }
    }
    var te = liste("Schreckliche").slice().sort(function(){ return Math.random() - .5; }).slice(0, 2);
    besch.push(te.join(", ") + ".");
    besch.push(pick(liste("Gebrochene")));
    besch.push(pick(liste("Schlechte")));
    o.beschr = besch.map(function(t){ t = t.trim(); return t.charAt(0).toUpperCase() + t.slice(1); }).join("\n");
    maechte.slice(0, 4).forEach(function(t, i){ o["macht" + i] = t; });
    aus.slice(0, 16).forEach(function(t, i){ o["aus" + Math.floor(i / 2) + (i % 2 ? "b" : "a")] = t; });
    return o;
  }
  window.mbbZufall = function(){ neu(charakter(pick(KL)[0])); neuZeichnen(); };
  window.mbbVorPop = function(e){
    e.stopPropagation(); var p = e.currentTarget.parentNode.querySelector(".mbb-vorpop");
    if(!p.hidden){ p.hidden = true; return; }
    p.innerHTML = '<button onclick="mbbVor(\'\')">Ohne Klasse</button>' + KL.map(function(k){ var c = klasse(k[0]); return c ? '<button onclick="mbbVor(\'' + c.id + '\')">' + esc(c.t) + '</button>' : ""; }).join("");
    p.hidden = false;
    setTimeout(function(){ document.addEventListener("click", function z(ev){ if(!p.contains(ev.target)){ p.hidden = true; document.removeEventListener("click", z); } }); }, 0);
  };
  window.mbbVor = function(id){ neu(charakter(id || null)); neuZeichnen(); };

  /* ---------- Teilen (Link) und Datei (JSON) ---------- */
  function b64u(buf){ var s = "", a = new Uint8Array(buf); for(var i = 0; i < a.length; i++) s += String.fromCharCode(a[i]); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }
  function ub64(t){ t = t.replace(/-/g, "+").replace(/_/g, "/"); while(t.length % 4) t += "="; var b = atob(t), a = new Uint8Array(b.length); for(var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; }
  function pack(){
    var txt = JSON.stringify(D);
    if(!window.CompressionStream) return Promise.resolve("k" + b64u(new TextEncoder().encode(txt)));
    return new Response(new Blob([txt]).stream().pipeThrough(new CompressionStream("deflate-raw"))).arrayBuffer().then(function(b){ return "d" + b64u(b); });
  }
  function entpack(t){
    var a = ub64(t.slice(1));
    return (t[0] === "k" ? Promise.resolve(new TextDecoder().decode(a)) : new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text()).then(JSON.parse);
  }
  function toast(t){ var d = document.createElement("div"); d.className = "mbb-toast"; d.textContent = t; document.body.appendChild(d); setTimeout(function(){ d.remove(); }, 2600); }
  window.mbbLink = function(){
    pack().then(function(c){
      var u = location.href.split("#")[0] + "#bogen=" + c;
      if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(u).then(function(){ toast("Link kopiert."); }, function(){ prompt("Link kopieren:", u); });
      else prompt("Link kopieren:", u);
    });
  };
  function dateiname(){ return "Mörk Borg – " + ((D.name || "").trim() || "Charakter"); }
  window.mbbJsonOut = function(){
    var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify({spiel: "moerkborg-bogen", daten: D}, null, 1)], {type: "application/json"}));
    a.download = dateiname() + ".json"; a.click();
  };
  window.mbbJsonIn = function(inp){
    var f = inp.files && inp.files[0]; if(!f) return;
    var r = new FileReader(); r.onload = function(){
      try{ var o = JSON.parse(r.result), d = o && o.daten ? o.daten : o; if(!d || typeof d !== "object" || (o.spiel && o.spiel !== "moerkborg-bogen")) throw 0;
        neu(d); neuZeichnen(); toast("Als neuer Bogen geladen.");
      }catch(x){ alert("Diese Datei ist kein Mörk-Borg-Bogen."); }
    }; r.readAsText(f); inp.value = "";
  };
  if(window.LK) LK.init(function(h){ return /^#bogen/.test(h); });
  function linkUebernehmen(){
    var m = /^#bogen=([dk][A-Za-z0-9_-]+)$/.exec(location.hash); if(!m) return false;
    entpack(m[1]).then(function(d){
      if(window.LK) LK.an();
      neu(d);
      history.replaceState(null, "", location.href.split("#")[0] + "#bogen"); render();
    }, function(){ history.replaceState(null, "", location.href.split("#")[0] + "#bogen"); render(); });
    return true;
  }
  window.addEventListener("hashchange", linkUebernehmen);
  linkUebernehmen();

  /* ---------- PDF: A4 quer, Bogen füllt die volle Höhe, ausfüllbare Felder ---------- */
  function js(src){ return new Promise(function(res, rej){ var s = document.createElement("script"); s.src = "../" + src; s.onload = res; s.onerror = function(){ rej(new Error(src + " fehlt")); }; document.head.appendChild(s); }); }
  function bytes(u){ return fetch(u).then(function(r){ if(!r.ok) throw new Error(u + " fehlt"); return r.arrayBuffer(); }); }
  window.mbbPdf = function(knopf){
    knopf.disabled = true; knopf.style.opacity = ".5";
    function fertig(){ knopf.disabled = false; knopf.style.opacity = ""; }
    (window.PDFLib ? Promise.resolve() : js("shared/lib/pdf-lib.min.js")).then(function(){ return window.fontkit ? 0 : js("shared/lib/fontkit.umd.min.js"); }).then(function(){
      var L = PDFLib, PW = 841.89, PH = 595.28, s = PH / H, ox = (PW - W * s) / 2;
      function X(x){ return ox + x * s; } function Y(y){ return PH - y * s; }
      return L.PDFDocument.create().then(function(doc){
        doc.setTitle(dateiname()); doc.setCreator("Spielleitertool"); doc.registerFontkit(fontkit);
        return Promise.all([bytes("../assets/fonts/pdf/caveat-brush-latin-400-normal.ttf"), bytes("../assets/fonts/pdf/permanent-marker-latin-400-normal.ttf"), bytes("img/bogen/bogen.jpg")]).then(function(x){
          return Promise.all([doc.embedFont(x[0], {subset: false}), doc.embedFont(x[1], {subset: false}), doc.embedJpg(x[2])]).then(function(r){
            var hand = r[0], mark = r[1], page = doc.addPage([PW, PH]), form = doc.getForm(), tinte = L.rgb(.09, .08, .08);
            page.drawRectangle({x: 0, y: 0, width: PW, height: PH, color: L.rgb(.07, .07, .05)});
            page.drawImage(r[2], {x: ox, y: 0, width: W * s, height: PH});
            var K = MB_BOGEN_K, gelb = L.rgb(1, .91, 0), pink = L.rgb(1, .255, .706);
            function ring(xy, rad, col){ page.drawCircle({x: X(xy[0]), y: Y(xy[1]), size: rad * s * .92, color: col, opacity: .95, blendMode: L.BlendMode.Multiply}); }
            if(D.stufe) ring(K.stufe[D.stufe - 1], K.stufeR, gelb);
            for(var i = 0; i < (D.heim || 0); i++) ring(K.heim[i], K.heimR, pink);
            if(D.siegel) ring(K.siegel, K.siegelR, pink);
            MB_BOGEN_F.forEach(function(f){
              var k = f[0], v = D[k] == null ? "" : String(D[k]), art = f[5], font = art === "zahl" ? mark : hand;
              var t = form.createTextField(k); if(art === "multi") t.enableMultiline();
              t.setText(v);
              t.addToPage(page, {x: X(f[1]), y: Y(f[2] + f[4]), width: f[3] * s, height: f[4] * s, font: font, textColor: tinte, borderWidth: 0, backgroundColor: undefined, borderColor: undefined});
              var fs = groesse(f, v) * s * (art === "zahl" ? .98 : 1.12);
              if(art !== "multi" && v) while(fs > 5 && font.widthOfTextAtSize(v, fs) > f[3] * s - 3) fs -= .25;
              if(art === "multi" && v){ var ok = function(z){ var zeilen = 0, br = f[3] * s - 6; v.split("\n").forEach(function(abs){ var l = 0; abs.split(" ").forEach(function(wo){ var b = font.widthOfTextAtSize(wo + " ", z); if(l + b > br && l > 0){ zeilen++; l = b; } else l += b; }); zeilen++; }); return zeilen * 1.2 * font.heightAtSize(z) + 3 <= f[4] * s; }; while(fs > 4.5 && !ok(fs)) fs -= .25; }
              t.setFontSize(fs); if(art === "zahl") t.setAlignment(L.TextAlignment.Center);
            });
            form.updateFieldAppearances(hand);
            return doc.save();
          });
        });
      });
    }).then(function(b){ fertig(); if(window.FillPDF && FillPDF.ausgeben) FillPDF.ausgeben(b, dateiname() + ".pdf"); else { var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([b], {type: "application/pdf"})); a.download = dateiname() + ".pdf"; a.click(); } },
      function(e){ fertig(); alert("Das PDF konnte nicht erstellt werden: " + (e && e.message || e)); });
  };
  window.mbbCharakter = charakter; /* für Tests */
})();
