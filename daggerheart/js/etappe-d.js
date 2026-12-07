/* Daggerheart – Etappe D: Gegner, Umgebungen, Kampfleitfaden, Gegnertypen, Improvisieren, Begegnungs-Leiste.
   Lädt nach den Dateien in js/d/ und js/data/d/ (Reihenfolge in index.html). */
"use strict";
(function(){
  function nach(){ if(window.DD){ DD.nachGegner && DD.nachGegner(); DD.nachTypen && DD.nachTypen(); if(DD.Beg) DD.Beg.render(); } }
  var vor = window.afterRender;
  window.afterRender = function(){ if(vor) vor.apply(this, arguments); nach(); };

  if(window.GSuche){
    GSuche.add(function(add){
      (window.DH_GEGNER || []).forEach(function(g){
        add(g.n, "Gegner", "#ge/gegner/" + g.i, [g.en, g.t, "Rang " + g.r, g.b, g.m]);
      });
      (window.DH_UMG || []).forEach(function(u){
        add(u.n, "Umgebungen", "#ge/umgebungen/" + u.i, [u.en, u.t, "Rang " + u.r, u.b, u.m]);
      });
      (window.DH_TYPEN || []).forEach(function(t){
        add(t.n + " (Gegnertyp)", "Gegnertypen", "#ge/typen/" + t.id, [t.en, t.ein]);
      });
    });
  }
})();
