COS.abs("sl", "wogen", [
  { id: "abrasion", ico: "wogen/abrasion", t: "Abrasion", p: 212, b: [
    "Die Surge Abrasion verändert die Reibungskraft an der Oberfläche eines Objekts, meist indem sie sie nahezu aufhebt.",
    {t:"talent", ico:"wogen/abrasion", n:"Abrasion-Surge", akt:"A1", vor:"Attribut: Speed · Radiante Orden: {O:dustbringers} Dustbringer, {O:edgedancers} Edgedancer", b:[
      "Gib 1 oder mehr Investiture aus, um ein Objekt oder einen Teil einer Oberfläche in deiner Reichweite zu infundieren und nahezu reibungsfrei zu machen; dazu brauchst du eine freie Hand und musst das Ziel berühren. Diese Infusion verbraucht jede Runde 1 Investiture, und für die Dauer gleitet das Objekt oder die Oberfläche frei.",
      "Das Ziel darf die Surge-Größe für deine Ränge in Abrasion nicht übersteigen (siehe die Tabelle „Surge-Skalierung“ zu Beginn dieses Kapitels).",
      "Du kannst diese Surge nicht auf andere Charaktere anwenden, nicht auf Invested Objekte (wie Shardplate) und nicht auf Objekte, die mit Stormlight infundiert sind (wie infundierte Sphären oder Objekte unter dem Effekt von Surges).",
      "Alternativ kannst du unabhängig von deiner Größe deinen Körper mit Abrasion infundieren und jede Runde 1 Investiture ausgeben, um die Surge aufrechtzuerhalten. Solange du infundiert bist, kannst du frei wählen, welche Teile deines Körpers reibungsfrei sind, und du kannst bis zum Ende der Surge Skate und Slide nutzen:",
      {t:"dl", x:[
        ["Skate.","Du kannst über den Boden gleiten wie über Eis. Gib 2 Focus aus, um dich (als {FREI}) in gerader Linie über den Boden zu bewegen (Move). Diese reibungsfreie Bewegung gelingt dir ohne Übung – auch wenn du Erfahrung brauchst, um sie anmutig auszuführen!"],
        ["{PASSIV} Slide.","Du entfernst instinktiv die Reibung von Teilen deines Körpers, um leichter über Hindernisse zu gleiten oder Fesseln zu entkommen. Du zählst beim Durchzwängen durch Räume als eine Größe kleiner, und du erhältst einen Vorteil bei Tests, um Fesseln zu entkommen, die dich durch Reibung oder Druck halten."]
      ]}
    ]},
    {t:"h", x:"Abrasion nutzen"},
    {t:"h4", x:"Abrasion auf andere"},
    "Du kannst andere Charaktere zwar nicht direkt mit Abrasion zum Ziel nehmen, wohl aber Objekte, die sie halten oder tragen. Ist ein Charakter willig, kannst du Objekte in seinem Besitz problemlos infundieren.",
    "Um ein Objekt zu infundieren, das ein unwilliger Charakter hält, oder eine Oberfläche, die den Großteil seines Gewichts trägt (etwa den Boden, auf dem er steht, oder eine Wand, die er erklettert), musst du einen Abrasion-Test gegen die Physical-Verteidigung des Ziels bestehen. Bei einem Fehlschlag infundierst du das Objekt nicht und gibst für den Versuch keine Investiture aus.",
    {t:"h4", x:"Mit glatten Oberflächen umgehen"},
    "Betritt ein anderer Charakter eine Oberfläche oder interagiert er mit einem Objekt, das du mit Abrasion glatt gemacht hast, fällt es ihm schwer, auf den Beinen zu bleiben oder das rutschige Objekt festzuhalten. Der Charakter muss einen Agility-Test gegen deine Abrasion machen. Gelingt er, bleibt er stehen oder hält das Objekt fest; andernfalls fällt er Prone oder lässt das Objekt fallen.",
    {t:"h", x:"Abrasion-Talente"},
    "Die folgenden Talente, hier in alphabetischer Reihenfolge, gehören zum Talentbaum Abrasion der Pfade Dustbringer und Edgedancer.",
    {t:"talent", n:"Distant Surgebinding", akt:"PASSIV", vor:"Voraussetzung: Talent Reverse Abrasion", fl:"Du kannst Ziele aus größerer Entfernung infundieren.", b:[
      "Du kannst deine Surges und ihre Talente nutzen, als betrüge deine Reichweite 20 Fuß, und du musst das Ziel nicht berühren."
    ]},
    {t:"talent", n:"Frictionless Motion", akt:"PASSIV", vor:"Voraussetzung: Speak the First Ideal", fl:"Du wirst immer geschickter darin, mit Abrasion durch deine Umgebung zu gleiten.", b:[
      "Solange du mit Abrasion infundiert bist, steigt deine Bewegungsrate um 10 Fuß, und du ignorierst die Condition Slowed, wenn sie durch schwieriges Gelände, Klettern, Kriechen oder Schwimmen entsteht."
    ]},
    {t:"talent", n:"Graceful Skating", akt:"PASSIV", vor:"Voraussetzung: Talent Frictionless Motion", fl:"Du gleitest dynamisch über das Schlachtfeld und entwischst deinen Feinden mühelos.", b:[
      "Wenn du Skate nutzt, bist du nicht auf eine gerade Linie beschränkt."
    ]},
    {t:"talent", n:"Reverse Abrasion", akt:"SPEZ", vor:"Voraussetzung: Speak the First Ideal", fl:"Statt Objekte mit Abrasion reibungsfrei zu machen, kannst du nun die Reibung erhöhen.", b:[
      "Wenn du ein Objekt oder eine Oberfläche mit Abrasion infundierst, kannst du die Reibung des Ziels stattdessen erhöhen, sodass es leichter zu greifen und zu überqueren ist. Interagiert ein Charakter mit einem solchen Objekt, erhält er einen Vorteil bei Agility- und Athletics-Tests dafür. Bewegt sich ein Charakter über eine solche Oberfläche, ignoriert er jede Condition Slowed, die die Oberfläche normalerweise verursachen würde (etwa durch Klettern oder schwieriges Gelände)."
    ]},
    {t:"talent", n:"Slick Combatant", akt:"SPEZ", vor:"Voraussetzung: Talent Slippery Target", fl:"Du bist Poesie in Bewegung und kannst fast jede Tat vollbringen, ohne langsamer zu werden.", b:[
      "Wenn du Skate nutzt oder dich anderweitig bewegst (Move), während du mit Abrasion infundiert bist, kannst du deine Bewegung an einem oder mehreren Punkten unterbrechen, andere Aktionen nutzen, als hättest du dein Move beendet, und dann deine restliche Bewegung nutzen, als wärst du noch mitten in dieser Move-Aktion.",
      "Einmal pro Runde, wenn du nach Beginn dieses Move, aber vor seinem Ende einen Nahkampfwaffen-Angriff machst, kannst du für diesen Angriff zusätzlich 1W4 Schaden würfeln. Die Größe dieses Würfels steigt mit deinen Rängen in Abrasion: Bei 2 Rängen würfelst du zusätzlich 1W6 (statt 1W4) und so weiter. Fügst du diesen Schadenswürfel hinzu, kann die SL jedoch {KOMP} aus dem Angriffstest ausgeben, damit du Prone fällst und deine Move-Aktion sofort endet."
    ]},
    {t:"talent", n:"Slippery Target", akt:"PASSIV", vor:"Voraussetzung: Talent Graceful Skating", fl:"Du machst dich so glatt, dass streifende und hastige Hiebe an dir abgleiten.", b:[
      "Solange du mit Abrasion infundiert bist, können Angriffe dich nicht streifen (graze), und Reactive Strikes gegen dich erhalten einen Nachteil."
    ]},
    {t:"talent", n:"Smooth Operator", akt:"PASSIV", vor:"Voraussetzung: Talent Distant Surgebinding oder Slippery Target", fl:"Du infundierst dich so effizient mit Abrasion, dass es unbewusst geschieht und du mit müheloser Anmut umhergleitest.", b:[
      "Solange du 1 oder mehr Investiture hast, erhältst du die Vorteile einer Infusion mit Abrasion, ohne Investiture auszugeben, und Skate kostet dich 1 Focus weniger."
    ]},
    {t:"talent", n:"Stormlight Reclamation", akt:"FREI", vor:"Voraussetzung: Talent Reverse Abrasion", fl:"Du kannst Stormlight aus aktiven Infusionen zurückgewinnen.", b:[
      "Nachdem deine Infusionen zu Beginn deines Zugs ihre infundierte Investiture verbraucht haben, kannst du beliebig viele dieser Infusionen in deiner Reichweite beenden und alle verbleibende Investiture zurückgewinnen, mit der sie infundiert waren."
    ]},
    {t:"baum", n:"{W:abrasion} Talentbaum Abrasion", x:[
      ["PASSIV","Frictionless Motion","Voraussetzung: Speak the First Ideal","Infundiert mit Abrasion: Bewegung +10, ignoriere Slowed."],
      ["SPEZ","Reverse Abrasion","Voraussetzung: Speak the First Ideal","Erhöhe die Reibung eines Objekts oder Bereichs, hebe schwieriges Gelände auf und gib einen Vorteil beim Umgang damit."],
      ["PASSIV","Graceful Skating","Voraussetzung: Frictionless Motion","Beim Skate bist du nicht auf eine gerade Linie beschränkt."],
      ["FREI","Stormlight Reclamation","Voraussetzung: Reverse Abrasion","Beende zu Beginn deines Zugs beliebig viele Infusionen und gewinne ihre restliche Investiture zurück."],
      ["PASSIV","Slippery Target","Voraussetzung: Graceful Skating","Infundiert mit Abrasion: Angriffe können dich nicht streifen, Reactive Strikes gegen dich erhalten einen Nachteil."],
      ["PASSIV","Distant Surgebinding","Voraussetzung: Reverse Abrasion","Nutze deine Surges und ihre Talente, als betrüge deine Reichweite 20 Fuß."],
      ["SPEZ","Slick Combatant","Voraussetzung: Slippery Target","Infundiert mit Abrasion kannst du ein Move mit anderen Aktionen unterbrechen; zusätzlicher Schaden bei einem Angriff mitten in der Bewegung."],
      ["PASSIV","Smooth Operator","Voraussetzung: Distant Surgebinding oder Slippery Target","Solange du Investiture hast, bist du mit Abrasion infundiert, und Skate kostet 1 Focus weniger."]
    ]}
  ]},
  { id: "adhesion", ico: "wogen/adhesion", t: "Adhesion", p: 215, b: [
    "Die Surge Adhesion bindet Dinge aneinander. Das können physische Objekte sein oder, bei fortgeschritteneren Surgebinders wie Bondsmiths, spirituelle Connections. Adhesion-Infusionen dienen meist einem Full Lashing, bei dem der Surgebinder zwei physische Objekte aneinanderheftet, indem er Luftdruck und Widerstand manipuliert.",
    {t:"talent", ico:"wogen/adhesion", n:"Adhesion-Surge", akt:"A1", vor:"Attribut: Presence · Radiante Orden: {O:bondsmiths} Bondsmith, {O:windrunners} Windrunner", b:[
      "Für ein Full Lashing gibst du 1 oder mehr Investiture aus und infundierst sie in zwei nicht gesicherte Objekte in deiner Reichweite, die höchstens 5 Fuß voneinander entfernt sind; du brauchst eine freie Hand und musst die Ziele berühren. Die Infusion verbraucht jede Runde 1 Investiture, und die beiden Objekte kleben für die Dauer aneinander.",
      "Jedes Zielobjekt darf die Surge-Größe für deine Ränge in Adhesion nicht übersteigen (siehe die Tabelle „Surge-Skalierung“ zu Beginn dieses Kapitels).",
      "Wenn du willst, kann eines der beiden Objekte stattdessen der Boden, eine Wand, eine Decke oder eine ähnliche Oberfläche sein; diese Oberfläche kannst du unabhängig von ihrer Größe zum Ziel nehmen. Du kannst diese Surge nicht auf Charaktere anwenden, nicht auf Invested Objekte (wie Shardplate) und nicht auf Objekte, die mit Stormlight infundiert sind (wie infundierte Sphären oder Objekte unter dem Effekt von Surges)."
    ]},
    {t:"h", x:"Adhesion nutzen"},
    {t:"h4", x:"Adhesion auf andere"},
    "Du kannst Charaktere zwar nicht mit Adhesion zum Ziel nehmen, wohl aber Objekte, die sie halten oder tragen. Ist ein Charakter willig, kannst du Objekte in seinem Besitz problemlos infundieren.",
    "Um ein Full Lashing mit einem oder mehreren Objekten auszuführen, die ein unwilliger Charakter hält oder trägt, musst du einen Adhesion-Test gegen die Physical-Verteidigung des Ziels bestehen. Bei einem Fehlschlag infundierst du diese Objekte nicht und gibst für den Versuch keine Investiture aus.",
    "Du kannst diese Surge auf unzählige kreative Arten nutzen, und es liegt an dir und deiner SL, wie jede Situation aufgelöst wird. Lashst du zum Beispiel den Stiefel deines Gegners an den Boden, wird er vielleicht Immobilized, bis er den Stiefel ausgezogen hat. Lashst du seine Armschiene an seine Hose, erhält er vielleicht einen Nachteil bei Tests mit diesem Arm, bis er sich befreit hat.",
    {t:"h4", x:"Ein Full Lashing brechen"},
    "Ein Full Lashing ist ziemlich stark, und meist zerbrechen die gelashten Objekte selbst, bevor die Bindung nachgibt. Wer Adhesion geschickt führt, weiß, welche Objekte (und welche ihrer Teile) Versuchen, sie zu trennen, am besten standhalten.",
    "Ein Charakter kann versuchen, zwei von dir aneinandergelashte Objekte zu trennen. Dazu nutzt er Use a Skill für einen Athletics-Test gegen deine Adhesion. Gelingt er, bricht er das Lashing (oder nach Ermessen der SL das Objekt), und die Infusion endet.",
    {t:"h", x:"Adhesion-Talente"},
    "Die folgenden Talente, hier in alphabetischer Reihenfolge, gehören zum Talentbaum Adhesion des Windrunner-Pfads.",
    {t:"talent", n:"Adhesive Trap", akt:"SPEZ", vor:"Voraussetzung: Talent Binding Shot", fl:"Du kannst Adhesion in Oberflächen infundieren, sodass jeder, der sie berührt, kleben bleibt.", b:[
      "Wenn du Adhesion nutzt, kannst du dich entscheiden, keine Objekte zu infundieren und stattdessen nur einen Teil einer Oberfläche zu infundieren, bis zu der Größe, die du mit deinen Rängen in Adhesion beeinflussen kannst.",
      "Berührt ein anderer Charakter diesen infundierten Bereich, unterliegt er für die Dauer der Infusion einem Full Lashing mit dieser Oberfläche, und dein Test, ihn so zu lashen, gelingt automatisch. Ein Charakter wird zum Beispiel an die Oberfläche gelasht, wenn er sie beim Infundieren berührt, wenn er sie später beim Durchqueren ihres Raums berührt oder wenn er gewaltsam in ihren Raum bewegt wird (etwa durch ein Gravitations-Lashing)."
    ]},
    {t:"talent", n:"Binding Shot", akt:"SPEZ", vor:"Voraussetzung: Talent Binding Strike", fl:"Du „bemalst“ deine Munition mit Adhesion, bevor du sie auf ein Ziel wirfst oder schießt, und überträgst die Infusion auf einen Besitz deines Ziels.", b:[
      "Du kannst Binding Strike nutzen, wenn du mit einem Fernangriff auf beliebige Entfernung triffst, und du musst die infundierten Ziele nicht berühren und keine Hand frei haben."
    ]},
    {t:"talent", n:"Binding Strike", akt:"SPEZ", vor:"Voraussetzung: Speak the First Ideal", fl:"Du kannst Adhesion nahtlos bei deinen Nahkampfangriffen einsetzen.", b:[
      "Nachdem du mit einem Nahkampfangriff getroffen hast, kannst du {OPP} oder 2 Focus ausgeben, um Adhesion zu nutzen; du infundierst Investiture wie üblich, aber ohne eine Aktion auszugeben. Mindestens ein Ziel muss ein Objekt sein, das das Ziel hält oder trägt, und dein Test, es zu infundieren, gelingt automatisch. Wie üblich muss das andere Objekt oder die Oberfläche höchstens 5 Fuß vom ersten Objekt entfernt sein, aber du musst es nicht berühren und keine Hand frei haben."
    ]},
    {t:"talent", n:"Distant Surgebinding", akt:"PASSIV", vor:"Voraussetzung: Talent Stormlight Reclamation", fl:"Du kannst Ziele aus größerer Entfernung infundieren.", b:[
      "Du kannst deine Surges und ihre Talente nutzen, als betrüge deine Reichweite 20 Fuß, und du musst das Ziel nicht berühren. (Wie üblich müssen zwei aneinandergeheftete Objekte höchstens 5 Fuß voneinander entfernt sein.)"
    ]},
    {t:"talent", n:"Extended Adhesion", akt:"PASSIV", vor:"Voraussetzung: Talent Distant Surgebinding", fl:"Deine Full Lashings brauchen weniger Stormlight und halten dadurch viel länger.", b:[
      "Wenn du ein Full Lashing ausführst, verbraucht die Infusion statt 1 Investiture pro Runde nur 1 Investiture pro so vielen Runden, wie du Ränge in Adhesion hast. Hast du zum Beispiel 3 Ränge in Adhesion, verbrauchen diese Infusionen nur alle 3 Runden Investiture."
    ]},
    {t:"talent", n:"Living Adhesion", akt:"PASSIV", vor:"Voraussetzung: Talent Extended Adhesion", fl:"Du kannst Adhesion direkt auf andere Lebewesen anwenden und ihre Körper an Oberflächen kleben.", b:[
      "Du kannst Adhesion auf Charaktere anwenden und machst dabei einen Test, als würdest du ein Objekt in ihrem Besitz zum Ziel nehmen. Lashst du einen Charakter an ein Objekt oder eine Oberfläche, die größer ist als er, wird er Restrained, er erhält einen Nachteil bei allen körperlichen Tests, und alle Angriffstests gegen ihn erhalten einen Vorteil."
    ]},
    {t:"talent", n:"Stormlight Reclamation", akt:"FREI", vor:"Voraussetzung: Speak the First Ideal", fl:"Du kannst Stormlight aus aktiven Infusionen zurückgewinnen.", b:[
      "Nachdem deine Infusionen zu Beginn deines Zugs ihre infundierte Investiture verbraucht haben, kannst du beliebig viele dieser Infusionen in deiner Reichweite beenden und alle verbleibende Investiture zurückgewinnen, mit der sie infundiert waren."
    ]},
    {t:"talent", n:"Superior Bond", akt:"PASSIV", vor:"Voraussetzung: Talent Adhesive Trap oder Extended Adhesion", fl:"Deine Full Lashings können nur von den Stärksten gebrochen werden.", b:[
      "Versucht ein Charakter, eines deiner Full Lashings zu brechen, und ist sein Strength-Attribut kleiner oder gleich deinen Rängen in Adhesion, gewinnst du den Vergleichstest automatisch, ohne dass einer von euch würfelt."
    ]},
    {t:"baum", n:"{W:adhesion} Talentbaum Adhesion", x:[
      ["FREI","Stormlight Reclamation","Voraussetzung: Speak the First Ideal","Beende Adhesion-Infusionen in Reichweite und gewinne ihre restliche Investiture zurück."],
      ["SPEZ","Binding Strike","Voraussetzung: Speak the First Ideal","Nach einem Nahkampftreffer: Nutze Adhesion für {OPP} oder 2 Focus ohne Aktion an einem Besitz des Ziels."],
      ["PASSIV","Distant Surgebinding","Voraussetzung: Stormlight Reclamation","Nutze deine Surges und ihre Talente, als betrüge deine Reichweite 20 Fuß."],
      ["SPEZ","Binding Shot","Voraussetzung: Binding Strike","Nutze Binding Strike, wenn du mit einem Fernangriff triffst."],
      ["PASSIV","Extended Adhesion","Voraussetzung: Distant Surgebinding","Full Lashings verbrauchen nur 1 Investiture pro so vielen Runden, wie du Ränge in Adhesion hast."],
      ["SPEZ","Adhesive Trap","Voraussetzung: Binding Shot","Infundiere Oberflächen mit Adhesion; wer sie berührt, wird voll daran gelasht."],
      ["PASSIV","Living Adhesion","Voraussetzung: Extended Adhesion","Nutze Adhesion auf Charaktere; an Größeres gelasht sind sie Restrained, erhalten Nachteil bei körperlichen Tests, Angriffe gegen sie erhalten Vorteil."],
      ["PASSIV","Superior Bond","Voraussetzung: Adhesive Trap oder Extended Adhesion","Gewinne Vergleichstests um Full Lashings automatisch gegen Charaktere, deren Strength nicht höher ist als deine Ränge in Adhesion."]
    ]}
  ]}
]);
