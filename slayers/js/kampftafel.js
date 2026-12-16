/* SLAYERS – Kampftafel: Zugreihenfolge nach Tempo (S. 11), Monster-LP, Reaktionen, Slayer-Zustände. Kein Würfelknopf. */
var KT = (function(){
  var K = "sl_kampftafel_v1", S;
  try{ S = JSON.parse(localStorage.getItem(K) || "null"); }catch(e){}
  if(!S || !S.teil) S = { runde: 1, dran: -1, teil: [], n: 1 };
  function save(){ try{ localStorage.setItem(K, JSON.stringify(S)); }catch(e){} }
  return { S: function(){ return S; }, save: save, reset: function(){ S = { runde: 1, dran: -1, teil: [], n: 1 }; save(); } };
})();
var KL_FARBE = { klinge: "#6f846f", revolverheld: "#7b4a8c", arkanist: "#a8742f", taktiker: "#3e4f77" };
var KL_START = { klinge: [10, "W8"], revolverheld: [8, "W6"], arkanist: [6, "W6"], taktiker: [8, "W4"] };
function ktZaehler(m){ var z = null; (m.sonst || []).forEach(function(x){ if(x.zaehler) z = x.zaehler; }); return z; }
function ktZahl(x){ var n = parseInt(x, 10); return isNaN(n) ? 0 : n; }
window.SL_KT = {
  hat: function(id){ return KT.S().teil.some(function(t){ return t.typ === "m" && t.id === id; }); },
  add: function(id, btn){
    var m = monster(id); if(!m) return;
    var S = KT.S(), gleich = S.teil.filter(function(t){ return t.id === id; }).length, z = ktZaehler(m);
    S.teil.push({ typ: "m", uid: "u" + (S.n++), id: id, name: m.name + (gleich ? " " + (gleich + 1) : ""), lpMax: ktZahl(m.lp), lp: ktZahl(m.lp), tempo: ktZahl(m.tempo), reak: false, zaehler: z ? (z.start || 0) : null });
    if(gleich === 1){ S.teil.forEach(function(t){ if(t.id === id && t.name === m.name) t.name = m.name + " 1"; }); }
    KT.save();
    if(btn){ btn.classList.add("ok"); btn.textContent = "✓ KAMPFTAFEL (" + (gleich + 1) + ")"; }
    if(HP[0] === "leitung" && HP[1] === "tafel") render();
  },
  addViele: function(ids, btn){ ids.forEach(function(id){ SL_KT.add(id); }); if(btn){ btn.textContent = "✓ " + ids.length + " Gegner auf der Kampftafel"; } }
};
function ktReihe(){
  var S = KT.S();
  return S.teil.map(function(t, i){ return { t: t, i: i }; }).sort(function(a, b){
    return (b.t.tempo - a.t.tempo) || ((a.t.typ === "s" ? 0 : 1) - (b.t.typ === "s" ? 0 : 1)) || (a.i - b.i);
  }).map(function(x){ return x.t; });
}
function ktFind(uid){ return KT.S().teil.filter(function(t){ return t.uid === uid; })[0]; }
function ktSet(uid, k, v){ var t = ktFind(uid); if(!t) return; t[k] = v; KT.save(); render(); }
function ktLP(uid, d){ var t = ktFind(uid); if(!t) return; t.lp = Math.max(0, Math.min(t.lpMax, t.lp + d)); KT.save(); render(); }
function ktBox(uid, i){ var t = ktFind(uid); if(!t) return; var schaden = t.lpMax - t.lp; t.lp = t.lpMax - (schaden === i + 1 ? i : i + 1); KT.save(); render(); }
function ktWeg(uid){ var S = KT.S(); var r = ktReihe(), cur = r[S.dran]; S.teil = S.teil.filter(function(t){ return t.uid !== uid; }); var r2 = ktReihe(); S.dran = cur && cur.uid !== uid ? r2.indexOf(cur) : Math.min(S.dran, r2.length - 1); KT.save(); render(); }
function ktWeiter(){
  var S = KT.S(), r = ktReihe(); if(!r.length) return;
  var i = S.dran;
  do { i++; } while(i < r.length && r[i].typ === "m" && r[i].lp <= 0);
  if(i >= r.length){ S.runde++; i = 0; S.teil.forEach(function(t){ t.reak = false; }); while(i < r.length && r[i].typ === "m" && r[i].lp <= 0) i++; }
  S.dran = i; KT.save(); render();
}
function ktZurueck(){ var S = KT.S(); if(S.dran > 0) S.dran--; else if(S.runde > 1){ S.runde--; S.dran = ktReihe().length - 1; } KT.save(); render(); }
function ktNeu(){ if(!confirm("Kampftafel leeren? Alle Monster und Slayer werden entfernt.")) return; KT.reset(); render(); }
function ktNeuerKampf(){ var S = KT.S(); S.teil = S.teil.filter(function(t){ return t.typ === "s"; }); S.teil.forEach(function(t){ t.tempo = 0; }); S.runde = 1; S.dran = -1; KT.save(); render(); }
function ktSlayer(){
  var S = KT.S(), k = "klinge", st = KL_START[k];
  S.teil.push({ typ: "s", uid: "u" + (S.n++), name: "Slayer " + (S.teil.filter(function(t){ return t.typ === "s"; }).length + 1), klasse: k, lpMax: st[0], lp: st[0], tempo: 0, z: {} });
  KT.save(); render();
}
function ktKlasse(uid, k){ var t = ktFind(uid); if(!t) return; t.klasse = k; t.lpMax = KL_START[k][0]; t.lp = Math.min(t.lp, t.lpMax) || t.lpMax; t.z = {}; KT.save(); render(); }
function ktZ(uid, k, v){ var t = ktFind(uid); if(!t) return; t.z = t.z || {}; t.z[k] = v; KT.save(); render(); }
function ktKammer(uid, i, rune){
  var t = ktFind(uid); if(!t) return; t.z = t.z || {}; var L = t.z.kammern || [1, 1, 1, 1, 1, 1], R = t.z.runen || [0, 0, 0, 0, 0, 0];
  if(rune) R[i] = R[i] ? 0 : 1; else L[i] = L[i] ? 0 : 1;
  t.z.kammern = L; t.z.runen = R; KT.save(); render();
}
function ktNachladen(uid, n){ var t = ktFind(uid); if(!t) return; var L = (t.z && t.z.kammern) || [1, 1, 1, 1, 1, 1]; for(var i = 0; i < 6 && n > 0; i++) if(!L[i]){ L[i] = 1; n--; } t.z.kammern = L; KT.save(); render(); }
function ktPool(uid, txt){ var t = ktFind(uid); if(!t) return; t.z = t.z || {}; t.z.pool = String(txt || "").split(/[^0-9]+/).filter(Boolean).map(function(x){ return { w: +x, weg: 0 }; }); KT.save(); render(); }
function ktPoolKlick(uid, i){ var t = ktFind(uid); if(!t || !t.z.pool) return; t.z.pool[i].weg = t.z.pool[i].weg ? 0 : 1; KT.save(); render(); }

function ktMonsterKarte(t, dran){
  var m = monster(t.id) || { name: t.name }, tot = t.lp <= 0;
  var lp = ""; for(var i = 0; i < t.lpMax; i++) lp += '<i class="' + (i >= t.lp ? "x" : "") + '" onclick="ktBox(\'' + t.uid + '\',' + (t.lpMax - 1 - i) + ')"></i>';
  var z = ktZaehler(m);
  var h = '<div class="mk ktm' + (tot ? " tot" : "") + (dran ? " dran" : "") + '"><div class="kz"><span class="name">' + esc(t.name) + '</span><span class="wt">LP<b>' + t.lp + '/' + t.lpMax + '</b>TEMPO<b>' + t.tempo + '</b></span></div>' +
    '<div class="lp" title="Kästchen anklicken: Schaden markieren">' + lp + '</div><div class="zeile">' +
    '<span class="pm" onclick="ktLP(\'' + t.uid + '\',-1)" title="1 Schaden">−</span><span class="pm" onclick="ktLP(\'' + t.uid + '\',1)" title="1 LP zurück">+</span>' +
    (m.reaktion && m.reaktion.length ? '<span class="chip' + (t.reak ? " on" : "") + '" onclick="ktSet(\'' + t.uid + '\',\'reak\',' + !t.reak + ')" title="1 Reaktion pro Runde">REAKTION ' + (t.reak ? "GENUTZT" : "BEREIT") + '</span>' : "") +
    (z ? '<span class="zahl">' + esc(z.kurz || z.name).toUpperCase() + ' <span class="pm" onclick="ktSet(\'' + t.uid + '\',\'zaehler\',' + Math.max(0, (t.zaehler || 0) - 1) + ')">−</span><b>' + (t.zaehler || 0) + '</b><span class="pm" onclick="ktSet(\'' + t.uid + '\',\'zaehler\',' + ((t.zaehler || 0) + 1) + ')">+</span></span>' : "") +
    '<span class="mehr" onclick="this.closest(\'.ktm\').classList.toggle(\'auf\')">WERTE</span><span class="mehr" onclick="ktWeg(\'' + t.uid + '\')" title="Entfernen">✕</span></div>' +
    '<div class="ktvoll">' + (m.id ? mkarte(m).replace(/^<div class="mk"[^>]*>/, "").replace(/<\/div>$/, "") : "") + '</div></div>';
  return h;
}
function ktSlayerKarte(t, dran){
  var c = KL_FARBE[t.klasse] || "#3e4f77", z = t.z || {}, u = t.uid, pct = t.lpMax ? Math.round(t.lp / t.lpMax * 100) : 0;
  var h = '<div class="sl-k' + (t.lp <= 0 ? " nieder" : "") + (dran ? " dran" : "") + '" style="--c:' + c + '"><div class="kopf2"><input class="nm" value="' + esc(t.name) + '" onchange="ktSet(\'' + u + '\',\'name\',this.value)" aria-label="Name">' +
    '<select onchange="ktKlasse(\'' + u + '\',this.value)">' + ["klinge", "revolverheld", "arkanist", "taktiker"].map(function(k){ return '<option value="' + k + '"' + (k === t.klasse ? " selected" : "") + '>' + (SL.klassen[k] ? SL.klassen[k].name : k) + '</option>'; }).join("") + '</select>' +
    '<em>TEMPO <input type="number" min="0" max="20" value="' + (t.tempo || "") + '" placeholder="' + KL_START[t.klasse][1] + '" onchange="ktSet(\'' + u + '\',\'tempo\',+this.value||0)" title="Gewürfeltes Tempo eintragen"></em><span class="mehr" onclick="ktWeg(\'' + u + '\')" title="Entfernen">✕</span></div>' +
    '<div class="hp"><span class="pm" onclick="ktLP(\'' + u + '\',-1)">−</span><div class="bar"><i style="width:' + pct + '%"></i></div><span class="pm" onclick="ktLP(\'' + u + '\',1)">+</span><b>' + t.lp + '</b>/<input type="number" min="1" max="40" value="' + t.lpMax + '" onchange="ktSet(\'' + u + '\',\'lpMax\',+this.value||1)" title="Maximale LP"> LP' + (t.lp <= 0 ? ' <span class="chip on">NIEDERGESTRECKT</span>' : "") + '</div>';
  if(t.klasse === "klinge"){
    h += '<div class="stat">HALTUNG ' + ["Fluss", "Parade", "Gemetzel"].map(function(x){ return '<span class="chip' + (z.haltung === x ? " on" : "") + '" onclick="ktZ(\'' + u + '\',\'haltung\',\'' + x + '\')">' + x.toUpperCase() + '</span>'; }).join("") + '</div>';
  } else if(t.klasse === "revolverheld"){
    var L = z.kammern || [1, 1, 1, 1, 1, 1], R = z.runen || [0, 0, 0, 0, 0, 0];
    h += '<div class="stat">TROMMEL <span class="kammer">' + L.map(function(v, i){ return '<i class="' + (v ? "" : "leer") + (R[i] ? " rune" : "") + '" onclick="ktKammer(\'' + u + '\',' + i + ')" oncontextmenu="event.preventDefault();ktKammer(\'' + u + '\',' + i + ',1)" title="Klick: geladen/leer · Rechtsklick: Rune"></i>'; }).join("") + '</span><span class="chip" onclick="ktNachladen(\'' + u + '\',2)">NACHLADEN (2)</span></div>';
  } else if(t.klasse === "arkanist"){
    var v = z.vd || 0, vd = ""; for(var i = 0; i < 8; i++) vd += '<i class="' + (i < v ? "x" : "") + '" onclick="ktZ(\'' + u + '\',\'vd\',' + (i + 1 === v ? i : i + 1) + ')"></i>';
    h += '<div class="stat">VERDERBNIS <span class="vd">' + vd + '</span><b class="vdz">' + v + '</b></div><div class="stat">BEVORZUGT <select onchange="ktZ(\'' + u + '\',\'bev\',this.value)"><option value="">–</option>' + SL.zauber.map(function(s){ return '<option' + (z.bev === s.name ? " selected" : "") + '>' + esc(s.name) + '</option>'; }).join("") + '</select></div>';
  } else if(t.klasse === "taktiker"){
    var P = z.pool || [];
    h += '<div class="stat">STRATEGIE-VORRAT <span class="pool">' + P.map(function(p, i){ return '<i class="' + (p.weg ? "weg" : "") + '" onclick="ktPoolKlick(\'' + u + '\',' + i + ')" title="Klick: verwendet">' + p.w + '</i>'; }).join("") + '</span></div>' +
      '<div class="stat"><input class="poolin" placeholder="Gewürfelte Ergebnisse, z. B. 6 3 4 1 …" onkeydown="if(event.key===\'Enter\')ktPool(\'' + u + '\',this.value)" onchange="ktPool(\'' + u + '\',this.value)"></div>';
  }
  return h + '</div>';
}
function kampftafelView(){
  var S = KT.S(), r = ktReihe(), dran = r[S.dran];
  var h = '<div class="leiste"><div class="runde">RUNDE<b>' + S.runde + '</b></div><div class="zug">';
  h += r.length ? r.map(function(t, i){
    var c = t.typ === "s" ? (KL_FARBE[t.klasse] || "#3e4f77") : "#231f20";
    return '<div class="tk' + (t.typ === "s" ? " s" : "") + (i === S.dran ? " dran" : i < S.dran ? " durch" : "") + (t.typ === "m" && t.lp <= 0 ? " tot" : "") + '" style="--c:' + c + '" onclick="KT.S().dran=' + i + ';KT.save();render()"><span class="t">' + (t.tempo || "?") + '</span><span class="n">' + esc(t.name) + '</span><span class="k">' + (t.typ === "s" ? esc((SL.klassen[t.klasse] || {}).name || "") : t.lp + " LP") + '</span></div>';
  }).join("") : '<div class="hinweis">Noch niemand am Tisch – Slayer hinzufügen und Monster im Bestiarium oder in einer Jagd mit „+ Kampftafel“ auswählen.</div>';
  h += '</div><span class="knopf hell" onclick="ktZurueck()" title="Zug zurück">‹</span><span class="knopf" onclick="ktWeiter()">' + (S.dran < 0 ? "KAMPF BEGINNEN" : "NÄCHSTER ZUG ›") + '</span></div>';
  var mon = r.filter(function(t){ return t.typ === "m"; }), sl = r.filter(function(t){ return t.typ === "s"; });
  h += '<div class="haupt"><div><h3 class="zw">Monster <span>KÄSTCHEN ANKLICKEN = SCHADEN · REAKTION 1× PRO RUNDE</span></h3><div class="mg">' + mon.map(function(t){ return ktMonsterKarte(t, t === dran); }).join("") + '</div>' +
    '<div class="ktadd"><select id="ktsel"><option value="">Monster hinzufügen …</option>' +
    [["bestiarium", "Bestiarium"], ["jagd", "Aus den Jagden"], ["bezirk", "Aus den Bezirken"]].map(function(g){
      var L = SL.monster.filter(function(m){ return g[0] === "jagd" ? /^jagd-/.test(m.quelle) : m.quelle === g[0]; }).sort(function(a, b){ return a.name.localeCompare(b.name, "de"); });
      return L.length ? '<optgroup label="' + g[1] + '">' + L.map(function(m){ return '<option value="' + m.id + '">' + esc(m.name) + ' (LP ' + esc(m.lp) + ', Tempo ' + esc(m.tempo) + ')</option>'; }).join("") + '</optgroup>' : "";
    }).join("") + '</select><span class="knopf klein" onclick="var s=document.getElementById(\'ktsel\');if(s.value)SL_KT.add(s.value)">+ MONSTER</span><span class="knopf klein hell" onclick="go(\'bestiarium\')">ZUM BESTIARIUM</span></div></div>';
  h += '<div><h3 class="zw">Slayer <span>TEMPO-WURF EINTRAGEN · GLEICHSTAND: SLAYER ZUERST</span></h3>' + sl.map(function(t){ return ktSlayerKarte(t, t === dran); }).join("") +
    '<div class="ktadd"><span class="knopf klein" onclick="ktSlayer()">+ SLAYER</span><span class="knopf klein hell" onclick="ktNeuerKampf()">NEUER KAMPF</span><span class="knopf klein hell" onclick="ktNeu()">LEEREN</span></div>' +
    '<div class="ktregel"><b>ZUGREIHENFOLGE</b> Jeder Slayer würfelt den Tempowürfel seiner Klasse; Monster haben feste Tempowerte. Bei Gleichstand handelt der Slayer zuerst. Slayer behalten ihren Tempowert von Runde zu Runde.' + szl("core", 11) + '</div></div></div>';
  return h;
}
