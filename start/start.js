/* Übersichtsseite der Spielleitertool */
(function(){
  "use strict";
  var D = document, H = D.documentElement, G = window.HUB_GRUPPEN || [], HERO = window.HUB_HERO || [];
  var DATEI = location.protocol === "file:";
  /* Touch-Geräte: Seite läuft mit 1280 px Breite; Bedienelemente nach echter Bildschirmbreite vergrößern */
  var HOVER = window.matchMedia && matchMedia("(hover:hover)").matches;
  function anpassen(){
    var touch = !HOVER && window.matchMedia && matchMedia("(pointer:coarse)").matches;
    H.classList.toggle("touch", touch);
    if(!touch){ H.classList.remove("schmal"); H.style.removeProperty("--s"); return; }
    var a = screen.width, b = screen.height, quer = (screen.orientation && /landscape/.test(screen.orientation.type)) || Math.abs(window.orientation || 0) === 90;
    var echt = quer ? Math.max(a, b) : Math.min(a, b), f = 1280 / Math.max(320, echt);
    H.style.setProperty("--s", Math.max(1, Math.min(2.9, f * .85)).toFixed(2));
    H.classList.toggle("schmal", f > 2.2);
  }
  anpassen(); window.addEventListener("orientationchange", function(){ setTimeout(anpassen, 120); }); window.addEventListener("resize", anpassen);
  var MODE_KEY = "gm_tool_mode_v1";

  /* Ziel-Adresse relativ zur Übersicht; bei file:// den Ordner auf index.html auflösen */
  function ziel(href){
    var h = "../" + href;
    if(DATEI){ var t = h.split("#"); if(/\/$/.test(t[0])) t[0] += "index.html"; h = t.join("#"); }
    return h;
  }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
  var ALLE = {}; G.forEach(function(g){ g.sys.forEach(function(s){ ALLE[s.id] = s; }); });

  /* Zuletzt genutztes System (aus dem gespeicherten Modus) */
  function zuletzt(){
    var m = ""; try{ m = localStorage.getItem(MODE_KEY) || ""; }catch(e){}
    if(!m) return null;
    if(m === "shadows") m = "cityofmist";
    if(m === "hh_garten") m = "household"; if(m === "sb_oolroob") m = "slugblaster";
    if(ALLE[m]) return {sys:ALLE[m], name:ALLE[m].name, href:ALLE[m].href, mode:m};
    for(var id in ALLE){ var s = ALLE[id]; if(!s.subs) continue;
      for(var i = 0; i < s.subs.length; i++){ var u = s.subs[i]; if(u[2] === m) return {sys:s, name:u[0], href:u[1], mode:m, sub:true}; } }
    return null;
  }
  var LETZT = zuletzt();

  /* ---------- Raster ---------- */
  var main = D.getElementById("welten"), html = "";
  G.forEach(function(g){
    var fmt = g.f || "n";
    html += '<section class="gruppe" data-g="' + esc(g.name) + '"><div class="gruppe-kopf"><h2>' + esc(g.name) + '</h2><span>' + g.sys.length + '</span></div><div class="raster ' + fmt + '">';
    g.sys.forEach(function(s){
      var hier = LETZT && LETZT.sys === s;
      var such = [s.name, s.tag].concat((s.subs || []).map(function(u){ return u[0]; })).join(" ").toLowerCase();
      html += '<div class="karte' + (s.f === "w" ? " w" : "") + (s.subs && s.subs.length > 4 ? " viele" : "") + (hier ? " zuletzt" : "") + '" style="--acc:' + s.acc + '" data-id="' + s.id + '" data-such="' + esc(such) + '">' +
        '<img class="bild" src="img/' + s.id + '.webp" alt="" decoding="async">' +
        (hier ? '<span class="merk">Zuletzt</span>' : '') +
        '<a class="ziel" href="' + ziel(s.href) + '" data-mode="' + s.id + '" aria-label="' + esc(s.name) + '"></a>' +
        '<div class="fuss"><img class="logo' + (s.orig ? ' orig' : '') + '" src="../' + s.logo + '" alt="' + esc(s.name) + '" style="height:' + s.lh + 'px;--lh:' + s.lh + 'px">' +
        '<div class="tag">' + esc(s.tag) + '</div>' +
        (s.subs ? '<div class="unter">' + s.subs.map(function(u){ return '<a href="' + ziel(u[1]) + '" data-mode="' + (u[2] || s.id) + '">' + esc(u[0]) + '</a>'; }).join("") + '</div>' : '') +
        '</div><i class="linie"></i></div>';
    });
    html += '</div></section>';
  });
  main.innerHTML = html + '<div class="leer" id="leer">Kein System gefunden.</div>';

  /* Modus merken, damit die App beim nächsten Start dort weitermacht */
  D.addEventListener("click", function(e){
    var a = e.target.closest && e.target.closest("a[data-mode]"); if(!a) return;
    try{ localStorage.setItem(MODE_KEY, a.dataset.mode); }catch(x){}
  });

  /* Karten beim Hineinscrollen einblenden */
  var KARTEN = [].slice.call(D.querySelectorAll(".karte"));
  if("IntersectionObserver" in window){
    var io = new IntersectionObserver(function(es){ es.forEach(function(en){ if(en.isIntersecting){ var k = en.target, i = KARTEN.indexOf(k) % 4; k.style.transitionDelay = (i * 60) + "ms"; k.classList.add("sicht"); setTimeout(function(){ k.style.transitionDelay = ""; }, 900); io.unobserve(k); } }); }, {rootMargin:"0px 0px -6% 0px"});
    KARTEN.forEach(function(k){ io.observe(k); });
  } else KARTEN.forEach(function(k){ k.classList.add("sicht"); });

  /* ---------- Hintergrund-Schimmer ---------- */
  var amb = [].slice.call(D.querySelectorAll("#ambient i")), ambI = 0, ambId = "";
  function schimmer(id){
    if(id === ambId) return; ambId = id;
    var neu = amb[ambI = 1 - ambI], alt = amb[1 - ambI];
    if(id){ neu.style.backgroundImage = "url(img/schimmer/" + id + ".webp)"; neu.classList.add("an"); }
    alt.classList.remove("an");
  }
  if(HOVER) KARTEN.forEach(function(k){
    k.addEventListener("mouseenter", function(){ schimmer(k.dataset.id); });
    k.addEventListener("focusin", function(){ schimmer(k.dataset.id); });
  });
  main.addEventListener("mouseleave", function(){ schimmer(""); });

  /* ---------- Hero ---------- */
  var bilder = D.getElementById("heroBilder"), punkte = D.getElementById("heroPunkte"), quelle = D.getElementById("heroQuelle");
  bilder.innerHTML = HERO.map(function(h, i){ return '<img src="img/' + h[0] + '.webp" alt="" ' + (i ? 'loading="lazy" ' : '') + 'decoding="async">'; }).join("");
  punkte.innerHTML = HERO.map(function(h, i){ return '<button type="button" aria-label="Bild ' + (i + 1) + '"></button>'; }).join("");
  var imgs = bilder.children, dots = punkte.children, akt = -1, uhr = null;
  function zeige(i){
    if(akt >= 0){ imgs[akt].classList.remove("an"); dots[akt].classList.remove("an"); }
    akt = (i + HERO.length) % HERO.length;
    var im = imgs[akt]; im.classList.remove("an"); void im.offsetWidth; im.classList.add("an");
    dots[akt].classList.add("an");
    var s = ALLE[HERO[akt][1]];
    if(s){ quelle.href = ziel(s.href); quelle.dataset.mode = s.id;
      quelle.innerHTML = '<img' + (s.orig ? ' class="orig"' : '') + ' src="../' + s.logo + '" alt="' + esc(s.name) + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'; }
    clearTimeout(uhr); uhr = setTimeout(function(){ zeige(akt + 1); }, 7000);
  }
  [].forEach.call(dots, function(b, i){ b.addEventListener("click", function(){ zeige(i); }); });
  zeige(0);
  D.addEventListener("visibilitychange", function(){ if(D.hidden) clearTimeout(uhr); else zeige(akt + 1); });

  var zeile = D.getElementById("heroZeile");
  if(LETZT){
    zeile.innerHTML = '<a class="weiter" href="' + ziel(LETZT.href) + '" data-mode="' + LETZT.mode + '"><small>Weiter mit</small>' +
      (LETZT.sub ? '<b style="font-size:17px;letter-spacing:.02em">' + esc(LETZT.name) + '</b>' : '<img' + (LETZT.sys.orig ? ' class="orig"' : '') + ' src="../' + LETZT.sys.logo + '" alt="' + esc(LETZT.name) + '">') +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>';
  } else {
    zeile.innerHTML = '<a class="alle" href="#welten">Welt wählen</a>';
  }

  /* ---------- Kopfzeile ---------- */
  var kopf = D.getElementById("kopf");
  function rollen(){ kopf.classList.toggle("fest", window.scrollY > 40 || H.classList.contains("filter")); }
  window.addEventListener("scroll", rollen, {passive:true}); rollen();
  D.querySelector(".marke").addEventListener("click", function(e){ e.preventDefault(); window.scrollTo({top:0, behavior:"smooth"}); });

  /* ---------- Suche ---------- */
  var suche = D.getElementById("suche"), ein = D.getElementById("sucheEin"), leer = D.getElementById("leer");
  function filtern(){
    var q = ein.value.trim().toLowerCase(), n = 0;
    KARTEN.forEach(function(k){ var ok = !q || k.dataset.such.indexOf(q) >= 0; k.classList.toggle("weg", !ok); if(ok){ n++; k.classList.add("sicht"); } });
    [].forEach.call(D.querySelectorAll(".gruppe"), function(g){ var n2 = g.querySelectorAll(".karte:not(.weg)").length; g.classList.toggle("weg", !n2); g.querySelector(".gruppe-kopf span").textContent = n2; });
    leer.classList.toggle("an", !n);
  }
  function sucheAuf(){ suche.hidden = false; H.classList.add("filter"); rollen(); window.scrollTo(0, 0); ein.focus(); ein.select(); filtern(); }
  function sucheZu(){ suche.hidden = true; ein.value = ""; H.classList.remove("filter"); filtern(); rollen(); }
  D.getElementById("suchKnopf").addEventListener("click", function(){ suche.hidden ? sucheAuf() : sucheZu(); });
  ein.addEventListener("input", filtern);
  ein.addEventListener("keydown", function(e){
    if(e.key === "Enter"){ var k = D.querySelector(".karte:not(.weg) .ziel"); if(k){ k.click(); } }
    else if(e.key === "Escape"){ e.preventDefault(); sucheZu(); }
    else if(e.key === "ArrowDown"){ e.preventDefault(); var z = D.querySelector(".karte:not(.weg) .ziel"); if(z) z.focus(); }
  });

  /* ---------- Tastatur ---------- */
  function sichtbar(){ return KARTEN.filter(function(k){ return !k.classList.contains("weg"); }); }
  function nachbar(von, dx, dy){
    var r = von.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, best = null, bd = 1e9;
    sichtbar().forEach(function(k){ if(k === von) return; var q = k.getBoundingClientRect(), x = q.left + q.width / 2, y = q.top + q.height / 2, ex = x - cx, ey = y - cy;
      if(dx && (Math.sign(ex) !== dx || Math.abs(ey) > r.height * .6)) return;
      if(dy && (Math.sign(ey) !== dy || Math.abs(ey) < 10)) return;
      var d = dx ? Math.abs(ex) : Math.abs(ey) * 3 + Math.abs(ex); if(d < bd){ bd = d; best = k; } });
    if(!best && dx){ var v = sichtbar(), i = v.indexOf(von) + dx; best = v[i] || null; }
    return best;
  }
  D.addEventListener("keydown", function(e){
    var t = e.target, tipp = t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA");
    if(tipp || e.ctrlKey || e.metaKey || e.altKey) return;
    if(e.key === "f" || e.key === "F" || e.key === "/"){ e.preventDefault(); sucheAuf(); return; }
    if(e.key === "h" || e.key === "H"){ H.classList.toggle("ohne-kopf"); return; }
    if(e.key === "Escape"){ if(!suche.hidden) sucheZu(); else if(D.activeElement && D.activeElement !== D.body) D.activeElement.blur(); return; }
    var dir = {ArrowLeft:[-1,0], ArrowRight:[1,0], ArrowUp:[0,-1], ArrowDown:[0,1]}[e.key]; if(!dir) return;
    var cur = t && t.closest && t.closest(".karte");
    if(!cur){ if(dir[1] === -1) return; var v = sichtbar(); if(!v.length) return; e.preventDefault(); v[0].querySelector(".ziel").focus(); v[0].scrollIntoView({block:"center", behavior:"smooth"}); return; }
    var n = nachbar(cur, dir[0], dir[1]); e.preventDefault();
    if(!n){ if(dir[1] === -1) window.scrollTo({top:0, behavior:"smooth"}), t.blur(); return; }
    n.querySelector(".ziel").focus({preventScroll:true}); n.scrollIntoView({block:"nearest", behavior:"smooth"});
  });
})();
