/* BLOOD BORG – Charakterbogen (S. 114) und Squat-Bogen (S. 115) im Original-Look, ausfüllbar.
   Zufall/Vorlagen nach den Buchregeln (S. 18–41), Teilen per Link, Datei sichern/laden, PDF (Druck A4 quer).
   Mehrere Bögen je Art als Chips; ein geteilter Bogen, Zufall, Vorlage oder Datei legen immer einen neuen Eintrag an. */
(function(){
 "use strict";
 var KEY = "bb_boegen_v1", SW = 1870, SH = 1210, DB, ART = "v";
 function nid(){ return "c" + Date.now().toString(36) + Math.floor(Math.random() * 999); }
 function rnd(a){ return a[Math.floor(Math.random() * a.length)]; }
 function w(n){ return 1 + Math.floor(Math.random() * n); }
 function laden(){
  try{ DB = JSON.parse(localStorage.getItem(KEY)); }catch(e){ DB = null; }
  if(!DB) DB = {};
  ["v", "s"].forEach(function(k){ if(!DB[k] || !DB[k].l || !DB[k].l.length){ var e = {id: nid(), d: {}}; DB[k] = {l: [e], cur: e.id}; } });
  if(DB.art) ART = DB.art;
 }
 function liste(){ return DB[ART]; }
 function eintrag(){ var L = liste(), e = L.l.filter(function(x){ return x.id === L.cur; })[0] || L.l[0]; L.cur = e.id; return e; }
 function D(){ return eintrag().d; }
 function sichern(){ DB.art = ART; try{ localStorage.setItem(KEY, JSON.stringify(DB)); }catch(e){} }
 function gefuellt(o){ return Object.keys(o || {}).some(function(k){ return o[k] !== "" && o[k] != null && o[k] !== false && o[k] !== 0; }); }
 function neu(o, immer){ var L = liste(); if(!immer && !gefuellt(D())){ eintrag().d = o || {}; sichern(); return; } var e = {id: nid(), d: o || {}}; L.l.push(e); L.cur = e.id; sichern(); }
 laden();
 function toast(t){ var d = document.createElement("div"); d.className = "toast"; d.textContent = t; document.body.appendChild(d); setTimeout(function(){ d.remove(); }, 1700); }

 /* ---------- Felder (Pixel im 1870×1210-Blatt) ---------- */
 var FV = {   // [x0,y0,x1,y1, Grundschrift]
  name:[600,22,1215,92,40], staerke:[430,270,590,420,96], geschick:[680,240,890,420,96], praesenz:[985,265,1180,435,96], zaehigkeit:[1225,295,1395,430,96],
  tpmax:[120,370,370,520,104], tp:[175,605,370,725,84], geld:[205,835,360,960,44],
  kraefte:[540,596,1362,780,23], inventar:[452,885,1398,1168,24], ruest:[1452,580,1722,680,22]
 };
 var FS = {faktionen:[478,112,1705,385,26], auszeit:[1022,585,1660,760,25], vorrat:[250,722,640,1085,24]};
 var AREA = {kraefte:1, inventar:1, ruest:1, faktionen:1, auszeit:1, vorrat:1};
 var NUM = {staerke:1, geschick:1, praesenz:1, zaehigkeit:1, tpmax:1, tp:1};
 /* deutsche Beschriftungen über den Originalschildern: [Text, cx, cy, Breite, Höhe, Drehung, dunkel] */
 var LV = [["Geschick",802,175,170,60,4],["Präsenz",998,179,190,64,-39],["Stärke",501,205,205,62,-2],["Zähigkeit",1357,201,205,78,45],["Blut",1550,197,186,88,12],["TP max.",181,287,182,74,-15],
  ["Rüstung",1526,485,140,60,-9],["Aktuell",312,565,170,68,22],["Inventar",622,840,215,64,6],["Klasse",1697,101,96,44,8,1],["Kräfte + Fähigkeiten",614,543,370,58,-4,1],["Jäger",1575,763,158,54,8,1]];
 var LS = [["Fraktionen",1069,72,262,74,0],["Auszeit",1286,523,296,90,3],["Inventar-Vorrat",318,662,340,70,-31.7],["Versprechen",945,1008,212,68,2]];
 var WUERFEL = [["W2",1521,522],["W3",1578,522],["W4",1626,494]];
 var JKETTE = [["W20",1562,818,1598,820],["W12",1556,865,1588,866],["W10",1554,905,1584,905],["W8",1549,950,1574,947],["W6",1541,985,1564,985],["W4",1533,1028,1551,1028]];
 var TROPFEN = [[1475,312],[1545,327],[1626,327]];
 var RUEST = [[1521,548],[1578,546],[1628,520]];
 var VERSPR = [[1109,1068],[1242,1068],[1365,1062]];
 function pc(x, y){ return "left:" + (x / SW * 100).toFixed(3) + "%;top:" + (y / SH * 100).toFixed(3) + "%;"; }
 function rect(r){ return 'left:' + (r[0] / SW * 100).toFixed(3) + '%;top:' + (r[1] / SH * 100).toFixed(3) + '%;width:' + ((r[2] - r[0]) / SW * 100).toFixed(3) + '%;height:' + ((r[3] - r[1]) / SH * 100).toFixed(3) + '%;'; }
 function fsz(v, base, k){ var n = String(v || "").length; if(NUM[k]) return n > 3 ? base * .55 : n > 2 ? base * .75 : base; if(!AREA[k]) return n > 40 ? base * .6 : n > 28 ? base * .75 : base; var z = String(v || "").split("\n").length; return n > 600 || z > 12 ? base * .62 : n > 420 || z > 9 ? base * .72 : n > 260 || z > 7 ? base * .84 : base; }
 function fz(k, v, base){ return "font-size:calc(var(--bw)*" + (fsz(v, base, k) / SW).toFixed(5) + ")"; }
 function feld(k, r, d){
  var tag = AREA[k] ? "textarea" : "input", v = esc(d[k] || "");
  return '<' + tag + ' class="bf' + (NUM[k] ? " num" : "") + '" data-k="' + k + '" data-b="' + r[4] + '" style="' + rect(r) + fz(k, d[k], r[4]) + '"' + (tag === "input" ? ' value="' + v + '"' + (NUM[k] ? ' inputmode="numeric"' : "") + ' />' : ' spellcheck="false">' + v + '</textarea>');
 }
 function schild(l){
  var teile = stueck(l[0]);
  return '<span class="bl' + (l[6] ? " d" : "") + '" style="' + pc(l[1], l[2]) + 'transform:translate(-50%,-50%) rotate(' + l[5] + 'deg);min-width:calc(var(--bw)*' + (l[3] / SW).toFixed(4) + ');min-height:calc(var(--bw)*' + (l[4] / SW).toFixed(4) + ')">' + teile.map(function(t){ return '<b>' + esc(t) + '</b>'; }).join("") + '</span>';
 }
 function stueck(t){ var o = [], n = [3, 2, 4, 3, 2], k = 0; t.toUpperCase().split(" ").forEach(function(wd){ var i = 0; while(i < wd.length){ var s = wd.length - i <= 5 ? wd.length - i : n[k++ % n.length]; o.push(wd.slice(i, i + s)); i += s; } }); return o; }
 function blattV(d){
  var h = '<img src="img/bogen.webp" alt="">';
  LV.forEach(function(l){ h += schild(l); });
  WUERFEL.forEach(function(x){ h += '<span class="bk-lab" style="' + pc(x[1], x[2]) + '">' + x[0] + '</span>'; });
  JKETTE.forEach(function(x){ h += '<span class="bk-lab r" style="' + pc(x[3] + 6, x[4]) + '">' + x[0] + '</span>'; });
  Object.keys(FV).forEach(function(k){ h += feld(k, FV[k], d); });
  /* Klasse als Auswahl */
  h += '<select class="bf ksel" data-k="klasse" style="' + rect([1312, 26, 1600, 92]) + 'font-size:calc(var(--bw)*' + (30 / SW).toFixed(5) + ')"><option value=""></option>' + BB.klassen.map(function(k){ return '<option' + (d.klasse === k.n ? " selected" : "") + '>' + esc(k.n) + '</option>'; }).join("") + '</select>';
  h += '<button class="kinfo" style="' + rect([1606, 36, 1640, 70]) + '" onclick="BBB.info(event)" title="Info">i</button>';
  TROPFEN.forEach(function(t, i){ h += '<span class="tg tropfen' + (d["blut" + i] ? " on" : "") + '" data-t="blut' + i + '" style="' + pc(t[0], t[1]) + 'width:' + (60 / SW * 100) + '%;height:' + (130 / SH * 100) + '%"></span>'; });
  RUEST.forEach(function(t, i){ h += '<span class="tg' + (+d.stufe === i + 1 ? " on" : "") + '" data-r="' + (i + 1) + '" style="' + pc(t[0], t[1]) + 'width:' + (42 / SW * 100) + '%;height:' + (42 / SH * 100) + '%"></span>'; });
  JKETTE.forEach(function(t, i){ h += '<span class="tg' + (+(d.kette || 0) === i ? " on" : "") + '" data-j="' + i + '" style="' + pc(t[1], t[2]) + 'width:' + (34 / SW * 100) + '%;height:' + (34 / SH * 100) + '%"></span>'; });
  return h;
 }
 function blattS(d){
  var h = '<img src="img/squat.webp" alt="">';
  h += '<div class="sq-titel" style="' + rect([120, 158, 312, 468]) + '"><div><span>SQUAT-</span><span>BOGEN</span></div></div>';
  LS.forEach(function(l){ h += schild(l); });
  Object.keys(FS).forEach(function(k){ h += feld(k, FS[k], d); });
  VERSPR.forEach(function(t, i){ h += '<span class="tg' + (d["v" + i] ? " on" : "") + '" data-t="v' + i + '" style="' + pc(t[0], t[1]) + 'width:' + (100 / SW * 100) + '%;height:' + (100 / SH * 100) + '%"></span>'; });
  return h;
 }

 /* ---------- Zufall / Vorlagen nach Buch ---------- */
 var FA = ["staerke", "geschick", "praesenz", "zaehigkeit"], FN = {Stärke:"staerke", Geschick:"geschick", Präsenz:"praesenz", Zähigkeit:"zaehigkeit"};
 function vz(n){ return n > 0 ? "+" + n : String(n); }
 function wurf(s){ /* "2W10", "3W10 × 100", "W20", "4W4 × 10", "6W6 × 10", "3W20" */
  var m = /^(\d*)W(\d+)(?: × (\d+))?/.exec(s); if(!m) return 0; var n = +(m[1] || 1), t = 0; for(var i = 0; i < n; i++) t += w(+m[2]); return t * (+(m[3] || 1));
 }
 function neuerVampir(kid){
  var k = kid ? BB.klassen.filter(function(x){ return x.id === kid; })[0] : rnd(BB.klassen), c = {}, wert = {staerke:0, geschick:0, praesenz:0, zaehigkeit:0};
  var a = FA.slice(), p = a.splice(w(4) - 1, 1)[0], m = rnd(a); wert[p]++; wert[m]--;
  k.start.forEach(function(s){ var r = /^Bonuspunkt: (.*)$/.exec(s); if(r) r[1].split(", ").forEach(function(x){ var q = /^([+−-])1 (\S+)/.exec(x); if(q) wert[FN[q[2]]] += q[1] === "+" ? 1 : -1; }); });
  FA.forEach(function(f){ wert[f] = Math.max(-3, Math.min(3, wert[f])); c[f] = vz(wert[f]); });
  var hp = 1, geld = 0, wd = 20, zines = 0;
  k.start.forEach(function(s){
   var r = /^TP = (\S+) \+ (\d+)/.exec(s); if(r) hp = Math.max(1, wert[FN[r[1]]] + (+r[2]));
   r = /^(.+) Dollar$/.exec(s); if(r) geld = wurf(r[1]);
   r = /^W(\d+) auf der Waffentabelle/.exec(s); if(r) wd = +r[1];
   if(/Zwei zufällige Zauber-Zines/.test(s)) zines = 2; if(/Ein zufälliges Zauber-Zine/.test(s)) zines = 1;
  });
  c.tpmax = String(hp); c.tp = String(hp); c.geld = geld + " $"; c.klasse = k.n; c.name = rnd(BB.namen.l); c.kette = 0;
  var waf = BB.waffen.l[w(wd) - 1], inv = [waf[0] + " " + waf[1] + (waf[2] ? " (" + waf[2] + ")" : "")];
  var za = BB.startzeug.a[w(12) - 1], zb = BB.startzeug.b[w(12) - 1], kr = [];
  [za, zb].forEach(function(z){ if(/Zauber-Zine/.test(z)) zines++; else inv.push(z.replace(/1W6/, w(6))); });
  if(k.muell){ var mm = k.muell.l.slice(), m1 = mm.splice(w(6) - 1, 1)[0]; inv.push(m1, rnd(mm)); }
  var ruest = [zb].filter(function(z){ return /Rüstung/.test(z); })[0];
  if(ruest){ c.stufe = /W3/.test(ruest) ? 2 : 1; c.ruest = ruest.replace(/ \(.*\)/, ""); }
  kr.push(k.kraefte.map(function(x){ return x[0]; }).join(", "));
  var zl = BB.zines.l.slice(); for(var i = 0; i < zines; i++){ var z = zl.splice(w(zl.length) - 1, 1)[0]; inv.push("Zauber-Zine: " + z[0] + " (" + z[1] + ")"); }
  (k.tab || []).forEach(function(t){ kr.push(rnd(t.l)); });
  if(k.vertrauter) kr.push("Vertrauter: " + rnd(k.vertrauter.l)); if(k.vorliebe) kr.push("Lieblingsgeschmack: " + rnd(k.vorliebe.l));
  var vw = rnd(BB.verwandelt.l), kat = vw[1]; if(!kat){ var i0 = BB.verwandelt.l.indexOf(vw); while(i0 > 0 && !BB.verwandelt.l[i0][1]) i0--; kat = BB.verwandelt.l[i0][1]; }
  kr.push("Verwandelt von: " + kat + " " + vw[2], "Vorher: " + rnd(BB.vorher.l) + " · Eigenheit: " + rnd(BB.eigenheiten.l), "Jäger: " + rnd(BB.jaeger.wer) + " – " + rnd(BB.jaeger.warum) + " – " + rnd(BB.jaeger.wie));
  c.kraefte = kr.join("\n"); c.inventar = inv.join("\n");
  return c;
 }
 function neuerSquat(){ var Q = BB.rudel.squat; return {vorrat:"Squat: " + rnd(Q.was) + ", " + rnd(Q.wo)}; }

 /* ---------- Leiste ---------- */
 var IC = {
  zuf:'<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1" fill="currentColor"/><circle cx="15" cy="15" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
  vor:'<circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-3.9 3.1-6 7-6s7 2.1 7 6"/>',
  leer:'<path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v5h-5"/>',
  teil:'<circle cx="6" cy="12" r="2.4"/><circle cx="18" cy="6" r="2.4"/><circle cx="18" cy="18" r="2.4"/><path d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6"/>',
  sich:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>', lad:'<path d="M12 16V5M7 9l5-5 5 5M5 20h14"/>', pdf:'<path d="M5 4h11l3 3v13H5z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/>'
 };
 function ib(t, fn, ic){ return '<button class="ib" data-tip="' + t + '" onclick="' + fn + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + IC[ic] + '</svg></button>'; }
 function chips(){
  var L = liste();
  return '<div class="bchips">' + L.l.map(function(e, i){ return '<a class="' + (e.id === L.cur ? "on" : "") + '" onclick="BBB.pick(\'' + e.id + '\')">' + esc((ART === "v" ? e.d.name : "") || (ART === "v" ? "Vampir " : "Squat ") + (i + 1)) + '</a>'; }).join("") + '<a class="plus" onclick="BBB.add()" title="Neuer Bogen">+</a></div>';
 }
 function b64(o){ var u = new TextEncoder().encode(JSON.stringify(o)), s = ""; u.forEach(function(c){ s += String.fromCharCode(c); }); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }
 function ub64(t){ t = t.replace(/-/g, "+").replace(/_/g, "/"); while(t.length % 4) t += "="; var b = atob(t), u = new Uint8Array(b.length); for(var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return JSON.parse(new TextDecoder().decode(u)); }
 function again(){ if(/^#bogen/.test(location.hash)) render(); }
 function pop(html){
  var m = document.querySelector(".bpop"); if(m){ m.remove(); return null; }
  var d = document.createElement("div"); d.className = "bpop"; d.innerHTML = html; document.body.appendChild(d);
  setTimeout(function(){ document.addEventListener("click", function f(e){ if(!d.contains(e.target)){ d.remove(); document.removeEventListener("click", f); } }); }, 0);
  return d;
 }
 var BBB = window.BBB = {
  art: function(a){ ART = a; sichern(); again(); },
  pick: function(id){ liste().cur = id; sichern(); again(); },
  add: function(){ var e = {id: nid(), d: {}}; liste().l.push(e); liste().cur = e.id; sichern(); again(); },
  zufall: function(){ neu(ART === "v" ? neuerVampir() : neuerSquat()); again(); },
  vorlage: function(){ pop('<h4>Vampirart</h4>' + BB.klassen.map(function(k){ return '<button onclick="BBB.vor(\'' + k.id + '\')"><b>' + esc(k.n) + '</b></button>'; }).join("")); },
  vor: function(id){ var p = document.querySelector(".bpop"); if(p) p.remove(); neu(neuerVampir(id)); again(); },
  info: function(ev){
   ev.stopPropagation(); var k = BB.klassen.filter(function(x){ return x.n === D().klasse; })[0];
   var r = ev.currentTarget.getBoundingClientRect(), d = pop(k ? '<h4>' + esc(k.n) + '</h4><p>' + esc(k.kurz) + '</p>' + k.kraefte.map(function(x){ return '<p><b>' + esc(x[0]) + ':</b> ' + esc(x[1]) + '</p>'; }).join("") + '<p><i>' + k.start.map(esc).join(" · ") + '</i></p>' : '<h4>Klasse</h4>' + BB.klassen.map(function(x){ return '<p><b>' + esc(x.n) + ':</b> ' + esc(x.kurz) + '</p>'; }).join(""));
   if(d){ d.style.top = (r.top) + "px"; d.style.left = Math.min(innerWidth - 320, r.right + 6) + "px"; d.style.right = "auto"; }
  },
  leer: function(){ if(confirm("Diesen Bogen leeren?")){ eintrag().d = {}; sichern(); again(); } },
  teilen: function(){ var u = location.href.split("#")[0] + "#bogen/" + ART + "~" + b64(D()); if(navigator.clipboard) navigator.clipboard.writeText(u).then(function(){ toast("Link kopiert"); }); else prompt("Link", u); },
  sichern: function(){ var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify({art: ART, d: D()}, null, 1)], {type: "application/json"})); a.download = ((ART === "v" ? D().name : "") || (ART === "v" ? "vampir" : "squat")) + ".json"; a.click(); },
  laden: function(){ var i = document.createElement("input"); i.type = "file"; i.accept = ".json"; i.onchange = function(){ var f = i.files[0]; if(!f) return; var r = new FileReader(); r.onload = function(){ try{ var o = JSON.parse(r.result); if(o && o.art && o.d){ ART = o.art; o = o.d; } neu(o, true); again(); }catch(e){ toast("Datei nicht lesbar"); } }; r.readAsText(f); }; i.click(); },
  pdf: function(){ bw(true); window.print(); }
 };
 document.addEventListener("input", function(e){
  var el = e.target; if(!el.dataset || !el.dataset.k || !el.closest || !el.closest("#blatt")) return;
  D()[el.dataset.k] = el.value; sichern();
  if(el.dataset.b) el.style.fontSize = "calc(var(--bw)*" + (fsz(el.value, +el.dataset.b, el.dataset.k) / SW).toFixed(5) + ")";
  if(el.dataset.k === "name"){ var a = document.querySelector(".bchips a.on"); if(a) a.textContent = el.value || "Vampir"; }
 });
 document.addEventListener("change", function(e){ var el = e.target; if(el.classList && el.classList.contains("ksel")){ D().klasse = el.value; sichern(); } });
 document.addEventListener("click", function(e){
  var t = e.target.closest && e.target.closest("#blatt .tg"); if(!t) return;
  var d = D();
  if(t.dataset.t){ d[t.dataset.t] = !d[t.dataset.t]; t.classList.toggle("on", !!d[t.dataset.t]); }
  if(t.dataset.r){ d.stufe = +d.stufe === +t.dataset.r ? 0 : +t.dataset.r; document.querySelectorAll("#blatt .tg[data-r]").forEach(function(x){ x.classList.toggle("on", +x.dataset.r === d.stufe); }); }
  if(t.dataset.j){ d.kette = +t.dataset.j; document.querySelectorAll("#blatt .tg[data-j]").forEach(function(x){ x.classList.toggle("on", +x.dataset.j === d.kette); }); }
  sichern();
 });
 VIEWS.bogen = function(a){
  var s = a[0] || "";
  var m = /^([vs])~(.+)$/.exec(s);
  if(m){ try{ ART = m[1]; neu(ub64(m[2]), true); if(window.LK) LK.an(); }catch(e){} location.replace("#bogen"); return ""; }
  window.TH = "bogen";
  var bar = '<div class="bbar"><div class="bsw"><a class="' + (ART === "v" ? "on" : "") + '" onclick="BBB.art(\'v\')">Charakterbogen</a><a class="' + (ART === "s" ? "on" : "") + '" onclick="BBB.art(\'s\')">Squat-Bogen</a></div>' + chips() + '<span class="sp"></span>' +
   ib(ART === "v" ? "Zufallsvampir" : "Zufälliger Squat", "BBB.zufall()", "zuf") + (ART === "v" ? ib("Vorlage", "BBB.vorlage()", "vor") : "") + ib("Leeren", "BBB.leer()", "leer") + ib("Teilen", "BBB.teilen()", "teil") + ib("Als Datei sichern", "BBB.sichern()", "sich") + ib("Datei laden", "BBB.laden()", "lad") + ib("PDF", "BBB.pdf()", "pdf") + '</div>';
  return '<div class="lay solo"><div class="ct bogenseite">' + bar + '<div class="blatt" id="blatt">' + (ART === "v" ? blattV(D()) : blattS(D())) + '</div></div></div>';
 };
 function bw(druck){ var b = document.getElementById("blatt"); if(b) b.style.setProperty("--bw", (druck ? 1122.5 : b.clientWidth) + "px"); }
 window.addEventListener("resize", function(){ bw(); }); window.addEventListener("afterprint", function(){ bw(); });
 window.addEventListener("beforeprint", function(){ bw(true); });
 new MutationObserver(function(){ bw(); }).observe(document.getElementById("app"), {childList: true});
 window.addEventListener("load", function(){ if(window.LK) LK.init(function(h){ return /^#bogen/.test(h); }); });
})();
