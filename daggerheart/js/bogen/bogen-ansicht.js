/* Daggerheart – Charakterbogen: Ansicht (Original-Look), Markierungen, Auswahllisten, Werkzeuge.
   Route #ch/bogen[/<id>] · geteilter Link #ch/bogen/s/<daten>. Modell und Buchdaten: bogen-kern.js (DHBG), Beschriftungen: bogen-layout.js (DHBL). */
(function(){
  "use strict";
  var B = window.DHBG, L = window.DHBL, R = "ch/bogen", ST = B.ST;
  var HELL = {bone: 1, splendor: 1};
  function e(s){ return String(s == null ? "" : s).replace(/[&<>"]/g, function(c){ return {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]; }); }
  function q(v){ return (v / 6.12).toFixed(3) + "cqw"; }
  function pos(x, y, w, h){ return "left:" + q(x) + ";top:" + q(y) + ";width:" + q(w) + (h != null ? ";height:" + q(h) : ""); }
  function md(s){ return e(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*(.+?)\*/g, "<i>$1</i>"); }
  var cur = B.cur, sichern = B.sichern, hol = B.hol, setz = B.setz, n = B.n;
  function dom(id){ return B.dom(id) || ["", "", "", "arcana"]; }

  /* ---------- Bausteine ---------- */
  function labels(arr, dx){
    dx = dx || 0;
    return arr.map(function(l){
      var cls = l[5], p = / p/.test(" " + cls), kap = /(^| )e( |$)/.test(cls) && /(^| )w( |$)/.test(cls) && l[4] < 9 && /[äöüÄÖÜ]/.test(l[6]), fz = kap ? l[4] * .84 : l[4], st = "left:" + q(l[0] + dx) + ";top:" + q(l[1] + (kap ? l[4] * .2 : p ? 0 : l[4] * .2)) + ";width:" + q(l[2] - l[0]) + ";font-size:" + q(fz) + (p ? ";height:" + q(l[3] - l[1]) : "");
      return '<span class="dl ' + cls + "" + '" style="' + st + '"' + ' data-fit="1"' + ">" + (p ? l[6] : e(l[6])) + "</span>";
    }).join("");
  }
  function inp(c, k, x, y, w, h, cls, ph, pick){ return '<input class="di ' + (cls || "") + (pick ? " pk" : "") + '" data-k="' + k + '" value="' + e(hol(c, k)) + '" style="' + pos(x, y, w, h) + '"' + (ph ? ' placeholder="' + e(ph) + '"' : "") + (pick ? ' data-pick="' + pick + '" autocomplete="off"' : "") + ">"; }
  function sel(kind, x, y){ return '<button class="dii dsel noprint" style="left:' + q(x) + ";top:" + q(y) + '" data-sel="' + kind + '" title="Zum gewählten Eintrag">i</button>'; }
  function ta(c, k, x, y, w, h, cls){ return '<textarea class="dt ' + (cls || "") + '" data-k="' + k + '" style="' + pos(x, y, w, h) + '">' + e(hol(c, k)) + "</textarea>"; }
  function der(c, k, x, y, w, h, cls, pick){ return '<input class="di ber ' + (cls || "") + (pick ? " pk" : "") + '" data-d="' + k + '" value="' + e(B.dv(c, k)) + '" style="' + pos(x, y, w, h) + '"' + (pick ? ' data-pick="' + pick + '" autocomplete="off"' : ' title="Wird berechnet – überschreiben möglich, leeren stellt die Berechnung wieder her"') + ">"; }
  function dd(kind, x, y, arg, hint){ return '<button class="ddd noprint" style="left:' + q(x) + ";top:" + q(y) + '" data-p="' + kind + '"' + (arg != null ? ' data-a="' + arg + '"' : "") + ' title="' + e(hint || "Aus dem Buch wählen") + '">▾</button>'; }
  function ii(key, x, y){ return '<button class="dii noprint" style="left:' + q(x) + ";top:" + q(y) + '" data-info="' + key + '" title="Erklärung">i</button>'; }
  /* Markierfeld: Zähler k, Index i (1-basiert) */
  function mk(k, i, x, y, w, h, cls, an, aus){ return '<button class="dm ' + cls + (an ? " an" : "") + (aus ? " aus" : "") + '" data-m="' + k + '" data-n="' + i + '" style="' + pos(x, y, w, h) + '" aria-label="Markieren"></button>'; }

  /* ---------- Seite 1: Hauptbogen ---------- */
  var ATTK = ["ag", "st", "fi", "in", "pr", "wi"];
  function seite1(c){
    var h = labels(L.haupt), i;
    h += inp(c, "name", 206, 15.6, 186, 9.4) + inp(c, "pron", 401, 15.6, 128, 9.4);
    h += der(c, "herk", 196, 35.4, 152, 9.4, "", "herk") + sel("herk", 352, 35) + ii("kopf", 533.5, 9);
    h += der(c, "kuk", 370, 35.4, 146, 9.4, "", "kuk") + sel("kuk", 518.5, 35) + ii("klasse", 533.5, 29);
    h += inp(c, "stufe", 551, 16.4, 38, 28, "gross");
    h += der(c, "ausw", 17, 87.4, 44, 26, "gross") + der(c, "rw", 84, 87.7, 40, 28, "gross") + ii("ausweich", 3, 72);
    var rw = B.rwN(c);
    for(i = 0; i < 12; i++){ var cx = 134.7 + (i % 3) * 13.05, cy = 78.9 + Math.floor(i / 3) * 14.35; h += mk("rm", i + 1, cx, cy, 10, 12, "schild", i < c.rm, i >= rw); }
    L.att.forEach(function(a, j){ var k = ATTK[j]; h += inp(c, "att." + k, a[1] + 11, 80.5, 37, 26, "att", ""); h += mk("am." + k, 1, a[1] + 50.4, 66.9, 13, 13, "att rund", !!c.am[k]); });
    h += ii("attribute", 588, 82);
    h += der(c, "s1", 80, 193, 24, 14, "mit") + der(c, "s2", 168.5, 193, 24, 14, "mit") + ii("schaden", 234, 158);
    var tpm = B.tpMax(c), sxm = B.sxMax(c);
    for(i = 0; i < 12; i++) h += mk("tp", i + 1, 35.8 + i * 18.75, 230.3, 15, 8, "hp", i < c.tp, i >= tpm);
        for(i = 0; i < 12; i++) h += mk("sx", i + 1, 61.7 + i * 16.5, 252.4, 13, 8, "stress", i < c.sx, i >= sxm);
    for(i = 0; i < 6; i++) h += mk("ho", i + 1, 38.7 + i * 35.4, 302, 14, 14, "hoff", i < c.ho);
    h += ii("hoffnung", 166, 269);
    h += ta(c, "hf", 12, 318, 246, 26) + dd("hf", 92, 346.3, null, "Hoffnungsmerkmal der Klasse eintragen");
    for(i = 0; i < 5; i++){ var y = 384.2 + i * 19.65; h += inp(c, "erf." + i + ".t", 14, y, 196, 10.5) + inp(c, "erf." + i + ".w", 214, y, 43, 10.5, "c"); }
    h += dd("erf", 186, 361.5, null, "Erfahrung aus der Liste übernehmen") + ii("erfahrung", 199, 361.5);
    for(i = 0; i < 9; i++) h += mk("gh", i + 1, 14.3 + i * 12.4, 512.7, 8, 8, "gold", i < c.gh);
    for(i = 0; i < 9; i++) h += mk("gb", i + 1, 132.5 + i * 11.25, 510.1, 10, 13, "gold", i < c.gb);
    h += mk("gk", 1, 241, 508.5, 14, 16, "gold", c.gk > 0);
    h += ii("gold", 160, 494);
    h += ta(c, "kf", 11, 567, 248, 196, "kl") + dd("kf", 192, 544.5, null, "Klassen- und Unterklassenmerkmale eintragen") + ii("klassenmerkmal", 205, 544.5);
    var pm = B.profN(c);
    for(i = 0; i < 6; i++) h += mk("prof", i + 1, 437.4 + i * 11.43, 171.8, 10, 10, "rund", i < pm);
    h += ii("waffen", 494, 157);
    [["wp", 199], ["ws", 292]].forEach(function(w, j){
      var o = w[0], y0 = w[1];
      h += inp(c, o + ".n", 291, y0, 110, 11, "", "", o) + sel(o, 401.5, y0 + .3) + inp(c, o + ".tr", 416, y0, 91, 11) + inp(c, o + ".dm", 511, y0, 80, 11) +
        inp(c, o + ".f1", 291, y0 + 25, 300, 11) + inp(c, o + ".f2", 326, y0 + 48, 265, 11);
    });
    h += inp(c, "ru.n", 291, 397.5, 143, 11, "", "", "ru") + sel("ru", 435, 397.8) + inp(c, "ru.sw", 450, 397.5, 79, 11, "c") + inp(c, "ru.w", 533, 397.5, 57, 11, "c") +
      inp(c, "ru.f1", 291, 423.5, 300, 11) + inp(c, "ru.f2", 326, 446.5, 265, 11) + ii("ruestung", 491, 370.5);
    for(i = 0; i < 5; i++) h += inp(c, "inv." + i, 291, 492.6 + i * 20.2, 300, 11);
    h += dd("inv", 475, 479.5, null, "Gegenstand oder Verbrauchsgut eintragen") + ii("inventar", 488, 479.5);
    [[619.6, 605.9], [710, 696.3]].forEach(function(w, j){
      var o = "wi." + j, y0 = w[0];
      h += inp(c, o + ".n", 291, y0, 110, 11, "", "", "wi" + j) + sel("wi" + j, 401.5, y0 + .3) + inp(c, o + ".tr", 416, y0, 91, 11) + inp(c, o + ".dm", 511, y0, 80, 11) +
        inp(c, o + ".f1", 291, y0 + 25.4, 300, 11) + inp(c, o + ".f2", 326, y0 + 47.6, 265, 11) +
        mk("wt." + j, "p", 497.4, w[1], 7, 7, "", c.wi[j].t === "p") + mk("wt." + j, "s", 547.3, w[1], 7, 7, "", c.wi[j].t === "s");
    });
    h += ii("inventarwaffe", 412, 603.5);
    return '<div class="dbp" data-s="1" style="background-image:url(img/bogen/haupt.webp)">' + h + "</div>";
  }

  /* ---------- Seite 2: Domänenkarten, Herkunft, Tierform (links) + Multiklassenbogen (rechts, Original) ---------- */
  function karteZeile(k, wo, j){
    var D = dom(k.d), d = D[3];
    return '<div class="dkc" data-karte="' + k.id + '" data-wo="' + wo + '" data-j="' + j + '"><span class="wi' + (HELL[d] ? " d" : "") + '" style="background-image:url(img/ui/banner-' + d + '.webp)">' + k.st + '<img src="img/ui/ico-' + d + '.webp" alt=""></span>' +
      '<span class="nm">' + e(k.n) + "<small>" + e(D[1]) + " · " + ({zauber: "Zauber", "faehigkeit": "Fähigkeit", "fähigkeit": "Fähigkeit", grimoire: "Grimoire"}[k.t] || e(k.t)) + '</small></span><span class="rk">' + k.rk + ' ⚡</span><button class="x noprint" data-weg="' + wo + '" data-j="' + j + '" title="Entfernen">×</button></div>';
  }
  function seite2(c){
    var K = B.karten(), h = '<div class="dkk"><b>Daggerheart</b><i>Domänenkarten</i></div><div class="dk">';
    var a = c.dk.a.map(function(id, j){ return K[id] ? karteZeile(K[id], "a", j) : ""; }).join("");
    for(var i = c.dk.a.length; i < 5; i++) a += '<div class="dkc leer">' + (i === c.dk.a.length ? "Karte über ▾ hinzufügen" : "&nbsp;") + "</div>";
    h += '<section class="dks"><h5>Ausrüstung<small>' + c.dk.a.length + " / 5</small>" + '<button class="ddd noprint" data-p="karte" data-a="a" title="Karte zur Ausrüstung hinzufügen">▾</button><button class="dii noprint" data-info="karten" title="Erklärung">i</button></h5><div class="dkl">' + a + "</div></section>";
    var t = c.dk.t.map(function(id, j){ var k = K[id]; if(!k) return ""; var d = dom(k.d)[3]; return '<span data-karte="' + id + '" data-wo="t" data-j="' + j + '"><i style="background-image:url(img/ui/banner-' + d + '.webp)"></i>' + e(k.n) + " <b>" + k.st + "</b></span>"; }).join("");
    h += '<section class="dks"><h5>Tresor<small>' + c.dk.t.length + '</small><button class="ddd noprint" data-p="karte" data-a="t" title="Karte in den Tresor legen">▾</button></h5><div class="dkt">' + (t || '<span style="cursor:default;background:none;color:#b8b2a8;font-weight:400">–</span>') + "</div></section>";
    h += '<section class="dks"><h5>Herkunftsmerkmale<button class="ddd noprint" data-p="hm" title="Merkmale aus Abstammung und Gemeinschaft eintragen">▾</button></h5><div class="dkh"><textarea class="dt" data-k="hm">' + e(c.hm) + "</textarea></div></section>";
    if(c.kl === "druide"){
      var T = B.tierformen().filter(function(f){ return f.id === c.tf; })[0];
      h += '<section class="dks"><h5>Tierform<button class="ddd noprint" data-p="tf" title="Tierform wählen">▾</button></h5><div class="dkh"><textarea class="dt" data-k="tfText">' + e(c.tfText || (T ? tierText(T) : "")) + "</textarea></div></section>";
    }
    h += '<section class="dks" style="flex:1;display:flex;flex-direction:column"><h5>Hintergrund & Verbindungen</h5><div class="dkh" style="flex:1"><textarea class="dt" data-k="hg" style="height:100%">' + e(c.hg || "") + "</textarea></div></section>";
    h += "</div>";
    h += '<div style="position:absolute;left:50%;top:0;width:50%;height:100%;background:url(img/bogen/multi.webp) 0 0/100% 100% no-repeat"></div>' + labels(L.multi);
    h += inp(c, "mc.klN", 355, 107, 140, 9, "", "Klasse wählen", "mckl") + sel("mckl", 497, 107) + inp(c, "mc.domN", 369, 117, 180, 11, "", "", "mcdom") + sel("mcdom", 551, 117) + ii("multi", 586, 30);
    h += ta(c, "mc.txt", 347, 222.5, 230, 268, "lin") + ta(c, "mc.not", 347, 524, 230, 245, "lin");
    return '<div class="dbp" data-s="2">' + h + "</div>";
  }
  function tierText(T){ return T.n + " (Rang " + T.rang + ") – " + T.b + "\n" + T.a + " · Ausweichwert " + T.e + " · " + T.w + "\nVorteil auf: " + T.v + "\n" + (T.m || []).map(function(m){ return m[0] + ": " + B.rein(m[1]); }).join("\n"); }

  /* ---------- Seite 3: Waldläufer-Gefährte (nur Tiergebundener) ---------- */
  function seite3(c){
    var g = c.gf, h = labels(L.gef), i;
    h += inp(c, "gf.n", 177, 68.5, 296, 11.5) + inp(c, "gf.ev", 500, 25.6, 45, 28, "gross");
    h += '<label class="dfoto" style="' + pos(182, 106, 366, 140) + '">' + (g.img ? '<img src="' + e(g.img) + '" alt="">' : '<span class="noprint">Bild hinzufügen</span>') + '<input type="file" accept="image/*" hidden data-foto="1"></label>';
    for(i = 0; i < 5; i++){ var y = 355.5 + i * 19.6; h += inp(c, "gf.erf." + i + ".t", 172, y, 196, 10.5) + inp(c, "gf.erf." + i + ".w", 374, y, 40, 10.5, "c"); }
    h += inp(c, "gf.atk", 160, 528.5, 77, 11) + inp(c, "gf.rw", 240, 528.5, 90, 11);
    [174, 205.3, 236.5, 267.8].forEach(function(x, j){ h += mk("gfd", j + 1, x - 4.6, 557.5, 9.4, 9.4, "wahl", n(g.die) === j + 1); });
    h += mk("gfa", 1, 290, 556, 20, 11, "wahl", g.art === "phy") + mk("gfa", 2, 312, 556, 20, 11, "wahl", g.art === "mag");
    var smx = 3 + Math.min(3, n(g.tr[5]));
    [206.5, 221.3, 236.1, 251, 265.8, 280.6].forEach(function(x, j){ h += mk("gfs", j + 1, x, 657.5, 13.4, 9, "stress", j < n(g.sx), j >= smx); });
    L.train.forEach(function(t, r){ for(var j = 0; j < t[1]; j++){ var x = t[1] === 1 ? 383 - 4.75 : [358 - 4.75, 370.3 - 4.75, 383 - 4.75][j]; h += mk("gtr." + r, j + 1, x, t[0] - 4.75, 9.5, 9.5, "", j < n(g.tr[r])); } });
    h += mk("ghl", 1, 458, 582, 13, 15, "hoff", !!g.hl);
    return '<div class="dbp" data-s="3" style="background-image:url(img/bogen/gefaehrte.webp)">' + h + "</div>";
  }
  /* ---------- Seite 4: Tierformen (nur Druide) – alle Formen nach Rang, Klick wählt die aktive Form ---------- */
  function seite4(c){
    var F = B.tierformen(), h = '<div class="dkk"><b>Druide</b><i>Tierformen</i></div><div class="dtf">', r0 = 0;
    F.forEach(function(f){
      if(f.rang !== r0){ r0 = f.rang; h += '<h5 class="dtr">Rang ' + f.rang + "</h5>"; }
      h += '<div class="dtk' + (c.tf === f.id ? " an" : "") + '" data-tf="' + f.id + '"><b>' + e(f.n) + "</b> <small>(" + e(f.b) + ")</small><br>" +
        "<u>" + e(f.a) + " · Ausweichwert " + e(f.e) + "</u> · " + e(f.w) + "<br><i>Vorteil auf:</i> " + e(f.v) +
        (f.m || []).map(function(m){ return "<br><b><i>" + e(m[0]) + ":</i></b> " + md(m[1]); }).join("") + "</div>";
    });
    return '<div class="dbp" data-s="4">' + h + "</div></div>";
  }
  function seiten(c){ var gef = c.kl === "waldlaeufer" && c.uk === "tiergebundener"; return '<div class="dbseiten">' + seite1(c) + seite2(c) + (gef ? seite3(c) : "") + (c.kl === "druide" ? seite4(c) : "") + "</div>"; }

  /* ---------- Leiste ---------- */
  var IC = {
    zufall: '<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="3"/><circle cx="8.5" cy="8.5" r="1.1" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.1" fill="currentColor"/><circle cx="15.5" cy="8.5" r="1.1" fill="currentColor"/><circle cx="8.5" cy="15.5" r="1.1" fill="currentColor"/><circle cx="12" cy="12" r="1.1" fill="currentColor"/></svg>',
    vorlage: '<svg viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><path d="M9 12h7M9 16h7"/></svg>',
    leeren: '<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/></svg>',
    teilen: '<svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.3 10.7l7.4-4.3M8.3 13.3l7.4 4.3"/></svg>',
    sichern: '<svg viewBox="0 0 24 24"><path d="M12 4v11"/><path d="M7 11l5 5 5-5"/><path d="M5 20h14"/></svg>',
    laden: '<svg viewBox="0 0 24 24"><path d="M12 16V5"/><path d="M7 9l5-5 5 5"/><path d="M5 20h14"/></svg>',
    pdf: '<svg viewBox="0 0 24 24"><path d="M5 3h11l4 4v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M7.5 3v5h8V3"/><rect x="7" y="13" width="10" height="8"/></svg>',
    neben: '<svg viewBox="0 0 24 24"><rect x="2.5" y="5" width="8.5" height="14" rx="1"/><rect x="13" y="5" width="8.5" height="14" rx="1"/></svg>',
    unter: '<svg viewBox="0 0 24 24"><rect x="6" y="2.5" width="12" height="19" rx="1.5"/><path d="M9 7h6M9 11h6M9 15h4"/></svg>',
    weg: '<svg viewBox="0 0 24 24"><path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6 7l1 13h10l1-13"/></svg>'
  };
  function knopf(ic, hint, act){ return '<button class="ib" data-hint="' + hint + '" aria-label="' + hint + '" data-act="' + act + '">' + IC[ic] + "</button>"; }
  function leiste(c){
    var chips = ST.l.map(function(x){ return '<a class="' + (x.id === c.id ? "on" : "") + '" href="#' + R + "/" + x.id + '">' + e(x.name || "Ohne Namen") + "</a>"; }).join("");
    return '<div class="dbleiste noprint"><div class="dbch">' + chips + '<a class="neu" data-act="neu" data-hint="Neuen Bogen anlegen" aria-label="Neuen Bogen anlegen">+</a></div><div class="dba">' +
      knopf("zufall", "Zufälliger Charakter", "zufall") + '<button class="ib" data-hint="Vorlage" aria-label="Vorlage" data-p="vorlage">' + IC.vorlage + "</button>" +
      knopf("leeren", "Bogen leeren", "leeren") + knopf("teilen", "Link teilen", "teilen") + knopf("sichern", "Als Datei sichern", "json") +
      '<label class="ib" data-hint="Datei laden" aria-label="Datei laden">' + IC.laden + '<input type="file" accept=".json,application/json" hidden data-json="1"></label>' +
      knopf("pdf", "Als PDF speichern", "pdf") + '<button class="ib dbans" data-hint="Seiten nebeneinander / untereinander" aria-label="Ansicht wechseln" data-act="ansicht"><span class="ib-u">' + IC.unter + '</span><span class="ib-n">' + IC.neben + "</span></button>" +
      knopf("weg", "Bogen löschen", "weg") + "</div></div>";
  }

  /* ---------- Ansicht ---------- */
  function anlegen(o){ var c = B.neu(o); B.platz(c); go(R + "/" + c.id); return c; }
  function view(args){
    if(args[0] === "s" && args[1]){
      var roh = args[1]; history.replaceState(null, "", "#" + R);
      dekodieren(roh).then(function(o){ if(!o){ alert("Der Link ist beschädigt."); return; } if(window.LK) LK.an(); anlegen(o); });
      return '<div class="dbw"></div>';
    }
    if(args[0]) ST.cur = args[0];
    var c = cur() || ST.l[0];
    if(!c){ c = B.neu(); ST.l.push(c); }
    ST.cur = c.id; sichern();
    return '<div class="dbw v-' + (ST.ans || "auto") + '">' + leiste(c) + seiten(c) + "</div>";
  }
  DH.view(R, view);
  var vor = window.afterRender;
  window.afterRender = function(){ if(vor) vor.apply(this, arguments); if(document.querySelector(".dbw")) nach(); };

  /* Schrift nach Länge staffeln: Beschriftungen und Felder werden kleiner statt abgeschnitten */
  function passen(el){
    var p = el.closest(".dbp"); if(!p || !p.offsetWidth) return;
    var W = p.offsetWidth;
    if(el.classList.contains("dl") && el.classList.contains("p")){
      el.style.fontSize = el.dataset.fs || (el.dataset.fs = el.style.fontSize);
      var f0 = parseFloat(getComputedStyle(el).fontSize);
      while(el.scrollHeight > el.clientHeight + 0.5 && f0 > 3){ f0 -= 0.2; el.style.fontSize = (f0 / W * 100).toFixed(3) + "cqw"; }
      return;
    }
    if(el.classList.contains("dl")){
      el.style.fontSize = el.dataset.fs || (el.dataset.fs = el.style.fontSize);
      var fs = parseFloat(getComputedStyle(el).fontSize), w = el.clientWidth;
      if(!w) return;
      var inn = document.createElement("span"); inn.textContent = el.textContent; inn.style.cssText = "white-space:nowrap;font:inherit;text-transform:inherit;letter-spacing:inherit;position:absolute;visibility:hidden"; el.appendChild(inn);
      while(inn.offsetWidth > w + 0.5 && fs > 3){ fs -= 0.25; el.style.fontSize = (fs / W * 100).toFixed(3) + "cqw"; }
      inn.remove(); return;
    }
    el.style.fontSize = ""; var f = parseFloat(getComputedStyle(el).fontSize), min = f * 0.45;
    var zu = el.tagName === "TEXTAREA" ? function(){ return el.scrollHeight > el.clientHeight + 1; } : function(){ return el.scrollWidth > el.clientWidth + 1; };
    while(zu() && f > min){ f -= 0.4; el.style.fontSize = (f / W * 100).toFixed(3) + "cqw"; }
  }
  function nach(){
    document.querySelectorAll(".dbp [data-fit],.dbp .di,.dbp .dt").forEach(passen);
    document.querySelectorAll(".dbp .dtf").forEach(function(el){
      var W = el.closest(".dbp").offsetWidth, f = 1.05; el.style.fontSize = f + "cqw";
      while(el.scrollHeight > el.clientHeight + 1 && f > .55){ f -= .03; el.style.fontSize = f.toFixed(3) + "cqw"; }
    });
  }
  window.addEventListener("resize", function(){ if(document.querySelector(".dbw")) nach(); });

  function sync(c){
    var a = document.activeElement;
    document.querySelectorAll(".dbw [data-k]").forEach(function(el){ if(el !== a){ var v = String(hol(c, el.dataset.k)); if(el.value !== v){ el.value = v; passen(el); } } });
    document.querySelectorAll(".dbw [data-d]").forEach(function(el){ if(el !== a){ var v = String(B.dv(c, el.dataset.d)); if(el.value !== v){ el.value = v; passen(el); } } });
    var ch = document.querySelector(".dbch a.on"); if(ch) ch.textContent = c.name || "Ohne Namen";
  }
  function neuZeichnen(){ var y = scrollY; render(); scrollTo(0, y); }

  /* Markierungen: der Reihe nach; Klick auf das letzte markierte Feld nimmt es zurück */
  function zaehl(alt, nr){ return alt >= nr ? nr - 1 : nr; }
  function markiere(el){
    var c = cur(); if(!c || el.classList.contains("aus")) return;
    var k = el.dataset.m, nr = el.dataset.n;
    if(k === "am.ag" || /^am\./.test(k)){ var a = k.slice(3); c.am[a] = c.am[a] ? 0 : 1; }
    else if(/^wt\./.test(k)){ var w = c.wi[+k[3]]; w.t = w.t === nr ? "" : nr; }
    else if(k === "gfd"){ c.gf.die = n(c.gf.die) === +nr ? 0 : +nr; }
    else if(k === "gfa"){ var art = nr === "1" ? "phy" : "mag"; c.gf.art = c.gf.art === art ? "" : art; }
    else if(k === "gfs"){ c.gf.sx = zaehl(n(c.gf.sx), +nr); }
    else if(/^gtr\./.test(k)){ var r = +k.slice(4); c.gf.tr[r] = zaehl(n(c.gf.tr[r]), +nr); }
    else if(k === "ghl"){ c.gf.hl = c.gf.hl ? 0 : 1; }
    else if(k === "prof"){ var p = B.profN(c), v = zaehl(p, +nr); if(String(v) === B.auto(c, "prof")) delete c.ov.prof; else c.ov.prof = String(Math.max(1, v)); }
    else if(k === "gk"){ c.gk = c.gk ? 0 : 1; }
    else c[k] = zaehl(n(c[k]), +nr);
    sichern(); neuZeichnen();
  }

  /* ---------- Auswahllisten ---------- */
  function gruppen(items){ var G = [], m = {}; items.forEach(function(it){ var g = it.g || ""; if(!m[g]){ m[g] = {g: g, x: []}; G.push(m[g]); } m[g].x.push(it); }); return G; }
  function kartenText(k){ return (k.x || []).map(B.rein).join("\n"); }
  function auswahl(c, kind, arg){
    var K;
    switch(kind){
      case "klasse": return {G: [{g: "Klassen", x: B.klassen().map(function(k){ var KD = B.KL(k[0]); return {t: k[1], i: KD ? B.rein(KD.ein) + "\n\nDomänen: " + KD.dom.map(function(d){ return B.domKey(d)[1]; }).join(" und ") + " · Ausweichwert " + KD.ausweich + " · TP " + KD.tp : "", v: k[0]}; })}], set: function(it){ B.setzeKlasse(c, it.v); }};
      case "unter": K = B.KL(c.kl); if(!K) return {G: [], leer: "Wähle zuerst eine Klasse."};
        return {G: [{g: "Unterklassen: " + K.name, x: K.unter.map(function(u){ return {t: u.name, i: B.rein(u.wozu || u.ein || "") + (u.attr ? "\n\nZauberattribut: " + u.attr : ""), v: u.id}; })}], set: function(it){ B.setzeUnter(c, it.v); }};
      case "herk": var Aa = auswahl(c, "abst"), Ag = auswahl(c, "gem");
        return {G: Aa.G.concat(Ag.G), set: function(it){ (it.gemw ? Ag : Aa).set(it); }, fix: function(){ Ag.G.forEach(function(g){ g.x.forEach(function(x){ x.gemw = 1; }); }); }};
      case "kuk": var Ak = auswahl(c, "klasse"), Au = B.KL(c.kl) ? auswahl(c, "unter") : null;
        if(Au) Au.G.forEach(function(g){ g.x.forEach(function(x){ x.uk = 1; }); });
        return {G: (Au ? Au.G : []).concat(Ak.G), set: function(it){ (it.uk ? Au : Ak).set(it); }, eins: !!Au};
      case "wi0": return auswahl(c, "wi", 0); case "wi1": return auswahl(c, "wi", 1);
      case "abst": var ab = Object.keys(DHA.ab).filter(function(i){ return i !== "mischung"; });
        return {G: [{g: "Abstammungen", x: ab.map(function(id){ var A = DHA.ab[id]; return {t: A.name, i: B.rein(A.ein || A.t || "") + "\n\n" + (Array.isArray(A.merk) ? A.merk : [A.merk]).filter(Boolean).map(function(m){ return m.n + ": " + B.rein(m.t); }).join("\n"), v: id}; })},
          {g: "Mischabstammung", x: ab.map(function(id){ return {t: "+ " + DHA.ab[id].name + " (zweite Abstammung)", v: id, mix: 1}; })}],
          set: function(it){ if(it.mix){ c.mix = 1; if(c.abst.indexOf(it.v) < 0) c.abst = c.abst.slice(0, 1).concat([it.v]); } else { c.mix = 0; c.abst = [it.v]; } delete c.ov.herk; c.hm = B.herkunftMerkmale(c) || c.hm; }};
      case "gem": return {G: [{g: "Gemeinschaften", x: Object.keys(DHA.ge).map(function(id){ var G2 = DHA.ge[id]; return {t: G2.name, i: B.rein(G2.ein || G2.t || "") + (G2.merk ? "\n\n" + G2.merk.n + ": " + B.rein(G2.merk.t) : ""), v: id}; })}],
          set: function(it){ c.gem = it.v; delete c.ov.herk; c.hm = B.herkunftMerkmale(c) || c.hm; }};
      case "wp": case "ws": case "wi":
        var art = kind === "ws" ? "s" : kind === "wp" ? "p" : null;
        var W = B.waffen().filter(function(w){ return !art || w.a === art || (w.roll && art === "p"); });
        return {G: gruppen(W.map(function(w){ return {g: "Rang " + w.rang + " · " + (w.roll ? "Rollstühle" : (w.a === "s" ? "Sekundär" : "Primär") + (w.mg ? " · magisch" : " · physisch")), t: w.n, i: w.at + " · " + w.rw + " · " + w.sc + (w.mg ? " mag." : " phys.") + " · " + (w.ha === 2 ? "zweihändig" : "einhändig") + (w.mk ? "\n\n" + w.mk : ""), w: w}; })),
          set: function(it){ B.setzeWaffe(c, kind === "wi" ? "i" + arg : kind === "ws" ? "s" : "p", it.w); }};
      case "ru": return {G: gruppen(B.ruestungen().map(function(r){ return {g: "Rang " + r.rang, t: r.n, i: "Grundschwellen " + B.rSw(r) + " · Grundwert " + r.w + (r.mk ? "\n\n" + r.mk : ""), r: r}; })), set: function(it){ B.setzeRuestung(c, it.r); }};
      case "inv": var IV = [];
        ["DH_BEUTE_G", "DH_BEUTE_V"].forEach(function(v, j){ (window[v] || []).forEach(function(x){ IV.push({g: (j ? "Verbrauchsgüter" : "Gegenstände"), t: x.n, i: B.rein(x.t || x.x || ""), v: x.n}); }); });
        B.startInv(B.KL(c.kl)).forEach(function(x){ IV.unshift({g: "Startausrüstung", t: x, v: x}); });
        return {G: gruppen(IV), set: function(it){ var j = c.inv.indexOf(""); if(j < 0) j = 4; c.inv[j] = it.v; }};
      case "erf": return {G: [{g: "Vorschläge aus dem Buch", x: B.erfahrungen().map(function(x){ return {t: x, v: x}; })}], set: function(it){ var j = c.erf.map(function(x){ return x.t; }).indexOf(""); if(j < 0) j = 4; c.erf[j] = {t: it.v, w: "+2"}; }};
      case "hf": return {G: [{g: "Hoffnungsmerkmal", x: B.KL(c.kl) ? [{t: B.KL(c.kl).hoffnung.n, i: B.hoffnungText(c), v: 1}] : []}], leer: "Wähle zuerst eine Klasse.", set: function(){ c.hf = B.hoffnungText(c); }};
      case "kf": return {G: [{g: "Merkmale", x: B.KL(c.kl) ? [{t: "Volltext", i: B.klassenText(c), v: 0}, {t: "Kurzfassung", i: B.klassenText(c, 1), v: 1}] : []}], leer: "Wähle zuerst eine Klasse.", set: function(it){ c.kf = B.klassenText(c, it.v); c.kfa = c.kf; }};
      case "hm": return {G: [{g: "Herkunft", x: [{t: "Merkmale aus Abstammung und Gemeinschaft", i: B.herkunftMerkmale(c) || "Wähle zuerst Abstammung und Gemeinschaft.", v: 1}]}], set: function(){ c.hm = B.herkunftMerkmale(c); }};
      case "tf": return {G: gruppen(B.tierformen().map(function(f){ return {g: "Rang " + f.rang, t: f.n, i: tierText(f), f: f}; })), set: function(it){ c.tf = it.f.id; c.tfText = tierText(it.f); }};
      case "karte":
        var off = B.kartenOffen(c); if(!off.length) return {G: [], leer: "Wähle zuerst eine Klasse."};
        if(arg === "a" && c.dk.a.length >= 5) return {G: [], leer: "Deine Ausrüstung ist voll (5 Karten). Lege zuerst eine Karte in den Tresor."};
        var G3 = [];
        off.forEach(function(o){ var D = dom(o.d); (DH_KARTEN[o.d] || []).filter(function(k){ return k.st <= o.max && c.dk.a.indexOf(k.id) < 0 && c.dk.t.indexOf(k.id) < 0; }).forEach(function(k){
          G3.push({g: D[1] + (o.multi ? " (Multiklasse)" : "") + " · Stufe " + k.st, t: k.n + "  " + k.rk + "⚡", i: kartenText(k), k: k}); }); });
        return {G: gruppen(G3), leer: "Keine weiteren Karten bis Stufe " + B.L(c) + ".", set: function(it){ c.dk[arg].push(it.k.id); }};
      case "mckl": return {G: [{g: "Klassen", x: B.klassen().filter(function(k){ return k[0] !== c.kl; }).map(function(k){ var KD = B.KL(k[0]); return {t: k[1], i: KD ? B.rein(KD.ein) : "", v: k[0]}; })}], set: function(it){ c.mc.kl = it.v; c.mc.klN = B.KL(it.v) ? B.KL(it.v).name : ""; var KD = B.KL(it.v); if(KD){ var t = KD.name + " – " + KD.merkmale.map(function(m){ return m.n + ": " + B.rein(m.t); }).join("\n"); if(!c.mc.txt) c.mc.txt = t; } }};
      case "mcdom": var KM = B.KL(c.mc.kl); if(!KM) return {G: [], leer: "Wähle zuerst eine Klasse für die Multiklasse."};
        return {G: [{g: "Domänen von " + KM.name, x: KM.dom.map(function(d){ var D = B.domKey(d); return {t: D[1], v: D[0]}; })}], set: function(it){ c.mc.dom = it.v; c.mc.domN = B.dom(it.v)[1]; }};
      case "vorlage": return {G: gruppen(B.vorlagen()), neu: 1, set: function(it){ anlegen(B.vorlage(it.v)); }};
    }
    return null;
  }
  function popWeg(){ document.querySelectorAll(".dbpop,.dbinfo,.dbkarte").forEach(function(x){ x.remove(); }); }
  function info(pop, btn, it){
    var o = document.querySelector(".dbinfo"); if(o) o.remove();
    pop.querySelectorAll(".sel").forEach(function(x){ x.classList.remove("sel"); }); btn.classList.add("sel");
    var r = pop.getBoundingClientRect(), d = document.createElement("div"); d.className = "dbinfo";
    d.innerHTML = "<h4>" + e(it.t) + "</h4><p>" + e(it.i || "") + "</p>";
    var rechts = r.right + 360 < innerWidth; d.style.top = r.top + "px"; d.style.maxHeight = r.height + "px";
    d.style.left = (rechts ? r.right - 1 : r.left - 360 + 1) + "px";
    document.body.appendChild(d);
  }
  function oeffne(btn, kind, arg){
    var alt = document.querySelector(".dbpop"), gleich = alt && alt.dataset.k === kind + arg; popWeg(); if(gleich) return;
    var c = cur(); if(!c) return; var A = auswahl(c, kind, arg); if(!A) return; if(A.fix) A.fix();
    var pop = document.createElement("div"); pop.className = "dbpop"; pop.dataset.k = kind + arg;
    var viele = A.G.length > 1;
    pop.innerHTML = '<input class="su" placeholder="Suchen …"><div class="li">' + (A.G.length && A.G.some(function(g){ return g.x.length; }) ? A.G.map(function(g, gi){
      return '<div class="g' + (!viele || (A.eins && gi === 0) ? " auf" : "") + '"><button class="gh">' + e(g.g) + '</button><div class="gx">' + g.x.map(function(it, ix){
        return '<div class="z" data-s="' + e((it.t + " " + g.g).toLowerCase()) + '"><button class="n" data-g="' + gi + '" data-i="' + ix + '">' + e(it.t) + "</button>" + (it.i ? '<button class="ii" data-g="' + gi + '" data-j="' + ix + '" aria-label="Info">i</button>' : "") + "</div>";
      }).join("") + "</div></div>";
    }).join("") : '<div class="leer">' + e(A.leer || "–") + "</div>") + "</div>";
    var r = btn.getBoundingClientRect();
    pop.style.left = Math.max(8, Math.min(r.left, innerWidth - 348)) + "px"; pop.style.top = (r.bottom + 4) + "px";
    document.body.appendChild(pop);
    var hh = pop.getBoundingClientRect().height; if(r.bottom + 4 + hh > innerHeight - 8) pop.style.top = Math.max(8, innerHeight - hh - 8) + "px";
    var su = pop.querySelector(".su"); su.focus();
    su.addEventListener("input", function(){
      var s = su.value.toLowerCase().trim(); var io = document.querySelector(".dbinfo"); if(io) io.remove();
      pop.querySelectorAll(".z").forEach(function(z){ z.style.display = !s || z.dataset.s.indexOf(s) >= 0 ? "" : "none"; });
      pop.querySelectorAll(".g").forEach(function(g){ var t = [].some.call(g.querySelectorAll(".z"), function(z){ return z.style.display !== "none"; }); g.style.display = t ? "" : "none"; g.classList.toggle("such", !!s); });
    });
    pop.addEventListener("click", function(x){
      x.stopPropagation(); var b = x.target.closest("button"); if(!b) return;
      if(b.classList.contains("gh")){ b.parentNode.classList.toggle("auf"); return; }
      if(b.dataset.j != null){ info(pop, b, A.G[+b.dataset.g].x[+b.dataset.j]); return; }
      if(b.dataset.i != null){ var it = A.G[+b.dataset.g].x[+b.dataset.i]; popWeg(); A.set(it); if(!A.neu){ sichern(); neuZeichnen(); } }
    });
  }
  function erklaerung(btn, key){
    popWeg(); var I = DHBD.info[key]; if(!I) return;
    var d = document.createElement("div"); d.className = "dbinfo"; d.innerHTML = "<h4>" + e(I[0]) + "</h4><p>" + md(I[1]) + "</p>";
    var r = btn.getBoundingClientRect(); d.style.left = Math.max(8, Math.min(r.right + 6, innerWidth - 370)) + "px"; d.style.top = Math.max(8, Math.min(r.top, innerHeight - 260)) + "px";
    document.body.appendChild(d);
  }
  function merkm(l){ return (l || []).map(function(m){ return m.n + ": " + B.rein(m.t) + (m.l ? "\n" + m.l.map(function(x){ return "• " + B.rein(x); }).join("\n") : ""); }).join("\n"); }
  function waffeInfo(w){ return w ? [w.n, "Rang " + w.rang + " · " + (w.a === "s" ? "Sekundärwaffe" : "Primärwaffe") + "\n" + w.at + " · " + w.rw + " · " + w.sc + (w.mg ? " mag." : " phys.") + " · " + (w.ha === 2 ? "zweihändig" : "einhändig") + (w.mk ? "\n\n" + w.mk : "") + (w.p ? "\n\nS. " + w.p : "")] : null; }
  function selInfo(c, kind){
    var K, U, o = [];
    switch(kind){
      case "herk":
        (c.abst || []).forEach(function(id){ var A = DHA.ab[id]; if(A) o.push("**" + A.name + "**\n" + B.rein(A.ein || A.t || "") + "\n" + merkm(Array.isArray(A.merk) ? A.merk : [A.merk].filter(Boolean))); });
        var G = DHA.ge[c.gem]; if(G) o.push("**" + G.name + "**\n" + B.rein(G.ein || G.t || "") + (G.merk ? "\n" + merkm([G.merk]) : ""));
        return o.length ? ["Herkunft", o.join("\n\n")] : null;
      case "kuk": case "mckl":
        K = B.KL(kind === "kuk" ? c.kl : c.mc.kl); if(!K) return null;
        o.push(B.rein(K.ein), "Domänen: " + K.dom.map(function(d){ return B.domKey(d)[1]; }).join(" und ") + " · Start-Ausweichwert " + K.ausweich + " · Start-TP " + K.tp, "Klassengegenstände: " + K.items, "Hoffnungsmerkmal – " + K.hoffnung.n + ": " + B.rein(K.hoffnung.t), merkm(K.merkmale));
        U = kind === "kuk" ? B.unter(c) : null;
        if(U) o.push("**Unterklasse " + U.name + "**" + (U.attr ? " (Zauberattribut " + U.attr + ")" : ""), "Grundlage\n" + merkm(U.g), "Spezialisierung\n" + merkm(U.s), "Meisterschaft\n" + merkm(U.m));
        return [K.name + (U ? " · " + U.name : ""), o.join("\n\n")];
      case "wp": return waffeInfo(B.waffe(c.wp.id));
      case "ws": return waffeInfo(B.waffe(c.ws.id));
      case "wi0": case "wi1": return waffeInfo(B.waffe(c.wi[+kind[2]].id));
      case "ru": var r = B.ruestung(c.ru.id); return r ? [r.n, "Rang " + r.rang + " · Grundschwellen " + B.rSw(r) + " · Grundwert " + r.w + (r.mk ? "\n\n" + r.mk : "") + (r.p ? "\n\nS. " + r.p : "")] : null;
      case "mcdom": var D = window.DH_DOM_INFO && DH_DOM_INFO.domaenen[c.mc.dom]; return D ? [B.dom(c.mc.dom)[1], D.x] : null;
    }
    return null;
  }
  function zeigeSel(btn, kind){
    popWeg(); var I = selInfo(cur(), kind);
    var d = document.createElement("div"); d.className = "dbinfo"; d.innerHTML = I ? "<h4>" + e(I[0]) + "</h4><p>" + md(I[1]) + "</p>" : "<p>Noch nichts gewählt – Feld anklicken.</p>";
    var r = btn.getBoundingClientRect(); d.style.left = Math.max(8, Math.min(r.right + 6, innerWidth - 370)) + "px"; d.style.top = "8px"; d.style.maxHeight = (innerHeight - 16) + "px";
    document.body.appendChild(d); var h = d.getBoundingClientRect().height; d.style.top = Math.max(8, Math.min(r.top, innerHeight - h - 8)) + "px";
  }
  function karteZeigen(el){
    popWeg(); var c = cur(), K = B.karten()[el.dataset.karte]; if(!K) return;
    var D = dom(K.d), wo = el.dataset.wo, j = +el.dataset.j;
    var d = document.createElement("div"); d.className = "dbkarte";
    d.innerHTML = '<div class="bi" style="background-image:url(img/karten/full/karte-' + K.id + '.webp)"></div><h4>' + e(K.n) + "</h4><small>" + e(D[1]) + " · Stufe " + K.st + " · Rückrufkosten " + K.rk + "</small><p>" + md((K.x || []).join("\n")) + '</p><div class="knoepfe2"><button data-zug="' + (wo === "a" ? "t" : "a") + '">' + (wo === "a" ? "In den Tresor" : "In die Ausrüstung") + "</button></div>";
    var r = el.getBoundingClientRect(); d.style.left = Math.max(8, Math.min(r.right + 8, innerWidth - 310)) + "px"; d.style.top = Math.max(8, Math.min(r.top - 40, innerHeight - 480)) + "px";
    document.body.appendChild(d);
    d.addEventListener("click", function(x){
      x.stopPropagation(); var b = x.target.closest("[data-zug]"); if(!b) return;
      if(b.dataset.zug === "a" && c.dk.a.length >= 5){ toast("Die Ausrüstung ist voll (5 Karten)."); return; }
      c.dk[wo].splice(j, 1); c.dk[b.dataset.zug].push(K.id); sichern(); popWeg(); neuZeichnen();
    });
  }

  /* ---------- Ereignisse ---------- */
  document.addEventListener("click", function(ev){
    if(!document.querySelector(".dbw")) return;
    var t = ev.target, pk0 = t.closest("[data-pick]"), offen = document.querySelector(".dbpop");
    if(pk0 && offen && offen.dataset.k === pk0.dataset.pick + "undefined"){ popWeg(); pk0.focus(); return; }
    if(!t.closest(".dbpop,.dbinfo,.dbkarte")) popWeg();
    var m = t.closest(".dbp .dm"); if(m){ markiere(m); return; }
    var pk = t.closest("[data-pick]"); if(pk){ ev.stopPropagation(); oeffne(pk, pk.dataset.pick); return; }
    var sl = t.closest("[data-sel]"); if(sl){ ev.stopPropagation(); zeigeSel(sl, sl.dataset.sel); return; }
    var p = t.closest("[data-p]"); if(p && p.closest(".dbw")){ ev.stopPropagation(); oeffne(p, p.dataset.p, p.dataset.a != null ? p.dataset.a : undefined); return; }
    var inf = t.closest("[data-info]"); if(inf){ ev.stopPropagation(); erklaerung(inf, inf.dataset.info); return; }
    var w = t.closest("[data-weg]"); if(w){ var c = cur(); c.dk[w.dataset.weg].splice(+w.dataset.j, 1); sichern(); neuZeichnen(); return; }
    var tf = t.closest("[data-tf]"); if(tf){ var c1 = cur(), T = B.tierformen().filter(function(f){ return f.id === tf.dataset.tf; })[0]; if(c1.tf === T.id){ c1.tf = ""; c1.tfText = ""; } else { c1.tf = T.id; c1.tfText = tierText(T); } sichern(); neuZeichnen(); return; }
    var k = t.closest("[data-karte]"); if(k){ ev.stopPropagation(); karteZeigen(k); return; }
    var a = t.closest("[data-act]"); if(a){ ev.preventDefault(); AKT[a.dataset.act](a); }
  });
  document.addEventListener("keydown", function(ev){ if(ev.key === "Escape" && document.querySelector(".dbpop,.dbinfo,.dbkarte")){ popWeg(); ev.stopPropagation(); } }, true);
  document.addEventListener("input", function(ev){
    var el = ev.target; if(!el.closest || !el.closest(".dbp")) return;
    var c = cur(); if(!c) return;
    if(el.dataset.d){ if(el.value === "") delete c.ov[el.dataset.d]; else c.ov[el.dataset.d] = el.value; }
    else if(el.dataset.k){ setz(c, el.dataset.k, el.value); }
    else return;
    sichern(); passen(el); sync(c);
  });
  document.addEventListener("change", function(ev){
    var el = ev.target; if(!el.closest || !el.closest(".dbw")) return;
    if(el.dataset.stufe != null){}
    if(el.dataset.k === "stufe" || el.dataset.k === "ru.w"){ var c0 = cur(); B.kartenPruefen(c0); sichern(); neuZeichnen(); return; }
    if(el.dataset.json){ ladeJson(el); return; }
    if(el.dataset.foto){
      var f = el.files[0], c = cur(); if(!f || !c) return;
      var rd = new FileReader(); rd.onload = function(){ var img = new Image(); img.onload = function(){ var s = Math.min(1, 700 / Math.max(img.width, img.height)), cv = document.createElement("canvas"); cv.width = img.width * s; cv.height = img.height * s; cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height); c.gf.img = cv.toDataURL("image/jpeg", .82); sichern(); neuZeichnen(); }; img.src = rd.result; }; rd.readAsDataURL(f);
    }
  });

  /* ---------- Werkzeuge ---------- */
  function toast(t){ var d = document.createElement("div"); d.className = "dbtoast"; d.textContent = t; document.body.appendChild(d); setTimeout(function(){ d.remove(); }, 2400); }
  function b64(u8){ var s = ""; for(var i = 0; i < u8.length; i++) s += String.fromCharCode(u8[i]); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }
  function unb64(s){ s = s.replace(/-/g, "+").replace(/_/g, "/"); while(s.length % 4) s += "="; var b = atob(s), u = new Uint8Array(b.length); for(var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  function strom(u8, S){ return new Response(new Blob([u8]).stream().pipeThrough(new S("deflate-raw"))).arrayBuffer().then(function(a){ return new Uint8Array(a); }); }
  function kodieren(c){ var o = JSON.parse(JSON.stringify(c)); delete o.id; if(o.gf) delete o.gf.img; var u = new TextEncoder().encode(JSON.stringify(o)); if(window.CompressionStream) return strom(u, CompressionStream).then(function(z){ return "z" + b64(z); }); return Promise.resolve("j" + b64(u)); }
  function dekodieren(s){ try{ var art = s[0], u = unb64(s.slice(1)); var p = art === "z" ? strom(u, DecompressionStream) : Promise.resolve(u); return p.then(function(x){ return JSON.parse(new TextDecoder().decode(x)); }).catch(function(){ return null; }); }catch(e2){ return Promise.resolve(null); } }
  function ladeJson(el){
    var f = el.files[0]; if(!f) return;
    f.text().then(function(t){ var o = JSON.parse(t); if(!o || !o.bogen) throw 0; anlegen(o.bogen); toast("Bogen geladen"); }).catch(function(){ alert("Das ist keine Daggerheart-Charakterdatei."); });
    el.value = "";
  }
  var AKT = {
    neu: function(){ anlegen(null); },
    zufall: function(){ anlegen(B.zufall()); },
    leeren: function(){ var c = cur(); if(!c || !confirm("Bogen „" + (c.name || "Ohne Namen") + "“ leeren?")) return; var l = B.leer(); l.id = c.id; ST.l[ST.l.indexOf(c)] = l; sichern(); neuZeichnen(); },
    weg: function(){ var c = cur(); if(!c || !confirm("Bogen „" + (c.name || "Ohne Namen") + "“ löschen?")) return; ST.l = ST.l.filter(function(x){ return x !== c; }); ST.cur = ST.l[0] ? ST.l[0].id : null; sichern(); go(R); },
    teilen: function(){
      var c = cur(); if(!c) return;
      kodieren(c).then(function(s){
        var url = location.href.split("#")[0] + "#" + R + "/s/" + s;
        if(navigator.share && matchMedia("(pointer:coarse)").matches){ navigator.share({title: "Daggerheart – " + (c.name || "Charakterbogen"), url: url}).catch(function(){}); return; }
        if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(function(){ toast("Link kopiert"); }, function(){ prompt("Link zum Teilen:", url); });
        else prompt("Link zum Teilen:", url);
      });
    },
    json: function(){
      var c = cur(); if(!c) return;
      var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify({daggerheartBogen: 1, bogen: c}, null, 1)], {type: "application/json"}));
      a.download = "Daggerheart – " + String(c.name || "Charakter").replace(/[\\/:*?"<>|]/g, "") + ".json"; document.body.appendChild(a); a.click(); setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 3000);
    },
    pdf: function(btn){
      var c = cur(); if(!c || !window.FillPDF) return; var w = document.querySelector(".dbw");
      btn.style.opacity = ".4";
      FillPDF.makeSeiten(document.querySelectorAll(".dbw .dbp"), {name: "Daggerheart – " + (c.name || "Charakterbogen"), bg: "#ffffff", seite: [595.28, 841.89], marks: [[".dm", "an", "punkt"]], json: JSON.stringify(c),
        before: function(){ w.classList.add("pdfm"); nach(); }, after: function(){ w.classList.remove("pdfm"); btn.style.opacity = ""; nach(); }});
    },
    ansicht: function(){
      var w = document.querySelector(".dbw"), sp = getComputedStyle(document.querySelector(".dbseiten")).gridTemplateColumns.split(" ").length > 1;
      ST.ans = sp ? "unter" : "neben"; sichern(); w.className = w.className.replace(/v-\w+/, "v-" + ST.ans); nach();
    }
  };
  window.addEventListener("beforeprint", function(){ if(document.querySelector(".dbw")) nach(); });
  if(window.LK) LK.init(function(h){ return /^#ch\/bogen/.test(h); });
  window.DHBV = {view: view, nach: nach, _akt: AKT};
})();
