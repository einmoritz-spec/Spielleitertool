/* Charakterbogen – Lage der Felder auf dem Original (Character Sheet, 595,276 × 419,528 pt).
   Hintergrund: img/bogen/bogen.webp (Bildschirm) / bogen.jpg (PDF) – englischer Text entfernt, deutsche Beschriftung eingesetzt
   (Skripte: plan/moerkborg/bogen_retusche.py, bogen_beschriftung.py).
   [schlüssel, x, y, breite, höhe, art, schrift-pt]  art: "" Text · "multi" mehrzeilig · "zahl" große Zahl · "wahl" feste Auswahl */
var MB_BOGEN_W = 595.276, MB_BOGEN_H = 419.528;
var MB_BOGEN_F = [
 ["name", 62, 37, 134, 18, "", 13],
 ["beschr", 29, 81, 164, 92, "multi", 8.6],
 ["klasse", 62, 185.5, 132, 15, "wahl", 10.5],
 ["klassetext", 31, 202, 162, 52, "multi", 7.6],
 ["macht0", 29, 287.5, 166, 16.5, "multi", 8.2],
 ["macht1", 29, 308, 166, 26, "multi", 8.2],
 ["macht2", 29, 339, 166, 26, "multi", 8.2],
 ["macht3", 29, 370, 166, 25, "multi", 8.2],
 ["tp", 254, 52, 39, 24, "zahl", 19],
 ["tpmax", 299, 52, 36, 24, "zahl", 19],
 ["staerke", 297, 139, 33, 25, "zahl", 15.5],
 ["geschick", 291, 188, 33, 25, "zahl", 15.5],
 ["praesenz", 296, 246, 33, 25, "zahl", 15.5],
 ["zaehigkeit", 242, 309, 40, 25, "zahl", 15.5],
 ["omen", 238, 371, 62, 32, "zahl", 22],
 ["waffe0", 387, 21.5, 152, 13, "", 9.5],
 ["waffe1", 389, 60.5, 170, 13, "", 9.5],
 ["ruestung", 396, 99.5, 119, 15, "", 9.5],
 ["silber", 421, 377, 38, 16, "zahl", 13]
];
/* Ausrüstung: 8 Zeilen × 2 Spalten, Unterkante = Linie des Originals (linke Spalte läuft schräg) */
(function(){
  var L = [173.5, 202.3, 231.0, 259.8, 288.6, 317.4, 346.2, 373.6];
  L.forEach(function(y, i){
    var x0 = 362 + i * 2.4;
    MB_BOGEN_F.push(["aus" + i + "a", x0, y - 15.5, 459 - x0, 14.5, "", 9]);
    MB_BOGEN_F.push(["aus" + i + "b", 464, (i === 7 ? 370.4 : y) - 15.5, 101, 14.5, "", 9]);
  });
})();
/* Kreise: Rüstungsstufe 1–3, Heimsuchungen 1–6 und das Siegel */
var MB_BOGEN_K = {
 stufe: [[527.2, 104.6], [543.1, 104.6], [558.9, 104.6]], stufeR: 6.4,
 heim: [[471.3, 390.0], [484.65, 390.0], [498.25, 390.0], [510.7, 390.0], [523.75, 390.0], [537.2, 390.0]], heimR: 6.6,
 siegel: [553.6, 389.2], siegelR: 9.4
};
