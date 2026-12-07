/* Daggerheart – Etappe D: Begegnungs-Leiste (Furcht, Gegner, Countdowns), alles in localStorage */
"use strict";
(function(){
var KEY = "dh_d_beg_v1", S = DD.load(KEY, null) || {furcht:0, g:[], cd:[]};
if(!S.g) S.g = []; if(!S.cd) S.cd = [];
function sv(){ DD.save(KEY, S); }
function uid(){ return "u" + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36); }
var B = DD.Beg = {};

B.add = function(id){
  var g = DD.byId(id); if(!g) return;
  var ex = null;
  if(g.t === "Scherge") S.g.forEach(function(e){ if(e.i === id) ex = e; });
  if(ex) ex.anz++;
  else S.g.push({u:uid(), i:id, anz:1, tp:0, st:0});
  sv(); B.render(); B.blink(); 
};
B.setze = function(u, k, n){ S.g.forEach(function(e){ if(e.u === u) e[k] = n; }); sv(); B.markDone(u); };
B.markDone = function(u){
  S.g.forEach(function(e){
    if(e.u !== u) return; var g = DD.byId(e.i); if(!g) return;
    document.querySelectorAll('.dbeg .gg[data-u="' + u + '"]').forEach(function(x){ x.classList.toggle("tot", g.t !== "Scherge" && e.tp >= g.tp); });
  });
};
B.blink = function(){
  document.querySelectorAll(".dbeg-host").forEach(function(h){ h.style.transition = "box-shadow .3s"; h.style.boxShadow = "0 0 0 2px var(--gold2)"; setTimeout(function(){ h.style.boxShadow = ""; }, 350); });
};
function nameOf(e, idx){
  var g = DD.byId(e.i), n = g.n;
  if(g.t === "Scherge") return n;
  var same = S.g.filter(function(x){ return x.i === e.i; });
  return same.length > 1 ? n + " " + (same.indexOf(e) + 1) : n;
}
B.html = function(){
  var h = '<h3>Begegnung<button data-act="reset" data-tip="Begegnung leeren">Leeren</button></h3>';
  h += '<div class="fu"><div class="lab"><span>Furcht</span><span class="zwei"><button class="sm" data-act="fm" aria-label="Furcht senken">−</button><b>' + S.furcht + '</b><button class="sm" data-act="fp" aria-label="Furcht erhöhen">+</button></span></div><div class="pips">';
  for(var i = 0; i < 12; i++) h += '<i data-act="fz" data-i="' + i + '"' + (i < S.furcht ? ' class="x"' : "") + "></i>";
  h += "</div></div>";
  h += '<div class="sec"><div class="lab"><span>Gegner</span></div>';
  if(!S.g.length) h += '<div class="leer">Mit „+“ aus der Gegnerliste hinzufügen.</div>';
  S.g.forEach(function(e){
    var g = DD.byId(e.i); if(!g) return;
    var scherge = g.t === "Scherge", tot = !scherge && e.tp >= g.tp;
    h += '<div class="gg' + (tot ? " tot" : "") + '" data-u="' + e.u + '"><div class="n"><a data-act="open" data-i="' + esc(g.i) + '">' + esc(nameOf(e)) + '</a><button class="xx" data-act="del" data-tip="Entfernen" aria-label="Entfernen">×</button></div><div class="m">' + esc(g.t) + " · Schwierigkeit " + g.sw + " · Schwellen " + esc(DD.schw(g)) + '</div><div class="zz">';
    if(scherge) h += '<span class="zwei"><u>Anzahl</u><button class="sm" data-act="am" aria-label="Weniger">−</button><b>' + e.anz + '</b><button class="sm" data-act="ap" aria-label="Mehr">+</button></span>';
    else h += "<span><u>TP</u>" + DD.boxes(g.tp, e.tp, "tp", 'data-u="' + e.u + '"') + "</span><span><u>Stress</u>" + DD.boxes(g.st, e.st, "st", 'data-u="' + e.u + '"') + "</span>";
    if(g.an) h += "<span><u>ANG</u>" + esc(g.an[0]) + " · " + esc(g.an[3]) + "</span>";
    h += "</div></div>";
  });
  h += "</div>";
  h += '<div class="sec"><div class="lab"><span>Countdowns</span></div>';
  S.cd.forEach(function(c){
    var aus = c.val <= 0;
    h += '<div class="cd" data-c="' + c.u + '"><button class="zl' + (aus ? " aus" : "") + '" data-act="cdn" data-tip="Herunterzählen">' + (aus ? "Löst aus" : c.val) + '</button><span class="cn">' + esc(c.name || "Countdown") + "<small>Start " + c.start + '</small></span><button class="sm" data-act="cdu" data-tip="Zurück" aria-label="Zurück">↶</button><button class="xx" data-act="cdx" data-tip="Entfernen" aria-label="Entfernen">×</button></div>';
  });
  var opt = ""; for(var n = 1; n <= 20; n++) opt += '<option' + (n === (B.cdStart || 4) ? " selected" : "") + ">" + n + "</option>";
  h += '<div class="neu"><input type="text" placeholder="Name" data-cdname maxlength="40" aria-label="Name des Countdowns"><select data-cdnum aria-label="Startwert">' + opt + '</select><button data-act="cda" data-tip="Countdown anlegen">+</button></div></div>';
  return h;
};
B.render = function(){
  var h = B.html();
  document.querySelectorAll(".dbeg-host").forEach(function(x){
    var keep = x.querySelector("[data-cdname]"), val = keep ? keep.value : "", foc = keep && document.activeElement === keep;
    x.innerHTML = h;
    var k2 = x.querySelector("[data-cdname]"); if(k2){ k2.value = val; if(foc) k2.focus(); }
  });
  var b = document.querySelector(".tb-beg b"); if(b){ b.textContent = S.g.length; b.style.display = S.g.length ? "" : "none"; }
};
B.hostHTML = function(){ return '<div class="dbeg dbeg-host">' + B.html() + "</div>"; };

document.addEventListener("click", function(e){
  var el = e.target.closest && e.target.closest("[data-act]"); if(!el || !el.closest(".dbeg")) return;
  var a = el.getAttribute("data-act"), gg = el.closest(".gg"), u = gg && gg.getAttribute("data-u"), cdE = el.closest(".cd"), cu = cdE && cdE.getAttribute("data-c");
  var ent = u ? S.g.filter(function(x){ return x.u === u; })[0] : null, c = cu ? S.cd.filter(function(x){ return x.u === cu; })[0] : null;
  if(a === "fz"){ var i = +el.getAttribute("data-i"); S.furcht = S.furcht === i + 1 ? i : i + 1; }
  else if(a === "fp") S.furcht = Math.min(12, S.furcht + 1);
  else if(a === "fm") S.furcht = Math.max(0, S.furcht - 1);
  else if(a === "open"){ go("ge/gegner/" + el.getAttribute("data-i")); return; }
  else if(a === "del" && ent) S.g.splice(S.g.indexOf(ent), 1);
  else if(a === "ap" && ent) ent.anz++;
  else if(a === "am" && ent){ ent.anz--; if(ent.anz < 1) S.g.splice(S.g.indexOf(ent), 1); }
  else if(a === "cdn" && c) c.val = Math.max(0, c.val - 1);
  else if(a === "cdu" && c) c.val = Math.min(c.start, c.val + 1);
  else if(a === "cdx" && c) S.cd.splice(S.cd.indexOf(c), 1);
  else if(a === "cda"){
    var host = el.closest(".dbeg"), nm = host.querySelector("[data-cdname]").value.trim(), st = +host.querySelector("[data-cdnum]").value;
    B.cdStart = st; S.cd.push({u:uid(), name:nm, start:st, val:st}); host.querySelector("[data-cdname]").value = "";
  }
  else if(a === "reset"){ if(!confirm("Begegnung leeren (Furcht, Gegner, Countdowns)?")) return; S.furcht = 0; S.g = []; S.cd = []; }
  else return;
  sv(); B.render();
});
document.addEventListener("keydown", function(e){
  if(e.key === "Enter" && e.target && e.target.hasAttribute && e.target.hasAttribute("data-cdname")){ var b = e.target.parentNode.querySelector('[data-act="cda"]'); if(b) b.click(); }
});

/* Kopfsymbol und Seitenfach für alle Bereiche außer Gegner/Umgebungen */
var SYM = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5.5c0 4.4-3 7.8-7 9.5-4-1.7-7-5.1-7-9.5V6l7-3z"/><path d="M12 8v8M9 11h6"/></svg>';
function amSeite(){ var r = (location.hash || "").slice(1).split("/"); return r[0] === "ge" && (r[1] === "gegner" || r[1] === "umgebungen"); }
function stand(){
  document.body.classList.toggle("dgl-hide", amSeite());
  var dr = document.getElementById("dbegDr"); if(dr && amSeite()) dr.classList.remove("on");
}
function init(){
  var top = document.getElementById("top"); if(!top || top.querySelector(".tb-beg")) return;
  var bu = top.querySelector(".tb-burger");
  var b = document.createElement("button"); b.type = "button"; b.className = "ik tb-beg"; b.setAttribute("aria-label", "Begegnung"); b.title = "Begegnung"; b.setAttribute("data-tip", "Begegnung");
  b.innerHTML = SYM + "<b></b>";
  b.style.cssText = "flex:none;width:40px;height:40px;align-self:center;margin:0 8px 0 0;padding:0;display:inline-flex;align-items:center;justify-content:center;background:rgba(127,127,127,.10);border:1px solid rgba(127,127,127,.38);border-radius:10px;color:inherit;cursor:pointer;position:relative";
  b.onclick = function(){ var d = document.getElementById("dbegDr"); d.classList.toggle("on"); b.classList.toggle("on", d.classList.contains("on")); if(d.classList.contains("on")) B.render(); };
  if(bu) top.insertBefore(b, bu); else top.appendChild(b);
  var d = document.createElement("div"); d.className = "dbeg-dr"; d.id = "dbegDr"; d.innerHTML = B.hostHTML(); document.body.appendChild(d);
  B.render(); stand();
}
window.addEventListener("hashchange", stand);
document.addEventListener("keydown", function(e){ if(e.key === "Escape"){ var d = document.getElementById("dbegDr"); if(d) d.classList.remove("on"); var b = document.querySelector(".tb-beg"); if(b) b.classList.remove("on"); } });
if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
window.addEventListener("load", function(){ init(); setTimeout(init, 400); });
})();
