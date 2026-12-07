/* Daggerheart – Charakterbogen: Datenmodell, abgeleitete Werte, Buchdaten für die Auswahllisten, Zufallsbogen, Vorlagen
   Route #ch/bogen[/<id>] · geteilt: #ch/bogen/s/<daten>. Quellen: js/data/a/*, js/data/b/* (nichts doppelt abgetippt). */
(function(){
  "use strict";
  var B = window.DHBG = window.DHBG || {};
  var KEY = "dh-boegen", R = "ch/bogen";
  B.R = R;
  function lade(){ try{ var o = JSON.parse(localStorage.getItem(KEY)); if(o && o.l) return o; }catch(e){} return {l: [], cur: null, ans: "auto"}; }
  B.ST = lade();
  B.sichern = function(){ try{ localStorage.setItem(KEY, JSON.stringify(B.ST)); }catch(e){} };
  function pk(l){ return l[Math.floor(Math.random() * l.length)]; }
  B.pk = pk;
  var n = B.n = function(v){ var x = parseInt(String(v == null ? "" : v).replace(/[−–]/g, "-"), 10); return isNaN(x) ? 0 : x; };
  /* „1 − 3“ bleibt Text; Modifikatoren immer mit echtem Minus anzeigen */
  B.mod = function(x){ x = n(x); return x > 0 ? "+" + x : x < 0 ? "−" + (-x) : "0"; };
  B.rein = function(s){ return String(s == null ? "" : s).replace(/\*\*/g, "").replace(/\*/g, "").replace(/\s+/g, " ").trim(); };
  B.L = function(c){ return Math.max(1, Math.min(10, n(c.stufe) || 1)); };

  /* ---------- Buchdaten ---------- */
  B.KL = function(id){ return window.DHA && DHA.k[id] || null; };
  B.klassen = function(){ return DH_KLASSEN; };
  B.dom = function(id){ return DH_DOMAENEN.filter(function(d){ return d[0] === id; })[0]; };
  B.domKey = function(key){ return DH_DOMAENEN.filter(function(d){ return d[3] === key; })[0]; };
  B.klasseDoms = function(id){ var k = B.KL(id); return k ? k.dom.map(function(x){ return B.domKey(x)[0]; }) : []; };
  var KARTEN = null;
  B.karten = function(){
    if(KARTEN) return KARTEN; KARTEN = {};
    DH_DOMAENEN.forEach(function(d, i){ (DH_KARTEN[d[0]] || []).forEach(function(k, j){ k.d = d[0]; k.o = i * 1000 + j; KARTEN[k.id] = k; }); });
    return KARTEN;
  };
  B.unter = function(c){ var k = B.KL(c.kl); return k && k.unter.filter(function(u){ return u.id === c.uk; })[0] || null; };
  var WAFFEN = null, RUEST = null;
  B.waffen = function(){
    if(WAFFEN) return WAFFEN; WAFFEN = [];
    [1, 2, 3, 4].forEach(function(r){ (DH_WAFFEN[r] || []).forEach(function(w){ WAFFEN.push(Object.assign({}, w, {id: w.n, rang: r})); }); });
    (DH_ROLLSTUHL || []).forEach(function(w){ WAFFEN.push(Object.assign({}, w, {id: w.n, rang: w.r, a: "p", roll: 1})); });
    return WAFFEN;
  };
  B.waffe = function(id){ return B.waffen().filter(function(w){ return w.id === id; })[0]; };
  B.ruestungen = function(){
    if(RUEST) return RUEST; RUEST = [];
    [1, 2, 3, 4].forEach(function(r){ (DH_RUESTUNG[r] || []).forEach(function(w){ RUEST.push(Object.assign({}, w, {id: w.n, rang: r})); }); });
    return RUEST;
  };
  B.ruestung = function(id){ return B.ruestungen().filter(function(w){ return w.id === id; })[0]; };
  B.wTr = function(w){ return w.at + ", " + w.rw; };
  B.wDm = function(w, prof){ var s = String(w.sc || ""); return (/^\d/.test(s) ? "" : String(prof || 1)) + s + (w.mg ? " mag." : " phys."); };
  B.rSw = function(r){ return r.sw[0] + " / " + r.sw[1]; };

  /* ---------- Modell ---------- */
  var LEER_W = function(){ return {n: "", tr: "", dm: "", f1: "", f2: "", ha: 0, id: ""}; };
  var LEER_E = function(){ return [0, 1, 2, 3, 4].map(function(){ return {t: "", w: ""}; }); };
  function leer(){
    return {id: "b" + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36), name: "", pron: "", kl: "", uk: "", abst: [], mix: 0, gem: "", stufe: "1",
      att: {ag: "", st: "", fi: "", in: "", pr: "", wi: ""}, am: {ag: 0, st: 0, fi: 0, in: 0, pr: 0, wi: 0},
      rm: 0, tp: 0, sx: 0, ho: 2, erf: LEER_E(), gh: 0, gb: 0, gk: 0, hf: "", kf: "", kfa: "",
      wp: LEER_W(), ws: LEER_W(), ru: {n: "", sw: "", w: "", f1: "", f2: "", id: ""}, wi: [Object.assign(LEER_W(), {t: ""}), Object.assign(LEER_W(), {t: ""})],
      hnd: ["", ""], inv: ["", "", "", "", ""], tf: "",
      gf: {n: "", ev: "10", erf: LEER_E(), atk: "", rw: "", die: 1, art: "phy", sx: 0, tr: [0, 0, 0, 0, 0, 0, 0, 0], hl: 0, img: ""},
      mc: {kl: "", dom: "", domN: "", txt: "", not: ""}, dk: {a: [], t: []}, hm: "", hg: "", tfText: "", ov: {}};
  }
  B.leer = leer;
  B.neu = function(o){
    var c = leer();
    if(o){
      (function mische(z, q){ Object.keys(q || {}).forEach(function(k){ if(k === "id") return; if(q[k] && typeof q[k] === "object" && !Array.isArray(q[k]) && z[k] && typeof z[k] === "object" && !Array.isArray(z[k])) mische(z[k], q[k]); else z[k] = q[k]; }); })(c, o);
      c.erf = LEER_E().map(function(x, i){ return Object.assign(x, (o.erf || [])[i] || {}); });
      c.inv = [0, 1, 2, 3, 4].map(function(i){ return (o.inv || [])[i] || ""; });
      c.wi = [0, 1].map(function(i){ return Object.assign(LEER_W(), {t: ""}, (o.wi || [])[i] || {}); });
      c.gf.erf = LEER_E().map(function(x, i){ return Object.assign(x, ((o.gf || {}).erf || [])[i] || {}); });
      c.gf.tr = [0, 1, 2, 3, 4, 5, 6, 7].map(function(i){ return n(((o.gf || {}).tr || [])[i]); });
      c.dk = {a: ((o.dk || {}).a || []).slice(0, 5), t: ((o.dk || {}).t || []).slice(0, 20)};
      c.abst = (o.abst || []).slice(); c.ov = Object.assign({}, o.ov || {});
    }
    return c;
  };
  B.istLeer = function(c){ var l = leer(); l.id = c.id; return JSON.stringify(l) === JSON.stringify(c); };
  B.cur = function(){ var c = B.ST.l.filter(function(x){ return x.id === B.ST.cur; })[0]; return c || null; };
  B.platz = function(c){ var a = B.cur(); if(a && B.istLeer(a)){ c.id = a.id; B.ST.l[B.ST.l.indexOf(a)] = c; } else B.ST.l.push(c); B.ST.cur = c.id; B.sichern(); };
  B.hol = function(c, k){ var p = k.split("."), o = c; for(var i = 0; i < p.length; i++){ if(o == null) return ""; o = o[p[i]]; } return o == null ? "" : o; };
  B.setz = function(c, k, v){ var p = k.split("."), o = c; for(var i = 0; i < p.length - 1; i++) o = o[p[i]]; o[p[p.length - 1]] = v; };

  /* ---------- Abgeleitete Werte (überschreibbar über c.ov) ---------- */
  var RE_EV = /([+−–-]\s?\d+)\s+auf\s+(?:den\s+)?Ausweichwert/gi, RE_RW = /([+−–-]\s?\d+)\s+auf\s+den\s+Rüstungswert/gi;
  function summe(txt, re){ var s = 0, m; re.lastIndex = 0; while((m = re.exec(txt))) s += n(m[1].replace(/\s/g, "")); return s; }
  function aktiv(c){ return [c.ru.f1, c.ru.f2, c.wp.f1, c.wp.f2, c.ws.f1, c.ws.f2].join(" "); }
  function swParse(s){ var m = String(s || "").match(/(\d+)\D+(\d+)/); return m ? [+m[1], +m[2]] : null; }
  B.klName = function(c){ var k = B.KL(c.kl); return k ? k.name : ""; };
  B.herkText = function(c){
    var a = (c.abst || []).map(function(id){ return DHA.ab[id] ? DHA.ab[id].name : ""; }).filter(Boolean), g = c.gem && DHA.ge[c.gem] ? DHA.ge[c.gem].name : "";
    var ab = a.length ? (c.mix ? a.join("-") : a[0]) : (c.mix ? "Mischabstammung" : "");
    return g && ab ? ab + " (" + g + ")" : (ab || g);
  };
  B.kukText = function(c){ var k = B.KL(c.kl), u = B.unter(c); return k ? k.name + (u ? " · " + u.name : "") : (u ? u.name : ""); };
  B.auto = function(c, k){
    var K = B.KL(c.kl), L = B.L(c);
    switch(k){
      case "ausw": return K ? String(K.ausweich + summe(aktiv(c), RE_EV)) : "";
      case "rw": return c.ru.w !== "" ? String(n(c.ru.w) + summe(aktiv(c), RE_RW)) : "";
      case "s1": case "s2": var b = swParse(c.ru.sw); return b ? String(b[k === "s1" ? 0 : 1] + L) : "";
      case "tpm": return K ? String(K.tp) : "";
      case "smx": return K ? "6" : "";
      case "prof": return String(1 + (L >= 2 ? 1 : 0) + (L >= 5 ? 1 : 0) + (L >= 8 ? 1 : 0));
      case "kuk": return B.kukText(c);
      case "herk": return B.herkText(c);
    }
    return "";
  };
  B.dv = function(c, k){ return c.ov && c.ov[k] != null ? c.ov[k] : B.auto(c, k); };
  B.tpMax = function(c){ var v = B.dv(c, "tpm"); return v === "" ? 5 : Math.max(0, Math.min(12, n(v))); };
  B.sxMax = function(c){ var v = B.dv(c, "smx"); return v === "" ? 6 : Math.max(0, Math.min(12, n(v))); };
  B.rwN = function(c){ return Math.max(0, Math.min(12, n(B.dv(c, "rw")))); };
  B.profN = function(c){ return Math.max(1, Math.min(6, n(B.dv(c, "prof")) || 1)); };

  /* ---------- Texte aus dem Buch ---------- */
  B.paras = function(arr){ return (Array.isArray(arr) ? arr : [arr]).map(function(x){ return String(x == null ? "" : x); }).join("\n"); };
  function liste(l){ return (l || []).map(function(x){ return "• " + B.rein(x); }).join("\n"); }
  B.klassenText = function(c, kurz){
    var K = B.KL(c.kl); if(!K) return "";
    var u = B.unter(c), o = [];
    function satz(t){ t = B.rein(t); var i = t.search(/[.!?](\s|$)/); return i > 25 ? t.slice(0, i + 1) : t; }
    K.merkmale.forEach(function(m){ o.push(m.n + ": " + (kurz ? satz(m.t) : B.rein(m.t)) + (!kurz && m.l ? "\n" + liste(m.l) : "")); });
    if(u) (u.g || []).forEach(function(m){ o.push("Grundlage – " + m.n + ": " + (kurz ? satz(m.t) : B.rein(m.t)) + (!kurz && m.l ? "\n" + liste(m.l) : "")); });
    return o.join(kurz ? "\n" : "\n\n");
  };
  B.hoffnungText = function(c){ var K = B.KL(c.kl); return K ? K.hoffnung.n + ": " + B.rein(K.hoffnung.t) : ""; };
  /* Klasse/Unterklasse setzen: Klassenmerkmal und Hoffnungsmerkmal mitführen, solange sie nicht von Hand geändert wurden */
  B.setzeKlasse = function(c, id){
    var alt = B.klassenText(c), altH = B.hoffnungText(c);
    c.kl = id; c.uk = "";
    var neuT = B.klassenText(c); if(!c.kf || c.kf === alt || c.kf === c.kfa) c.kf = neuT; c.kfa = c.kf === neuT ? neuT : c.kfa;
    if(!c.hf || c.hf === altH) c.hf = B.hoffnungText(c);
    if(c.tf && id !== "druide") c.tf = "";
    B.kartenPruefen(c);
  };
  B.setzeUnter = function(c, id){
    var alt = B.klassenText(c); c.uk = id;
    var neuT = B.klassenText(c); if(!c.kf || c.kf === alt || c.kf === c.kfa) c.kf = neuT;
    c.kfa = neuT;
  };
  /* Domänenkarten: nur Karten der beiden Klassendomänen (plus Multiklassen-Domäne, halbe Stufe) bis zur eigenen Stufe */
  B.kartenOffen = function(c){
    var L = B.L(c), o = [], K = B.karten();
    B.klasseDoms(c.kl).forEach(function(d){ o.push({d: d, max: L, multi: 0}); });
    if(c.mc.dom && o.map(function(x){ return x.d; }).indexOf(c.mc.dom) < 0) o.push({d: c.mc.dom, max: Math.ceil(L / 2), multi: 1});
    return o;
  };
  B.kartenPruefen = function(c){
    var K = B.karten(), erl = {}; B.kartenOffen(c).forEach(function(x){ erl[x.d] = x.max; });
    ["a", "t"].forEach(function(z){ c.dk[z] = c.dk[z].filter(function(id){ return K[id] && erl[K[id].d] != null && K[id].st <= erl[K[id].d]; }); });
  };

  /* ---------- Zwei Zeilen: Merkmalstext auf zwei Linien verteilen ---------- */
  var cv = null;
  function breite(t, pt){ try{ cv = cv || document.createElement("canvas").getContext("2d"); cv.font = "100px Overpass, Figtree, sans-serif"; return cv.measureText(t).width * pt / 100; }catch(e){ return t.length * pt * .52; } }
  B.teile = function(text, w1, w2, pt){
    var wort = B.rein(text).split(" ").filter(Boolean), a = "", b = "", zweite = false;
    wort.forEach(function(w){
      if(!zweite){ var t = a ? a + " " + w : w; if(breite(t, pt) <= w1 || !a) a = t; else { zweite = true; b = w; } }
      else b += " " + w;
    });
    return [a, b];
  };
  /* ---------- Waffe/Rüstung übernehmen ---------- */
  B.setzeWaffe = function(c, ziel, w){
    var o = ziel === "p" ? c.wp : ziel === "s" ? c.ws : c.wi[+ziel.slice(1)];
    var z = B.teile(w.mk || "", 292, 258, 8.6);
    Object.assign(o, {id: w.id, n: w.n, tr: B.wTr(w), dm: B.wDm(w, B.profN(c)), f1: z[0], f2: z[1], ha: w.ha || 0});
    if(ziel[0] === "i") o.t = w.a === "s" ? "s" : "p";
    if(ziel === "p" || ziel === "s") c.hnd[0] = "";
  };
  B.setzeRuestung = function(c, r){
    var z = B.teile(r.mk || "", 292, 258, 8.6);
    c.ru = {id: r.id, n: r.n, sw: B.rSw(r), w: String(r.w), f1: z[0], f2: z[1]};
    c.rm = Math.min(c.rm, Math.max(0, n(c.ru.w)));
  };

  /* ---------- Tierform (Druide) ---------- */
  B.tierformen = function(){
    var K = B.KL("druide"), o = [];
    if(!K || !K.tf) return o;
    K.tf.rang.forEach(function(g){ g.f.forEach(function(f, i){ f.id = "r" + g.r + "-" + i; f.rang = g.r; o.push(f); }); });
    return o;
  };

  /* ---------- Zufallsbogen und Vorlagen ---------- */
  B.erfahrungen = function(){
    var o = []; try{ var dl = DHA.er[7].b.filter(function(b){ return b.dl; })[0].dl; dl.forEach(function(r){ o = o.concat(r[1].split(/,\s*/)); }); }catch(e){}
    return o;
  };
  var GRUND_INV = ["Fackel", "50 Fuß Seil", "Grundausstattung (Zelt, Schlafsack, Zunderkästchen, Verpflegung usw.)"];
  B.startInv = function(K){ return GRUND_INV.concat([K ? K.items : "", "Kleiner Heiltrank (heilt 1W4 Trefferpunkte) oder Kleiner Stresstrank (baut 1W4 Stress ab)"]).filter(function(x, i, a){ return x; }); };
  function verteile(c){
    var w = [2, 1, 1, 0, 0, -1], k = ["ag", "st", "fi", "in", "pr", "wi"];
    for(var i = w.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)), t = w[i]; w[i] = w[j]; w[j] = t; }
    k.forEach(function(a, i){ c.att[a] = B.mod(w[i]); });
  }
  B.zufall = function(){
    var c = B.neu(), K = pk(B.klassen()), kid = K[0], KD = B.KL(kid), L = c;
    c.name = pk(DHBD.vornamen) + " " + pk(DHBD.nachnamen); c.pron = pk(DHBD.pronomen);
    B.setzeKlasse(c, kid); B.setzeUnter(c, pk(KD.unter).id);
    var ab = Object.keys(DHA.ab).filter(function(i){ return i !== "mischung"; }); c.abst = [pk(ab)]; c.gem = pk(Object.keys(DHA.ge));
    verteile(c);
    var zauber = KD.unter.some(function(u){ return !!u.attr; }), r1w = B.waffen().filter(function(w){ return w.rang === 1 && !w.roll && (zauber || !w.mg); });
    var prim = r1w.filter(function(w){ return w.a === "p"; }), sek = r1w.filter(function(w){ return w.a === "s"; });
    var p = pk(prim); B.setzeWaffe(c, "p", p);
    if(p.ha === 1 && sek.length && Math.random() < .5) B.setzeWaffe(c, "s", pk(sek));
    B.setzeRuestung(c, pk(B.ruestungen().filter(function(r){ return r.rang === 1; })));
    c.ho = 2; c.gh = 1;
    var ex = B.erfahrungen(), a = pk(ex), b; do { b = pk(ex); } while(b === a);
    c.erf[0] = {t: a, w: "+2"}; c.erf[1] = {t: b, w: "+2"};
    c.inv = B.startInv(KD).slice(0, 5);
    c.hm = B.herkunftMerkmale(c);
    var dom = B.klasseDoms(kid), ks = [], K1 = B.karten();
    dom.forEach(function(d){ (DH_KARTEN[d] || []).forEach(function(k){ if(k.st === 1) ks.push(k.id); }); });
    var pool = ks.slice(), w1 = pk(pool); c.dk.a.push(w1); pool = pool.filter(function(x){ return x !== w1; }); c.dk.a.push(pk(pool));
    B.sichern(); return c;
  };
  B.herkunftMerkmale = function(c){
    var o = [];
    (c.abst || []).forEach(function(id){ var a = DHA.ab[id]; if(!a || !a.merk) return; (Array.isArray(a.merk) ? a.merk : [a.merk]).forEach(function(m){ o.push(m.n + ": " + B.rein(m.t)); }); });
    var g = DHA.ge[c.gem]; if(g && g.merk) o.push(g.merk.n + ": " + B.rein(g.merk.t));
    return c.mix ? "" : o.join("\n");
  };

  /* Beispielcharakter (Buch, Erschaffungsbeispiel) und je Klasse eine Vorlage aus Startausrüstung und Buchangaben */
  B.vorlagen = function(){
    var o = [], b = DHA.bsp && DHA.bsp.bogen;
    if(b) o.push({g: "Beispielcharakter aus dem Buch", t: b.name + " – " + b.klasse, i: b.herkunft + " · " + b.unter + "\n" + b.attr.map(function(a){ return a[0] + " " + a[1]; }).join(", "), v: "bsp"});
    B.klassen().forEach(function(k){ var K = B.KL(k[0]); o.push({g: "Klassenvorlage (Startausrüstung)", t: k[1], i: K.ein + "\n\nStartausrüstung: " + B.startInv(K).join(" · "), v: k[0]}); });
    return o;
  };
  B.vorlage = function(v){
    var c = B.neu();
    if(v === "bsp"){
      var b = DHA.bsp.bogen, kid = B.klassen().filter(function(k){ return k[1] === b.klasse; })[0][0], K = B.KL(kid);
      B.setzeKlasse(c, kid); var u = K.unter.filter(function(x){ return x.name === b.unter; })[0]; if(u) B.setzeUnter(c, u.id);
      c.name = b.name; c.pron = b.pron; c.abst = ["elf"]; c.gem = "wissensgeborene"; c.ov.herk = b.herkunft; c.stufe = String(b.stufe);
      var al = {"Beweglichkeit": "ag", "Stärke": "st", "Finesse": "fi", "Instinkt": "in", "Präsenz": "pr", "Wissen": "wi"};
      b.attr.forEach(function(a){ c.att[al[a[0]]] = a[1].replace("−", "−"); });
      var w = B.waffe(b.waffe[0]); if(w) B.setzeWaffe(c, "p", w); else { c.wp.n = b.waffe[0]; c.wp.tr = b.waffe[1]; c.wp.dm = b.waffe[2]; }
      var r = B.ruestung(b.rue[0]); if(r) B.setzeRuestung(c, r);
      c.erf[0] = {t: b.erf[0][0], w: b.erf[0][1]}; c.erf[1] = {t: b.erf[1][0], w: b.erf[1][1]};
      c.inv = b.inv.slice(0, 5);
      c.ho = b.hoffnung; c.gh = 1; c.hm = B.herkunftMerkmale(c);
    } else {
      var K2 = B.KL(v); B.setzeKlasse(c, v); c.inv = B.startInv(K2).slice(0, 5); c.gh = 1; c.ho = 2;
      if(v === "zauberer"){
        c.att = {ag: "0", st: "−1", fi: "+1", in: "+2", pr: "+1", wi: "0"};
        var w2 = B.waffe("Doppelstab"), r2 = B.ruestung("Gambeson-Rüstung"); if(w2) B.setzeWaffe(c, "p", w2); if(r2) B.setzeRuestung(c, r2);
      }
    }
    return c;
  };
})();
