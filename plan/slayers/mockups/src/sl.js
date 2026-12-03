/* Entwurfs-Helfer: Kopfzeile, Unterleiste, Papier-Risskanten, Erklärungen (#e) */
(function(){
  var B = document.body, R = ["Die Stadt","Regeln","Klassen","Jagden","Bestiarium","Spielleitung"];
  var IC = {
    i:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg>',
    buch:'<svg viewBox="0 0 24 24"><path d="M4 5c3-1.3 5.5-1 8 1 2.5-2 5-2.3 8-1v14c-3-1.3-5.5-1-8 1-2.5-2-5-2.3-8-1z"/><path d="M12 6v14"/></svg>',
    such:'<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/></svg>',
    gal:'<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="14"/><path d="M4 16l5-5 4 4 3-3 4 4"/><circle cx="15.5" cy="9" r="1.3"/></svg>',
    burg:'<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>'
  };
  function riss(seed, farbe){
    var p = "M0 0 H1000 V", x = 1000, s = seed || 7, pts = [];
    function r(){ s = (s * 9301 + 49297) % 233280; return s / 233280; }
    for (x = 1000; x >= 0; x -= 6 + r() * 14) pts.push(x.toFixed(1) + " " + (2 + r() * 6.5).toFixed(1));
    return '<svg viewBox="0 0 1000 9" preserveAspectRatio="none"><path fill="' + farbe + '" d="M0 0 H1000 V' + pts.join(" L") + ' L0 4 Z"/></svg>';
  }
  window.SLriss = riss;
  if (B.dataset.reiter !== undefined) {
    var on = B.dataset.reiter, h = '<header class="kopf"><a class="logo"><img src="img/logo-weiss.webp" alt="Slayers"><span class="dd"></span></a>';
    if (on) { h += '<nav class="reiter">'; R.forEach(function(n){ h += '<a class="' + (n === on ? "on" : "") + '">' + n.toUpperCase() + '</a>'; }); h += '</nav>'; }
    h += '<span class="sp"></span><div class="knoepfe"><span>' + IC.i + '</span><span>' + IC.buch + '</span><span>' + IC.such + '</span><span>' + IC.gal + '</span><span>' + IC.burg + '</span></div></header>';
    if (B.dataset.unter) {
      var u = B.dataset.unter.split("|"), uo = B.dataset.unterOn, ur = (B.dataset.unterRechts || "");
      h += '<nav class="unter">' + u.map(function(n){ return '<a class="' + (n === uo ? "on" : "") + '">' + n.toUpperCase() + '</a>'; }).join("");
      if (ur) h += '<span class="rechts">' + ur + '</span>';
      h += '<div class="riss u">' + riss(11, "#dae5f2") + '</div></nav>';
    }
    B.insertAdjacentHTML("afterbegin", h);
  }
  document.querySelectorAll("[data-riss]").forEach(function(el){
    var a = el.dataset.riss.split(","), d = document.createElement("div");
    d.className = "riss " + (a[1] || "u"); d.innerHTML = riss(+a[2] || 3, a[0]);
    if (a[1] === "o") { d.style.top = "-8px"; d.firstChild.style.transform = "scaleY(-1)"; }
    el.style.position = el.style.position || "relative"; el.appendChild(d);
  });
  if (location.hash === "#e") B.classList.add("erklaert");
})();
