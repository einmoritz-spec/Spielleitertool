/* VAST GRIMM – Ansichten (Kapitel-Look: Neon auf Schwarz, jede Seite in der Farbe ihrer Buchseite) */
"use strict";
(function(){
 function sec(id, items){ return items.some(function(x){ return x[0] === id; }) ? id : items[0][0]; }
 function ti(t, p, kl){ return '<h1 class="ti ' + (kl || "") + '"><span class="tt">' + esc(t) + '</span>' + (p ? pgl(p) : "") + '</h1>'; }
 function h2(t, w){ return '<h2 class="h2"><span>' + esc(t) + '</span>' + (w ? '<i class="wd">' + esc(w) + '</i>' : "") + '</h2>'; }
 function P(L, kl){ return (Array.isArray(L) ? L : [L]).map(function(x){ return '<p' + (kl ? ' class="' + kl + '"' : "") + '>' + esc(x) + '</p>'; }).join(""); }
 function img(n, kl){ return '<img class="bi ' + (kl || "") + '" src="' + IMG(n) + '" alt="" onclick="zoom(this.src)">'; }
 function card(t, body, kl){ return '<div class="cd ' + (kl || "") + '">' + (t ? '<h3>' + esc(t) + '</h3>' : "") + body + '</div>'; }
 function ul(L){ return '<ul class="ul">' + L.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join("") + '</ul>'; }
 function nl(L){ return '<div class="nl">' + L.map(function(x){ return '<div><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span></div>'; }).join("") + '</div>'; }
 function num(i, w){ if(w === "W66") return "" + (Math.floor(i / 6) + 1) + (i % 6 + 1); return "" + (i + 1); }
 function wt(T, kl){
  var mx = Math.max.apply(null, T.l.map(function(x){ return (Array.isArray(x) ? x.join(" ") : String(x)).length; }));
  if(kl == null) kl = mx > 90 ? "lang" : mx > 40 ? "mittel" : "";
  return '<div class="wt ' + kl + '">' + (T.t || T.w ? '<h3>' + esc(T.t || "") + (T.w ? '<span class="wd">' + esc(T.w) + '</span>' : "") + '</h3>' : "") + (T.sub ? '<p class="sub">' + esc(T.sub) + '</p>' : "") +
   '<div class="wl">' + T.l.map(function(x, i){
    var lab = Array.isArray(x) && /^[0-9–:+\-−]+$/.test(x[0]) ? x[0] : num(i, T.w);
    var body = Array.isArray(x) ? (lab === x[0] ? esc(x[1]) : (x[0] ? '<b>' + esc(x[0]) + '</b> ' : "") + esc(x[1]) + (x[2] ? '<em class="fn">' + esc(x[2]) + '</em>' : "")) : esc(x);
    return '<div class="r"><i>' + lab + '</i><span>' + body + '</span></div>'; }).join("") + '</div></div>';
 }
 function preis(L, kl){ return '<div class="preise ' + (kl || "") + '">' + L.map(function(x){ return '<div><span><b>' + esc(x[0]) + '</b>' + (x[1] ? ' ' + esc(x[1]) : "") + '</span>' + (x[2] ? '<i>' + esc(x[2]) + ' CR</i>' : "") + '</div>'; }).join("") + '</div>'; }

 /* ---------- Start ---------- */
 var KACH = [["versum","Das Versum","o-ringe"],["legion","Legion","k-menschine"],["zeug","Zeug","t-tragen"],["regeln","Regeln","t-neuromantie"],["wuerms","Würms","w-carnitious"],["biester","Biester","y-grimm"],["tafeln","Tafeln","cover"]];
 VIEWS.start = function(){
  var D = VG.conundrum;
  return '<div class="s-hero" style="background-image:url(' + IMG("held") + ')"><div class="tx"><img class="lg" src="' + IMG("logo") + '" alt="Vast Grimm"><p>' + esc(VG.erschaffung.motto) + '</p></div></div>' +
   '<div class="s-kach">' + KACH.map(function(k){ return '<a class="k" onclick="go(\'' + k[0] + '\')"><span class="im" style="background-image:url(' + IMG(k[2]) + ')"></span><h3>' + esc(k[1]) + '</h3></a>'; }).join("") + '</div>' +
   '<a class="s-abt" onclick="go(\'abenteuer\')"><span class="im" style="background-image:url(' + IMG("a-deck") + ')"></span><span class="tx"><b>' + esc(D.t) + '</b><i>' + esc(D.sub) + '</i></span></a>';
 };

 /* ---------- Das Versum ---------- */
 var KL = [["guertel",170,308,"Gürtel der Verzweiflung"],["",230,775,"K2-116b"],["",373,157,"Charon"],["",425,244,"Monde der Toten"],["proxima",262,192,"Proxima b"],["guertel",365,1018,"Gürtel der Verzweiflung"],["",588,547,"Sol G66"],["mausoleum",220,876,"Mausoleum von THEY"],["guertel",1483,106,"Gürtel der Verzweiflung"],["khallar",1118,500,"Müllkähne von Khallar"],["hellmuth",1478,1028,"Der Hellmuth"],["leere",1208,291,"Die Bittere Leere"],["ringe",1520,397,"Die Ewigen Ringe"],["kryosfurcht",1418,629,"Kryosfurcht der Plünderer"],["",1322,680,"66 Pegasi c"],["",1144,684,"Arcon"],["",1201,882,"Grunthar X-13"]];
 VIEWS.versum = function(a){
  var it = navItems("versum"), id = sec(a[0], it), b = "";
  window.TH = "versum";
  if(id === "lore"){
   window.TH = "lore"; var Pz = VG.prophezeit, Z = VG.zeit;
   b = ti(Pz.t, Pz.p) + '<div class="zw2"><div>' + P(VG.intro.text, "lead") + '</div><div>' + img("held", "breit") + P(Pz.text) + '</div></div>' +
    '<div class="zw2"><div>' + P(Z.text) + '</div><div>' + Z.zitate.map(function(q){ return '<blockquote>' + esc(q[0]) + '<cite>' + esc(q[1]) + '</cite></blockquote>'; }).join("") + '</div></div>';
  }else if(id === "karte"){
   window.TH = "karte";
   b = '<div class="karte"><img src="' + IMG("karte") + '" alt="" onclick="zoom(this.src)">' + KL.map(function(k){ var st = 'left:' + (k[1] / 1656 * 100).toFixed(2) + '%;top:' + (k[2] / 1188 * 100).toFixed(2) + '%';
     return k[0] ? '<a class="hs" style="' + st + '" onclick="go(\'versum/' + k[0] + '\')">' + esc(k[3]) + '</a>' : '<span class="hs ohne" style="' + st + '">' + esc(k[3]) + '</span>'; }).join("") + '<span class="vtitel" style="left:19.9%;top:50.7%">Das Versum</span></div>' +
    '<div class="zw2 tor"><div>' + ti(VG.tor.t, VG.tor.p) + '<p class="zitat">' + esc(VG.tor.text) + '</p><p>' + esc(VG.tor.regel) + '</p></div><div class="wt"><h3>Lage des Tors<span class="wd">W8</span></h3><div class="wl">' + VG.orte.map(function(o){ return '<a class="r" onclick="go(\'versum/' + o.id + '\')"><i>' + o.n + '</i><span><b>' + esc(o.t) + '</b></span></a>'; }).join("") + '</div></div></div>';
  }else if(id === "endzeiten"){
   window.TH = "endzeiten"; var E = VG.endzeiten;
   b = ti(E.t, E.p) + '<p class="motto">' + esc(E.sub) + '</p><div class="zw2"><div>' + P(E.text) + '</div>' + nl(E.wuerfel) + '</div>' +
    '<div class="qualen">' + [1,2,3,4,5,6].map(function(n){ return '<div class="cd"><h3>Qualen ' + ["I","II","III","IV","V","VI"][n - 1] + '</h3>' + E.l.filter(function(x){ return x[0].charAt(0) === String(n); }).map(function(x){ return '<p><i>' + esc(x[0]) + '</i> ' + esc(x[1]) + '</p>'; }).join("") + '</div>'; }).join("") + '</div>' +
    '<div class="zw2">' + card("7:7 · Gequälte Endzeiten", P(E.qual77[1]), "ende") + card("", P(E.ende), "pap") + '</div>';
  }else{
   var o = VG.orte.filter(function(x){ return x.id === id; })[0];
   if(o){
    window.TH = "o-" + o.id;
    b = '<div class="ort"><div class="ol">' + img("o-" + o.id, "obild") + '</div><div class="or"><span class="onr">' + o.n + '</span>' + ti(o.t, o.p) + (o.sub ? '<p class="motto">' + esc(o.sub) + '</p>' : "") + P(o.text, "lead") + '</div></div>';
   }
  }
  return lay(sideHtml("versum", id), b);
 };

 /* ---------- Legion ---------- */
 var WN = [["Credits","credits"],["Gefallen","gunst"],["TP","tp"]];
 VIEWS.legion = function(a){
  var it = navItems("legion"), id = sec(a[0], it), b = "";
  window.TH = "legion";
  if(id === "erschaffung"){
   var E = VG.erschaffung, F = VG.faehigkeiten, T = VG.tp;
   b = ti("Erschaffung", E.p) + '<p class="motto">' + esc(E.motto) + '</p><div class="zw2"><div>' + P(E.text, "lead") + '</div><ol class="schritte">' + E.schritte.map(function(s){ return '<li>' + esc(s) + '</li>'; }).join("") + '</ol></div>' +
    '<div class="kl8">' + VG.klassen.map(function(k){ return '<a onclick="go(\'legion/' + k.id + '\')"><span class="im" style="background-image:url(' + IMG(k.bild) + ')"></span><b><u>' + k.nr + '</u>' + esc(k.n) + '</b></a>'; }).join("") + '</div>' +
    '<div class="zw2"><div>' + h2("Fähigkeiten") + nl(F.l) + '<p>' + esc(F.wurf) + '</p>' + wt({w:"3W6", l:F.tab}, "") + '</div><div>' + h2("Trefferpunkte") + wt(T.gebrochen, "lang") + '<p class="warn">' + esc(T.negativ) + '</p></div></div>';
  }else if(id === "herkunft"){
   window.TH = "herkunft";
   b = ti(VG.jugend.t, VG.jugend.p) + '<p class="gross">' + esc(VG.jugend.text) + '</p>' + wt(VG.jugend, "") + '<div class="zw2">' + wt(VG.narben, "lang") + wt(VG.eigenheiten, "lang") + '</div>';
  }else if(id === "legionen"){
   window.TH = "legionen"; var L = VG.legionen;
   b = ti(L.t, L.p) + '<span class="opt">Optional</span>' + P(L.text, "lead") + wt({w:L.w, l:L.l}, "lang zwei");
  }else{
   var k = VG.klassen.filter(function(x){ return x.id === id; })[0];
   if(k){
    window.TH = "k-" + k.id;
    b = '<div class="kl-kopf">' + img(k.bild, "kbild") + '<div class="kl-tx"><span class="onr">' + k.nr + '</span>' + ti(k.n, k.p, "gr") +
     '<div class="werte">' + WN.map(function(w){ return '<span><i>' + w[0] + '</i><b>' + esc(k[w[1]]) + '</b></span>'; }).join("") + '</div>' +
     (k.kurz ? '<p class="ang">' + esc(k.kurz) + '</p>' : "") + P(k.text, "lead") + (k.werte ? card("Fähigkeiten", P(k.werte) + (k.hinweis ? '<p class="kl">' + esc(k.hinweis) + '</p>' : ""), "rand") : "") + '</div></div>' +
     '<div class="zw2">' + wt(k.herkunft, "lang") + wt({t:"Skillz", w:k.skillz.w, sub:k.skillz.sub, l:k.skillz.l}, "lang") + '</div>';
   }
  }
  return lay(sideHtml("legion", id), b);
 };

 /* ---------- Zeug ---------- */
 VIEWS.zeug = function(a){
  var it = navItems("zeug"), id = sec(a[0], it), b = "";
  window.TH = "zeug";
  if(id === "ausruestung"){
   var S = VG.start;
   b = ti("Startausrüstung", S.p) + '<p class="motto">' + esc(S.motto) + '</p>' + wt({t:"Behälter", w:S.behaelter.w, l:S.behaelter.l}) + '<div class="zw2">' + wt({t:"Erste Tabelle", w:S.a.w, l:S.a.l}, "lang") + wt({t:"Zweite Tabelle", w:S.b.w, l:S.b.l}, "lang") + '</div>';
  }else if(id === "waffen"){
   window.TH = "waffen"; var W = VG.waffen, R = VG.ruestung;
   b = ti("Waffen", W.p) + '<p class="sub">' + esc(W.w + " · " + W.hinweis) + '</p><div class="waf">' + W.l.map(function(w, i){ return '<div><u>' + (i + 1) + '</u><b>' + esc(w[0]) + '</b><span>' + esc(w[1]) + '</span><i>' + esc(w[2]) + ' CR</i></div>'; }).join("") + '</div>' +
    '<div class="zw2"><div>' + h2("Rüstung", R.w) + '<div class="rst">' + R.l.map(function(x){ return '<div><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span>' + (x[2] ? '<i>' + esc(x[2]) + ' CR</i>' : "") + '</div>'; }).join("") + '<div class="helm"><b>' + esc(R.helm[0]) + '</b><span>' + esc(R.helm[1]) + '</span><i>' + esc(R.helm[2]) + ' CR</i></div></div></div>' +
    '<div>' + h2(VG.tragen.t) + P(VG.tragen.text) + img("t-tragen", "breit") + '</div></div>';
  }else if(id === "allgemein"){
   window.TH = "allgemein"; var A = VG.ausruestung;
   b = ti(A.t, A.p) + '<p class="gross">' + esc(A.text) + '</p>' + preis(A.l);
  }else if(id === "pharma"){
   window.TH = "pharma"; var Ph = VG.pharma;
   b = ti(Ph.t, Ph.p) + '<p class="gross">' + esc(Ph.text) + '</p><div class="cg ph">' + Ph.l.map(function(x, i){ return '<div class="cd"><h3><u>' + (i + 1) + '</u>' + esc(x.n) + '</h3><p>' + esc(x.t) + '</p><p class="sucht">Sucht: <b>' + esc(x.s) + '</b></p></div>'; }).join("") + '</div>' + card("Sucht", P(Ph.sucht), "pap");
  }
  return lay(sideHtml("zeug", id), b);
 };

 /* ---------- Regeln ---------- */
 VIEWS.regeln = function(a){
  var it = navItems("regeln"), id = sec(a[0], it), b = "";
  window.TH = "regeln";
  if(id === "proben"){
   var K = VG.kampf;
   b = ti(K.t, K.p) + '<div class="zw2"><div>' + P([K.proben], "lead") + wt({t:"Schwierigkeitsgrade", l:K.sg}, "lang") + '</div><div>' + card("Initiative", P([K.initiative, K.wuerfe])) + nl(K.tab) + '<p class="kl">' + esc(K.runde) + '</p></div></div>' +
    '<div class="zw2">' + card("Kritischer Treffer · natürliche 20", nl(K.krit)) + card("Patzer · natürliche 1", nl(K.patzer)) + '</div><p class="kl">' + esc(K.ruestung) + '</p>';
  }else if(id === "rast"){
   window.TH = "rast"; var M = VG.moral;
   b = ti("Rast & Reaktion", VG.rast.p) + '<div class="cg zw3">' + VG.rast.l.map(function(x){ return card(x[0], P(x[1])); }).join("") + '</div>' +
    '<div class="zw2"><div>' + h2("Moral", "2W6") + P([M.text, M.grimm]) + '</div><div>' + h2("Reaktion", "2W6") + nl(M.reaktion) + '</div></div>' + card("Raumschiffe", P(VG.rast.schiffe), "pap");
  }else if(id === "gefallen"){
   window.TH = "gefallen"; var G = VG.gefallen, V = VG.verbessern;
   b = ti(G.t, G.p) + '<div class="zw2"><div>' + P(G.text, "lead") + '<p class="kl">' + esc(G.optional) + '</p></div>' + '<div class="gf">' + G.l.map(function(x){ return '<div><i>✕</i>' + esc(x) + '</div>'; }).join("") + '</div></div>' +
    ti(V.t, V.p) + '<p class="gross">' + esc(V.text) + '</p><div class="cg zw">' + V.l.map(function(x){ return card(x[0], P(x[1])); }).join("") + '</div><p class="kl">' + esc(V.optional) + '</p>';
  }else if(id === "neuromantie"){
   window.TH = "neuromantie"; var N = VG.neuromantie, T = VG.tribute;
   b = ti(N.t, N.p) + '<div class="zw2"><div>' + P(N.text.slice(0, 3), "lead") + '</div><div>' + P(N.text.slice(3)) + '</div></div>' +
    '<div class="zw2">' + wt(T.verschluesselt, "lang") + wt(T.gehackt, "lang") + '</div>';
  }else if(id === "kataklysmen"){
   window.TH = "kataklysmen"; var C = VG.kataklysmen;
   b = ti(C.t, C.p) + '<span class="opt">Optional</span><p class="gross">' + esc(C.text) + '</p>' + wt({w:C.w, l:C.l}, "lang zwei");
  }else if(id === "schiffe"){
   window.TH = "schiffe"; var Sc = VG.schiffe;
   b = ti(Sc.t, Sc.p) + '<span class="opt">Optional</span><div class="zw2">' + P(Sc.text) + '</div><div class="cg zw">' + Sc.l.map(function(x, i){ return '<div class="cd"><h3><u>' + (i + 1) + '</u>' + esc(x.n) + '</h3><p>' + esc(x.t) + '</p><p class="sbz">' + esc(x.w) + '</p></div>'; }).join("") + '</div>' +
    h2(Sc.spaeter.t) + '<div class="cg zw">' + Sc.spaeter.l.map(function(x){ return '<div class="cd"><h3>' + esc(x.n) + '</h3><p>' + esc(x.t) + '</p><p class="sbz">' + esc(x.w) + '</p></div>'; }).join("") + '</div>';
  }else if(id === "schnell"){
   window.TH = "schnell"; var Q = VG.schnell;
   b = ti(Q.t, Q.p) + '<div class="sp2">' + P(Q.text) + '</div>';
  }
  return lay(sideHtml("regeln", id), b);
 };

 /* ---------- Würms ---------- */
 VIEWS.wuerms = function(a){
  var it = navItems("wuerms"), id = sec(a[0], it), b = "";
  if(id === "grimm"){
   window.TH = "grimm"; var G = VG.parasit;
   b = ti(G.t, G.p) + '<div class="zw2"><div>' + P(G.text, "lead") + card("Grimm-Parasit (GP)", P(G.gp), "rand") + '</div><div>' + P(G.wahl) +
    '<div class="wt"><h3>Was ist dein Würm?<span class="wd">W6</span></h3><div class="wl">' + VG.wuerms.map(function(w, i){ return '<a class="r" onclick="go(\'wuerms/' + w.id + '\')"><i>' + (i + 1) + '</i><span><b>' + esc(w.n) + '</b> (' + esc(w.art) + ')</span></a>'; }).join("") + '</div></div>' + P(G.ablauf) + '<p class="kl">' + esc(G.unversehrt) + '</p></div></div>';
  }else{
   var w = VG.wuerms.filter(function(x){ return x.id === id; })[0];
   window.TH = "w-" + w.id;
   b = '<div class="kl-kopf">' + img(w.bild, "kbild") + '<div class="kl-tx">' + ti(w.n, w.p, "gr") + '<p class="motto">' + esc(w.art) + '</p><p class="gross">' + esc(w.text) + '</p>' +
    wt({t:"Parasitäre Qualen", w:"W6", l:w.qualen}, "lang") + wt({t:"Parasitäre Wonnen", w:"W4", l:w.wonnen}, "lang") + '</div></div>';
  }
  return lay(sideHtml("wuerms", id), b);
 };

 /* ---------- Biester ---------- */
 function stat(W){ return '<div class="sb">' + W.map(function(x){ return '<span><i>' + esc(x[0]) + '</i><b>' + esc(x[1]) + '</b></span>'; }).join("") + '</div>'; }
 function sp(L){ return (L || []).map(function(s){ return '<p class="spz">' + (s[0] ? '<b>' + esc(s[0]) + (s[1] ? ':' : "") + '</b> ' : '<b>Spezial:</b> ') + esc(s[1]) + '</p>'; }).join(""); }
 VIEWS.biester = function(a){
  var it = navItems("biester"), id = sec(a[0], it), b = "";
  window.TH = "biester";
  if(id === "pluenderer"){
   window.TH = "pluenderer"; var R = VG.pluenderer;
   b = '<div class="kl-kopf">' + img("y-pluenderer", "kbild") + '<div class="kl-tx">' + ti(R.t, R.p, "gr") + '<p class="gross">' + esc(R.text) + '</p><p class="ang">' + esc(R.kapitaen) + '</p>' +
    R.l.map(function(x){ return '<div class="cd pl"><h3><u>' + x.nr + '</u>' + esc(x.n) + '</h3><p class="sbz">' + esc(x.w) + '</p><p>' + esc(x.text) + '</p><div class="pl3">' + [["Eigenschaft","W4",x.eig],["Spezialität","W4",x.spez],["Werte","W6",x.werte]].map(function(c){ return '<div><h4>' + c[0] + ' <span class="wd">' + c[1] + '</span></h4><ol>' + c[2].map(function(z){ return '<li>' + esc(z) + '</li>'; }).join("") + '</ol></div>'; }).join("") + '</div></div>'; }).join("") + '</div></div>';
  }else if(id === "mutationen"){
   window.TH = "mutationen"; var M = VG.mutationen;
   b = '<div class="kl-kopf">' + img("y-tiere", "kbild") + '<div class="kl-tx">' + ti(M.t, M.p, "gr") + wt({w:M.w, sub:M.sub, l:M.l}, "lang") + '</div></div>';
  }else{
   var B = VG.biester.filter(function(x){ return x.id === id; })[0];
   window.TH = "b-" + B.id;
   b = '<div class="kl-kopf">' + img(B.bild, "kbild") + '<div class="kl-tx">' + ti(B.n, B.p, "gr") + P(B.text, "gross") +
    (B.w ? stat(B.w) : "") + (B.ang ? '<p class="ang">' + esc(B.ang) + '</p>' : "") + sp(B.sp) + (B.gp ? '<p class="spz"><b>GP:</b> ' + esc(B.gp) + '</p>' : "") +
    (B.extra ? card(B.extra[0], P(B.extra[1]), "rand") : "") +
    (B.varianten || []).map(function(v){ return '<div class="cd var"><h3>' + esc(v.n) + '</h3><p>' + esc(v.text) + '</p>' + stat(v.w) + '<p class="ang">' + esc(v.ang) + '</p>' + sp(v.sp) + '</div>'; }).join("") + '</div></div>';
  }
  return lay(sideHtml("biester", id), b);
 };

 /* ---------- Tafeln ---------- */
 VIEWS.tafeln = function(a){
  var it = navItems("tafeln"), id = sec(a[0], it), b = "";
  window.TH = "tafeln-" + id;
  if(id === "vorsatz"){
   var N = VG.namen;
   b = ti("Schätze, Fallen & Wetter", 0) + wt(VG.schaetze, "lang zwei") + '<div class="zw2">' + wt(VG.fallen, "mittel") + wt({t:VG.wetter.t, w:VG.wetter.w, l:VG.wetter.l.map(function(x, i){ return [["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"][i], x]; })}, "mittel") + '</div>' +
    '<div class="wt"><h3>' + esc(N.t) + '<span class="wd">' + N.w + '</span></h3><p class="sub">' + esc(N.sub) + '</p><div class="nam">' + N.l.map(function(g, gi){ return '<div><h4>' + (gi + 1) + '</h4>' + g.map(function(x, i){ return '<div class="r"><i>' + (i + 1) + '</i><span>' + esc(x) + '</span></div>'; }).join("") + '</div>'; }).join("") + '</div></div>';
  }else if(id === "pluendern"){
   b = ti(VG.pluendern.t, VG.pluendern.p) + wt(VG.pluendern, "w66");
  }else if(id === "funken"){
   b = ti(VG.funken.t, VG.funken.p) + wt(VG.funken, "mittel");
  }else{
   var D = VG.details;
   b = ti("Abenteuer-Details", D.p) + '<div class="zw2">' + wt(D.wohin, "lang") + wt(D.kontakt, "lang") + '</div>' +
    h2("Verlassenes Schiff") + '<div class="wt"><h3>' + esc(D.schiffsnamen.t) + '<span class="wd">' + D.schiffsnamen.w + '</span></h3><div class="nam zwei">' + [["Vorne", D.schiffsnamen.vor], ["Hinten", D.schiffsnamen.nach]].map(function(g){ return '<div><h4>' + g[0] + '</h4>' + g[1].map(function(x, i){ return '<div class="r"><i>' + (i + 1) + '</i><span>' + esc(x) + '</span></div>'; }).join("") + '</div>'; }).join("") + '</div></div>' +
    '<div class="zw2">' + wt(D.untergang, "lang") + '<div>' + wt(D.status, "lang") + wt(D.bewohner, "lang") + '</div></div><div class="zw2">' + wt(D.merkmal, "lang") + wt(D.raeume, "lang") + '</div>';
  }
  return lay(sideHtml("tafeln", id), b);
 };

 /* ---------- Abenteuer ---------- */
 var DECK = {A:[531,164],B:[182,351],C:[64,1013],D:[762,251],E:[464,1065],F:[254,389],G:[534,309],H:[585,376],I:[200,1008],J:[307,1073],K:[608,581],L:[236,679],M:[591,679],N:[529,785],O:[277,785],P:[392,953]};
 var UNTEN = {Q:[529,290],R:[567,366],S:[627,450],T:[496,815],U:[249,691]};
 function deck(bild, M){
  return '<div class="deck"><img src="' + IMG(bild) + '" alt="" onclick="zoom(this.src)">' + Object.keys(M).map(function(k){ return '<a class="dn" style="left:' + (M[k][0] / 828 * 100).toFixed(2) + '%;top:' + (M[k][1] / 1188 * 100).toFixed(2) + '%" onclick="go(\'abenteuer/r' + (k === "M" ? "L" : k) + '\')">' + k + '</a>'; }).join("") + '</div>';
 }
 function nsc(n){ return '<div class="cd fd"><h3>' + esc(n.n) + '</h3>' + (n.text ? '<p>' + esc(n.text) + '</p>' : "") + '<p class="sbz">' + esc(n.w) + '</p>' + (n.s ? '<p class="spz"><b>Spezial:</b> ' + esc(n.s) + '</p>' : "") + '</div>'; }
 VIEWS.abenteuer = function(a){
  var it = navItems("abenteuer"), id = sec(a[0], it), b = "", D = VG.conundrum;
  window.TH = "abenteuer";
  if(id === "auftakt"){
   b = ti(D.t, D.p, "gr") + '<p class="kl">' + esc(D.sub) + '</p><div class="zw2"><div>' + h2(D.bekannt.t) + '<p class="zitat">' + esc(D.bekannt.text) + '</p>' + h2(D.unausweichlich.t) + P(D.unausweichlich.text) + '</div><div>' + wt(D.zustand, "lang") + img("a-deck", "breit") + '</div></div>';
  }else if(id === "begegnungen"){
   var B = D.begegnungen;
   b = ti(B.t, 107) + '<p class="gross">' + esc(B.text) + '</p><div class="zw2"><div>' + h2(B.a.t, B.a.w) + '<p class="kl">' + esc(B.a.sub) + '</p>' + B.a.l.map(function(x, i){ return '<div class="cd fd"><h3><u>' + (i + 1) + '</u>' + esc(x.n) + '</h3><p>' + esc(x.text) + '</p><p class="sbz">' + esc(x.w) + '</p>' + (x.s ? '<p class="spz"><b>Spezial:</b> ' + esc(x.s) + '</p>' : "") + '</div>'; }).join("") + '</div><div>' + wt({t:B.b.t, w:B.b.w, l:B.b.l}, "lang") + '</div></div>';
  }else if(id === "deck"){
   window.TH = "deck";
   b = '<div class="kt-wrap">' + deck("a-deck", DECK) + '<div class="leg">' + ti("Hauptdeck", 110) + D.raeume.filter(function(r){ return r.deck === "o" && r.id !== "M"; }).map(function(r){ return '<a onclick="go(\'abenteuer/r' + r.id + '\')"><span class="nr">' + r.id + '</span><b>' + esc(r.t) + '</b></a>'; }).join("") + '</div></div>';
  }else if(id === "unten"){
   window.TH = "deck";
   b = '<div class="kt-wrap">' + deck("a-unten", UNTEN) + '<div class="leg">' + ti("Unterdeck", 115) + D.raeume.filter(function(r){ return r.deck === "u"; }).map(function(r){ return '<a onclick="go(\'abenteuer/r' + r.id + '\')"><span class="nr">' + r.id + '</span><b>' + esc(r.t) + '</b></a>'; }).join("") + '</div></div>';
  }else{
   var r = D.raeume.filter(function(x){ return "r" + x.id === id; })[0];
   if(r){
    b = '<h1 class="ti on"><span class="nr">' + r.id + (r.id === "L" ? "/M" : "") + '</span><span class="tt">' + esc(r.t) + '</span></h1><p class="gross">' + esc(r.text) + '</p>' +
     '<div class="zw2"><div>' + (r.l.length ? ul(r.l) : "") + '</div><div>' + (r.nsc || []).map(nsc).join("") + (r.id === "T" ? wt(D.geborgen, "lang") : "") + '</div></div>';
   }
  }
  return lay(sideHtml("abenteuer", id), b);
 };
})();
