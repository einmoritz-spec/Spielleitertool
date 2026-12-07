/* Volltextsuche (Taste „f“). Spätere Etappen ergänzen eigene GSuche.add(...)-Blöcke in ihren Dateien. */
"use strict";
GSuche.add(function(add){
  DH_NAV.forEach(function(n){
    n.unter.forEach(function(u){ add(n.t + " › " + u[1], n.t, "#" + n.id + "/" + u[0], [u[1]]); });
  });
  DH_KLASSEN.forEach(function(k){ add(k[1], "Klassen", "#ch/klassen/" + k[0], [k[1], k[2]]); });
  DH_DOMAENEN.forEach(function(d){ add(d[1], "Domänen", "#ch/domaenen/" + d[0], [d[1], d[2]]); });
  DH_RAHMEN.forEach(function(r){ add(r.t, "Kampagnenrahmen", "#kr/" + r.id + "/ueberblick", [r.t, r.en, r.z]); });
});
window.sucheOpen = GSuche.open;
