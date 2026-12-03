/* ORC BORG – Ork-Bogen im Original-Look (S. 20), ausfüllbar. Zufall nach den Buchregeln (S. 7–10, 19), Vorlagen = Orcborg-Vorzüge,
   Teilen per Link, Datei sichern/laden, PDF (Druck A4 quer). Mehrere Bögen als Chips; nichts wird überschrieben. */
(function(){
 "use strict";
 var KEY = "or_bogen_v1", DB, D, SW = 1287, SH = 910;
 function nid(){ return "c" + Date.now().toString(36) + Math.floor(Math.random() * 999); }
 function rnd(a){ return a[Math.floor(Math.random() * a.length)]; }
 function w(n){ return 1 + Math.floor(Math.random() * n); }
 function eintrag(){ var e = DB.l.filter(function(x){ return x.id === DB.cur; })[0] || DB.l[0]; DB.cur = e.id; return e; }
 function laden(){ try{ DB = JSON.parse(localStorage.getItem(KEY)); }catch(e){ DB = null; } if(!DB || !DB.l || !DB.l.length){ var e = {id: nid(), d: {}}; DB = {l: [e], cur: e.id}; } D = eintrag().d; }
 function sichern(){ eintrag().d = D; try{ localStorage.setItem(KEY, JSON.stringify(DB)); }catch(e){} }
 function gefuellt(o){ return Object.keys(o || {}).some(function(k){ return o[k] !== "" && o[k] != null && o[k] !== false; }); }
 function neu(o){ if(!gefuellt(D)){ D = o || {}; sichern(); return; } var e = {id: nid(), d: o || {}}; DB.l.push(e); DB.cur = e.id; D = e.d; sichern(); }
 laden();
 function toast(t){ var d = document.createElement("div"); d.className = "toast"; d.textContent = t; document.body.appendChild(d); setTimeout(function(){ d.remove(); }, 1700); }

 /* ---------- Felder (Pixel im 1287×910-Blatt) ---------- */
 var T = {   // [x0,y0,x1,y1, Grundschrift]
  name:[95,140,385,208,44], desc:[95,262,395,495,19], kraefte:[140,540,425,705,18], wunder:[350,800,425,850,40],
  hp:[430,118,535,200,52], hpmax:[528,62,600,112,36], ruest:[625,32,880,100,26], waffen:[905,135,1180,285,19], munition:[1180,60,1270,100,24],
  zeug:[928,575,1262,892,19], tek:[1100,312,1225,400,48],
  zaeh:[498,632,578,702,48], gew:[785,808,858,870,48], staerke:[770,522,850,587,48], praes:[712,355,790,420,48]
 };
 var AREA = {desc:1, kraefte:1, waffen:1, zeug:1};
 var LBL = [ // Beschriftungen [text, x, y, Stil, Drehung]
  ["Name",95,112,"l"],["Beschreibung",95,236,"l"],["Kräfte",140,515,"l"],["TP aktuell",440,92,"l"],["TP max.",533,38,"l"],["Rüstung",630,8,"l"],["Waffen",908,112,"l"],["Munition",1182,38,"l"],["Zeug",932,550,"l"],["TEK",1112,286,"l"],
  ["Zähigkeit",508,612,"a"],["Gewandtheit",778,788,"a"],["Stärke",790,502,"a"],["Präsenz",722,335,"a"]];
 var WUNDER = ["Doppelter Schaden (1 Angriff)","Sichtbaren Würfel neu würfeln","Schaden an dir halbieren","SG einer Probe −4"];
 var TEILE = [["kopf","Kopf","Macke entwickeln",[435,275,610,395]],["arme","Arme","−2 Stärke, unbrauchbar",[468,455,630,560]],["beine","Beine","−2 Gewandtheit",[500,826,625,892]],
  ["eingew","Eingeweide","−2 Zähigkeit",[705,625,880,715]],["augen","Augen","−2 Angriff/Bemerken",[655,135,880,212]],["gob","Gob","−2 Präsenz",[878,300,1000,395]]];
 function pc(x, y){ return {l: (x / SW * 100).toFixed(3) + "%", t: (y / SH * 100).toFixed(3) + "%"}; }
 function rect(r){ return 'left:' + (r[0] / SW * 100).toFixed(3) + '%;top:' + (r[1] / SH * 100).toFixed(3) + '%;width:' + ((r[2] - r[0]) / SW * 100).toFixed(3) + '%;height:' + ((r[3] - r[1]) / SH * 100).toFixed(3) + '%;'; }
 function fs(v, base, k){ var n = String(v || "").length; if(k && !AREA[k]) return n > 30 ? base * .55 : n > 22 ? base * .68 : n > 14 ? base * .82 : base; return n > 90 ? base * .6 : n > 60 ? base * .72 : n > 36 ? base * .82 : n > 20 ? base * .92 : base; }
 function fz(k, base){ return "font-size:calc(var(--bw)*" + (fs(D[k], base, k) / SW).toFixed(5) + ")"; }
 function feld(k){
  var r = T[k], tag = AREA[k] ? "textarea" : "input", v = esc(D[k] || "");
  var num = /^(hp|hpmax|tek|zaeh|gew|staerke|praes|wunder)$/.test(k);
  return '<' + tag + ' class="bf' + (num ? " num" : "") + '" data-k="' + k + '" data-b="' + r[4] + '" style="' + rect(r) + fz(k, r[4]) + '"' + (tag === "input" ? ' value="' + v + '"' + (num ? ' inputmode="numeric"' : "") + ' />' : ' spellcheck="false">' + v + '</textarea>');
 }
 function blatt(){
  var h = '<img src="img/bogen.webp" alt="">';
  Object.keys(T).forEach(function(k){ h += feld(k); });
  LBL.forEach(function(l){ var p = pc(l[1], l[2]); h += '<span class="bl ' + l[3] + '" style="left:' + p.l + ';top:' + p.t + '">' + esc(l[0]) + '</span>'; });
  /* Wunder-Kasten (schwarzer Bereich) */
  h += '<div class="wk" style="' + rect([100, 752, 325, 892]) + '"><b>Wunder</b><small>W2 täglich zurück. Ausgeben für:</small>' + WUNDER.map(function(x){ return '<i>' + esc(x) + '</i>'; }).join("") + '</div>';
  h += '<div class="wk ez" style="' + rect([232, 512, 428, 538]) + '"><small>Einsätze/Tag (Präs.+W4):</small><input class="bf kz" data-k="einsaetze" value="' + esc(D.einsaetze || "") + '"></div>';
  h += '<span class="bt" style="' + rect([80, 28, 360, 104]) + '">ORC BORG</span>';
  TEILE.forEach(function(t){
   h += '<label class="tl" style="' + rect(t[3]) + '"><b>' + t[1] + '</b><i>' + esc(t[2]) + '</i><span><input type="checkbox" data-k="v_' + t[0] + '"' + (D["v_" + t[0]] ? " checked" : "") + '> verstümmelt</span></label>';
  });
  return '<div class="blatt" id="blatt">' + h + '</div>';
 }

 /* ---------- Zufall / Vorlagen nach Buch ---------- */
 function stat(orcborg){ var a = [w(6), w(6), w(6)]; if(!orcborg) a.push(w(6)); a.sort(function(x, y){ return x - y; }); if(!orcborg) a.shift(); var s = a.reduce(function(p, q){ return p + q; }, 0); return s <= 4 ? -3 : s <= 6 ? -2 : s <= 8 ? -1 : s <= 12 ? 0 : s <= 14 ? 1 : s <= 16 ? 2 : 3; }
 function vz(n){ return n > 0 ? "+" + n : String(n); }
 function neuer(orcborg, vorzug){
  var c = {}, z = OR.zeug.liste, items = [], kr = [], runen = OR.kraefte.runen.liste, gebete = OR.kraefte.gebete.liste, power = !!orcborg;
  var s = {praes: stat(orcborg), gew: stat(orcborg), staerke: stat(orcborg), zaeh: stat(orcborg)};
  var ig = 0; while(ig < 3){ var i = w(20) - 1; ig++;
   if(i === 18){ var g = rnd(gebete); items.push("Gebet: " + g[0]); kr.push("Gebet " + g[0] + " – " + g[1]); power = true; }
   else if(i === 19){ var r = rnd(runen); items.push("Rune: " + r[0]); kr.push("Rune " + r[0] + " – " + r[1]); power = true; }
   else items.push(z[i]); }
  if(orcborg){ var r2 = rnd(runen); kr.push("Rune " + r2[0] + " – " + r2[1] + " (SG10)"); }
  if(items.some(function(x){ return /Ghettoblaster/.test(x); })){ var m = rnd(OR.musik.liste); items.push("Musikschnecke: " + m[0] + " – " + m[1]); }
  var ru = OR.ruest.liste[power ? w(2) - 1 : w(4) - 1], wf = OR.waffen.liste[power ? w(6) - 1 : w(12) - 1];
  var her = rnd(OR.herkunft.liste), mk = [rnd(OR.merkmale.liste), rnd(OR.merkmale.liste)];
  c.praes = vz(s.praes); c.gew = vz(s.gew); c.staerke = vz(s.staerke); c.zaeh = vz(s.zaeh);
  c.hp = String(Math.max(1, w(8) + s.zaeh)); c.hpmax = c.hp; c.wunder = String(w(2)); c.tek = "";
  c.ruest = ru[0] + " (" + ru[1] + ")"; c.waffen = wf[0] + " " + wf[1] + (wf[2] ? " – " + wf[2] : "");
  c.zeug = items.join("\n"); c.kraefte = kr.join("\n");
  c.desc = (orcborg ? "Orcborg – " + rnd(OR.orcborg.herkunft.liste) + "\n" : "") + her + "\n" + mk.join("; ");
  if(vorzug != null){ var v = OR.orcborg.vorzug[vorzug]; c.desc += "\n" + v[1] + ": " + v[2]; }
  return c;
 }
 var IC = {
  zuf:'<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1" fill="currentColor"/><circle cx="15" cy="15" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
  vor:'<circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-3.9 3.1-6 7-6s7 2.1 7 6"/>',
  leer:'<path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v5h-5"/>',
  teil:'<circle cx="6" cy="12" r="2.4"/><circle cx="18" cy="6" r="2.4"/><circle cx="18" cy="18" r="2.4"/><path d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6"/>',
  sich:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>', lad:'<path d="M12 16V5M7 9l5-5 5 5M5 20h14"/>', pdf:'<path d="M5 4h11l3 3v13H5z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/>'
 };
 function ib(t, fn, ic){ return '<button class="ib" data-tip="' + t + '" onclick="' + fn + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + IC[ic] + '</svg></button>'; }
 function chips(){
  return '<div class="bchips">' + DB.l.map(function(e, i){ return '<a class="' + (e.id === DB.cur ? "on" : "") + '" onclick="ORB.pick(\'' + e.id + '\')">' + esc(e.d.name || "Ork " + (i + 1)) + '</a>'; }).join("") + '<a class="plus" onclick="ORB.add()" title="Neuer Bogen">+</a></div>';
 }
 function b64(o){ var u = new TextEncoder().encode(JSON.stringify(o)), s = ""; u.forEach(function(c){ s += String.fromCharCode(c); }); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }
 function ub64(t){ t = t.replace(/-/g, "+").replace(/_/g, "/"); while(t.length % 4) t += "="; var b = atob(t), u = new Uint8Array(b.length); for(var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return JSON.parse(new TextDecoder().decode(u)); }
 function again(){ if(/^#bogen/.test(location.hash)) render(); }
 var ORB = window.ORB = {
  pick: function(id){ DB.cur = id; D = eintrag().d; sichern(); again(); },
  add: function(){ var e = {id: nid(), d: {}}; DB.l.push(e); DB.cur = e.id; D = e.d; sichern(); again(); },
  zufall: function(){ neu(neuer(false)); again(); },
  vorlage: function(ev){
   var m = document.querySelector(".bpop"); if(m){ m.remove(); return; }
   var d = document.createElement("div"); d.className = "bpop";
   d.innerHTML = '<h4>Orcborg-Vorlagen</h4>' + OR.orcborg.vorzug.map(function(v, i){ return '<button onclick="ORB.vor(' + i + ')"><b>' + esc(v[1]) + '</b></button>'; }).join("");
   document.body.appendChild(d);
   setTimeout(function(){ document.addEventListener("click", function f(e){ if(!d.contains(e.target)){ d.remove(); document.removeEventListener("click", f); } }); }, 0);
  },
  vor: function(i){ var p = document.querySelector(".bpop"); if(p) p.remove(); neu(neuer(true, i)); again(); },
  leer: function(){ if(confirm("Diesen Bogen leeren?")){ D = {}; sichern(); again(); } },
  teilen: function(){ var u = location.href.split("#")[0] + "#bogen/teilen~" + b64(D); if(navigator.clipboard) navigator.clipboard.writeText(u).then(function(){ toast("Link kopiert"); }); else prompt("Link", u); },
  sichern: function(){ var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(D, null, 1)], {type: "application/json"})); a.download = (D.name || "ork") + ".json"; a.click(); },
  laden: function(){ var i = document.createElement("input"); i.type = "file"; i.accept = ".json"; i.onchange = function(){ var f = i.files[0]; if(!f) return; var r = new FileReader(); r.onload = function(){ try{ neu(JSON.parse(r.result)); again(); }catch(e){ toast("Datei nicht lesbar"); } }; r.readAsText(f); }; i.click(); },
  pdf: function(){ window.print(); }
 };
 document.addEventListener("input", function(e){
  var el = e.target; if(!el.dataset || !el.dataset.k || el.type === "checkbox") return;
  D[el.dataset.k] = el.value; sichern();
  if(el.dataset.b) el.style.fontSize = "calc(var(--bw)*" + (fs(el.value, +el.dataset.b, el.dataset.k) / SW).toFixed(5) + ")";
  if(el.dataset.k === "name") { var a = document.querySelector(".bchips a.on"); if(a) a.textContent = el.value || "Ork"; }
 });
 document.addEventListener("change", function(e){ var el = e.target; if(el.type === "checkbox" && el.dataset && /^v_/.test(el.dataset.k || "")){ D[el.dataset.k] = el.checked; sichern(); } });
 VIEWS.bogen = function(a){
  var s = a[0];
  if(s && s.indexOf("teilen~") === 0){ try{ neu(ub64(s.slice(7))); LK.an(); }catch(e){} location.replace("#bogen"); return ""; }
  var bar = '<div class="bbar">' + chips() + '<span class="sp"></span>' + ib("Zufallsork", "ORB.zufall()", "zuf") + ib("Vorlage", "ORB.vorlage()", "vor") + ib("Leeren", "ORB.leer()", "leer") + ib("Teilen", "ORB.teilen()", "teil") + ib("Als Datei sichern", "ORB.sichern()", "sich") + ib("Datei laden", "ORB.laden()", "lad") + ib("PDF", "ORB.pdf()", "pdf") + '</div>';
  return '<div class="bogenseite">' + bar + blatt() + '</div>';
 };
 function bw(){ var b = document.getElementById("blatt"); if(b) b.style.setProperty("--bw", b.clientWidth + "px"); }
 window.addEventListener("resize", bw); window.addEventListener("beforeprint", bw);
 new MutationObserver(bw).observe(document.getElementById("app"), {childList: true});
 if(window.LK) LK.init(function(h){ return /^#bogen/.test(h); });
})();
