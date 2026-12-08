/* Mistborn Kap. 7 – Reisen (S. 272) und Handwerk (S. 273–279). Preise und Tabellen exakt, Regeltexte knapp zusammengefasst. */
COS.abs("mb", "gegenstaende", [
  { id: "reisen", t: "Reisen", p: 272, ico: "gal/mb-handbook/ico-zug", b: [
    "Ob Trupp der Konstabler, Söldnerbande in den Äußeren Dominances {ERA1} oder den Roughs {ERA2}, Expedition auf der Suche nach verlorenem Wissen: Du wirst weit durch Scadrial ziehen. Hier stehen Unterkunft, Reittiere und Fahrzeuge.",
    {t:"bild", src:"gal/mb-handbook/full/s275-train-arrives-elendel-01", r:"v"},
    {t:"spalten", x:[[
      {t:"h4", x:"Unterkunft"},
      "Besonders bei schlimmem Ascheregen willst du vielleicht ein Zimmer. Die Tabelle nennt die Kosten pro Nacht; Essen gibt es meist vor Ort zu den Preisen der Ausrüstungstabelle.",
      {t:"tbl", head:["Unterkunft","Preis pro Person und Nacht"], w:1, rows:[["Arm","0,2 bx"],["Bescheiden","1 bx"],["Komfortabel","5 bx"],["Wohlhabend","25 bx"],["Aristokratisch","40 bx"]]}
    ],[
      {t:"h4", x:"Reittiere"},
      "Reittiere sind in beiden Ären nicht häufig, Pferde gibt es zu mieten oder zu kaufen, aber meist gehören sie Adligen und Wohlhabenden. Die Tabelle nennt Reisetempo und Tragkraft, die das Pferd auf einer langen Expedition bequem hält. Vor einem Wagen oder Fahrzeug kann ein Reittier das Fünffache seiner Tragkraft bewegen (Gewicht des Fahrzeugs eingeschlossen); mehrere Tiere addieren sich.",
      {t:"tbl", head:["Reittier","Tempo","Tragkraft","Miete pro Tag","Kauf"], w:1, rows:[["Pferd","4 mph","500 lb.","4 bx","500 bx"]]}
    ]]},
    {t:"h4", x:"Fahrzeuge"},
    "Fahrzeuge ermöglichen Reisen über Wasser, schnelleres oder sichereres Vorankommen an Land und in Ära 2 sogar durch die Luft. Die Miete gibt dir das Fahrzeug samt Tieren oder Leuten zum Bedienen; kaufst du eines, musst du es selbst bemannen.",
    {t:"tbl", head:["Fahrzeug","Art","Tempo","Miete pro Tag","Kauf"], w:1, rows:[
      ["Pferdekarren","Land","4 mph","5 bx","500 bx"],["Auto {ERA2}","Land","30 mph","200 bx","4.000 bx"],["Zug {ERA2}","Land","60 mph","25 bx pro Passagier","50.000 bx"],
      ["Ruderboot","Wasser","3 mph flussab, 1 mph flussauf","10 bx","250 bx"],["Handelsbarke","Wasser","5 mph","25 bx","10.000 bx"],["Dampfschiff {ERA2}","Wasser","20 mph","100 bx","75.000 bx"],["Luftschiff {ERA2}","Himmel","20 mph","nur Belohnung","nur Belohnung"]]}
  ]},
  { id: "handwerk", t: "Handwerk", p: 273, ico: "gal/mb-handbook/full/s276-items-crafting-01", b: [
    {t:"bild", src:"gal/mb-handbook/full/s276-items-rare-metal-crafting-costs-01", r:"r"},
    "Erfahrene Handwerker stellen nicht-Invested Gegenstände für sich her: Waffen, Rüstungen, Munition, Ausrüstung und selbst Größeres wie Gebäude oder Kunstwerke.",
    {t:"h4", x:"Voraussetzung"},
    "Du kannst nur Dinge herstellen, für die du eine passende Expertise hast: Für einen Revolver brauchst du Munitions Crafting oder Revolver. Mit nur einer breiten Expertise (Munitions Crafting) kannst du passende Gegenstände bauen, aber ihre Expert Traits im Kampf nicht selbst nutzen.",
    {t:"h", x:"Gewöhnliche Gegenstände herstellen"},
    "Wähle mit der nötigen Expertise einen nicht-Invested Gegenstand mit Preis aus den Waffen-, Rüstungs- oder Ausrüstungstabellen (oder, wenn die SL zustimmt, einen anderen) und geh in drei Schritten vor:",
    {t:"ol", x:["Material beschaffen.","Crafting-Test machen.","Upgrades und Drawbacks anwenden."]},
    {t:"spalten", x:[[
      {t:"karte", n:"Schritt 1: Material", b:["Rohstoffe wie Metall, Leder und Holz findest du über ein gewöhnliches Handelsnetz leicht.", "**Werkzeug und Anlagen:** Du brauchst sie je nach Gegenstand (einen Dietrich bastelst du mit bloßen Händen, ein scharfes Schwert braucht Schmiede und Amboss). Sind sie schlecht, hast du auf den Test in Schritt 2 vielleicht Nachteil.", "**Materialkosten:** die Hälfte des normalen Werts des Gegenstands.", "**Seltene Metalle:** Je nach Ära sind manche nicht erhältlich, andere teuer. Brauchst du eines aus der Tabelle unten, addierst du den Preis zu den Materialkosten (je nach Größe des Gegenstands nach SL-Ermessen mehr oder weniger)."]}
    ],[
      {t:"karte", n:"Schritt 2: Crafting-Test", b:["Du fertigst den Gegenstand in der Downtime (siehe „Downtime“ in Kapitel 9). In einem Arbeitstag schaffst du meist Arbeit im Wert von 50 bx: Eine Splittergranate (75 bx) braucht 1,5 Tage, ein Dietrich (2 bx) nur einen Bruchteil.", "Würfle einen Crafting-Test und erhöhe den Einsatz. Hervorragende Werkzeuge können Vorteil, sehr schlechte Nachteil bringen. Jede Opportunity verkürzt die Arbeitszeit um 25 %, jede Complication verlängert sie um 25 %."]}
    ]]},
    {t:"tbl", h:"Rare Metal Crafting Costs", w:1, head:["Material","Ära 1","Ära 2"], rows:[
      ["Aluminium *","nicht erhältlich","500 bx"],["Atium","2.500 bx","nicht erhältlich"],["Bendalloy","nicht erhältlich","2.500 bx"],["Cadmium","nicht erhältlich","1.250 bx"],["Chrom","nicht erhältlich","500 bx"],
      ["Duralumin","nicht erhältlich","1.250 bx"],["Elektrum","250 bx","1.250 bx"],["Gold","125 bx","500 bx"],["Nicrosil","nicht erhältlich","250 bx"]]},
    "* Siehe „Aluminiumgegenstände“ weiter unten.",
    {t:"tbl", h:"Item Crafting Test", head:["Testergebnis","Qualität"], rows:[
      ["1–5","**Utter Failure.** Trotz Mühe entsteht nichts Brauchbares. Seltene Metalle und Metalminds lassen sich bergen und neu verarbeiten, alles andere Material ist verloren, du fängst von vorn an."],
      ["6–10","**Shoddy Creation.** Der Gegenstand entsteht ohne Upgrades und mit einem Drawback."],
      ["11–20","**Typical Creation.** Wie erwartet: ein Upgrade und ein Drawback."],
      ["21–25","**Quality Creation.** Es läuft glänzend: zwei Upgrades und ein Drawback."],
      ["26+","**Exceptional Creation!** Ein Durchbruch: drei Upgrades und kein Drawback."]]},
    {t:"h4", x:"Schritt 3: Upgrades und Drawbacks"},
    "Für jedes Upgrade wählst du eines aus der Tabelle (oder eine kreative Idee, die die SL billigt). Mit zwei oder mehr Upgrades darfst du stattdessen aus den Advanced Item Features wählen. Für jeden Drawback würfelst du einen d6 auf derselben Tabelle; die SL kann auch einen eigenen vergeben.",
    {t:"tbl", h:"Item Upgrades and Drawbacks", w:2, head:["d6","Upgrade","Drawback"], rows:[
      ["1","Du verwertest Reste für etwas anderes: Der Gegenstand hat keine Materialkosten.","Weit mehr Material als gedacht: Er kostet doppelt so viel."],
      ["2","Wird er öffentlich gefertigt oder verkauft, bringt die Qualität dir Ruhm bei Kennern und Käufern.","Du beschädigst Werkzeug oder Anlagen; je nach Besitzer kostet das Boxings oder Ruf."],
      ["3","Viel leichter als sonst: halbes Gewicht.","Viel sperriger als sonst: doppeltes Gewicht."],
      ["4","Robust: ignoriert Complication-Effekte, die ihn beschädigen oder zerbrechen würden.","Zerbrechlich: Eine Complication bei einem Test mit ihm lässt ihn zerbrechen."],
      ["5","Wunderschön und beeindruckt jeden, der ihn sieht.","Ein Schandfleck."],
      ["6","Der Gegenstand bringt dir Anerkennung bei Adligen oder Handwerkern; ein möglicher Patron wird aufmerksam (siehe „Rewards“ in Kapitel 8).","Der Gegenstand macht manche Adlige oder Handwerker beruflich neidisch; das wird dich später treffen."]]},
    {t:"h4", x:"Advanced Item Features"},
    "Bei einem außergewöhnlichen Erfolg entstehen bis zu drei Upgrades. Zwei davon kannst du für ein Feature deiner Wahl aus dieser Liste ausgeben statt für die Tabelle oben.",
    {t:"glos", sp:2, x:[
      ["Adorned", "Bei Rüstung: Sie erhält durch die Verzierungen Presentable als Expert Trait."],
      ["Hidden Compartment", "Der Gegenstand hat ein Fach für ein anderes Objekt bis zu einem Viertel seines Volumens."],
      ["Lethal Design", "Bei Waffen: Machst du wegen dieser Waffe einen Injury-Wurf, ziehst du 3 vom Ergebnis ab."],
      ["Perfect Balance", "Bei Cumbersome senkt sich der Wert um 1; bei Waffen erhält sie zusätzlich Defensive als Expert Trait."],
      ["Unconventional Weapon", "Bei Waffen: Discreet als Expert Trait. Ist es keine Waffe oder Rüstung, taugt er als improvisierte Waffe ohne Fragile."],
      ["Special Metalmind", "Du baust ein bestehendes Metalmind in einen nützlichen neuen Gegenstand ein, etwa eine Waffe."]
    ]},
    {t:"h", x:"Gegenstände aus besonderen Materialien"},
    "Du kannst Gegenstände aus Holz, Glas, Obsidian, Stein, Leder und Ähnlichem fertigen. Statt Metall gemacht sind Waffe, Rüstung oder anderes Allomantically inert und damit gegen Iron- und Steel-Allomantie gefeit (siehe „Allomantically Inert Materials“ in Kapitel 6). Das braucht mehr Zeit und Material (meist das Zehnfache an Boxings, entsprechend länger), folgt sonst denselben Schritten. Die SL kann Fragile oder Dangerous vergeben oder passende Eigenschaften und Expert Traits streichen. Die Expertise für den Gegenstand brauchst du weiterhin, außer für die Standard-Hazekiller-Patronen unten.",
    {t:"spalten", x:[[
      {t:"karte", n:"Hazekiller-Patronen {ERA2}", b:[{t:"bild", src:"gal/mb-handbook/full/s278-items-type-allomancer-01", r:"r k"}, "Die meisten Allomancer sind im Kampf im Vorteil, doch gegen Schützen mit den richtigen Mitteln kann das nach hinten losgehen. Hazekiller-Patronen sind Geschosse, die Allomancer mit bestimmten Kräften täuschen, behindern und verletzen. Sie sind ein gut gehütetes Geheimnis weniger Hersteller und Nutzer.", "**Herstellen:** Die Standardpatronen der Tabelle kannst du auch ohne passende Expertise bauen. Ohne seltene Materialien fertigst du fünfzig Patronen einer Sorte auf einmal, Materialkosten insgesamt 20 bx. Mit der Utility-Expertise Munitions Crafting kannst du neue Hazekiller-Patronen und -Waffen erfinden; die SL entscheidet mit dir über ihre Wirkung und ob sie teurere Materialien brauchen.", "**Laden:** Beim Nachladen darfst du eine Sorte aus deinem Vorrat statt der normalen Munition laden, bis zum Loaded-Wert der Waffe. Die Waffe hat dann deren Wirkung, bis du neu lädst."]}
    ],[
      {t:"karte", n:"Aluminiumgegenstände {ERA2}", b:["Aluminium schützt vor den Metallischen Künsten und wird gesucht. In Ära 2 kannst du Gegenstände aus Aluminium statt anderen Metallen bauen oder es nichtmetallischen Gegenständen hinzufügen (Details bei „Allomantically Inert Materials“ in Kapitel 6). Der Rohstoff kostet 500 bx (siehe Tabelle oben) oder wird, wenn die SL zustimmt, aus einem anderen Gegenstand geborgen. Für 500 bx Aluminium entstehen 50 Patronen Aluminiummunition.", "**Besondere Calibration:** Gewöhnliche Feuerwaffen sind nicht auf Hazekiller-Patronen abgestimmt. Ohne die Komponente Special Ammunition Calibration (siehe Tabelle der Prototypen unten) hat der Angriff Nachteil, und die Waffe wird für diese Tests vorübergehend Fragile.", "Auch Bauwerke lassen sich mit Aluminium schützen, aber das ist unerschwinglich teuer und mühsam; sprich mit deiner SL, ob und wie du so viel Aluminium findest."]}
    ]]},
    {t:"tbl", h:"Standard Hazekiller Rounds", head:["Sorte","Material","Wirkung"], rows:[
      ["Münzwerfer-Patronen","Metall, Keramik, Schießpulver","Wird die Hülse per Steel-Allomantie bewegt, fliegt der Keramikkern auf seiner Bahn weiter. Die Patrone gilt als Allomantically inert."],
      ["Lurcher-Patronen","Metall, Keramik, Schießpulver","Wird der Metallkern per Iron-Allomantie bewegt, explodieren die Keramikseiten: Der Angriff erhält Blast [10], der Allomancer, der die Patrone bewegt hat, wird zum Ziel und nimmt zusätzlich 1d4 impact Schaden."],
      ["Zinnauge-Patronen","Metall, extra Schießpulver","Beim Abfeuern laut, überreizt Charaktere mit übernatürlichem Gehör. Zudem verliert jeder Charakter, dessen Senses-Bereich den Space des Angreifers einschließt, 1 Focus."],
      ["Weißblecharm-Patronen","Metall, extra Schießpulver","Bei einem Treffer ist das Ziel eine Runde lang Diminished [Strength −2]."]]},
    {t:"h", x:"Metalminds herstellen"},
    "Metalminds brauchen Metalle von genau bestimmter Reinheit und Legierung. Als Feruchemist, Ferring oder Twinborn bekommst du deine Metalminds meist als Belohnung für das Ziel deines Key Talents (siehe „Metalborn Goals and Rewards“ in Kapitel 5): Dann zahlst du das Metall nicht und folgst nicht den Standardregeln. Verlierst du es oder willst du ein weiteres, gilt Folgendes:",
    {t:"glos", sp:2, x:[
      ["Verlorene Metalminds ersetzen", "Du baust es nach den Standardregeln neu. Bei einem seltenen Metall entsprechen die Materialkosten dem Rohmetall, bei einem gewöhnlichen kostet es 5 bx. Zuvor musst du die Kraft über ein Metallgeborenen-Ziel samt Belohnung freigeschaltet haben. Alternativ nimmst du ein weiteres Ziel „Construct Your Metalmind“ und verdienst dir eines als Belohnung wie das erste; die SL kann dann Spitzenmetall verlangen, als Belohnung oder zu hohem Preis (siehe Tabelle oben). Für ein Ersatz-Metalmind gilt dasselbe wie bei einem verlorenen, aber du kannst nie zwei gleiche Metalminds gleichzeitig nutzen."],
      ["Bestehende Metalminds umformen", "Du wählst die Form (Halskette, Armband) beim Erhalt. Eine andere Form ohne mechanischen Nutzen (Taschenuhr, Puderdose) kostet 1 Tag Downtime oder mehr (nach SL). Bei ähnlich großer Dekoration brauchst du kein weiteres Metall und keine Standardregeln. Für nützliche Ausrüstung siehe Special Metalminds."],
      ["Special Metalminds", "Ein Metalmind kann zugleich nützliche Ausrüstung sein: ein Brassmind als Knucklebones für hitzigen Nahkampf, ein Chromiummind als Beschlag deiner Feuerwaffe. Da es Invested ist, widersteht es vielen Invested-Eingriffen, etwa einem Ironpull. Mit Zustimmung der SL baust du es meist als Gehäuse oder Verzierung in fast jeden Gegenstand ein: Fertige ihn nach den Standardregeln und gib zwei Upgrades für das Advanced Item Feature „Special Metalmind“ aus."]
    ]},
    {t:"h", x:"Feuerwaffen erfinden {ERA2}"},
    {t:"bild", src:"gal/mb-handbook/full/s280-items-firearm-01", r:"r"},
    "Findige Erfinder widmen sich Feuerwaffen und tüfteln an nie gesehenen Prototypen, die sonst nur in abgeschotteten Werkstätten stehen, optimiert für Normalschützen, Allomancer, Feruchemisten oder Hazekiller. Du brauchst eine passende Expertise: Hast du sie in der konkreten Waffe (etwa Revolver), hat der Prototyp deren Expert Traits; mit nur Munitions Crafting erfindest du neue Waffen ohne diese. Du gehst anders als sonst in fünf Schritten vor:",
    {t:"ol", x:["Wähle eine gewöhnliche Feuerwaffe als Vorbild.","Wähle ein Prototyp-Design.","Beschaffe Material.","Mache einen Crafting-Test.","Wende Upgrades und Drawbacks an."]},
    {t:"spalten", x:[[
      {t:"karte", n:"Schritte 1 bis 3", b:["**Basiswaffe:** eine leichte oder schwere Waffe aus der Feuerwaffen-Tabelle.", "**Design:** Wähle eine Komponente aus der Tabelle unten, passend zur gewünschten Wirkung. Sie nennt Voraussetzung, optionales Upgrade und Drawback.", "**Material:** die Hälfte des Kaufpreises der Basiswaffe ohne seltene Metalle (Preise siehe Schritt 1 oben). Willst du sie Allomantically inert, nimmst du Aluminium statt der üblichen Metalle."]}
    ],[
      {t:"karte", n:"Schritte 4 und 5", b:["**Test:** Er kostet einen Tag Downtime, mit Opportunity-Abzug und Complication-Zuschlag von 25 % wie beim Handwerk. Würfle und erhöhe den Einsatz.", "**Upgrades:** Wähle sie neben deiner Komponente oder aus den passenden der allgemeinen Tabelle; mit zwei Upgrades darfst du aus den Advanced Item Features wählen. **Drawbacks:** den der Komponente oder einen d6-Wurf auf der allgemeinen Tabelle; die SL kann auch einen eigenen vergeben."]}
    ]]},
    {t:"tbl", h:"Firearm Crafting Test", head:["Testergebnis","Qualität"], rows:[
      ["1–5","**Utter Failure.** Es entsteht keine funktionierende Waffe. Seltene Metalle und Metalminds lassen sich bergen, alles andere ist verloren."],
      ["6–10","**Shoddy Creation.** Das Fertigen dauert einen Tag länger. Eine Prototyp-Komponente, keine Upgrades, ein Drawback."],
      ["11–20","**Typical Creation.** Eine Prototyp-Komponente, ein Upgrade, ein Drawback."],
      ["21–25","**Quality Creation.** Eine Prototyp-Komponente, zwei Upgrades, ein Drawback."],
      ["26+","**Exceptional Creation!** Eine Prototyp-Komponente, drei Upgrades, kein Drawback."]]},
    {t:"tbl", h:"Firearm Prototype Designs", w:1, head:["Komponente","Wirkung","Voraussetzung","Upgrade","Drawback"], rows:[
      ["**Bayonet**","Die Waffe erhält ein Bajonett als Nahkampfwaffe. Es nutzt den Skill der Fernangriffe, hat Discreet und Offhand und richtet 1d4 keen an. Wer die Waffe führt, führt auch das Bajonett.","—","Schadenswürfel des Bajonetts steigt auf 1d8.","Ein Streifer mit dem Bajonett kostet 1 Focus extra."],
      ["**Expanded Cartridge**","Der Loaded-Wert verdoppelt sich.","Heavy Weaponry","Du kannst {OPP} aus einem Angriff ausgeben, um nachzuladen (ohne Action).","Nachladen kostet zusätzlich {A1}."],
      ["**Extra Barrel**","Ein zusätzlicher Schadenswürfel der üblichen Größe und Cumbersome nach Würfel: d4 gibt Cumbersome [4], d6 [5], d8 [6], d10 [7].","Heavy Weaponry","Senke den Cumbersome-Wert um 1.","Die SL kann {KOMP} aus einem Angriff ausgeben: Du liegst Prone."],
      ["**Grappling Hook**","Mit der Waffe in der Hand macht Klettern dich nicht Slowed, und du bestehst Avoid-Danger-Tests gegen Stürze automatisch.","—","—","—"],
      ["**Grenade Launcher**","Zusätzlich Loaded [1], schießt aber nur Druck- und Splittergranaten statt normaler Munition. Blast-Wert wie die geladene Granate.","Heavy Weaponry","Die Waffe hat Loaded [2] statt Loaded [1].","Die Waffe erhält Cumbersome [3]."],
      ["**Improved Precision**","Ein Angriff auf ein Ziel in langer Reichweite bekommt keinen Nachteil.","Lange Reichweite von mindestens 600 Fuß","Deine Opportunity-Reichweite steigt für diese Waffe um 1.","Brace mit dieser Waffe geht nur auf völlig ebenen Flächen."],
      ["**Security Lock**","Nur Charaktere, die den Sicherungsmechanismus kennen, können die Waffe nutzen (versteckter Knopf, Hebel oder Allomancer-Sicherung, die per Ironpull oder Steelpush aktiviert wird; du wählst ihn beim Bau). Mit Interact ein- oder ausschalten.","—","Du kannst das Schloss mit {FREI} ein- oder ausschalten.","Das Schloss klemmt: Zum Ein- oder Ausschalten ist ein Allomantie-Test (allomantisch) oder Athletics-Test (mundan) DC 12 nötig."],
      ["**Special Ammunition Calibration**","Hazekiller-Patronen haben weder Nachteil noch Fragile. Zudem zwei Geheimkammern mit je 1 Patrone (Loaded +2). Beim Nachladen wählst du die Sorten, sie müssen sich von der Hauptkammer unterscheiden; beim Angriff wählst du die Kammer.","—","Drei Geheimkammern, Loaded +3 statt +2.","Mit Hazekiller-Patronen kann die Waffe Fehlzündungen haben und zeitweise Dangerous werden."],
      ["**Suppressor**","Nur Charaktere, deren Senses-Bereich den Space des Angreifers einschließt, bemerken den Schuss.","Light Weaponry","Auf ein Surprised-Ziel hast du Vorteil.","Kurze und lange Reichweite halbieren sich."]]}
  ]}
]);
