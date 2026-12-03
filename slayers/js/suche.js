/* SLAYERS – Volltextsuche (Taste „f“) über Regeln, Klassen, Bezirke, Jagden und Bestiarium */
GSuche.add(function(add){
  var BER = { regeln: "Regeln", stadt: "Die Stadt", jagden: "Jagden", leitung: "Spielleitung" };
  Object.keys(SL.seiten || {}).forEach(function(k){
    var s = SL.seiten[k], b = BER[k.split("/")[0]] || "Inhalt";
    (s.abschnitte || []).forEach(function(a){ add(s.titel + (a.titel ? " › " + a.titel : ""), b, "#" + k, a); });
  });
  Object.keys(SL.klassen || {}).forEach(function(k){ add(SL.klassen[k].name, "Klassen", "#klassen/" + k, SL.klassen[k]); });
  Object.keys(SL.bezirke || {}).forEach(function(k){ var z = SL.bezirke[k]; add(z.name, "Bezirke", "#stadt/bezirk/" + k, z); });
  Object.keys(SL.jagden || {}).forEach(function(k){ var j = SL.jagden[k];
    (j.abschnitte || []).forEach(function(a){ add(j.titel + (a.titel ? " › " + a.titel : ""), "Jagden", "#jagden/" + k, a); }); });
  (SL.monster || []).forEach(function(m){ add(m.name, "Bestiarium", function(){ location.hash = "#bestiarium"; setTimeout(function(){ var e = document.getElementById("mk-" + m.id) || document.querySelector('[data-mid="' + m.id + '"]'); if(e) e.scrollIntoView({ block: "center" }); }, 120); }, m); });
});
GSuche.skip = { en: 1, quelle: 1, autor: 1 };
window.sucheOpen = GSuche.open;
