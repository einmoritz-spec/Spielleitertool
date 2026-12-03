/* BLOOD BORG – Ansichten (Kapitel-Look: jede Seite in den Farben ihrer Buchseite, Überschriften als Erpresserbrief-Schnipsel) */
"use strict";
(function(){
 function sec(id, items){ return items.some(function(x){ return x[0] === id; }) ? id : items[0][0]; }
 /* Erpresserbrief-Überschrift: jedes Wort ein ausgeschnittener Schnipsel */
 function rh(t, p, kl){
  var w = String(t).split(" "), o = w.map(function(x, i){
   var h = 0; for(var j = 0; j < x.length; j++) h = (h * 31 + x.charCodeAt(j)) % 997;
   var k = ["r0", "r1", "r2", "r3"][(h + i) % 4], rot = ((h % 7) - 3) * .6;
   return '<span class="' + k + '" style="transform:rotate(' + rot.toFixed(1) + 'deg)">' + esc(x) + '</span>';
  }).join(" ");
  return '<h1 class="rh ' + (kl || "") + '">' + o + (p ? pgl(p) : "") + '</h1>';
 }
 function lb(t, kl){ return '<span class="lb ' + (kl || "") + '">' + esc(t) + '</span>'; }
 function h2(t, w){ return '<h2 class="h2">' + lb(t) + (w ? '<span class="wd">' + esc(w) + '</span>' : "") + '</h2>'; }
 function P(L, kl){ return (Array.isArray(L) ? L : [L]).map(function(x){ return '<p' + (kl ? ' class="' + kl + '"' : "") + '>' + esc(x) + '</p>'; }).join(""); }
 function img(n, kl){ return '<img class="bi ' + (kl || "") + '" src="' + IMG(n) + '" alt="" onclick="zoom(this.src)">'; }
 function num(i, n, w){
  if(w === "W66") return "" + (Math.floor(i / 6) + 1) + (i % 6 + 1);
  if(n === 50) return String(i * 2).padStart(2, "0") + "–" + String(i * 2 + 1).padStart(2, "0");
  return "" + (i + 1);
 }
 /* Würfeltabelle als Raster */
 function wt(T, kl){
  var n = T.l.length, mx = Math.max.apply(null, T.l.map(function(x){ return (Array.isArray(x) ? x.join(" ") : String(x)).length; }));
  if(!kl) kl = mx > 70 ? "lang" : mx > 34 ? "mittel" : "";
  return '<div class="wt ' + kl + '">' + (T.t ? '<h3>' + esc(T.t) + (T.w ? '<span class="wd">' + esc(T.w) + '</span>' : "") + '</h3>' : "") + '<div class="wl">' + T.l.map(function(x, i){
   var lab = Array.isArray(x) && x.length === 2 && /^[0-9–+\-−]+$|^Sonder$/.test(x[0]) ? x[0] : num(i, n, T.w);
   var body = Array.isArray(x) ? (lab === x[0] ? esc(x[1]) : '<b>' + esc(x[0]) + '</b>' + (x[1] ? ' ' + esc(x[1]) : "")) : esc(x);
   return '<div class="r"><i>' + lab + '</i><span>' + body + '</span></div>'; }).join("") + '</div></div>';
 }
 /* Mehrspalten-Generator (je Spalte ein W6) */
 function gen(G, kl){
  return '<div class="gen ' + (kl || "") + '" style="--n:' + G.spalten.length + '">' + G.spalten.map(function(s){ return '<div class="gs1">' + (s[0] ? '<h4>' + esc(s[0]) + '</h4>' : '<h4>W6</h4>') + s[1].map(function(x, i){ return '<div class="r"><i>' + (i + 1) + '</i><span>' + esc(x) + '</span></div>'; }).join("") + '</div>'; }).join("") + '</div>';
 }
 function card(t, body, kl){ return '<div class="cd ' + (kl || "") + '">' + (t ? '<h3>' + esc(t) + '</h3>' : "") + body + '</div>'; }
 function kv(L){ return '<div class="cg">' + L.map(function(x){ return card(x[0], P(x[1])); }).join("") + '</div>'; }
 function ul(L){ return '<ul class="ul">' + L.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join("") + '</ul>'; }

 /* ---------- Start ---------- */
 var KACH = [["scab","Scab","b-downtown"],["vampire","Vampire","t-vampire"],["zeug","Zeug","t-zeug"],["regeln","Regeln","t-regeln"],["magie","Magie","t-magie"],["gegner","Feinde","g-vampire"],["daten","Ephemera","t-daten"],["bogen","Bögen","k-bodensatz"]];
 VIEWS.start = function(){
  return '<div class="s-hero" style="background-image:url(' + IMG("held") + ')"><div class="tx"><img class="lg" src="' + IMG("logo") + '" alt="Blood Borg"><p><span>Ihr trinkt Blut,</span> <span class="b">und es schmeckt</span> <span>verdammt gut.</span></p></div></div>' +
   '<div class="s-kach">' + KACH.map(function(k){ return '<a class="k" onclick="go(\'' + k[0] + '\')"><span class="im" style="background-image:url(' + IMG(k[2]) + ')"></span><h3><span>' + esc(k[1]) + '</span></h3></a>'; }).join("") + '</div>' +
   '<a class="s-abt" onclick="go(\'abenteuer\')"><span class="im" style="background-image:url(' + IMG("r-oben") + ')"></span><span class="tx"><b>' + esc(BB.razzia.t) + '</b><i>' + esc(BB.razzia.sub) + '</i></span></a>';
 };

 /* ---------- Scab ---------- */
 var KL = {A:[399,673], B:[220,358], C:[478,263], D:[658,543], E:[710,772], F:[379,959], G:[176,706]};
 function bezirk(b){
  window.TH = "b-" + b.id;
  var bild = b.id !== "crimsonhills";
  return '<div class="bz' + (bild ? "" : " ohne") + '">' + (bild ? '<div class="bzl">' + img("b-" + b.id, "bzi") + '</div>' : "") + '<div class="bzr"><span class="bzb">' + b.b + '</span>' + rh(b.n, b.p) + '<p class="kurz">' + esc(b.kurz) + '</p>' + P(b.text, "lead") +
   '<div class="cg orte">' + b.orte.map(function(x){ return card(x[0], P(x[1])); }).join("") + '</div>' + wt({t:"Ereignisse", w:"W4", l:b.ereignisse}, "lang") + '</div></div>';
 }
 VIEWS.scab = function(a){
  var it = navItems("scab"), id = sec(a[0], it), b = "", S = BB.scab;
  window.TH = "scab";
  if(id === "willkommen"){
   b = rh("Willkommen in Scab", 10) + '<p class="gross breit">' + esc(S.willkommen) + '</p>' + h2("Apokalypse") + '<div class="cg f4">' + S.apokalypse.map(function(x){ return card("", '<p>' + esc(x) + '</p>', "pap"); }).join("") + '</div>';
  }else if(id === "maechte"){
   window.TH = "maechte";
   b = rh(S.maechte.t, S.maechte.p) + P(S.maechte.text, "lead") +
    '<div class="zw3">' + card(S.polizei.t, img("g-bullen", "fl") + P(S.polizei.text)) + card(S.schwarzmarkt.t, P(S.schwarzmarkt.text)) + card(S.rat.t, P(S.rat.text) + S.rat.l.map(function(x){ return '<div class="rat"><b>' + esc(x[0]) + '</b><p>' + esc(x[1]) + '</p></div>'; }).join("")) + '</div>';
  }else if(id === "stadt"){
   window.TH = "stadt";
   b = rh("Sonnenkiller & Kanäle", 14) + '<div class="zw3">' + card(S.sonnenkiller.t, P(S.sonnenkiller.text)) + card(S.kanaele.t, P(S.kanaele.text) + '<p class="fz">' + esc(S.kanaele.fazit) + '</p>') + card(S.kampf.t, P(S.kampf.text)) + '</div>';
  }else if(id === "karte"){
   window.TH = "karte";
   b = '<div class="kt-wrap"><div class="karte"><img src="' + IMG("karte") + '" alt="" onclick="zoom(this.src)">' + BB.bezirke.map(function(z){ var k = KL[z.b]; return '<a class="hs" style="left:' + (k[0] / 792 * 100).toFixed(2) + '%;top:' + (k[1] / 1224 * 100).toFixed(2) + '%" onclick="go(\'scab/' + z.id + '\')" title="' + esc(z.n) + '">' + z.b + '</a>'; }).join("") + '<span class="wasser" style="left:' + (129 / 792 * 100).toFixed(2) + '%;top:' + (1153 / 1224 * 100).toFixed(2) + '%">„Wasser“</span>' + '</div>' +
    '<div class="leg">' + rh("Scab", 96) + BB.bezirke.map(function(z){ return '<a onclick="go(\'scab/' + z.id + '\')"><span class="bzb">' + z.b + '</span><b>' + esc(z.n) + '</b><i>' + esc(z.kurz) + '</i></a>'; }).join("") + '</div></div>';
  }else if(id === "fraktionen"){
   window.TH = "fraktionen"; var F = BB.fraktionen;
   b = rh(F.t, F.p) + '<div class="zw2">' + '<div>' + P(F.text) + '</div><div>' + card("", P(F.fortschritt), "pap") + '</div></div>' +
    h2(F.ansehen.t) + '<div class="zw2"><div>' + P(F.ansehen.text) + '<p class="null">' + esc(F.ansehen.null) + '</p>' + card("Ansehen gewinnen", P(F.ansehen.gewinnen), "pap") + card("Ansehen verlieren", P(F.ansehen.verlieren), "pap") + '</div>' + wt({l:F.ansehen.l}, "lang") + '</div>' +
    '<div class="cg fr">' + F.l.map(function(f){ return '<div class="cd"><h3>' + esc(f.n) + '<small>' + esc(f.ort) + '</small></h3><p>' + esc(f.text) + '</p><div class="sw"><b>Stärken</b><span>' + esc(f.s) + '</span><b>Schwächen</b><span>' + esc(f.sw) + '</span></div></div>'; }).join("") + '</div>' +
    h2(F.generator.t, F.generator.w) + gen(F.generator);
  }else if(id === "radio"){
   window.TH = "radio"; var R = BB.radio;
   b = rh(R.t, R.p) + P(R.text, "lead") + '<div class="cg dj">' + R.djs.map(function(d){ return '<div class="cd"><h3>' + esc(d[0]) + '<small>' + esc(d[1]) + '</small></h3><p>' + esc(d[2]) + '</p></div>'; }).join("") + '</div>' +
    h2("Sendungen", R.sendungen.w) + '<div class="gen" style="--n:6">' + R.sendungen.gruppen.map(function(g, gi){ return '<div class="gs1"><h4>' + esc(g[0]) + '</h4>' + g[1].map(function(x, i){ return '<div class="r"><i>' + (gi + 1) + (i + 1) + '</i><span>' + esc(x) + '</span></div>'; }).join("") + '</div>'; }).join("") + '</div>';
  }else if(id === "unterwegs"){
   window.TH = "unterwegs"; var U = BB.unterwegs, Fz = U.fahrzeuge;
   b = '<div class="zw2"><div>' + rh("Unterwegs", U.p) + '<p class="gross">' + esc(U.intro) + '</p></div>' + img("t-unterwegs", "breit") + '</div>' + h2(Fz.t) + '<div class="zw2"><div>' + P(Fz.text) + card("Haltbarkeit", P(Fz.haltbarkeit), "pap") + card("Fahrzeugkampf", P(Fz.kampf), "pap") + '</div>' + wt({t:"Haltbarkeit", l:Fz.l}, "lang") + '</div>' +
    h2(U.oepnv.t) + '<div class="zw2"><div>' + P(U.oepnv.text) + card("Fahrtwurf", P(U.oepnv.wurf), "pap") + wt({t:U.oepnv.ziel.t, l:U.oepnv.ziel.l}, "lang") + '</div>' + wt({t:"Fahrtwurf", w:"W20", l:fahrt(U.oepnv.l)}, "lang") + '</div>' +
    h2(U.laufen.t) + '<p>' + esc(U.laufen.text) + '</p>' + wt({w:"W20", l:fahrt(U.laufen.l)}, "lang zwei");
  }else if(id === "dazwischen"){
   window.TH = "unterwegs"; var Z = BB.unterwegs.zwischen;
   b = rh(Z.t, Z.p) + P(Z.text, "lead") + wt({w:"W20", l:Z.l}, "lang zwei");
  }else{
   var bz = BB.bezirke.filter(function(z){ return z.id === id; })[0];
   b = bz ? bezirk(bz) : "";
  }
  return lay(sideHtml("scab", id), b);
 };
 function fahrt(L){ return L.map(function(x, i){ var m = /^(1–5): (.*)$/.exec(x); return m ? [m[1], m[2]] : [String(i + 5), x]; }); }

 /* ---------- Vampire ---------- */
 VIEWS.vampire = function(a){
  var it = navItems("vampire"), id = sec(a[0], it), b = "";
  window.TH = "vampire";
  if(id === "untot"){
   window.TH = "untot";
   b = '<div class="frage">' + BB.intro.frage.map(function(x){ return '<p>' + esc(x) + '</p>'; }).join("") + '<p class="sch">' + BB.intro.schluss.map(esc).join(" ") + '</p></div>' +
    '<p class="gross">' + esc(BB.intro.text) + '</p><p class="lead">' + esc(BB.intro.text2) + '</p>' +
    '<div class="cg zw">' + BB.kapitel.map(function(k){ return '<div class="cd pap"><h3>' + esc(k.t) + pgl(k.p) + '</h3>' + P(k.text) + '</div>'; }).join("") + '</div>' +
    '<div class="lied">' + rh(BB.lied.t, BB.lied.p) + '<p class="kl">' + esc(BB.lied.vor) + '</p><div class="vs">' + BB.lied.verse.map(function(v){ return '<span>' + esc(v) + '</span>'; }).join("") + '</div><p>' + esc(BB.lied.nach) + '</p></div>';
  }else if(id === "erschaffung"){
   window.TH = "erschaffung"; var E = BB.erschaffung;
   b = rh("Erschaff deinen Vampir", E.p) + '<p class="gross">' + esc(E.text) + '</p><ol class="schritte">' + E.schritte.map(function(s){ return '<li>' + esc(s) + '</li>'; }).join("") + '</ol>' +
    h2("Die Vampire") + '<div class="kl8">' + BB.klassen.map(function(k){ return '<a onclick="go(\'vampire/' + k.id + '\')"><span class="im" style="background-image:url(' + IMG(k.bild) + ')"></span><b>' + esc(k.n) + '</b><i>' + esc(k.kurz) + '</i></a>'; }).join("") + '</div>';
  }else if(id === "start"){
   window.TH = "merkmale"; var Z = BB.startzeug, V = BB.verwandelt;
   b = rh("Startausrüstung", Z.p) + '<span class="wd gw">2W12</span><div class="zw2">' + wt({w:"W12", l:Z.a}) + wt({w:"W12", l:Z.b}) + '</div>' +
    rh(V.t, V.p) + '<div class="wt w66 lang"><h3><span class="wd">W66</span></h3><div class="wl">' + V.l.map(function(x){ return '<div class="r"><i>' + x[0] + '</i><span>' + (x[1] ? '<b class="kat">' + esc(x[1]) + '</b> ' : "") + esc(x[2]) + '</span></div>'; }).join("") + '</div></div>';
  }else if(id === "eigen"){
   window.TH = "merkmale";
   b = rh("Eigenheiten & Namen", 38) + wt({t:BB.eigenheiten.t, w:"W100", l:BB.eigenheiten.l}, "dicht e50") + wt({t:BB.namen.t, w:"W100", l:BB.namen.l}, "namen") + wt({t:BB.vorher.t, w:"W66", l:BB.vorher.l}, "dicht w6x");
  }else if(id === "gejagt"){
   window.TH = "gejagt"; var J = BB.jaeger, N = J.naehe;
   b = rh(J.t, J.p) + '<p class="gross">' + esc(J.text[0]) + '</p><p class="motto">' + esc(J.text[1]) + '</p>' + h2("Erschaff deinen Jäger", "3W6") + '<p>' + esc(J.erstellen) + '</p>' +
    '<div class="gen" style="--n:3">' + [["Wer", J.wer], ["Warum", J.warum], ["Wie", J.wie]].map(function(s){ return '<div class="gs1"><h4>' + s[0] + '</h4>' + s[1].map(function(x, i){ return '<div class="r"><i>' + (i + 1) + '</i><span>' + esc(x) + '</span></div>'; }).join("") + '</div>'; }).join("") + '</div>' +
    '<div class="zw2">' + card(J.toeten.t, '<p>' + esc(J.toeten.text) + '</p><p class="werte">' + esc(J.toeten.werte) + '</p><p>' + esc(J.toeten.text2) + '</p><p class="kl">' + esc(J.toeten.weiter) + '</p>', "pap") +
    '<div>' + h2(N.t) + '<p>' + esc(N.text) + '</p><p>' + esc(N.nach) + '</p></div></div>' + wt({w:"W10", l:N.l}, "lang zwei");
  }else{
   var k = BB.klassen.filter(function(x){ return x.id === id; })[0];
   if(k){
    window.TH = "k-" + k.id;
    var tabs = (k.tab || []).map(function(t){ return wt(t, "lang"); }).join("");
    var extra = (k.muell ? wt({t:"Müll", w:k.muell.w, l:k.muell.l}) : "") + (k.vertrauter ? wt(k.vertrauter, "lang") : "") + (k.vorliebe ? wt(k.vorliebe) : "");
    b = '<div class="kl-kopf">' + img(k.bild, "kbild") + '<div class="kl-tx">' + rh(k.n, k.p, "gr") + '<p class="kurz">' + esc(k.kurz) + '</p>' + P(k.text, "lead") +
     '<div class="kr">' + k.kraefte.map(function(x){ return '<div class="cd"><h3>' + esc(x[0]) + '</h3><p>' + esc(x[1]) + '</p></div>'; }).join("") + '</div>' +
     '<div class="stbox">' + lb("Start mit") + ul(k.start) + (k.hinweis ? '<p class="kl">' + esc(k.hinweis) + '</p>' : "") + '</div></div></div>' +
     '<div class="zw2 tabs">' + tabs + extra + '</div>';
   }
  }
  return lay(sideHtml("vampire", id), b);
 };

 /* ---------- Zeug ---------- */
 VIEWS.zeug = function(a){
  var it = navItems("zeug"), id = sec(a[0], it), b = "";
  window.TH = "zeug";
  if(id === "ausruestung"){
   var I = BB.inventar;
   b = rh("Inventar & Ausrüstung", I.p) + '<div class="zw2"><div>' + P(I.text, "lead") + card("Überladung", P(I.last), "pap") + '</div>' + img("t-zeug", "breit") + '</div>' +
    h2("Grundausrüstung") + '<div class="preise">' + BB.zeug.l.map(function(x){ return '<div><span>' + esc(x[0]) + '</span><b>' + esc(x[1]) + ' $</b></div>'; }).join("") + '</div>';
  }else if(id === "waffen"){
   window.TH = "waffen"; var W = BB.waffen;
   b = rh("Waffen", W.p) + '<span class="wd gw">W20</span>' +
    '<div class="waf">' + W.l.map(function(x, i){ return '<div class="cd"><i>' + (i + 1) + '</i><h3>' + esc(x[0]) + '</h3><b>' + esc(x[1]) + '</b>' + (x[2] ? '<p>' + esc(x[2]) + '</p>' : "") + '</div>'; }).join("") + '</div>';
  }else if(id === "muell"){
   window.TH = "muell"; var M = BB.muell, G = M.generator;
   b = rh(M.t, M.p) + '<div class="zw2"><div>' + P(M.text) + '</div><div>' + img("t-muell", "breit") + card("Mülltauchen", '<p>' + esc(M.regel) + '</p><p>' + esc(M.tiefer) + '</p>', "pap") + '</div></div>' +
    h2(G.t) + gen({spalten:[["Qualität (W6)", G.qualitaet], ["Material (W6)", G.material], ["Gegenstand (W10)", G.ding]]}) +
    wt({w:"W10 / W20", l:M.l}, "lang zwei") +
    h2(M.besonders.t) + '<p>' + esc(M.besonders.text) + '</p><div class="zw3">' + M.besonders.orte.map(function(o){ return wt({t:o[0], l:o[1].map(function(x, i){ return [String(i + 9), x]; })}, "lang"); }).join("") + '</div>';
  }
  return lay(sideHtml("zeug", id), b);
 };

 /* ---------- Regeln ---------- */
 VIEWS.regeln = function(a){
  var it = navItems("regeln"), id = sec(a[0], it), b = "", R = BB.regeln;
  window.TH = "regeln";
  if(id === "vorbereitung"){
   var S = BB.setup;
   b = rh("Spielvorbereitung", S.p) + '<div class="zw2"><div>' + P(S.text, "lead") + card("Bögen", P(S.boegen), "pap") + '</div><div>' + card("Was ihr braucht", ul(S.brauchst), "pap") + card("Würfel", P(S.wuerfel), "pap") + card("Die Würfelkette", P(S.kette), "pap") + '</div></div>';
  }else if(id === "sicherheit"){
   var Si = BB.sicherheit;
   b = rh("Sicherheit", Si.p) + P(Si.text, "lead") + kv(Si.l.slice(0, 2)) + h2("CATS") + '<p>' + esc(Si.l[2][1]) + '</p>' + '<div class="cg">' + Si.cats.map(function(c){ return card(c[0], P(c[1]), "pap"); }).join("") + '</div>';
  }else if(id === "proben"){
   b = rh("So wird gespielt", R.faehig.p) + '<div class="cg f4">' + R.faehig.l.map(function(x){ return card(x[0], '<p>' + esc(x[1]) + '</p>', "pap"); }).join("") + '</div><p class="kl">' + esc(R.faehig.grenze) + '</p>' +
    '<div class="zw2"><div>' + h2("Proben") + P(R.proben.text, "lead") + h2("Vorteil & Nachteil") + '<p>' + esc(R.vorteil.text) + '</p>' + ul([R.vorteil.vor, R.vorteil.nach]) + card(R.jederwurf.t, P(R.jederwurf.text), "pap") + card(R.krank.t, P(R.krank.text), "pap") + '</div>' +
    wt({t:"Schwierigkeit", l:R.sg.l}, "lang") + '</div>';
  }else if(id === "blut"){
   window.TH = "blut"; var B = R.blut;
   b = '<div class="blut-kopf">' + rh("Blut", B.p, "gr") + '<p class="gross">' + esc(B.intro) + '</p><div class="zeilen">' + B.zeilen.map(function(z){ return '<span>' + esc(z) + '</span>'; }).join("") + '</div></div><div class="cg f4">' + B.l.map(function(x){ return card(x[0], P(x[1])); }).join("") + '</div>';
  }else if(id === "gewalt"){
   window.TH = "gewalt"; var G = R.gewalt;
   b = rh("Gewalt", G.p) + '<p class="gross">' + esc(G.intro) + '</p><div class="cg">' + G.l.map(function(x){ return card(x[0], P(x[1]), "pap"); }).join("") + '</div><p class="kl">' + esc(G.fuss) + '</p>';
  }else if(id === "versprechen"){
   var V = R.versprechen;
   b = rh("Versprechen", V.p) + '<div class="zw2"><div>' + P(V.text, "lead") + card("Hilfe", P(V.hilfe), "pap") + '<p>' + esc(V.text2) + '</p>' + card("Versprechen ausgeben", '<p>' + esc(V.nutzen) + '</p><p class="kl">' + esc(V.grenze) + '</p>', "pap") + '</div><div>' + h2(R.gewalt.reaktion.t, "2W6") + '<p>' + esc(R.gewalt.reaktion.text) + '</p>' + wt({l:R.gewalt.reaktion.l}, "lang") + '</div></div>';
  }else if(id === "tod"){
   window.TH = "tod"; var T = R.tod;
   b = rh("Tod & Sterben", T.p) + '<div class="cg">' + T.l.map(function(x){ return card(x[0], P(x[1]), "pap"); }).join("") + '</div>' +
    '<div class="zw2"><div class="cd pap wahr"><h3>Wahrer Tod</h3>' + ul(T.wahr) + '</div><div class="cd pap"><p>' + esc(T.falsch.t) + '</p>' + ul(T.falsch.l) + '</div></div>' +
    '<div class="zw2"><div>' + h2(T.ko.t, "W6") + '<p>' + esc(T.ko.text) + '</p>' + wt({l:T.ko.l}, "lang") + '</div><div>' + h2(T.schlummer.t) + P(T.schlummer.text) + h2("Ermutigung", "W6") + '<p>' + esc(R.ermutigung.text) + '</p>' + wt({l:R.ermutigung.l}, "lang") + '</div></div>';
  }else if(id === "ermutigung"){
   var M = R.ermutigung;
   b = rh("Ermutigung", M.p) + '<p class="gross">' + esc(M.text) + '</p>' + wt({w:"W6", l:M.l}, "mittel");
  }else if(id === "rudel"){
   window.TH = "rudel"; var Ru = BB.rudel;
   b = rh("Euer Rudel", Ru.p) + '<div class="zw2"><div>' + P(Ru.text, "lead") + '</div>' + img("t-rudel", "breit") + '</div>' + h2(Ru.squat.t, "2W8") + '<p>' + esc(Ru.squat.text) + '</p><div class="zw2">' + wt({t:"Was", w:"W8", l:Ru.squat.was}) + wt({t:"Wo", w:"W8", l:Ru.squat.wo}) + '</div>' + h2(Ru.inventar.t) + P(Ru.inventar.text);
  }else if(id === "auszeit"){
   window.TH = "auszeit"; var A = BB.rudel.auszeit;
   b = rh("Auszeit", A.p) + '<p class="gross">' + esc(A.text) + '</p>' + h2(A.lang.t) + '<p>' + esc(A.lang.text) + '</p><div class="cg f4">' + A.lang.l.map(function(x){ return '<div class="cd pap"><h3>' + esc(x[0]) + '</h3><b class="sg">' + esc(x[1]) + '</b><p>' + esc(x[2]) + '</p></div>'; }).join("") + '</div>' +
    h2(A.sofort.t) + '<p>' + esc(A.sofort.text) + '</p><div class="zw3">' + A.sofort.l.map(function(x){ return '<div class="cd pap"><h3>' + esc(x.t) + '</h3><p class="kl">' + esc(x.sub) + '</p>' + ul(x.f) + x.e.map(function(e){ return '<div class="erg"><i>' + e[0] + '</i><span>' + esc(e[1]) + '</span></div>'; }).join("") + '</div>'; }).join("") + '</div>';
  }else if(id === "referenz"){
   window.TH = "referenz"; var F = BB.referenz;
   b = rh("Regelübersicht") + '<div class="ref">' +
    card("Fähigkeiten", '<div class="kv2">' + F.faehig.map(function(x){ return '<b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span>'; }).join("") + '</div>') +
    card("Gewalt", '<div class="kv2">' + F.gewalt.map(function(x){ return '<b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span>'; }).join("") + '</div><p>' + esc(F.initiative) + '</p>') +
    card("Proben", '<p>' + esc(F.proben) + '</p><p>' + esc(F.vorteil) + '</p>') + card("Rüstung", '<p>' + esc(F.ruestung) + '</p>') +
    card("Blut", '<p>' + esc(F.blut) + '</p>') + card("Moral", '<p>' + esc(F.moral) + '</p>') + card("Schlummer", '<p>' + esc(F.schlummer) + '</p>') + card("Versprechen", '<p>' + esc(F.versprechen) + '</p>') + card("Würfelkette", '<p class="kette">' + esc(F.kette) + '</p>') + '</div>';
  }
  return lay(sideHtml("regeln", id), b);
 };

 /* ---------- Magie ---------- */
 VIEWS.magie = function(a){
  var it = navItems("magie"), id = sec(a[0], it), b = "";
  if(id === "zines"){
   window.TH = "zines"; var Z = BB.zines;
   b = '<div class="zw2"><div>' + rh("Zauber-Zines", Z.p) + P(Z.text) + '</div><div>' + card("Zauber wirken", '<p>' + esc(Z.wirken) + '</p><p>' + esc(Z.fluch) + '</p>', "pap") + card("Neue Zauber basteln", P(Z.basteln), "pap") + '</div></div>' +
    h2("Zufälliger Zauber", "W66") + '<div class="zine">' + Z.l.map(function(x, i){ return '<div class="cd"><i>' + num(i, 36, "W66") + '</i><h3>' + esc(x[0]) + '<b class="bk" title="Blutkosten"><span>' + x[1] + '</span></b></h3><p>' + esc(x[2]) + '</p>' + (x[3] ? '<div class="sub">' + x[3].l.map(function(y, j){ return '<div><i>' + (j + 1) + '</i>' + esc(y) + '</div>'; }).join("") + '</div>' : "") + '</div>'; }).join("") + '</div>';
  }else{
   window.TH = "flueche"; var F = BB.flueche;
   b = rh("Flüche", BB.fluecheVor.p) + P(BB.fluecheVor.text, "lead") + '<div class="zine fl">' + F.l.map(function(x, i){ return '<div class="cd"><i>' + (i + 1) + '</i><h3>' + esc(x[0]) + '</h3><p>' + esc(x[1]) + '</p></div>'; }).join("") + '</div>';
  }
  return lay(sideHtml("magie", id), b);
 };

 /* ---------- Feinde ---------- */
 function feind(f){
  return '<div class="fd"><h3>' + lb(f.n) + '</h3><p class="bs">' + esc(f.b) + '</p><p class="wv">' + esc(f.w) + '</p>' + f.f.map(function(x){ return '<p><b>' + esc(x[0]) + ':</b> ' + esc(x[1]) + '</p>'; }).join("") +
   (f.tab ? '<div class="sub">' + f.tab.l.map(function(y, j){ return '<div><i>' + (j + 1) + '</i>' + esc(y) + '</div>'; }).join("") + '</div>' : "") +
   (f.liste ? f.liste.map(function(y, j){ return '<p class="li"><i>' + (j + 1) + '</i><span><b>' + esc(y[0]) + ':</b> ' + esc(y[1]) + '</span></p>'; }).join("") : "") + '</div>';
 }
 VIEWS.gegner = function(a){
  var it = navItems("gegner"), id = sec(a[0], it), g = BB.feinde.filter(function(x){ return x.id === id; })[0];
  window.TH = "gegner";
  var b = '<div class="fe-kopf"><div>' + rh(g.t, g.p) + (g === BB.feinde[0] ? '<p class="kl">' + esc(BB.feindeVor.text) + '</p>' : "") + (g.hinweis ? '<p class="hw">' + esc(g.hinweis) + '</p>' : "") + '</div></div>' +
   '<div class="fe-gr">' + img(g.bild, "fbild") + g.l.map(feind).join("") + '</div>';
  return lay(sideHtml("gegner", id), b);
 };

 /* ---------- Ephemera ---------- */
 VIEWS.daten = function(a){
  var it = navItems("daten"), id = sec(a[0], it), b = "";
  window.TH = "daten";
  if(id === "haken"){
   var H = BB.haken; b = rh(H.t, H.p) + '<p class="kl">' + esc(H.sub) + '</p>' + wt({w:H.w, l:H.l}, "lang zwei");
  }else if(id === "drogen"){
   var D = BB.drogen; b = rh(D.t, D.p) + '<span class="wd gw">' + D.w + '</span>' + gen(D) + '<p class="kl">* ' + esc(D.hinweis) + '</p>' + h2("Bekannte Drogen") + '<div class="cg">' + D.bekannt.map(function(x){ return card(x[0], P(x[1]), "pap"); }).join("") + '</div>';
  }else if(id === "nsc"){
   var N = BB.nsc; b = rh(N.t, N.p) + '<span class="wd gw">' + N.w + '</span>' + gen(N) + h2("Bekannte Leute") + '<div class="cg">' + N.bekannt.map(function(x){ return '<div class="cd pap"><h3>' + esc(x[0]) + '<small>' + esc(x[1]) + '</small></h3><p>' + esc(x[2]) + '</p></div>'; }).join("") + '</div>';
  }else{
   var O = BB.orte, G = BB.geschmack;
   b = rh(O.t, O.p) + '<span class="wd gw">' + O.w + '</span>' + gen(O) + rh(G.t, G.p) + wt({w:G.w, l:G.l}, "mittel");
  }
  return lay(sideHtml("daten", id), b);
 };

 /* ---------- Abenteuer ---------- */
 var NR = {oben:{w:830, h:680, x:420, y:20, p:{1:[964,603], 2:[728,443], 3:[1075,264], 4:[1091,361], 5:[693,324], 6:[534,380]}},
           unten:{w:1130, h:680, x:430, y:20, p:{1:[739,258], 2:[586,374], 3:[857,473], 4:[1072,582], 5:[1266,465], 6:[1159,258], 7:[1314,298]}}};
 VIEWS.abenteuer = function(a){
  var it = navItems("abenteuer"), id = sec(a[0], it), R = BB.razzia, E = R.ebenen[id === "unten" ? 1 : 0], K = NR[id];
  window.TH = "abenteuer";
  var b = (id === "oben" ? '<div class="ab-kopf">' + rh(R.t, R.p) + '<p class="kl">' + esc(R.sub) + '</p>' + P(R.einstieg, "vor") + '</div>' : rh(R.t, 112)) +
   h2(E.t) + '<div class="ab-karte"><img src="' + IMG(E.karte) + '" alt="" onclick="zoom(this.src)">' + Object.keys(K.p).map(function(n){ var q = K.p[n]; return '<a class="nr" style="left:' + ((q[0] - K.x) / K.w * 100).toFixed(2) + '%;top:' + ((q[1] - K.y) / K.h * 100).toFixed(2) + '%" onclick="document.getElementById(\'raum' + n + '\').scrollIntoView({behavior:\'smooth\',block:\'center\'})">' + n + '</a>'; }).join("") + '</div>' +
   '<div class="raeume">' + E.raeume.map(function(r){ return '<div class="cd pap" id="raum' + r.n + '"><h3><i>' + r.n + '</i>' + esc(r.t) + '</h3><p>' + esc(r.text) + '</p>' + (r.text2 ? '<p>' + esc(r.text2) + '</p>' : "") + '</div>'; }).join("") + '</div>' +
   '<div class="sb">' + E.werte.map(function(w){ return '<div><b>' + esc(w[0]) + '</b><span>' + esc(w[1]) + '</span></div>'; }).join("") + '</div>' +
   (id === "unten" ? '<div class="abschied">' + BB.abschied.text.map(function(x){ return '<p>' + esc(x) + '</p>'; }).join("") + '</div>' : "");
  return lay(sideHtml("abenteuer", id), b);
 };
})();
