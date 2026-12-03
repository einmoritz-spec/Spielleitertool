/* Köder (S. 11) und Angelplätze (S. 13) */
window.FK = window.FK || {};
FK.koeder = {t:"Elender, fauliger, sich windender Köder", p:11, vor:["Du darfst mit W6 Stück normalem Köder beginnen statt mit einem deiner W12 Startgegenstände.","Du kannst Köder außerdem zu folgenden Preisen kaufen."], liste:[
 ["Schlechter Köder","1 S","-1 auf alle Proben auf Grimmiges Standhalten in diesem Fisk-Kampf."],
 ["Normaler Köder","5 S","Wähle Stein, Papier oder Schere. Wenn du diesen Schachzug einsetzt und in diesem Fisk-Kampf gewinnst, erhältst du +1 extra auf deine Probe auf Grimmiges Standhalten."],
 ["Außergewöhnlicher Köder","15 S","+1 auf alle Proben auf Grimmiges Standhalten während dieses Fisk-Kampfes."]]};
FK.orte = {t:"Trübe Gewässer, in denen es Reichtümer zu ergründen gilt", p:13,
 vor:["Folgende Arten von Angelplätzen können in dieser Welt gefunden werden.","Jeder Angelplatz hat einen Angelplatz-Würfel und eine Umgebung.","Der Angelplatz-Würfel bestimmt den Schwierigkeitsgrad des Fisk, der dort gefunden werden kann, und wird jedes Mal gewürfelt, wenn jemand versucht, den Platz zu befischen."],
 stufen:[["4 oder weniger","W66","Wertlose Exemplare"],["5–8","W20","Elende Wichte, die fliegen, schwimmen oder kriechen"],["9+","W12","Verdammte Leviathane"]],
 nach:["Passt die Umgebung des gewürfelten Fisk zur Umgebung des Angelplatzes, hast du genau den am Haken.","Passt sie nicht, wählt der Spielleiter den nächstähnlichen Fisk, dessen Umgebung passt, und du musst dich ihm stellen."],
 liste:[
  ["Teich","W4","W"],["Müllhalde","W4","H"],["Wurmzerfressener Leichnam","W4","O"],
  ["Fluss","W6","W"],["Friedhof","W6","H"],["Fliegengedunsenes Ungetüm","W6","O"],
  ["Ozean","W8","W"],["Bröckelnde Ruine","W8","H"],["Brandiger Rumpf eines erdgebundenen Kolosses","W8","O"],
  ["Bodenloser Abgrund","W10","W"],["Vom Unglück heimgesuchte Stadt","W10","H"],["Verwesender Körper eines Gottes","W10","O"]],
 umg:{W:"Wässrig",H:"Halde",O:"Organisch",B:"Beliebig"}};
