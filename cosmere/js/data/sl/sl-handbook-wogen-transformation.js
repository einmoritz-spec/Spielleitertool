COS.abs("sl", "wogen", [
  { id: "transformation", ico: "wogen/transformation", t: "Transformation", p: 234, b: [
    "Die Woge Transformation verwandelt ein Material in ein anderes. Diese Woge, oft Seelengießen genannt, verschiebt deine Wahrnehmung des Objekts, das du verwandeln willst, sodass du seinen kognitiven Aspekt sehen und mit ihm sprechen kannst.",
    {t:"talent", ico:"wogen/transformation", n:"Transformation-Woge", akt:"A2", vor:"Attribut: Willpower · Strahlende Orden: {O:elsecallers} Aufscheiner, {O:lightweavers} Lichtweber", b:[
      "Um ein Material zu soulcasten, wähle ein nicht lebendes Objekt oder einen Teil einer Oberfläche in deiner Reichweite und mache einen Transformation-Test (siehe „Transformation-SG“). Dazu brauchst du eine freie Hand und musst das Ziel berühren. Das Ziel darf die Woge-Größe für deine Ränge in Transformation nicht übersteigen.",
      "Du kannst diese Woge nicht auf Invested Objekte (wie Splitterrüstung) anwenden und nicht auf Objekte, die mit Sturmlicht infundiert sind (wie infundierte Sphären oder Objekte unter dem Effekt von Wogen). Außerdem kannst du anfangs keine lebenden Materialien soulcasten, also auch keine Charaktere und Pflanzen (Talente können dir das aber ermöglichen).",
      "**Transformation-SG.** Ein Material in ein ähnliches zu soulcasten ist relativ einfach, doch je stärker du seine Essence veränderst, desto mehr Können ist nötig. Jedes Material gehört zu einer von sechs Kategorien:",
      {t:"ol", x:[
        "Feststoffe wie Metall, Stein und Kristall",
        "Organisches wie Fleisch, Knochen und Fruchtmark",
        "Flüssigkeiten wie Blut, Wasser und Öl",
        "Dämpfe wie Rauch und Gas",
        "Klare Luft",
        "Flamme (nur für Charaktere mit dem Talent Flamecasting)"
      ]},
      "Bestimme, welcher Kategorie dein Ausgangsmaterial am besten entspricht, und wähle dann die Kategorie, in die du es verwandeln willst. Liegt das Zielmaterial höchstens eine Kategorie entfernt, mache einen Transformation-Test gegen SG 10. Dieser SG steigt um 5 für jede weitere Kategorie Abstand, wie die Tabelle „Transformation-SG“ zeigt; suche dort die Zelle, in der sich Ausgangs- und Zielmaterial kreuzen. Stein in Metall zu soulcasten ist zum Beispiel deutlich leichter (SG 10), als Metall aus dem Nichts zu erschaffen (SG 25).",
      "**Gelungene Transformation.** Bei einem gelungenen Transformation-Test zwingst du das Material, sich zu verwandeln. Gib so viel Investitur aus, wie Ränge nötig sind, um ein Objekt dieser Größe zu verwandeln: 1 Investitur für ein Small-Objekt, 2 für ein Medium-, 3 für ein Large-, 4 für ein Huge- und 5 für ein Gargantuan-Objekt. Dein Ziel verwandelt sich in diese Substanz.",
      "**Misslungene Transformation.** Bei einem Fehlschlag verwandelst du dein Ziel nicht und gibst für den Versuch keine Investitur aus. Da du das Material nicht zur Verwandlung zwingen konntest, kannst du in dieser Szene nicht erneut versuchen, dasselbe Objekt zu soulcasten."
    ]},
    {t:"tbl", h:"Transformation-SG", head:["Von → Zu","Feststoffe","Organisches","Flüssigkeiten","Dämpfe","Klare Luft","Flamme*"], rows:[
      ["Feststoffe","10","10","15","20","25","30"],
      ["Organisches","10","10","10","15","20","25"],
      ["Flüssigkeiten","15","10","10","10","15","20"],
      ["Dämpfe","20","15","10","10","10","15"],
      ["Klare Luft","25","20","15","10","10","10"],
      ["Flamme*","30","25","20","15","10","—"]
    ]},
    "*Die Kategorie Flamme steht nur Charakteren mit dem Talent Flamecasting zur Verfügung.",
    {t:"h", x:"Transformation nutzen"},
    {t:"h4", x:"Transformation auf andere"},
    "Mit der Grund-Woge Transformation kannst du zwar keine lebenden Charaktere soulcasten, aber deine Fähigkeiten im Kampf kreativ nützlich und gefährlich einsetzen. Du könntest aus dem Nichts sichtbehindernden Nebel erschaffen, der Angreifern einen Nachteil gibt. Du könntest Deckung erschaffen, hinter der du dich schützt. Du könntest sogar den Boden unter den Füßen deines Gegners verflüssigen, sodass er Prone fällt.",
    "Solche kreativen Anwendungen lösen du und deine SL gemeinsam auf. Muss der Gegner wegen deines Soulcastings einen Test machen (etwa um auf den Beinen zu bleiben), entspricht sein SG im Allgemeinen deinem Transformation-Testergebnis.",
    {t:"box", h:"Einen Blick nach Schadesmar werfen", b:[
      "Die Woge Transformation gewährt eine begrenzte Fähigkeit, ins kognitive Reich zu blicken. Dazu kannst du 2 Investitur ausgeben und mit Use a Skill einen Transformation-Test machen. Bei Erfolg kannst du einen Effekt der Woge Transportation nutzen (siehe „Transportation“), um 10 Fuß um dich herum am entsprechenden Ort in Schadesmar wahrzunehmen."
    ]},
    {t:"h", x:"Transformation-Talente"},
    "Die folgenden Talente, hier in alphabetischer Reihenfolge, gehören zum Talentbaum Transformation der Pfade Aufscheiner und Lichtweber.",
    {t:"talent", n:"Bloodcasting", akt:"A2", vor:"Voraussetzung: Talent Living Seelengießen", fl:"Du hast Techniken geübt, Blut zu soulcasten, und kannst so den Körper von Gift reinigen und die Genesung von Verletzungen beschleunigen.", b:[
      "Während du einen Charakter berührst, gib 1 Investitur aus und mache einen Transformation-Test gegen SG 15, um sein Blut zu reinigen. Bei Erfolg enden für das Ziel die Effekte jeglichen Gifts, und du kannst die Genesungszeit einer seiner Injuries um 5 Tage verkürzen.",
      "Die SL kann {KOMP} aus diesem Test ausgeben, um die maximale Health des Ziels bis nach seiner nächsten Long Rest um das Doppelte seines Levels zu senken."
    ]},
    {t:"talent", n:"Distant Wogenbinden", akt:"PASSIV", vor:"Voraussetzung: Talent Soulcast Parry", fl:"Du kannst aus größerer Entfernung soulcasten.", b:[
      "Du kannst deine Wogen und ihre Talente nutzen, als betrüge deine Reichweite 20 Fuß, und du musst das Ziel nicht berühren."
    ]},
    {t:"talent", n:"Expansive Transmuter", akt:"PASSIV", vor:"Voraussetzung: Talent Flamecasting", fl:"Du bist so mächtig geworden, dass du größere Objekte viel effizienter soulcasten kannst.", b:[
      "Wenn du nicht lebendes Material soulcastest, sinken die Investitur-Kosten um 2 (mindestens 1 Investitur). Ein Small-, Medium- oder Large-Objekt zu soulcasten kostet dich nun also nur 1 Investitur."
    ]},
    {t:"talent", n:"Flamecasting", akt:"PASSIV", vor:"Voraussetzung: Talent Soulcast Parry", fl:"Du hast die schwierige Kunst gelernt, Essences direkt in augenblickliche Flammenstöße zu soulcasten.", b:[
      "Die Liste der Seelengießen-Materialien deiner Woge erhält eine sechste Kategorie „Flamme“, die auf „Klare Luft“ folgt. Soulcastest du ein Material, das auf dieser erweiterten Liste fünf Stufen entfernt ist, beträgt der SG 30 (etwa beim Soulcasten von Stein in Flamme).",
      "Soulcastest du ein Objekt in Flamme, halten die Flammen nur einen Augenblick, bevor sie verlöschen. Vorher können sie aber brennbare Objekte entzünden.",
      "Außerdem nutzt du, wenn du ein Objekt in Flamme soulcastest, das Ergebnis dieses Transformation-Tests für einen Angriff als {FREI} gegen die Physical-Verteidigung jedes Charakters innerhalb von 5 Fuß um das gesoulcastete Objekt. Würfle 2W4 Energy-Schaden. Die Größe dieser Schadenswürfel steigt mit deinen Rängen in Transformation; bei 2 Rängen würfelst du 2W6 (statt 2W4) und so weiter."
    ]},
    {t:"talent", n:"Living Seelengießen", akt:"A2", vor:"Voraussetzung: Speak the First Ideal", fl:"Du beherrschst die Feinheiten, lebendes Fleisch durch Seelengießen zu beeinflussen.", b:[
      "Gib 1 Investitur aus und mache einen Nahkampf-Transformation-Angriff gegen die Spiritual-Verteidigung eines Charakters, einer Pflanze oder eines anderen Lebewesens in deiner Reichweite. Würfle 3W4 Spirit-Schaden. Die Größe dieser Schadenswürfel steigt mit deinen Rängen in Transformation; bei 2 Rängen würfelst du 3W6 (statt 3W4) und so weiter.",
      "Sinkt das Ziel dadurch auf 0 Health, stirbt es, und du verwandelst seinen Körper ohne zusätzliche Aktionen oder Investitur in ein Material deiner Wahl."
    ]},
    {t:"talent", n:"Persistent Transformation", akt:"PASSIV", vor:"Voraussetzung: Transformation 2+; Talent Distant Wogenbinden", fl:"Deine Willenskraft ist so groß, dass Objekte dir kaum widerstehen können.", b:[
      "Wenn du ein nicht lebendes Material verwandelst, beträgt der SG deines Transformation-Tests höchstens 15.",
      "Außerdem kannst du, nachdem dir das Soulcasten eines Objekts misslungen ist, es in derselben Szene erneut versuchen. Gelingt dir der Test, musst du für jedes Mal, das dir das Soulcasten dieses Objekts in dieser Szene misslungen ist, 1 zusätzliche Investitur ausgeben; kannst du so viel Investitur nicht ausgeben, wird das Objekt nicht verwandelt."
    ]},
    {t:"talent", n:"Soulcast Defense", akt:"REAKT", vor:"Voraussetzung: Speak the First Ideal", fl:"Du soulcastest nahezu instinktiv und kannst Geschosse im Flug verwandeln.", b:[
      "Bevor du oder ein Verbündeter in deiner Reichweite vom Geschoss eines Fernangriffs getroffen wirst, kannst du diese Reaktion nutzen und 1 Investitur ausgeben, um einen Transformation-Test zu machen. Der SG entspricht dem Testergebnis des auslösenden Angriffs; du kannst dich entscheiden, ob du die Reaktion nutzt, nachdem du den SG kennst.",
      "Bei einem Fehlschlag streift der Angriff, statt zu treffen. Bei Erfolg verfehlt der Angriff und kann nicht streifen, und du verwandelst das Geschoss in ein Material deiner Wahl. Wählst du ein nicht festes Material, wird das Geschoss dabei zerstört."
    ]},
    {t:"talent", n:"Soulcast Parry", akt:"PASSIV", vor:"Voraussetzung: Talent Soulcast Defense", fl:"Du kannst Seelengießen nutzen, um dich selbst gegen noch unmittelbarere Bedrohungen zu verteidigen.", b:[
      "Du kannst Soulcast Defense nun sowohl gegen Nahkampfwaffen-Angriffe als auch gegen Fernangriffe nutzen."
    ]},
    {t:"baum", n:"{W:transformation} Talentbaum Transformation", x:[
      ["REAKT","Soulcast Defense","Voraussetzung: Speak the First Ideal","Bevor du oder ein Verbündeter von einem Geschoss getroffen wirst, gib 1 Investitur aus und teste Transformation (SG = auslösender Angriff). Fehlschlag: Streifen; Erfolg: Verfehlt, Geschoss wird verwandelt."],
      ["A2","Living Seelengießen","Voraussetzung: Speak the First Ideal","Gib 1 Investitur aus für einen Nahkampf-Transformation-Angriff gegen Spiritual eines Lebewesens; 3W4 Spirit-Schaden, bei 0 Health stirbt es."],
      ["PASSIV","Soulcast Parry","Voraussetzung: Soulcast Defense","Nutze Soulcast Defense auch gegen Nahkampfwaffen-Angriffe."],
      ["A2","Bloodcasting","Voraussetzung: Living Seelengießen","Gib 1 Investitur aus und teste Transformation (SG 15), um alles Gift zu entfernen und die Genesung einer Injury um 5 Tage zu verkürzen."],
      ["PASSIV","Distant Wogenbinden","Voraussetzung: Soulcast Parry","Nutze deine Wogen und ihre Talente, als betrüge deine Reichweite 20 Fuß."],
      ["PASSIV","Flamecasting","Voraussetzung: Soulcast Parry","Erhalte „Flamme“ als sechste Kategorie (Stein zu Flamme SG 30); beim Soulcasten in Flamme greifst du jeden Charakter innerhalb von 5 Fuß an, 2W4 Energy-Schaden."],
      ["PASSIV","Persistent Transformation","Voraussetzung: Transformation 2+; Distant Wogenbinden","Höchst-SG 15 bei nicht lebenden Objekten; erneute Versuche möglich, kosten aber je früherem Fehlschlag 1 Investitur mehr."],
      ["PASSIV","Expansive Transmuter","Voraussetzung: Flamecasting","Seelengießen nicht lebenden Materials kostet 2 Investitur weniger."]
    ]}
  ]},
  { id: "transportation", ico: "wogen/transportation", t: "Transportation", p: 237, b: [
    "Die Woge Transportation erlaubt dir, dich und andere zwischen den verschiedenen Realms wechseln zu lassen. Sie zu meistern erfordert jedoch großes Können, und anfangs kannst du nur ins kognitive Reich (auch Schadesmar genannt) blicken.",
    {t:"talent", ico:"wogen/transportation", n:"Transportation-Woge", akt:"A1", vor:"Attribut: Intellect · Strahlende Orden: {O:elsecallers} Aufscheiner, {O:willshapers} Willensformer", b:[
      "Gib 1 oder mehr Investitur aus, um ins kognitive Reich an der Stelle zu blicken, die deinem aktuellen Ort entspricht. So siehst du das wahre Wesen vieler Dinge um dich herum. Für jede ausgegebene Investitur kannst du einen dieser Effekte innerhalb deiner Sprengsel-Bindungs-Reichweite nutzen:",
      {t:"dl", x:[
        ["Gefühle und Beweggründe erkennen.","Du siehst, welche Arten von Sprengsel sich um Personen sammeln, und erkennst so ihre wahren Gefühle oder Beweggründe. Das kann dir einen oder mehrere Vorteile bei einem Test geben, sie zu beeinflussen, oder du erfährst ihren Beweggrund ohne Insight-Test."],
        ["Charaktere orten.","Indem du die Flammen anderer Menschen beobachtest und lernst, sie zu erkennen, kannst du ihren Aufenthaltsort im Körperreich abschätzen (wenn sie nah genug sind, dass du ihre Flamme in Schadesmar ausmachst)."],
        ["Investitur wahrnehmen.","Objekte und Personen, die mit Sturmlicht oder anderer Investitur Invested sind, sind im kognitiven Reich sichtbar und offenbaren ihr wahres Wesen. Das kann ein Verschmolzener sein, ein anderer Strahlender oder ein Objekt wie eine Splitterklinge oder ein Fabrial."]
      ]},
      "Manches davon zu entdecken und zu erkennen kann schwierig sein, und nach Ermessen der SL musst du dafür vielleicht einen Transportation-Test bestehen."
    ]},
    {t:"h", x:"Transportation-Talente"},
    "Die folgenden Talente, hier in alphabetischer Reihenfolge, gehören zum Talentbaum Transportation der Pfade Aufscheiner und Willensformer.",
    {t:"talent", n:"Cognitive Farsight", akt:"PASSIV", vor:"Voraussetzung: Speak the First Ideal", fl:"Du kannst weiter nach Schadesmar blicken und dich damit orientieren.", b:[
      "Wenn du mit Transportation ins kognitive Reich blickst, kannst du Dinge bis zu einer Entfernung von 3 × deiner Sprengsel-Bindungs-Reichweite erkennen.",
      "Außerdem weißt du, solange du 1 oder mehr Investitur hast, immer, wo Norden ist und in welche Richtung du reisen musst, um die nächste Siedlung oder Ansammlung von Menschen zu erreichen."
    ]},
    {t:"talent", n:"Cognitive Vision", akt:"PASSIV", vor:"Voraussetzung: Talent Cognitive Farsight", fl:"Du gewinnst noch mehr Wissen und erkennst noch mehr verborgene Hinweise, wenn du ins kognitive Reich blickst.", b:[
      "Die Liste dessen, was du erkennen kannst, wenn du mit Transportation ins kognitive Reich blickst, wird um folgende Einträge ergänzt:",
      {t:"dl", x:[
        ["Absicht erkennen.","Mache als {FREI} einen Transportation-Test gegen die Cognitive-Verteidigung eines Feindes, den du wahrnimmst. Bei Erfolg schließt du aus den Sprengseln, die um ihn lauern, auf seine wahrscheinlichen Absichten und kannst diese Information mit deinen Verbündeten teilen. Dieser Feind erhält einen Nachteil bei seinem nächsten Test gegen dich oder einen deiner Verbündeten."],
        ["Objekte orten.","Indem du kurz nach Schadesmar greifst, kannst du die verschiedenen Seelenperlen und ihre relative Lage im Perlenmeer untersuchen. Das kann nahe Objekte oder andere Informationen über deine unmittelbare Umgebung offenbaren, je nachdem, welche Perlen du berührst."]
      ]},
      "Wie üblich kann das Erkennen schwierigerer Dinge nach Ermessen der SL einen Transportation-Test erfordern."
    ]},
    {t:"talent", n:"Elsecalling", akt:"A2", vor:"Voraussetzung: Speak the Third Ideal; Talent Realmic Step", fl:"Du öffnest vorübergehend eine winzige Perpendicularity, durch die du zwischen Cognitive und Körperreich reisen kannst.", b:[
      "Du kannst dich vom Körperreich an denselben Ort im kognitiven Reich versetzen oder umgekehrt, samt allen Objekten, die du trägst oder bei dir hast. Diese Bewegung löst keine Reactive Strikes aus.",
      "Bist du im Körperreich, gib 1 Investitur aus, um dich ins kognitive Reich zu versetzen. Elsecalling in diese Richtung ist einfach und erfordert keinen Skill-Test.",
      "Bist du im kognitiven Reich, mache einen Transportation-Test gegen SG 20. Bei Erfolg gibst du 2 Investitur aus, um dich ins Körperreich zu versetzen. Bei einem Fehlschlag gibst du keine Investitur aus und versetzt dich nicht; in einem späteren Zug kannst du es erneut versuchen."
    ]},
    {t:"talent", n:"Elsegate", akt:"SPEZ", vor:"Voraussetzung: Speak the Fourth Ideal; Talent Shared Transportation", fl:"Du kannst stabilere Perpendicularities erschaffen, durch die du dich und andere zu stark Invested Orten versetzt, selbst über große Entfernungen.", b:[
      "Nach einer Long Rest kannst du dich und bis zu zehn weitere willige Charaktere sofort versetzen, samt allen Objekten, die die Ziele tragen oder bei sich haben. Wähle eine Eidtor-Plattform oder eine dauerhafte Perpendicularity, die du schon besucht hast. Nachdem du wie unten beschrieben Investitur ausgegeben hast, werden du und die anderen Ziele dorthin versetzt.",
      "Diese Transportation erfordert erhebliche Investitur: Du musst infundierte Sphären im Wert von doppelt so vielen Marks besitzen, wie du Charaktere versetzt, und bei der Ankunft werden all diese Sphären stumpf (dun).",
      "Nach Ermessen der SL kannst du vielleicht auch andere Ziele wählen, die stark Invested Orte sind und die du schon besucht hast."
    ]},
    {t:"talent", n:"Realmic Evasion", akt:"REAKT", vor:"Voraussetzung: Speak the Second Ideal", fl:"Du weichst Gefahren aus, indem du dich kurz zwischen Physical und kognitive Reich versetzt und zurückkehrst, sobald die Gefahr vorüber ist.", b:[
      "Bevor du von einem Angriff getroffen wirst, kannst du diese Reaktion nutzen und 1 Investitur ausgeben, um einen Transportation-Test zu machen. Der SG entspricht dem Testergebnis des auslösenden Angriffs; du kannst dich entscheiden, ob du die Reaktion nutzt, nachdem du den SG kennst. Bei einem Fehlschlag streift der Angriff, statt zu treffen. Bei Erfolg verfehlt der Angriff und kann nicht streifen."
    ]},
    {t:"talent", n:"Realmic Step", akt:"A1", vor:"Voraussetzung: Talent Realmic Evasion", fl:"Du schlüpfst kurz ins kognitive Reich, läufst dort ein kurzes Stück und tauchst dann im Körperreich wieder auf.", b:[
      "Mache einen Transportation-Test gegen SG 15. Bei Erfolg gibst du 2 Investitur aus, um dich durch Schadesmar zu bewegen (samt allen Objekten, die du trägst oder bei dir hast) und dich an einen freien Ort zu versetzen, den du innerhalb deiner Sprengsel-Bindungs-Reichweite wahrnimmst. Diese Bewegung löst keine Reactive Strikes aus.",
      "Befindest du dich auf oder über einem großen Gewässer, kostet dieses Talent nur 1 Investitur, da du das Perlenmeer unter dir nicht formen musst, um dich zu bewegen."
    ]},
    {t:"talent", n:"Realmwalker", akt:"PASSIV", vor:"Voraussetzung: Talent Elsecalling", fl:"Du wechselst mühelos zwischen Cognitive und Körperreich.", b:[
      "Machst du einen Transportation-Test, um ein Transportation-Talent zu nutzen, gelingt er automatisch."
    ]},
    {t:"talent", n:"Shared Transportation", akt:"SPEZ", vor:"Voraussetzung: Transportation 4+; Talent Elsecalling", fl:"Du kannst deine winzigen Perpendicularities lange genug offen halten, um andere mitzunehmen.", b:[
      "Bewegst du dich mit Elsecalling oder Realmic Step durch Schadesmar, kannst du zusätzliche Investitur ausgeben, um auch willige Charaktere in deiner Reichweite zu versetzen, samt allem, was sie tragen oder bei sich haben. Gib für jeden zusätzlichen Charakter 1 Investitur aus."
    ]},
    {t:"baum", n:"{W:transportation} Talentbaum Transportation", x:[
      ["PASSIV","Cognitive Farsight","Voraussetzung: Speak the First Ideal","Erkenne Dinge im kognitiven Reich bis 3 × deine Sprengsel-Bindungs-Reichweite. Mit Investitur kennst du Norden und die Richtung zur nächsten Siedlung."],
      ["REAKT","Realmic Evasion","Voraussetzung: Speak the Second Ideal","Bevor du getroffen wirst, gib 1 Investitur aus und teste Transportation (SG = auslösender Angriff). Fehlschlag: Streifen; Erfolg: Verfehlt."],
      ["PASSIV","Cognitive Vision","Voraussetzung: Cognitive Farsight","Beim Blick ins kognitive Reich erkennst du die Absicht eines Feindes (Transportation gegen Cognitive) und erfährst etwas über deine Umgebung."],
      ["A1","Realmic Step","Voraussetzung: Realmic Evasion","Teste Transportation (SG 15) und gib 2 Investitur aus, um dich an einen Ort in Sprengsel-Bindungs-Reichweite zu versetzen."],
      ["A2","Elsecalling","Voraussetzung: Speak the Third Ideal; Realmic Step","Gib 1 Investitur aus, um ins kognitive Reich zu wechseln, oder teste Transportation (SG 20) und gib 2 aus, um ins Körperreich zurückzukehren."],
      ["SPEZ","Shared Transportation","Voraussetzung: Transportation 4+; Elsecalling","Nimm beim Versetzen für je 1 Investitur einen weiteren Charakter mit."],
      ["SPEZ","Elsegate","Voraussetzung: Speak the Fourth Ideal; Shared Transportation","Versetze dich und bis zu zehn Gefährten zu einem Eidtor oder einer dauerhaften Perpendicularity, die du schon besucht hast."],
      ["PASSIV","Realmwalker","Voraussetzung: Elsecalling","Transportation-Tests für Talente gelingen automatisch."]
    ]}
  ]}
]);
