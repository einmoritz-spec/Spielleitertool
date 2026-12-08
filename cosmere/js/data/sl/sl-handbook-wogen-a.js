COS.kap("sl", {
  id: "wogen", buch: "sl-handbook", en: "Surges", de: "Wogen", p: 209,
  abschnitte: [
    { id: "uebersicht", t: "Übersicht", voll: 1, b: [{t:"kueb", art:"wogen", h:"Die zehn Wogen", c:"226,197,138", bg:"wogen/gravitation-bild"}]},
    { id: "ueber", t: "Die zehn Wogen", p: 209, b: [
      "Auf Roschar treibt Sturmlicht unglaubliche Invested Fähigkeiten an, die als Wogenbinden bekannt sind. Es gibt insgesamt zehn Wogen, von denen jede eine grundlegende Naturkraft beherrscht. Indem sie Investitur in Form von Sturmlicht führen, können Wogenbinder wundersame Taten vollbringen – etwa der Schwerkraft trotzen, den Stein der Erde selbst schmelzen oder Illusionen aus dem Nichts erschaffen.",
      "Willst du diese Kräfte selbst führen, musst du ein Strahlender werden (siehe Kapitel 5): eine Bindung mit einem Sprengsel eingehen, Talente aus einem Strahlenden Pfad wählen und Eide schwören, die Ideale deines Ordens zu befolgen.",
      {t:"wogen", verborgen:1, x:[
        {id:"abrasion", n:"Abrasion", att:"Speed", kurz:"Reibung aufheben oder verstärken.", or:"{O:dustbringers} Staubbringer · {O:edgedancers} Grattänzer"},
        {id:"adhesion", n:"Haftung", att:"Presence", kurz:"Dinge unlösbar aneinander binden.", or:"{O:bondsmiths} Bindeschmiede · {O:windrunners} Windläufer"},
        {id:"cohesion", n:"Kohäsion", att:"Willpower", kurz:"Stein formen wie weichen Ton.", or:"{O:stonewards} Steinwächter · {O:willshapers} Willensformer"},
        {id:"division", n:"Division", att:"Intellect", kurz:"Zerfall, Staub und Flammen.", or:"{O:dustbringers} Staubbringer · {O:skybreakers} Himmelsbrecher"},
        {id:"gravitation", n:"Gravitation", att:"Awareness", kurz:"Die Schwerkraft umlenken und fliegen.", or:"{O:skybreakers} Himmelsbrecher · {O:windrunners} Windläufer"},
        {id:"illumination", n:"Illumination", att:"Presence", kurz:"Illusionen aus Licht und Klang.", or:"{O:lightweavers} Lichtweber · {O:truthwatchers} Wahrheitswächter"},
        {id:"progression", n:"Progression", att:"Awareness", kurz:"Wachstum und Heilung.", or:"{O:edgedancers} Grattänzer · {O:truthwatchers} Wahrheitswächter"},
        {id:"tension", n:"Tension", att:"Strength", kurz:"Weiches starr wie Stahl machen.", or:"{O:bondsmiths} Bindeschmiede · {O:stonewards} Steinwächter"},
        {id:"transformation", n:"Transformation", att:"Willpower", kurz:"Materie verwandeln – Seelengießen.", or:"{O:elsecallers} Aufscheiner · {O:lightweavers} Lichtweber"},
        {id:"transportation", n:"Transportation", att:"Intellect", kurz:"Zwischen den Realms wechseln.", or:"{O:elsecallers} Aufscheiner · {O:willshapers} Willensformer"}
      ]}
    ]},
    { id: "nutzen", t: "Wogen nutzen", p: 209, b: [
      "Dein Strahlender Pfad gewährt dir Zugang zu den beiden Wogen, die dein Orden führt (siehe die Tabelle „Strahlende Orden“ in Kapitel 5). Spricht zum Beispiel ein Grattänzer das First Ideal, erhält er die Woge-Skills Abrasion und Progression. Dieses Kapitel stellt die Grundversion jeder Woge vor sowie Talentbäume, mit denen du jede Woge verbesserst.",
      {t:"h", x:"Woge-Skills"},
      "Wenn du das First Ideal deines Ordens sprichst, erhältst du beide Wogen deines Ordens und trägst sie in die leeren Skill-Zeilen deines Charakterbogens ein. Jeder Woge-Skill funktioniert weitgehend wie andere Skills:",
      {t:"ul", x:[
        "Jede Woge hat ein zugehöriges Attribut (in Klammern im Titel der Woge). Wie üblich bestimmt dieses Attribut, ob ein Woge-Skill als körperlich, kognitiv oder spirituell gilt.",
        "Deinen Skill-Modifikator für einen Woge-Skill ermittelst du, indem du deine Ränge in diesem Skill und den Wert des zugehörigen Attributs addierst.",
        "Machst du einen Test mit einer Woge, nutzt du ihren Woge-Skill (du machst also etwa einen Abrasion-Test wie einen Agility-Test)."
      ]},
      {t:"h", x:"Woge-Ränge erhalten"},
      "Anders als bei normalen Skills hast du keinen Zugang zu einer Woge, bis dein Strahlender Pfad (oder eine andere Regel) dir mindestens 1 Rang darin gibt. Danach kannst du die Grundversion der Woge nutzen. Beim Aufstieg deines Charakters kannst du weitere Ränge in deinen Woge-Skills auf dieselbe Weise erhalten wie bei anderen Skills.",
      "**Auf deinem Charakterbogen.** Erhältst du deinen ersten Rang in einem Woge-Skill, trage ihn in die leeren Zeilen unter deinen Skills ein und notiere daneben deinen Skill-Modifikator."
    ]},
    { id: "effekte", t: "Woge-Effekte", p: 209, b: [
      "Wogen folgen im Allgemeinen denselben Regeln wie Talente (siehe „Pfade und Talente nutzen“ in Kapitel 4 und „Strahlende Pfade nutzen“ in Kapitel 5). Nutzt du eine Woge, bestimmen die folgenden zusätzlichen Regeln, wie groß und mächtig deine Woge ist und wie lange ihre Effekte anhalten.",
      {t:"h", x:"Woge-Skalierung"},
      "Mit mehr Rängen in einem Woge-Skill steigt nicht nur dein Skill-Modifikator für Tests, sondern auch die Stärke der Effekte deiner Woge.",
      "**Woge-Würfel.** Beim Einsatz von Wogen (oder ihren Talenten) würfelst du manchmal, um Effekte wie verursachten Schaden oder geheilte Health zu bestimmen. Wo angegeben, skaliert die Größe dieser Woge-Würfel mit deinen Rängen in der Woge, wie in der Tabelle „Woge-Skalierung“ gezeigt.",
      "**Woge-Größe.** Viele Wogen können nur Charaktere und Objekte bis zu einer bestimmten Größe beeinflussen (siehe „Größe und Raum“ in Kapitel 10) oder nur einen Bereich bis zu dieser Größe (siehe „Flächeneffekte“ in Kapitel 10). Diese Woge-Größe wächst mit deinen Rängen in der Woge, wie in der Tabelle gezeigt. Sofern nicht anders angegeben, kannst du kein Objekt infundieren, dessen Breite, Länge oder Höhe deine Woge-Größe übersteigt.",
      {t:"tbl", h:"Woge-Skalierung", head:["Ränge","Würfelgröße","Effektgröße"], rows:[
        ["1","W4","Small (2,5 Fuß)"],
        ["2","W6","Medium (5 Fuß)"],
        ["3","W8","Large (10 Fuß)"],
        ["4","W10","Huge (15 Fuß)"],
        ["5","W12","Gargantuan (20 Fuß)"]
      ]},
      {t:"h", x:"Woge-Angriffe"},
      "Erlaubt dir deine Woge einen Angriff, folgt er den Standardregeln im Abschnitt „Angreifen“ in Kapitel 10. Beachte dabei:",
      {t:"ul", x:[
        "Kannst du das Ziel nicht wahrnehmen, erhält dein Test einen Nachteil.",
        "Bei einem Treffer addierst du deinen Woge-Skill-Modifikator zum Schaden. Wenn du willst, kannst du {OPP} ausgeben, um deinen Treffer in einen kritischen Treffer zu verwandeln.",
        "Bei einem Fehlschlag kannst du pro Ziel 1 Focus ausgeben, um es stattdessen zu streifen (graze)."
      ]}
    ]},
    { id: "infusionen", t: "Infusionen und Dauer", p: 210, b: [
      "Manche Wogen haben andauernde Effekte, die bestehen bleiben, bis das Sturmlicht, das sie speist, aufgebraucht ist. Wogen auf dir selbst zehren von deiner aktuellen Investitur, während Wogen auf anderen Objekten verlangen, dass du sie mit Sturmlicht infundierst (sodass die Woge auch ohne deine unmittelbare Anwesenheit weiterwirkt). Du kannst mehrere aktive Infusionen haben.",
      {t:"h", x:"Ein Objekt infundieren"},
      "Verlangt eine Woge, dass du ein Objekt infundierst, gib die angegebene Menge Investitur aus und ziehe sie von deiner aktuellen Investitur ab. So viel Investitur ist nun in den Woge-Effekt infundiert und erlaubt der Woge, ihre Effekte aufrechtzuerhalten, bis alle infundierte Investitur verbraucht ist.",
      "Wenn du Investitur infundierst und die Woge diese Infusion dann aufzehrt, halte fest, wie viel Investitur noch infundiert ist, damit du weißt, wann der Effekt endet.",
      {t:"h", x:"Dich selbst infundieren"},
      "Erlaubt dir eine Woge, dich selbst zu infundieren, musst du nicht vorab zusätzliche Investitur ausgeben, um die Woge länger als eine Runde aufrechtzuerhalten. Gib stattdessen einfach die für die aktuelle Runde nötige Menge aus; in späteren Runden zieht die Woge automatisch aus deiner aktuellen Investitur, bis du sie beendest (keine Aktion nötig).",
      {t:"h", x:"Infundierte Investitur verbrauchen"},
      "Egal ob eine Woge aus deiner eigenen Investitur zieht oder du ein Objekt infundiert hast: Eine Woge verbraucht normalerweise zu Beginn jedes deiner Züge 1 Investitur. Selbst wenn du Unconscious wirst, können deine Wogen weiterlaufen und dabei Investitur verbrauchen.",
      "Manche Wogen können zusätzliche Investitur für verstärkte Effekte verbrauchen. Dann sinkt deine aktuelle Investitur (oder die in einem Objekt infundierte) um diesen Betrag. Das kann mächtig sein, entleert aber auch dein Sturmlicht und beendet die Infusion früher.",
      "Umgekehrt erlauben manche Talente deinen Wogen, Sturmlicht effizienter zu nutzen. Das Talent Master of the Skies etwa lässt dich mit Gravitation unbegrenzt fliegen, ohne jeden Zug zusätzliche Investitur auszugeben.",
      {t:"h", x:"Eine Woge beenden"},
      "Geht einer Woge die Investitur aus (ob sie aus deiner eigenen Investitur zieht oder aus einem infundierten Objekt) oder beendest du eine Woge auf dir selbst (keine Aktion nötig), enden die Infusion und die Effekte der Woge. Infundierst du zum Beispiel ein Objekt mit Gravitation und 1 Investitur, ist die Investitur eine Runde später, zu Beginn deines nächsten Zugs, aufgebraucht – und dann endet die Woge. Infundierst du das Objekt stattdessen mit 2 Investitur, hält die Woge zwei Runden.",
      {t:"h", x:"Eine Infusion aufstocken"},
      "Zu Beginn deines Zugs, aber bevor deine Infusionen Investitur verbrauchen (und womöglich enden), kannst du {A1} nutzen, um beliebig viel zusätzliche Investitur in eine Infusion zu geben und ihren Effekt aufrechtzuerhalten. Dazu musst du dich in der Reichweite befinden, die zum Erschaffen dieser Infusion nötig ist."
    ]},
    { id: "aufbau", t: "Aufbau einer Woge", p: 211, b: [
      "Die übrigen Abschnitte dieses Kapitels beschreiben jeden Woge-Skill mit folgenden Angaben:",
      {t:"dl", x:[
        ["Titel (Attribut).","Der Titel jedes Eintrags nennt den Woge-Skill und in Klammern das zugehörige Attribut (mit dem du deinen Skill-Modifikator berechnest)."],
        ["Woge.","Jede Woge gewährt eine Grundfähigkeit, die weitgehend wie ein Talent funktioniert. Angegeben sind die beiden Strahlenden Orden, die diese Woge nutzen können, und die Anzahl der Aktionen zum Aktivieren, gefolgt von den Grundregeln der Woge. Strahlenden können diese Grund-Wogen ihren Knappen gewähren (Knappen können aber nicht die Talente nutzen, die die Woge verbessern)."],
        ["Die Woge nutzen.","Nach den Grundregeln jeder Woge gibt dieser Teil weitere Hinweise, wie du die Woge auf verschiedene Weise einsetzen kannst."],
        ["Talente.","Schließlich enthält jeder Eintrag eine Liste von Talenten, mit denen du die Woge verbessern kannst. Du kannst sie erst wählen, wenn du das First Ideal dieses Strahlenden Pfads gesprochen hast. Diese Talente folgen den Regeln im Abschnitt „Pfade und Talente nutzen“ in Kapitel 4."]
      ]},
      {t:"h", x:"Dauer außerhalb des Kampfs"},
      "Auch wenn die Woge-Regeln kampfbezogene Begriffe (wie „Runde“) für die Dauer einer Woge verwenden, kannst du Wogen auch außerhalb des Kampfs nutzen. Um die Erzählung über verschiedene Szenenarten hinweg einfach zu halten, gilt „eine Runde“ wie folgt:",
      {t:"dl", x:[
        ["Kampf.","Eine Woge verbraucht einmal pro Kampfrunde Investitur, zu Beginn deines Zugs – also einmal alle 10 Sekunden."],
        ["Gespräch.","Eine Woge verbraucht einmal pro Beitragsrunde Investitur – also etwa einmal pro Minute."],
        ["Unternehmung.","Eine Woge verbraucht einmal pro Beitragsrunde Investitur – diese Zeit schwankt je nach Unternehmung stark, zwischen 1 und 10 Minuten."],
        ["Außerhalb von Szenen.","Bist du in keiner Szene, hält jede „Runde“ Investitur etwa 10 Minuten."]
      ]},
      "Läuft eine Woge über mehrere Szenen weiter, entscheidet die SL, wie lange sie in der Erzählung anhält. Das hängt weitgehend davon ab, wie sehr die Woge an der neuen Szene beteiligt ist. Klebst du zum Beispiel mit Haftung ein Buch an die Decke und bricht dann den Flur hinunter ein Kampf aus, ist die Dauer der Woge für die Erzählung zunächst unerheblich; die SL lässt sie dann vielleicht nur alle 10 Minuten Investitur verbrauchen (damit sich alle auf den Kampf konzentrieren können, statt eine unbeteiligte Woge zu verfolgen). Bricht der Kampf aber im selben Raum wie das Buch aus oder dreht sich der Konflikt um Leute, die das Buch haben wollen, wird die Dauer der Woge plötzlich wichtig; dann entscheidet die SL vielleicht, dass die Woge jede Kampfrunde Investitur verbraucht.",
      {t:"box", h:"Wogen kreativ nutzen", b:[
        "Die Beschreibung jedes Woge-Skills nennt seine Grundfähigkeiten und liefert Regeln für häufige Anwendungen. Woge-Talente erweitern deine Möglichkeiten um bestimmte Techniken. Du bist aber nicht auf diese Regeln beschränkt! Mit Zustimmung deiner SL kannst du mit deinen Wogen fast alles versuchen.",
        "Für solche offeneren Anwendungen musst du trotzdem einen Skill-Test machen und Investitur ausgeben (in einer Menge, die deine SL festlegt). Beim Bestimmen des Ergebnisses sollte sich die SL an der Tabelle „Woge-Skalierung“ orientieren; sie zeigt, wie groß ein Bereich ist, den du mit deinen aktuellen Rängen beeinflussen kannst, und wie stark deine Schadenswürfe oder ähnliche Effekte relativ ausfallen.",
        "Wie bei jedem Skill-Test legt die SL den SG fest, erhöht wenn passend den Einsatz und erzählt die Ergebnisse. Kreative, improvisierte Wogenbinden-Techniken können zu den denkwürdigsten Momenten einer Sturmlicht-Runde gehören!"
      ]}
    ]}
  ]
});
