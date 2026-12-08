COS.abs("sl", "gegenstaende", [
  { id: "ruestungen", t: "Rüstungen", p: 252, b: [
    "Während Krieg über Roschar tobt, sind Rüstungen ein alltäglicher Anblick, in feiner Gesellschaft aber oft verpönt. Wer Rüstung trägt, fällt dort auf: Du stichst ins Auge, wirst an manchen Orten abgewiesen oder erhältst einen Disadvantage bei Tests, Zivilisten in den meisten nicht militärischen Umgebungen zu beeinflussen, etwa bei Banketten, auf Märkten oder in Kirchen.",
    "Dieser Abschnitt stellt die gängigsten Rüstungen Roschars vor. Du profitierst immer nur von einer Rüstung zugleich und kannst Rüstung im Kampf oder in Lagen, in denen du dich schwer bewegen kannst, weder an- noch ablegen. Jede Rüstungskarte nennt die Art, den **Deflect-Wert** (oben rechts; verringere allen eingehenden Impact-, Keen- und Energy-Schaden um den Deflect-Wert deiner Rüstung, siehe „Deflect“ in Kapitel 3), **Traits**, **Expert Traits** (manche Rüstungen verlieren dadurch einen unerwünschten Trait; mit einer Expertise in Chain Armor verliert dein Kettenhemd etwa den Trait Cumbersome), **Gewicht** und **Preis**.",
    {t:"dinge", art:"ruestung", sp:3, x:[
      {n:"Uniform", bild:"uniform", hl:"Deflect 0", w:[["Traits","Presentable"],["Expert Traits","—"],["Gewicht · Preis","5 lb. · 40 mk"]]},
      {n:"Leather", bild:"leather", hl:"Deflect 1", w:[["Traits","—"],["Expert Traits","Presentable"],["Gewicht · Preis","10 lb. · 60 mk"]]},
      {n:"Chain", bild:"chain", hl:"Deflect 2", w:[["Traits","Cumbersome [3]"],["Expert Traits","Unique: verliert Cumbersome"],["Gewicht · Preis","25 lb. · 80 mk"]]},
      {n:"Breastplate", bild:"breastplate", hl:"Deflect 2", w:[["Traits","Cumbersome [3]"],["Expert Traits","Presentable"],["Gewicht · Preis","30 lb. · 120 mk"]]},
      {n:"Half Plate", bild:"halfplate", hl:"Deflect 3", w:[["Traits","Cumbersome [4]"],["Expert Traits","Unique: Cumbersome [3] statt [4]"],["Gewicht · Preis","40 lb. · 400 mk"]]},
      {n:"Full Plate", bild:"fullplate", hl:"Deflect 4", w:[["Traits","Cumbersome [5]"],["Expert Traits","—"],["Gewicht · Preis","55 lb. · 1.600 mk"]]},
      {n:"Splitterrüstung", bild:"shardplate", hl:"Deflect 5", w:[["Traits","Dangerous, Unique"],["Expert Traits","Unique: verliert Dangerous"],["Gewicht · Preis","1.400 lb. · nur als Belohnung"]]},
      {n:"Splitterrüstung (Strahlender)", hl:"Deflect 5", w:[["Traits","Unique"],["Expert Traits","—"],["Gewicht · Preis","weightless · nur durch Talent"]], b:"Lebende Plate aus Sprengsel, für Strahlenden des Fourth Ideal (siehe unten)."}
    ]},
    {t:"h", x:"Armor Traits"},
    "Diese Regeln gelten für jede Rüstung, bei der der Trait angegeben ist.",
    {t:"dl", x:[
      ["Cumbersome [X].","Um diese Rüstung mühelos zu tragen, muss dein Strength-Wert mindestens die Zahl in Klammern betragen. Ist er niedriger, bist du in dieser Rüstung Slowed und erhältst einen Disadvantage bei allen Tests, die dein Speed-Attribut nutzen."],
      ["Dangerous.","Die SL kann {KOMP}, die du in dieser Rüstung würfelst, ausgeben, damit deine unkontrollierte Bewegung einen Verbündeten innerhalb von 5 Fuß verletzt und ihm 2W6 Impact-Schaden zufügt."],
      ["Presentable.","Diese unauffällige Rüstung lässt sich in nicht militärischer Umgebung öffentlich tragen. Du ziehst dafür keine unnötige Aufmerksamkeit auf dich und erhältst in Gesprächen keinen Disadvantage."],
      ["Unique.","Diese Rüstung hat eigene Regeln, die direkt hinter dem Wort „Unique“ stehen (etwa „Unique: verliert Cumbersome“)."]
    ]},
    {t:"h", x:"Splitterrüstung und Strahlenden Splitterrüstung"},
    {t:"bild", src:"gegenstaende/shardplate", r:"r", x:"Die meisten Splitterträger überziehen ihre schiefergraue Plate mit farbigem Email."},
    "Splitterrüstung ist ebenso begehrt wie Splitterklingen. Jeder Satz ist eine Ganzkörperrüstung, die die körperlichen Fähigkeiten und die Widerstandskraft ihres Trägers steigert, Hiebe von Splitterklingen abhält und vor allen außer den mächtigsten Invested Fähigkeiten schützt.",
    "Splitterrüstung besteht aus dicken, ineinandergreifenden Platten eines unbekannten, ungeheuer schweren Metalls. Innen am Brustpanzer jedes Satzes lädt eine Edelsteinvorrichtung die Plate mit Sturmlicht und ermöglicht ihre Invested Eigenschaften. Schließt der Träger die Maske seines Helms, wird sie teilweise durchscheinend und erlaubt ein viel weiteres Blickfeld als gewöhnliche Helme.",
    "Wer infundiertes Splitterrüstung trägt, wird nicht von seinem Gewicht behindert; im Gegenteil steigert es Kraft und Gewandtheit enorm. Vielleicht noch wichtiger: Die Rüstung wehrt die Hiebe von Splitterklingen bemerkenswert gut ab.",
    "Trotz dieser Eigenschaften ist Splitterrüstung schwer wirkungsvoll zu nutzen. Es braucht mit Sturmlicht infundierte Edelsteine, und es zügig an- oder abzulegen erfordert ein Team geschulter Fachleute. Ohne Sturmlicht ist Plate kaum mehr als totes Gewicht, und bei schwerem Schaden kann es versagen. Anders als andere Rüstung können beschädigte Teile von Plate aber nachwachsen: Mit genug Zeit und Sturmlicht lässt die Edelsteinvorrichtung des Brustpanzers fehlende Teile fast wie bei einem Lebewesen nachwachsen.",
    "Auch der Transport von Splitterrüstung ist wegen seines Gewichts schwierig und erfordert meist einen Chullkarren (siehe „Reisen“). Das zählt besonders, wenn du deine Traglast verfolgst (siehe „Strength“ in Kapitel 3).",
    "**Unique Traits.** Splitterrüstung hat folgende eigene Traits:",
    {t:"dl", x:[
      ["Charges (4 Charges).","Splitterrüstung verstärkt sich mit Sturmlicht aus seinen Edelsteinen. Ein durchschnittlicher Satz hat 4 Charges (besondere Sätze mehr). Bevor du in Splitterrüstung Schaden erleidest, kannst du eine Charge verbrauchen, um deinen Deflect-Wert gegen diesen Schaden um 10 zu erhöhen. Solange die Rüstung mindestens 1 Charge hat, ist sie Invested. Gehen ihr die Charges aus, funktioniert sie nicht mehr richtig: Bis zum Aufladen erhält sie den Trait Cumbersome [6] und verliert die Traits Verstärkte Attribute und Schutz vor Invested Fähigkeiten."],
      ["Zerbrechlich.","Glückstreffer können Platten der Rüstung zerschmettern, sodass Sturmlicht entweicht. Wirst du in Splitterrüstung von einem Angriff getroffen, kann dein Gegner {OPP} aus diesem Angriff ausgeben, damit deine Splitterrüstung 1 Charge verliert."],
      ["Aufladen.","Splitterrüstung wird wie üblich aufgeladen (siehe „Gegenstände nutzen“), über ungefasste Edelsteine oder einen Strahlenden. Seine Charges brauchen aber deutlich mehr Investitur als die meisten Fabriale: 5 Investitur oder 5 Edelsteine (statt 1) für eine einzige Charge."],
      ["Verstärkte Attribute.","Solange du die Rüstung trägst, wirst du Enhanced [+2 Strength] und Enhanced [+2 Speed]."],
      ["Schutz vor Invested Fähigkeiten.","Solange du diese Rüstung trägst, erhalten deine Invested-Fähigkeitstests einen Disadvantage, Invested-Fähigkeitstests gegen dich ebenfalls, und dein Deflect-Wert gilt gegen alle Schadensarten. (Wenn es zur Geschichte passt, kann die SL entscheiden, dass du vor manchen Schadensquellen nicht geschützt bist, etwa extremer Kälte.)"]
    ]},
    {t:"h4", x:"Strahlenden Splitterrüstung"},
    "Strahlenden des Fourth Ideal oder höher können „lebendes“ Splitterrüstung tragen, das meist in leuchtendem Licht glimmt. Die Rüstung besteht aus gewöhnlichen Sprengsel; diese folgen dem Strahlenden meist unsichtbar, lassen sich aber herbeirufen, um sich zur Rüstung zu formen. Du kannst dein Strahlenden Splitterrüstung auch wie „totes“ Plate aussehen lassen, das nicht leuchtet.",
    "**Unique Traits.** Strahlenden Splitterrüstung hat folgende eigene Traits:",
    {t:"dl", x:[
      ["Lebende Rüstung.","Mit {A1} kannst du beliebig viele Rüstungsteile an deinem Körper herbeirufen oder entlassen (etwa um den Helm abzunehmen). Einige Teile zu entlassen ändert die Funktion deiner Rüstung nicht, außer du willst es. Entlassen behält die Rüstung ihre Charges."],
      ["Fesselnde Rüstung.","Du kannst die Rüstung um einen Charakter innerhalb von 20 Fuß herbeirufen, den du wahrnimmst und der willig ist, deine Anwesenheit oder deinen Ort nicht kennt oder Surprised ist. Bei einem unwilligen Charakter musst du einen Discipline-Test gegen seine Physical Defense bestehen. Solange die Rüstung einen anderen Charakter umschließt, erhält er alle Vorteile von Splitterrüstung, wird aber Restrained. Erleidet er Schaden, verbraucht er automatisch eine Charge der Rüstung, um seinen Deflect-Wert gegen diesen Schaden um 10 zu erhöhen. Restrained endet und die Rüstung wird entlassen, wenn du sie entlässt, wenn sie auf 0 Charges sinkt oder wenn der Charakter oder ein Verbündeter in seinem Reach einen Athletics-Test gegen die Physical Defense des Trägers besteht (mit Use a Skill)."],
      ["Natürliche Erholung.","Strahlenden Splitterrüstung lädt seine Charges mit der Zeit von selbst wieder auf, doch du kannst es auch nach den normalen Regeln schnell aufladen. Nach einer Long Rest erhält deine Splitterrüstung alle Charges zurück."],
      ["Strahlenden Splitterrüstung.","Dein Strahlenden Splitterrüstung hat nicht den Trait Dangerous anderer Splitterrüstung und gibt deinen Invested-Tests keinen Disadvantage. Ansonsten folgt es den Regeln gewöhnlichen Splitterrüstungen."]
    ]},
    {t:"box", h:"SL-Tipp: Gegenstände als Belohnung", b:[
      "Manches auf Roschar ist so kostbar und mächtig, dass man es nicht kaufen kann: Ryshadium-Rosse, Splitterklingen, Splitterrüstung, Seelengießer und die Edelsteine für einzigartige Fabriale. Spielende können solche Gegenstände nur über Belohnungen erhalten (siehe Kapitel 8), ob für das Erreichen eines Ziels oder auf erzählerischem Weg."
    ]}
  ]}
]);
