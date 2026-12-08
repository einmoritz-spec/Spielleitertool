COS.kap("sl", {
  id: "zustaende", buch: "sl-handbook", en: "Conditions", de: "Zustände", p: 293,
  abschnitte: [
  { id: "conditions", t: "Conditions", p: 293, b: [
    {t:"bild", src:"regeln/ab-conditions", r:"r k"},
    "Viele Effekte können dir eine vorübergehende Condition auferlegen (zum Beispiel „du wirst Slowed“). Sie verändern deine Fähigkeiten für die Dauer dieses Effekts, wie unter „Dauer“ beschrieben.",
    "Nennt ein Effekt keine Dauer (oder wie du die Condition vorzeitig entfernen kannst), stehen alle nötigen Regeln dazu in der Condition selbst.",
    "Conditions gelten im Allgemeinen nur für Charaktere, nicht für Gegenstände. Sagt eine Regel etwa, du sollst Zielen in einem Bereich eine Condition auferlegen, ignorieren Gegenstände in diesem Bereich sie. Passt es zur Geschichte, kann der SL aber entscheiden, dass Gegenstände von einer Condition (oder einem ähnlichen erzählerischen Effekt) betroffen sind.",
    {t:"h4", x:"Dauer"},
    "Manche Effekte (etwa Conditions) dauern eine bestimmte Zahl von Runden. Bist du im Kampf, wenn ein solcher Effekt beginnt, merke dir, ob er in der schnellen SC-Phase, der schnellen NPC-Phase, der langsamen SC-Phase oder der langsamen NPC-Phase beginnt (siehe „Zugphasen“ in Kapitel 10). Der Effekt dauert bis zum Beginn dieser Phase in der nächsten Runde. Andere Effekte geben genau an, wann sie enden.",
    "Endet ein Effekt etwa „am Ende deines nächsten Zuges“, spielt es keine Rolle, ob dein nächster Zug ein Fast oder Slow Turn ist – der Effekt endet mit diesem Zug.",
    "Das Spiel kennt die folgenden Conditions, alphabetisch geordnet.",
    {t:"dinge", sp:3, x:[
      {n:"Afflicted", hl:"mehrfach", b:[
        "Du nimmst nach und nach Schaden. Im Kampf nimmst du am Ende jedes deiner Züge Schaden in der Höhe und Art, die der auslösende Effekt angibt (meist in eckigen Klammern). Bist du etwa Afflicted [1W4 Vital], nimmst du am Ende jedes deiner Züge 1W4 Schaden.",
        "Außerhalb des Kampfes nimmst du diesen Schaden stattdessen alle 10 Sekunden und nach jedem Versuch, die Condition zu entfernen. Anders als die meisten Conditions kannst du von mehreren Effekten gleichzeitig Afflicted sein; handle jeden getrennt ab."
      ]},
      {n:"Determined", b:"Scheiterst du an einer Probe, kannst du dem Ergebnis eine Opportunity hinzufügen. Tust du das, entferne die Condition Determined."},
      {n:"Disoriented", b:"Deine Sinne sind gestört, was die meisten Aufgaben erschwert. Du kannst keine Reaktionen nutzen, deine Sinne gelten immer als beeinträchtigt, und Perception-Proben (und ähnliche Proben, bei denen du deine Sinne nutzt) erhalten einen Disadvantage."},
      {n:"Empowered", hl:"Ideal", b:"Schwört ein Strahlender Ritter ein Ideal, wird er Empowered und erhält einen Schub ungezügelter Macht. Du erhältst einen Advantage auf alle Proben, und deine Investitur füllt sich zu Beginn jedes deiner Züge auf das Maximum auf. Entferne die Condition am Ende der laufenden Szene."},
      {n:"Enhanced", hl:"kumulativ", b:[
        "Eines deiner Attribute steigt vorübergehend, wie in Klammern angegeben. Das Attribut erhält einen Bonus in der angegebenen Höhe; dieser ändert aber weder deine Defenses noch deine maximale Health, deinen maximalen Focus oder deine maximale Investitur.",
        "Hast du etwa Speed 3 und wirst Enhanced [+2 Speed], erhältst du vorübergehend: +2 auf Agility-, Light-Weaponry-, Stealth- und Thievery-Proben; +2 auf Talente, die direkt deine Speed nutzen; Bewegungsrate 40 statt 30 Fuß.",
        "Anders als die meisten Conditions wirkt Enhanced kumulativ, und mehrere deiner Attribute können gleichzeitig Enhanced sein."
      ]},
      {n:"Exhausted", hl:"kumulativ", b:[
        "Du bist erschöpft, und deine Fertigkeitsproben werden schwerer. Die Condition nennt eine negative Zahl in Klammern. Nachdem du ein Probenergebnis berechnet hast, aber bevor du seine Effekte abhandelst, ziehe diese Zahl ab. Nach jeder Long Rest sinkt dein Exhausted-Malus um 1; bei 0 wird die Condition entfernt.",
        "Erhältst du eine zweite Instanz, addiere ihren Malus zu deinem aktuellen. Macht dich ein Effekt Exhausted [−2] und ein anderer dann Exhausted [−1], ziehst du von allen Proben 3 ab. Dein Endergebnis kann wie üblich nicht unter 0 fallen."
      ]},
      {n:"Focused", b:"Du bist konzentriert und ganz bei deiner Aufgabe. Nutzt du eine Fähigkeit, die Focus kostet, sinken ihre Kosten um 1."},
      {n:"Immobilized", b:"Deine Bewegungsrate wird 0, und du kannst dich weder bewegen noch durch andere Effekte bewegt werden."},
      {n:"Prone", b:[
        "Du liegst flach am Boden. Du bist Slowed, und Nahkampfangriffe gegen dich erhalten einen Advantage. Du kannst die Aktion Brace ohne Deckung nutzen.",
        "Du kannst als {FREI} aufstehen und die Condition beenden; danach sinkt deine Bewegungsrate bis zum Beginn deines nächsten Zuges um 5. Wirst du beim Klettern oder Fliegen Prone, stürzt du und nimmst wie üblich Schaden (siehe „Stürzen“ in Kapitel 10)."
      ]},
      {n:"Restrained", b:"Deine Bewegungsrate wird 0. Du erhältst einen Disadvantage auf alle Proben außer jenen, um dich zu befreien. Nennt der auslösende Effekt keinen Befreiungs-DC, entscheidet der SL, ob und wie die Condition vorzeitig entfernt werden kann."},
      {n:"Slowed", b:"Deine Bewegungsrate wird halbiert. Wirst du mitten in einer Bewegung Slowed, halbiere deine verbleibende Bewegung (aufgerundet)."},
      {n:"Stunned", b:"Im Kampf verlierst du alle Reaktionen, erhältst in deinem Zug zwei {A1} weniger und erhältst keine Reaktion. Außerhalb des Kampfes bist du überwältigt und bewegst dich und reagierst nach Ermessen des SL langsamer."},
      {n:"Surprised", b:"Du verlierst alle Reaktionen, erhältst zu Kampfbeginn und in deinem Zug keine Reaktion, kannst keinen Fast Turn nehmen und erhältst ein {A1} weniger. Entferne die Condition nach deinem nächsten Zug."},
      {n:"Unconscious", b:[
        "Deine Bewegungsrate wird 0, du kannst dich weder bewegen noch verständigen und nimmst deine Umgebung nicht wahr. Wirst du Unconscious, fällst du Prone und lässt alles fallen, was du trägst. Du kannst nicht mit deiner Umgebung interagieren und keine Aktionen oder Reaktionen nutzen außer der Aktion Breathe Sturmlicht und der freien Aktion Regenerate (wenn du ein Strahlender bist). Im Kampf nimmst du immer einen Slow Turn, kannst darin aber nichts tun (außer den genannten Strahlenden-Aktionen). Feinde ignorieren Unconscious-Charaktere meist, außer sie haben einen triftigen Grund.",
        "Als SC kannst du am Ende jedes deiner Züge (ohne Aktion) oder wenn dich ein Effekt auf mindestens 1 Health heilt, entscheiden, wieder zu Bewusstsein zu kommen. Dann merken andere, dass du bei Bewusstsein bist, du entfernst die Condition, und hast du 0 Health, erhältst du 1 Health zurück. Aber Vorsicht: Mit so wenig Health erleidest du leicht eine weitere Injury, womöglich eine gefährlichere oder tödliche.",
        "NPCs kommen automatisch wieder zu Bewusstsein, wenn sie 1 Health zurückerhalten."
      ]}
    ]}
  ]}
  ]
});
