/* DEMON DOG – Hundebogen (Original-Look S. 83) */
"use strict";
(function(){
 var F = {name:[6,10.4,43.7,3.9], baron:[55.6,10,43,3.4]};
 var ROWS = {boons:{x:4,y:18,w:43.5,h:3.66,n:8}, zeug:{x:55,y:18.1,w:44,h:3.7,n:9}};
 var WERTE = [["agi",58.4],["pra",67.2],["sta",76]], WY = {agi:58.4, pra:67.1, sta:75.9, zae:84.6};
 var WP = {waffe:66.6, waffe2:74, ruest:81.2, spez:88.5};
 var LEER = {name:"", baron:"", boons:[], zeug:[], agi:"", pra:"", sta:"", zae:"", waffe:"", waffe2:"", ruest:"", spez:""};
 function neu(){ return JSON.parse(JSON.stringify(LEER)); }
 function dogs(){ if(!ST.dogs || !ST.dogs.length){ ST.dogs = [neu()]; ST.dcur = 0; } if(ST.dcur == null || !ST.dogs[ST.dcur]) ST.dcur = 0; return ST.dogs; }
 function cur(){ return dogs()[ST.dcur]; }
 function fs(v, base){ var n = String(v || "").length; return n > 40 ? base * .62 : n > 24 ? base * .78 : n > 14 ? base * .9 : base; }
 function box(k, x, y, w, h, base, idx){
  var v = idx == null ? cur()[k] : (cur()[k][idx] || "");
  return '<input class="bf" data-b="' + base + '" data-k="' + k + '"' + (idx == null ? "" : ' data-i="' + idx + '"') + ' value="' + esc(v) + '" style="left:' + x + '%;top:' + y + '%;width:' + w + '%;height:' + h + '%;font-size:calc(var(--bw)*' + (fs(v, base) / 100).toFixed(4) + ')" oninput="DDB.set(this)">';
 }
 function blatt(){
  var h = "", r;
  h += box("name", 6, 11, 43.6, 3.6, 3.6) + box("baron", 55.7, 9.9, 43.5, 3.6, 3.6);
  [["boons", ROWS.boons], ["zeug", ROWS.zeug]].forEach(function(p){ r = p[1]; for(var i = 0; i < r.n; i++) h += box(p[0], r.x, r.y + i * r.h, r.w, r.h - .3, 2.6, i); });
  [["agi", 58.2], ["pra", 67.2], ["sta", 76], ["zae", 85]].forEach(function(a){ h += box(a[0], 10, a[1], 26.5, 3.4, 3.8); });
  [["waffe", 67], ["waffe2", 74.5], ["ruest", 81.8], ["spez", 88.9]].forEach(function(a){ h += box(a[0], 51.4, a[1], 43.7, 3.5, 3.4); });
  return '<div class="blatt" id="blatt"><img src="img/bogen.webp" alt="">' + h + '</div>';
 }
 var IC = {
  zuf:'<path d="M5 4h14v16H5z"/><circle cx="9" cy="8" r="1" fill="currentColor"/><circle cx="15" cy="16" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
  leer:'<path d="M20 12a8 8 0 1 1-2.5-5.8"/><path d="M20 4v4.5h-4.5"/>',
  teil:'<circle cx="6" cy="12" r="2.2"/><circle cx="17" cy="6" r="2.2"/><circle cx="17" cy="18" r="2.2"/><path d="M8 11l7-4M8 13l7 4"/>',
  sich:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
  lad:'<path d="M12 16V5M7 9l5-5 5 5M5 20h14"/>',
  pdf:'<path d="M5 4h11l3 3v13H5z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/>',
  neu:'<path d="M12 5v14M5 12h14"/>'
 };
 function ib(t, fn, ic){ return '<button class="ib" data-tip="' + t + '" onclick="' + fn + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + IC[ic] + '</svg></button>'; }
 function chips(){
  return '<div class="bchips">' + dogs().map(function(d, i){ return '<a class="' + (i === ST.dcur ? "on" : "") + '" onclick="DDB.pick(' + i + ')">' + esc(d.name || "Hund " + (i + 1)) + '</a>'; }).join("") + '<a class="plus" onclick="DDB.add()" title="Neuer Hund">+</a></div>';
 }
 var DDB = window.DDB = {
  set: function(el){ var k = el.dataset.k, c = cur(); if(el.dataset.i != null){ c[k][+el.dataset.i] = el.value; } else c[k] = el.value; el.style.fontSize = "calc(var(--bw)*" + (fs(el.value, +el.dataset.b) / 100).toFixed(4) + ")"; save(); if(k === "name") document.querySelector(".bchips a.on").textContent = el.value || "Hund " + (ST.dcur + 1); },
  pick: function(i){ ST.dcur = i; save(); render(); },
  add: function(){ dogs().push(neu()); ST.dcur = ST.dogs.length - 1; save(); render(); },
  leer: function(){ if(confirm("Diesen Hund leeren?")){ ST.dogs[ST.dcur] = neu(); save(); render(); } },
  zufall: function(){
   var E = DD.erschaffung, rnd = function(a){ return a[Math.floor(Math.random() * a.length)]; }, c = neu(), b = rnd(DD.barone);
   var sunde = rnd(E.sunden.liste), mal = rnd(E.mal.liste);
   c.name = rnd(["Köter","Fänger","Knurr","Stinker","Zahn","Beißer","Moder","Rüpel","Struppi","Dreck"]); c.baron = b.n;
   c.boons = [mal[0]]; c.zeug = [rnd(E.ausr.w20), rnd(E.ausr.w6), "Bierschlauch"]; c.agi = rnd(["-1","0","+1","+2"]); c.pra = rnd(["-1","0","+1","+2"]); c.sta = rnd(["-1","0","+1","+2"]); c.zae = rnd(["-1","0","+1","+2"]);
   var w = rnd(E.waffen.liste), r = rnd(E.ruestung.liste); c.waffe = w[0] + " (" + w[2] + ")"; c.ruest = r[0]; c.spez = sunde[0];
   dogs().push(c); ST.dcur = ST.dogs.length - 1; save(); render();
  },
  teilen: function(){
   var s = btoa(unescape(encodeURIComponent(JSON.stringify(cur())))), u = location.href.split("#")[0] + "#bogen/" + s;
   if(navigator.clipboard) navigator.clipboard.writeText(u).then(function(){ toast("Link kopiert"); }); else prompt("Link", u);
  },
  sichern: function(){ var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(cur(), null, 1)], {type:"application/json"})); a.download = (cur().name || "hund") + ".json"; a.click(); },
  laden: function(){ var i = document.createElement("input"); i.type = "file"; i.accept = ".json"; i.onchange = function(){ var f = i.files[0]; if(!f) return; var r = new FileReader(); r.onload = function(){ try{ var c = Object.assign(neu(), JSON.parse(r.result)); dogs().push(c); ST.dcur = ST.dogs.length - 1; save(); render(); }catch(e){ toast("Datei nicht lesbar"); } }; r.readAsText(f); }; i.click(); },
  pdf: function(){ window.print(); }
 };
 function toast(t){ var d = document.createElement("div"); d.className = "toast"; d.textContent = t; document.body.appendChild(d); setTimeout(function(){ d.remove(); }, 1600); }
 VIEWS.bogen = function(a){
  var shared = a[0];
  if(shared){ try{ var c = Object.assign(neu(), JSON.parse(decodeURIComponent(escape(atob(shared))))); dogs().push(c); ST.dcur = ST.dogs.length - 1; save(); }catch(e){} location.replace("#bogen"); return ""; }
  document.body.classList.toggle("geteilt", !!window.__geteilt);
  var bar = '<div class="bbar">' + chips() + '<span class="sp"></span>' + ib("Zufallshund", "DDB.zufall()", "zuf") + ib("Leeren", "DDB.leer()", "leer") + ib("Teilen", "DDB.teilen()", "teil") + ib("Als Datei sichern", "DDB.sichern()", "sich") + ib("Datei laden", "DDB.laden()", "lad") + ib("PDF", "DDB.pdf()", "pdf") + '</div>';
  return '<div class="bogenseite">' + bar + blatt() + '</div>';
 };
 /* Bogenbreite für Schriftgröße */
 function bw(){ var b = document.getElementById("blatt"); if(b) b.style.setProperty("--bw", b.clientWidth + "px"); }
 window.addEventListener("resize", bw); new MutationObserver(bw).observe(document.getElementById("app"), {childList:true});
})();
