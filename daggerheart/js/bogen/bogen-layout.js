/* Daggerheart – Charakterbogen: Beschriftungen in den Original-Kästen (Koordinaten in PDF-Punkten, Seite 612 × 792).
   Format: [x0, y0, x1, y1, Größe, Klassen, Text]. Klassen: e Eveleth, et Eveleth dünn, o Overpass, ob Overpass fett;
   w weiß, g grau, g2 hellgrau, k schwarz; c zentriert, r rechts; p Absatz (Umbruch, x1 = rechte Kante). */
window.DHBL = (function(){
  function z(cx, y, w, sz, cls, t){ return [cx - w / 2, y, cx + w / 2, y + sz * 1.3, sz, cls + " c", t]; }
  var ATT = [["Beweglichkeit", 196.1, ["Sprinten", "Springen", "Manövrieren"]], ["Stärke", 264.4, ["Heben", "Zerschmettern", "Ringen"]], ["Finesse", 330.7, ["Beherrschen", "Verbergen", "Tüfteln"]],
    ["Instinkt", 397.3, ["Wahrnehmen", "Spüren", "Navigieren"]], ["Präsenz", 465.5, ["Bezaubern", "Auftreten", "Täuschen"]], ["Wissen", 531.9, ["Erinnern", "Analysieren", "Begreifen"]]];
  var H = [
    [10.4, 9.6, 199, 37, 19.1, "e w", "Daggerheart"], [11.7, 33.4, 199, 47, 11.1, "et w", "Charakterbogen"],
    [208.2, 8.4, 300, 16, 5.7, "e g", "Name"], [401.4, 8.4, 480, 16, 5.7, "e g", "Pronomen"],
    [197.7, 28.2, 300, 36, 5.7, "e g", "Herkunft"], [371.5, 28.2, 500, 36, 5.7, "e g", "Klasse & Unterklasse"],
    z(570, 47.2, 50, 7.7, "e w", "Stufe"), z(38.5, 117.6, 46, 6.3, "e w", "Ausweichwert"), z(104.6, 117.3, 51, 7.7, "e w", "Rüstung"),
    z(134.5, 156.8, 190, 10, "e", "Schaden & Gesundheit"), z(136.6, 174, 220, 6.4, "o", "Addiere deine aktuelle Stufe zu deinen Schadensschwellen."),
    z(48.7, 189.2, 34, 6.2, "e w", "Leichter"), z(48.7, 198, 34, 6.2, "e w", "Schaden"), z(136.7, 189.2, 34, 6.2, "e w", "Schwerer"), z(136.7, 198, 34, 6.2, "e w", "Schaden"),
    z(224.6, 189.2, 34, 6.2, "e w", "Kritischer"), z(224.6, 198, 34, 6.2, "e w", "Schaden"),
    z(48.7, 211, 60, 6.4, "o", "1 TP markieren"), z(136.7, 211, 60, 6.4, "o", "2 TP markieren"), z(224.4, 211, 60, 6.4, "o", "3 TP markieren"),
    [16.8, 228.4, 40, 240, 9.1, "e g2", "TP"], [17.1, 250.6, 60, 262, 9.1, "e g2", "Stress"],
    z(134.4, 269.3, 120, 10, "e", "Hoffnung"), z(135, 287.6, 240, 7, "o", "Gib eine Hoffnung aus, um eine Erfahrung einzusetzen oder einem Verbündeten zu helfen."),
    [19, 347.6, 120, 356, 6.4, "ob k", "Hoffnungsmerkmal"],
    z(134.4, 362.2, 120, 10, "e", "Erfahrungen"),
    z(134.4, 494, 120, 9.1, "e", "Gold"), [14.1, 523.6, 80, 531, 5.3, "ob k", "Handvoll"], [132.1, 523.6, 180, 531, 5.3, "ob k", "Beutel"], [239.6, 523.6, 262, 531, 5.3, "ob k", "Truhe"],
    z(134.4, 545, 160, 10, "e", "Klassenmerkmal"),
    z(440.3, 156.5, 160, 10, "e", "Aktive Waffen"), [330, 172.6, 435.5, 182, 7, "e r", "Kompetenz"],
    [288.6, 184.1, 400, 196, 9.1, "e", "Primärwaffe"], [288.6, 276.3, 400, 288, 9.1, "e", "Sekundärwaffe"],
    z(441.2, 371.4, 160, 10, "e", "Aktive Rüstung"), z(441, 480.6, 120, 9.1, "e", "Inventar"),
    [288.6, 604, 420, 616, 9.1, "e", "Inventarwaffe"], [288.6, 694.4, 420, 706, 9.1, "e", "Inventarwaffe"],
    [505, 606, 545, 614, 6.1, "ob g", "Primär"], [555, 606, 600, 614, 6.1, "ob g", "Sekundär"], [505, 696.5, 545, 704, 6.1, "ob g", "Primär"], [555, 696.5, 600, 704, 6.1, "ob g", "Sekundär"],
    [8.7, 772, 200, 781, 7, "o", "Daggerheart © Darrington Press 2025"]
  ];
  ATT.forEach(function(a){ H.push([a[1] + 2.4, 69.6, a[1] + 49, 77.6, 6.2, "e w", a[0]]); a[2].forEach(function(w, i){ H.push(z(a[1] + 29.5, 118.6 + i * 8, 50, 6.5, "o g", w)); }); });
  [[211.6, 237.2], [304.7, 330.3], [632.4, 658], [722.8, 748.4]].forEach(function(r){
    H.push([295.6, r[0] + 1.4, 380, r[0] + 9, 6.4, "ob k", "Name"], [296.7, r[1] + 1.4, 380, r[1] + 9, 6.4, "ob k", "Merkmal"],
      [414.7, r[0] + 1.4, 509, r[0] + 9, 6.1, "ob k", "Attribut & Reichweite"], [511.4, r[0] + 1.4, 592, r[0] + 9, 6.1, "ob k", "Schadenswürfel & Art"]);
  });
  H.push([295.6, 411.5, 380, 419, 6.4, "ob k", "Name"], [296.7, 438, 380, 446, 6.4, "ob k", "Merkmal"], [452, 411.5, 532, 419, 6.1, "ob k", "Grundschwellen"], [535.4, 411.5, 592, 419, 6.1, "ob k", "Grundwert"]);

  /* Multiklassenbogen (rechte Hälfte von S. 345, hier als Seite 2 rechts: x + 306) */
  var M = [
    [335.9, 5, 520, 31, 19, "e w", "Daggerheart"], [335.9, 28.4, 520, 43, 11, "et w", "Multiklassenbogen"],
    [351.1, 66, 590, 98, 8, "o k p", "Wählst du eine weitere Klasse (Multiklasse), nimm eine ihrer Grundlagenkarten und lege sie in deine Ausrüstung. Wähle dann eine Domäne, auf die du dich ausweitest, und trage sie unten ein."],
    [369, 129, 470, 137.5, 6, "o k", "Domäne"],
    [352, 153.5, 578, 175, 8, "o k p c", "Beim Stufenaufstieg kannst du Domänenkarten aus dieser Domäne nehmen, die höchstens deine halbe Stufe (aufgerundet) haben."],
    [348.3, 205, 560, 220, 11, "e k", "Multiklassen-Merkmal"], [348.3, 505.6, 500, 521, 11, "e k", "Notizen"]
  ];

  /* Waldläufer-Gefährte (S. 352) */
  var G = [
    [167.4, 6, 400, 33, 19.2, "e w", "Waldläufer"], [166.6, 29.4, 400, 44, 11.1, "et w", "Gefährte"],
    [184.8, 84, 300, 92, 6.1, "ob k", "Name des Gefährten"], z(522, 56, 46, 6.6, "e w", "Ausweichwert"), z(522, 76.4, 80, 7.2, "o k", "Beginnt bei 10"),
    [166.6, 262.5, 566, 306, 8.1, "o k p", "Entscheide mit der SL, was für ein Tier dein Gefährte ist. Gib ihm einen Namen und zeichne ein Bild von ihm in das Feld oben oder füge eines hinzu. Erschaffe dann zwei Erfahrungen für deinen Gefährten, die auf seiner Ausbildung und eurer gemeinsamen Geschichte beruhen. Beschreibe schließlich, wie er Schaden verursacht (seinen Standardangriff), und trage ihn im Abschnitt „Angriff & Schaden“ ein. Sein Schaden beginnt bei W6 und nutzt deine Kompetenz."],
    [169.4, 310.4, 420, 322, 9.1, "e g", "Gefährten-Erfahrungen"],
    [169, 322, 425, 343, 7.6, "o k p", "Beginne mit +2 in zwei Erfahrungen. Immer wenn du eine neue Erfahrung erhältst, erhält auch dein Gefährte eine. Alle neuen Erfahrungen beginnen bei +2."],
    [437.7, 322, 566, 332, 8.1, "ob k", "Beispiel-Erfahrungen"],
    [437.7, 334, 566, 436, 7.6, "o k p", "Kühne Ablenkung, Geübter Kletterer, Apportieren, Freundlich, Wächter des Waldes, Schrecklich, Einschüchternd, Treu bis zum Ende, Orientierung, Flink, Niemand bleibt zurück, In höchster Alarmbereitschaft, Beschützend, Königlicher Gefährte, Späher, Assistenztier, Treues Reittier, Wachsam, Wir finden sie immer, Was du nicht findest, kannst du nicht treffen"],
    [171.9, 458.3, 566, 490, 8.1, "o k p", "Mach einen <b>Zauberwurf</b>, um dich mit deinem Gefährten zu verbinden und ihm zu befehlen, eine Aktion auszuführen. <b>Gib eine Hoffnung aus</b>, um eine passende Gefährten-Erfahrung zum Wurf zu addieren. Gelingt der Wurf mit Hoffnung und baut deine nächste Aktion auf seinem Erfolg auf, erhältst du Vorteil auf den Wurf."],
    z(244.5, 503, 140, 10.1, "e", "Angriff & Schaden"), z(464.3, 503.5, 120, 10.1, "e", "Ausbildung"),
    [165.6, 543.6, 240, 552, 7.4, "ob k", "Standardangriff"], [246, 543.6, 330, 552, 7.4, "ob k", "Reichweite"],
    [179.2, 556.8, 190, 566, 8.1, "ob k", "W6"], [210.5, 556.8, 222, 566, 8.1, "ob k", "W8"], [240.8, 556.8, 256, 566, 8.1, "ob k", "W10"], [272.1, 556.8, 288, 566, 8.1, "ob k", "W12"], [291.3, 556.8, 332, 566, 8.1, "ob k", "phy. / mag."],
    [162.8, 569.6, 334, 620, 8.1, "o k p", "Befiehlst du deinem Gefährten anzugreifen, erhält er alle Vorteile, die normalerweise nur für dich gelten (etwa die Wirkung von „Fokus des Waldläufers“). Bei Erfolg nutzt sein Schadenswurf deine Kompetenz und seinen Schadenswürfel."],
    z(243.6, 626, 80, 10.1, "e", "Stress"), [167.2, 659.3, 205, 670, 8.1, "e g", "Stress:"],
    [168.1, 674.2, 334, 744, 8.1, "o k p", "Würde dein Gefährte Schaden erleiden, markiert er einen Stress. Markiert er seinen letzten Stress, verlässt er die Szene (er versteckt sich, flieht o. Ä.). Er bleibt bis zum Beginn deiner nächsten langen Rast unverfügbar und kehrt dann mit 1 abgebautem Stress zurück."],
    [168.1, 747, 334, 778, 8.1, "o k p", "Wählst du einen Rastzug, der bei dir Stress abbaut, baut dein Gefährte ebenso viel Stress ab."],
    [357.8, 523.2, 570, 545, 8.1, "o k p", "Steigt dein Charakter eine Stufe auf, wähle aus der folgenden Liste eine verfügbare Option für deinen Gefährten und markiere sie hier."],
    [391.7, 552.1, 602, 573, 7.6, "o k p", "<b><i>Intelligent:</i></b> Dein Gefährte erhält dauerhaft +1 auf eine Gefährten-Erfahrung deiner Wahl."],
    [391.7, 583.8, 470, 595, 7.6, "o k p", "<b><i>Licht in der Dunkelheit:</i></b>"],
    [475.7, 575.8, 566, 605, 7.4, "o k p", "Nutze dies als zusätzliches Hoffnungsfeld deines Charakters."],
    [391.7, 603.6, 602, 633, 7.6, "o k p", "<b><i>Trostspender:</i></b> Einmal pro Rast, wenn du deinem Gefährten in einem ruhigen Moment Liebe und Aufmerksamkeit schenkst, kannst du eine Hoffnung erhalten, oder ihr baut beide einen Stress ab."],
    [391.7, 635.1, 602, 664, 7.6, "o k p", "<b><i>Gepanzert:</i></b> Erleidet dein Gefährte Schaden, kannst du <b>eines deiner Rüstungsfelder markieren</b>, statt einen seiner Stress zu markieren."],
    [391.7, 666.6, 602, 687, 7.6, "o k p", "<b><i>Bösartig:</i></b> Erhöhe Schadenswürfel oder Reichweite deines Gefährten um eine Stufe (W6 zu W8, nah zu weit usw.)."],
    [391.7, 689.5, 602, 701, 7.6, "o k p", "<b><i>Widerstandsfähig:</i></b> Dein Gefährte erhält ein zusätzliches Stressfeld."],
    [391.7, 703.8, 602, 750, 7.6, "o k p", "<b><i>Verbunden:</i></b> Markierst du deinen letzten Trefferpunkt, eilt dein Gefährte an deine Seite. Würfle so viele <b>W6</b>, wie er nicht markierte Stressfelder hat, und markiere sie. Würfelt einer eine 6, hilft er dir auf: Baue deinen letzten Trefferpunkt ab und kehre in die Szene zurück."],
    [391.7, 752.4, 602, 773, 7.6, "o k p", "<b><i>Aufmerksam:</i></b> Dein Gefährte erhält dauerhaft +2 auf seinen Ausweichwert."],
    [12.8, 770.8, 200, 780, 7.1, "o", "Daggerheart © Darrington Press 2025"]
  ];
  /* Ausbildung: Kästchen je Option (Reihenfolge wie im Buch) – [y, Anzahl] ; Kästchen bei x 358/370/383 */
  var TRAIN = [[558, 3], [589, 1], [609, 1], [641.5, 1], [672.5, 3], [695.5, 3], [710, 1], [758, 3]];
  return {haupt: H, multi: M, gef: G, train: TRAIN, att: ATT};
})();
