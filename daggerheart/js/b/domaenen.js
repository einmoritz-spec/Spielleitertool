/* Daggerheart – #ch/domaenen und #ch/domaenen/<domäne>[/<karte>]: Einführung und alle 189 Domänenkarten im Original-Look */
"use strict";
(function(){
  var D = DH_DOMAENEN, S = {dom: [], st: [], typ: "", kl: "", q: ""}, ALL = null, ZL = [], ZI = 0;
  var TYP = {zauber: "Zauber", faehigkeit: "Fähigkeit", grimoire: "Grimoire"};
  var FARBE = {arcana: "#5c3a86", blade: "#a3242a", bone: "#c9cdd2", codex: "#24508f", grace: "#c3407e", midnight: "#2a2a2f", sage: "#1d7a3e", splendor: "#e6bb2a", valor: "#df7a1f"};
  var BOLT = '<svg viewBox="0 0 10 14"><path d="M6 0L0 8h4l-1 6 7-9H6z"/></svg>';
  function dm(id){ return D.filter(function(d){ return d[0] === id; })[0]; }
  function dmKey(key){ return D.filter(function(d){ return d[3] === key; })[0]; }
  function alle(){
    if(ALL) return ALL; ALL = [];
    D.forEach(function(d, i){ (window.DH_KARTEN && DH_KARTEN[d[0]] || []).forEach(function(k, j){ k.d = d[0]; k.o = i * 1000 + j; ALL.push(k); }); });
    ALL.sort(function(a, b){ return a.st - b.st || a.o - b.o; });
    return ALL;
  }
  function filt(){
    var q = DHB.norm(S.q).split(/\s+/).filter(Boolean);
    return alle().filter(function(k){
      if(S.dom.length && S.dom.indexOf(k.d) < 0) return false;
      if(S.st.length && S.st.indexOf(k.st) < 0) return false;
      if(S.typ && k.t !== S.typ) return false;
      if(q.length){ var t = DHB.norm(k.n + " " + k.en + " " + k.x.join(" ")); for(var i = 0; i < q.length; i++) if(t.indexOf(q[i]) < 0) return false; }
      return true;
    });
  }
  function wim(d, cls){ return '<span class="b-wim' + (d[4] ? " d" : "") + (cls ? " " + cls : "") + '" style="background-image:url(' + UI("banner-" + d[3]) + ')"><img src="' + UI("ico-" + d[3]) + '" alt=""></span>'; }

  /* ---------- Karte im Original-Look ---------- */
  function karte(k, gross){
    var d = dm(k.d), key = d[3], hell = d[4], len = k.x.join(" ").length;
    return '<div class="b-kart" data-id="' + k.id + '"' + (gross ? "" : ' onclick="DHB.zoom(\'' + k.id + '\')"') + '>' +
      '<div class="bild"><img src="img/karten/' + (gross ? "full" : "thumb") + "/karte-" + k.id + '.webp"' + (gross ? "" : ' loading="lazy"') + ' alt="">' +
      '<div class="ban' + (hell ? " d" : "") + '" style="background-image:url(' + UI("banner-" + key) + ')"><b>' + k.st + '</b><img src="' + UI("ico-" + key) + '" alt=""></div>' +
      '<div class="ruf">' + k.rk + BOLT + '</div><div class="gold"></div>' +
      '<div class="typ' + (hell ? " d" : "") + '" style="background:' + FARBE[key] + '">' + TYP[k.t] + "</div></div>" +
      "<h3>" + esc(k.n) + '</h3><div class="tx' + DHB.lvl(len) + '">' + DHB.paras(k.x) + '</div><div class="fuss">' + esc(k.k) + "</div></div>";
  }

  /* ---------- Filterleiste ---------- */
  function leiste(){
    var w = D.map(function(d){ return '<span class="b-fw' + (d[4] ? " d" : "") + '" data-d="' + d[0] + '" title="' + esc(d[1]) + '" style="background-image:url(' + UI("banner-" + d[3]) + ')" onclick="DHB.fd(\'' + d[0] + '\')"><img src="' + UI("ico-" + d[3]) + '" alt=""></span>'; }).join("");
    var s = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function(n){ return '<span class="b-st" data-s="' + n + '" onclick="DHB.fs(' + n + ')">' + n + "</span>"; }).join("");
    var t = [["", "Alle"], ["zauber", "Zauber"], ["faehigkeit", "Fähigkeit"], ["grimoire", "Grimoire"]].map(function(x){ return '<span class="b-chip" data-t="' + x[0] + '" onclick="DHB.ft(\'' + x[0] + '\')">' + x[1] + "</span>"; }).join("");
    var kl = '<option value="">Alle Klassen</option>' + DH_KLASSEN.map(function(k){ return '<option value="' + k[0] + '">' + esc(k[1]) + "</option>"; }).join("");
    return '<div class="b-filter" id="bF"><div class="b-fg"><span class="lab">Domäne</span>' + w + '</div><div class="b-fg"><span class="lab">Stufe</span>' + s + '</div><div class="b-fg">' + t + '</div>' +
      '<div class="b-fg"><select class="b-sel" id="bK" onchange="DHB.fk(this.value)" aria-label="Klasse">' + kl + '</select><input class="b-suche" id="bQ" type="search" placeholder="Suche" oninput="DHB.fq(this.value)"><span class="b-reset" id="bR" onclick="DHB.fr()">Zurücksetzen</span></div><span class="b-zahl" id="bZ"></span></div>';
  }
  function upd(){
    var F = document.getElementById("bF"); if(!F) return;
    [].forEach.call(F.querySelectorAll(".b-fw"), function(e){ e.classList.toggle("aus", S.dom.length > 0 && S.dom.indexOf(e.dataset.d) < 0); });
    [].forEach.call(F.querySelectorAll(".b-st"), function(e){ e.classList.toggle("an", S.st.indexOf(+e.dataset.s) >= 0); });
    [].forEach.call(F.querySelectorAll(".b-chip"), function(e){ e.classList.toggle("an", e.dataset.t === S.typ); });
    document.getElementById("bK").value = S.kl;
    document.getElementById("bR").style.display = (S.dom.length || S.st.length || S.typ || S.kl || S.q) ? "" : "none";
    var L = filt(); document.getElementById("bZ").textContent = L.length + (L.length === 1 ? " Karte" : " Karten");
    var G = document.getElementById("bG");
    G.innerHTML = L.length ? L.map(function(k){ return karte(k); }).join("") : '<div class="b-leer">Keine Karte passt zu diesen Filtern.</div>';
  }
  DHB.fd = function(id){ var i = S.dom.indexOf(id); if(i >= 0) S.dom.splice(i, 1); else S.dom.push(id); S.kl = ""; upd(); };
  DHB.fs = function(n){ var i = S.st.indexOf(n); if(i >= 0) S.st.splice(i, 1); else S.st.push(n); upd(); };
  DHB.ft = function(t){ S.typ = t; upd(); };
  DHB.fk = function(id){
    S.kl = id;
    if(id){ var k = DH_KLASSEN.filter(function(x){ return x[0] === id; })[0]; S.dom = [dmKey(k[3])[0], dmKey(k[4])[0]]; } else S.dom = [];
    upd();
  };
  DHB.fq = function(v){ S.q = v; var L = filt(), G = document.getElementById("bG"); G.innerHTML = L.length ? L.map(function(k){ return karte(k); }).join("") : '<div class="b-leer">Keine Karte passt zu diesen Filtern.</div>'; document.getElementById("bZ").textContent = L.length + (L.length === 1 ? " Karte" : " Karten"); document.getElementById("bR").style.display = (S.dom.length || S.st.length || S.typ || S.kl || S.q) ? "" : "none"; };
  DHB.fr = function(){ S = {dom: [], st: [], typ: "", kl: "", q: ""}; document.getElementById("bQ").value = ""; upd(); };

  /* ---------- Karte groß ---------- */
  function zoom(i){
    var k = ZL[i]; if(!k) return; ZI = i;
    var d = dm(k.d), m = document.querySelector(".modal.b-m");
    if(!m){ m = document.createElement("div"); m.className = "modal b-m"; m.onclick = function(e){ if(e.target === m) m.remove(); }; document.body.appendChild(m); }
    m.innerHTML = '<div><button class="b-zn" aria-label="Vorherige Karte" ' + (i <= 0 ? "disabled" : "") + ' onclick="event.stopPropagation();DHB.zgo(-1)">‹</button><div class="b-zk">' + karte(k, true) + '</div><button class="b-zn" aria-label="Nächste Karte" ' + (i >= ZL.length - 1 ? "disabled" : "") + ' onclick="event.stopPropagation();DHB.zgo(1)">›</button></div>' +
      '<div class="b-zinfo">' + esc(d[1]) + " · Stufe " + k.st + " · " + TYP[k.t] + " · " + esc(k.en) + pgl(k.p) + "</div>";
  }
  DHB.zoom = function(id){
    ZL = filt(); var i = ZL.map(function(k){ return k.id; }).indexOf(id);
    if(i < 0){ ZL = alle(); i = ZL.map(function(k){ return k.id; }).indexOf(id); }
    zoom(i);
  };
  DHB.zgo = function(d){ if(ZL[ZI + d]) zoom(ZI + d); };
  document.addEventListener("keydown", function(e){
    if(!document.querySelector(".modal.b-m") || e.ctrlKey || e.metaKey || e.altKey) return;
    if(e.key === "ArrowLeft"){ DHB.zgo(-1); e.preventDefault(); e.stopPropagation(); }
    else if(e.key === "ArrowRight"){ DHB.zgo(1); e.preventDefault(); e.stopPropagation(); }
  }, true);

  /* ---------- Ansicht ---------- */
  function kopfUebersicht(){
    var I = DH_DOM_INFO;
    var tiles = D.map(function(d){ return '<a class="b-dk" href="#ch/domaenen/' + d[0] + '">' + wim(d) + "<div><h3>" + esc(d[1]) + "</h3><p>" + esc(I.domaenen[d[0]].x) + "</p></div></a>"; }).join("");
    var el = I.lesen.el.map(function(e, i){ return "<div><b><i>" + (i + 1) + "</i>" + esc(e[0]) + "</b><p>" + esc(e[1]) + "</p></div>"; }).join("");
    return '<div class="b-kopf"><h1>Domänen' + pgl(I.einleitung.p) + '</h1><div class="strich"></div><p class="b-einl">' + esc(I.einleitung.x) + '</p><div class="b-dgrid">' + tiles + "</div>" +
      '<div class="b-lesen"><h2>' + esc(I.lesen.t) + pgl(I.lesen.p) + '</h2><div class="strich"></div><div class="b-einl">' + I.lesen.x.map(function(x){ return "<p>" + esc(x) + "</p>"; }).join("") + '</div><div class="b-elem">' + el + "</div></div></div>";
  }
  function kopfDomaene(d){
    var I = DH_DOM_INFO.domaenen[d[0]], ks = (DH_KARTEN[d[0]] || []);
    var kl = DH_KLASSEN.filter(function(k){ return k[3] === d[3] || k[4] === d[3]; }).map(function(k){ return '<a href="#ch/klassen/' + k[0] + '">' + esc(k[1]) + "</a>"; }).join(", ");
    var n = function(t){ return ks.filter(function(k){ return k.t === t; }).length; };
    return '<div class="b-kopf"><div class="b-einstieg"><span class="b-big' + (d[4] ? " d" : "") + '" style="background-image:url(' + UI("banner-" + d[3]) + ')"><img src="' + UI("ico-" + d[3]) + '" alt=""></span><div><h1>' + esc(d[1]) + pgl(I.p) + '</h1><div class="strich"></div><p class="b-einl">' + esc(I.x) + "</p>" +
      '<div class="b-meta"><span><b>Klassen</b>' + kl + "</span><span><b>Karten</b>" + ks.length + " · " + n("zauber") + " Zauber · " + n("faehigkeit") + " Fähigkeiten" + (n("grimoire") ? " · " + n("grimoire") + " Grimoires" : "") + '</span><a href="#ch/domaenen">Alle Domänen</a></div></div></div></div>';
  }
  DH.view("ch/domaenen", function(a){
    var d = a[0] && dm(a[0]);
    S = {dom: d ? [d[0]] : [], st: [], typ: "", kl: "", q: ""};
    var open = a[1];
    setTimeout(function(){ upd(); if(open) DHB.zoom(open); }, 0);
    return '<div class="b-seite">' + (d ? kopfDomaene(d) : kopfUebersicht()) + leiste() + '<div class="b-grid" id="bG"></div></div>';
  });

  GSuche.add(function(add){
    alle().forEach(function(k){ var d = dm(k.d); add(k.n, "Domänenkarten", "#ch/domaenen/" + k.d + "/" + k.id, [k.n, k.en, d[1], d[2], TYP[k.t], "Stufe " + k.st, k.x]); });
  });
})();
