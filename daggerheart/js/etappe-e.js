/* Daggerheart – Etappe E: Kampagnenrahmen (#kr/<rahmen>/<abschnitt>).
   Lädt nach js/data/e/*.js und js/e/*.js (Reihenfolge in index.html). Registriert die Ansichten, die Suche, die Taste „m“ (Karte)
   und das Schrumpfen des Kopfbilds beim Scrollen. */
"use strict";
(function(){
  /* Ansicht: eine Funktion für alle Abschnitte; args = [rahmen, abschnitt] */
  DH.view("kr", function(args){ return DHE.seite(args[0], args[1] || "ueberblick"); });

  /* nach dem Rendern: Zähler füllen, Markierungen der Karte zeichnen, Kopf zurücksetzen */
  var vor = window.afterRender;
  window.afterRender = function(){
    if(vor) vor.apply(this, arguments);
    if(!document.querySelector(".e-kopf")) return;
    DHE.fill(); DHE.karteInit(); kopfKlein();
  };
  function kopfKlein(){
    var k = document.querySelector(".e-kopf"); if(!k || k.classList.contains("mini")) return;
    k.classList.toggle("klein", window.scrollY > 150);
  }
  window.addEventListener("scroll", kopfKlein, {passive: true});

  /* Taste „m“ öffnet in einem Kampagnenrahmen die Karte */
  document.addEventListener("keydown", function(e){
    if(e.key !== "m" && e.key !== "M") return;
    if(e.ctrlKey || e.metaKey || e.altKey) return;
    var t = e.target || {};
    if(/INPUT|TEXTAREA|SELECT/.test(t.tagName || "") || t.isContentEditable) return;
    if(document.querySelector(".modal,.gzoom")) return;
    var h = (location.hash || "").slice(1).split("/");
    if(h[0] !== "kr" || !h[1]) return;
    if(h[2] === "karte") return;
    e.preventDefault(); go("kr/" + h[1] + "/karte");
  });

  /* Suche: jeder Abschnitt jedes Rahmens (Directive-Zeilen werden entfernt) */
  if(window.GSuche){
    GSuche.add(function(add){
      var abs = window.DH_RAHMEN_ABS || [];
      (window.DH_RAHMEN || []).forEach(function(r){
        var D = DHE.daten(r.id); if(!D) return;
        abs.forEach(function(a){
          var h = "#kr/" + r.id + "/" + a[0], t = (D.abs[a[0]] || {}).t || "";
          t = String(t).replace(/^@\w+.*$/gm, " ").replace(/^[~#+>-]+\s*/gm, "");
          if(a[0] === "ueberblick") add(r.t + " › " + a[1], "Kampagnenrahmen", h, [r.en, r.z, D.pitch, D.ton, D.themen, D.insp, D.autor, t]);
          else if(a[0] === "karte") add(r.t + " › Karte", "Kampagnenrahmen", h, [r.en, "Karte Orte", D.orte]);
          else add(r.t + " › " + a[1], "Kampagnenrahmen", h, [t]);
        });
      });
    });
  }
})();
