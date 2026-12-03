/* SLAYERS – Charakterbögen im Original-Look (Buch S. 90–93): Formen aus dem PDF (img/bogen/*.svg),
   Beschriftung deutsch an den Original-Positionen (SL.bogenLayout), alle Felder ausfüllbar, PDF über shared/fillpdf.js */
var BG_FW = [["gewandt", "GEWANDT"], ["kraft", "KRAFT"], ["taeuschen", "TÄUSCHEN"], ["jagen", "JAGEN"], ["heilen", "HEILEN"], ["verhandeln", "VERHANDELN"], ["heimlich", "HEIMLICH"], ["strasse", "STRASSE"], ["studieren", "STUDIEREN"], ["taktik", "TAKTIK"]];
var BG_DICT = { "NAME": "NAME", "STYLE": "STIL", "HP - CURRENT/MAX": "LP – AKTUELL/MAX", "SPEED": "TEMPO", "WEAPON DICE": "WAFFENWÜRFEL", "DAMAGE": "SCHADEN",
  "CORRUPTION": "VERDERBNIS", "STRATEGY POOL": "STRATEGIE-VORRAT", "AGILE": "GEWANDT", "BRAWN": "KRAFT", "DECIEVE": "TÄUSCHEN", "DECEIVE": "TÄUSCHEN", "HUNT": "JAGEN", "MEND": "HEILEN",
  "NEGOTIATE": "VERHANDELN", "STEALTH": "HEIMLICH", "STREETS": "STRASSE", "STUDY": "STUDIEREN", "TACTICS": "TAKTIK", "RUNES": "RUNEN", "KNOWN SPELLS": "BEKANNTE ZAUBER", "BANE": "FLUCH",
  "d6": "W6", "BASIC ADVANCES": "BASIS-FORTSCHRITTE", "EXPERT ADVANCES": "EXPERTEN-FORTSCHRITTE", "IT’S SLAY OR BE SLAIN.": "TÖTEN ODER GETÖTET WERDEN." };
var BG_ART = { READY: "BEREIT-AKTION", ATTACK: "ANGRIFFSAKTION", QUICK: "SCHNELLAKTION", PASSIVE: "TAKTIKER-SPEZIAL" };
var BG_ARTNAME = { "TAKTIKER-SPEZIAL": "PASSIV" };
var BG = (function(){
  var K = "sl_bogen_v1", S; try{ S = JSON.parse(localStorage.getItem(K) || "null"); }catch(e){}
  if(!S) S = { kl: "klinge", c: {} };
  return { S: function(){ return S; }, save: function(){ try{ localStorage.setItem(K, JSON.stringify(S)); }catch(e){} } };
})();
function bgC(k){
  var S = BG.S(); k = k || S.kl;
  if(!S.c[k]){ var st = (SL.klassen[k] || {}).start || {}; S.c[k] = { name: "", stil: "", lp: st.lp || "", lpmax: st.lp || "", tempo: st.tempo || "", ww: st.ww || "", schaden: st.schaden || "", sk: {}, basis: [], experte: [], f: {} }; }
  return S.c[k];
}
function bgPlain(h){ return String(h || "").replace(/\{[SAM]:[^}]+\}/g, "").replace(/<(?!\/?(b|i|br)\b)[^>]+>/g, " ").replace(/\s+/g, " ").trim(); }
function bgIn(id, val, stil, cls, ph){ return '<input class="bgf ' + (cls || "") + '" data-f="' + id + '" value="' + esc(val || "") + '" style="' + stil + '"' + (ph ? ' placeholder="' + esc(ph) + '"' : "") + ' oninput="bgSet(this)" autocomplete="off">'; }
function bgTa(id, val, stil, cls){ return '<textarea class="bgf ' + (cls || "") + '" data-f="' + id + '" style="' + stil + '" oninput="bgSet(this)">' + esc(val || "") + '</textarea>'; }
function bgSet(e){ var c = bgC(), f = e.dataset.f, v = e.value; if(/^sk\./.test(f)) c.sk[f.slice(3)] = v; else if(/^f\./.test(f)) c.f[f.slice(2)] = v; else c[f] = v; BG.save(); if(/^sk\./.test(f)) bgPruef(); }
function bgPos(x, y, w, h){ return "left:" + x + "pt;top:" + y + "pt;" + (w != null ? "width:" + w + "pt;" : "") + (h != null ? "height:" + h + "pt;" : ""); }
function bgIn2(r, a, b){ return r[0] <= a[0] + 1 && r[1] <= a[1] + 1 && r[0] + r[2] >= a[0] - 1 && r[1] + r[3] >= a[1] - 1 && (b == null || r[0] + r[2] >= b - 1); }

function bogenBlatt(k){
  var L = SL.bogenLayout && SL.bogenLayout[k], K = SL.klassen[k], c = bgC(k);
  if(!L || !K) return '<div class="leer">Bogen folgt …</div>';
  var h = '<div class="blatt" id="blatt" data-kl="' + k + '"><img class="bgsvg" src="img/bogen/' + k + '.svg" alt="">';
  /* Beschriftungen: Zeilen gleicher Höhe in weißen Balken zusammenfassen */
  var lab = L.lab.slice(), merged = [], used = {};
  lab.forEach(function(l, i){
    if(used[i]) return; var g = [l];
    if(l.c === "#ffffff" && l.f === "john") lab.forEach(function(m, j){ if(j !== i && !used[j] && m.c === "#ffffff" && m.f === "john" && Math.abs(m.y - l.y) < 2.5 && Math.abs(m.x - l.x) < 140 && m.s === l.s && m.x > 100 && l.x > 100 && /ACTION/.test(l.t + m.t)){ g.push(m); used[j] = 1; } });
    used[i] = 1; var x0 = Math.min.apply(null, g.map(function(a){ return a.x; })), x1 = Math.max.apply(null, g.map(function(a){ return a.x + a.w; }));
    g.sort(function(a, b){ return a.x - b.x; });
    merged.push({ x: x0, y: l.y, w: x1 - x0, h: l.h, s: l.s, f: l.f, b: l.b, c: l.c, t: g.map(function(a){ return a.t; }).join(" ").replace(/\s+/g, " ").trim() });
  });
  merged.forEach(function(l){
    if(/^\d+$/.test(l.t) && l.s >= 10) return;              /* Seitenzahl */
    if(l.t === "SPRAY LEAD") return;                          /* steht im Balken darüber */
    var t = l.t, html, box = null;
    if(l.f === "rocks" && l.s > 20){ h += '<div class="bgtitel" style="' + bgPos(l.x, l.y - 1) + '">' + esc(K.name) + '</div>'; return; }
    var m = t.match(/^(READY|ATTACK|QUICK|PASSIVE) ACTION\s*-\s*(.*)$/);
    if(m){
      var art = BG_ART[m[1]], a = (K.aktionen || []).filter(function(x){ return x.art === art; })[0];
      if(k === "taktiker" && m[1] === "PASSIVE") html = 'PASSIV – <b>STRATEGIE-VORRAT</b>';
      else if(!m[2]) html = art + ' –<br><b style="font-size:1.25em">' + esc(String(a ? a.name : "").toUpperCase()) + '</b>';
      else html = art + ' – <b>' + esc(String(a ? a.name : m[2]).toUpperCase()) + '</b>';
    } else html = esc(BG_DICT[t] || t);
    L.dunkel.forEach(function(r){ var cx = l.x + l.w / 2, cy = l.y + l.h / 2; if(cx > r[0] && cx < r[0] + r[2] && cy > r[1] && cy < r[1] + r[3] && (!box || r[2] * r[3] < box[2] * box[3])) box = r; });
    var cls = "bgl " + l.f + (l.b ? " fett" : "") + (l.c === "#ffffff" ? " weiss" : "");
    if(box && l.c === "#ffffff") h += '<div class="' + cls + ' zentr" style="' + bgPos(box[0] + 2, l.y - 0.5, box[2] - 4) + 'font-size:' + l.s + 'pt">' + html + '</div>';
    else h += '<div class="' + cls + '" style="' + bgPos(l.x, l.y - 0.5) + 'font-size:' + l.s + 'pt">' + html + '</div>';
  });
  /* Textblöcke */
  var P = [], cur = null;
  L.par.slice().sort(function(a, b){ return a.y - b.y || a.x - b.x; }).forEach(function(p){
    if(p.s < 9){ P.push({ x: p.x, y: p.y, w: p.w, h: p.h, klein: 1 }); cur = null; return; }
    if(cur && Math.abs(p.x - cur.x) < 4 && p.y - (cur.y + cur.h) < 6 && !(k === "klinge" && p.y - cur.ly > 13.5)){ cur.h = p.y + p.h - cur.y; cur.w = Math.max(cur.w, p.w); cur.ly = p.y; }
    else { cur = { x: p.x, y: p.y, w: p.w, h: p.h, ly: p.y }; P.push(cur); }
  });
  var akt = {}; (K.aktionen || []).forEach(function(a){ akt[a.art] = bgPlain(a.html); });
  var texte;
  if(k === "klinge"){ var hz = ((K.zusatz || [])[0] || {}).karten || []; texte = [akt["BEREIT-AKTION"], akt["ANGRIFFSAKTION"], akt["SCHNELLAKTION"]].concat(hz.map(function(x){ return "<b>" + esc(x.name) + ":</b> " + bgPlain(x.text); })); }
  else if(k === "revolverheld") texte = [akt["BEREIT-AKTION"], akt["ANGRIFFSAKTION"], akt["SCHNELLAKTION"]];
  else if(k === "arkanist") texte = [akt["BEREIT-AKTION"], akt["ANGRIFFSAKTION"]].concat(SL.fluch.map(function(f){ return bgPlain(f.text); })).concat([akt["SCHNELLAKTION"]]);
  else texte = [akt["BEREIT-AKTION"], akt["TAKTIKER-SPEZIAL"], akt["ANGRIFFSAKTION"], akt["SCHNELLAKTION"]];
  P.forEach(function(p, i){
    var t = texte[i] || "", r = null;
    L.eis.forEach(function(e){ if(e[2] > 40 && bgIn2(e, [p.x, p.y + 1]) && (!r || e[2] * e[3] < r[2] * r[3])) r = e; });
    var w = r ? r[0] + r[2] - p.x - (p.klein ? 1 : 5) : p.w + 40, hh = r && !p.klein ? r[1] + r[3] - p.y - 3 : p.h + 1;
    var nx = P[i + 1]; if(nx && !p.klein && nx.y > p.y && Math.abs(nx.x - p.x) < 40) hh = Math.min(hh, nx.y - p.y - 3);
    if(k === "klinge" && i >= 3){ w = 186; hh = p.h + 3; }
    h += '<div class="bgp' + (p.klein ? " klein" : "") + '" data-fit="' + (p.klein ? 8 : 10) + '" style="' + bgPos(p.x, p.y, w, hh) + '">' + t + '</div>';
  });
  /* Felder */
  var E = L.eis;
  function find(f){ return E.filter(f); }
  var nm = find(function(e){ return e[1] > 70 && e[1] < 80 && e[2] > 200; })[0], sti = find(function(e){ return e[1] > 98 && e[1] < 108 && e[2] > 300; })[0];
  if(nm) h += bgIn("name", c.name, bgPos(100, nm[1] + 2, nm[2] - 104, nm[3] - 4), "hand");
  if(sti) h += bgIn("stil", c.stil, bgPos(100, sti[1] + 2, sti[2] - 106, sti[3] - 4), "hand klein");
  var stats = find(function(e){ return e[1] > 128 && e[1] < 140 && e[3] > 30 && e[2] > 40; }).sort(function(a, b){ return a[0] - b[0]; });
  var felder = k === "klinge" ? ["lp", "tempo", "ww", "schaden"] : k === "revolverheld" ? ["lp", "tempo", "schaden"] : k === "arkanist" ? ["lp", "tempo"] : ["lp", "tempo", "f.pool"];
  stats.forEach(function(e, i){
    var f = felder[i]; if(!f) return;
    var y = e[1] + 13, hh = e[3] - 17;
    if(f === "lp") h += bgIn("lp", c.lp, bgPos(e[0] + 6, y, e[2] / 2 - 10, hh), "hand gross rechts") + '<span class="bgsl" style="' + bgPos(e[0] + e[2] / 2 - 4, y + 1) + '">/</span>' + bgIn("lpmax", c.lpmax, bgPos(e[0] + e[2] / 2 + 4, y, e[2] / 2 - 12, hh), "hand gross");
    else if(f === "f.pool") h += bgIn("f.pool", c.f.pool, bgPos(e[0] + 6, y, e[2] - 14, hh), "hand gross");
    else h += bgIn(f, c[f], bgPos(e[0] + 4, y, e[2] - 10, hh), "hand gross zentr");
  });
  if(k === "arkanist"){
    find(function(e){ return e[1] > 128 && e[1] < 140 && e[2] < 20; }).sort(function(a, b){ return a[0] - b[0]; }).forEach(function(e, i){
      h += '<i class="vk' + ((c.f.vd || 0) > i ? " on" : "") + '" style="' + bgPos(e[0] + 2, e[1] + 14, e[2] - 4, e[3] - 18) + '" onclick="bgVd(' + i + ')"></i>';
    });
    var ks = find(function(e){ return e[2] > 80 && e[2] < 90 && e[3] > 70; })[0];
    if(ks) h += bgTa("f.zauber", c.f.zauber, bgPos(ks[0] + 4, ks[1] + 15, ks[2] - 8, ks[3] - 18), "hand klein");
  }
  if(k === "revolverheld"){
    find(function(e){ return e[0] > 300 && e[0] < 310 && e[3] < 20; }).sort(function(a, b){ return a[1] - b[1]; }).forEach(function(e, i){
      h += bgIn("f.rune" + (i + 1), c.f["rune" + (i + 1)], bgPos(e[0] + 3, e[1] + 1.5, e[2] - 6, e[3] - 3), "hand klein", "");
    });
  }
  var sk = find(function(e){ return e[0] > 74 && e[0] < 110 && e[2] < 50 && e[3] < 20 && e[1] > 220 && e[1] < 520; }).sort(function(a, b){ return a[1] - b[1]; });
  sk.forEach(function(e, i){ var f = BG_FW[i]; if(f) h += bgIn("sk." + f[0], c.sk[f[0]] || "", bgPos(e[0] + e[2] - 23, e[1] + 1, 21, e[3] - 2), "hand zentr wurf", "W6"); });
  var fo = find(function(e){ return e[1] > 500 && e[3] > 40; }).sort(function(a, b){ return a[0] - b[0]; });
  function fortTxt(L, liste){ return (liste || []).map(function(n){ var f = (L || []).filter(function(x){ return x.name === n; })[0]; return f ? n.toUpperCase() + ": " + bgPlain(f.text).replace(/<[^>]+>/g, "") : n; }).join("\n"); }
  if(fo[0]) h += bgTa("basisTxt", c.basisTxt != null ? c.basisTxt : fortTxt(K.basis, c.basis), bgPos(fo[0][0] + 4, fo[0][1] + 8, fo[0][2] - 8, fo[0][3] - 11), "fort");
  if(fo[1]) h += bgTa("expTxt", c.expTxt != null ? c.expTxt : fortTxt(K.experte, c.experte), bgPos(fo[1][0] + 4, fo[1][1] + 8, fo[1][2] - 8, fo[1][3] - 11), "fort");
  return h + '</div>';
}
function bgVd(i){ var c = bgC(); c.f.vd = (c.f.vd || 0) === i + 1 ? i : i + 1; BG.save(); render(); }
function bgFit(){
  document.querySelectorAll(".blatt .bgp").forEach(function(e){
    var s = +e.dataset.fit; e.style.fontSize = s + "pt";
    while(e.scrollHeight > e.clientHeight + 1 && s > 5.4){ s -= 0.2; e.style.fontSize = s + "pt"; }
  });
  document.querySelectorAll(".blatt .bgl.zentr").forEach(function(e){
    var s = parseFloat(e.style.fontSize); while(e.scrollWidth > e.clientWidth + 1 && s > 5){ s -= 0.25; e.style.fontSize = s + "pt"; }
  });
}
function bgPruef(){
  var c = bgC(), z = {};
  BG_FW.forEach(function(f){ var v = String(c.sk[f[0]] || "W6").toUpperCase().replace(/\s/g, ""); z[v] = (z[v] || 0) + 1; });
  var ok = z.W10 === 1 && z.W8 === 2 && z.W6 === 7, el = document.getElementById("bgpr");
  if(el){ el.className = "pr" + (ok ? " ok" : ""); el.innerHTML = "1 × W10 · 2 × W8 · Rest W6 " + (ok ? "– ✓" : "<small>(jetzt: " + Object.keys(z).sort().map(function(k){ return z[k] + " × " + k; }).join(", ") + ")</small>"); }
}
function bgFort(typ, name){
  var c = bgC(), L = c[typ] = c[typ] || [], i = L.indexOf(name);
  if(i >= 0) L.splice(i, 1); else L.push(name);
  if(typ === "basis") delete c.basisTxt; else delete c.expTxt;
  BG.save(); render();
}
function bgKlasse(k){ BG.S().kl = k; BG.save(); go("klassen/boegen/" + k); }
function bgLeer(){ if(!confirm("Diesen Bogen leeren?")) return; var S = BG.S(); delete S.c[S.kl]; BG.save(); render(); }
function bgDruckLeer(){
  var S = BG.S(), alt = S.c[S.kl]; S.c[S.kl] = null; delete S.c[S.kl];
  var K = SL.klassen[S.kl]; bgC(); S.c[S.kl] = { name: "", stil: "", lp: "", lpmax: "", tempo: "", ww: "", schaden: "", sk: {}, basis: [], experte: [], f: {}, basisTxt: "", expTxt: "" };
  render(); setTimeout(function(){ bgPdf(function(){ S.c[S.kl] = alt; if(!alt) delete S.c[S.kl]; BG.save(); render(); }, "leer"); }, 200);
}
function bgPdf(fertig, leer){
  var k = BG.S().kl, c = bgC(), K = SL.klassen[k];
  if(!window.FillPDF){ alert("PDF-Werkzeug nicht geladen."); return; }
  var halter = document.querySelector(".halter");
  var p = FillPDF.make(document.getElementById("blatt"), { name: "Slayers – " + (leer ? K.name + " (leer)" : (c.name || K.name)), marks: [[".vk", "on", "x"]],
    before: function(){ halter.classList.add("flach"); }, after: function(){ halter.classList.remove("flach"); } });
  if(p && p.then) p.then(function(){ if(fertig) fertig(); }, function(){ if(fertig) fertig(); }); else if(fertig) setTimeout(fertig, 1500);
}
function bgJson(){
  var d = JSON.stringify({ slayers: 1, klasse: BG.S().kl, bogen: bgC() }, null, 1), a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([d], { type: "application/json" })); a.download = "Slayers – " + (bgC().name || SL.klassen[BG.S().kl].name) + ".json"; a.click();
}
function bgLaden(inp){
  var f = inp.files && inp.files[0]; if(!f) return; var r = new FileReader();
  r.onload = function(){ try{ var o = JSON.parse(r.result); if(!o.bogen || !SL.klassen[o.klasse]) throw 0; var S = BG.S(); S.kl = o.klasse; S.c[o.klasse] = o.bogen; BG.save(); go("klassen/boegen/" + o.klasse); render(); }catch(e){ alert("Keine Slayers-Bogendatei."); } };
  r.readAsText(f);
}
function bogenView(P){
  var S = BG.S(); if(P[2] && SL.klassen[P[2]] && S.kl !== P[2]){ S.kl = P[2]; BG.save(); }
  var k = S.kl, K = SL.klassen[k] || {}, c = bgC(k);
  var h = '<div class="bgwrap"><div class="bgseite"><h3>Charakterbogen</h3><div class="kl">' + ["klinge", "revolverheld", "arkanist", "taktiker"].map(function(x){ return '<span class="' + (x === k ? "on" : "") + '" onclick="bgKlasse(\'' + x + '\')">' + esc(((SL.klassen[x] || {}).name || x).toUpperCase()) + '</span>'; }).join("") + '</div>' +
    '<div class="kn"><span class="voll" onclick="bgPdf()">PDF HERUNTERLADEN</span><span onclick="bgDruckLeer()">LEER ALS PDF</span><span onclick="bgJson()">JSON SICHERN</span><label>JSON LADEN<input type="file" accept=".json,application/json" onchange="bgLaden(this)" hidden></label><span class="hell" onclick="bgLeer()">BOGEN LEEREN</span></div>' +
    '<div class="hinweis"><b>ORIGINAL-BOGEN</b>Wie im Buch (S. 90–93), komplett deutsch. Alle Felder sind direkt beschreibbar; das PDF bleibt ausfüllbar.' + szl("core", 90 + ["klinge", "revolverheld", "arkanist", "taktiker"].indexOf(k)) + '</div></div>';
  h += '<div class="halter">' + bogenBlatt(k) + '</div>';
  h += '<div class="bgseite rechts"><div class="wahl"><h4>Fertigkeiten' + szl("core", 16) + '</h4><div id="bgpr" class="pr"></div></div>';
  h += '<div class="wahl"><h4>Basis-Fortschritte · ' + (c.basis || []).length + ' gewählt</h4>' + (K.basis || []).map(function(f){ return '<div class="' + ((c.basis || []).indexOf(f.name) >= 0 ? "on" : "") + '" onclick="bgFort(\'basis\',\'' + esc(f.name).replace(/'/g, "\\'") + '\')"><i>' + esc(f.name.toUpperCase()) + '</i><span>' + bgPlain(f.text).replace(/<[^>]+>/g, "") + '</span></div>'; }).join("") + '</div>';
  var expOk = (c.basis || []).length >= 5;
  h += '<div class="wahl' + (expOk ? "" : " zu") + '"><h4>Experten-Fortschritte' + (expOk ? "" : " · ab 5 Basis-Fortschritten") + '</h4>' + (K.experte || []).map(function(f){ return '<div class="' + ((c.experte || []).indexOf(f.name) >= 0 ? "on" : "") + '" onclick="bgFort(\'experte\',\'' + esc(f.name).replace(/'/g, "\\'") + '\')"><i>' + esc(f.name.toUpperCase()) + '</i><span>' + bgPlain(f.text).replace(/<[^>]+>/g, "") + '</span></div>'; }).join("") + '</div></div></div>';
  SL._nach = function(){ bgFit(); bgPruef(); if(document.fonts) document.fonts.ready.then(bgFit); };
  return h;
}
