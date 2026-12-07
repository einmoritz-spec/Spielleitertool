COS.kap("sl", {
  id: "wogen", buch: "sl-handbook", en: "Surges", de: "Wogen", p: 209,
  abschnitte: [
    { id: "uebersicht", t: "Übersicht", voll: 1, b: [{t:"kueb", art:"wogen", h:"Die zehn Surges", c:"226,197,138", bg:"wogen/gravitation-bild"}]},
    { id: "ueber", t: "Die zehn Surges", p: 209, b: [
      "Auf Roshar treibt Stormlight unglaubliche Invested Fähigkeiten an, die als Surgebinding bekannt sind. Es gibt insgesamt zehn Surges, von denen jede eine grundlegende Naturkraft beherrscht. Indem sie Investiture in Form von Stormlight führen, können Surgebinders wundersame Taten vollbringen – etwa der Schwerkraft trotzen, den Stein der Erde selbst schmelzen oder Illusionen aus dem Nichts erschaffen.",
      "Willst du diese Kräfte selbst führen, musst du ein Radiant werden (siehe Kapitel 5): eine Bindung mit einem Spren eingehen, Talente aus einem Radianten Pfad wählen und Eide schwören, die Ideale deines Ordens zu befolgen.",
      {t:"wogen", verborgen:1, x:[
        {id:"abrasion", n:"Abrasion", att:"Speed", kurz:"Reibung aufheben oder verstärken.", or:"{O:dustbringers} Dustbringers · {O:edgedancers} Edgedancers"},
        {id:"adhesion", n:"Adhesion", att:"Presence", kurz:"Dinge unlösbar aneinander binden.", or:"{O:bondsmiths} Bondsmiths · {O:windrunners} Windrunners"},
        {id:"cohesion", n:"Cohesion", att:"Willpower", kurz:"Stein formen wie weichen Ton.", or:"{O:stonewards} Stonewards · {O:willshapers} Willshapers"},
        {id:"division", n:"Division", att:"Intellect", kurz:"Zerfall, Staub und Flammen.", or:"{O:dustbringers} Dustbringers · {O:skybreakers} Skybreakers"},
        {id:"gravitation", n:"Gravitation", att:"Awareness", kurz:"Die Schwerkraft umlenken und fliegen.", or:"{O:skybreakers} Skybreakers · {O:windrunners} Windrunners"},
        {id:"illumination", n:"Illumination", att:"Presence", kurz:"Illusionen aus Licht und Klang.", or:"{O:lightweavers} Lightweavers · {O:truthwatchers} Truthwatchers"},
        {id:"progression", n:"Progression", att:"Awareness", kurz:"Wachstum und Heilung.", or:"{O:edgedancers} Edgedancers · {O:truthwatchers} Truthwatchers"},
        {id:"tension", n:"Tension", att:"Strength", kurz:"Weiches starr wie Stahl machen.", or:"{O:bondsmiths} Bondsmiths · {O:stonewards} Stonewards"},
        {id:"transformation", n:"Transformation", att:"Willpower", kurz:"Materie verwandeln – Soulcasting.", or:"{O:elsecallers} Elsecallers · {O:lightweavers} Lightweavers"},
        {id:"transportation", n:"Transportation", att:"Intellect", kurz:"Zwischen den Realms wechseln.", or:"{O:elsecallers} Elsecallers · {O:willshapers} Willshapers"}
      ]}
    ]},
    { id: "nutzen", t: "Surges nutzen", p: 209, b: [
      "Dein Radianter Pfad gewährt dir Zugang zu den beiden Surges, die dein Orden führt (siehe die Tabelle „Radiante Orden“ in Kapitel 5). Spricht zum Beispiel ein Edgedancer das First Ideal, erhält er die Surge-Skills Abrasion und Progression. Dieses Kapitel stellt die Grundversion jeder Surge vor sowie Talentbäume, mit denen du jede Surge verbesserst.",
      {t:"h", x:"Surge-Skills"},
      "Wenn du das First Ideal deines Ordens sprichst, erhältst du beide Surges deines Ordens und trägst sie in die leeren Skill-Zeilen deines Charakterbogens ein. Jeder Surge-Skill funktioniert weitgehend wie andere Skills:",
      {t:"ul", x:[
        "Jede Surge hat ein zugehöriges Attribut (in Klammern im Titel der Surge). Wie üblich bestimmt dieses Attribut, ob ein Surge-Skill als körperlich, kognitiv oder spirituell gilt.",
        "Deinen Skill-Modifikator für einen Surge-Skill ermittelst du, indem du deine Ränge in diesem Skill und den Wert des zugehörigen Attributs addierst.",
        "Machst du einen Test mit einer Surge, nutzt du ihren Surge-Skill (du machst also etwa einen Abrasion-Test wie einen Agility-Test)."
      ]},
      {t:"h", x:"Surge-Ränge erhalten"},
      "Anders als bei normalen Skills hast du keinen Zugang zu einer Surge, bis dein Radianter Pfad (oder eine andere Regel) dir mindestens 1 Rang darin gibt. Danach kannst du die Grundversion der Surge nutzen. Beim Aufstieg deines Charakters kannst du weitere Ränge in deinen Surge-Skills auf dieselbe Weise erhalten wie bei anderen Skills.",
      "**Auf deinem Charakterbogen.** Erhältst du deinen ersten Rang in einem Surge-Skill, trage ihn in die leeren Zeilen unter deinen Skills ein und notiere daneben deinen Skill-Modifikator."
    ]},
    { id: "effekte", t: "Surge-Effekte", p: 209, b: [
      "Surges folgen im Allgemeinen denselben Regeln wie Talente (siehe „Pfade und Talente nutzen“ in Kapitel 4 und „Radiante Pfade nutzen“ in Kapitel 5). Nutzt du eine Surge, bestimmen die folgenden zusätzlichen Regeln, wie groß und mächtig deine Surge ist und wie lange ihre Effekte anhalten.",
      {t:"h", x:"Surge-Skalierung"},
      "Mit mehr Rängen in einem Surge-Skill steigt nicht nur dein Skill-Modifikator für Tests, sondern auch die Stärke der Effekte deiner Surge.",
      "**Surge-Würfel.** Beim Einsatz von Surges (oder ihren Talenten) würfelst du manchmal, um Effekte wie verursachten Schaden oder geheilte Health zu bestimmen. Wo angegeben, skaliert die Größe dieser Surge-Würfel mit deinen Rängen in der Surge, wie in der Tabelle „Surge-Skalierung“ gezeigt.",
      "**Surge-Größe.** Viele Surges können nur Charaktere und Objekte bis zu einer bestimmten Größe beeinflussen (siehe „Größe und Raum“ in Kapitel 10) oder nur einen Bereich bis zu dieser Größe (siehe „Flächeneffekte“ in Kapitel 10). Diese Surge-Größe wächst mit deinen Rängen in der Surge, wie in der Tabelle gezeigt. Sofern nicht anders angegeben, kannst du kein Objekt infundieren, dessen Breite, Länge oder Höhe deine Surge-Größe übersteigt.",
      {t:"tbl", h:"Surge-Skalierung", head:["Ränge","Würfelgröße","Effektgröße"], rows:[
        ["1","W4","Small (2,5 Fuß)"],
        ["2","W6","Medium (5 Fuß)"],
        ["3","W8","Large (10 Fuß)"],
        ["4","W10","Huge (15 Fuß)"],
        ["5","W12","Gargantuan (20 Fuß)"]
      ]},
      {t:"h", x:"Surge-Angriffe"},
      "Erlaubt dir deine Surge einen Angriff, folgt er den Standardregeln im Abschnitt „Angreifen“ in Kapitel 10. Beachte dabei:",
      {t:"ul", x:[
        "Kannst du das Ziel nicht wahrnehmen, erhält dein Test einen Nachteil.",
        "Bei einem Treffer addierst du deinen Surge-Skill-Modifikator zum Schaden. Wenn du willst, kannst du {OPP} ausgeben, um deinen Treffer in einen kritischen Treffer zu verwandeln.",
        "Bei einem Fehlschlag kannst du pro Ziel 1 Focus ausgeben, um es stattdessen zu streifen (graze)."
      ]}
    ]},
    { id: "infusionen", t: "Infusionen und Dauer", p: 210, b: [
      "Manche Surges haben andauernde Effekte, die bestehen bleiben, bis das Stormlight, das sie speist, aufgebraucht ist. Surges auf dir selbst zehren von deiner aktuellen Investiture, während Surges auf anderen Objekten verlangen, dass du sie mit Stormlight infundierst (sodass die Surge auch ohne deine unmittelbare Anwesenheit weiterwirkt). Du kannst mehrere aktive Infusionen haben.",
      {t:"h", x:"Ein Objekt infundieren"},
      "Verlangt eine Surge, dass du ein Objekt infundierst, gib die angegebene Menge Investiture aus und ziehe sie von deiner aktuellen Investiture ab. So viel Investiture ist nun in den Surge-Effekt infundiert und erlaubt der Surge, ihre Effekte aufrechtzuerhalten, bis alle infundierte Investiture verbraucht ist.",
      "Wenn du Investiture infundierst und die Surge diese Infusion dann aufzehrt, halte fest, wie viel Investiture noch infundiert ist, damit du weißt, wann der Effekt endet.",
      {t:"h", x:"Dich selbst infundieren"},
      "Erlaubt dir eine Surge, dich selbst zu infundieren, musst du nicht vorab zusätzliche Investiture ausgeben, um die Surge länger als eine Runde aufrechtzuerhalten. Gib stattdessen einfach die für die aktuelle Runde nötige Menge aus; in späteren Runden zieht die Surge automatisch aus deiner aktuellen Investiture, bis du sie beendest (keine Aktion nötig).",
      {t:"h", x:"Infundierte Investiture verbrauchen"},
      "Egal ob eine Surge aus deiner eigenen Investiture zieht oder du ein Objekt infundiert hast: Eine Surge verbraucht normalerweise zu Beginn jedes deiner Züge 1 Investiture. Selbst wenn du Unconscious wirst, können deine Surges weiterlaufen und dabei Investiture verbrauchen.",
      "Manche Surges können zusätzliche Investiture für verstärkte Effekte verbrauchen. Dann sinkt deine aktuelle Investiture (oder die in einem Objekt infundierte) um diesen Betrag. Das kann mächtig sein, entleert aber auch dein Stormlight und beendet die Infusion früher.",
      "Umgekehrt erlauben manche Talente deinen Surges, Stormlight effizienter zu nutzen. Das Talent Master of the Skies etwa lässt dich mit Gravitation unbegrenzt fliegen, ohne jeden Zug zusätzliche Investiture auszugeben.",
      {t:"h", x:"Eine Surge beenden"},
      "Geht einer Surge die Investiture aus (ob sie aus deiner eigenen Investiture zieht oder aus einem infundierten Objekt) oder beendest du eine Surge auf dir selbst (keine Aktion nötig), enden die Infusion und die Effekte der Surge. Infundierst du zum Beispiel ein Objekt mit Gravitation und 1 Investiture, ist die Investiture eine Runde später, zu Beginn deines nächsten Zugs, aufgebraucht – und dann endet die Surge. Infundierst du das Objekt stattdessen mit 2 Investiture, hält die Surge zwei Runden.",
      {t:"h", x:"Eine Infusion aufstocken"},
      "Zu Beginn deines Zugs, aber bevor deine Infusionen Investiture verbrauchen (und womöglich enden), kannst du {A1} nutzen, um beliebig viel zusätzliche Investiture in eine Infusion zu geben und ihren Effekt aufrechtzuerhalten. Dazu musst du dich in der Reichweite befinden, die zum Erschaffen dieser Infusion nötig ist."
    ]},
    { id: "aufbau", t: "Aufbau einer Surge", p: 211, b: [
      "Die übrigen Abschnitte dieses Kapitels beschreiben jeden Surge-Skill mit folgenden Angaben:",
      {t:"dl", x:[
        ["Titel (Attribut).","Der Titel jedes Eintrags nennt den Surge-Skill und in Klammern das zugehörige Attribut (mit dem du deinen Skill-Modifikator berechnest)."],
        ["Surge.","Jede Surge gewährt eine Grundfähigkeit, die weitgehend wie ein Talent funktioniert. Angegeben sind die beiden Radianten Orden, die diese Surge nutzen können, und die Anzahl der Aktionen zum Aktivieren, gefolgt von den Grundregeln der Surge. Radianten können diese Grund-Surges ihren Squires gewähren (Squires können aber nicht die Talente nutzen, die die Surge verbessern)."],
        ["Die Surge nutzen.","Nach den Grundregeln jeder Surge gibt dieser Teil weitere Hinweise, wie du die Surge auf verschiedene Weise einsetzen kannst."],
        ["Talente.","Schließlich enthält jeder Eintrag eine Liste von Talenten, mit denen du die Surge verbessern kannst. Du kannst sie erst wählen, wenn du das First Ideal dieses Radianten Pfads gesprochen hast. Diese Talente folgen den Regeln im Abschnitt „Pfade und Talente nutzen“ in Kapitel 4."]
      ]},
      {t:"h", x:"Dauer außerhalb des Kampfs"},
      "Auch wenn die Surge-Regeln kampfbezogene Begriffe (wie „Runde“) für die Dauer einer Surge verwenden, kannst du Surges auch außerhalb des Kampfs nutzen. Um die Erzählung über verschiedene Szenenarten hinweg einfach zu halten, gilt „eine Runde“ wie folgt:",
      {t:"dl", x:[
        ["Kampf.","Eine Surge verbraucht einmal pro Kampfrunde Investiture, zu Beginn deines Zugs – also einmal alle 10 Sekunden."],
        ["Gespräch.","Eine Surge verbraucht einmal pro Beitragsrunde Investiture – also etwa einmal pro Minute."],
        ["Unternehmung.","Eine Surge verbraucht einmal pro Beitragsrunde Investiture – diese Zeit schwankt je nach Unternehmung stark, zwischen 1 und 10 Minuten."],
        ["Außerhalb von Szenen.","Bist du in keiner Szene, hält jede „Runde“ Investiture etwa 10 Minuten."]
      ]},
      "Läuft eine Surge über mehrere Szenen weiter, entscheidet die SL, wie lange sie in der Erzählung anhält. Das hängt weitgehend davon ab, wie sehr die Surge an der neuen Szene beteiligt ist. Klebst du zum Beispiel mit Adhesion ein Buch an die Decke und bricht dann den Flur hinunter ein Kampf aus, ist die Dauer der Surge für die Erzählung zunächst unerheblich; die SL lässt sie dann vielleicht nur alle 10 Minuten Investiture verbrauchen (damit sich alle auf den Kampf konzentrieren können, statt eine unbeteiligte Surge zu verfolgen). Bricht der Kampf aber im selben Raum wie das Buch aus oder dreht sich der Konflikt um Leute, die das Buch haben wollen, wird die Dauer der Surge plötzlich wichtig; dann entscheidet die SL vielleicht, dass die Surge jede Kampfrunde Investiture verbraucht.",
      {t:"box", h:"Surges kreativ nutzen", b:[
        "Die Beschreibung jedes Surge-Skills nennt seine Grundfähigkeiten und liefert Regeln für häufige Anwendungen. Surge-Talente erweitern deine Möglichkeiten um bestimmte Techniken. Du bist aber nicht auf diese Regeln beschränkt! Mit Zustimmung deiner SL kannst du mit deinen Surges fast alles versuchen.",
        "Für solche offeneren Anwendungen musst du trotzdem einen Skill-Test machen und Investiture ausgeben (in einer Menge, die deine SL festlegt). Beim Bestimmen des Ergebnisses sollte sich die SL an der Tabelle „Surge-Skalierung“ orientieren; sie zeigt, wie groß ein Bereich ist, den du mit deinen aktuellen Rängen beeinflussen kannst, und wie stark deine Schadenswürfe oder ähnliche Effekte relativ ausfallen.",
        "Wie bei jedem Skill-Test legt die SL den SG fest, erhöht wenn passend den Einsatz und erzählt die Ergebnisse. Kreative, improvisierte Surgebinding-Techniken können zu den denkwürdigsten Momenten einer Stormlight-Runde gehören!"
      ]}
    ]}
  ]
});
