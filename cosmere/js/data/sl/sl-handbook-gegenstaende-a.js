COS.kap("sl", {
  id: "gegenstaende", buch: "sl-handbook", en: "Items", de: "Gegenstände und Fabriale", p: 241,
  abschnitte: [
    { id: "nutzen", t: "Gegenstände nutzen", p: 241, b: [
      {t:"bild", src:"gegenstaende/navani", r:"r", x:"Navani entwirft bis spät in die Nacht neue Fabriale."},
      "Abenteuer in der sturm- und kriegsgeplagten Welt Roschars können gefährlich sein, und du brauchst Ausrüstung, um zu überleben und zu bestehen. Neben Sphären – Roschars Währung – nutzt du Abenteuerausrüstung, Waffen, Rüstungen und Gerät, um deine Grundbedürfnisse auf Reisen über den Kontinent zu decken. Für besonders lange oder weite Expeditionen willst du vielleicht auch Reisekosten kennen, etwa für Unterkunft, Reittiere und Fahrzeuge. Du könntest sogar die stormlightbetriebenen Wunderwerke der Ingenieurskunst erwerben, die man Fabriale nennt. Und wenn ein Charakter maßgefertigte Ausrüstung oder ein völlig einzigartiges Fabrial eigener Bauart will, kann er sich ans Handwerk machen.",
      "Die meisten Regeln für Gegenstände stehen in ihren eigenen Abschnitten, doch einige allgemeine Regeln gelten für mehrere Arten von Gegenständen.",
      {t:"h", x:"Expert Traits"},
      "Sofern nicht anders angegeben, kannst du die Gegenstände dieses Kapitels ohne besondere Expertise nutzen. Manche Waffen und Rüstungen haben jedoch Expert Traits, die nur Vorteile bringen, wenn du eine Expertise in dieser Waffe oder Rüstung hast.",
      {t:"h", x:"Charges"},
      "Manche Gegenstände (etwa Fabriale) haben eine oder mehrere Charges, die bestimmte Effekte antreiben; ihre Anzahl wird bei der Herstellung des Gegenstands festgelegt. Charges stehen typischerweise für die Investitur, die im Edelstein im Kern des Gegenstands gespeichert werden kann. Einzelne Gegenstände enthalten womöglich weitere Angaben zu ihren Charges, doch die folgenden Regeln gelten für alle, sofern nicht anders angegeben.",
      "**Gegenstände mit Charges aktivieren.** Manche Gegenstände mit Charges müssen auf besondere Weise aktiviert werden (etwa mit der Aktion Interact). Ist nichts angegeben, kannst du eine Charge verbrauchen, ohne eine Aktion auszugeben. Verbrauchst du eine Charge, löst du den Effekt des Gegenstands aus; die Charge ist dann verloren, bis du den Gegenstand auf die angegebene Weise wieder auflädst.",
      "**Gegenstände aufladen.** Ein Gegenstand mit Charges kann während einer Short Rest teilweise oder ganz wieder aufgeladen werden, indem man ungefassten Edelsteinen das Sturmlicht entzieht (siehe „Ausrüstung“) oder aus der aktuellen Investitur eines Strahlenden schöpft. Der Gegenstand erhält 1 Charge für jeden ungefassten Edelstein bzw. jeden Punkt Investitur, der in ihn infundiert wird. Alternativ wird ein Gegenstand vollständig aufgeladen, wenn er in einem Großsturm draußen liegt (wie Sphären).",
      {t:"h", x:"Invested Gegenstände"},
      "Ähnlich wie infundierte Sphären können manche Gegenstände eine Ladung tosenden Stormlights halten oder sind anderweitig mit dem Cognitive oder spirituelle Reich verbunden. Solche Gegenstände sind Invested und lassen sich schwerer durch Wogen und andere Effekte beeinflussen. Alle Splitterklingen sind Invested, ebenso alle mit Sturmlicht geladenen Gegenstände. Wirkt ein Effekt auf Invested Gegenstände anders, steht das in seinen Regeln.",
      {t:"h", x:"Gegenstände mit Werten"},
      "In diesem Handbuch stehen Gegenstandsnamen meist ohne besondere Hervorhebung. Wenn es aber hilfreich ist zu wissen, dass ein erwähnter Gegenstand eigene Regeln oder Werte hat, erscheint sein Name fett und kursiv. Steht in einem Abenteuer etwa, dass „die Charaktere einen ***Lockpick*** finden“, weißt du, dass es kein bloßer Erzählgegenstand ist, sondern du in diesem Kapitel nachsehen solltest, wie er regeltechnisch funktioniert."
    ]},
    { id: "sphaeren", t: "Sphären", p: 242, b: [
      {t:"bild", src:"gegenstaende/sphaeren", r:"r", x:"„Diese Sphären bringen Glück, hörst du? Behalt sie bei dir und halt sie immer infundiert.“"},
      "Die meisten Nationen Roschars nutzen Sphären als wichtigste Währung. Jede Sphäre ist ein Edelstein in einer Glasperle, die auf einer Seite leicht abgeflacht ist, damit sie nicht wegrollt. Die Glasperlen sind immer gleich groß, doch Größe und Art des Edelsteins darin bestimmen den Wert der Sphäre. Von klein nach groß gibt es drei Edelsteingrößen:",
      {t:"dl", x:[
        ["Chip.","Chips enthalten nur einen kleinen Splitter eines Edelsteins; sie sind ein Fünftel einer Mark wert."],
        ["Mark.","Marks enthalten einen halbkarätigen Edelstein und sind 5 Chips (oder ein Viertel Broam) wert."],
        ["Broam.","Brom enthalten einen stattlichen Zweikaräter und sind 4 Marks (oder 20 Chips) wert."]
      ]},
      "Der Einfachheit halber zählt dieses Spiel Geld nur in einer Einheit, „Marks“ (manchmal „mk“ abgekürzt) – gemeint ist immer eine Diamant-Mark.",
      "Auf Roschar zählt man Sphären aber nicht nur in Chips, Marks und Brom; jede ist je nach Edelsteinart unterschiedlich viel wert. Sphären können aus Diamant, Granat, Heliodor, Topas, Rubin, Rauchstein, Zirkon, Amethyst, Saphir oder Smaragd sein. Ihr Wert hängt davon ab, wie nützlich sie beim Seelengießen sind – Diamanten sind am billigsten, während Smaragde zum Soulcasten von Nahrung dienen und daher ungeheuer wertvoll sind. Die Umrechnung steht in der Tabelle „Sphärenwerte in Diamant-Marks“, doch du musst dir die Edelsteine nicht merken; erhältst du Sphären in anderen Stückelungen, nennt dir die SL einfach ihren Wert in Diamant-Marks.",
      {t:"tbl", h:"Sphärenwerte in Diamant-Marks", head:["Edelstein","Chip","Mark","Broam"], rows:[
        ["Diamant","0,2","1","4"],
        ["Granat, Heliodor, Topas","1","5","20"],
        ["Rubin, Rauchstein, Zirkon","2","10","40"],
        ["Amethyst, Saphir","5","25","100"],
        ["Smaragd","10","50","200"]
      ]},
      {t:"h", x:"Sphären nutzen"},
      "Neben ihrer Rolle als Währung haben Sphären in diesem Spiel zwei praktische Zwecke.",
      "Sphären können mit Sturmlicht infundiert werden und halten die Energie etwa fünf Tage, bevor sie entweicht. Sphären mit Sturmlicht heißen infundiert, Sphären ohne Sturmlicht stumpf (dun). Chips fassen zwar nicht viel Sturmlicht, doch infundierte Marks und Brom sind auch deshalb geschätzt, weil sie hell genug sind, um dunkle Orte zu erleuchten. Im Abschnitt „Ausrüstung“ findest du eine Laterne, die du mit infundierten Sphären füllen kannst.",
      "Noch wichtiger: Strahlenden können den Edelsteinen Sturmlicht entziehen, um ihre Strahlenden Fähigkeiten anzutreiben. Im Abschnitt „Sturmlicht-Aktionen“ in Kapitel 5 steht, wie du berechnest, wie viel Sturmlicht du aus deinen Sphären ziehen kannst."
    ]},
    { id: "startausruestung", t: "Startausrüstung", p: 243, b: [
      "In Schritt 6 der Charaktererschaffung wählst du eine der folgenden Ausrüstungen. Jede Startausrüstung gewährt Gegenstände wie Sphären (würfle die angegebenen Würfel, um zu bestimmen, mit wie vielen Marks du beginnst), Waffen oder Rüstungen (siehe die Waffen- und Rüstungstabellen weiter hinten) und andere Ausrüstung (siehe die Ausrüstungstabelle) sowie mehr.",
      {t:"dinge", sp:3, x:[
        {n:"Academic Kit", hl:"3W12 mk", w:[["Waffen","ein Knife, eine Sling oder ein Staff"],["Rüstung","Uniform"],["Ausrüstung","Rucksack mit Alltagskleidung, Tintenfeder, Flasche Tinte, 10 Blatt Papier, 3 leere Phiolen, Block Wachs, Nachschlagewerk zu einem Thema deiner Wahl (mit Zustimmung der SL), 1 Dosis schwaches Gift"]], b:"**Zusätzliche Expertise:** Du erhältst die Expertise Literature. Hast du sie schon, erhältst du stattdessen eine kulturelle oder Nutz-Expertise deiner Wahl. Sie zählt nicht gegen die bei der Erschaffung gewählten Expertisen."},
        {n:"Artisan Kit", hl:"4W8 mk", w:[["Waffen","ein Hammer oder eine leichte Waffe (deine Wahl)"],["Rüstung","Leather"],["Ausrüstung","Truhe mit Alltagskleidung, chirurgisches Material, 5 Dosen schwaches Antiseptikum, Tintenfeder, Flasche Tinte, 5 Blatt Pergament, 5 Kerzen, Feuerstein und Stahl, 3 leere Glasflaschen, Stimmgabel, Musikinstrument deiner Wahl, Waage"]]},
        {n:"Military Kit", hl:"2W6 mk", w:[["Waffen","zwei nicht besondere Waffen"],["Rüstung","Uniform und Chain"],["Ausrüstung","Rucksack mit Alltagskleidung, Wasserschlauch, Feuerstein und Stahl, Wetzstein, Decke, Rationen für 10 Tage"]]},
        {n:"Courtier Kit", hl:"4W20 mk", w:[["Waffen","ein Sidesword, Greatsword, Longsword oder Longbow"],["Rüstung","keine"],["Ausrüstung","Alkohol (Flasche Violettwein), feine Kleidung"]], b:"**Verbindung:** Dich unterstützt ein Patron deines Adelshauses (siehe „Patrone“ in Kapitel 8). Das verschafft dir Unterkunft und einen gewissen Lebensstandard."},
        {n:"Prisoner Kit", hl:"keine mk", w:[["Waffen, Rüstung, Sphären","keine"],["Ausrüstung","Manacles, zerlumpte Kleidung"]], b:"**Verbindung:** Du hast ein Strahlenden Sprengsel angezogen und beginnst durch deine Prüfungen, dich mit ihm zu verbinden. Wähle mit der SL eine passende Sprengsel-Art und trage sie hinten auf deinem Charakterbogen unter „Verbindungen“ ein. Wählst du später das Key-Talent des zugehörigen Strahlenden Pfads, kreuze sofort zwei Kästchen beim Ziel „Speak the First Ideal“ an."},
        {n:"Underworld Kit", hl:"1W20 mk", w:[["Waffen","zwei leichte Waffen"],["Rüstung","Leather"],["Ausrüstung","Rucksack mit Alltagskleidung, Alkohol (Flasche Horneater-Weiß), Brecheisen, Lockpick, 50 Fuß Seil, Feuerstein und Stahl, Öllaterne, Flasche Öl, Straßenessen für 5 Tage"]]}
      ]}
    ]}
  ]
});
