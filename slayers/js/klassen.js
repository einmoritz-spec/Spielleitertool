/* SLAYERS – Klassen (Doppelseite wie im Buch, S. 18–27) */
var KL_BILD = {
  klinge: { img: "kl-klinge.webp", intro: "left:40px;top:150px;width:262px" },
  revolverheld: { img: "kl-revolver.webp", intro: "left:262px;top:150px;width:300px" },
  arkanist: { img: "kl-arkanist.webp", intro: "left:34px;top:150px;width:250px" },
  taktiker: { img: "kl-taktiker.webp", intro: "left:292px;top:182px;width:276px" }
};
function klAkt(a){
  return '<div class="akt"><h4>' + esc(a.art) + ' – <b>' + esc(String(a.name).toUpperCase()) + '</b>' + szl("core", a.s) + '</h4>' + fmt(a.html) + '</div>';
}
function klKarten(L, cls){ return '<div class="kkarten ' + (cls || "") + '">' + L.map(function(k){ return '<div><b>' + esc(k.name) + '</b>' + fmt(k.text) + '</div>'; }).join("") + '</div>'; }
function klFort(L){ return '<ul class="dr">' + (L || []).map(function(f){ return '<li><b>' + esc(String(f.name).toUpperCase()) + ':</b> ' + fmt(f.text).replace(/^<p>|<\/p>$/g, "") + '</li>'; }).join("") + '</ul>'; }
function klasseView(id){
  var K = SL.klassen[id], B = KL_BILD[id];
  if(!K) return '<div class="leer">Inhalt folgt …</div>';
  var st = K.start || {}, sw = [["LP", st.lp], ["TEMPO", st.tempo], ["WAFFENWÜRFEL", st.ww], ["SCHADEN PRO TREFFER", st.schaden]];
  if(K.trommel){ sw.push(["TROMMEL", K.trommel.kammern + " Kammern"]); sw.push(["KUGELN", K.trommel.wuerfel]); }
  var h = '<div class="kl"><div class="figur"><div class="fbild"><img src="img/' + B.img + '" alt=""><div class="tag">' + esc(K.name) + '</div>' +
    '<div class="intro" style="' + B.intro + '">' + fmt(K.intro).replace(/<\/?p>/g, " ") + '</div></div>' +
    '<div class="start"><h3>Startwerte' + szl("core", K.s) + '</h3><div>' + sw.filter(function(x){ return x[1]; }).map(function(x){ return x[0] + ': <b>' + esc(x[1]) + '</b>'; }).join("<br>") +
    (K.startExtra ? '<br>' + fmt(K.startExtra) : "") + '</div></div></div><div class="rechts">';
  (K.aktionen || []).forEach(function(a){
    h += klAkt(a);
    if(id === "klinge" && /HALTUNG/i.test(a.name) && a.art === "SCHNELLAKTION") (K.zusatz || []).forEach(function(z){ if(z.karten) h += klKarten(z.karten, "drei"); });
  });
  (K.zusatz || []).forEach(function(z){
    if(id === "klinge") return;
    h += '<div class="akt"><h4><b>' + esc(String(z.titel).toUpperCase()) + '</b>' + szl("core", z.s) + '</h4>' + fmt(z.html || "") + (z.karten ? klKarten(z.karten) : "") + '</div>';
  });
  (K.extra || []).forEach(function(z){
    var zauber = /Zauber/.test(z.titel) && SL.zauber.length;
    h += '<div class="akt"><h4><b>' + esc(String(z.titel).toUpperCase()) + '</b>' + szl("core", z.s) + '</h4>' +
      (zauber ? '<div class="zauber">' + SL.zauber.map(function(s){ return '<div class="zk"><b>' + esc(s.name) + '</b>' + fmt(s.text) + '</div>'; }).join("") + '</div>' : fmt(z.html)) + '</div>';
  });
  h += '<div class="fort"><div class="panel basis"><h4>BASIS-FORTSCHRITTE</h4>' + klFort(K.basis) + '</div><div class="panel exp"><h4>EXPERTEN-FORTSCHRITTE</h4>' + klFort(K.experte) + '</div></div>';
  return h + '</div></div>';
}
VIEWS.klassen = function(P){
  var k = P[1] || "klinge";
  if(k === "boegen"){ setTheme("bogen"); return kopf("klassen", "klassen/boegen") + (window.bogenView ? bogenView(P) : ""); }
  setTheme("klassen");
  return kopf("klassen", "klassen/" + k) + klasseView(k);
};
