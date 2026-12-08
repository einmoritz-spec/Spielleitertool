/* Cosmere – interaktive Charakterbögen im Original-Look: Mistborn (Handbook S. 402–405) und Stormlight (Handbook S. 386–387)
   Route: #<set>/charaktere/bogen[/<id>] · geteilt: #<set>/charaktere/bogen/s/<daten>
   Zwei Ansichten derselben Daten: Original (4 Buchseiten, so wird auch gedruckt) und breit (Querformat zum Ausfüllen).
   Maße der Originalseiten in PDF-Punkten (612 × 792), umgerechnet in cqw der Seite. */
function cosBogen(S){
  var KEY = "cos-" + S + "-boegen", ST = lade(), R = S + "/charaktere/bogen", N = S === "mb" ? "MBB" : "SLB", TITEL = S === "mb" ? "Mistborn" : "Stormlight";
  function lade(){ try{ var o = JSON.parse(localStorage.getItem(KEY)); if(o && o.l) return o; }catch(e){} return {l:[], cur:null, ans:"auto"}; }
  function sichern(){ try{ localStorage.setItem(KEY, JSON.stringify(ST)); }catch(e){} }
  function e(s){ return String(s == null ? "" : s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;"}[c]; }); }
  function pk(l){ return l[Math.floor(Math.random() * l.length)]; }
  var AKT = {A1:"1 Aktion", A2:"2 Aktionen", A3:"3 Aktionen", FREI:"freie Aktion", REAKT:"Reaktion", SPEZ:"Spezial", PASSIV:"passiv"};
  function rein(s){ return String(s == null ? "" : s).replace(/\*\*/g, "").replace(/\{ERA([12])\}/g, "(Ära $1)").replace(/\{(A1|A2|A3|FREI|REAKT|SPEZ|PASSIV|OPP|KOMP)\}/g, function(m, k){ return k === "OPP" ? "Opportunity" : k === "KOMP" ? "Complication" : AKT[k]; }).replace(/\s+/g, " ").trim(); }
  function ohneEra(s){ return String(s || "").replace(/\s*\{ERA[12]\}/g, "").trim(); }
  function eraVon(s){ var m = /\{ERA([12])\}/.exec(s || ""); return m ? +m[1] : 0; }
  function satz1(s, max){ s = rein(s); var i = s.search(/[.!?](\s|$)/); if(i > 20) s = s.slice(0, i + 1); if(s.length > (max || 170)) s = s.slice(0, max || 170).replace(/\s+\S*$/, "") + " …"; return s; }
  function txt(b){ if(b == null) return ""; if(typeof b === "string") return rein(b); if(Array.isArray(b)) return b.map(txt).filter(Boolean).join("\n"); if(b.t === "ul" || b.t === "ol") return (b.x || []).map(function(x){ return "• " + rein(x); }).join("\n"); if(b.b) return txt(b.b); return ""; }

  /* ---------- Regeltabellen ---------- */
  var SK = [["Agility","SPD"],["Athletics","STR"],["Heavy Weaponry","STR"],["Light Weaponry","SPD"],["Stealth","SPD"],["Thievery","SPD"],
            ["Crafting","INT"],["Deduction","INT"],["Discipline","WIL"],["Intimidation","WIL"],["Lore","INT"],["Medicine","INT"],
            ["Deception","PRE"],["Insight","AWA"],["Leadership","PRE"],["Perception","AWA"],["Persuasion","PRE"],["Survival","AWA"]];
  var AB = {STR:"str", SPD:"spd", INT:"int", WIL:"wil", AWA:"awa", PRE:"pre"};
  var ATT = [["str","Strength"],["spd","Speed"],["int","Intellect"],["wil","Willpower"],["awa","Awareness"],["pre","Presence"]];
  var GRP = [["Physisch","phy","str","spd","hp","Health"],["Kognitiv","cog","int","wil","fo","Focus"],["Spirituell","spi","awa","pre","inv","Investiture"]];
  function stufe5(v){ v = +v || 0; return v <= 0 ? 0 : v <= 2 ? 1 : v <= 4 ? 2 : v <= 6 ? 3 : v <= 8 ? 4 : 5; }
  var HEBE = ["100 Pfund","200 Pfund","500 Pfund","1.000 Pfund","5.000 Pfund","10.000 Pfund"], TRAG = ["50","100","250","500","2.500","5.000"];
  var BEW = ["20 Fuß","25 Fuß","30 Fuß","40 Fuß","60 Fuß","80 Fuß"], REC = ["1W4","1W6","1W8","1W10","1W12","1W20"];
  var SIN = ["5 Fuß","10 Fuß","20 Fuß","50 Fuß","100 Fuß","unbeeinträchtigt"];
  var SURGES = [["Abrasion","SPD"],["Adhesion","PRE"],["Cohesion","WIL"],["Division","INT"],["Gravitation","AWA"],["Illumination","PRE"],["Progression","AWA"],["Tension","STR"],["Transformation","WIL"],["Transportation","INT"]];
  var MK = [["1 (kein Wurf)","10 Fuß"],["1W4","20 Fuß"],["1W6","40 Fuß"],["1W8","80 Fuß"],["1W10","160 Fuß"],["1W12","320 Fuß"],["1W20","640 Fuß"]];
  function n(v){ v = parseInt(v, 10); return isNaN(v) ? 0 : v; }
  function hpMax(c){
    var L = Math.max(1, n(c.stufe) || 1), s = n(c.att.str), h = 10 + s;
    h += 5 * Math.max(0, Math.min(L - 1, 4));
    if(L >= 6) h += 4 + s + 4 * Math.min(L - 6, 4);
    if(L >= 11) h += 3 + s + 3 * Math.min(L - 11, 4);
    if(L >= 16) h += 2 + s + 2 * Math.min(L - 16, 4);
    if(L >= 21) h += L - 20;
    return h;
  }
  function kunst(c, re){ for(var i = 0; i < 3; i++){ var x = c.extra[i]; if(x && re.test(x.n || "")) return x; } return null; }
  function rang(c, k){ if(/^x\d$/.test(k)) return n((c.extra[+k[1]] || {}).r); return n(c.rang[k]); }
  function mod(c, k){
    if(/^x\d$/.test(k)){ var x = c.extra[+k[1]]; if(!x || !x.n) return ""; var a = AB[String(x.a || "").toUpperCase()]; return "+" + (n(x.r) + (a ? n(c.att[a]) : 0)); }
    var s = SK.filter(function(z){ return z[0] === k; })[0]; return "+" + (n(c.rang[k]) + n(c.att[AB[s[1]]]));
  }
  function hatInv(c){ if(S === "sl") return /bondsmith|dustbringer|edgedancer|elsecaller|lightweaver|skybreaker|stoneward|truthwatcher|willshaper|windrunner|radiant/i.test(c.pfade || "") || c.extra.some(function(x){ return SURGES.some(function(g){ return x.n === g[0]; }); });
    return /misting|mistborn|nebelgeboren|twinborn/i.test(c.pfade || "") || !!kunst(c, /allomanc|allomant/i) || c.met.some(function(m){ return m.m && m.a === "a"; }); }
  function auto(c, k){
    var A = c.att;
    switch(k){
      case "def.phy": return 10 + n(A.str) + n(A.spd);
      case "def.cog": return 10 + n(A.int) + n(A.wil);
      case "def.spi": return 10 + n(A.awa) + n(A.pre);
      case "hp.max": return hpMax(c);
      case "fo.max": return 2 + n(A.wil);
      case "inv.max": return hatInv(c) ? 2 + Math.max(n(A.awa), n(A.pre)) : "";
      case "lift": return HEBE[stufe5(A.str)];
      case "move": return BEW[stufe5(A.spd)];
      case "rec": return REC[stufe5(A.wil)];
      case "sense": return SIN[stufe5(A.awa)];
    }
    var m = /^(allo|fer)\.(mod|rng|die)$/.exec(k);
    if(m){
      var x = kunst(c, m[1] === "allo" ? /allomanc|allomant/i : /feruchem/i); if(!x) return "";
      var r = Math.min(6, n(x.r)), at = m[1] === "allo" ? "wil" : "int";
      return m[2] === "mod" ? "+" + (n(x.r) + n(c.att[at])) : m[2] === "rng" ? MK[r][1] : MK[r][0];
    }
    return "";
  }
  function dv(c, k){ return c.ov && c.ov[k] != null ? c.ov[k] : auto(c, k); }

  /* ---------- Datenmodell ---------- */
  function neu(o){
    var c = {id:"b" + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36), name:"", spieler:"", stufe:"1", pfade:"", abst:"",
      att:{str:"", spd:"", int:"", wil:"", awa:"", pre:""}, rang:{}, extra:[{n:"", a:"", r:0}, {n:"", a:"", r:0}, {n:"", a:"", r:0}], ov:{},
      hp:"", fo:"", inv:"", deflect:"", zust:"", exp:"", waffen:"", tal:"", aus:"", tal2:"", ausr:"", box:"", zweck:"", hind:"",
      ziele:["", "", "", "", "", "", "", "", ""], zp:[0, 0, 0, 0, 0, 0, 0, 0, 0], notiz:"", verb:"", met:[0, 1, 2, 3].map(function(){ return {m:"", a:"", z:0, eff:"", lad:"", tal:""}; })};
    if(o){
      Object.keys(c).forEach(function(k){ if(k !== "id" && o[k] != null) c[k] = o[k]; });
      c.att = Object.assign({str:"", spd:"", int:"", wil:"", awa:"", pre:""}, o.att || {}); c.rang = o.rang || {}; c.ov = o.ov || {};
      c.extra = [0, 1, 2].map(function(i){ return Object.assign({n:"", a:"", r:0}, (o.extra || [])[i] || {}); });
      c.ziele = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function(i){ return (o.ziele || [])[i] || ""; });
      c.zp = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function(i){ return n((o.zp || [])[i]); });
      c.met = [0, 1, 2, 3].map(function(i){ return Object.assign({m:"", a:"", z:0, eff:"", lad:"", tal:""}, (o.met || [])[i] || {}); });
    }
    return c;
  }
  function istLeer(c){ var l = neu(); l.id = c.id; return JSON.stringify(l) === JSON.stringify(c); }
  function platz(c){ var a = cur(); if(a && istLeer(a)){ c.id = a.id; ST.l[ST.l.indexOf(a)] = c; } else ST.l.push(c); ST.cur = c.id; sichern(); }
  function cur(){ var c = ST.l.filter(function(x){ return x.id === ST.cur; })[0]; return c || null; }
  function anlegen(o, nach){ var c = neu(o); platz(c); if(nach !== false) go(R + "/" + c.id); return c; }
  function hol(c, k){ var p = k.split("."), o = c; for(var i = 0; i < p.length; i++){ if(o == null) return ""; o = o[p[i]]; } return o == null ? "" : o; }
  function setz(c, k, v){ var p = k.split("."), o = c; for(var i = 0; i < p.length - 1; i++) o = o[p[i]]; o[p[p.length - 1]] = v; }

  /* ---------- Buchdaten aus den Kapiteln ---------- */
  var DD = null;
  function blocks(b, fn, ctx){
    if(Array.isArray(b)) b.forEach(function(x){ blocks(x, fn, ctx); });
    else if(b && typeof b === "object"){ fn(b, ctx); ["b", "x"].forEach(function(z){ if(Array.isArray(b[z])) blocks(b[z], fn, ctx); }); }
  }
  function kap(id){ return (window.COS && COS.K[S] && COS.K[S][id]) || {abschnitte:[]}; }
  function D(){
    if(DD) return DD;
    if(S === "sl") return DD = Dsl();
    var d = DD = {util:util(), builds:builds(), pfade:[], spez:[], mpfade:[], tal:[], abst:[], kult:[], metalle:[], waffen:[], ruest:[], ausr:[], kits:[], zust:[], zweck:[], hind:[], ziele:[], erbe:[]};
    var tl = function(a, gruppe){ blocks(a.b, function(b){ if(b.t === "talent") d.tal.push({g:gruppe, t:b.n, akt:b.akt, i:rein(b.vor) + "\n\n" + rein(b.fl) + "\n\n" + txt(b.b), kurz:(function(){ var k = satz1((b.b || [])[0] || b.fl); return /:$/.test(k) ? satz1(b.fl) : k; })()}); }); };
    kap("pfade").abschnitte.forEach(function(a){
      if(!/^(agent|envoy|hunter|leader|scholar|warrior)$/.test(a.id)) return;
      var P = null;
      blocks(a.b, function(b){ if(b.t === "pfad" && !P){ P = {t:b.n, sk:b.sk, i:txt((b.b || [])[0])}; d.pfade.push(P); (b.spez || []).forEach(function(s){ d.spez.push({g:b.n, t:s.n, i:rein(s.b) + (s.era ? "\n\nEmpfohlen für Ära " + s.era : "")}); }); } });
      if(P) tl(a, P.t);
    });
    kap("metallgeborene").abschnitte.forEach(function(a){
      if(!/^(ferring|feruchemist|mistborn|misting|twinborn)$/.test(a.id)) return;
      var sk = ""; blocks(a.b, function(b){ if(b.t === "pfad") sk = b.sk; });
      var t = ohneEra(a.t), era = eraVon(a.t);
      var ein = ""; blocks(a.b, function(b){ if(!ein && b.t === "pfad") ein = txt((b.b || [])[0]); });
      d.mpfade.push({t:t, id:a.id, era:era, sk:sk, i:ein});
      tl(a, t + (era ? " (Ära " + era + ")" : ""));
    });
    kap("herkunft").abschnitte.forEach(function(a){
      if(/^(mensch|kandra|koloss)$/.test(a.id)){ var s = a.b.filter(function(x){ return typeof x === "string"; })[0] || ""; d.abst.push({t:ohneEra(a.t), id:a.id, era:eraVon(a.t), i:rein(s)}); }
      var g = a.id === "kandra-talente" ? "Kandra" : a.id === "koloss" ? "Koloss-Blütige" : a.id === "mensch" ? "Menschen" : null;
      if(g) tl(a, g);
      blocks(a.b, function(b){ if(b.t === "kultur") d.kult.push({t:b.n, era:eraVon(b.era), i:(b.k ? b.k + "\n\n" : "") + txt((b.b || [])[0])}); });
    });
    kap("metallkuenste").abschnitte.forEach(function(a){
      if(/^(ueber|regeln|haemalurgie)$/.test(a.id)) return;
      var M = {id:a.id, t:ohneEra(a.t), era:eraVon(a.t), a:null, f:null};
      blocks(a.b, function(b){
        if(b.t === "mkopf"){ M.ka = b.a; M.kf = b.f; }
        if(b.t === "mart"){
          var art = {kr:[], tal:[]}; M[b.art] = art; art.i = txt((b.b || [])[0]);
          blocks(b.b, function(x){
            if(x.t === "mkraft") art.kr.push({t:x.n, akt:x.akt, d:x.d, i:txt(x.b)});
            if(x.t === "mtal") (x.x || []).forEach(function(t){ art.tal.push({t:t.n, akt:t.akt, i:(t.vor ? "Voraussetzung: " + rein(t.vor) + "\n\n" : "") + rein(t.b), kurz:satz1(t.b, 150)}); });
          });
        }
      });
      d.metalle.push(M);
    });
    kap("gegenstaende").abschnitte.forEach(function(a){
      blocks(a.b, function(b){
        if(b.t === "igrid" && b.id === "waffen"){ var cg = {}; (b.cats || []).forEach(function(x){ cg[x[0]] = x[1]; });
          b.items.forEach(function(w){ d.waffen.push({g:cg[w.cat] || "Waffen", t:w.n, cat:w.cat, i:[w.sk, (w.m || []).join(" ").replace(/(\d)d(\d)/g, "$1W$2"), w.rt, (w.tr || []).join(", "), w.ex && w.ex.length ? "Experten: " + w.ex.join(", ") : "", w.p].filter(Boolean).join(" · ") + (w.b ? "\n\n" + rein(w.b) : ""),
            v:w.n + " · " + [w.sk, (w.m || []).join(" ").replace(/(\d)d(\d)/g, "$1W$2"), w.rt, (w.tr || []).join(", ")].filter(Boolean).join(" · ")}); }); }
        if(b.t === "igrid" && b.id === "ruestungen") b.items.forEach(function(r){ d.ruest.push({g:"Rüstungen", t:r.n, nur:r.nur, i:"Deflect " + (r.m || [])[0] + ((r.tr || []).length ? " · " + r.tr.join(", ") : "") + ((r.ex || []).length ? " · Experten: " + r.ex.join(", ") : "") + " · " + r.p + (r.b ? "\n\n" + rein(r.b) : ""), v:r.n + " (Deflect " + (r.m || [])[0] + ")" + ((r.tr || []).length ? " · " + r.tr.join(", ") : "")}); });
        if(b.t === "igrid" && b.id === "ausruestung"){ var cg2 = {}; (b.cats || []).forEach(function(x){ cg2[x[0]] = x[1]; });
          b.items.forEach(function(x){ d.ausr.push({g:cg2[x.cat] || "Ausrüstung", t:x.n, i:rein(x.b) + (x.p ? "\n\n" + x.p + (x.w ? " · " + x.w : "") : ""), v:x.n}); }); }
        if(b.t === "kits") b.x.forEach(function(k){ d.kits.push({g:"Startausrüstung", t:k.n, k:k, i:"Waffen: " + k.w + "\nRüstung: " + k.r + "\nAusrüstung: " + k.a + (k.c ? "\nBoxings: " + k.c[0].replace(/d/g, "W") + " (Ära 2: " + k.c[1].replace(/d/g, "W") + ")" : "") + (k.h ? "\n\n" + k.h[0] + ": " + rein(k.h[1]) : "")}); });
      });
    });
    kap("zustaende").abschnitte.forEach(function(a){ blocks(a.b, function(b){ if(b.t === "dinge") (b.x || []).forEach(function(z){ d.zust.push({t:z.n, i:txt(z.b)}); }); }); });
    var zz = kap("ziele").abschnitte.filter(function(a){ return a.id === "purpose" || a.id === "ziele"; }), dl = 0;
    zz.forEach(function(a){ blocks(a.b, function(b){
      if(b.t === "dl" && a.id === "purpose"){ (b.x || []).forEach(function(x){ (dl ? d.hind : d.zweck).push({t:x[0], i:rein(x[1])}); }); dl++; }
      if(b.t === "glos" && a.id === "ziele") (b.x || []).forEach(function(x){ d.ziele.push({t:x[0], i:rein(x[1])}); });
    }); });
    Object.keys((window.COS && COS.K.mb) || {}).forEach(function(k){ var K = COS.K.mb[k]; if(K.buch !== "mb-legacy") return; var nr = 0;
      K.abschnitte.forEach(function(a){ blocks(a.b, function(b){ if(b.t === "erbe"){ nr++; (b.x || []).forEach(function(x){ d.erbe.push({g:"Ära " + nr + " · Vermächtnisse", t:x.n, x:x, i:rein(x.v) + "\n\n" + rein(x.b) + "\n\nExpertise: " + rein(x.x)}); }); } }); }); });
    return d;
  }

  function util(){ var o = [], put = function(t){ t.split(/,\s*|\s+oder\s+/).forEach(function(x){ x = x.replace(/\.$/, "").trim(); if(x && o.indexOf(x) < 0) o.push(x); }); };
    kap("werte").abschnitte.forEach(function(a){ blocks(a.b, function(b){ if(b.t === "karte" && b.k === "Utility"){ var m = /\*\*Beispiele\.\*\*\s*([^"]+?)\.?$/.exec((b.b || []).join(" ")); if(m) put(m[1]); } });
      a.b.forEach(function(x){ var m = typeof x === "string" && /Nutz-Expertise in Themen wie (.+?) wählen/.exec(x); if(m) put(m[1]); }); }); return o; }
  function builds(){ var o = []; kap("pfade").abschnitte.forEach(function(a){ blocks(a.b, function(b){ if(b.t === "karte" && /-Build/.test(b.k || "")) o.push({g:ohneEra(a.t) + " · Builds", t:b.n + (eraVon(b.k) ? " (Ära " + eraVon(b.k) + ")" : ""), pfad:ohneEra(a.t), b:b.b, i:txt(b.b)}); }); }); return o; }
  function Dsl(){
    var d = {pfade:[], spez:[], orden:[], tal:[], abst:[{t:"Mensch", i:""}, {t:"Sänger", i:""}], kult:[], waffen:[], ruest:[], ausr:[], kits:[], zust:[], zweck:[], hind:[], ziele:[], util:util(), builds:builds(), mpfade:[], metalle:[], erbe:[]};
    var tl = function(a, gruppe){ blocks(a.b, function(b){ if(b.t === "talent") d.tal.push({g:gruppe, t:b.n, akt:b.akt, i:rein(b.vor) + "\n\n" + (b.fl ? rein(b.fl) + "\n\n" : "") + txt(b.b), kurz:(function(){ var k = satz1((b.b || [])[0] || b.fl); return /:$/.test(k) && b.fl ? satz1(b.fl) : k; })()}); }); };
    kap("pfade").abschnitte.forEach(function(a){
      if(!/^(agent|envoy|hunter|leader|scholar|warrior)$/.test(a.id)) return;
      var sk = "", ein = txt(a.b.filter(function(x){ return typeof x === "string"; })[0]);
      blocks(a.b, function(b){ if(b.t === "karte" && !sk){ var m = /Zusätzlich zum ([A-Za-z ]+?)-Skill-Rang/.exec((b.b || []).join(" ")); if(m) sk = m[1]; } });
      d.pfade.push({t:a.t, sk:sk, i:ein});
      var spz = false; a.b.forEach(function(b){ if(b && b.t === "h" && /Spezialisierungen/.test(b.x)) spz = true; else if(spz && b && b.t === "dl"){ b.x.forEach(function(x){ d.spez.push({g:a.t, t:x[0].replace(/\.$/, ""), i:rein(x[1])}); }); spz = false; } });
      tl(a, a.t);
    });
    kap("radianten").abschnitte.forEach(function(a){
      if(!/^(bondsmiths|dustbringers|edgedancers|elsecallers|lightweavers|skybreakers|stonewards|truthwatchers|willshapers|windrunners)$/.test(a.id)) return;
      var t = a.t.replace(/s$/, ""); d.orden.push({t:t, i:txt(a.b.filter(function(x){ return typeof x === "string"; }).slice(0, 2))}); tl(a, "Radiant: " + t);
    });
    kap("wogen").abschnitte.forEach(function(a){ if(SURGES.some(function(g){ return g[0].toLowerCase() === a.id; })) tl(a, "Surge: " + a.t); });
    kap("herkunft").abschnitte.forEach(function(a){
      if(a.id === "singer-talente") tl(a, "Singer");
      if(a.id === "abstammung"){ var cur2 = null; a.b.forEach(function(b){ if(b && b.t === "h") cur2 = /Singer/.test(b.x) ? d.abst[1] : d.abst[0]; else if(cur2 && !cur2.i && typeof b === "string") cur2.i = rein(b); else if(cur2 && b && b.t === "dl" && !cur2.i) cur2.i = b.x.map(function(x){ return rein(x[0]) + " " + rein(x[1]); }).join("\n\n"); }); }
      if(a.id === "kulturen") blocks(a.b, function(b){ if(b.t === "karte") d.kult.push({t:b.n, i:(b.k ? b.k + "\n\n" : "") + txt((b.b || [])[0])}); });
    });
    kap("gegenstaende").abschnitte.forEach(function(a){
      blocks(a.b, function(b){
        if(b.t !== "dinge") return;
        var wv = function(o, k){ var r = (o.w || []).filter(function(x){ return x[0] === k; })[0]; return r ? r[1] : ""; };
        if(b.art === "waffen") b.x.forEach(function(w){ var tr = wv(w, "Traits"); d.waffen.push({g:w.k || "Waffen", t:w.n, cat:/Half-Shard|Shardblade|Improvised|Unarmed/.test(w.n) ? "x" : "", i:[w.k, w.hl, wv(w, "Reichweite"), tr, "Experten: " + wv(w, "Expert Traits"), wv(w, "Gewicht · Preis")].filter(Boolean).join(" · "), v:w.n + " · " + [w.k, w.hl, wv(w, "Reichweite"), tr !== "—" ? tr : ""].filter(Boolean).join(" · ")}); });
        else if(b.art === "ruestung") b.x.forEach(function(r){ var tr = wv(r, "Traits"); d.ruest.push({g:"Rüstungen", t:r.n, i:[r.hl, tr, "Experten: " + wv(r, "Expert Traits"), wv(r, "Gewicht · Preis")].join(" · "), v:r.n + " (" + r.hl + ")" + (tr && tr !== "—" ? " · " + tr : "")}); });
        else if(a.id === "startausruestung") b.x.forEach(function(k){ d.kits.push({g:"Startausrüstung", t:k.n, k:{n:k.n, w:wv(k, "Waffen"), r:wv(k, "Rüstung"), a:wv(k, "Ausrüstung"), c:[k.hl], h:k.b ? [rein(k.b).split(":")[0]] : null}, i:(k.w || []).map(function(x){ return x[0] + ": " + x[1]; }).join("\n") + (k.hl ? "\nStartgeld: " + k.hl : "") + (k.b ? "\n\n" + rein(k.b) : "")}); });
        else if(a.id === "ausruestung") b.x.forEach(function(x){ d.ausr.push({g:"Ausrüstung", t:x.n, i:rein(x.b) + (x.hl ? "\n\n" + x.hl + (x.k ? " · " + x.k : "") : ""), v:x.n}); });
      });
    });
    kap("zustaende").abschnitte.forEach(function(a){ blocks(a.b, function(b){ if(b.t === "dinge") (b.x || []).forEach(function(z){ d.zust.push({t:z.n, i:txt(z.b)}); }); }); });
    kap("ziele").abschnitte.forEach(function(a){ blocks(a.b, function(b){ if(b.t === "dinge") (b.x || []).forEach(function(x){ var L = x.hl === "Purpose" ? d.zweck : x.hl === "Obstacle" ? d.hind : x.hl === "Ziel" ? d.ziele : null; if(L) L.push({t:x.n, i:rein(x.b)}); }); }); });
    return d;
  }

  /* ---------- Geometrie der Originalseiten ---------- */
  function q(v){ return (v / 6.12).toFixed(3) + "cqw"; }
  function pos(x, y, w, h){ return "left:" + q(x) + ";top:" + q(y) + ";width:" + q(w) + (h != null ? ";height:" + q(h) : ""); }
  function lab(x, y, w, t, cls){ return '<span class="ml ' + (cls || "") + '" style="' + pos(x, y, w) + '">' + t + "</span>"; }
  function inp(c, k, x, y, w, h, cls, attr){ return '<input class="mi ' + (cls || "") + '" data-k="' + k + '" value="' + e(hol(c, k)) + '" style="' + pos(x, y, w, h) + '" oninput="MBB.i(this)"' + (attr || "") + ">"; }
  function ta(c, k, x, y, w, h, cls){ return '<textarea class="mt ' + (cls || "") + '" data-k="' + k + '" style="' + pos(x, y, w, h) + '" oninput="MBB.i(this)">' + e(hol(c, k)) + "</textarea>"; }
  function der(c, k, x, y, w, h, cls){ return '<input class="mi md ' + (cls || "") + '" data-d="' + k + '" value="' + e(dv(c, k)) + '" style="' + pos(x, y, w, h) + '" oninput="MBB.i(this)" title="Wird berechnet – überschreiben möglich, leeren stellt die Berechnung wieder her">'; }
  function dd(kind, x, y, arg){ return '<button class="mdd noprint" style="left:' + q(x) + ";top:" + q(y) + '" onclick="MBB.p(this,event,\'' + kind + "'" + (arg != null ? "," + arg : "") + ')" aria-label="Auswahl" data-hint="Aus dem Buch wählen">▾</button>'; }
  function pips(k, r, x, y){ var h = '<span class="mpip noprint" style="left:' + q(x) + ";top:" + q(y) + '">'; for(var i = 1; i <= 5; i++) h += '<i class="' + (i <= r ? "an" : "") + '" data-rk="' + k + '" data-n="' + i + '" onclick="MBB.rk(\'' + k + "'," + i + ')" title="Rang ' + i + '"></i>'; return h + "</span>"; }
  function slp(k, r, x, y){ var h = '<span class="mpip sl" style="left:' + q(x) + ";top:" + q(y) + '">'; for(var i = 1; i <= 5; i++) h += '<i class="' + (i <= r ? "an" : "") + '" data-rk="' + k + '" data-n="' + i + '" onclick="MBB.rk(\'' + k + "'," + i + ')" title="Rang ' + i + '"></i>'; return h + "</span>"; }
  function zpips(i, v, x, y, cls){ var h = '<span class="' + cls + '"' + (x != null ? ' style="left:' + q(x) + ";top:" + q(y) + '"' : "") + '>'; for(var j = 1; j <= 3; j++) h += '<i class="' + (j <= v ? "an" : "") + '" data-zp="' + i + '" data-n="' + j + '" onclick="MBB.zp(' + i + "," + j + ')" title="Fortschritt ' + j + '"></i>'; return h + "</span>"; }
  function skp(k, r, x, y){ return S === "sl" ? slp(k, r, x + 155.1, y + 5.4) : pips(k, r, x + 157, y + 5); }
  function kopf(c){
    var h = "";
    h += lab(12.1, 77, 219.5, "Spielername", "c") + inp(c, "spieler", 32, 92, 190, 19, "gross c");
    h += lab(253.5, 18.5, 250, "Charaktername") + inp(c, "name", 253, 30, 252, 16, "gross");
    h += lab(510, 18.5, 90, "Stufe", "c") + inp(c, "stufe", 515, 30, 80, 16, "gross c");
    h += lab(253.5, 50.5, 250, "Pfade") + ta(c, "pfade", 253, 63, 252, 49, "pf") + dd("pfade", 491, 49.5);
    h += lab(510, 50.5, 90, "Abstammung", "c") + ta(c, "abst", 513, 63, 84, 49, "c pf") + dd("abst", 586, 49.5);
    GRP.forEach(function(g, i){
      var ox = i * 200;
      h += lab(ox + 6, 115.5, 200, g[0], "c fett gr") + lab(ox + 6, 127.8, 200, "Defense", "c kl");
      var A = i === 0 ? [[22.6, 58.2], [132, 58.2]] : i === 1 ? [[220.8, 60], [332, 60]] : [[420.8, 60], [532, 58.2]];
      [g[2], g[3]].forEach(function(a, j){
        var nm = ATT.filter(function(z){ return z[0] === a; })[0][1];
        h += lab(A[j][0] + 5, 133.3, A[j][1] - 8, nm, j ? "r" : "") + inp(c, "att." + a, A[j][0] + 3, 147, A[j][1] - 6, 33, "att c");
      });
      var dx = [87.9, 287.9, 487.9][i];
      h += der(c, "def." + g[1], dx + 3, 150, 30, 26, "def c");
    });
    return h;
  }
  function seite1(c){
    var h = kopf(c);
    [[20.9, 148.9, 84.7, "hp"], [242, 370, 306, "fo"], [442, 570, 506, "inv"]].forEach(function(r, i){
      var g = GRP[i];
      h += lab(r[0], 189.5, r[2] - r[0], g[5], "c") + lab(r[0], 197.4, r[2] - r[0], "Maximum", "c mini") + der(c, r[3] + ".max", r[0] + 6, 205, r[2] - r[0] - 12, 18, "res c");
      h += lab(r[2], 190.3, r[1] - r[2], "Aktuell", "c mini") + inp(c, r[3], r[2] + 6, 201, r[1] - r[2] - 12, 22, "res c");
    });
    h += inp(c, "deflect", 160, 193, 27, 22, "res c") + lab(146, 217.3, 54, "Deflect", "c");
    SK.forEach(function(s, i){
      var col = Math.floor(i / 6), row = i % 6, x = col * 200, y = 238.4 + row * 23;
      h += '<span class="mmod" data-mod="' + s[0] + '" data-pdftx style="' + pos(x + 17.6, y, 26.5, 19.9) + '">' + mod(c, s[0]) + "</span>";
      h += lab(x + 48, y + 3.3, 140, s[0] + " (" + s[1] + ")", "sk") + skp(s[0], rang(c, s[0]), x, y);
    });
    [0, 1, 2].forEach(function(i){
      var x = i * 200, y = 376.4;
      h += '<span class="mmod" data-mod="x' + i + '" data-pdftx style="' + pos(x + 17.6, y, 26.5, 19.9) + '">' + mod(c, "x" + i) + "</span>";
      h += inp(c, "extra." + i + ".n", x + 48, y + 2.5, 72, 15, "lin sk") + '<span class="ml sk" style="' + pos(x + 121, y + 3.3, 8) + '">(</span>' + inp(c, "extra." + i + ".a", x + 126, y + 2.5, 22, 15, "lin sk c") + '<span class="ml sk" style="' + pos(x + 149, y + 3.3, 8) + '">)</span>';
      h += dd("extra", x + 3, y + 4.5, i) + skp("x" + i, rang(c, "x" + i), x, y);
    });
    h += lab(12, 405.5, 87.3, "Hebekraft", "c") + der(c, "lift", 16, 424, 80, 30, "res c");
    h += lab(106.5, 405.5, 93.5, "Bewegung", "c") + der(c, "move", 110, 424, 86, 30, "res c");
    h += lab(212, 405.5, 188, "Recovery Die", "c") + der(c, "rec", 230, 424, 152, 30, "res c");
    h += lab(412, 405.5, 188, "Sinnesreichweite", "c") + der(c, "sense", 430, 424, 152, 30, "res c");
    h += lab(12, 469.4, 188, "Conditions & Injuries", "c") + ta(c, "zust", 19, 483, 174, 47) + dd("zust", 186, 469);
    h += lab(212, 469.4, 388, "Expertises", "c") + ta(c, "exp", 220, 483, 372, 56) + dd("exp", 586, 469);
    h += lab(12, 544, 188, "Waffen", "c") + ta(c, "waffen", 19, 558, 174, 205) + dd("waffen", 186, 544);
    h += lab(212, 544, 388, "Talente", "c") + ta(c, "tal", 220, 558, 372, 205) + dd("tal", 586, 544);
    h += fuss(768.6);
    return h;
  }
  function fuss(y){ return '<span class="ml c fuss" style="' + pos(0, y, 612) + '">' + (S === "sl" ? "Cosmere RPG – Charakterbogen | © 2025 Brotherwise Games" : "Mistborn® Campaign Setting – Charakterbogen v1.02 | © 2026 Brotherwise Games") + "</span>"; }
  function seite2(c){
    var h = kopf(c);
    h += lab(12.2, 198, 188, "Aussehen", "c") + ta(c, "aus", 19, 212, 174, 202);
    h += lab(12.2, 428, 188, "Talente, Fortsetzung", "c") + ta(c, "tal2", 19, 442, 174, 321) + dd("tal2", 186, 428);
    h += lab(212.2, 198, 188, "Rüstung & Ausrüstung", "c") + ta(c, "ausr", 219, 212, 174, 278) + dd("ausr", 386, 198);
    h += lab(222, 501, 40, S === "sl" ? "Marks" : "Boxings") + inp(c, "box", 262, 497, 128, 19, "res");
    h += lab(412, 198, 188, "Purpose", "c") + ta(c, "zweck", 419, 212, 174, 35) + dd("zweck", 586, 198);
    h += lab(412, 250, 188, "Obstacle", "c") + ta(c, "hind", 419, 263, 174, 33) + dd("hind", 586, 250);
    h += lab(412, 299, 188, "Ziele", "c") + dd("ziel", 586, 299, -1);
    for(var i = 0; i < 9; i++){ h += inp(c, "ziele." + i, 421, 319.5 + i * 23, 140, 14.5, "lin zl"); if(S === "sl") h += zpips(i, n(c.zp[i]), 567.8, 324.8 + i * 23, "mpip sl zpp"); }
    h += lab(212, 534, 188, "Notizen", "c") + ta(c, "notiz", 219, 548, 174, 215);
    h += lab(412, 534, 188, "Connections", "c") + ta(c, "verb", 419, 548, 174, 215);
    h += fuss(768.6);
    return h;
  }
  var KARTE = [[2, 86.3], [306.3, 86.3], [2, 435], [306.3, 432.8]];
  function seite3(c){
    var h = lab(30, 62.5, 177, "Metallkünste", "c fett gr");
    [["Allomantie", "allo", 275.2], ["Ferrochemie", "fer", 426.4]].forEach(function(a){
      h += lab(a[2], 3.5, 135, a[0], "c fett gr");
      [["Mod", "mod", 0], ["Reichweite", "rng", 46.3], ["Würfel", "die", 92.5]].forEach(function(b){
        h += lab(a[2] + b[2], 20, 42.2, b[0], "c mini2") + der(c, a[1] + "." + b[1], a[2] + b[2] + 3, 34, 36.2, 32, "res c mk");
      });
    });
    KARTE.forEach(function(p, i){
      var x = p[0], y = p[1], M = c.met[i];
      h += lab(x + 8, y + 1.2, 60, "Metall", "fett") + '<button class="mzk' + (M.z ? " an" : "") + '" style="' + pos(x + 268.4, y + 9.3, 14.7, 14.7) + '" onclick="MBB.zk(' + i + ')" title="Metalborn-Ziel erfüllt"></button>';
      h += lab(x + 150, y + 5.6, 112.6, "Metalborn-Ziel<br>erfüllt", "r zl2");
      h += inp(c, "met." + i + ".m", x + 8, y + 15, 185, 15, "gross") + dd("met", x + 46, y + 1.5, i);
      h += lab(x + 8, y + 33.5, 80, "Wirkung") + lab(x + 191.2, y + 36.8, 99.1, "Ladungen/Phiolen", "c mini") + inp(c, "met." + i + ".lad", x + 196, y + 47, 89, 18, "res c");
      h += ta(c, "met." + i + ".eff", x + 8, y + 47, 177, 88, "kl");
      h += lab(x + 8, y + 139.8, 80, "Talente") + dd("mtal", x + 280, y + 138.5, i) + ta(c, "met." + i + ".tal", x + 8, y + 153, 283, 183, "kl");
    });
    h += '<span class="ml c fuss" style="' + pos(0, 778, 612) + '">Mistborn® Campaign Setting – Charakterbogen v1.02 | © 2026 Brotherwise Games</span>';
    return h;
  }
  var ALPH = [[132.9,"Lerasium"],[159.8,"Zinn"],[186.7,"Weißblech"],[214.6,"Eisen"],[241.4,"unbekannt",1],[268.3,"Kupfer"],[296.2,"Malatium"],[323.1,"Cadmium"],[350,"unbekannt",1],[377.8,"unbekannt",1],[404.7,"Bendalloy"],[431.6,"Zink"],[459.5,"Gold"],[486.3,"Elektrum"],[513.2,"Stahl"],[541.1,"Messing"],[568,"Duralumin"],[594.9,"unbekannt",1],[622.7,"Bronze"],[649.6,"Atium"],[676.5,"Chrom"],[704.4,"Nicrosil"],[731.2,"Aluminium"]];
  function seite4(){
    var h = lab(60, 68.5, 280, "Das Stahl-Alphabet und das Terris-Alphabet", "c fett");
    h += lab(45, 107.5, 50, "Buchstabe", "c fett kl") + lab(97, 107.5, 50, "Metall", "c fett kl") + lab(150, 98.5, 64, "Ära 1<br>allomantisch", "c fett kl") + lab(216, 98.5, 64, "Ära 2<br>allomantisch", "c fett kl") + lab(284, 107.5, 70, "Feruchemisch", "c fett kl");
    ALPH.forEach(function(a){ h += lab(97, a[0] + 0.4, 50, a[1], "c al" + (a[2] ? " kur" : "")); });
    h += lab(40, 770, 320, "Illustrationen: Isaac Stewart | © 2026 Brotherwise Games", "c fuss");
    return h;
  }
  function seiten(c){
    var L = S === "sl" ? [seite1(c), seite2(c)] : [seite1(c), seite2(c), seite3(c), seite4()];
    return '<div class="mbseiten">' + L.map(function(h, i){ return '<div class="mbp s' + (i + 1) + '" style="background-image:url(img/bogen/' + S + '-seite-' + (i + 1) + '.webp)">' + h + "</div>"; }).join("") + "</div>";
  }

  /* ---------- Breite Ansicht ---------- */
  function bx(t, inner, cls, kind, arg){ return '<section class="bb ' + (cls || "") + '"><h4>' + t + (kind ? '<button class="bdd noprint" onclick="MBB.p(this,event,\'' + kind + "'" + (arg != null ? "," + arg : "") + ')" data-hint="Aus dem Buch wählen" aria-label="Auswahl">▾</button>' : "") + "</h4>" + inner + "</section>"; }
  function bi(c, k, cls, ph){ return '<input class="bi ' + (cls || "") + '" data-k="' + k + '" value="' + e(hol(c, k)) + '" oninput="MBB.i(this)"' + (ph ? ' placeholder="' + ph + '"' : "") + ">"; }
  function bt(c, k, cls){ return '<textarea class="bt ' + (cls || "") + '" data-k="' + k + '" oninput="MBB.i(this)">' + e(hol(c, k)) + "</textarea>"; }
  function bd(c, k, cls){ return '<input class="bi bdv ' + (cls || "") + '" data-d="' + k + '" value="' + e(dv(c, k)) + '" oninput="MBB.i(this)" title="Wird berechnet – überschreiben möglich, leeren stellt die Berechnung wieder her">'; }
  function bpips(k, r){ var h = '<span class="bpip">'; for(var i = 1; i <= 5; i++) h += '<i class="' + (i <= r ? "an" : "") + '" data-rk="' + k + '" data-n="' + i + '" onclick="MBB.rk(\'' + k + "'," + i + ')" title="Rang ' + i + '"></i>'; return h + "</span>"; }
  function breit(c){
    var h = '<div class="bkopf"><img class="blogo" src="img/bogen/' + S + '-logo.webp" alt="' + TITEL + '">' +
      bx("Charaktername", bi(c, "name", "gross"), "bk-name") + bx("Stufe", bi(c, "stufe", "gross c"), "bk-st") +
      bx("Pfade", bi(c, "pfade"), "bk-pf", "pfade") + bx("Abstammung", bi(c, "abst"), "bk-ab", "abst") + bx("Spielername", bi(c, "spieler"), "bk-sp") + "</div>";
    h += '<div class="bgrid">';
    GRP.forEach(function(g, i){
      var at = function(a){ var nm = ATT.filter(function(z){ return z[0] === a; })[0][1]; return '<div class="batt"><small>' + nm + "</small>" + bi(c, "att." + a, "att c") + "</div>"; };
      var sk = SK.slice(i * 6, i * 6 + 6).map(function(s){ return '<div class="bsk"><b data-mod="' + s[0] + '">' + mod(c, s[0]) + "</b><span>" + s[0] + " <em>(" + s[1] + ")</em></span>" + bpips(s[0], rang(c, s[0])) + "</div>"; }).join("");
      sk += '<div class="bsk bx"><b data-mod="x' + i + '">' + mod(c, "x" + i) + "</b><span>" + bi(c, "extra." + i + ".n", "kn", "Fertigkeit") + "(" + bi(c, "extra." + i + ".a", "ka c", "–") + ')<button class="bdd" onclick="MBB.p(this,event,\'extra\',' + i + ')" aria-label="Auswahl">▾</button></span>' + bpips("x" + i, rang(c, "x" + i)) + "</div>";
      h += '<div class="bspalte">' +
        '<div class="bgrp"><h3>' + g[0] + '</h3><div class="batts">' + at(g[2]) + '<div class="bdef"><small>Defense</small>' + bd(c, "def." + g[1], "c") + "</div>" + at(g[3]) + "</div></div>" +
        '<div class="bres"><div><small>' + g[5] + ' · Maximum</small>' + bd(c, g[4] + ".max", "c") + "</div><div><small>Aktuell</small>" + bi(c, g[4], "c") + "</div>" + (i === 0 ? '<div class="bdefl"><small>Deflect</small>' + bi(c, "deflect", "c") + "</div>" : "") + "</div>" +
        '<div class="bskills">' + sk + "</div></div>";
    });
    h += '<div class="bspalte b4"><div class="bwerte">' + [["Hebekraft", "lift"], ["Bewegung", "move"], ["Recovery Die", "rec"], ["Sinnesreichweite", "sense"]].map(function(w){ return bx(w[0], bd(c, w[1], "c"), "bw"); }).join("") + "</div>" +
      bx("Conditions & Injuries", bt(c, "zust"), "bz", "zust") + bx("Expertises", bt(c, "exp"), "bz", "exp") + "</div>";
    h += "</div>";
    h += '<div class="bgrid2">' + bx("Talente", bt(c, "tal", "hoch"), "b-tal", "tal") + bx("Waffen", bt(c, "waffen", "hoch"), "", "waffen") +
      bx("Rüstung & Ausrüstung", bt(c, "ausr", "mittel") + '<div class="bboxing"><small>' + (S === "sl" ? "Marks" : "Boxings") + '</small>' + bi(c, "box") + "</div>", "", "ausr") +
      '<div class="bziele">' + bx("Purpose", bt(c, "zweck", "klein"), "", "zweck") + bx("Obstacle", bt(c, "hind", "klein"), "", "hind") +
      bx("Ziele", c.ziele.map(function(z, i){ return S === "sl" ? '<div class="bzr">' + bi(c, "ziele." + i, "zl") + zpips(i, n(c.zp[i]), null, null, "bpip") + "</div>" : bi(c, "ziele." + i, "zl"); }).join(""), "", "ziel", -1) + "</div></div>";
    if(S === "mb") h += '<div class="bmet"><div class="bmkopf"><h3>Metallkünste</h3>' + [["Allomantie", "allo"], ["Ferrochemie", "fer"]].map(function(a){
      return '<div class="bmk"><b>' + a[0] + "</b>" + [["Mod", "mod"], ["Reichweite", "rng"], ["Würfel", "die"]].map(function(b){ return "<div><small>" + b[0] + "</small>" + bd(c, a[1] + "." + b[1], "c") + "</div>"; }).join("") + "</div>";
    }).join("") + '</div><div class="bkarten">' + c.met.map(function(M, i){
      return '<section class="bb bkarte"><h4>Metall<button class="bdd" onclick="MBB.p(this,event,\'met\',' + i + ')" aria-label="Auswahl">▾</button><label class="bzk"><button class="mzk' + (M.z ? " an" : "") + '" onclick="MBB.zk(' + i + ')"></button>Metalborn-Ziel erfüllt</label></h4>' +
        bi(c, "met." + i + ".m", "gross") + '<div class="bkw"><div><small>Wirkung</small>' + bt(c, "met." + i + ".eff", "mittel") + '</div><div class="blad"><small>Ladungen/Phiolen</small>' + bi(c, "met." + i + ".lad", "c") + "</div></div>" +
        '<small class="btl">Talente<button class="bdd" onclick="MBB.p(this,event,\'mtal\',' + i + ')" aria-label="Auswahl">▾</button></small>' + bt(c, "met." + i + ".tal", "mittel") + "</section>";
    }).join("") + "</div></div>";
    h += '<div class="bgrid3">' + bx("Aussehen", bt(c, "aus", "mittel")) + bx("Talente, Fortsetzung", bt(c, "tal2", "mittel"), "", "tal2") + bx("Notizen", bt(c, "notiz", "mittel")) + bx("Connections", bt(c, "verb", "mittel")) + "</div>";
    return '<div class="mbbreit">' + h + "</div>";
  }

  /* ---------- Leiste ---------- */
  var IC = {
    vorlage:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-3.8 3-6 7-6s7 2.2 7 6"/></svg>',
    zufall:'<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="3"/><circle cx="8.5" cy="8.5" r=".9" fill="currentColor"/><circle cx="15.5" cy="8.5" r=".9" fill="currentColor"/><circle cx="12" cy="12" r=".9" fill="currentColor"/><circle cx="8.5" cy="15.5" r=".9" fill="currentColor"/><circle cx="15.5" cy="15.5" r=".9" fill="currentColor"/></svg>',
    leeren:'<svg viewBox="0 0 24 24"><path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1"/><path d="M3.5 4v5h5"/></svg>',
    teilen:'<svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.3 10.7l7.4-4.3M8.3 13.3l7.4 4.3"/></svg>',
    sichern:'<svg viewBox="0 0 24 24"><path d="M12 4v11"/><path d="M7 11l5 5 5-5"/><path d="M5 20h14"/></svg>',
    laden:'<svg viewBox="0 0 24 24"><path d="M12 16V5"/><path d="M7 9l5-5 5 5"/><path d="M5 20h14"/></svg>',
    pdf:'<svg viewBox="0 0 24 24"><path d="M5 3h11l4 4v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M7.5 3v5h8V3"/><rect x="7" y="13" width="10" height="8"/></svg>',
    breit:'<svg viewBox="0 0 24 24"><rect x="2.5" y="6" width="19" height="12" rx="1.5"/><path d="M8 6v12M16 6v12"/></svg>',
    orig:'<svg viewBox="0 0 24 24"><rect x="6" y="2.5" width="12" height="19" rx="1.5"/><path d="M9 7h6M9 11h6M9 15h4"/></svg>',
    weg:'<svg viewBox="0 0 24 24"><path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6 7l1 13h10l1-13"/></svg>'
  };
  function knopf(ic, hint, on){ return '<button class="ib" data-hint="' + hint + '" aria-label="' + hint + '" onclick="' + on + '">' + IC[ic] + "</button>"; }
  function leiste(c){
    var chips = ST.l.map(function(x){ return '<a class="' + (x.id === c.id ? "on" : "") + '" onclick="go(\'' + R + '/' + x.id + '\')">' + e(x.name || "Ohne Namen") + "</a>"; }).join("");
    return '<div class="mbleiste noprint"><div class="mbch">' + chips + '<a class="neu" onclick="MBB.neu()" data-hint="Neuen Bogen anlegen" aria-label="Neuen Bogen anlegen">+</a></div><div class="mba">' +
      knopf("zufall", "Zufälliger Charakter", "MBB.zufall()") + '<button class="ib" data-hint="' + (S === "mb" ? "Vorlage: Build oder Vermächtnis" : "Vorlage: Build aus dem Handbook") + '" aria-label="Vorlage" onclick="MBB.p(this,event,\'vorlage\')">' + IC.vorlage + "</button>" +
      knopf("leeren", "Bogen leeren", "MBB.leeren()") + knopf("teilen", "Link teilen", "MBB.teilen()") + knopf("sichern", "Als Datei sichern", "MBB.json()") +
      '<label class="ib" data-hint="Datei laden" aria-label="Datei laden">' + IC.laden + '<input type="file" accept=".json,application/json" hidden onchange="MBB.ladeJson(this)"></label>' +
      knopf("pdf", "Als PDF speichern", "MBB.pdf(this)") + '<button class="ib mbans" data-hint="Ansicht wechseln (breit / Original)" aria-label="Ansicht wechseln" onclick="MBB.ansicht()"><span class="ib-b">' + IC.orig + '</span><span class="ib-o">' + IC.breit + "</span></button>" +
      knopf("weg", "Bogen löschen", "MBB.weg()") + "</div></div>";
  }

  /* ---------- Ansicht ---------- */
  function view(){
    var h = (location.hash || "").slice(1).split("/"), id = h[3], c;
    if(id === "s" && h[4]){
      var roh = h[4]; history.replaceState(null, "", "#" + R);
      dekodieren(roh).then(function(o){ if(!o){ alert("Der Link ist beschädigt."); return; } if(window.LK) LK.an(); anlegen(o); });
      return '<div class="mbw"></div>';
    }
    if(id) ST.cur = id;
    c = cur() || ST.l[0];
    if(!c){ c = neu(); ST.l.push(c); }
    ST.cur = c.id; sichern();
    return ('<div class="mbw v-' + (ST.ans || "auto") + ' set-' + S + '">' + leiste(c) + seiten(c) + breit(c) + "</div>").replace(/MBB\./g, N + ".");
  }
  function breitFit(){ document.querySelectorAll(".mbw .bsk input.kn").forEach(function(el){ el.style.fontSize = ""; var fs = 14; while(el.scrollWidth > el.clientWidth + 1 && fs > 8){ fs -= .5; el.style.fontSize = fs + "px"; } }); }
  function nach(){ document.querySelectorAll(".mbp .mt,.mbp .mi").forEach(passen); breitFit(); }
  /* Schriftstaffelung: lange Einträge werden kleiner, nie abgeschnitten (in cqw, damit Druck und PDF gleich bleiben) */
  function passen(el){
    var p = el.closest(".mbp"); if(!p || !p.offsetWidth) return;
    el.style.fontSize = ""; var fs = parseFloat(getComputedStyle(el).fontSize), min = fs * 0.5, W = p.offsetWidth;
    var zu = el.tagName === "TEXTAREA" ? function(){ return el.scrollHeight > el.clientHeight + 1; } : function(){ return el.scrollWidth > el.clientWidth + 1; };
    if(!zu()) return;
    while(zu() && fs > min){ fs -= 0.5; el.style.fontSize = (fs / W * 100).toFixed(3) + "cqw"; }
  }
  function sync(c){
    var a = document.activeElement;
    document.querySelectorAll(".mbw [data-k]").forEach(function(el){ if(el !== a){ var v = String(hol(c, el.dataset.k)); if(el.value !== v){ el.value = v; passen(el); } } });
    document.querySelectorAll(".mbw [data-d]").forEach(function(el){ if(el !== a){ var v = String(dv(c, el.dataset.d)); if(el.value !== v){ el.value = v; passen(el); } } });
    document.querySelectorAll(".mbw [data-mod]").forEach(function(el){ el.textContent = mod(c, el.dataset.mod); });
    document.querySelectorAll(".mbw [data-rk]").forEach(function(el){ el.classList.toggle("an", +el.dataset.n <= rang(c, el.dataset.rk)); });
    document.querySelectorAll(".mbw [data-zp]").forEach(function(el){ el.classList.toggle("an", +el.dataset.n <= n(c.zp[+el.dataset.zp])); });
    document.querySelectorAll(".mbw .mzk[onclick]").forEach(function(el){ var m = /zk\((\d)\)/.exec(el.getAttribute("onclick")); if(m) el.classList.toggle("an", !!c.met[+m[1]].z); });
    breitFit();
    var ch = document.querySelector(".mbch a.on"); if(ch) ch.textContent = c.name || "Ohne Namen";
  }
  function i(el){
    var c = cur(); if(!c) return;
    if(el.dataset.d){ if(el.value === "") delete c.ov[el.dataset.d]; else c.ov[el.dataset.d] = el.value; }
    else setz(c, el.dataset.k, el.value);
    sichern(); passen(el); sync(c);
  }
  function rk(k, nr){
    var c = cur(); if(!c) return; var r = rang(c, k), v = r === nr ? nr - 1 : nr;
    if(/^x\d$/.test(k)) c.extra[+k[1]].r = v; else c.rang[k] = v;
    sichern(); sync(c);
  }
  function zp(i, nr){ var c = cur(); if(!c) return; var v = n(c.zp[i]); c.zp[i] = v === nr ? nr - 1 : nr; sichern(); sync(c); }
  function zk(nr){ var c = cur(); if(!c) return; c.met[nr].z = c.met[nr].z ? 0 : 1; sichern(); sync(c); }

  /* ---------- Auswahllisten: Kategorien (zugeklappt) + Suche + angedocktes „i“ ---------- */
  function anh(c, k, v){ var a = String(c[k] || "").replace(/\s+$/, ""); c[k] = a ? a + "\n" + v : v; }
  function effekt(M, art){ var A = M[art]; if(!A) return ""; var kk = art === "a" ? M.ka : M.kf; return (kk ? kk[0] + ". " : "") + A.kr.map(function(k){ return k.t + " (" + (AKT[k.akt] || k.akt) + (k.d ? "; " + rein(k.d) : "") + ")"; }).join(" · "); }
  function gruppen(items){ var G = [], m = {}; items.forEach(function(it){ var g = it.g || ""; if(!m[g]){ m[g] = {g:g, x:[]}; G.push(m[g]); } m[g].x.push(it); }); return G; }
  function pfadWerte(c, P){
    var d = D(); if(!P) return;
    var sk = P.sk;
    if(sk){
      if(SK.some(function(z){ return z[0] === sk; })){ if(rang(c, sk) < 1) c.rang[sk] = 1; }
      else if(/^(Allomancy|Feruchemy)$/.test(sk)){
        var j = -1; c.extra.forEach(function(z, q){ if(z.n === sk) j = q; });
        if(j < 0){ c.extra.some(function(z, q){ if(!z.n){ j = q; return true; } }); if(j >= 0){ c.extra[j].n = sk; c.extra[j].a = sk === "Allomancy" ? "WIL" : "INT"; } }
        if(j >= 0 && n(c.extra[j].r) < 1) c.extra[j].r = 1;
      }
    }
    var kt = d.tal.filter(function(t){ return t.g.indexOf(P.t) === 0 && /Key\)/.test(t.t); })[0];
    if(kt && String(c.tal || "").indexOf(kt.t) < 0) anh(c, "tal", kt.t + " (" + (AKT[kt.akt] || kt.akt) + "): " + kt.kurz);
  }
  function auswahl(c, kind, arg){
    var d = D();
    switch(kind){
      case "abst": return {G:gruppen(d.abst.map(function(a){ return {t:a.t + (a.era ? " (Ära " + a.era + ")" : ""), i:a.i, v:a.t}; })), set:function(it){ c.abst = it.v; }};
      case "pfade": if(S === "sl") return {G:[{g:"Heroische Pfade", x:d.pfade.map(function(p){ return {t:p.t, i:p.i, v:p.t, P:p}; })}, {g:"Radiante Orden", x:d.orden.map(function(o){ return {t:o.t, i:o.i, v:o.t}; })}].concat(gruppen(d.spez.map(function(s){ return {g:"Spezialisierungen: " + s.g, t:s.t, i:s.i, v:s.t}; }))),
        set:function(it){ var a = String(c.pfade || "").trim(); c.pfade = a ? a + ", " + it.v : it.v; pfadWerte(c, it.P); }};
        return {G:[{g:"Heroische Pfade", x:d.pfade.map(function(p){ return {t:p.t, i:p.i, v:p.t, P:p}; })}, {g:"Metallgeborenen-Pfade", x:d.mpfade.map(function(p){ return {t:p.t + (p.era ? " (Ära " + p.era + ")" : ""), i:p.i, v:p.t, P:p}; })}].concat(gruppen(d.spez.map(function(s){ return {g:"Spezialisierungen: " + s.g, t:s.t, i:s.i, v:s.t}; }))),
        set:function(it){ var a = String(c.pfade || "").trim(); c.pfade = a ? a + ", " + it.v : it.v; pfadWerte(c, it.P); }};
      case "tal": case "tal2": return {G:gruppen(d.tal.map(function(t){ return {g:t.g, t:t.t, i:t.i, v:t.t + " (" + (AKT[t.akt] || t.akt) + "): " + t.kurz}; })), set:function(it){ anh(c, kind, it.v); }};
      case "exp": var util = d.util;
        return {G:[{g:"Kultur (Cultural)", x:d.kult.map(function(k){ return {t:k.t + (k.era ? " (Ära " + k.era + ")" : ""), i:k.i, v:k.t}; })}, {g:"Nutzen (Utility)", x:util.map(function(u){ return {t:u, v:u}; })},
          {g:"Waffen (Weapon)", x:d.waffen.filter(function(w){ return w.cat !== "x"; }).map(function(w){ return {t:w.t, i:w.i, v:w.t}; }).concat([{t:"Improvised Weapon", v:"Improvised Weapon"}, {t:"Unarmed Attacks", v:"Unarmed Attacks"}])},
          {g:"Rüstung (Armor)", x:d.ruest.filter(function(r){ return !r.nur; }).map(function(r){ return {t:r.t, i:r.i, v:r.t}; })}],
          set:function(it){ anh(c, "exp", it.v); }};
      case "waffen": return {G:gruppen(d.waffen), set:function(it){ anh(c, "waffen", it.v); }};
      case "ausr": return {G:gruppen(d.kits.map(function(k){ return {g:k.g, t:k.t, i:k.i, k:k.k}; })).concat(gruppen(d.ruest)).concat(gruppen(d.ausr)),
        set:function(it){ if(it.k){ anh(c, "ausr", it.k.n + "\nWaffen: " + it.k.w + "\nRüstung: " + it.k.r + "\n" + it.k.a); } else anh(c, "ausr", it.v); }};
      case "zust": return {G:[{g:"Conditions", x:d.zust.map(function(z){ return {t:z.t, i:z.i, v:z.t}; })}], set:function(it){ anh(c, "zust", it.v); }};
      case "zweck": return {G:[{g:"Beispiele", x:d.zweck.map(function(z){ return {t:z.t, i:z.i, v:z.t}; })}], set:function(it){ c.zweck = it.v; }};
      case "hind": return {G:[{g:"Beispiele", x:d.hind.map(function(z){ return {t:z.t, i:z.i, v:z.t}; })}], set:function(it){ c.hind = it.v; }};
      case "ziel": return {G:[{g:"Beispiele", x:d.ziele.map(function(z){ return {t:z.t, i:z.i, v:z.t}; })}], set:function(it){ var j = c.ziele.indexOf(""); c.ziele[j < 0 ? 8 : j] = it.v; }};
      case "extra": if(S === "sl") return {G:[{g:"Surges", x:SURGES.map(function(g){ return {t:g[0] + " (" + g[1] + ")", v:g}; })}, {g:"Leeren", x:[{t:"– Zeile leeren –", v:["", ""]}]}], set:function(it){ c.extra[arg].n = it.v[0]; c.extra[arg].a = it.v[1]; if(!it.v[0]) c.extra[arg].r = 0; }};
        return {G:[{g:"Metallkünste", x:[{t:"Allomancy (WIL)", v:["Allomancy", "WIL"]}, {t:"Feruchemy (INT)", v:["Feruchemy", "INT"]}]}, {g:"Leeren", x:[{t:"– Zeile leeren –", v:["", ""]}]}],
        set:function(it){ c.extra[arg].n = it.v[0]; c.extra[arg].a = it.v[1]; if(!it.v[0]) c.extra[arg].r = 0; }};
      case "met": return {G:[["a", "Allomantie"], ["f", "Feruchemie"]].map(function(a){ return {g:a[1], x:d.metalle.filter(function(M){ return M[a[0]]; }).map(function(M){
          var kk = a[0] === "a" ? M.ka : M.kf; return {t:M.t + (kk ? " – " + kk[1].split(" · ")[0] : "") + (M.era ? " (Ära " + M.era + ")" : ""), i:(kk ? kk[0] + " · " + kk[1] + "\n\n" : "") + M[a[0]].i, M:M, a:a[0]}; })}; }),
        set:function(it){ var X = c.met[arg], kk = it.a === "a" ? it.M.ka : it.M.kf; X.m = it.M.t + " (" + (it.a === "a" ? "Allomantie" : "Feruchemie") + (kk ? " · " + kk[1].split(" · ")[0] : "") + ")"; X.a = it.a; X.id = it.M.id; X.eff = effekt(it.M, it.a); }};
      case "mtal": var X = c.met[arg], M = d.metalle.filter(function(m){ return m.id === X.id; })[0];
        if(!M || !M[X.a]) return {G:[], leer:"Wähle zuerst ein Metall."};
        return {G:[{g:"Talente: " + M.t, x:M[X.a].tal.map(function(t){ return {t:t.t, i:t.i, v:t.t + " (" + (AKT[t.akt] || t.akt) + "): " + t.kurz}; })}], set:function(it){ var a = String(X.tal || "").replace(/\s+$/, ""); X.tal = a ? a + "\n" + it.v : it.v; }};
      case "vorlage": return {G:gruppen(d.builds).concat(gruppen(d.erbe)), neu:1, set:function(it){ if(it.b) build(it); else vorlage(it.x); }};
    }
    return null;
  }
  function popWeg(){ document.querySelectorAll(".mbpop,.mbinfo").forEach(function(x){ x.remove(); }); }
  document.addEventListener("click", function(ev){ if(!ev.target.closest(".mbpop,.mbinfo")) popWeg(); });
  document.addEventListener("keydown", function(ev){ if(ev.key === "Escape" && document.querySelector(".mbpop")){ popWeg(); ev.stopPropagation(); } }, true);
  function info(pop, btn, it){
    var o = document.querySelector(".mbinfo"); if(o) o.remove();
    pop.querySelectorAll(".sel").forEach(function(x){ x.classList.remove("sel"); }); btn.classList.add("sel");
    var r = pop.getBoundingClientRect(), d = document.createElement("div"); d.className = "mbinfo";
    d.innerHTML = "<h4>" + e(it.t) + "</h4><p>" + e(it.i || "").replace(/\n/g, "<br>") + "</p>";
    var rechts = r.right + 360 < innerWidth; d.style.top = r.top + "px"; d.style.maxHeight = r.height + "px";
    d.style.left = (rechts ? r.right - 1 : r.left - 360 + 1) + "px"; d.classList.add(rechts ? "re" : "li");
    document.body.appendChild(d);
  }
  function p(btn, ev, kind, arg){
    ev.stopPropagation(); var alt = document.querySelector(".mbpop"), gleich = alt && alt.dataset.k === kind + arg; popWeg(); if(gleich) return;
    var c = cur(); if(!c) return; var A = auswahl(c, kind, arg); if(!A) return;
    var pop = document.createElement("div"); pop.className = "mbpop"; pop.dataset.k = kind + arg;
    var viele = A.G.length > 1;
    pop.innerHTML = '<input class="mbsu" placeholder="Suchen …">' + '<div class="mbli">' + (A.G.length ? A.G.map(function(g, gi){
      return '<div class="mbg' + (viele ? "" : " auf") + '"><button class="mbgh">' + e(g.g) + " <small>" + g.x.length + '</small></button><div class="mbgx">' + g.x.map(function(it, ii){
        return '<div class="mbz" data-s="' + e((it.t + " " + g.g).toLowerCase()) + '"><button class="mbn" data-g="' + gi + '" data-i="' + ii + '">' + e(it.t) + "</button>" + (it.i ? '<button class="mbi" data-g="' + gi + '" data-j="' + ii + '" aria-label="Info">i</button>' : "") + "</div>";
      }).join("") + "</div></div>";
    }).join("") : '<div class="mbleer">' + e(A.leer || "–") + "</div>") + "</div>";
    var r = btn.getBoundingClientRect();
    pop.style.left = Math.max(8, Math.min(r.left, innerWidth - 348)) + "px"; pop.style.top = (r.bottom + 4) + "px";
    document.body.appendChild(pop);
    var hh = pop.getBoundingClientRect().height; if(r.bottom + 4 + hh > innerHeight - 8) pop.style.top = Math.max(8, innerHeight - hh - 8) + "px";
    var su = pop.querySelector(".mbsu"); su.focus();
    su.addEventListener("input", function(){
      var s = su.value.toLowerCase().trim(); var io = document.querySelector(".mbinfo"); if(io) io.remove();
      pop.querySelectorAll(".mbz").forEach(function(z){ z.style.display = !s || z.dataset.s.indexOf(s) >= 0 ? "" : "none"; });
      pop.querySelectorAll(".mbg").forEach(function(g){ var treffer = [].some.call(g.querySelectorAll(".mbz"), function(z){ return z.style.display !== "none"; }); g.style.display = treffer ? "" : "none"; g.classList.toggle("such", !!s); });
    });
    pop.addEventListener("click", function(x){
      x.stopPropagation(); var b = x.target.closest("button"); if(!b) return;
      if(b.classList.contains("mbgh")){ b.parentNode.classList.toggle("auf"); return; }
      if(b.dataset.j != null){ info(pop, b, A.G[+b.dataset.g].x[+b.dataset.j]); return; }
      if(b.dataset.i != null){ var it = A.G[+b.dataset.g].x[+b.dataset.i]; popWeg(); A.set(it); if(!A.neu){ sichern(); sync(c); nach(); } }
    });
  }

  /* ---------- Zufall, Vorlage, Leeren, Teilen, Datei, PDF ---------- */
  var NAMEN = ["Arel Tovane","Brissa Lenhart","Corran Vell","Dalia Ashfield","Edrin Coltane","Fenna Marrow","Garret Hollis","Ilsa Brevenne","Jorek Tamsin","Kessa Drew","Lorin Achard","Mirela Stane","Nolan Brask","Orrin Calloway","Perrin Vesk","Rhea Danforth","Soren Lyle","Tamsin Orvel","Varra Kettle","Wendel Shay"];
  function wurf(s){ var m = /(\d+)d(\d+)/.exec(s || ""); if(!m) return 0; var t = 0; for(var i = 0; i < +m[1]; i++) t += 1 + Math.floor(Math.random() * +m[2]); return t; }
  function zufall(){
    if(S === "sl") return zufallSl();
    var d = D(), era = Math.random() < .5 ? 1 : 2, c = neu();
    var ab = Math.random() < .8 ? "mensch" : Math.random() < .5 ? "kandra" : (era === 2 ? "koloss" : "mensch");
    var A = d.abst.filter(function(a){ return a.id === ab; })[0]; c.abst = A ? A.t : "Menschen";
    var punkte = ab === "kandra" ? 6 : 12, att = {str:0, spd:0, int:0, wil:0, awa:0, pre:0}, ks = Object.keys(att);
    while(punkte > 0){ var k = pk(ks); if(att[k] < (ab === "koloss" && k === "str" ? 4 : 3)){ att[k]++; punkte--; } }
    ks.forEach(function(k){ c.att[k] = String(att[k]); });
    var w = 1 + Math.floor(Math.random() * 20), mp = w <= 4 ? null : era === 1 ? (w <= 14 ? "misting" : w <= 17 ? "mistborn" : "feruchemist") : (w <= 9 ? "ferring" : w <= 14 ? "misting" : w <= 17 ? pk(["ferring", "misting"]) : "twinborn");
    var H = pk(d.pfade), MP = mp && d.mpfade.filter(function(x){ return x.id === mp; })[0];
    var metalle = d.metalle.filter(function(M){ return !M.era || M.era === era; });
    var mA = MP && /misting|twinborn/.test(mp) ? pk(metalle.filter(function(M){ return M.a && M.id !== "atium" && M.id !== "duralumin"; })) : null;
    var mF = MP && /ferring|twinborn/.test(mp) ? pk(metalle.filter(function(M){ return M.f; })) : null;
    var tal = [], key = function(g){ return d.tal.filter(function(t){ return t.g.indexOf(g) === 0 && /Key\)/.test(t.t); })[0]; };
    var start = MP ? MP.sk : H.sk;
    if(MP){ var kt = key(MP.t); if(kt) tal.push(kt); }
    var hk = key(H.t); if(hk) tal.push(hk);
    if(!MP && ab === "mensch"){ var H2 = pk(d.pfade.filter(function(p){ return p.t !== H.t; })), k2 = key(H2.t); if(k2) tal.push(k2); c.pfade = H.t + ", " + H2.t; }
    else c.pfade = (MP ? MP.t + (mA ? " (" + mA.t + ")" : "") + (mF ? " (" + mF.t + ")" : "") + ", " : "") + H.t;
    if(ab !== "mensch"){ var gk = ab === "kandra" ? "Kandra" : "Koloss-Blütige", nf = d.tal.filter(function(t){ return t.g === gk && /Key\)/.test(t.t); })[0]; if(nf) tal.unshift(nf); }
    c.tal = tal.map(function(t){ return t.t + " (" + (AKT[t.akt] || t.akt) + "): " + t.kurz; }).join("\n");
    var x = 0;
    if(MP && /misting|mistborn|twinborn/.test(mp)) c.extra[x++] = {n:"Allomancy", a:"WIL", r:0};
    if(MP && /ferring|feruchemist|twinborn/.test(mp)) c.extra[x++] = {n:"Feruchemy", a:"INT", r:0};
    var sk = SK.map(function(s){ return s[0]; }).concat(c.extra.filter(function(z){ return z.n; }).map(function(z, j){ return "x" + j; }));
    var plus = function(k){ if(/^x\d$/.test(k)) c.extra[+k[1]].r = n(c.extra[+k[1]].r) + 1; else c.rang[k] = n(c.rang[k]) + 1; };
    var stk = /allomancy/i.test(start) ? "x0" : /feruchemy/i.test(start) ? (c.extra[0].n === "Feruchemy" ? "x0" : "x1") : start;
    plus(stk);
    var r = 4; while(r > 0){ var s = pk(sk); if(rang(c, s) < 2){ plus(s); r--; } }
    var met = [];
    if(mA) met.push([mA, "a"]); if(mF) met.push([mF, "f"]);
    met.forEach(function(m, j){ var kk = m[1] === "a" ? m[0].ka : m[0].kf; c.met[j] = {m:m[0].t + " (" + (m[1] === "a" ? "Allomantie" : "Feruchemie") + (kk ? " · " + kk[1].split(" · ")[0] : "") + ")", a:m[1], id:m[0].id, z:0, eff:effekt(m[0], m[1]), lad:"", tal:""}; });
    var kul = d.kult.filter(function(k){ return !k.era || k.era === era; }), ex = [];
    while(ex.length < 2){ var kk2 = pk(kul).t; if(ex.indexOf(kk2) < 0) ex.push(kk2); }
    var weitere = ["Animal Care","Engineering","Equipment Crafting","Military Strategy","Religion","Riding Horses"].concat(d.waffen.filter(function(w){ return w.cat !== "x"; }).map(function(w){ return w.t; }));
    for(var j = 0; j < att.int; j++){ var wx = pk(weitere); if(ex.indexOf(wx) < 0) ex.push(wx); }
    c.exp = ex.join("\n");
    var kit = pk(d.kits.filter(function(k){ return (k.t !== "Keeper Kit" || /ferring|feruchemist|twinborn/.test(mp || "")) && (k.t !== "Runaway Kit" || /misting|mistborn|twinborn/.test(mp || "")); })).k;
    c.waffen = /^keine$/i.test(kit.w) ? "" : kit.w; c.ausr = kit.n + "\nRüstung: " + kit.r + "\n" + kit.a + (kit.h ? "\n" + kit.h[0] : "");
    c.box = kit.c ? String(wurf(kit.c[0]) * (era === 2 ? 10 : 1)) : "0";
    c.zweck = pk(d.zweck).t; c.hind = pk(d.hind).t; c.ziele[0] = pk(d.ziele).t;
    c.name = pk(NAMEN); c.stufe = "1";
    c.notiz = "Ära " + era;
    c.hp = String(auto(c, "hp.max")); c.fo = String(auto(c, "fo.max")); c.inv = String(auto(c, "inv.max"));
    platz(c); go(R + "/" + c.id); render(); toast("Zufälliger Charakter angelegt");
  }
  function build(B){
    var d = D(), c = neu(), P = (B.b || []).map(rein), alle = P.join(" "), ohneZiel = P.filter(function(x){ return !/^Strebe/.test(x); }).join(" ");
    c.pfade = B.pfad;
    var abst = S === "sl" ? (/Wähle (die )?Singer-Abstammung/.test(alle) ? "Singer" : "Mensch") : (/Kandra-Abstammung/.test(alle) ? "Kandra" : /[Kk]oloss-blütige Abstammung/.test(alle) ? "Koloss-Blütige" : "Menschen");
    c.abst = abst;
    var ex = /Expertises? ([^.]+?)\./.exec(alle); if(ex && !/beliebig/.test(ex[1])) c.exp = ex[1].replace(/^(die|deiner Wahl)\s+/, "").split(/,\s*|\s+und\s+/).filter(function(x){ return /^[A-Z]/.test(x); }).join("\n");
    var satz = (/Beginne mit ([^.]+)\./.exec(alle) || [, ""])[1], hoch = [];
    var treffer = ATT.map(function(a){ return [satz.indexOf(a[1]), a[1]]; }).filter(function(x){ return x[0] >= 0; }).sort(function(a, b){ return a[0] - b[0]; });
    treffer.forEach(function(t){ var vor = satz.slice(0, t[0]); if(/entweder [^,]*oder\s+$/.test(vor) || /entweder\s+hohe[mrn]?\s+\S+\s+oder\s+$/.test(vor)) return; if(hoch.length < 2) hoch.push(t[1]); });
    var pool = abst === "Kandra" ? [2, 2, 1, 1, 0, 0] : [3, 3, 2, 2, 1, 1], pi = hoch.length;
    ATT.forEach(function(a){ var j = hoch.indexOf(a[1]); c.att[a[0]] = String(j >= 0 ? pool[j] : (pool[pi++] || 0)); });
    var plus = function(nm, v){ nm = nm.trim(); if(SK.some(function(z){ return z[0] === nm; })){ c.rang[nm] = n(c.rang[nm]) + v; return; }
      var ab = (SURGES.filter(function(g){ return g[0] === nm; })[0] || [])[1] || (/Allomancy/.test(nm) ? "WIL" : /Feruchemy/.test(nm) ? "INT" : "");
      var x = c.extra.filter(function(z){ return z.n === nm; })[0] || c.extra.filter(function(z){ return !z.n; })[0]; if(x){ x.n = nm; x.a = ab; x.r = n(x.r) + v; } };
    var st = /Zusätzlich zum ([A-Za-z ]+?)-Skill-Rang/.exec(alle); if(st) plus(st[1], 1);
    var rg = /steckst du (.+?)\./.exec(alle);
    if(rg){ var seg = rg[1].replace(/Skill-(Rang|Ränge)/g, "$1"), re = /(\d) (?:Rang|Ränge) (entweder )?in /g, M = [], mm;
      while((mm = re.exec(seg))) M.push({n:+mm[1], ent:!!mm[2], a:mm.index, e:re.lastIndex});
      M.forEach(function(m, k){ var t = seg.slice(m.e, k + 1 < M.length ? M[k + 1].a : seg.length).replace(/[,\s]*(und\s*)?(je\s*)?$/, "");
        (m.ent ? [t.split(/\s+oder\s+/)[0]] : t.split(/,\s*|\s+und\s+/)).forEach(function(sn){ if(sn.trim()) plus(sn, m.n); }); }); }
    var tal = d.tal.filter(function(t){ var base = t.t.replace(/\s*\([^)]*Key\)$/, ""); return base.length > 3 && ohneZiel.indexOf(base) >= 0; });
    var seen = {}; tal = tal.filter(function(t){ if(seen[t.t]) return false; seen[t.t] = 1; return true; });
    c.tal = tal.map(function(t){ return t.t + " (" + (AKT[t.akt] || t.akt) + "): " + t.kurz; }).join("\n");
    var kit = d.kits.filter(function(k){ return ohneZiel.indexOf(k.t.replace(/ Kit$/, "")) >= 0; })[0];
    if(kit){ c.waffen = /^keine$/i.test(kit.k.w || "") ? "" : kit.k.w; c.ausr = kit.k.n + "\nRüstung: " + kit.k.r + "\n" + kit.k.a; }
    c.notiz = B.t + " (" + B.pfad + "-Build)\n\n" + P.join("\n\n");
    c.hp = String(auto(c, "hp.max")); c.fo = String(auto(c, "fo.max")); c.inv = String(auto(c, "inv.max"));
    platz(c); go(R + "/" + c.id); render(); toast("Vorlage „" + B.t + "“ angelegt");
  }
  function zufallSl(){
    var d = D(), c = neu(), sing = Math.random() < .25;
    c.abst = sing ? "Singer" : "Mensch";
    var att = {str:0, spd:0, int:0, wil:0, awa:0, pre:0}, ks = Object.keys(att), punkte = 12;
    while(punkte > 0){ var k = pk(ks); if(att[k] < 3){ att[k]++; punkte--; } }
    ks.forEach(function(k){ c.att[k] = String(att[k]); });
    var H = pk(d.pfade), key = function(g){ return d.tal.filter(function(t){ return t.g === g && /Key\)/.test(t.t); })[0]; }, tal = [key(H.t)];
    if(sing) tal.push(key("Singer")); else { var H2 = pk(d.pfade.filter(function(p){ return p.t !== H.t; })); tal.push(key(H2.t)); }
    c.pfade = H.t;
    c.tal = tal.filter(Boolean).map(function(t){ return t.t + " (" + (AKT[t.akt] || t.akt) + "): " + t.kurz; }).join("\n");
    if(H.sk && SK.some(function(z){ return z[0] === H.sk; })) c.rang[H.sk] = 1;
    var r = 4; while(r > 0){ var s2 = pk(SK)[0]; if(rang(c, s2) < 2){ c.rang[s2] = rang(c, s2) + 1; r--; } }
    var ex = []; while(ex.length < 2){ var kk = pk(d.kult).t; if(ex.indexOf(kk) < 0) ex.push(kk); }
    var weitere = d.util.concat(d.waffen.filter(function(w){ return w.cat !== "x"; }).map(function(w){ return w.t; }));
    for(var j = 0; j < att.int; j++){ var wx = pk(weitere); if(ex.indexOf(wx) < 0) ex.push(wx); }
    c.exp = ex.join("\n");
    var kit = pk(d.kits).k; c.waffen = /^keine$/i.test(kit.w || "") ? "" : kit.w; c.ausr = kit.n + "\nRüstung: " + (kit.r || "keine") + "\n" + kit.a;
    var gw = /(\d+)W(\d+)/.exec((kit.c || [])[0] || ""); c.box = gw ? String(wurf(gw[1] + "d" + gw[2])) : "0";
    c.zweck = pk(d.zweck).t; c.hind = pk(d.hind).t; c.ziele[0] = pk(d.ziele).t;
    c.name = pk(NAMEN_SL); c.stufe = "1";
    c.hp = String(auto(c, "hp.max")); c.fo = String(auto(c, "fo.max")); c.inv = String(auto(c, "inv.max"));
    platz(c); go(R + "/" + c.id); render(); toast("Zufälliger Charakter angelegt");
  }
  var NAMEN_SL = ["Avalan","Benrel","Caelith","Dorvan","Eshara","Farel","Gavrin","Halshi","Ilnar","Jesk","Kerrin","Lessa","Morvan","Narel","Oruth","Pelna","Rasha","Sevrin","Teleth","Varo"];
  function vorlage(x){
    var c = neu(); c.exp = rein(x.x);
    c.notiz = "Vermächtnis: " + x.n + " (" + rein(x.v) + ")\n\n" + (x.f || []).map(function(f){ return "• " + rein(f); }).join("\n");
    platz(c); go(R + "/" + c.id); render(); toast("Vorlage „" + x.n + "“ angelegt");
  }
  function leeren(){ var c = cur(); if(!c || !confirm("Alle Einträge dieses Bogens löschen?")) return; var id = c.id, l = neu(); l.id = id; ST.l[ST.l.indexOf(c)] = l; sichern(); render(); }
  function weg(){ var c = cur(); if(!c || !confirm("Bogen „" + (c.name || "Ohne Namen") + "“ löschen?")) return; ST.l = ST.l.filter(function(x){ return x !== c; }); ST.cur = ST.l[0] ? ST.l[0].id : null; sichern(); go(R); render(); }
  function toast(t){ var d = document.createElement("div"); d.className = "mbtoast"; d.textContent = t; document.body.appendChild(d); setTimeout(function(){ d.remove(); }, 2400); }
  function b64(u8){ var s = ""; for(var i = 0; i < u8.length; i++) s += String.fromCharCode(u8[i]); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }
  function unb64(s){ s = s.replace(/-/g, "+").replace(/_/g, "/"); while(s.length % 4) s += "="; var b = atob(s), u = new Uint8Array(b.length); for(var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  function strom(u8, S){ return new Response(new Blob([u8]).stream().pipeThrough(new S("deflate-raw"))).arrayBuffer().then(function(a){ return new Uint8Array(a); }); }
  function kodieren(c){
    var o = JSON.parse(JSON.stringify(c)); delete o.id; var u = new TextEncoder().encode(JSON.stringify(o));
    if(window.CompressionStream) return strom(u, CompressionStream).then(function(z){ return "z" + b64(z); });
    return Promise.resolve("j" + b64(u));
  }
  function dekodieren(s){
    try{
      var art = s[0], u = unb64(s.slice(1));
      var p = art === "z" ? strom(u, DecompressionStream) : Promise.resolve(u);
      return p.then(function(x){ return JSON.parse(new TextDecoder().decode(x)); }).catch(function(){ return null; });
    }catch(e){ return Promise.resolve(null); }
  }
  function teilen(){
    var c = cur(); if(!c) return;
    kodieren(c).then(function(s){
      var url = location.href.split("#")[0] + "#" + R + "/s/" + s;
      if(navigator.share && matchMedia("(pointer:coarse)").matches){ navigator.share({title:TITEL + " – " + (c.name || "Charakterbogen"), url:url}).catch(function(){}); return; }
      if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(function(){ toast("Link kopiert"); }, function(){ prompt("Link zum Teilen:", url); });
      else prompt("Link zum Teilen:", url);
    });
  }
  function json(){
    var c = cur(); if(!c) return;
    var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify({cosmereBogen:S, bogen:c}, null, 1)], {type:"application/json"}));
    a.download = TITEL + " – " + String(c.name || "Charakter").replace(/[\\/:*?"<>|]/g, "") + ".json"; document.body.appendChild(a); a.click(); setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 3000);
  }
  function ladeJson(el){
    var f = el.files[0]; if(!f) return;
    f.text().then(function(t){ var o = JSON.parse(t); if(!o || !o.bogen) throw 0; anlegen(o.bogen); toast("Bogen geladen"); }).catch(function(){ alert("Das ist keine " + TITEL + "-Charakterdatei."); });
    el.value = "";
  }
  function pdf(btn){
    var c = cur(); if(!c || !window.FillPDF) return; var w = document.querySelector(".mbw");
    btn.style.opacity = ".4";
    FillPDF.makeSeiten(document.querySelectorAll(".mbw .mbp"), {name:TITEL + " – " + (c.name || "Charakterbogen"), bg:"#ffffff", marks:[[".mzk", "an", "punkt"]], json:JSON.stringify(c),
      before:function(){ w.classList.add("pdfm"); document.querySelectorAll(".mbp .mt,.mbp .mi").forEach(passen); },
      after:function(){ w.classList.remove("pdfm"); btn.style.opacity = ""; nach(); }});
  }
  function ansicht(){
    var w = document.querySelector(".mbw"), b = document.querySelector(".mbbreit");
    var jetztBreit = b && b.offsetWidth > 0;
    ST.ans = jetztBreit ? "orig" : "breit"; sichern();
    w.className = w.className.replace(/v-\w+/, "v-" + ST.ans); nach();
  }
  function neuB(){ anlegen(null); }
  window.addEventListener("beforeprint", function(){ var w = document.querySelector(".mbw"); if(!w) return; w.classList.add("pdfm"); document.querySelectorAll(".mbp .mt,.mbp .mi").forEach(passen); });
  window.addEventListener("afterprint", function(){ var w = document.querySelector(".mbw"); if(w){ w.classList.remove("pdfm"); nach(); } });
  return {view:view, nach:nach, i:i, rk:rk, zp:zp, zk:zk, p:p, zufall:zufall, leeren:leeren, weg:weg, teilen:teilen, json:json, ladeJson:ladeJson, pdf:pdf, ansicht:ansicht, neu:neuB, D:D, _build:build, _st:function(){ return ST; }};
}
var MBB = cosBogen("mb"), SLB = cosBogen("sl"), COS_BOGEN = {mb:MBB, sl:SLB};
if(window.LK) LK.init(function(h){ return /^#(mb|sl)\/charaktere\/bogen/.test(h); });
