/* Atlas: Vollbild-Karten mit Zoom, Ebenen, Info-Panel, Zeitleiste und Suche */
(function(){
  var A = null, PANB = 410;
  function E(s){ return String(s == null ? "" : s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
  function D(){ return COS_ATLAS[A.set]; }
  function K(){ return D().karten[A.k]; }

  window.atVoll = function(an){
    var b = document.body, on = an == null ? !b.classList.contains("atvoll") : an, d = document.documentElement;
    b.classList.toggle("atvoll", on);
    try{ if(on && d.requestFullscreen && !document.fullscreenElement) d.requestFullscreen().catch(function(){}); if(!on && document.fullscreenElement) document.exitFullscreen(); }catch(e){}
    setTimeout(function(){ atTop(); if(A) fit(); }, 60);
  };
  document.addEventListener("fullscreenchange", function(){ if(!document.fullscreenElement && document.body.classList.contains("atvoll")) atVoll(false); });
  window.atlasHtml = function(){ return '<div class="atl" id="atl"></div>'; };
  window.atlasInit = function(set, oid){
    var D0 = COS_ATLAS[set], k = 0;
    if(oid) D0.karten.forEach(function(kk, i){ kk.orte.forEach(function(o){ if(o.id === oid) k = i; }); });
    A = {set:set, k:k, s:1, tx:0, ty:0, sel:null, pan:null, eb:{}, ev:null, tl:false, tf:"Alle", ptr:{}};
    bau(); karte(k, oid);
    atTop(); window.onresize = function(){ atTop(); fit(true); };
  };
  function atTop(){
    var a = document.getElementById("atl"); if(!a) return;
    var u = document.getElementById("unter"), t = document.getElementById("top"), b = 0;
    [t, u].forEach(function(x){ if(x && x.offsetParent !== null){ var r = x.getBoundingClientRect(); if(r.height) b = Math.max(b, r.bottom); } });
    a.style.top = b + "px";
  }
  document.addEventListener("keydown", function(e){
    if(!document.getElementById("atl")) return;
    if(e.key === "h" || e.key === "H") setTimeout(function(){ atTop(); fit(true); }, 30);
    if(/INPUT/.test((e.target || {}).tagName || "")) return;
    if(e.key === "v" || e.key === "V") atVoll();
    if(e.key === "+" || e.key === "=") zoomUm(1.4);
    if(e.key === "-") zoomUm(1 / 1.4);
  });

  function bau(){
    var D0 = D(), h = '<div class="atv" id="atv"><div class="atw" id="atw"><img id="atimg" alt="" draggable="false"><svg class="atfx" id="atfx" viewBox="0 0 1000 1000" preserveAspectRatio="none"></svg></div><div class="atpins" id="atpins"></div></div>';
    h += '<div class="attop"><div class="atseg">' + D0.karten.map(function(k, i){ return '<button data-k="' + i + '">' + E(k.n) + "</button>"; }).join("") + '</div>' +
      '<div class="atsuch"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><input id="atq" placeholder="Ort suchen …" autocomplete="off"><div class="atsr" id="atsr"></div></div></div>';
    h += '<div class="ateb" id="ateb"></div><div class="atleg" id="atleg"></div>';
    h += '<div class="atzoom"><button data-z="1">+</button><button data-z="-1">−</button><button data-z="v" title="Vollbild (v)"><svg viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/></svg></button><button data-z="0" title="Ganze Karte"><svg viewBox="0 0 24 24"><rect x="4" y="6" width="16" height="12" rx="1.5"/><path d="M9 6v12M15 6v12"/></svg></button></div>';
    h += '<aside class="atpan" id="atpan"></aside>';
    if(D0.zeit) h += '<div class="attl" id="attl"></div>';
    var a = document.getElementById("atl"); a.innerHTML = h;
    [].forEach.call(a.querySelectorAll(".atseg button"), function(b){ b.onclick = function(){ karte(+b.dataset.k); }; });
    [].forEach.call(a.querySelectorAll(".atzoom button"), function(b){ b.onclick = function(){ if(b.dataset.z === "v"){ atVoll(); return; } var z = +b.dataset.z; if(z) zoomUm(z > 0 ? 1.5 : 1 / 1.5); else fit(); }; });
    var q = document.getElementById("atq");
    q.oninput = suche; q.onfocus = suche;
    q.onkeydown = function(e){ if(e.key === "Escape"){ q.value = ""; suche(); q.blur(); } if(e.key === "Enter"){ var f = document.querySelector("#atsr a"); if(f) f.click(); } };
    document.addEventListener("pointerdown", function(e){ if(!e.target.closest || !e.target.closest(".atsuch")){ var s = document.getElementById("atsr"); if(s) s.innerHTML = ""; } }, true);
    gesten();
    if(D0.zeit) zeit();
  }

  function karte(i, oid){
    A.k = i; A.sel = null; A.ev = null;
    var k = K(), img = document.getElementById("atimg"), w = document.getElementById("atw");
    [].forEach.call(document.querySelectorAll(".atseg button"), function(b){ b.classList.toggle("on", +b.dataset.k === i); });
    document.querySelector(".atseg").classList.toggle("aus", D().karten.length < 2);
    img.src = k.src; w.style.width = k.w + "px"; w.style.height = k.h + "px"; img.style.width = k.w + "px"; img.style.height = k.h + "px";
    k.ebenen.forEach(function(e){ if(A.eb[k.id + e[0]] == null) A.eb[k.id + e[0]] = !!e[2]; });
    ebenen(); fx(); panel(null);
    fit(true);
    var o = oid && k.orte.filter(function(x){ return x.id === oid; })[0];
    if(o) setTimeout(function(){ waehle(o); }, 60);
    if(A.tl) zeit();
  }

  /* ---------- Ansicht ---------- */
  function vp(){ var v = document.getElementById("atv"); return {w:v.clientWidth, h:v.clientHeight}; }
  function s0(){ var k = K(), v = vp(), r = Math.min(v.w / k.w, (v.h - (A.tl ? 150 : 0)) / k.h); return r * 0.96; }
  function smax(){ return Math.max(s0() * 2, 1.25); }
  function fit(sofort){
    var k = K(), v = vp(), s = s0(), hh = v.h - (A.tl ? 150 : 0);
    ziel(s, (v.w - k.w * s) / 2, (hh - k.h * s) / 2 + 10, sofort);
  }
  function klemm(){
    var k = K(), v = vp(), s = A.s, W = k.w * s, H = k.h * s, m = 120;
    A.tx = Math.min(v.w - m, Math.max(m - W, A.tx)); A.ty = Math.min(v.h - m, Math.max(m - H, A.ty));
  }
  function setz(){
    klemm();
    document.getElementById("atw").style.transform = "translate(" + A.tx + "px," + A.ty + "px) scale(" + A.s + ")";
    pins();
  }
  var anim = null;
  function ziel(s, tx, ty, sofort){
    s = Math.max(s0() * 0.85, Math.min(smax(), s));
    if(anim) cancelAnimationFrame(anim);
    if(sofort){ A.s = s; A.tx = tx; A.ty = ty; setz(); return; }
    var a = {s:A.s, tx:A.tx, ty:A.ty}, t0 = performance.now(), d = 480;
    (function f(t){ var p = Math.min(1, (t - t0) / d), e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      A.s = a.s + (s - a.s) * e; A.tx = a.tx + (tx - a.tx) * e; A.ty = a.ty + (ty - a.ty) * e; setz();
      if(p < 1) anim = requestAnimationFrame(f); else anim = null; })(t0);
  }
  function zoomUm(f, cx, cy){
    var v = vp(); if(cx == null){ cx = (v.w - (A.pan ? PANB : 0)) / 2; cy = v.h / 2; }
    var s = Math.max(s0() * 0.85, Math.min(smax(), A.s * f)), r = s / A.s;
    ziel(s, cx - (cx - A.tx) * r, cy - (cy - A.ty) * r);
  }
  function hin(o, s){
    var k = K(), v = vp(), sw = s || Math.max(A.s, Math.min(smax(), s0() * (o.typ === "nation" ? 1.7 : 2.4)));
    var cw = v.w - (A.pan ? PANB : 0), ch = v.h - (A.tl ? 150 : 0);
    ziel(sw, cw / 2 - o.x * k.w * sw, ch / 2 - o.y * k.h * sw);
  }

  /* ---------- Gesten ---------- */
  function gesten(){
    var v = document.getElementById("atv"), P = A.ptr, last = null, moved = 0;
    v.addEventListener("wheel", function(e){ e.preventDefault(); var r = v.getBoundingClientRect();
      var f = Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0016)); var s = Math.max(s0() * 0.85, Math.min(smax(), A.s * f)), q = s / A.s;
      if(anim){ cancelAnimationFrame(anim); anim = null; }
      var cx = e.clientX - r.left, cy = e.clientY - r.top; A.tx = cx - (cx - A.tx) * q; A.ty = cy - (cy - A.ty) * q; A.s = s; setz(); }, {passive:false});
    v.addEventListener("pointerdown", function(e){ if(e.target.closest(".atp")) return; v.setPointerCapture(e.pointerId); P[e.pointerId] = {x:e.clientX, y:e.clientY}; moved = 0; last = null; if(anim){ cancelAnimationFrame(anim); anim = null; } v.classList.add("zieh"); });
    v.addEventListener("pointermove", function(e){
      if(!P[e.pointerId]) return; var ids = Object.keys(P), o = P[e.pointerId], dx = e.clientX - o.x, dy = e.clientY - o.y;
      if(ids.length === 1){ A.tx += dx; A.ty += dy; moved += Math.abs(dx) + Math.abs(dy); P[e.pointerId] = {x:e.clientX, y:e.clientY}; setz(); return; }
      P[e.pointerId] = {x:e.clientX, y:e.clientY};
      var a = P[ids[0]], b = P[ids[1]], d = Math.hypot(a.x - b.x, a.y - b.y), r = v.getBoundingClientRect(), cx = (a.x + b.x) / 2 - r.left, cy = (a.y + b.y) / 2 - r.top;
      if(last){ var s = Math.max(s0() * 0.85, Math.min(smax(), A.s * d / last.d)), q = s / A.s; A.tx = cx - (cx - A.tx) * q + (cx - last.cx); A.ty = cy - (cy - A.ty) * q + (cy - last.cy); A.s = s; setz(); }
      last = {d:d, cx:cx, cy:cy}; moved = 99;
    });
    function up(e){ delete P[e.pointerId]; last = null; if(!Object.keys(P).length) v.classList.remove("zieh"); }
    v.addEventListener("pointerup", up); v.addEventListener("pointercancel", up);
    v.addEventListener("dblclick", function(e){ if(e.target.closest(".atp")) return; var r = v.getBoundingClientRect(); zoomUm(1.8, e.clientX - r.left, e.clientY - r.top); });
  }

  /* ---------- Pins ---------- */
  function sichtbar(o){
    var k = K(), on = function(id){ return A.eb[k.id + id]; }, rel = A.s / s0();
    if(o === A.sel) return true;
    if(A.ev && A.ev.ort === o.id) return true;
    if(on("eidtor") && o.eid) return true;
    if(o.typ === "nation") return on("nation") !== false;
    if(o.typ === "ort") return on("ort") !== false;
    return on("stadt") !== false && (rel >= 1.55 || (k.orte.length < 14));
  }
  function pins(){
    var k = K(), box = document.getElementById("atpins"); if(!box) return;
    if(!box.dataset.k || box.dataset.k !== k.id){
      box.dataset.k = k.id;
      box.innerHTML = k.orte.map(function(o, i){
        var bild = o.ico || o.img;
        return '<div class="atp t-' + o.typ + (o.l ? " l" : "") + (bild ? "" : " ohne") + '" data-i="' + i + '"><i' + (bild ? ' style="background-image:url(img/' + bild + '.webp)"' : "") + '></i><s class="eid"></s><b>' + E(o.n) + "</b></div>";
      }).join("");
      [].forEach.call(box.children, function(p){ p.onclick = function(e){ e.stopPropagation(); waehle(k.orte[+p.dataset.i]); }; });
    }
    var eid = A.eb[k.id + "eidtor"];
    [].forEach.call(box.children, function(p){
      var o = k.orte[+p.dataset.i], vis = sichtbar(o);
      p.style.display = vis ? "" : "none"; if(!vis) return;
      p.style.transform = "translate(" + (A.tx + o.x * k.w * A.s) + "px," + (A.ty + o.y * k.h * A.s) + "px)" + (o.l ? " translateX(-100%)" : "");
      p.classList.toggle("on", o === A.sel); p.classList.toggle("mit-eid", !!(eid && o.eid));
      p.classList.toggle("ev", !!(A.ev && A.ev.ort === o.id));
    });
  }

  /* ---------- Ebenen ---------- */
  function ebenen(){
    var k = K(), el = document.getElementById("ateb");
    el.innerHTML = '<button class="atebk" onclick="this.parentNode.classList.toggle(\'zu\')"><svg viewBox="0 0 24 24"><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/></svg><span>Ebenen</span></button><div class="atebl">' + k.ebenen.map(function(e){
      return '<label class="' + (A.eb[k.id + e[0]] ? "on" : "") + '" data-e="' + e[0] + '"><s></s>' + E(e[1]) + "</label>"; }).join("") + "</div>";
    [].forEach.call(el.querySelectorAll("label"), function(l){ l.onclick = function(){ var id = k.id + l.dataset.e; A.eb[id] = !A.eb[id]; l.classList.toggle("on", A.eb[id]); fx(); pins(); }; });
  }
  function fx(){
    var k = K(), svg = document.getElementById("atfx"), h = "", leg = "";
    if(A.eb[k.id + "bund"] && k.bund){
      var c = {}; k.bund.leg.forEach(function(l){ c[l[0]] = l[2]; });
      h += '<defs>' + k.bund.leg.map(function(l){ return '<radialGradient id="bg' + l[0] + '"><stop offset="0" stop-color="' + l[2] + '" stop-opacity=".78"/><stop offset=".65" stop-color="' + l[2] + '" stop-opacity=".5"/><stop offset="1" stop-color="' + l[2] + '" stop-opacity="0"/></radialGradient>'; }).join("") + "</defs>";
      h += k.bund.fl.map(function(f){ return '<ellipse cx="' + f[0] * 1000 + '" cy="' + f[1] * 1000 + '" rx="' + f[2] * 1000 + '" ry="' + f[3] * 1000 + '" fill="url(#bg' + f[4] + ')"/>'; }).join("");
      leg += '<h5>' + E(k.bund.titel) + "</h5>" + k.bund.leg.map(function(l){ return '<span><i style="background:' + l[2] + '"></i>' + E(l[1]) + "</span>"; }).join("");
    }
    if(A.eb[k.id + "sturm"]){
      h += '<defs><marker id="atpf" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 10 5 0 10z" fill="#e9f6ff"/></marker></defs>';
      [[.30,.46],[.40,.6],[.38,.33],[.48,.75]].forEach(function(p, i){
        var y = p[1] * 1000, x2 = p[0] * 1000;
        h += '<path class="atst" style="animation-delay:' + i * -.7 + 's" d="M 990 ' + (y - 40) + ' C 800 ' + (y - 90) + ", 600 " + (y + 30) + ", " + x2 + " " + y + '" marker-end="url(#atpf)"/>';
      });
      leg += '<h5>Großstürme</h5><span><i class="pf"></i>Ziehen vom Ursprung im Osten nach Westen</span>';
    }
    if(A.eb[k.id + "eidtor"]) leg += '<h5>Eidtore</h5><span><i class="dia"></i>Zehn Eidtore, alle mit Urithiru verbunden</span>';
    svg.innerHTML = h;
    var L = document.getElementById("atleg"); L.innerHTML = leg; L.style.display = leg ? "" : "none";
  }

  /* ---------- Panel ---------- */
  function waehle(o){ A.sel = o; panel(o); hin(o); pins(); }
  function panel(o){
    var p = document.getElementById("atpan"); A.pan = o;
    document.getElementById("atl").classList.toggle("mitpan", !!o);
    if(!o){ p.classList.remove("auf"); return; }
    var k = K(), kopf;
    if(o.img) kopf = '<div class="atpb" style="background-image:url(img/' + o.img + '.webp)">';
    else { var z = 1.1, bw = k.w * z * 410 / k.w * 2.2; kopf = '<div class="atpb karte" style="background-image:url(' + k.src + ");background-size:" + bw + "px auto;background-position:" + (205 - o.x * bw) + "px " + (115 - o.y * bw * k.h / k.w) + 'px">'; }
    p.innerHTML = kopf + '<button class="atx" title="Schließen">×</button><h2>' + E(o.n) + "</h2></div>" +
      '<div class="atpi">' + ((o.tags || []).length || o.eid ? '<div class="attags">' + (o.tags || []).map(function(t){ return "<span>" + E(t) + "</span>"; }).join("") + (o.eid && (o.tags || []).indexOf("Eidtor") < 0 ? '<span class="e">Eidtor</span>' : "") + "</div>" : "") +
      "<p>" + E(o.t) + "</p>" + (o.f && o.f.length ? "<dl>" + o.f.map(function(f){ return "<dt>" + E(f[0]) + "</dt><dd>" + E(f[1]) + "</dd>"; }).join("") + "</dl>" : "") +
      '<div class="atgo">' + (o.zu != null ? '<a class="h" data-zu="' + o.zu + '">' + E(D().karten[o.zu].n) + ' öffnen →</a>' : "") + (o.kap ? '<a class="h" onclick="go(\'' + o.kap + '\')">Zum Kapitel →</a>' : "") + (o.cm ? '<a class="cm" href="https://coppermind.net/wiki/' + o.cm + '" target="_blank" rel="noopener">Coppermind ↗</a>' : "") + "</div></div>";
    var zb = p.querySelector("[data-zu]"); if(zb) zb.onclick = function(){ karte(+zb.dataset.zu); };
    p.querySelector(".atx").onclick = function(){ A.sel = null; panel(null); pins(); };
    p.classList.add("auf");
  }

  /* ---------- Suche ---------- */
  function suche(){
    var q = document.getElementById("atq").value.trim().toLowerCase(), box = document.getElementById("atsr");
    if(!q){ box.innerHTML = ""; return; }
    var t = [];
    D().karten.forEach(function(k, ki){ k.orte.forEach(function(o){ var n = o.n.toLowerCase(); if(n.indexOf(q) >= 0 || (o.tags || []).join(" ").toLowerCase().indexOf(q) >= 0) t.push({o:o, k:ki, w:n.indexOf(q) === 0 ? 0 : 1}); }); });
    t.sort(function(a, b){ return a.w - b.w || a.o.n.localeCompare(b.o.n); }); t = t.slice(0, 8);
    var ev = D().zeit ? D().zeit.ev.filter(function(e){ return e.n.toLowerCase().indexOf(q) >= 0; }).slice(0, 3) : [];
    box.innerHTML = (t.length ? "<h5>Orte</h5>" + t.map(function(r, i){ var b = r.o.ico || r.o.img;
      return '<a data-r="' + i + '"><i' + (b ? ' style="background-image:url(img/' + b + '.webp)"' : ' class="ohne"') + '></i><span><b>' + E(r.o.n) + "</b><small>" + E(D().karten[r.k].n + (r.o.tags && r.o.tags[0] ? " · " + r.o.tags[0] : "")) + "</small></span></a>"; }).join("") : "") +
      (ev.length ? "<h5>Zeitleiste</h5>" + ev.map(function(e){ return '<a data-e="' + D().zeit.ev.indexOf(e) + '"><i class="ohne ev"></i><span><b>' + E(e.n) + "</b><small>" + E(e.w) + "</small></span></a>"; }).join("") : "") +
      (!t.length && !ev.length ? '<div class="leer">Nichts gefunden</div>' : "");
    [].forEach.call(box.querySelectorAll("a"), function(a){ a.onclick = function(){
      box.innerHTML = ""; document.getElementById("atq").value = ""; document.getElementById("atq").blur();
      if(a.dataset.e != null){ if(!A.tl){ A.tl = true; zeit(); } evWahl(+a.dataset.e); return; }
      var r = t[+a.dataset.r]; if(r.k !== A.k) karte(r.k); setTimeout(function(){ waehle(r.o); }, r.k !== A.k ? 80 : 0); }; });
  }

  /* ---------- Zeitleiste ---------- */
  function zeit(){
    var Z = D().zeit, el = document.getElementById("attl"); if(!Z || !el) return;
    var nur = K().id === D().karten[0].id;
    el.classList.toggle("auf", A.tl); document.getElementById("atl").classList.toggle("mittl", A.tl);
    if(!A.tl){ el.innerHTML = '<button class="attlk">Zeitleiste <span>▴</span></button>'; el.querySelector("button").onclick = function(){ A.tl = true; zeit(); fit(); }; return; }
    var ev = Z.ev.filter(function(e){ return A.tf === "Alle" || (e.tags || []).indexOf(A.tf) >= 0; }), n = Z.epochen.length, h = "";
    h += '<button class="attlk zu">Zeitleiste <span>▾</span></button><div class="attf">' + ["Alle"].concat(Z.tags).map(function(t){ return '<button class="' + (t === A.tf ? "on" : "") + '">' + E(t) + "</button>"; }).join("") + "</div>";
    h += '<div class="atax">';
    Z.epochen.forEach(function(ep, i){ h += '<div class="atep" style="left:' + (i / n * 100) + "%;width:" + (100 / n) + '%"><span>' + E(ep) + "</span></div>"; });
    Z.epochen.forEach(function(ep, i){
      var es = ev.filter(function(e){ return e.e === i; });
      es.forEach(function(e, j){ var x = (i + (j + 1) / (es.length + 1)) / n * 100, gi = Z.ev.indexOf(e);
        h += '<button class="atev' + (A.ev === e ? " on" : "") + '" data-e="' + gi + '" style="left:' + x + '%" title="' + E(e.n) + '"></button>'; });
    });
    h += "</div>";
    if(A.ev){ var gi = Z.ev.indexOf(A.ev), es = ev.filter(function(e){ return e.e === A.ev.e; }), j = es.indexOf(A.ev), x = j < 0 ? 50 : (A.ev.e + (j + 1) / (es.length + 1)) / n * 100;
      h += '<div class="atevk" style="left:clamp(150px,' + x + '%,calc(100% - 170px))"><button class="atx">×</button><small>' + E(A.ev.w) + "</small><h4>" + E(A.ev.n) + "</h4><p>" + E(A.ev.t) + '</p><div class="atgo">' +
        (A.ev.kap ? '<a class="h" onclick="go(\'' + A.ev.kap + '\')">Zum Kapitel →</a>' : "") + '<a class="nx" data-d="-1">‹</a><a class="nx" data-d="1">›</a></div></div>';
      void gi; }
    el.innerHTML = h;
    el.querySelector(".attlk").onclick = function(){ A.tl = false; A.ev = null; zeit(); pins(); fit(); };
    [].forEach.call(el.querySelectorAll(".attf button"), function(b){ b.onclick = function(){ A.tf = b.textContent; if(A.ev && A.tf !== "Alle" && (A.ev.tags || []).indexOf(A.tf) < 0) A.ev = null; zeit(); }; });
    [].forEach.call(el.querySelectorAll(".atev"), function(b){ b.onclick = function(){ evWahl(+b.dataset.e); }; });
    var x = el.querySelector(".atevk .atx"); if(x) x.onclick = function(){ A.ev = null; zeit(); pins(); };
    [].forEach.call(el.querySelectorAll(".atevk .nx"), function(b){ b.onclick = function(){ var i = ev.indexOf(A.ev) + +b.dataset.d; if(i >= 0 && i < ev.length) evWahl(Z.ev.indexOf(ev[i])); }; });
    void nur;
  }
  function evWahl(i){
    var e = D().zeit.ev[i]; A.ev = e;
    if(A.k !== (e.k || 0)) karte(e.k || 0);
    zeit();
    var o = K().orte.filter(function(x){ return x.id === e.ort; })[0];
    if(o){ A.sel = null; panel(null); hin(o, Math.max(A.s, s0() * (o.typ === "nation" ? 1.4 : 1.9))); }
    pins();
  }
})();
