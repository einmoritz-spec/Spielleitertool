/* Cosmere · Stormlight – Leitstand „Der erste Schritt“ (The First Step).
   Entscheidungsbaum aus Karten; jede Wahl trägt Striche und Boni beim aktiven Spieler ein.
   Daten: js/data/fs/*.js (FS.reg). Spielstand: localStorage "cosFS1". */
"use strict";
window.FS = (function(){
  var FS = {D:{}};
  /* ---------- Bausteine für die Daten ---------- */
  FS.q = function(id, q, o){ return {k:"q", id:id, q:q, o:o}; };
  FS.o = function(t, fx, then, note, key){ return {t:t, fx:fx || [], then:then || null, note:note || "", key:key || ""}; };
  FS.T = function(id, skill, dc, okX, okFx, failX, failFx){ return {k:"t", id:id, skill:skill, dc:dc, ok:{x:okX || "", fx:okFx || []}, fail:{x:failX || "", fx:failFx || []}}; };
  FS.vl = function(x){ return {k:"vl", x:x}; };
  FS.p = function(x){ return {k:"p", x:x}; };
  FS.fxc = function(id, fx){ return {k:"fx", id:id, fx:fx}; };
  FS.npc = function(id){ return {k:"npc", id:id}; };
  FS.ende = function(x){ return {k:"end", x:x}; };
  FS.ref = function(id){ return {k:"ref", id:id}; };
  FS.reg = function(key, o){ FS.D[key] = o; };

  /* ---------- Stammdaten ---------- */
  var ATTR = ["Strength","Speed","Intellect","Willpower","Awareness","Presence"];
  var ATK = {Strength:"STR", Speed:"SPD", Intellect:"INT", Willpower:"WIL", Awareness:"AWA", Presence:"PRE"};
  var SKILLS = [["Agility","Speed"],["Athletics","Strength"],["Heavy Weaponry","Strength"],["Light Weaponry","Speed"],["Stealth","Speed"],["Thievery","Speed"],
    ["Crafting","Intellect"],["Deduction","Intellect"],["Discipline","Willpower"],["Intimidation","Willpower"],["Lore","Intellect"],["Medicine","Intellect"],
    ["Deception","Presence"],["Insight","Awareness"],["Leadership","Presence"],["Perception","Awareness"],["Persuasion","Presence"],["Survival","Awareness"]];
  var PATHS = [
    ["Agent","Ein talentierter Operative, der Probleme mit scharfem Verstand oder geschickter Hand löst.","Insight","Opportunist: Wirf den Plot-Würfel einmal pro Runde neu."],
    ["Envoy","Ein einfühlsamer Unterhändler, der andere geschickt beeinflusst.","Discipline","Rousing Presence: Mache einen Verbündeten Determined."],
    ["Hunter","Ein geschickter Scharfschütze und Naturkundiger, der Probleme aufspürt und beseitigt.","Perception","Seek Quarry: Wähle einen Charakter zur Verfolgung und erhalte einen Vorteil gegen ihn."],
    ["Leader","Ein besonnener Kommandant, der andere anleitet, ihr Bestes zu geben.","Leadership","Decisive Command: Addiere einen W4 „Befehlswürfel“ zu den Proben eines Verbündeten."],
    ["Scholar","Ein gewandter Denker, der beim Planen und Bauen glänzt.","Lore","Erudition: Erhalte Bonus-Fertigkeitsränge, die du neu verteilen kannst."],
    ["Warrior","Ein Kämpfer, der sich auf Können, rohe Kraft oder unbeugsamen Willen verlässt.","Athletics","Vigilant Stance: Erhalte eine Kampfhaltung, die dich reaktionsschneller und flexibler macht."]
  ];
  var IDEALS = [
    ["Freedom","Freiheit","Willshapers","Lightspren","Suche Freiheit und Wahlfreiheit für alle Völker."],
    ["Justice","Gerechtigkeit","Skybreakers","Highspren","Setze das Gesetz durch und strebe nach Gerechtigkeit."],
    ["Potential","Potenzial","Elsecallers","Inkspren","Strebe danach, dein wahres Potenzial zu erreichen."],
    ["Protection","Schutz","Windrunners","Honorspren","Schütze die Unschuldigen und Wehrlosen."],
    ["Remembrance","Erinnerung","Edgedancers","Cultivationspren","Erinnere dich an jene, die andere vergessen, und diene ihnen."],
    ["Secrecy","Geheimhaltung","Lightweavers","Liespren","Trenne Wahrheit von Lügen."],
    ["SelfMastery","Selbstbeherrschung","Dustbringers","Ashspren","Große Macht verlangt strenge Disziplin."],
    ["Tenacity","Beharrlichkeit","Stonewards","Peakspren","Sei die Stütze, auf die sich andere verlassen können."],
    ["Truth","Wahrheit","Truthwatchers","Mistspren","Suche nach grundlegender Wahrheit und teile sie."]
  ];
  var ID = {}; IDEALS.forEach(function(i){ ID[i[0]] = i; });
  FS.PATHS = PATHS; FS.IDEALS = IDEALS; FS.SKILLS = SKILLS; FS.ATTR = ATTR;

  /* ---------- Spielstand ---------- */
  var KEY = "cosFS1", S;
  function fresh(){ return {n:4, names:["","","","","",""], act:0, ch:{}, pick:{}, man:{}, show:{}}; }
  function load(){ try{ S = JSON.parse(localStorage.getItem(KEY)) || fresh(); }catch(e){ S = fresh(); } ["ch","pick","man","show"].forEach(function(k){ S[k] = S[k] || {}; }); }
  function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} }
  load();
  FS.S = function(){ return S; };
  function redraw(){ save(); render(); }
  function nm(i){ return S.names[i] || ("Spieler " + (i + 1)); }

  /* ---------- Baum durchlaufen ---------- */
  function scene(set, id){ var d = FS.D[set]; return d && d.szenen[id] || []; }
  function isGrp(set, id){ return !!(FS.D[set].grp && FS.D[set].grp.indexOf(id) >= 0); }
  function key(c, p, grp){ return c.id + "@" + (grp && c.k !== "t" ? "*" : p); }
  /* walk: ruft cb(card, key, grp) für jede erreichte Karte; steigt in gewählte Optionen ab */
  function walk(set, cards, p, grp, cb){
    cards.forEach(function(c){
      if(c.k === "ref"){ walk(set, scene(set, c.id), p, grp || isGrp(set, c.id), cb); return; }
      var k = c.id ? key(c, p, grp) : "";
      cb(c, k, grp);
      if(c.k === "q"){ var v = S.ch[k]; if(v && v.o != null && c.o[v.o] && c.o[v.o].then) walk(set, c.o[v.o].then, p, grp, cb); }
      else if(c.k === "t"){ /* Folgekarten stehen im Elternfeld then */ }
    });
  }
  var SETS = ["teil1","teil2","teil3"];
  function tokens(){ /* Rückgabe: je Spieler Liste {tok, pickKey, grp, src} */
    var out = [];
    for(var p = 0; p < S.n; p++){
      var L = []; out.push(L);
      SETS.forEach(function(set){
        var D = FS.D[set]; if(!D) return;
        walk(set, D.tree || [], p, false, function(c, k, grp){
          function add(fx, base, src){ (fx || []).forEach(function(t, i){ L.push({t:t, pk:base + "#" + i, grp:grp, src:src + "." + i}); }); }
          if(c.k === "fx") add(c.fx, k, k);
          else if(c.k === "q"){ var v = S.ch[k]; if(v && v.o != null && c.o[v.o]) add(c.o[v.o].fx, k, k); }
          else if(c.k === "t"){ var r = S.ch[k]; if(r && r.r) add(c[r.r].fx, k + ":" + r.r, k + ":" + r.r); }
          else if(c.k === "en"){ ((S.ch["en@" + p] || {}).l || []).forEach(function(at, i){ var ap = enAp(at); if(!ap) return; [ap[0] ? "P:" + ap[0] : "", ap[1] ? "I:" + ap[1] : ""].forEach(function(t, j){ if(t) L.push({t:t, pk:"en@" + p + "." + i + "#" + j, grp:false, src:"en@" + p + "." + i + "." + j}); }); }); }
        });
      });
    }
    return out;
  }
  function parse(t){
    if(typeof t === "object") return t.e != null ? {k:"E", v:t.e} : t.x != null ? {k:"X", v:t.x} : t.g != null ? {k:"G", v:t.g} : t.m != null ? {k:"M", v:t.m} : t.z != null ? {k:"Z", v:t.z} : {k:"?", v:""};
    var a = t.split(":"), k = a[0];
    if(k === "P" || k === "I") return {k:k, v:a[1]};
    if(k === "A"){ var neg = a[1][0] === "-"; return {k:"A", v:neg ? a[1].slice(1) : a[1], neg:neg}; }
    if(k === "S") return {k:"S", v:a[1], n:parseInt(a[2], 10)};
    if(k === "R") return {k:"R", n:parseInt(a[1], 10)};
    return {k:"?", v:t};
  }
  function resolved(tk, pk){ var o = tk.v && String(tk.v).split("|"); if(o && o.length > 1) return S.pick[pk] && o.indexOf(S.pick[pk]) >= 0 ? S.pick[pk] : null; return tk.v; }

  /* Endeavor */
  function enCard(){ var D = FS.D.teil2, r = null; if(D) D.tree.forEach(function(c){ if(c.k === "en") r = c; }); return r; }
  var EN = {g:[
    ["Überlebende sammeln",[["Befehle erteilen","Leadership","Leader","Potential"],["Überzeugen","Persuasion","Envoy","Freedom"],["Unter verhohlener Drohung zwingen","Intimidation","Warrior","Justice"]],1],
    ["Vorräte plündern",[["Brauchbare Rüstung und Waffen finden","Light Weaponry oder Heavy Weaponry","Warrior","Protection"],["Nahrung und Wasser finden","Survival","Hunter","SelfMastery"],["Unterschlupf bauen","Crafting","Leader","Tenacity"]],0],
    ["Verwundete heilen",[["Medizinisch versorgen","Medicine","Scholar","Remembrance"],["Mit ruhiger Hand behandeln","Discipline","Warrior","Truth"],["Seelische Wunden erkennen","Insight","Envoy","Secrecy"]],0],
    ["Feinde auskundschaften",[["Die Schluchtwand erklimmen","Athletics","Warrior","Freedom"],["Vorsichtig schleichen","Stealth","Agent","Secrecy"],["Mit scharfem Blick Annäherndes erspähen","Perception","Hunter","Justice"]],1]
  ]};
  function enAp(at){ if(at.a === "x") return [at.pa || "", at.id || ""]; var a = String(at.a).split("."); var g = EN.g[a[0]]; var r = g && g[1][a[1]]; return r ? [r[2], r[3]] : null; }
  function enSeq(){ var ok = 0, fail = 0, res = null, mx = 0, i, j; for(i = 0; i < S.n; i++) mx = Math.max(mx, ((S.ch["en@" + i] || {}).l || []).length);
    for(j = 0; j < mx && !res; j++) for(i = 0; i < S.n && !res; i++){ var at = ((S.ch["en@" + i] || {}).l || [])[j]; if(!at || !at.r) continue; if(at.r === "ok") ok++; else fail++; if(ok >= 6) res = "ok"; else if(fail >= 4) res = "fail"; }
    return {ok:ok, fail:fail, res:res}; }

  /* Gesamtauswertung */
  function tally(){
    var T = tokens(), res = {}, R = {n:0}, seen = {}, pl = [];
    for(var p = 0; p < S.n; p++){
      var s = {paths:{}, ideals:{}, attr:{}, skills:{}, equip:[], exps:[], goals:[], marks:[], notes:[], open:0};
      ATTR.forEach(function(a){ s.attr[a] = 1; });
      T[p].forEach(function(e){
        var tk = parse(e.t);
        if(tk.k === "P"){ s.paths[tk.v] = (s.paths[tk.v] || 0) + 1; }
        else if(tk.k === "I"){ s.ideals[tk.v] = (s.ideals[tk.v] || 0) + 1; }
        else if(tk.k === "A"){ var v = resolved(tk, e.pk); if(v) s.attr[v] += tk.neg ? -1 : 1; else s.open++; }
        else if(tk.k === "S"){ var v2 = resolved(tk, e.pk); if(v2) s.skills[v2] = (s.skills[v2] || 0) + tk.n; else s.open++; }
        else if(tk.k === "R"){ if(e.grp){ if(seen[e.src]) return; seen[e.src] = 1; } R.n += tk.n; }
        else if(tk.k === "E") s.equip.push(tk.v);
        else if(tk.k === "X") s.exps.push(tk.v);
        else if(tk.k === "G") s.goals.push(tk.v);
        else if(tk.k === "M") s.marks.push(tk.v);
        else if(tk.k === "Z") s.notes.push(tk.v);
      });
      pl.push(s);
    }
    var E = enSeq(); pl.forEach(function(s2){ s2.cond = []; if(E.res === "ok"){ s2.cond.push("Determined"); s2.exps.push("Expertise nach Wahl (Anhang C)"); } else if(E.res === "fail") s2.cond.push("Exhausted [−1]"); });
    if(E.res === "ok") R.n += S.n; else if(E.res === "fail") R.n -= S.n;
    var man = 0; Object.keys(S.man).forEach(function(k){ man += S.man[k] || 0; });
    return {pl:pl, res:Math.max(0, S.n + R.n + man), resTok:R.n, man:man};
  }
  FS.tally = tally;

  /* ---------- Darstellung: Marken ---------- */
  function esc2(s){ return esc(s); }
  function chip(tk, pk, interact){
    var c = "";
    if(tk.k === "P") c = '<span class="fc fp">Pfad <b>' + tk.v + "</b></span>";
    else if(tk.k === "I") c = '<span class="fc fi">Ideal <b>' + esc(ID[tk.v][1]) + "</b></span>";
    else if(tk.k === "A" || tk.k === "S"){
      var o = String(tk.v).split("|"), sign = tk.k === "A" ? (tk.neg ? "−1" : "+1") : "+" + tk.n, lab = tk.k === "A" ? "Attribut" : "Fertigkeit", cl = tk.k === "A" ? "fca" : "fcs", ch = S.pick[pk];
      if(o.length > 1){
        c = '<span class="fc ' + cl + '">' + lab + " " + sign + " " + o.map(function(x){
          return interact ? '<button class="fpk' + (ch === x ? " on" : "") + '" onclick="event.stopPropagation();FS.pick(\'' + pk + "','" + x + "')\">" + esc(x) + "</button>" : "<b>" + esc(x) + "</b>";
        }).join(interact ? "" : " / ") + "</span>";
      }else c = '<span class="fc ' + cl + '">' + lab + " " + sign + " <b>" + esc(tk.v) + "</b></span>";
    }
    else if(tk.k === "R") c = '<span class="fc fr">Ressourcen <b>' + (tk.n > 0 ? "+" : "−") + Math.abs(tk.n) + "</b></span>";
    else if(tk.k === "E") c = '<span class="fc fe">Ausrüstung <b>' + esc(tk.v) + "</b></span>";
    else if(tk.k === "X") c = '<span class="fc fx">Expertise <b>' + esc(tk.v) + "</b></span>";
    else if(tk.k === "G") c = '<span class="fc fg">Ziel <b>' + esc(tk.v) + "</b></span>";
    else if(tk.k === "Z") c = '<span class="fc fx">Wahl <b>' + esc(tk.v) + "</b></span>";
    else if(tk.k === "M") c = '<span class="fc fm">Marks <b>' + esc(tk.v) + "</b></span>";
    return c;
  }
  function chips(fx, base, interact){
    if(!fx || !fx.length) return "";
    return '<span class="fchs">' + fx.filter(function(t){ return !(typeof t === "string" && t === "R:0"); }).map(function(t, i){ return chip(parse(t), base + "#" + i, interact); }).join("") + "</span>";
  }
  function pt(s){ return kapInl(s).replace(/\n\n/g, "<br><br>").replace(/\n/g, "<br>"); }

  /* ---------- Darstellung: Karten ---------- */
  function cards(set, cs, p, grp){
    return cs.map(function(c){ return card(set, c, p, grp); }).join("");
  }
  function others(p, root){ var L = []; for(var i = 0; i < S.n; i++){ var v = S.ch["w1@" + i]; if(v && v.o === root) L.push(i); } return L; }
  function card(set, c, p, grp){
    var D = FS.D[set], k = c.id ? key(c, p, grp) : "";
    switch(c.k){
      case "h": return '<h3 class="fh3">' + esc(c.x) + "</h3>";
      case "b": return '<div class="ktext fs-text">' + kapBl(c.b) + "</div>";
      case "en": return encard(p);
      case "ausr": return ausr();
      case "enr": return enres();
      case "p": return '<p class="fpa">' + pt(c.x) + "</p>";
      case "vl": return '<blockquote class="kvl fvl">' + pt(c.x) + "</blockquote>";
      case "end": return '<div class="fend">' + esc(c.x) + "</div>";
      case "npc": var n = D.npcs[c.id]; return '<div class="fnpc">' + (n.img ? '<img src="img/' + n.img + '.webp" alt="">' : "") + '<div><h5>Rollenspiel · ' + esc(n.n) + "</h5><p><b>Eigenschaften:</b> " + esc(n.merk) + "</p><p><b>Ziel:</b> " + esc(n.ziel) + "</p><p><b>Aussehen:</b> " + esc(n.aus) + "</p>" + n.b.map(function(x){ return "<p>" + esc(x) + "</p>"; }).join("") + "</div></div>";
      case "ref": var gg = grp || isGrp(set, c.id), sc = scene(set, c.id), h = "";
        if(isGrp(set, c.id) && !grp){ var W = others(p, 3); h += '<div class="fgrp">Gruppenszene · ' + W.map(function(i){ return '<span class="fpn">' + esc(nm(i)) + "</span>"; }).join("") + "</div>"; }
        return h + cards(set, sc, p, gg);
      case "fx": return '<div class="ffx"><span class="fxl">Mechanik · ' + esc(nm(p)) + "</span>" + chips(c.fx, k, true) + "</div>";
      case "q": return qcard(set, c, p, grp, k);
      case "t": return tcard(set, c, p, grp, k);
    }
    return "";
  }
  function qcard(set, c, p, grp, k){
    var v = S.ch[k], sel = v && v.o != null ? v.o : null;
    return '<div class="fq"><div class="fqh">' + pt(c.q) + '</div><div class="fqo">' + c.o.map(function(o, i){
      var on = sel === i, h = '<div class="fo' + (on ? " on" : sel != null ? " dim" : "") + '"><button class="fob" onclick="FS.opt(\'' + k + "'," + i + ')"><span class="fot">' + (o.key && o.t.indexOf(o.key + " ") !== 0 && o.t.indexOf(o.key + "·") !== 0 ? '<em class="fk">' + esc(o.key) + "</em>" : "") + pt(o.t) + "</span></button>" + chips(o.fx, k, on) + "</div>";
      if(on){ if(o.note) h += '<p class="fnote">' + pt(o.note) + "</p>"; if(o.then) h += '<div class="fth">' + cards(set, o.then, p, grp) + "</div>"; }
      return h;
    }).join("") + "</div></div>";
  }
  function tcard(set, c, p, grp, k){
    var h = '<div class="ft"><div class="fth2"><span class="fsk">Probe · ' + esc(c.skill) + '</span><span class="fdc">SG ' + c.dc + "</span></div>";
    function res(pp){
      var kk = c.id + "@" + pp, r = S.ch[kk] && S.ch[kk].r;
      return '<span class="fres">' + (grp ? '<span class="fpn">' + esc(nm(pp)) + "</span>" : "") +
        '<button class="fok' + (r === "ok" ? " on" : "") + '" onclick="FS.res(\'' + kk + "','ok')\">Erfolg</button>" +
        '<button class="ffl' + (r === "fail" ? " on" : "") + '" onclick="FS.res(\'' + kk + "','fail')\">Misserfolg</button></span>";
    }
    if(grp){ others(p, 3).forEach(function(i){ h += res(i); }); } else h += res(p);
    var any = null; (grp ? others(p, 3) : [p]).forEach(function(i){ var r = S.ch[c.id + "@" + i]; if(r && r.r === "ok") any = "ok"; else if(r && r.r === "fail" && !any) any = "fail"; });
    if(any){ var R = c[any]; h += '<div class="fresl ' + any + '">' + (R.x ? "<p>" + pt(R.x) + "</p>" : "") + (grp ? "" : chips(R.fx, c.id + "@" + p + ":" + any, true)) + (grp ? groupChips(c, others(p, 3)) : "") + "</div>"; }
    return h + "</div>";
  }
  function encard(p){
    var E = enSeq(), L = (S.ch["en@" + p] || {}).l || [], h = '<div class="fen"><div class="fenh"><span>Überlebens-Endeavor</span><b>' + E.ok + ' Erfolge · ' + E.fail + ' Fehlschläge</b><small>6 Erfolge vor 4 Fehlschlägen</small></div>';
    h += '<div class="fenl"><div class="fwer">Beiträge von <b>' + esc(nm(p)) + "</b></div>";
    L.forEach(function(at, i){
      var ap = enAp(at), nmx = at.a === "x" ? "Eigener Ansatz" : (function(){ var a = String(at.a).split("."); return EN.g[a[0]][1][a[1]][0] + " · " + EN.g[a[0]][1][a[1]][1]; })();
      h += '<div class="fea"><span class="fet">' + esc(nmx) + "</span>" + (at.a === "x" ? enSel(p, i, at) : '<span class="fchs"><span class="fc fp">Pfad <b>' + ap[0] + '</b></span><span class="fc fi">Ideal <b>' + esc(ID[ap[1]][1]) + "</b></span></span>") +
        '<button class="fok' + (at.r === "ok" ? " on" : "") + '" onclick="FS.enRes(' + p + "," + i + ',\'ok\')">Erfolg</button><button class="ffl' + (at.r === "fail" ? " on" : "") + '" onclick="FS.enRes(' + p + "," + i + ',\'fail\')">Misserfolg</button><button class="fdel" title="Entfernen" onclick="FS.enDel(' + p + "," + i + ')">×</button></div>';
    });
    h += '<div class="feg">' + EN.g.map(function(g, gi){ return '<div class="feg1"><em>' + esc(g[0]) + (g[2] ? " · Einsatz erhöhen" : "") + "</em>" + g[1].map(function(a, ai){ return '<button onclick="FS.enAdd(' + p + ",'" + gi + "." + ai + "')\">" + esc(a[0]) + "<small>" + esc(a[1]) + " · SG 12</small></button>"; }).join("") + "</div>"; }).join("") + '<div class="feg1"><em>Andere Vorgehensweise</em><button onclick="FS.enAdd(' + p + ",'x')\">Eigener Ansatz<small>SG 12 · Pfad und Ideal wählen</small></button></div></div></div></div>";
    return h;
  }
  function enSel(p, i, at){
    return '<span class="fchs"><select onchange="FS.enOth(' + p + "," + i + ',\'pa\',this.value)"><option value="">Pfad</option>' + PATHS.map(function(x){ return '<option' + (at.pa === x[0] ? " selected" : "") + ">" + x[0] + "</option>"; }).join("") + '</select><select onchange="FS.enOth(' + p + "," + i + ',\'id\',this.value)"><option value="">Ideal</option>' + IDEALS.map(function(x){ return '<option value="' + x[0] + '"' + (at.id === x[0] ? " selected" : "") + ">" + esc(x[1]) + "</option>"; }).join("") + "</select></span>";
  }
  function ausr(){
    var Y = tally(), r = Y.res, row = r <= 0 ? [5,3,0] : r <= 3 ? [6,4,1] : r <= 6 ? [8,5,1] : r <= 9 ? [10,6,2] : [12,7,3];
    return '<div class="fausr"><div class="fr1"><em>Ressourcen der Gruppe</em><b>' + r + '</b></div><div class="fr1"><em>Gewöhnlich · W20</em><b>' + row[0] + '×</b></div><div class="fr1"><em>Ungewöhnlich · W12</em><b>' + row[1] + '×</b></div><div class="fr1"><em>Selten · W8</em><b>' + row[2] + "×</b></div></div>";
  }
  function enres(){
    var E = enSeq();
    return '<div class="fenr ' + (E.res || "") + '"><div class="fenrh">Ausgang des Endeavors: ' + (E.res === "ok" ? "Geschafft" : E.res === "fail" ? "Misslungen" : "offen · " + E.ok + " : " + E.fail) + "</div>" +
      (E.res === "ok" ? "<p>Die Charaktere überleben die Nacht und erwachen mit neuer Hoffnung. Jeder SC erhält den Zustand <b>Determined</b> und wählt eine Expertise aus Anhang C. Die Gruppe erhält Ressourcen +1 für jeden SC.</p><p class=\"fsm\">Determined: Scheitert eine Probe, während du Determined bist, kannst du dem Ergebnis eine Opportunity hinzufügen. Danach entfällt der Zustand.</p>" :
       E.res === "fail" ? "<p>Die Charaktere überleben die Nacht, doch mehrere Überlebende erliegen ihren Wunden, und andere haben die Gruppe mit wertvollen Vorräten verlassen. Die Gruppe verliert Ressourcen −1 für jeden SC. Durch die schlechten Schlafbedingungen erhält außerdem jeder Charakter den Zustand <b>Exhausted [−1]</b>.</p><p class=\"fsm\">Exhausted: Solange du erschöpft bist, ziehst du die Zahl in den Klammern von jeder Probe ab. Nach der nächsten vollen Nacht Schlaf sinkt der Malus um 1.</p>" : "") + "</div>";
  }
  function groupChips(c, W){
    return W.map(function(i){ var r = S.ch[c.id + "@" + i]; if(!r || !r.r) return ""; var fx = c[r.r].fx; return fx.length ? '<div class="fgl"><span class="fpn">' + esc(nm(i)) + "</span>" + chips(fx, c.id + "@" + i + ":" + r.r, true) + "</div>" : ""; }).join("");
  }

  /* ---------- Aktionen ---------- */
  FS.opt = function(k, i){ var v = S.ch[k]; if(v && v.o === i) delete S.ch[k]; else S.ch[k] = {o:i}; redraw(); };
  FS.res = function(k, r){ var v = S.ch[k]; if(v && v.r === r) delete S.ch[k]; else S.ch[k] = {r:r}; redraw(); };
  FS.pick = function(pk, x){ if(S.pick[pk] === x) delete S.pick[pk]; else S.pick[pk] = x; redraw(); };
  FS.enAdd = function(p, a){ var k = "en@" + p, v = S.ch[k] = S.ch[k] || {l:[]}; v.l.push({a:a}); redraw(); };
  FS.enRes = function(p, i, r){ var at = S.ch["en@" + p].l[i]; at.r = at.r === r ? "" : r; redraw(); };
  FS.enDel = function(p, i){ S.ch["en@" + p].l.splice(i, 1); redraw(); };
  FS.enOth = function(p, i, f, v){ S.ch["en@" + p].l[i][f] = v; redraw(); };
  FS.act = function(i){ S.act = i; redraw(); };
  FS.nm = function(i, t){ S.names[i] = (t || "").replace(/\s+/g, " ").trim().slice(0, 22); save(); };
  FS.n = function(d){ S.n = Math.max(1, Math.min(6, S.n + d)); if(S.act >= S.n) S.act = S.n - 1; redraw(); };
  FS.man = function(k, d){ S.man[k] = (S.man[k] || 0) + d; redraw(); };
  FS.reset = function(){ if(!confirm("Alle Eingaben dieses Leitstands löschen?")) return; var n = S.names, c = S.n; S = fresh(); S.names = n; S.n = c; redraw(); };
  FS.zeig = function(k){ S.show[k] = !S.show[k]; redraw(); };

  /* ---------- Spielerleiste ---------- */
  function bar(){
    var h = '<div class="fsbar"><div class="fsp">';
    for(var i = 0; i < S.n; i++){
      var on = i === S.act;
      h += '<div class="fpc' + (on ? " on" : "") + '" onclick="FS.act(' + i + ')"><i>' + (i + 1) + '</i><span' + (on ? ' contenteditable="true" spellcheck="false" onclick="event.stopPropagation()" onkeydown="if(event.key===\'Enter\'){event.preventDefault();this.blur()}" onblur="FS.nm(' + i + ',this.textContent)"' : "") + ' data-ph="Spieler ' + (i + 1) + '">' + esc(S.names[i]) + "</span></div>";
    }
    h += '</div><div class="fsx"><button title="Spieler entfernen" onclick="FS.n(-1)">−</button><button title="Spieler hinzufügen" onclick="FS.n(1)">+</button><button title="Leitstand zurücksetzen" onclick="FS.reset()">↺</button></div></div>';
    return h;
  }

  /* ---------- Reiter ---------- */
  function kopf(t, A, i){
    return '<div class="kkopf"><div><h1>' + esc(t[0].replace(/^[^·]*· /, "")) + '</h1><div class="en">' + esc(t[1]) + " · " + esc(A.en) + "</div></div>" + pgl(A.buch, t[2]) + "</div>";
  }
  function spielfeld(set, p){
    var D = FS.D[set];
    if(!D) return '<div class="kbox"><p>Dieser Teil folgt.</p></div>';
    return '<div class="fbuehne"><div class="fwer">Aktiv: <b>' + esc(nm(p)) + "</b></div>" + cards(set, D.tree, p, false) + "</div>";
  }
  FS.view = function(set, A, i){
    var t = A.teile[i], h = kopf(t, A, i), D;
    if(i === 0){ D = FS.D.einf; h += D ? '<div class="kap ohne"><div class="ktext fs-text">' + kapBl(D.b) + "</div></div>" : ""; }
    else if(i >= 1 && i <= 3){
      var kk = "teil" + i; D = FS.D[kk];
      h += bar();
      if(D && D.head) h += '<div class="fkopf"><div class="ktext fs-text">' + kapBl(D.head) + "</div></div>";
      h += spielfeld(kk, S.act);
      if(D && D.foot) h += '<div class="ktext fs-text">' + kapBl(D.foot) + "</div>";
    }
    else if(i === 4){ D = FS.D.anh; h += D ? '<div class="kap ohne"><div class="ktext fs-text">' + kapBl(D.b) + "</div></div>" : ""; }
    else h += bar() + bogen();
    return {html:'<div class="fs">' + h + "</div>", unter:aUnter(set, A, i)};
  };

  /* ---------- Bogen und Auswertung ---------- */
  function top(map, ids){ var m = 0, L = []; ids.forEach(function(x){ var v = map[x] || 0; if(v > m){ m = v; L = [x]; } else if(v === m && v > 0) L.push(x); }); return {m:m, L:L}; }
  function pips(n, cls){ var h = ""; for(var i = 0; i < n; i++) h += "<i></i>"; return '<span class="pips ' + (cls || "") + '">' + (n ? h : "·") + "</span>"; }
  function bogen(){
    var Y = tally(), h = "", i, j;
    var pids = PATHS.map(function(x){ return x[0]; }), iids = IDEALS.map(function(x){ return x[0]; });
    h += '<div class="ftw"><table class="ftb"><thead><tr><th>Heroische Pfade</th>';
    for(i = 0; i < S.n; i++) h += "<th>" + esc(nm(i)) + "</th>"; h += "</tr></thead><tbody>";
    var tp = Y.pl.map(function(s){ return top(s.paths, pids); }), ti = Y.pl.map(function(s){ return top(s.ideals, iids); });
    PATHS.forEach(function(P){ h += "<tr><th>" + P[0] + "</th>"; for(j = 0; j < S.n; j++){ var n = Y.pl[j].paths[P[0]] || 0; h += '<td class="' + (tp[j].L.indexOf(P[0]) >= 0 ? "max" : "") + '">' + pips(n) + "</td>"; } h += "</tr>"; });
    h += '</tbody><thead><tr><th>Ideale</th>' + Array(S.n + 1).join("<th></th>") + "</tr></thead><tbody>";
    IDEALS.forEach(function(I){ h += "<tr><th>" + esc(I[1]) + " <small>" + I[2] + "</small></th>"; for(j = 0; j < S.n; j++){ var n2 = Y.pl[j].ideals[I[0]] || 0; h += '<td class="' + (ti[j].L.indexOf(I[0]) >= 0 ? "max" : "") + '">' + pips(n2) + "</td>"; } h += "</tr>"; });
    h += "</tbody></table></div>";
    h += '<div class="fres2"><div class="fr1"><em>Ressourcen</em><b>' + Y.res + '</b><small>Start ' + S.n + " · Eintragungen " + (Y.resTok + Y.man >= 0 ? "+" : "") + (Y.resTok + Y.man) + '</small><span class="fadj"><button onclick="FS.man(\'adj\',-1)">−</button><button onclick="FS.man(\'adj\',1)">+</button></span></div>';
    var en = enSeq();
    h += '<div class="fr1"><em>Die Nacht überleben</em><b>' + en.ok + " : " + en.fail + "</b><small>6 Erfolge vor 4 Fehlschlägen</small></div></div>";
    /* Auswertung je Spieler */
    h += '<h2 class="fh2">Auswertung</h2><div class="fauw">';
    for(i = 0; i < S.n; i++){
      var s = Y.pl[i], on = S.show["a" + i], pp = tp[i], ii = ti[i];
      h += '<div class="fa' + (on ? " on" : "") + '"><div class="fah"><i>' + (i + 1) + "</i><b>" + esc(nm(i)) + '</b><button onclick="FS.zeig(\'a' + i + "')\">" + (on ? "Verbergen" : "Enthüllen") + "</button></div>";
      if(on){
        h += '<div class="fab"><div><em>Wahrscheinlicher heroischer Pfad</em><b>' + (pp.L.length ? pp.L.join(" · ") : "—") + "</b>" + (pp.L.length ? "<p>" + pp.L.map(function(x){ return esc(PATHS.filter(function(P){ return P[0] === x; })[0][1]); }).join(" ") + "</p>" : "") + "</div>" +
          "<div><em>Radiantenorden</em><b>" + (ii.L.length ? ii.L.map(function(x){ return ID[x][2]; }).join(" · ") : "—") + "</b>" + (ii.L.length ? "<p>" + ii.L.map(function(x){ return esc(ID[x][1]) + " – " + esc(ID[x][4]) + " (" + ID[x][3] + ")"; }).join("<br>") + "</p>" : "") + "</div></div>";
      }
      h += "</div>";
    }
    h += "</div>";
    /* Charakterblätter */
    h += '<h2 class="fh2">Charaktere</h2><div class="fcg">';
    for(i = 0; i < S.n; i++) h += figur(i, Y.pl[i]);
    h += "</div>";
    return h;
  }
  function endeavor(){ var ok = 0, fail = 0; for(var i = 0; i < S.n; i++){ var L = S.ch["end@" + i]; (L && L.l || []).forEach(function(x){ if(x.r === "ok") ok++; else if(x.r === "fail") fail++; }); } return {ok:ok, fail:fail}; }
  function figur(i, s){
    var h = '<div class="fch"><div class="fchh"><i>' + (i + 1) + "</i><b>" + esc(nm(i)) + "</b></div><div class=\"fat\">";
    ATTR.forEach(function(a){ h += '<span><em>' + ATK[a] + "</em><b>" + Math.max(0, Math.min(3, s.attr[a])) + (s.attr[a] > 3 ? "*" : "") + "</b></span>"; });
    h += "</div>";
    var sk = SKILLS.filter(function(x){ return s.skills[x[0]]; }).map(function(x){ var r = Math.min(2, s.skills[x[0]]), m = Math.max(0, Math.min(3, s.attr[x[1]])) + r; return esc(x[0]) + " <b>+" + m + "</b> <small>(" + r + " Rang" + (r > 1 ? "e" : "") + ")</small>"; });
    h += '<dl class="fdl"><dt>Fertigkeiten</dt><dd>' + (sk.length ? sk.join(" · ") : "—") + "</dd>";
    var a = function(n){ return Math.max(0, Math.min(3, s.attr[n])); }, d = [["Defense körperlich", 10 + a("Strength") + a("Speed")], ["Defense kognitiv", 10 + a("Intellect") + a("Willpower")], ["Defense spirituell", 10 + a("Awareness") + a("Presence")], ["Gesundheit", 10 + a("Strength")], ["Fokus", 2 + a("Willpower")], ["Bewegung", [20, 25, 25, 30][a("Speed")] + " Fuß"]];
    h += '<dt>Werte</dt><dd>' + d.map(function(x){ return esc(x[0]) + " <b>" + x[1] + "</b>"; }).join(" · ") + "</dd>";
    h += "<dt>Ausrüstung</dt><dd>" + (s.equip.length ? s.equip.map(esc).join(" · ") : "—") + "</dd>";
    h += "<dt>Expertises</dt><dd>" + (s.exps.length ? s.exps.map(esc).join(" · ") : "—") + "</dd>";
    h += "<dt>Ziele</dt><dd>" + (s.goals.length ? s.goals.map(esc).join("<br>") : "—") + "</dd>";
    if(s.marks.length) h += "<dt>Marks</dt><dd>" + s.marks.map(esc).join(" · ") + "</dd>";
    if(s.notes.length) h += "<dt>Wahl</dt><dd>" + s.notes.map(esc).join("<br>") + "</dd>";
    if(s.cond && s.cond.length) h += "<dt>Zustände</dt><dd>" + s.cond.map(esc).join(" · ") + "</dd>";
    if(s.open) h += '<dt class="op">Offen</dt><dd class="op">' + s.open + " Auswahl" + (s.open > 1 ? "en" : "") + " noch nicht getroffen</dd>";
    return h + "</dl></div>";
  }
  return FS;
})();
