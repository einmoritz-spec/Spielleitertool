/* Atlas: Vollbild-Karten mit weichem Zoom, kollisionsfreien Beschriftungen, Ebenen, Info-Panel, Zeitleiste und Suche */
(function(){
  var A = null, PANB = 420, TLH = 150;
  function E(s){ return String(s == null ? "" : s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
  function D(){ return COS_ATLAS[A.set]; }
  function K(){ return D().karten[A.k]; }
  function $(id){ return document.getElementById(id); }
  var TYPN = {nation:"Gebiete", ort:"Schauplätze", stadt:"Städte"};
  var PRI = {nation:2, ort:3, stadt:4}, TYP1 = {nation:"Region", ort:"Schauplatz", stadt:"Stadt"};

  window.atVoll = function(an){
    var b = document.body, on = an == null ? !b.classList.contains("atvoll") : an, d = document.documentElement;
    b.classList.toggle("atvoll", on);
    try{ if(on && d.requestFullscreen && !document.fullscreenElement) d.requestFullscreen().catch(function(){}); if(!on && document.fullscreenElement) document.exitFullscreen(); }catch(e){}
    setTimeout(function(){ atTop(); if(A) fit(true); }, 80);
  };
  document.addEventListener("fullscreenchange", function(){ if(!document.fullscreenElement && document.body.classList.contains("atvoll")) atVoll(false); });
  window.atlasHtml = function(){ return '<div class="axl" id="atl"></div>'; };
  window.atlasInit = function(set, oid){
    var D0 = COS_ATLAS[set], k = 0;
    if(oid) D0.karten.forEach(function(kk, i){ kk.orte.forEach(function(o){ if(o.id === oid) k = i; }); });
    A = {set:set, k:k, s:1, tx:0, ty:0, sel:null, pan:null, eb:{}, ev:null, tl:false, tf:"Alle", ptr:{}, zt:null, hov:null};
    bau(); karte(k, oid, true);
    atTop(); window.onresize = function(){ atTop(); fit(true); };
  };
  function atTop(){
    var a = $("atl"); if(!a) return;
    var u = $("unter"), t = $("top"), b = 0;
    if(!document.body.classList.contains("atvoll")) [t, u].forEach(function(x){ if(x && x.offsetParent !== null){ var r = x.getBoundingClientRect(); if(r.height) b = Math.max(b, r.bottom); } });
    a.style.top = b + "px";
  }
  function offen(){ return document.activeElement === $("atq") || ($("atsr") && $("atsr").innerHTML) || ($("ateb") && $("ateb").classList.contains("auf")); }
  document.addEventListener("keydown", function(e){
    if(!$("atl") || !A) return;
    var inp = /INPUT|TEXTAREA/.test((e.target || {}).tagName || "");
    if(e.key === "Escape"){
      if(inp || offen()){ e.stopImmediatePropagation(); e.preventDefault(); var q = $("atq"); q.value = ""; $("atsr").innerHTML = ""; q.blur(); $("ateb").classList.remove("auf"); return; }
      if(A.sel || A.ev){ e.stopImmediatePropagation(); e.preventDefault(); A.sel = null; A.ev = null; panel(null); if(A.tl) zeit(); pins(); return; }
      if(document.body.classList.contains("atvoll")){ e.stopImmediatePropagation(); e.preventDefault(); atVoll(false); return; }
      return;
    }
    if(e.key === "h" || e.key === "H") setTimeout(function(){ atTop(); fit(true); }, 30);
    if(inp) return;
    if(e.key === "/"){ e.preventDefault(); $("atq").focus(); return; }
    if(e.key === "v" || e.key === "V") atVoll();
    if(e.key === "+" || e.key === "=") zoomUm(1.5);
    if(e.key === "-") zoomUm(1 / 1.5);
    if(e.key === "0") fit();
  }, true);

  /* ---------- Gerüst ---------- */
  var IC = {
    such:'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg>',
    eb:'<svg viewBox="0 0 24 24"><path d="m12 3.5 8.5 4.6-8.5 4.6-8.5-4.6Z"/><path d="m3.5 12.2 8.5 4.6 8.5-4.6"/><path d="m3.5 16.2 8.5 4.6 8.5-4.6"/></svg>',
    plus:'<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
    minus:'<svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg>',
    fit:'<svg viewBox="0 0 24 24"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>',
    voll:'<svg viewBox="0 0 24 24"><path d="M9 4H4v5M20 9V4h-5M15 20h5v-5M4 15v5h5"/><rect x="8" y="8" width="8" height="8" rx="1"/></svg>',
    zeit:'<svg viewBox="0 0 24 24"><path d="M3 12h18"/><circle cx="7" cy="12" r="2"/><circle cx="14" cy="12" r="2"/><path d="M7 5v3M14 16v3M19 5v3"/></svg>'
  };
  function bau(){
    var D0 = D(), h = '<div class="axv" id="atv"><div class="axw" id="atw"><img id="atimg" alt="" draggable="false"><svg class="axfx" id="atfx" viewBox="0 0 1000 1000" preserveAspectRatio="none"></svg></div><div class="axpins" id="atpins"></div></div>';
    h += '<div class="axbar ui"><div class="axseg" id="atseg">' + D0.karten.map(function(k, i){ return '<button data-k="' + i + '">' + E(k.n) + "</button>"; }).join("") + "</div>" +
      '<label class="axsuch">' + IC.such + '<input id="atq" placeholder="Ort suchen" autocomplete="off" spellcheck="false"><kbd>/</kbd></label><div class="axsr" id="atsr"></div></div>';
    h += '<div class="axeb ui" id="ateb"><button class="axrund" id="atebk" aria-label="Ebenen">' + IC.eb + '<em>Ebenen</em></button><div class="axebl" id="atebl"></div></div><div class="axleg ui" id="atleg"></div>';
    h += '<div class="axzoom ui"><button data-z="1" aria-label="Vergrößern">' + IC.plus + '<em>Vergrößern</em></button><button data-z="-1" aria-label="Verkleinern">' + IC.minus + '<em>Verkleinern</em></button><button data-z="0" aria-label="Ganze Karte">' + IC.fit + '<em>Ganze Karte</em></button><button data-z="v" aria-label="Vollbild">' + IC.voll + '<em>Vollbild</em></button></div>';
    h += '<div class="axtip" id="attip"></div><aside class="axpan" id="atpan"></aside>';
    if(D0.zeit) h += '<div class="axtl" id="attl"></div>';
    var a = $("atl"); a.innerHTML = h;
    [].forEach.call(a.querySelectorAll(".axseg button"), function(b){ b.onclick = function(){ if(+b.dataset.k !== A.k) karte(+b.dataset.k); }; });
    [].forEach.call(a.querySelectorAll(".axzoom button"), function(b){ b.onclick = function(){ var z = b.dataset.z; if(z === "v"){ atVoll(); return; } z = +z; if(z) zoomUm(z > 0 ? 1.6 : 1 / 1.6); else fit(); }; });
    $("atebk").onclick = function(e){ e.stopPropagation(); $("ateb").classList.toggle("auf"); };
    var q = $("atq");
    q.oninput = suche; q.onfocus = suche;
    q.onkeydown = function(e){
      var l = [].slice.call(document.querySelectorAll("#atsr a")), i = l.indexOf(document.querySelector("#atsr a.f"));
      if(e.key === "ArrowDown" || e.key === "ArrowUp"){ e.preventDefault(); e.stopPropagation(); if(!l.length) return; i = (i + (e.key === "ArrowDown" ? 1 : -1) + l.length) % l.length; l.forEach(function(x, j){ x.classList.toggle("f", j === i); }); l[i].scrollIntoView({block:"nearest"}); }
      if(e.key === "ArrowLeft" || e.key === "ArrowRight") e.stopPropagation();
      if(e.key === "Enter"){ var f = document.querySelector("#atsr a.f") || l[0]; if(f) f.click(); }
    };
    document.addEventListener("pointerdown", function(e){
      if(!$("atl")) return;
      if(!e.target.closest(".axbar")){ var s = $("atsr"); if(s) s.innerHTML = ""; }
      if(!e.target.closest(".axeb")){ var eb = $("ateb"); if(eb) eb.classList.remove("auf"); }
    }, true);
    gesten();
    if(D0.zeit) zeit();
  }

  function karte(i, oid, erst){
    var neu = i !== A.k || erst;
    A.k = i; A.sel = null; A.ev = A.ev && (A.ev.k || 0) === i ? A.ev : null;
    var k = K(), img = $("atimg"), w = $("atw");
    [].forEach.call(document.querySelectorAll(".axseg button"), function(b){ b.classList.toggle("on", +b.dataset.k === i); });
    $("atseg").classList.toggle("aus", D().karten.length < 2);
    k.ebenen.forEach(function(e){ if(A.eb[k.id + e[0]] == null) A.eb[k.id + e[0]] = !!e[2]; });
    var setz0 = function(){
      img.src = k.src; w.style.width = k.w + "px"; w.style.height = k.h + "px"; img.style.width = k.w + "px"; img.style.height = k.h + "px";
      ebenen(); fx(); panel(null); fit(true);
      $("atl").classList.remove("wechsel");
      var o = oid && k.orte.filter(function(x){ return x.id === oid; })[0];
      if(o) setTimeout(function(){ waehle(o); }, 120);
      if(A.tl) zeit();
    };
    if(neu && !erst){ $("atl").classList.add("wechsel"); setTimeout(function(){ var im = new Image(); im.onload = im.onerror = setz0; im.src = k.src; }, 180); }
    else setz0();
  }

  /* ---------- Ansicht ---------- */
  function vp(){ var v = $("atv"); return {w:v.clientWidth, h:v.clientHeight}; }
  function frei(){ var v = vp(); return {w:v.w - (A.pan ? PANB : 0), h:v.h - (A.tl ? TLH : 0)}; }
  function sC(){ var k = K(), f = frei(); return Math.min((f.w - 40) / k.w, (f.h - 40) / k.h); }
  function s0(){ var k = K(), f = frei(); return document.documentElement.classList.contains("mob") ? Math.min((f.h - 30) / k.h, sC() * 2.4) : sC(); }
  function smin(){ return sC() * 0.8; }
  function smax(){ return Math.max(s0() * 2.5, Math.min(s0() * 7, 1.5)); }
  function fit(sofort){ var k = K(), f = frei(), s = s0(); ziel(s, (f.w - k.w * s) / 2, (f.h - k.h * s) / 2, sofort); }
  function klemm(s, tx, ty){
    var k = K(), v = vp(), W = k.w * s, H = k.h * s, m = Math.min(220, v.w / 3);
    return [Math.min(v.w - m, Math.max(m - W, tx)), Math.min(v.h - m, Math.max(m - H, ty))];
  }
  var raf = 0;
  function setz(){
    var c = klemm(A.s, A.tx, A.ty); A.tx = c[0]; A.ty = c[1];
    $("atw").style.transform = "translate3d(" + A.tx + "px," + A.ty + "px,0) scale(" + A.s + ")";
    if(!raf) raf = requestAnimationFrame(function(){ raf = 0; pins(); });
  }
  var anim = null;
  function stopp(){ if(anim){ cancelAnimationFrame(anim); anim = null; } A.zt = null; }
  function ziel(s, tx, ty, sofort, dauer){
    s = Math.max(smin(), Math.min(smax(), s));
    var c = klemm(s, tx, ty); tx = c[0]; ty = c[1];
    if(anim) cancelAnimationFrame(anim);
    A.zt = {s:s, tx:tx, ty:ty};
    if(sofort){ A.s = s; A.tx = tx; A.ty = ty; A.zt = null; setz(); return; }
    var a = {s:A.s, tx:A.tx, ty:A.ty}, t0 = performance.now(), d = dauer || 520;
    (function f(t){
      var p = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - p, 3);
      var ls = Math.log(a.s) + (Math.log(s) - Math.log(a.s)) * e, ns = Math.exp(ls), q = a.s === s ? e : (ns - a.s) / (s - a.s);
      A.s = ns; A.tx = a.tx + (tx - a.tx) * q; A.ty = a.ty + (ty - a.ty) * q; setz();
      if(p < 1) anim = requestAnimationFrame(f); else { anim = null; A.zt = null; }
    })(t0);
  }
  function zoomUm(f, cx, cy, dauer){
    var b = A.zt || {s:A.s, tx:A.tx, ty:A.ty}, fr = frei();
    if(cx == null){ cx = fr.w / 2; cy = fr.h / 2; }
    var s = Math.max(smin(), Math.min(smax(), b.s * f)), r = s / b.s;
    ziel(s, cx - (cx - b.tx) * r, cy - (cy - b.ty) * r, false, dauer);
  }
  function hin(o, s){
    var k = K(), fr = frei(), sw = s || Math.max(A.s, Math.min(smax(), s0() * (o.typ === "nation" ? 1.5 : 2.1)));
    ziel(sw, fr.w / 2 - o.x * k.w * sw, fr.h / 2 - o.y * k.h * sw);
  }

  /* ---------- Gesten ---------- */
  function gesten(){
    var v = $("atv"), P = A.ptr, last = null, moved = 0, vel = {x:0, y:0, t:0}, l = $("atl");
    v.addEventListener("wheel", function(e){
      e.preventDefault(); var r = v.getBoundingClientRect(), cx = e.clientX - r.left, cy = e.clientY - r.top;
      if(e.ctrlKey || Math.abs(e.deltaY) < 40 && e.deltaMode === 0 && !Number.isInteger(e.deltaY)){
        stopp(); var f = Math.exp(-e.deltaY * (e.ctrlKey ? 0.012 : 0.004)), s = Math.max(smin(), Math.min(smax(), A.s * f)), q = s / A.s;
        A.tx = cx - (cx - A.tx) * q; A.ty = cy - (cy - A.ty) * q; A.s = s; setz(); return;
      }
      zoomUm(Math.exp(-Math.sign(e.deltaY) * Math.min(Math.abs(e.deltaY), 200) * 0.0019), cx, cy, 240);
    }, {passive:false});
    v.addEventListener("pointerdown", function(e){
      if(e.target.closest(".axp")) return;
      v.setPointerCapture(e.pointerId); P[e.pointerId] = {x:e.clientX, y:e.clientY}; moved = 0; last = null; stopp();
      vel = {x:0, y:0, t:performance.now()}; tip(null);
    });
    v.addEventListener("pointermove", function(e){
      if(!P[e.pointerId]) return; var ids = Object.keys(P), o = P[e.pointerId], dx = e.clientX - o.x, dy = e.clientY - o.y;
      if(ids.length === 1){
        moved += Math.abs(dx) + Math.abs(dy); if(moved > 4) l.classList.add("zieh");
        var t = performance.now(), dt = Math.max(1, t - vel.t); vel = {x:vel.x * .6 + dx / dt * .4, y:vel.y * .6 + dy / dt * .4, t:t};
        A.tx += dx; A.ty += dy; P[e.pointerId] = {x:e.clientX, y:e.clientY}; setz(); return;
      }
      P[e.pointerId] = {x:e.clientX, y:e.clientY};
      var a = P[ids[0]], b = P[ids[1]], d = Math.hypot(a.x - b.x, a.y - b.y), r = v.getBoundingClientRect(), cx = (a.x + b.x) / 2 - r.left, cy = (a.y + b.y) / 2 - r.top;
      if(last){ var s = Math.max(smin(), Math.min(smax(), A.s * d / last.d)), q = s / A.s; A.tx = cx - (cx - A.tx) * q + (cx - last.cx); A.ty = cy - (cy - A.ty) * q + (cy - last.cy); A.s = s; setz(); }
      last = {d:d, cx:cx, cy:cy}; moved = 99; l.classList.add("zieh");
    });
    function up(e){
      if(!P[e.pointerId]) return; delete P[e.pointerId]; last = null;
      if(Object.keys(P).length) return;
      l.classList.remove("zieh");
      if(moved < 5 && e.type === "pointerup"){ if(A.sel){ A.sel = null; panel(null); pins(); } return; }
      var sp = Math.hypot(vel.x, vel.y);
      if(sp > .15 && performance.now() - vel.t < 80){
        var vx = vel.x, vy = vel.y, t0 = performance.now();
        (function f(t){ var dt = Math.min(32, t - t0); t0 = t; A.tx += vx * dt; A.ty += vy * dt; var k = Math.pow(.93, dt / 16); vx *= k; vy *= k; setz();
          if(Math.hypot(vx, vy) > .02) anim = requestAnimationFrame(f); else anim = null; })(t0 + 16);
      }
    }
    v.addEventListener("pointerup", up); v.addEventListener("pointercancel", up);
    v.addEventListener("dblclick", function(e){ if(e.target.closest(".axp")) return; var r = v.getBoundingClientRect(); zoomUm(2, e.clientX - r.left, e.clientY - r.top); });
  }

  /* ---------- Pins ---------- */
  function sichtbar(o){
    var k = K(), on = function(id){ return A.eb[k.id + id]; };
    if(o === A.sel || o === A.hov) return true;
    if(A.ev && A.ev.ort === o.id) return true;
    if(on("eidtor") && o.eid) return true;
    return on(o.typ) !== false;
  }
  function radius(o){ var b = o.ico || o.img; if(o.typ === "nation") return b ? 18 : 9; return b ? 12 : (o.typ === "ort" ? 10 : 7); }
  function pins(){
    var k = K(), box = $("atpins"); if(!box) return;
    if(box.dataset.k !== k.id){
      box.dataset.k = k.id;
      box.innerHTML = k.orte.map(function(o, i){
        var bild = o.ico || o.img, r = radius(o);
        return '<div class="axp t-' + o.typ + (bild ? "" : " ohne") + '" data-i="' + i + '" style="width:' + 2 * r + "px;height:" + 2 * r + "px;margin:-" + r + "px 0 0 -" + r + 'px"><i' + (bild ? ' style="background-image:url(img/' + bild + '.webp)"' : "") + '></i><s class="eid"></s><b>' + E(o.n) + "</b></div>";
      }).join("");
      A.ord = k.orte.map(function(o, i){ return i; }).sort(function(a, b){ var oa = k.orte[a], ob = k.orte[b]; return (PRI[oa.typ] - (oa.ico || oa.img ? .5 : 0)) - (PRI[ob.typ] - (ob.ico || ob.img ? .5 : 0)); });
      [].forEach.call(box.children, function(p){
        var o = k.orte[+p.dataset.i];
        p.onclick = function(e){ e.stopPropagation(); tip(null); waehle(o); };
        p.onpointerenter = function(){ A.hov = o; p.classList.add("hov"); tip(o, p); };
        p.onpointerleave = function(){ if(A.hov === o) A.hov = null; p.classList.remove("hov"); tip(null); };
      });
    }
    var eid = A.eb[k.id + "eidtor"], ch = box.children, belegt = [], rel = A.s / s0(), H = function(o){ return o.typ === "nation" ? 24 : 20; };
    var reihe = A.ord.slice(), vorn = [];
    if(A.sel) vorn.push(k.orte.indexOf(A.sel));
    if(A.ev){ var ei = -1; k.orte.forEach(function(o, j){ if(o.id === A.ev.ort) ei = j; }); if(ei >= 0) vorn.push(ei); }
    reihe = vorn.concat(reihe.filter(function(j){ return vorn.indexOf(j) < 0; }));
    var klein = rel < 1.3 && k.orte.length >= 14, pos = [];
    reihe.forEach(function(j){
      var p = ch[j], o = k.orte[j], vis = sichtbar(o);
      if(!vis){ if(p.style.display !== "none") p.style.display = "none"; return; }
      if(p.style.display === "none") p.style.display = "";
      var x = A.tx + o.x * k.w * A.s, y = A.ty + o.y * k.h * A.s, kl = klein && o.typ === "stadt" && o !== A.sel && o !== A.hov, r = kl ? 6 : radius(o);
      p.style.transform = "translate3d(" + x + "px," + y + "px,0)";
      p.classList.toggle("klein", kl);
      p.classList.toggle("on", o === A.sel); p.classList.toggle("mit-eid", !!(eid && o.eid)); p.classList.toggle("ev", !!(A.ev && A.ev.ort === o.id));
      belegt.push([x - r - 2, y - r - 2, x + r + 2, y + r + 2]);
      pos.push([j, p, o, x, y, r]);
    });
    pos.forEach(function(q){
      var p = q[1], o = q[2], x = q[3], y = q[4], r = q[5];
      if(p._w == null || p._w === 0){ var b = p.lastChild; p._w = b.offsetWidth; }
      var w = p._w, h = H(o), fest = o === A.sel || o === A.hov || (A.ev && A.ev.ort === o.id), zeigen = fest || (o.typ !== "stadt" ? true : !klein || k.orte.length < 14);
      var rechts = [x + r + 5, y - h / 2, x + r + 5 + w, y + h / 2], links = [x - r - 5 - w, y - h / 2, x - r - 5, y + h / 2];
      var ohne = function(rr){ for(var i = 0; i < belegt.length; i++){ var b = belegt[i]; if(b[0] === x - r - 2 && b[1] === y - r - 2) continue; if(rr[0] < b[2] && rr[2] > b[0] && rr[1] < b[3] && rr[3] > b[1]) return false; } return true; };
      var wahl = null, erst = o.l ? links : rechts, zweit = o.l ? rechts : links;
      if(zeigen){ if(ohne(erst)) wahl = erst; else if(ohne(zweit)) wahl = zweit; else if(fest) wahl = erst; }
      p.classList.toggle("nl", !wahl); p.classList.toggle("l", wahl === links);
      if(wahl) belegt.push(wahl);
    });
  }
  function tip(o, p){
    var t = $("attip"); if(!t) return;
    clearTimeout(tip.z);
    if(!o){ t.classList.remove("auf"); return; }
    tip.z = setTimeout(function(){
      if(A.hov !== o || o === A.sel) return;
      var bild = o.img || o.ico, r = p.getBoundingClientRect(), L = $("atl").getBoundingClientRect();
      t.innerHTML = (bild ? '<div class="axtb" style="background-image:url(img/' + bild + '.webp)"></div>' : "") + '<div class="axtt"><b>' + E(o.n) + "</b>" + ((o.tags || []).length ? "<small>" + E(o.tags.join(" · ")) + "</small>" : "") + "</div>";
      var x = r.left + r.width / 2 - L.left, y = r.top - L.top, unten = y < 230;
      t.style.left = Math.max(130, Math.min(L.width - 130, x)) + "px"; t.style.top = (unten ? r.bottom - L.top + 10 : y - 10) + "px";
      t.classList.toggle("u", unten); t.classList.add("auf");
    }, 260);
  }

  /* ---------- Ebenen ---------- */
  function ebenen(){
    var k = K(), el = $("atebl");
    el.innerHTML = "<h5>Ebenen</h5>" + k.ebenen.map(function(e){
      return '<label class="' + (A.eb[k.id + e[0]] ? "on" : "") + '" data-e="' + e[0] + '"><span>' + E(e[1]) + "</span><s></s></label>"; }).join("");
    [].forEach.call(el.querySelectorAll("label"), function(l){ l.onclick = function(){ var id = k.id + l.dataset.e; A.eb[id] = !A.eb[id]; l.classList.toggle("on", A.eb[id]); fx(); pins(); }; });
    var aus = k.ebenen.filter(function(e){ return !A.eb[k.id + e[0]] !== !e[2]; }).length;
    $("atebk").classList.toggle("geaendert", aus > 0);
  }
  function fx(){
    var k = K(), svg = $("atfx"), h = "", leg = "";
    if(A.eb[k.id + "bund"] && k.bund){
      h += '<defs>' + k.bund.leg.map(function(l){ return '<radialGradient id="bg' + l[0] + '"><stop offset="0" stop-color="' + l[2] + '" stop-opacity=".78"/><stop offset=".65" stop-color="' + l[2] + '" stop-opacity=".5"/><stop offset="1" stop-color="' + l[2] + '" stop-opacity="0"/></radialGradient>'; }).join("") + "</defs>";
      h += k.bund.fl.map(function(f){ return '<ellipse cx="' + f[0] * 1000 + '" cy="' + f[1] * 1000 + '" rx="' + f[2] * 1000 + '" ry="' + f[3] * 1000 + '" fill="url(#bg' + f[4] + ')"/>'; }).join("");
      leg += '<h5>' + E(k.bund.titel) + "</h5>" + k.bund.leg.map(function(l){ return '<span><i style="background:' + l[2] + '"></i>' + E(l[1]) + "</span>"; }).join("");
    }
    if(A.eb[k.id + "sturm"]){
      h += '<defs><marker id="atpf" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 10 5 0 10z" fill="#e9f6ff"/></marker></defs>';
      [[.30,.46],[.40,.6],[.38,.33],[.48,.75]].forEach(function(p, i){
        var y = p[1] * 1000, x2 = p[0] * 1000;
        h += '<path class="axst" style="animation-delay:' + i * -.7 + 's" d="M 990 ' + (y - 40) + ' C 800 ' + (y - 90) + ", 600 " + (y + 30) + ", " + x2 + " " + y + '" marker-end="url(#atpf)"/>';
      });
      leg += '<h5>Großstürme</h5><span><i class="pf"></i>Ziehen vom Ursprung im Osten nach Westen</span>';
    }
    if(A.eb[k.id + "eidtor"]) leg += '<h5>Eidtore</h5><span><i class="dia"></i>Zehn Eidtore, alle mit Urithiru verbunden</span>';
    svg.innerHTML = h;
    var L = $("atleg"); L.innerHTML = leg; L.classList.toggle("auf", !!leg);
    ebenenMarke();
  }
  function ebenenMarke(){ var k = K(), b = $("atebk"); if(b) b.classList.toggle("geaendert", k.ebenen.some(function(e){ return !A.eb[k.id + e[0]] !== !e[2]; })); }

  /* ---------- Panel ---------- */
  function waehle(o){ A.sel = o; panel(o); hin(o); pins(); }
  function panel(o){
    var p = $("atpan"), war = !!A.pan; A.pan = o;
    $("atl").classList.toggle("mitpan", !!o);
    if(!o){ p.classList.remove("auf"); return; }
    var k = K(), kopf, bild = o.img || o.ico;
    if(bild) kopf = '<div class="axpb" style="background-image:url(img/' + bild + '.webp)">';
    else { var bw = 1600; kopf = '<div class="axpb karte" style="background-image:url(' + k.src + ");background-size:" + bw + "px auto;background-position:" + (PANB / 2 - o.x * bw) + "px " + (120 - o.y * bw * k.h / k.w) + 'px">'; }
    var gleich = k.orte.filter(function(x){ return x.typ === o.typ && sichtbar(x); }), gi = gleich.indexOf(o);
    p.innerHTML = kopf + '<button class="axx" aria-label="Schließen">×</button><div class="axpk"><small>' + E(TYP1[o.typ] || "") + "</small><h2>" + E(o.n) + "</h2></div></div>" +
      '<div class="axpi">' + ((o.tags || []).length || o.eid ? '<div class="axtags">' + (o.tags || []).map(function(t){ return "<span>" + E(t) + "</span>"; }).join("") + (o.eid && (o.tags || []).indexOf("Eidtor") < 0 ? '<span class="e">Eidtor</span>' : "") + "</div>" : "") +
      "<p>" + E(o.t) + "</p>" + (o.f && o.f.length ? "<dl>" + o.f.map(function(f){ return "<div><dt>" + E(f[0]) + "</dt><dd>" + E(f[1]) + "</dd></div>"; }).join("") + "</dl>" : "") +
      '<div class="axgo">' + (o.kap ? '<a class="h" data-kap="' + o.kap + '">Zur Seite<span>→</span></a>' : "") + (o.zu != null ? '<a class="z" data-zu="' + o.zu + '">' + E(D().karten[o.zu].n) + " öffnen</a>" : "") + (o.cm ? '<a class="cm" href="https://coppermind.net/wiki/' + o.cm + '" target="_blank" rel="noopener">Coppermind ↗</a>' : "") + "</div></div>" +
      (gleich.length > 1 ? '<div class="axnav"><button data-d="-1" aria-label="Vorheriger Ort">‹</button><span>' + (gi + 1) + " / " + gleich.length + '</span><button data-d="1" aria-label="Nächster Ort">›</button></div>' : "");
    var zb = p.querySelector("[data-zu]"); if(zb) zb.onclick = function(){ karte(+zb.dataset.zu); };
    var kb = p.querySelector("[data-kap]"); if(kb) kb.onclick = function(){ if(document.body.classList.contains("atvoll")) atVoll(false); go(kb.dataset.kap); };
    p.querySelector(".axx").onclick = function(){ A.sel = null; panel(null); pins(); };
    [].forEach.call(p.querySelectorAll(".axnav button"), function(b){ b.onclick = function(){ var n = gleich[(gi + +b.dataset.d + gleich.length) % gleich.length]; waehle(n); }; });
    p.scrollTop = 0;
    if(!war) requestAnimationFrame(function(){ p.classList.add("auf"); }); else p.classList.add("auf");
  }

  /* ---------- Suche ---------- */
  function suche(){
    var q = $("atq").value.trim().toLowerCase(), box = $("atsr"), t = [], h = "";
    var eintrag = function(r, i){ var b = r.o.ico || r.o.img;
      return '<a data-r="' + i + '"><i' + (b ? ' style="background-image:url(img/' + b + '.webp)"' : ' class="ohne t-' + r.o.typ + '"') + '></i><span><b>' + E(r.o.n) + "</b><small>" + E((r.k !== A.k ? D().karten[r.k].n + " · " : "") + (r.o.tags && r.o.tags[0] ? r.o.tags.filter(function(x){ return !/^Ära/.test(x); })[0] || r.o.tags[0] : "")) + "</small></span></a>"; };
    if(!q){
      var k = K();
      ["nation", "ort", "stadt"].forEach(function(ty){
        var l = k.orte.filter(function(o){ return o.typ === ty; }).sort(function(a, b){ return a.n.localeCompare(b.n, "de"); });
        if(!l.length) return;
        var eb = k.ebenen.filter(function(e){ return e[0] === ty; })[0]; h += "<h5>" + E(eb ? eb[1] : TYPN[ty]) + " <em>" + l.length + "</em></h5>";
        l.forEach(function(o){ t.push({o:o, k:A.k}); h += eintrag(t[t.length - 1], t.length - 1); });
      });
      box.innerHTML = '<div class="axsrl">' + h + "</div>";
    } else {
      D().karten.forEach(function(k, ki){ k.orte.forEach(function(o){ var n = o.n.toLowerCase(); if(n.indexOf(q) >= 0 || (o.tags || []).join(" ").toLowerCase().indexOf(q) >= 0) t.push({o:o, k:ki, w:(n.indexOf(q) === 0 ? 0 : 1) + (ki === A.k ? 0 : .5)}); }); });
      t.sort(function(a, b){ return a.w - b.w || a.o.n.localeCompare(b.o.n, "de"); }); t = t.slice(0, 12);
      var ev = D().zeit ? D().zeit.ev.filter(function(e){ return e.n.toLowerCase().indexOf(q) >= 0; }).slice(0, 4) : [];
      h = (t.length ? "<h5>Orte</h5>" + t.map(eintrag).join("") : "") +
        (ev.length ? "<h5>Zeitleiste</h5>" + ev.map(function(e){ return '<a data-e="' + D().zeit.ev.indexOf(e) + '"><i class="ohne ev"></i><span><b>' + E(e.n) + "</b><small>" + E(e.w) + "</small></span></a>"; }).join("") : "") +
        (!t.length && !ev.length ? '<div class="leer">Nichts gefunden</div>' : "");
      box.innerHTML = '<div class="axsrl">' + h + "</div>";
      var f = box.querySelector("a"); if(f) f.classList.add("f");
    }
    [].forEach.call(box.querySelectorAll("a"), function(a){
      a.onmouseenter = function(){ [].forEach.call(box.querySelectorAll("a.f"), function(x){ x.classList.remove("f"); }); a.classList.add("f"); };
      a.onclick = function(){
        box.innerHTML = ""; $("atq").value = ""; $("atq").blur();
        if(a.dataset.e != null){ if(!A.tl){ A.tl = true; zeit(); } evWahl(+a.dataset.e); return; }
        var r = t[+a.dataset.r]; if(r.k !== A.k) karte(r.k, r.o.id); else waehle(r.o); };
    });
  }

  /* ---------- Zeitleiste ---------- */
  function zeit(){
    var Z = D().zeit, el = $("attl"); if(!Z || !el) return;
    el.classList.toggle("auf", A.tl); $("atl").classList.toggle("mittl", A.tl);
    if(!A.tl){ el.innerHTML = '<button class="axtlk ui">' + IC.zeit + "Zeitleiste</button>"; el.querySelector("button").onclick = function(){ A.tl = true; zeit(); fit(); }; return; }
    var ev = Z.ev.filter(function(e){ return A.tf === "Alle" || (e.tags || []).indexOf(A.tf) >= 0; }), n = Z.epochen.length, h = "";
    h += '<div class="axtlh"><div class="axtf">' + ["Alle"].concat(Z.tags).map(function(t){ return '<button class="' + (t === A.tf ? "on" : "") + '">' + E(t) + "</button>"; }).join("") + '</div><button class="axx klein" aria-label="Zeitleiste schließen">×</button></div>';
    h += '<div class="axax">';
    Z.epochen.forEach(function(ep, i){ h += '<div class="axep" style="left:' + (i / n * 100) + "%;width:" + (100 / n) + '%"><span>' + E(ep) + "</span></div>"; });
    Z.epochen.forEach(function(ep, i){
      var es = ev.filter(function(e){ return e.e === i; });
      es.forEach(function(e, j){ var x = (i + (j + 1) / (es.length + 1)) / n * 100, gi = Z.ev.indexOf(e);
        h += '<button class="axev' + (A.ev === e ? " on" : "") + '" data-e="' + gi + '" style="left:' + x + '%"><em>' + E(e.n) + "</em></button>"; });
    });
    h += "</div>";
    if(A.ev){ var es = ev.filter(function(e){ return e.e === A.ev.e; }), j = es.indexOf(A.ev), x = j < 0 ? 50 : (A.ev.e + (j + 1) / (es.length + 1)) / n * 100;
      h += '<div class="axevk" style="left:clamp(170px,' + x + '%,calc(100% - 170px))"><button class="axx klein">×</button><small>' + E(A.ev.w) + "</small><h4>" + E(A.ev.n) + "</h4><p>" + E(A.ev.t) + '</p><div class="axgo">' +
        (A.ev.kap ? '<a class="h" data-kap="' + A.ev.kap + '">Zur Seite<span>→</span></a>' : "") + '<a class="nx" data-d="-1">‹</a><a class="nx" data-d="1">›</a></div></div>'; }
    el.innerHTML = h;
    el.querySelector(".axtlh .axx").onclick = function(){ A.tl = false; A.ev = null; zeit(); pins(); fit(); };
    [].forEach.call(el.querySelectorAll(".axtf button"), function(b){ b.onclick = function(){ A.tf = b.textContent; if(A.ev && A.tf !== "Alle" && (A.ev.tags || []).indexOf(A.tf) < 0) A.ev = null; zeit(); }; });
    [].forEach.call(el.querySelectorAll(".axev"), function(b){ b.onclick = function(){ evWahl(+b.dataset.e); }; });
    var x2 = el.querySelector(".axevk .axx"); if(x2) x2.onclick = function(){ A.ev = null; zeit(); pins(); };
    var kb = el.querySelector(".axevk [data-kap]"); if(kb) kb.onclick = function(){ if(document.body.classList.contains("atvoll")) atVoll(false); go(kb.dataset.kap); };
    [].forEach.call(el.querySelectorAll(".axevk .nx"), function(b){ b.onclick = function(){ var i = ev.indexOf(A.ev) + +b.dataset.d; if(i >= 0 && i < ev.length) evWahl(Z.ev.indexOf(ev[i])); }; });
  }
  function evWahl(i){
    var e = D().zeit.ev[i]; A.ev = e;
    var mach = function(){
      zeit();
      var o = K().orte.filter(function(x){ return x.id === e.ort; })[0];
      if(o){ A.sel = null; panel(null); hin(o, Math.max(A.s, s0() * (o.typ === "nation" ? 1.4 : 2))); }
      pins();
    };
    if(A.k !== (e.k || 0)){ karte(e.k || 0); setTimeout(mach, 420); } else mach();
  }
})();
