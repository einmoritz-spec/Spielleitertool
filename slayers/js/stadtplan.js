/* SLAYERS – Stadtplan (Kartierung, S. 36): Wabenkarte der eigenen Stadt oder „Karten mischen“ */
var SP = (function(){
  var K = "sl_stadtplan_v1", S;
  try{ S = JSON.parse(localStorage.getItem(K) || "null"); }catch(e){}
  if(!S || !S.zellen) S = { modus: "waben", zellen: {}, eigene: [], sel: "", aus: [], n: 1 };
  return { S: function(){ return S; }, save: function(){ try{ localStorage.setItem(K, JSON.stringify(S)); }catch(e){} } };
})();
var SP_W = 168, SP_H = 145;
function spAlle(){ return BZ_CORE.concat(BZ_ALM).concat(SP.S().eigene.map(function(e){ return e.id; })); }
function spEigen(id){ return SP.S().eigene.filter(function(e){ return e.id === id; })[0]; }
function spName(id){ var e = spEigen(id); return e ? e.name : bzName(id); }
function spFarbe(id){ var e = spEigen(id); return e ? e.farbe : (BZ_INFO[id] || ["", "#7fd0e6"])[1]; }
function spBelegt(){ var Z = SP.S().zellen, L = []; Object.keys(Z).forEach(function(k){ if(Z[k].bz) L.push(Z[k].bz); }); return L; }
function spNachbarn(q, r){
  var odd = q & 1;
  return [[q, r - 1], [q, r + 1], [q - 1, r + (odd ? 0 : -1)], [q - 1, r + (odd ? 1 : 0)], [q + 1, r + (odd ? 0 : -1)], [q + 1, r + (odd ? 1 : 0)]];
}
function spHexBild(id){
  var e = spEigen(id);
  return e ? '<div class="eig" style="background:' + e.farbe + '"></div>' : '<img src="img/bz-' + id + '.webp" alt="" draggable="false">';
}
function stadtplanView(){
  var S = SP.S();
  var h = '<div class="plan"><div class="feld" id="spfeld">' + (S.modus === "mischen" ? spMischen() : "") + '</div><aside class="seitl">';
  h += '<h3>Eure Stadt</h3><div class="modus"><span class="' + (S.modus === "waben" ? "on" : "") + '" onclick="spModus(\'waben\')">WABENKARTE</span><span class="' + (S.modus === "mischen" ? "on" : "") + '" onclick="spModus(\'mischen\')">KARTEN MISCHEN</span></div>';
  if(S.modus === "waben"){
    var frei = spAlle().filter(function(b){ return spBelegt().indexOf(b) < 0; });
    h += '<p class="tipp">' + (S.sel && !S.zellen[S.sel] ? "Bezirk anklicken, um ihn in die markierte Wabe zu legen." : "Freie Wabe (+) wählen oder einen Bezirk auf die Karte ziehen.") + '</p>';
    h += '<h4>Noch nicht besucht</h4><div class="vorrat">' + frei.map(function(b){ return '<div draggable="true" ondragstart="event.dataTransfer.setData(\'text\',\'neu:' + b + '\')" onclick="spSetze(\'' + b + '\')" title="' + esc(spName(b)) + '">' + spHexBild(b) + '<span>' + esc(spName(b).toUpperCase()) + '</span></div>'; }).join("") + '</div>';
    h += '<h4>Eigener Bezirk</h4><div class="eigen"><input id="spneu" placeholder="Name des Bezirks …" onkeydown="if(event.key===\'Enter\')spEigenNeu()"><b onclick="spEigenNeu()">+</b></div>';
    var z = S.sel && S.zellen[S.sel];
    if(z && z.bz){
      var id = z.bz;
      h += '<h4>Ausgewählt</h4><div class="auswahl" style="--c:' + spFarbe(id) + '"><b>' + esc(spName(id).toUpperCase()) + '</b>' +
        '<textarea id="spnotiz" placeholder="Notiz zu dieser Wabe …" oninput="spNotiz(this.value)">' + esc(z.notiz || "") + '</textarea><div class="ak">' +
        (SL.bezirke[id] ? '<span class="knopf klein" onclick="go(\'stadt/bezirk/' + id + '\')">BEZIRK ÖFFNEN</span>' : "") +
        '<span class="knopf klein hell" onclick="spEntfernen()">AUS DER WABE NEHMEN</span>' + (spEigen(id) ? '<span class="knopf klein hell" onclick="spEigenWeg(\'' + id + '\')">LÖSCHEN</span>' : "") + '</div></div>';
    }
    h += '<div class="spfuss"><span class="mehr" onclick="spLeeren()">KARTE LEEREN</span>' + szl("core", 36) + '</div>';
  } else {
    h += '<p class="tipp">Die Stadt verschiebt sich: Die Bezirke werden vor dem Spiel gemischt und neu ausgelegt. ' + (spBelegt().length ? "Gemischt werden die Bezirke eurer Wabenkarte." : "Noch keine Bezirke auf der Wabenkarte – gemischt werden alle.") + '</p>' +
      '<span class="knopf" onclick="spMischNeu()">NEU MISCHEN</span><div class="spfuss">' + szl("core", 36) + '</div>';
  }
  h += '</aside></div>';
  SL._nach = S.modus === "waben" ? spZeichnen : null;
  return h;
}
function spZeichnen(){
  var F = document.getElementById("spfeld"); if(!F) return;
  var S = SP.S(), Z = S.zellen, belegt = Object.keys(Z).filter(function(k){ return Z[k].bz; });
  var frei = {};
  if(!belegt.length) frei["0,0"] = 1;
  belegt.forEach(function(k){ var p = k.split(",").map(Number); spNachbarn(p[0], p[1]).forEach(function(n){ var nk = n.join(","); if(!(Z[nk] && Z[nk].bz)) frei[nk] = 1; }); });
  var mx = 0, my = 0;
  belegt.forEach(function(k){ var p = k.split(",").map(Number); mx += p[0] * SP_W * .75; my += p[1] * SP_H + (p[0] & 1 ? SP_H / 2 : 0); });
  if(belegt.length){ mx /= belegt.length; my /= belegt.length; }
  var cx = Math.round(F.clientWidth / 2 - SP_W / 2 - mx), cy = Math.round(F.clientHeight / 2 - SP_H / 2 - my), h = "";
  for(var q = -14; q <= 14; q++) for(var r = -12; r <= 12; r++){
    var x = cx + q * SP_W * .75, y = cy + r * SP_H + (q & 1 ? SP_H / 2 : 0);
    if(x < -SP_W || y < -SP_H || x > F.clientWidth || y > F.clientHeight) continue;
    var k = q + "," + r, z = Z[k], cls, inn = "";
    if(z && z.bz){ cls = "hx" + (S.sel === k ? " hier" : ""); inn = spHexBild(z.bz) + '<div class="nm">' + esc(spName(z.bz).toUpperCase()) + '</div>' + (z.notiz ? '<div class="nz" title="Notiz">✎</div>' : "") + (S.sel === k ? '<div class="rand"></div>' : ""); }
    else if(frei[k]) cls = "hx frei" + (S.sel === k ? " hier" : "");
    else cls = "hx leer";
    h += '<div class="' + cls + '" data-k="' + k + '" style="left:' + x + 'px;top:' + y + 'px;--c:' + (z && z.bz ? spFarbe(z.bz) : "#7fd0e6") + '"' + (z && z.bz ? ' draggable="true"' : "") + '>' + inn + '</div>';
  }
  F.innerHTML = h;
  F.querySelectorAll(".hx").forEach(function(d){
    var k = d.dataset.k;
    if(!d.classList.contains("leer")) d.onclick = function(){ S.sel = S.sel === k && !(Z[k] && Z[k].bz) ? "" : k; SP.save(); render(); };
    d.ondragstart = function(e){ e.dataTransfer.setData("text", "von:" + k); };
    d.ondragover = function(e){ if(!d.classList.contains("leer") || true) e.preventDefault(); };
    d.ondrop = function(e){ e.preventDefault(); spDrop(e.dataTransfer.getData("text"), k); };
  });
}
function spDrop(daten, k){
  var S = SP.S(), Z = S.zellen;
  if(/^neu:/.test(daten)){ Z[k] = { bz: daten.slice(4), notiz: (Z[k] && Z[k].notiz) || "" }; }
  else if(/^von:/.test(daten)){ var a = daten.slice(4); if(a === k) return; var t = Z[k]; Z[k] = Z[a]; if(t && t.bz) Z[a] = t; else delete Z[a]; }
  S.sel = k; SP.save(); render();
}
function spSetze(id){
  var S = SP.S(), k = S.sel;
  if(!k || (S.zellen[k] && S.zellen[k].bz)){
    /* keine freie Wabe gewählt: neben die zuletzt belegte legen */
    var bel = Object.keys(S.zellen).filter(function(x){ return S.zellen[x].bz; });
    if(!bel.length) k = "0,0";
    else { k = null; var o = bel.length; for(var i = bel.length - 1; i >= 0 && !k; i--){ var p = bel[i].split(",").map(Number), N = spNachbarn(p[0], p[1]); for(var j = 0; j < 6 && !k; j++){ var nk = N[(o + j) % 6].join(","); if(!(S.zellen[nk] && S.zellen[nk].bz)) k = nk; } } }
  }
  S.zellen[k] = { bz: id, notiz: "" }; S.sel = k; SP.save(); render();
}
function spNotiz(v){ var S = SP.S(), z = S.zellen[S.sel]; if(z){ z.notiz = v; SP.save(); } }
function spEntfernen(){ var S = SP.S(); delete S.zellen[S.sel]; SP.save(); render(); }
function spLeeren(){ if(!confirm("Wabenkarte leeren?")) return; var S = SP.S(); S.zellen = {}; S.sel = ""; SP.save(); render(); }
function spModus(m){ var S = SP.S(); S.modus = m; if(m === "mischen" && !S.aus.length) spMischNeu(true); SP.save(); render(); }
function spEigenNeu(){
  var i = document.getElementById("spneu"), n = (i && i.value || "").trim(); if(!n) return;
  var S = SP.S(), F = ["#58bea0", "#f9be3e", "#ef7022", "#be1e2d", "#7561ab", "#38bdaf", "#d47184", "#cec334"];
  var id = "eigen-" + (S.n++); S.eigene.push({ id: id, name: n, farbe: F[S.eigene.length % F.length] });
  SP.save(); spSetze(id);
}
function spEigenWeg(id){ var S = SP.S(); S.eigene = S.eigene.filter(function(e){ return e.id !== id; }); Object.keys(S.zellen).forEach(function(k){ if(S.zellen[k].bz === id) delete S.zellen[k]; }); SP.save(); render(); }
function spMischNeu(still){
  var S = SP.S(), L = spBelegt(); if(!L.length) L = spAlle();
  L = L.slice(); for(var i = L.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)), t = L[i]; L[i] = L[j]; L[j] = t; }
  S.aus = L.map(function(id){ return { id: id, r: (Math.random() * 10 - 5).toFixed(1) }; }); SP.save(); if(!still) render();
}
function spMischen(){
  var S = SP.S();
  return '<div class="misch">' + S.aus.filter(function(a){ return spAlle().indexOf(a.id) >= 0; }).map(function(a){
    return '<div class="mkarte" style="--c:' + spFarbe(a.id) + ';transform:rotate(' + a.r + 'deg)" onclick="' + (SL.bezirke[a.id] ? "go('stadt/bezirk/" + a.id + "')" : "") + '">' + spHexBild(a.id) + '<span>' + esc(spName(a.id).toUpperCase()) + '</span></div>';
  }).join("") + '</div>';
}
window.addEventListener("resize", function(){ if(HP[0] === "stadt" && HP[1] === "plan") spZeichnen(); });
/* Taste „m“: Stadtplan (toolmenu.js klickt .tm-map) */
(function(){ function knopf(){ var bar = document.querySelector(".topbar"), b = bar && bar.querySelector(".tb-burger"); if(!b || bar.querySelector(".tm-map")) return;
  var k = document.createElement("button"); k.type = "button"; k.className = "tm-map tm-book"; k.title = "Stadtplan (m)"; k.setAttribute("aria-label", "Stadtplan");
  k.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M7 3.5l5 2.9v5.8L7 15.1 2 12.2V6.4zM17 9l5 2.9v5.8l-5 2.9-5-2.9v-5.8z"/></svg>';
  k.onclick = function(e){ e.stopPropagation(); go("stadt/plan"); }; b.insertAdjacentElement("beforebegin", k); }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", knopf); else knopf(); setTimeout(knopf, 500); })();
