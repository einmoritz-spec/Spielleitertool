/* ORC BORG – Bestiarium (S. 21–28): Große Roboter, Dämonen, Raumfahrer, Orks. w = Werte, s = Besonderes */
window.OR = window.OR || {};
OR.gegner = [
 {id:"roboter", n:"Große Roboter", p:21, bild:"pilot", farbe:"#ff3eb0",
  x:"Der ultimative Ausdruck orkischer Macht ist der GROSSE ROBOTER – klappernde, qualmende, kreischende Kriegsmaschinen, die vor Stacheln, Knarren, Klauen und Rost starren. Die meisten werden von einem einzelnen Ork gesteuert, dessen Hirn und Körper ins Gerät verdrahtet sind, damit er es richtig kontrollieren kann; man kann einen auch ohne Anschluss bedienen, aber das Lenken wird viel schwerer.",
  regeln:[
   ["WENN DU ANGESCHLOSSEN BIST (das dauert mehrere Stunden), kannst du den Großen Roboter wie eine Verlängerung deines Körpers behandeln und normal handeln."],
   ["WENN DU NICHT ANGESCHLOSSEN BIST, kannst du versuchen, den Großen Roboter wie eine Verlängerung deines Körpers zu behandeln, aber alle Aktionen werden mit +2 SG gewürfelt."],
   ["Wirst du angegriffen, nimmt dein Großer Roboter den Schaden statt dir. Gehen seine Trefferpunkte aus, würfle auf der Tabelle GROSSER ROBOTER – KRITISCHER SCHADEN unten."],
   ["Ein aktivierter Großer Roboter ohne Pilot hat eine 1-in-4-Chance durchzudrehen und etwas Gefährliches zu tun, etwa wichtige Ausrüstung zu zerlegen, tragende Wände einzutreten, Umstehende zu massakrieren oder einen Weltraumspaziergang an der Außenseite des Wracks zu machen."],
   ["Wirst du aus einem Großen Roboter gerissen, nimm W6 Schaden und würfle zweimal auf der Tabelle VERSTÜMMELT, um den körperlichen Schaden an deinem Körper darzustellen."],
   ["Du kannst einen Großen Roboter reparieren, wenn du Zeit dafür hast, und stellst W6 TP pro erfolgreichem Arbeitstag wieder her – bis er mindestens 3 TP hat, ist er nicht einsatzfähig."]],
  liste:[
   {n:"Terpsichore’s Vaunt", w:["TP 15","Moral 9","Phasenpanzerung −W6","Phantomkanonen W3 Angriffe mit W8"], s:"Kann mit rückwärtigen Triebwerken abheben/gleiten; hat zwei Technozauberei-Runen eingebaut", x:"Außerirdische Technik, ausgegraben aus The Maiden’s Lament"},
   {n:"Massive Problem", w:["TP 20","Moral 8","Ketten −W2","Eine Riesenfaust 2W6"], s:"Doppelter Schaden gegen Objekte und Fahrzeuge", x:"Du brauchst nur einen Arm, wenn er so gut ist wie der eine, der an Massive Problem hängt"},
   {n:"Metal Bastard", w:["TP 15","Moral 10","Stahlplatten −W6","Sägeklauen W10"], s:"Leicht zu treffen; SG10. Stacheln und Widerhaken; nimm W2 Schaden, wenn du ihn im Nahkampf angreifst", x:"Launisch und ehrwürdig, über Generationen weitergegeben"},
   {n:"Razor Roach", w:["TP 10","Moral 6","Schrottkraftfeld −W8","Elektroklauen 2W4"], x:"Leichter Roboter, bemannt von Goblins, die vorankommen wollen"},
   {n:"Bang Ten Thousand", w:["TP 16","Moral 7","Barrikadenpanzerung −W4 von vorn","Unendliche Untergangskanone W6 Angriffe mit W8, SG10 zum Verteidigen"], x:"Lautester Roboter im Wrack, Rockstar-Pilot"},
   {n:"Rust Bitch", w:["TP 16","Moral 7","Überlappende Platten −W4","Zertrümmerkanone W10 + W6 Explosion für alle in der Nähe (siehe Besonderes), Hieb W6"], s:"Um die Zertrümmerkanone nachzuladen, würfle zu Beginn deines Zuges W6; bei 4+ ist sie geladen", x:"Reisender Söldner-Roboter mit einer untrennbaren Dreiork-Besatzung"}],
  krit:{t:"Großer Roboter – Kritischer Schaden", w:"W6", liste:[
   "Explodiert, 4W6 Schaden für alle darin, W6 Schaden für alle in der Nähe. Kann nicht repariert werden.",
   "Fängt Feuer, W4 Schaden/Runde für alle darin, explodiert wie oben in W6 Zügen, wenn nicht gelöscht.",
   "Kracht in etwas Wichtiges/stürzt darauf und zerstört es.",
   "Bein (oder Beinäquivalent) verstümmelt und nutzlos.",
   "Waffe zerstört.",
   "Schrapnell, Pilot erleidet W8 Schaden."]}},
 {id:"daemonen", n:"Dämonen", p:23, bild:"daemonen", farbe:"#ffe600", x:"Bleiche Xenomorphe, die unaussprechliche Herren anbeten. Dämonenblütige Kultführer, deren außerirdische Physiologie durch ihre Abstammung höllisch wurde. Größer und dünner als ein Ork, bösartige Engel dunkler Götter. Interdimensionaler Müll, der Zwietracht säen will.",
  liste:[
   {n:"Kultist", w:["TP 4","Moral 6","Rostiger Dolch W4"], x:"Bleiche Xenomorphe, die unaussprechliche Herren anbeten"},
   {n:"Sprössling", w:["TP 6","Moral 9","Opferklinge W6"], s:"Dunkler Pakt funktioniert wie ein zufälliges Gebet", x:"Dämonenblütige Kultführer; ihre außerirdische Physiologie wurde durch ihre Abstammung höllisch"},
   {n:"Lakai (Dämon)", w:["TP 6","Moral 4","Klauen W4"], x:"Interdimensionaler Müll, der Zwietracht säen will"},
   {n:"Zelebrant (Dämon)", w:["TP 9","Moral 8","Vernarbte Haut −W2","Heulendes Schwert W6"], x:"Größer und dünner als ein Ork, bösartige Engel dunkler Götter"},
   {n:"Gottwandler (Dämon)", w:["TP 16","Moral 10","Schwarzstahl-Panzerung −W6","Gemetzelklingen W10"], s:"Macht W3 Angriffe pro Runde", x:"Geflügelte Abscheulichkeiten mit vielen Armen, die böse Schwerter halten"}]},
 {id:"raumfahrer", n:"Raumfahrer", p:25, bild:"raumfahrer", farbe:"#ffe600", x:"Menschen, deren Vorfahren mit ihren Schiffen ins Wrack gekracht sind, verwildert und verzweifelt.",
  liste:[
   {n:"Raumfahrer", w:["TP 7","Moral 7","Schrottklinge W6 oder Uralte Aufruhrflinte W6"], x:"Menschen, deren Vorfahren mit ihren Schiffen ins Wrack gekracht sind, verwildert und verzweifelt"},
   {n:"Raumfahrer-Auserwählter", w:["TP 10","Moral 9","Keramikpanzerung −W4","Uraltes Kraftschwert W8, ignoriert Rüstung"], s:"SG14, um ihn im Zweikampf zu treffen", x:"Kaltäugige Anführer der Raumfahrer-Erntebanden"},
   {n:"Raumfahrer-Götterredner", w:["TP 5","Moral 6","Betäubungsstab W4, Ziel lässt gehaltene Waffen fallen"], s:"Trägt zwei Technozauberei-Runen", x:"Übersät mit zirpender Bionik, kaum noch Fleisch übrig"}]},
 {id:"orks", n:"Orks", p:27, bild:"orks", farbe:"#ff3eb0", x:"Priester, Schützen und Räuber des Wracks – und der Goblin, der niemanden etwas Gutes zutraut.",
  liste:[
   {n:"Stürmer (Ork)", w:["TP 9","Moral 7","Schrottrüstung −W2","Blaster W6 und Stichmesser W4 oder Schneider W6"], x:"Gemein aussehende Bastarde, die in rivalisierende Festungen einbrechen und stehlen, was sie tragen können"},
   {n:"Scharfschütze (Ork)", w:["TP 9","Moral 6","Kanone W8"], s:"SG13 zum Verteidigen", x:"Jeder ist rechtmäßig mit seinem eigenen Gewehr verheiratet und liebt es innig"},
   {n:"Brüllpriester (Ork)", w:["TP 10","Moral 9","Schneider W6+2"], s:"Trägt zwei Gebete", x:"Religiöse Führer der Orks, irre und vor Muskeln berstend"},
   {n:"Glubschäugiger Goblin", w:["TP 4","Moral 4","Stichmesser W4"], s:"Würfle zu Beginn jeder Runde einen W6, wenn du auf ihrem Heimatgebiet gegen sie kämpfst; bei einer 1 löst ein zufälliger Spielercharakter eine Falle aus und nimmt W6 Schaden", x:"Elende kleine Feiglinge mit einem kranken Sinn für Humor"}]}
];
