/* Mistborn: Legacy – Anhang B: Gegenstände (S. 240–241) */
(function(){
var G = "gal/mb-legacy/ico-l-b-";
COS.kap("mb", {
  id: "legacy-12", buch: "mb-legacy", en: "Appendix B: Items", de: "Gegenstände", p: 240,
  abschnitte: [
  { id: "waffen", t: "Waffen", p: 240, ico: G + "waffen", b: [
    "Dieser Anhang beschreibt die einzigartigen Gegenstände aus dem Abenteuer. Weitere Gegenstände, die im Abenteuer vorkommen, stehen in Kapitel 7 des Mistborn Handbook.",
    {t:"dinge", sp:2, x:[
      {n:"Flammenwerfer", hl:"{ERA2}", k:"Spezialwaffe · 50 Pfund",
       w:[["Fertigkeit","Heavy Weaponry"],["Schaden","2W4 Energie"],["Reichweite","Ranged [10/20]"],["Merkmale","Dangerous, Loaded [5], Two-Handed, Unique"],["Expertenmerkmale","Unique: verliert das Merkmal Dangerous"]],
       b:["Dieses Brandgerät besteht aus einem Metalltank mit brennbarem Treibstoff, der wie ein Rucksack getragen wird, einem Schlauch und einem Sprührohr in der Hand. Beim Auslösen fließt der Treibstoff durch den Schlauch zum Sprührohr, das ihn entzündet und einen Feuerstrahl erzeugt.",
          "**Einzigartiges Merkmal – Feuerstoß.** Triffst du ein Ziel mit dieser Waffe, streifst (Graze) du außerdem jede andere Figur, die direkt zwischen dir und dem Ziel steht (nach Ermessen der SL). Du kannst {OPP} aus dem Angriff ausgeben, um diese gestreiften Figuren stattdessen zu treffen."]},
      {n:"Landmine", hl:"{ERA2}", k:"Ausrüstung · 4 Pfund",
       w:[["Fertigkeit","Heavy Weaponry"],["Schaden","2W6 Wucht"],["Reichweite","Melee"],["Merkmale","Blast [10], Dangerous, Single-Use, Unique"],["Expertenmerkmale","Keine"]],
       b:["Dieser Metallzylinder hat sechs Zoll Durchmesser und besteht aus Druckplatte, Stolperdraht und Sprengstoff. Er wird vergraben und löst durch Druck auf die Platte oder Überschreiten des Drahts eine tödliche Explosion aus.",
          "**Einzigartiges Merkmal – Stolperdraht.** Berührst du die Mine, kannst du {A2} nutzen, um sie scharf zu machen und einen Stolperdraht von 5 bis 15 Fuß zu spannen. Eine Figur kann den Draht gefahrlos überqueren, wenn sie Use a Skill ({A1}) nutzt und eine Perception-Probe (SG 15) besteht. Sonst zündet die Mine, sobald eine mittelgroße oder größere Figur das Feld der Mine oder den Draht betritt. Dann legst du einen Crafting-Angriff gegen die Physical-Verteidigung jeder Figur in 10 Fuß um den Sprengstoff ab. Nach Ermessen der SL kann die Explosion in diesem Bereich auch Objekte beschädigen.",
          "**Einzigartiges Merkmal – Kettenreaktion.** Überschneidet sich der Explosionsradius einer zündenden Mine mit dem Feld einer anderen Mine oder deren Stolperdraht, zündet auch diese."]}
    ]}
  ]},
  { id: "ausruestung", t: "Ausrüstung", p: 240, ico: G + "ausruestung", b: [
    {t:"dinge", sp:2, x:[
      {n:"Gasmaske", hl:"{ERA2}", k:"Ausrüstung · 1 Pfund",
       b:["Diese Maske aus gummiertem Stoff und Khaki hat runde Brillengläser. Ein langer Gummischlauch verbindet sie mit einem Kanister voller chemischer Absorber, der vor giftigen Dämpfen und Rauch schützt.",
          "**Einzigartiges Merkmal – Unhandlich.** Solange du die Maske trägst, kostet die freie Aktion Banter {A1}, und du bist Diminished [Awareness −2].",
          "**Einzigartiges Merkmal – Luftfilter.** Solange du die Gasmaske trägst, bist du immun gegen Wirkungen, bei denen das Ziel einen Giftstoff einatmen müsste."]},
      {n:"Phonograph", hl:"{ERA2}", k:"Ausrüstung · 10 Pfund", bild:"legacy-phonograph",
       b:"Dieses kleine mechanische Gerät spielt Klänge ab, die auf einem speziell gravierten Zylinder oder einer Scheibe aufgezeichnet wurden."}
    ]}
  ]},
  { id: "besonderes", t: "Besondere Gegenstände", p: 240, ico: G + "besonderes", b: [
    {t:"dinge", sp:1, x:[
      {n:"Mitternachts-Nebelmantel", k:"Spezielle Rüstung · 5 Pfund", bild:"legacy-nebelmantel",
       w:[["Deflect-Wert","1"],["Merkmale","Unique"],["Expertenmerkmale","Unique"]],
       b:["Dieser einzigartige Nebelmantel ist besonders sorgfältig gefertigt. Er hat ein kräftiges, einmaliges Blau, und sein Umhang ist mit kunstvoller Stickerei aus Silber- und Blaufaden verziert.",
          "**Einzigartiges Merkmal – Wallende Quasten.** Trägst du diese Rüstung in einem Bereich, der die Sicht verdeckt, etwa in Dunkelheit oder Nebel, hast du Vorteil auf Stealth-Proben gegen Figuren, deren Hauptsinn durch den Bereich verdeckt wird. Außerdem haben diese Figuren Nachteil auf Perception-Proben gegen dich.",
          "Hast du die Spezialisierungs-Expertise Mistcloak, gilt zusätzlich dieses besondere Expertenmerkmal:",
          "**Mistborn-Gravitas.** Trägst du diese Rüstung, hast du Vorteil auf Intimidation-Proben gegen Nicht-Mistborn, die dich wahrnehmen können und keinen Grund zu der Annahme haben, dass du kein Mistborn bist."]}
    ]},
    {t:"dinge", sp:2, x:[
      {n:"Abzeichen des Nationalarchivs", hl:"{ERA2}", k:"Spezielle Ausrüstung · ¼ Pfund",
       b:"Mitglieder des Vorstands des Nationalarchivs erhalten dieses goldene Metallabzeichen, das als Schlüssel für jeden Raum im Archiv dient."},
      {n:"Gründerschlüssel", k:"Spezielle Ausrüstung · ¼ Pfund",
       b:"Dieser große goldene Schlüssel ist kunstvoll verziert. Der Bart zeigt ein Auge mit einem Stern als Iris."},
      {n:"Rabenpfeife", k:"Spezielle Ausrüstung · ¼ Pfund",
       b:"Diese schwarze Holzpfeife erzeugt beim Blasen einen Laut, der dem Krächzen eines Raben ähnelt."},
      {n:"Robe des Verstummten Stahls", k:"Spezielle Ausrüstung · 6 Pfund",
       b:"Diese Robe verhindert, dass Gegenstände, die der Träger bei sich hat, von Allomantie anvisiert werden können, solange sie unter der Robe verborgen sind."}
    ]},
    {t:"dinge", sp:2, x:[
      {n:"Rabenmaske", k:"Spezielle Ausrüstung · ½ Pfund", bild:"legacy-rabenmaske",
       b:"Diese Maskeradenmaske aus dunklem Metall gleicht einem Schwarm fliegender Raben."},
      {n:"Einheitsmedaille", k:"Spezielle Ausrüstung · ½ Pfund", bild:"legacy-einheitsmedaille",
       b:"Skaa-Handwerker schufen diese Metallscheibe, in die ein Kreis aus schwarzen Handabdrücken graviert ist. Sie erinnert an die Arbeiterrechts-Kundgebung von 1024 FE (siehe Kapitel 3)."}
    ]}
  ]}
  ]
});
})();
