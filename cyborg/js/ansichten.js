/* CY_BORG – Ansichten (Kapitel-Look: jede Seite in den Farben ihrer Buchdoppelseite) */
"use strict";
(function(){
 function sec(id, items){ return items.some(function(x){ return x[0] === id; }) ? id : items[0][0]; }
 function h1(t, p, b){ return '<h1 class="c-h1"><span class="t">' + esc(t) + '</span>' + (p ? pgl(p, b) : "") + '</h1>'; }
 function h2(t, w){ return '<h2 class="c-h2">' + esc(t) + (w ? '<span class="wd">' + esc(w) + '</span>' : "") + '</h2>'; }
 function P(L, kl){ return (Array.isArray(L) ? L : [L]).map(function(x){ return '<p' + (kl ? ' class="' + kl + '"' : "") + '>' + esc(x) + '</p>'; }).join(""); }
 function img(n, kl){ return '<img class="bi ' + (kl || "") + '" src="' + IMG(n) + '" alt="" onclick="zoom(this.src)">'; }
 function num(i, n){ if(n === 50) return String(i * 2 + 1).padStart(2, "0") + "–" + (i === 49 ? "00" : String(i * 2 + 2).padStart(2, "0")); if(n === 36) return "" + (Math.floor(i / 6) + 1) + (i % 6 + 1); return "" + (i + 1); }
 /* Würfeltabelle als Raster */
 function wt(T, kl){
  var n = T.l.length, mx = Math.max.apply(null, T.l.map(function(x){ return (Array.isArray(x) ? x.join(" ") : String(x)).length; }));
  if(!kl && mx > 34) kl = "lang";
  return '<div class="wt ' + (kl || "") + '">' + (T.t ? '<h3>' + esc(T.t) + (T.w ? '<span class="wd">' + esc(T.w) + '</span>' : "") + '</h3>' : "") + '<div class="wl">' + T.l.map(function(x, i){
   var lab = Array.isArray(x) && x.length === 2 && /^[0-9–\-]+$/.test(x[0]) ? x[0] : num(i, n);
   var body = Array.isArray(x) ? (x.length === 2 && /^[0-9–\-]+$/.test(x[0]) ? esc(x[1]) : '<b>' + esc(x[0]) + '</b>' + (x[1] ? ' ' + esc(x[1]) : "")) : esc(x);
   return '<div class="r"><i>' + lab + '</i><span>' + body + '</span></div>'; }).join("") + '</div></div>';
 }
 function cards(L, kl, nr){ return '<div class="cg ' + (kl || "") + '">' + L.map(function(x, i){ return '<div class="cd">' + (nr !== false ? '<b class="nr">' + (nr ? nr(i, x) : String(i + 1).padStart(2, "0")) + '</b>' : "") + '<h3>' + esc(x[0]) + '</h3>' + (x[1] ? '<div class="pr">' + esc(x[1]) + '</div>' : "") + (x[2] ? '<p>' + esc(x[2]) + '</p>' : "") + '</div>'; }).join("") + '</div>'; }
 function bx(t, body, kl){ return '<div class="bx ' + (kl || "") + '">' + (t ? '<h3>' + esc(t) + '</h3>' : "") + body + '</div>'; }
 window.cyToggle = function(el){ el.classList.toggle("open"); };

 /* ---------- Start ---------- */
 var KACH = [["stadt","Die Stadt","t-stadt"],["punks","Punks","t-punks"],["zeug","Zeug","t-zeug"],["regeln","Regeln","t-regeln"],["gegner","Gegner","t-gegner"],["daten","Daten","t-daten"],["abenteuer","Abenteuer","t-abenteuer"]];
 VIEWS.start = function(){
  return '<div class="c-hero"><div class="tx"><img class="lg" src="' + IMG("logo") + '" alt="Cy_Borg"><p>Die kaputte Welt, <i>die sie uns hinterlassen haben</i></p></div><div class="cv"><img src="' + IMG("titel") + '" alt=""></div></div>' +
   '<div class="c-kach">' + KACH.map(function(k){ return '<a class="k" onclick="go(\'' + k[0] + '\')"><span class="im" style="background-image:url(' + IMG(k[2]) + ')"></span><h3>' + esc(k[1]) + '</h3></a>'; }).join("") + '</div>';
 };

 /* ---------- Die Stadt ---------- */
 var HOT = [["central",235,385,"North Central"],["central",210,630,"South Central"],["central",195,480,"The Arcs"],["ports",352,320,"Ports"],["g0",375,440,"G0"],["industries",612,292,"Mosscroft"],["slums",272,178,"Lilypond"],["slums",178,266,"Bigmosse"],["slums",470,410,"Barnyard Fields"],["slums",420,560,"Laketon"],["hills",422,160,"Edges"],["hills",88,515,"Oak Isles"],["hills",440,650,"Galgbacken"],["dazwischen",135,340,"Svärta"],["dazwischen",340,655,"Burnchurch Hex"],["dazwischen",525,700,"Low Meadow"],["dazwischen",98,410,"Borghold"],["wasser",625,415,"Aquakultur-Käfiglabyrinth"],["wasser",610,180,"Evergreen Bay"],["wasser",165,445,"Lake Gravel"]];
 function bezirk(b){
  var g = b.gp ? CB.gp.bezirke[b.gp] : null, o = "";
  o += '<div class="bz">' + img(b.bild, "bzi") + h1(b.n, b.p) + P(b.text) + '</div>';
  if(g){
   if(g.vor) o += '<p class="gpv">' + esc(g.vor) + '</p>';
   if(g.orte) o += h2("Orte") + '<span class="gpq">Gutter PVNKS' + pgl(g.p, "cb_gp") + '</span>' + cards(g.orte.map(function(x){ return [x[0], "", x[1]]; }), "orte", false);
   if(g.beg) o += wt({t:"Begegnungen", w:g.beg.w, l:g.beg.l}, "lang");
   if(b.gp === "g0") o += wt({t:"G0-Befall", w:g.befall.w, l:g.befall.l.map(function(x){ return [x[0], x[1] + " ⚡ " + x[2]]; })}, "lang") + '<p class="kl">' + esc(g.befall.fuss) + '</p>';
  }
  return o;
 }
 VIEWS.stadt = function(a){
  var it = navItems("stadt"), id = sec(a[0], it), b = "";
  window.TH = "stadt";
  if(id === "welt"){
   var W = CB.welt, C = CB.cy;
   b = '<div class="welt">' + h1(W.t, W.p) + P(W.text) + '</div><div class="motto">' + esc(C.motto) + pgl(C.p) + '</div><div class="cy6">' + C.text.map(function(x){ return '<p>' + esc(x) + '</p>'; }).join("") + '</div>';
  }else if(id === "karte"){
   b = '<div class="karte"><img src="' + IMG("karte") + '" alt="" onclick="zoom(this.src)">' + HOT.map(function(h){ return '<a class="hs hs-' + h[0] + '" style="left:' + (h[1] / 745 * 100).toFixed(1) + '%;top:' + (h[2] / 895 * 100).toFixed(1) + '%" onclick="go(\'stadt/' + h[0] + '\')">' + esc(h[3]) + '</a>'; }).join("") + '</div>';
  }else if(id === "feind"){
   var K = CB.konzerne;
   b = h1("Der Feind", K.p) + '<div class="cg kz">' + K.l.map(function(k){ return '<div class="cd"><h3>' + esc(k.n) + '</h3><div class="pr">' + esc(k.br) + '</div>' + (k.auch ? '<p class="kl">' + esc(k.auch) + '</p>' : "") + '<ul>' + k.l.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join("") + '</ul></div>'; }).join("") + '</div>';
  }else if(id === "verkehr"){
   var V = CB.gp.bezirke.verkehr;
   b = h1(V.t, V.p, "cb_gp") + '<p class="kl">' + esc(V.unter) + '</p>' + wt({t:"Begegnungen", w:V.beg.w, l:V.beg.l}, "lang");
  }else if(id === "kulte"){
   var Ku = CB.gp.kulte;
   b = h1("Kulte", Ku.p, "cb_gp") + '<div class="zw2">' + img("gp-kulte", "hoch") + '<div>' + P(Ku.vor, "kl") + '<div class="kult">' + Ku.l.map(function(k){ return '<div class="cd"><h3>' + esc(k.n) + '</h3><p>' + esc(k.tx) + '</p><div class="kv"><b>Anführer</b><span>' + esc(k.a) + '</span><b>HQ</b><span>' + esc(k.hq) + '</span></div><p class="sp">' + esc(k.s) + '</p></div>'; }).join("") + '</div></div></div>';
  }else if(id === "treff"){
   var A = CB.gp.arcadia, S = CB.gp.stoerfunk;
   b = '<div class="zw2">' + img("gp-arcadia", "hoch") + '<div>' + h1(A.t, A.p, "cb_gp") + P(A.vor) + '<p class="mono">' + esc(A.lana) + '</p>' + h2("Spiele") + P(A.spiele.vor, "kl") + cards(A.spiele.l.map(function(x){ return [x[0], x[1] + " · " + x[2], ""]; }), "kl3", false) + '</div></div>' +
    '<div class="zw3">' + wt(A.preisA) + wt(A.preisB) + bx(A.brain.t, P(A.brain.vor) + '<ol>' + A.brain.l.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join("") + '</ol>') + '</div><p class="kl">' + esc(A.hinweis) + '</p>' +
    '<div class="zw2">' + img("gp-stoerfunk", "hoch") + '<div>' + h1(S.t, S.p, "cb_gp") + '<p class="kl">' + esc(S.untertitel) + '</p>' + P(S.vor) + '<p class="mono">' + esc(S.aries) + '</p>' + cards(S.l.map(function(x){ return [x[0], x[2], x[1]]; }), "kl3", false) + h2("SOS-Hilfe") + cards(S.helfer.map(function(x){ return [x[0], x[1] + " · " + x[2], x[3]]; }), "kl2", false) + '</div></div>';
  }else if(id === "schlagzeilen"){
   var H = CB.schlagzeilen;
   window.TH = "schlagzeilen";
   b = h1(H.t, H.p) + '<div class="zw2 sz"><div>' + P(H.vor) + '</div><div class="hf">' + H.haeufig.map(function(x){ return '<div><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span></div>'; }).join("") + '</div></div>' +
    '<div class="news">' + H.l.map(function(x){ return '<div class="nw"><b>' + esc(x[0]) + '</b><h3>' + esc(x[1]) + '</h3><p>' + esc(x[2]).replace(/→/g, '<i>→</i>') + '</p></div>'; }).join("") + '</div>' +
    '<div class="null"><b>' + esc(H.null.nr) + '</b><h3>' + esc(H.null.t) + '</h3><p>' + esc(H.null.text) + '</p><p><i>→</i> ' + esc(H.null.folge) + '</p></div>';
  }else{
   var bb = CB.bezirke.filter(function(x){ return x.id === id; })[0];
   window.TH = "stadt"; b = bezirk(bb);
   b = '<div style="--ak:' + bb.farbe + '">' + b + '</div>';
  }
  return lay(sideHtml("stadt", id), b);
 };

 /* ---------- Punks ---------- */
 function klasse(k, gp){
  var o = '<div class="kh">' + (k.bild && !/cyborg/.test(k.bild) ? '<div class="kb">' + img(k.bild, "kl") + '</div>' : "") + '<div class="kx">' + h1(k.n, k.p, gp ? "cb_gp" : null) + (k.konto ? '<p class="konto">' + esc(k.konto) + '</p>' : "") + '<p class="vor">' + esc(k.vor) + '</p><ul class="werte">' + k.werte.map(function(w){ return '<li>' + esc(w) + '</li>'; }).join("") + '</ul></div></div>';
  return o + '<div class="ktab">' + k.tab.map(function(t){ return wt({t:t.t, w:t.w, l:t.l}, "lang"); }).join("") + '</div>';
 }
 VIEWS.punks = function(a){
  var it = navItems("punks"), id = sec(a[0], it), b = "";
  window.TH = "punks";
  if(id === "erschaffung"){
   var R = CB.regel00, E = CB.erschaffung;
   b = '<div class="r00"><h2>' + esc(R.t) + pgl(R.p) + '</h2>' + P(R.text) + '<p class="f">' + esc(R.fuss) + '</p></div>' + h1("Erschaffung", E.p) +
    '<ol class="schritte">' + E.schritte.map(function(s){ return '<li>' + esc(s) + '</li>'; }).join("") + '</ol>' +
    '<div class="zw2"><div>' + P(E.start + " …", "lead") + '</div>' + bx(E.rcd.t, P(E.rcd.text)) + '</div>' +
    '<div class="zw3">' + E.tabellen.map(function(t){ return wt(t) + (t.fuss ? '<p class="kl">' + esc(t.fuss) + '</p>' : ""); }).join("") + '</div>';
  }else if(id === "faehig"){
   var F = CB.faehigkeiten;
   b = h1("Fähigkeiten & Proben", F.p) + '<div class="fk">' + F.liste.map(function(f){ return '<div><h3>' + esc(f[0]) + '</h3><p>' + esc(f[1]) + '</p></div>'; }).join("") + '</div>' +
    '<div class="zw2"><div>' + P(F.werte) + '<div class="sw">' + F.tab.map(function(r){ return '<div><span>' + esc(r[0]) + '</span><b>' + esc(r[1]) + '</b></div>'; }).join("") + '</div>' + h2("Proben") + P(F.proben) + '</div><div>' + h2("Schwierigkeitsgrade (SG)") + '<div class="sg">' + F.sg.map(function(r){ return '<div><b>' + esc(r[0]) + '</b><span>' + esc(r[1]) + '</span></div>'; }).join("") + '</div>' + bx("Tragkraft", P(F.trag)) + '</div></div>';
  }else if(id === "tabellen"){
   var T = CB.tabellen;
   b = h1("Stil & Merkmale", T.p) + '<div class="zw3">' + wt(T.stil, "dicht") + wt(T.merkmal, "dicht") + wt(T.obsession, "dicht") + '</div><div class="zw3">' + wt(T.wuensche, "dicht") + wt(T.marotte, "dicht") + wt(CB.rolle, "dicht") + '</div>';
  }else if(id === "start"){
   var Wa = CB.waffen, Ru = CB.ruestung, Sc = CB.schulden;
   window.TH = "waffen";
   b = h1("Waffen", Wa.p) + '<p class="lead">' + esc(Wa.vor) + '</p>' + cards(Wa.l.map(function(x){ return [x[0], x[1] + " Schaden", x[2]]; }), "kl4") + '<p class="kl">' + esc(Wa.fuss) + '</p>' +
    '<div class="zw2"><div>' + h2("Rüstung", Ru.vor) + cards(Ru.l.map(function(x){ return [x[0], x[1] + " · " + x[2], x[3]]; }), "kl2") + '</div><div>' + h2("Schulden") + '<p class="lead">' + esc(Sc.text) + '</p>' + wt({w:Sc.w, l:Sc.l}) + '<p class="lead">' + esc(Sc.frage) + ' <span class="wd">' + esc(Sc.fw) + '</span> ' + esc(Sc.antwort) + '</p></div></div>';
  }else{
   var k = CB.klassen.filter(function(x){ return x.id === id; })[0], gp = false;
   if(!k){ k = CB.gp.klassen.filter(function(x){ return x.id === id; })[0]; gp = true; }
   window.TH = "k-" + id; b = klasse(k, gp);
  }
  return lay(sideHtml("punks", id), b);
 };

 /* ---------- Zeug ---------- */
 VIEWS.zeug = function(a){
  var it = navItems("zeug"), id = sec(a[0], it), b = "";
  window.TH = "z-" + id;
  if(id === "ausruestung"){
   var A = CB.ausruestung;
   b = h1("Ausrüstung", A.p) + '<p class="kl">' + esc(A.vor) + '</p><div class="eq">' + A.l.map(function(x){ return '<div class="r"><b>' + esc(x[1]) + '</b><span>' + (x[3] ? '<i class="ill">✗</i>' : "") + esc(x[0]) + '</span><small>' + esc(x[2]) + '</small></div>'; }).join("") + '</div><p class="kl">' + esc(A.illegal) + '</p>' +
    '<div class="zw2">' + [A.transport, A.wohnen].map(function(T){ return '<div>' + h2(T.t) + '<table class="tb"><tr><th></th>' + T.k.map(function(k){ return '<th>' + esc(k) + '</th>'; }).join("") + '</tr>' + T.l.map(function(r){ return '<tr>' + r.map(function(c, i){ return '<td>' + esc(c) + '</td>'; }).join("") + '</tr>'; }).join("") + '</table></div>'; }).join("") + '</div>' +
    '<div class="zw2"><div>' + h2(A.dienste.t) + '<div class="eq e2">' + A.dienste.l.map(function(x){ return '<div class="r"><span>' + (x[2] ? '<i class="ill">✗</i>' : "") + esc(x[0]) + '</span><b>' + esc(x[1]) + '</b></div>'; }).join("") + '</div></div><div>' + h2(A.essen.t) + '<div class="eq e2">' + A.essen.l.map(function(x){ return '<div class="r"><span>' + esc(x[0]) + '</span><b>' + esc(x[1]) + '</b></div>'; }).join("") + '</div></div></div>';
  }else if(id === "waffen"){
   var W = CB.waffenkauf;
   b = h1("Waffen zu verkaufen", W.p) + '<div class="cg kl4 waf">' + W.l.map(function(x){ return '<div class="cd"><b class="nr">' + esc(x[2]) + '</b><h3>' + (x[4] ? "✱ " : "") + esc(x[0]) + '</h3><div class="pr">' + esc(x[1]) + '</div>' + (x[3] ? '<p>' + esc(x[3]) + '</p>' : "") + '</div>'; }).join("") + '</div><p class="kl">' + esc(W.fuss) + '</p>' + bx(W.munition.t, P(W.munition.text));
  }else if(id === "booster"){
   var B = CB.booster; b = h1("Einweg-Booster-Mods", B.p) + '<p class="lead">' + esc(B.vor) + '</p>' + cards(B.l, "kl3");
  }else if(id === "drogen"){
   var D = CB.drogen; b = '<div class="zw2 dr">' + img("t-drogen", "hoch nob") + '<div>' + h1("Drogen", D.p) + '<p class="kl">' + esc(D.vor) + '</p>' + cards(D.l, "kl2") + '</div></div>';
  }else if(id === "cybertech"){
   var C = CB.cybertech; b = h1("Cybertech", C.p) + cards(C.l, "kl4") + '<p class="kl">' + esc(C.fuss) + '</p>';
  }else if(id === "apps"){
   var Ap = CB.apps; b = h1("Apps.", Ap.p) + '<div class="zw2"><div>' + P(Ap.vor) + '</div><div>' + bx(Ap.ohne.t, P(Ap.ohne.text)) + bx(Ap.mehr.t, P(Ap.mehr.vor) + wt({w:Ap.mehr.w, l:Ap.mehr.l})) + '</div></div>' + h2("Apps", "W12") + cards(Ap.l.map(function(x){ return [x[0], "", x[1]]; }), "kl4 app");
  }else if(id === "rueckschlaege"){
   var R = CB.rueckschlaege; b = h1("Rückschläge", R.p) + wt({t:R.t, w:"W20", l:R.l}, "lang");
  }else if(id === "nano"){
   var N = CB.nano; b = h1("Nano-Kräfte", N.p) + '<div class="zw2"><div>' + P(N.vor) + '</div>' + img("t-nano", "breit") + '</div>' + h2("Kräfte", "W12") + cards(N.l.map(function(x){ return [x[0], "", x[1]]; }), "kl3");
  }else{
   var Bf = CB.befall, G = CB.gp.bezirke.g0.befall;
   b = h1("Befall", Bf.p) + '<p class="lead">' + esc(Bf.vor) + '</p>' + h2("Befall", "W20") + '<div class="cg kl4 bef">' + Bf.l.map(function(x, i){ return '<div class="cd"><b class="nr">' + (i + 1) + '</b><h3>' + esc(x[0]) + '</h3>' + (x[1] ? '<p class="pas">' + esc(x[1]) + '</p>' : "") + '<p class="aus">⚡ ' + esc(x[2]) + '</p></div>'; }).join("") + '</div>' +
    h2("G0-Befall", G.w) + '<p class="kl">' + esc(G.vor) + pgl(G.p, "cb_gp") + '</p><div class="cg kl4 bef">' + G.l.map(function(x, i){ return '<div class="cd"><b class="nr">' + (i + 1) + '</b><h3>' + esc(x[0]) + '</h3><p class="pas">' + esc(x[1]) + '</p><p class="aus">⚡ ' + esc(x[2]) + '</p></div>'; }).join("") + '</div><p class="kl">' + esc(G.fuss) + '</p>';
  }
  return lay(sideHtml("zeug", id), b);
 };

 /* ---------- Regeln ---------- */
 function blocks(L, kl){ return '<div class="cg ' + (kl || "kl2") + '">' + L.map(function(x){ return '<div class="cd"><h3>' + esc(x[0]) + '</h3><p>' + esc(x[1]) + '</p></div>'; }).join("") + '</div>'; }
 VIEWS.regeln = function(a){
  var it = navItems("regeln"), id = sec(a[0], it), b = "";
  window.TH = "r-" + id;
  if(id === "aussetzer"){
   var A = CB.aussetzer; b = h1("Aussetzer", A.p) + '<p class="lead it">' + esc(A.vor) + '</p><p class="lead">' + esc(A.start) + '</p>' + h2("Du kannst sie benutzen, um") + '<div class="aus5">' + A.nutzen.map(function(x){ return '<div>' + esc(x) + '</div>'; }).join("") + '</div>';
  }else if(id === "tp"){
   var T = CB.tp, K = CB.koerper;
   b = '<div class="zw2"><div>' + h1("Trefferpunkte", T.p) + '<p class="lead">' + esc(T.start) + '</p>' + wt({t:T.null.t, w:T.null.w, l:T.null.l}, "lang") + '<p class="lead"><b>' + esc(T.negativ) + '</b></p>' + bx(T.zahlen.t, P(T.zahlen.text)) + bx(T.wut.t, P(T.wut.text), "wut") + '</div><div>' + h1(K.t, K.p) + P(K.vor, "kl") + '<div class="koerper">' + img("t-regeln", "kimg") + wt({w:K.w, l:K.l.map(function(x){ return [x[0], x[1]]; })}, "dicht") + '</div></div></div>';
  }else if(id === "kampf"){
   var Ka = CB.kampf; b = h1("Kampf", Ka.p) + '<p class="lead">' + esc(Ka.vor) + '</p>' + blocks(Ka.bl, "kl2 kampf");
  }else if(id === "mods"){
   var M = CB.kampfmods; b = h1(M.t, M.p) + '<p class="kl">' + esc(M.unter) + '</p>' + blocks(M.bl);
  }else if(id === "zeit"){
   var Z = CB.zeit; b = h1("Zeit, Rast & Moral", Z.p) + blocks(Z.bl);
  }else if(id === "aufstieg"){
   var U = CB.aufstieg; b = h1(U.t, U.p) + '<p class="kl">' + esc(U.unter) + '</p><p class="lead">' + esc(U.vor) + '</p>' + blocks(U.bl) + wt({t:U.futter.t, w:U.futter.w, l:U.futter.l});
  }else{
   var R = CB.referenz; b = h1(R.t, R.p) + blocks(R.bl, "kl3 ref");
  }
  return lay(sideHtml("regeln", id), b);
 };

 /* ---------- Gegner ---------- */
 function foe(f){ return '<div class="foe"><h3>' + esc(f.n) + '</h3><p class="tx">' + esc(f.tx) + '</p><p class="w">' + esc(f.w) + '</p>' + (f.f ? '<p class="f">' + esc(f.f) + '</p>' : "") + (f.b ? '<p class="b">¤ ' + esc(f.b) + '</p>' : "") + '</div>'; }
 VIEWS.gegner = function(a){
  var it = navItems("gegner"), id = sec(a[0], it), b = "";
  window.TH = "gegner";
  if(id === "punks"){
   var G = CB.gpPunks; window.TH = "gp";
   b = '<div class="zw2"><div>' + h1("Gossenpunks", G.p, "cb_gp") + '<p class="lead">' + esc(G.vor) + '</p></div>' + img("gp-titel", "hoch") + '</div><div class="gpp">' + G.l.map(function(x, i){
    return '<div class="cd" onclick="cyToggle(this)"><b class="nr">' + String(i + 1).padStart(2, "0") + '</b><h3>' + esc(x.n) + '</h3><small>von ' + esc(x.v) + '</small><div class="dt">' + P(x.tx) + (x.w ? '<p class="w">' + esc(x.w) + '</p>' : "") + (x.f ? '<p class="f">' + esc(x.f) + '</p>' : "") + (x.q ? '<p class="q"><b>Auftrag</b> ' + esc(x.q) + '</p>' : "") + '</div></div>'; }).join("") + '</div>';
  }else{
   var g = CB.gegner.filter(function(x){ return x.id === id; })[0];
   b = '<div class="gh">' + img(g.bild, "ghi") + '<div>' + h1(g.t, g.p) + (g.vor ? '<p class="lead">' + esc(g.vor) + '</p>' : "") + (id === "wachen" ? '<p class="motto">' + esc(CB.gegnerVor.text) + '</p>' : "") + '</div></div><div class="foes">' + g.l.map(foe).join("") + '</div>' + (g.fuss ? '<p class="kl">¤ ' + esc(g.fuss) + '</p>' : "");
  }
  return lay(sideHtml("gegner", id), b);
 };

 /* ---------- Daten ---------- */
 VIEWS.daten = function(a){
  var it = navItems("daten"), id = sec(a[0], it), b = "";
  window.TH = "d-" + id;
  if(id === "nsc"){
   var T = CB.tabellen; b = h1("NSC-Tabellen", CB.rolle.p) + '<div class="zw3">' + wt(T.stil, "dicht") + wt(T.merkmal, "dicht") + wt(CB.rolle, "dicht") + '</div><div class="zw3">' + wt(T.obsession, "dicht") + wt(T.marotte, "dicht") + wt(T.wuensche, "dicht") + '</div>';
  }else if(id === "auftrag"){
   var A = CB.auftrag; b = h1("→Auftragsgenerator", A.p) + '<div class="zw2">' + P(A.vor) + '</div><div class="ag">' + A.sp.map(function(s){ return '<div class="wt dicht"><h3><i>' + s.nr + '</i> ' + esc(s.t) + '<span class="wd">' + esc(s.w) + '</span></h3><p class="satz">' + esc(s.satz) + ' …</p><div class="wl">' + s.l.map(function(x, i){ var lab = Array.isArray(x) ? x[0] : i + 1, t = Array.isArray(x) ? x[1] : x; return '<div class="r"><i>' + lab + '</i><span>' + esc(t) + '</span></div>'; }).join("") + '</div></div>'; }).join("") + '</div>';
  }else if(id === "ortsmerkmale"){
   var O = CB.ortsmerkmale; b = h1("Ortsmerkmale", O.p) + '<p class="kl">' + esc(O.vor) + '</p><div class="zw3">' + O.sp.map(function(s){ return wt(s, "lang"); }).join("") + '</div>';
  }else if(id === "konzern"){
   var K = CB.konzerngen, Ku = CB.kultgen;
   b = h1(K.t, K.p) + '<div class="zw3">' + wt(K.sp[0]) + wt(K.sp[1]) + wt(K.sp[2]) + '</div>' + wt(K.sp[3], "lang") + '<div class="kultgen">' + h1(Ku.t, Ku.p) + '<div class="zw2">' + wt(Ku.sp[0]) + wt(Ku.sp[1]) + '</div></div>';
  }else if(id === "stadtereignisse"){
   var S = CB.stadtereignisse; b = h1(S.t, S.p) + wt({l:S.l}, "lang zwei");
  }else if(id === "netzereignisse"){
   var N = CB.netzereignisse; b = h1(N.t, N.p) + wt({l:N.l}, "lang zwei");
  }else if(id === "hilfen"){
   var H = CB.hilfen; b = h1("Namen & Taschenflusen", H.p) + '<div class="zw2"><div>' + wt(H.namen, "namen") + wt(H.wetter) + '</div>' + wt(H.flusen, "lang") + '</div>';
  }else if(id === "befallen"){
   var Bf = CB.hilfen.befallen; b = h1(Bf.t, CB.hilfen.p) + wt({w:Bf.w, l:Bf.l}, "lang zwei");
  }else{
   var Sp = CB.gp.sprech; b = h1(Sp.t, Sp.p, "cb_gp") + '<div class="sprech">' + Sp.l.map(function(x){ return '<div><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span></div>'; }).join("") + '</div>';
  }
  return lay(sideHtml("daten", id), b);
 };

 /* ---------- Abenteuer ---------- */
 var LFP = {1:[205,975],2:[535,775],3:[200,820],4:[240,595],5:[380,640],6:[490,945],7:[460,140],8:[450,420],9:[265,115],10:[215,300],11:[235,207],12:[1070,945],13:[950,925],14:[915,820],15:[1070,850],16:[1060,530]};
 var LFE = [["Kasinoetage",95,535],["Zweite Etage",95,150],["Untergeschoss",918,535],["A",190,1040],["B",665,840],["C",905,430]];
 VIEWS.abenteuer = function(a){
  var it = navItems("abenteuer"), id = sec(a[0], it), b = "", L = CB.lucky;
  window.TH = "a-" + id;
  if(id === "lucky"){
   b = '<div class="zw2">' + '<div>' + h1(L.t, L.p) + '<p class="kl">' + esc(L.unter) + '</p>' + h2("Der Job") + P(L.job.text) + '</div>' + img("t-abenteuer", "hoch") + '</div>' +
    h2("Das Ziel: Lucky Flight") + '<div class="zw2"><div>' + P(L.ziel.text) + '</div><div>' + bx("Die drei Eingänge", L.ziel.eingaenge.map(function(x){ return '<p>' + esc(x) + '</p>'; }).join("")) + L.ziel.werte.concat(L.nsc.slice(1)).map(function(x){ return '<div class="foe"><h3>' + esc(x[0]) + '</h3><p class="w">' + esc(x[1]) + '</p></div>'; }).join("") + '</div></div>' +
    h2("Zufallsbegegnungen") + '<p class="kl">' + esc(L.begegnungen.chance) + '</p><div class="zw4">' + L.begegnungen.sp.map(function(s){ return wt(s, "lang"); }).join("") + '</div>' +
    '<div class="zw2">' + bx(L.spielen.t, P(L.spielen.text) + wt({l:L.spielen.l})) + '<div>' + h2(L.danach.t) + bx(L.danach.charlie.t, P(L.danach.charlie.text) + wt({w:"W6", l:L.danach.charlie.l})) + bx(L.danach.batu.t, P(L.danach.batu.text)) + '</div></div>';
  }else if(id === "raeume"){
   b = h1("Lucky Flight", 144) + '<div class="lfk"><img src="' + IMG("lf-karte") + '" alt="" onclick="zoom(this.src)">' +
    Object.keys(LFP).map(function(n){ var p = LFP[n]; return '<a class="hs" style="left:' + (p[0] / 1182 * 100).toFixed(1) + '%;top:' + (p[1] / 1075 * 100).toFixed(1) + '%" onclick="document.getElementById(\'lf' + n + '\').scrollIntoView({behavior:\'smooth\'})">' + n + '</a>'; }).join("") +
    LFE.map(function(e){ return '<span class="lab" style="left:' + (e[1] / 1182 * 100).toFixed(1) + '%;top:' + (e[2] / 1075 * 100).toFixed(1) + '%">' + esc(e[0]) + '</span>'; }).join("") + '<div class="ein"><b>Die drei Eingänge</b>' + L.ziel.eingaenge.map(function(x){ return '<p>' + esc(x) + '</p>'; }).join("") + '</div></div>' +
    L.etagen.map(function(et, ei){ return h2(et.t) + '<p class="kl">' + esc(et.kurz) + '</p><div class="rooms">' + L.raeume.filter(function(r){ return r.e === ei; }).map(function(r){
     return '<div class="room" id="lf' + r.nr + '"><h3><b>' + r.nr + '</b>' + esc(r.n) + pgl(r.p) + '</h3><p class="vibe">' + esc(r.vibe || "") + '</p><ul>' + r.l.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join("") + '</ul>' +
      (r.show ? '<p class="zu"><b>Während einer Show</b> ' + esc(r.show) + '</p>' : "") + (r.zu ? '<p class="zu"><b>Bei Schließung</b> ' + esc(r.zu) + '</p>' : "") + (r.tab ? wt(r.tab) : "") + (r.extra ? bx(r.extra.t, P(r.extra.text)) : "") + (r.w ? r.w.map(function(x){ return '<p class="w"><b>' + esc(x[0]) + '</b> ' + esc(x[1]) + '</p>'; }).join("") : "") + '</div>'; }).join("") + '</div>'; }).join("");
  }else if(id === "lazarus"){
   var Lz = CB.gp.lazarus;
   b = h1(Lz.t, Lz.p, "cb_gp") + '<div class="brief"><b>BRIEFING</b><p>' + esc(Lz.briefing) + '</p></div>' + h2(Lz.g0.t) + '<ol class="abc">' + Lz.g0.l.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join("") + '</ol><p class="kl">' + esc(Lz.g0.faq) + '</p>' +
    '<div class="rooms">' + Lz.raeume.map(function(r){ return '<div class="room"><h3><b>' + r.nr + '</b>' + esc(r.n) + '</h3>' + (r.zitat ? '<p class="vibe">' + esc(r.zitat) + '</p>' : "") + r.l.map(function(x){ return '<p>' + (x[0] ? '<b>' + esc(x[0]) + '.</b> ' : "") + esc(x[1]) + '</p>'; }).join("") + '</div>'; }).join("") + '</div><p class="motto">' + esc(Lz.fuss) + '</p>';
  }else{
   var Gr = CB.gp.gruft;
   b = h1(Gr.t, Gr.p, "cb_gp") + '<p class="vibe big">' + esc(Gr.zitat) + '</p><p class="lead">' + esc(Gr.vor) + '</p><div class="rooms">' + Gr.raeume.map(function(r){ return '<div class="room"><h3><b>' + r.nr + '</b>' + esc(r.n) + '</h3>' + P(r.l) + '</div>'; }).join("") + '</div>' + wt({t:Gr.beigaben.t, w:Gr.beigaben.w, l:Gr.beigaben.l});
  }
  return lay(sideHtml("abenteuer", id), b);
 };
})();
