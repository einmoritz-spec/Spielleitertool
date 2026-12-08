/* Der erste Schritt – Teil 1: Hinterhalt der Alethi (S. 8–23). Entscheidungsbaum als Karten. */
(function(){
var q = FS.q, o = FS.o, T = FS.T, vl = FS.vl, p = FS.p, fxc = FS.fxc, npc = FS.npc, ende = FS.ende, ref = FS.ref;
var WAFF = "Light Weaponry|Heavy Weaponry";

/* Schlussformel für Einzelszenen */
var E1 = ende("Hat jeder Spieler eine Szene gehabt, weiter zu Teil 2. Sonst zurück zur Wahl in Teil 1 und die nächste Szene eines Spielers spielen.");

FS.reg("teil1", {
  grp: ["D","D1","D2","D3","D4"],
  head: [
    {t:"h4", x:"Teil 1 leiten"},
    "Die Charaktere sind Teil einer Karawane auf dem Weg zu den Zerbrochenen Ebenen, einer vom Krieg zerrissenen Gegend, in der die Alethi gegen ihre Feinde kämpfen, die Lauscher. Die Lauscher, von den Alethi Parschendi genannt, sind ein nicht menschliches Volk, das auf den Zerbrochenen Ebenen heimisch ist. Leider hat die korrupte Karawanenführerin Hellherrin Ralanat sich mit dem Splitterträger Hellherr Resi verschworen, den Konvoi zu vernichten. Resi ist ein kleiner Adliger im Heer der Thanadals, den der Besitzer der Karawane, Hellherr Adolin Kholin, gedemütigt hat – und nun will Resi Adolin auf Umwegen treffen.",
    "Das Abenteuer beginnt mit einer Erzählszene, die Schauplatz, Karawane und Hinterhalt vorstellt. Danach bietest du den Spielern vier Möglichkeiten an. Jede führt zu einer anderen Szene und verzweigt sich in einzelne Geschichten, mit denen die Spieler festlegen, wie ihr Charakter auf Situationen reagiert – und damit Persönlichkeit und Vorgeschichte schaffen.",
    "Mehrere Spieler dürfen dieselbe Möglichkeit wählen. Spiele immer einen Erzählstrang vollständig durch, bevor du zum nächsten Spieler wechselst, und gib jedem etwa gleich viel Rampenlicht – aber halte die Szenen zügig. Dieser Teil ist ablaufgesteuert und klar umrissen. Er zeigt, wie man für Proben würfelt, und führt in leichtes beschreibendes Rollenspiel ein. Fühlen sich Spieler eingeengt, beruhige sie: In Teil 2 und 3 haben sie viel mehr Freiheit.",
    {t:"h4", x:"Der Charakterbogen"},
    "Gib jedem Spieler einen leeren Charakterbogen, falls noch nicht geschehen, und schaut ihn euch gemeinsam an, bevor ihr zum ersten Mechanik-Haltepunkt kommt.",
    {t:"dl", x:[
      ["Attribute","Die sechs Attribute sind Strength, Speed, Intellect, Willpower, Awareness und Presence. Sie sind die angeborenen Eigenschaften des Charakters und bilden die Grundlage seiner körperlichen und geistigen Grenzen, seiner Fertigkeiten und mehr. Charaktere beginnen mit Wert 1; im Lauf des Abenteuers steigen oder sinken die Werte zwischen 0 und höchstens 3. Je höher der Wert, desto außergewöhnlicher ist der Charakter auf diesem Gebiet. Sagst du, ein Attribut steigt oder sinkt, ersetzen die Spieler die Zahl im Kästchen durch den neuen Wert."],
      ["Fertigkeiten","Charaktere nutzen Fertigkeiten ständig, um Aufgaben zu versuchen: eine Stealth-Probe, um an einem Feind vorbeizuschleichen, oder eine Survival-Probe, um in der Wildnis zu sammeln. Es gibt 18 Fertigkeiten; je mehr Ränge, desto besser sind Proben und Fähigkeiten mit dieser Fertigkeit. Charaktere beginnen mit 0 Rängen und gewinnen im Lauf des Abenteuers bis zu 2 Ränge. Steigt ein Fertigkeitsrang, füllen die Spieler eines der Rangkästchen rechts vom Fertigkeitsnamen."],
      ["Fertigkeitsmodifikator","Das Kästchen links vom Namen ist für den Modifikator: Summe aus den Rängen der Fertigkeit und dem verknüpften Attribut (die drei Buchstaben in Klammern rechts vom Namen). Beispiel: Der Agility-Modifikator ist Speed plus Ränge in Agility."]
    ]},
    "Die übrigen Bereiche des Bogens – von Name und Stufe bis Ausrüstung, Expertises und Ziele – werden erklärt, sobald sie wichtig werden.",
    {t:"box", h:"Mechanik-Haltepunkt 1", b:["Jedes Attribut (Strength, Speed, Intellect, Willpower, Awareness, Presence) beginnt bei 1."]},
    {t:"h4", x:"Eine Probe ablegen"},
    "Ist der Ausgang einer Handlung ungewiss, legt der Charakter eine Fertigkeitsprobe ab: Er würfelt mit einem zwanzigseitigen Würfel (W20), ob er Erfolg hat. Proben sind der Kern des Spiels. Im einfachsten Fall laufen sie so ab:",
    {t:"ol", x:[
      "**Der SL wählt eine Fertigkeit, dann würfelt der Spieler.** Der SL wählt die passende Fertigkeit und legt einen Schwierigkeitsgrad (SG) fest – die Zahl, die der Spieler erreichen oder übertreffen muss. Je höher, desto schwerer. Dann würfelt der Spieler einen W20.",
      "**Fertigkeitsmodifikator addieren.** Die Zahl im Kästchen links der Fertigkeit wird zum W20 addiert.",
      "**Boni und Mali addieren.** Manche Proben haben unter besonderen Umständen Boni oder Mali. Sie kommen zum W20 hinzu.",
      "**Ergebnis mit dem SG vergleichen.** Erreicht die Summe aus W20, Modifikatoren, Boni und Mali den SG oder mehr, gelingt die Aufgabe.",
      "**Ergebnis auflösen.** Erfolg oder Misserfolg wird erzählt und umgesetzt."
    ]},
    "In Teil 1 sind Fertigkeit, SG und die Folgen von Erfolg und Misserfolg vorgegeben. Steigt ein Attribut oder eine Fertigkeit, gilt der Vorteil sofort: Der Spieler erhöht den Wert auf dem Bogen und rechnet die Modifikatoren neu, bevor es weitergeht.",
    {t:"h4", x:"Expertise"},
    "Neben Attributen und Fertigkeiten haben Charaktere mehrere Expertises – spezialisiertes Wissen aus persönlicher Erfahrung. Eine Expertise kann die genaue Kenntnis einer Waffenart sein, jahrelanges Studium eines Wissensgebiets oder tiefe Vertrautheit mit einer Kultur. Manche Expertises ergeben sich aus Entscheidungen, andere legt der Spieler selbst fest. Beispiele für Kultur-, Waffen-, Rüstungs- und Alltagsexpertises stehen in Anhang C.",
    {t:"h4", x:"Ziele"},
    "Auf ihren Reisen durch Roschar wachsen Charaktere nicht nur durch Stufenaufstiege, sondern auch durch persönliche Ziele. Jedes Ziel hat drei Meilenstein-Kästchen für den Fortschritt; meist kann pro Sitzung nur eines abgehakt werden. Nach Abschluss eines Ziels erhält der Charakter Belohnungen: mächtige Gegenstände, Beziehungen oder Fähigkeiten. Mehr dazu in Kapitel 8 des Sturmlicht-Handbuch."
  ],

  tree: [
    vl("Seit Wochen habt ihr die Windklingen von Kholinar nicht mehr gesehen, als ihr euch dieser Karawane anschlosst und die Reise zu den Zerbrochenen Ebenen begannt. Euer Weg führte euch südlich durch Kholinar und entlang der Thanadal-Grenze, dann weiter nach Osten zu den Kriegslagern. Am Ende eines weiteren langen Tages beschließt Hellherrin Ralanat, die adlige Anführerin der Karawane, das Lager in einer nahen Schlucht aufzuschlagen. Ihre steilen Wände versprechen Schutz vor Banditen und vor Großstürmen – den Tempesten, die alle paar Tage über Roschar toben. Die Chulle, pferdegroße Krustentiere, steigen langsam in die Schlucht hinab.\n\nWährend ihr euch einrichtet, hört ihr nur das leise Gespräch der Kholin-Soldaten und das sanfte Klicken dösender Chulle. Auch ihr nickt ein, als ein panischer Wachposten ruft: „Banditen!“\n\nAufgeschreckt eilt ihr in die Lagermitte und seht Speerinfanterie die Ostseite der Schlucht herabströmen. Das sind keine undisziplinierten Banditen. Sie bewegen sich mit militärischer Präzision. Im Westen pfeifen Pfeile auf Zivilisten zu, die ihre Habe umklammern und rennen. Viele fallen, Pfeilschäfte ragen aus ihren Rücken. Fearsprengsel sickern aus dem Boden und bilden violette Lachen um die Stiefel der winzigen Kholin-Truppe, die die Karawane bewacht."),
    p("Nach dem Vorlesetext stellst du den Spielern die Möglichkeiten der „Wahl in Teil 1“. Hat jeder Spieler A, B, C oder D gewählt, spielst du die Szene eines Spielers durch und kehrst dann zur Wahl zurück. Spiele die Szenen der Reihe nach: erst die Spieler mit A, dann mit B und so weiter. Die meisten Spieler spielen ihre Szene einzeln. Wer D wählt, spielt diese Szene gemeinsam."),

    q("w1", "Wahl in Teil 1: Was tust du?", [
      o("A · Deine Ausrüstung nach etwas Nützlichem durchsuchen", [], [
        p("Du wühlst hastig in deinen Sachen und greifst das Erste, was du findest."),
        q("a0", "Was ist es?", [
          o("Eine Waffe", [], [ref("A1")], null, "A1"),
          o("Ein Fernkommunikationsgerät, ein Spanreed", [], [ref("A2")], null, "A2"),
          o("Eine Rolle Werkzeuge", [], [ref("A3")], null, "A3"),
          o("Ein kleines technisches Gerät, ein Fabrial", [], [ref("A4")], null, "A4"),
          o("Ein Dokument", [], [ref("A5")], null, "A5"),
          o("Ein Verbandskasten", [], [ref("A6")], null, "A6")
        ])
      ], null, "A"),
      o("B · Nach den Menschen sehen, die die Bogenschützen überfallen haben", [], [ref("B")], null, "B"),
      o("C · Eine Waffe greifen und die Speerinfanterie angreifen", [], [ref("C")], null, "C"),
      o("D · Zur Lagermitte rennen und Hellherrin Ralanat suchen", [], [ref("D")], null, "D")
    ])
  ],

  szenen: {
    /* ---------------- A1 Waffe ---------------- */
    A1: [
      fxc("a1x", ["A:Strength|Speed"]),
      p("Du nimmst deine Waffe; der lederumwickelte Griff liegt vertraut in deinen Händen."),
      q("a1w", "Was für eine Waffe hast du?", [
        o("Dolch", ["P:Agent","A:Intellect",{e:"Dolch"}]),
        o("Kurzbogen", ["P:Hunter","A:Awareness",{e:"Kurzbogen"}]),
        o("Kurzspeer", ["P:Warrior","A:Willpower",{e:"Kurzspeer"}], [
          p("In Alethkar ist ein Speer eine Waffe, die meist Männer der nicht adligen Dunkelaugen tragen."),
          q("a1c3", "Bist du …", [ o("Alethi?", [{x:"Alethi"}]), o("Fremd?", [{x:"Andere Kultur (siehe Anhang C)"}]) ])
        ]),
        o("Seitenschwert", ["P:Leader","A:Presence",{e:"Seitenschwert"}], [
          p("In Alethkar ist ein Seitenschwert eine Waffe, die meist Adlige der Hellaugen tragen."),
          q("a1c4", "Bist du …", [ o("Alethi?", [{x:"Alethi"}]), o("Fremd?", [{x:"Andere Kultur (siehe Anhang C)"}]) ])
        ])
      ]),
      q("a1f", "Wie vertraut bist du mit der Waffe?", [
        o("Du hast stundenlang mit ihr geübt.", [{x:"Die gewählte Waffe"}], null, "Es gibt keinen besseren Zeitpunkt, dieses Training anzuwenden."),
        o("Du musst mehr üben.", [{g:"„Ich finde einen Lehrer, der mir den Umgang mit meiner [Waffe] beibringt.“"}], null, "Diese plötzliche, gefährliche Lage hat dich überzeugt, weiteres Training zu suchen.")
      ]),
      q("a1d", "Nun bist du bewaffnet und bereit. Wohin geht es?", [
        o("Die Speerinfanterie abwehren, die aus dem Osten hereinstürmt.", ["I:SelfMastery","S:"+WAFF+":2"], [
          T("a1d1", WAFF.replace("|"," oder "), 10, "Beschreibe, wie du die Truppen verstärkst und die Feinde mit deinem Angriff lichtest.", ["R:1"], "Beschreibe, wie du dich ins Getümmel wirfst, aber die Linien weiter wanken und brechen.", [])
        ]),
        o("Die Bogenschützen stellen, die vom Westen in die Schlucht schießen.", ["I:Protection","S:"+WAFF+":2"], [
          T("a1d2", WAFF.replace("|"," oder "), 10, "Die Pfeile fallen um dich herum. Beschreibe, wie du die Aufmerksamkeit der Schützen von den Zivilisten ablenkst.", ["R:1"], "Die Pfeile fallen mit wachsender Wut um dich herum. Beschreibe, wie du dich rettest.", [])
        ]),
        o("Die Truppen um dich sammeln.", ["I:Tenacity","S:Leadership:2"], [
          T("a1d3", "Leadership", 10, "Du rufst den benommenen Kholin-Karawanensoldaten zu. Beschreibe, wie du das Kommando übernimmst.", ["R:1"], "Beschreibe, wie es dir misslingt, die Aufmerksamkeit der benommenen Kholin-Karawanensoldaten zu gewinnen.", [])
        ])
      ]),
      E1
    ],

    /* ---------------- A2 Spanreed ---------------- */
    A2: [
      fxc("a2x", ["A:Willpower|Presence"]),
      p("Du greifst deinen Rucksack und ziehst den Spanreed hervor, den du tragen solltest. Du nimmst das dünne Tuch ab und setzt den gespaltenen, mit Sturmlicht gefüllten Rubin in die Fassung. Der Spanreed erwacht zum Leben, und der Stift beginnt sich zu bewegen, gelenkt von fernen, unsichtbaren Händen."),
      q("a2s", "Liest du die Frauenschrift der Alethi, oder ist die Nachricht in Glyphen geschrieben?", [
        o("Frauenschrift", [{x:"Literature"}], null, "Du kneifst die Augen zusammen und liest die scharfen Linien im Chaos um dich herum: „Beeilt Euch. Wir brauchen Eure Expertise in den Kriegslagern.“"),
        o("Glyphen", [{x:"Stormwardens"}], null, "Schnelle Bewegungen ritzen mehrere Glyphen: ein Schiff mit gesetzten Segeln, ein leeres Buch und gekreuzte Speere hinter einer niedrigen Mauer. Du deutest die Nachricht so: „Reise schnell. Große Not. Kriegslager.“")
      ]),
      q("a2w", "Wer hat die Nachricht gesandt?", [
        o("Die Kholins, eine ehrenhafte Alethi-Adelsfamilie mit dem König und seinen Beratern.", []),
        o("Die Thanadals, eine intrigante Alethi-Adelsfamilie.", []),
        o("Die Geisterblüter, eine Geheimorganisation mit sehr findigen und vielseitigen Mitgliedern.", []),
        o("Die Söhne der Ehre, eine Geheimorganisation, die die Vorin-Kirche wieder an die Macht bringen will.", [])
      ]),
      q("a2f", "Was wollen sie von dir?", [
        o("Durchsetzung und Einschüchterung.", ["P:Warrior","A:Strength"]),
        o("Disziplin und Diplomatie.", ["P:Envoy","A:Willpower"]),
        o("Anwerbung und Ausbildung.", ["P:Leader","A:Presence"]),
        o("Forschung und Studium.", ["P:Scholar","A:Intellect"]),
        o("Aufklärung und Berichte.", ["P:Hunter","A:Awareness"]),
        o("Spionage und Täuschung.", ["P:Agent","A:Speed"])
      ]),
      p("Beschreibe einen Auftrag, den du früher für diese Gruppe erledigt hast."),
      q("a2g", "Willst du mit ihnen arbeiten oder dich der Pflicht entziehen?", [
        o("Ich erfülle meine Pflicht.", ["I:Justice",{g:"„Ich verdiene mir die Gunst von [Fraktion].“"},{e:"Spanreed (du hast nur eines des Paares)"}]),
        o("Ich entziehe mich dieser Pflicht.", ["I:Freedom",{g:"„Ich finde einen anderen Weg, meine Schuld bei [Fraktion] zu begleichen.“"},{e:"Spanreed (du hast nur eines des Paares)"}])
      ]),
      E1
    ],

    /* ---------------- A3 Werkzeuge ---------------- */
    A3: [
      fxc("a3x", ["A:Intellect|Awareness"]),
      p("Du greifst in deinen Rucksack und findest das beruhigende Gewicht eines gut geölten Lederbeutels mit deinen wertvollsten Besitztümern – deinen Werkzeugen. Mit ihnen kannst du erschaffen. Ohne sie wärst du verloren."),
      q("a3w", "Was für Werkzeuge sind das?", [
        o("Künstlerbedarf.", [{x:"Visual Arts"},{e:"Künstlerbedarf"}]),
        o("Schmiedewerkzeug.", [{x:"Weapon Crafting"},{e:"Schmiedewerkzeug"}]),
        o("Lederwerkzeug.", [{x:"Armor Crafting"},{e:"Lederwerkzeug"}]),
        o("Kochmesser.", [{x:"Culinary Arts"},{e:"Kochmesser"}])
      ]),
      q("a3a", "Wie arbeitest du am liebsten mit diesen Werkzeugen?", [
        o("Du magst große Projekte oder umfangreiche Vorhaben, die schwere Arbeit erfordern.", ["I:Potential","A:Strength"]),
        o("Du erledigst vieles gleichzeitig; viele Projekte auf einmal verlangen Timing in Sekundenbruchteilen.", ["I:SelfMastery","A:Speed"]),
        o("Du gehst jedes Projekt mit analytischer Präzision an.", ["I:Potential","A:Intellect"]),
        o("Du lässt dich von deinen Leidenschaften zum fertigen Werk leiten.", ["I:Freedom","A:Presence"]),
        o("Du konzentrierst dich auf Präzisionsarbeit, bei der jede Entscheidung und Handlung zählt.", ["I:SelfMastery","A:Willpower"]),
        o("Dein Projekt hängt mehr vom Rohmaterial ab als vom Werkzeug.", ["I:Truth","A:Awareness"])
      ]),
      q("a3k", "Warum sind dir diese Werkzeuge kostbar?", [
        o("Dein Mentor hat sie dir vererbt. Sie erinnern dich an das Erbe, das du trägst.", ["I:Remembrance"]),
        o("Sie helfen dir, Dinge zu schaffen, die das Leben der Menschen bereichern und die Pracht des Cosmere offenbaren.", ["I:Truth"]),
        o("Du hast hart gearbeitet und lange studiert, weißt aber, dass du noch viele Techniken lernen musst.", ["I:Secrecy"]),
        o("Durch Übung und Mühe nutzt du diese Werkzeuge, um eine vollere, selbstsicherere Version deiner selbst zu werden.", ["I:Potential"])
      ]),
      q("a3t", "Wie weit ist deine Ausbildung mit diesen Werkzeugen?", [
        o("Lehrling.", ["S:Crafting:2"]),
        o("Geselle.", ["S:Crafting|Discipline:2"]),
        o("Künstler.", ["S:Crafting|Discipline|Lore:2"])
      ]),
      fxc("a3e", ["R:1"]),
      E1
    ],

    /* ---------------- A4 Fabrial ---------------- */
    A4: [
      fxc("a4x", ["A:Intellect|Willpower"]),
      p("Du suchst fieberhaft und seufzt erleichtert, als du das kleine Fabrial findest. Es mag einfach sein, hat für dich aber große Bedeutung. Der Edelstein im Drahtgehäuse leuchtet, geladen mit Sturmlicht."),
      q("a4w", "Woher hast du dieses Fabrial?", [
        o("Du hast deinem Mentor geholfen, es zu bauen.", ["I:Potential","S:Crafting:2"]),
        o("Du hast es aus einer Karawane geborgen, die ein Großsturm zerstört hatte.", ["I:Remembrance","S:Stealth:2"]),
        o("Jemand, den du respektierst, hat es dir für gute Arbeit geschenkt.", ["I:Justice","S:Leadership:2"]),
        o("Du hast es gestohlen.", ["I:Secrecy","S:Thievery:2"]),
        o("Du hast es beim Würfelspiel Breakneck gewonnen.", ["I:Freedom","S:Insight:2"]),
        o("Du hast es zu einem unglaublich guten Preis bekommen.", ["I:Truth","S:Persuasion:2"])
      ]),
      q("a4f", "Was bewirkt dieses Fabrial?", [
        o("Es ist ein rundes Fabrial, das die Hände wärmt, wenn man es hält.", ["P:Hunter","A:Willpower"]),
        o("Es ist ein Paar robuster Stiefel, die sich ohne Schnürsenkel schließen.", ["P:Warrior","A:Strength"]),
        o("Es ist eine Scheibe, die bei Druck wie eine Kerze leuchtet.", ["P:Envoy","A:Awareness"]),
        o("Es ist ein Schloss, das anzeigt, wenn daran herumgespielt wurde.", ["P:Agent","A:Speed"]),
        o("Es ist ein pfeilförmiges Fabrial, das zu den Docks von Thaylen City zeigt.", ["P:Leader","A:Presence"]),
        o("Es ist eine kleine Sturmuhr, die sich auf einen bestimmten Zeitpunkt herunterzählen lässt.", ["P:Scholar","A:Intellect"])
      ]),
      p("Du prüfst dein Fabrial auf Schäden, als ein speerschwingender feindlicher Soldat in rot-brauner Tabard auf dich trifft. Seine Augen weiten sich, als er das leuchtende Fabrial in deinen Händen sieht, und er greift danach!"),
      q("a4s", "Was tust du?", [
        o("Wegrennen und den Soldaten im Getümmel abhängen?", ["P:Agent","S:Agility:2"], [T("a4s1","Agility",10,"Beschreibe, wie du dich vom Soldaten löst und in der Nacht verschwindest.",[], "",[],"fail4")]),
        o("Den Soldaten anfunkeln oder bedrohen, damit er dich in Ruhe lässt?", ["P:Leader","S:Intimidation:2"], [T("a4s2","Intimidation",10,"Beschreibe, wie der Soldat zögert und dann geht.",[], "",[],"fail4")]),
        o("Mit dem Soldaten ringen?", ["P:Warrior","S:Athletics:2"], [T("a4s3","Athletics",10,"Beschreibe, wie du den Soldaten abwehrst.",[], "",[],"fail4")]),
        o("Ihn anflehen, dich in Ruhe zu lassen?", ["P:Envoy","S:Persuasion:2"], [T("a4s4","Persuasion",10,"Beschreibe, wie der Soldat Mitleid hat.",[], "",[],"fail4")])
      ]),
      p("**Bei Misserfolg** lies vor: Der Soldat reißt dir das Fabrial aus den Händen, flucht aber angewidert, als er merkt, dass es kein Beutel Sphären ist. Er zerrt am Edelstein und beschädigt den Rahmen, bevor er das Fabrial frustriert wegwirft und davonrennt."),
      fxc("a4e", [{e:"Kleines Fabrial"}]),
      p("Dieses einzigartige Fabrial erzeugt den oben beschriebenen einfachen Effekt. In gutem Zustand ist es für einen Artifabrian 30 Marks wert. Hast du die letzte Probe verpatzt, ist das Fabrial kaputt; mit Zugang zu einer Werkstatt lässt es sich durch eine Crafting-Probe gegen SG 15 reparieren."),
      E1
    ],

    /* ---------------- A5 Dokument ---------------- */
    A5: [
      fxc("a5x", ["A:Intellect|Awareness"]),
      p("Du nimmst den kleinen Zylinder aus Schweinsleder und suchst einen sicheren Platz dafür."),
      q("a5s", "Was tust du?", [
        o("Die Menge mit erhobenen Fäusten abwehren?", ["A:Strength","S:Athletics:2"], [T("a5s1","Athletics",10,"Beschreibe, wie du dich durch das Gedränge drückst.",["R:1"],"Einige feindliche Soldaten lösen sich vom Kampf und jagen dich. Du schüttelst sie schließlich ab, doch sie sammeln sich neu und fallen den Kholin-Karawanensoldaten in die Flanke.",[])]),
        o("Ihn in einen Stiefel stecken und durch den Tumult sprinten?", ["A:Speed","S:Agility:2"], [T("a5s2","Agility",10,"Beschreibe, wie du den Feinden voraus bleibst.",["R:1"],"Einige feindliche Soldaten lösen sich vom Kampf und jagen dich. Du schüttelst sie schließlich ab, doch sie sammeln sich neu und fallen den Kholin-Karawanensoldaten in die Flanke.",[])]),
        o("Im Chaos ein Versteck für den Zylinder finden?", ["A:Awareness","S:Perception:2"], [T("a5s3","Perception",10,"Beschreibe das Versteck, das du findest.",["R:1"],"Einige feindliche Soldaten lösen sich vom Kampf und jagen dich. Du schüttelst sie schließlich ab, doch sie sammeln sich neu und fallen den Kholin-Karawanensoldaten in die Flanke.",[])])
      ]),
      q("a5i", "Was enthält dieses Dokument?", [
        o("Die Standorte von Informanten in einem der Kriegslager.", ["I:Truth","P:Agent"]),
        o("Geschäftsgeheimnisse, die einem Händler in einem der Kriegslager übergeben werden müssen.", ["I:Secrecy","P:Envoy"]),
        o("Späherberichte über Banditenaktivität in den Unclaimed Hills, die den Kholin-Patrouillen in den Kriegslagern übergeben werden müssen.", ["I:Protection","P:Hunter"]),
        o("Ausbildungs- und Konfliktberichte deines Citylords an einen Großprinz in einem der Kriegslager.", ["I:Tenacity","P:Leader"]),
        o("Der letzte Brief eines kranken Elternteils an einen Soldaten, mit dem du ausgebildet wurdest. Du findest ihn in einem der Kriegslager.", ["I:Remembrance","P:Warrior"]),
        o("Baupläne für eine neue Kriegsmaschine, die einem Ingenieur in einem der Kriegslager übergeben werden müssen.", ["I:SelfMastery","P:Scholar"])
      ]),
      q("a5g", "Willst du dein Abkommen einhalten oder dein Wissen ausnutzen?", [
        o("Ich erfülle meine Pflicht.", ["I:Justice",{g:"„Ich überbringe das Dokument, das ich trage, wie von mir verlangt.“"},{e:"Schweinsleder-Zylinder mit Dokument"}]),
        o("Ich nutze diese Gelegenheit.", ["I:Potential",{g:"„Ich erziele den besten Preis für das Dokument, das ich trage.“"},{e:"Schweinsleder-Zylinder mit Dokument"}])
      ]),
      E1
    ],

    /* ---------------- A6 Verbandskasten ---------------- */
    A6: [
      fxc("a6x", ["A:Intellect|Presence"]),
      p("Du öffnest den Verbandskasten und überfliegst ihn, um deine Vorräte durchzugehen."),
      q("a6k", "Woraus besteht dein Kasten?", [
        o("Anatomische Zeichnungen und medizinische Texte.", ["P:Scholar","S:Medicine:1"]),
        o("Kräuter und Umschläge.", ["P:Scholar","P:Hunter","S:Survival:1"]),
        o("Skalpelle, Zangen und Nähnadeln.", ["P:Scholar","P:Leader","S:Discipline:1"]),
        o("Tinkturen zum Betäuben und Desinfizieren.", ["P:Scholar","P:Agent","S:Thievery:1"])
      ]),
      q("a6b", "Als Chirurg, Arzt oder Apotheker – wofür bist du am bekanntesten?", [
        o("Umfassendes Wissen über medizinische Verfahren.", ["A:Intellect"]),
        o("Professionalität und Besonnenheit.", ["A:Willpower"]),
        o("Die verblüffende Fähigkeit, bei unvollständigen Informationen zu diagnostizieren.", ["A:Awareness"]),
        o("Ein unglaublicher Umgang mit Patienten.", ["A:Presence"])
      ]),
      q("a6d", "Nun hast du deinen Kasten. Wohin geht es?", [
        o("Zu den gefallenen Kholin-Karawanensoldaten im Osten.", ["I:Tenacity","S:Athletics:1"], [T("a6d1","Athletics",10,"Beschreibe, wie du medizinische Hilfe leistest.",["R:2"],"Beschreibe, wie und warum du nicht helfen kannst.",[])]),
        o("Zu den gefallenen Zivilisten, die von den Pfeilen aus dem Westen getroffen wurden.", ["I:Protection","S:Agility:1"], [T("a6d2","Agility",10,"Beschreibe, wie du den Pfeilsalven ausweichst und Verletzte in Sicherheit ziehst.",["R:2"],"Beschreibe, wie dich das Kampfgetümmel daran hindert, alle zu retten.",[])]),
        o("Mehr Verbandsmaterial aus der Karawane holen.", ["I:SelfMastery","S:Deduction:1"], [T("a6d3","Deduction",10,"Du sprintest zu den Wagen und versteckst dich hinter den Chulle, die sich in ihre Schutzpanzer zurückgezogen haben. Du wühlst in den Säcken und findest schwaches Antiseptikum.",[{e:"Antiseptikum (schwach, 5 Dosen)"}],"Du durchsuchst die Wagen, findest aber nichts Brauchbares.",[])]),
        o("Die Umstehenden organisieren, damit sie die Verwundeten in den Schutz der Wagen bringen.", ["I:Freedom","S:Leadership:1"], [T("a6d4","Leadership",10,"Beschreibe, wie du die Nichtkämpfer um dich organisierst.",["R:2"],"Du sammelst eine kleine Gruppe Nichtkämpfer um dich, doch die Kämpfe sind zu heftig, um an einem Ort zu bleiben.",[]),fxc("a6e",[{e:"Chirurgisches Besteck"}])])
      ]),
      E1
    ],

    /* ---------------- B: Nach den Gefährten sehen ---------------- */
    B: [
      p("Einige Händler, die sich der Karawane erst gestern des Schutzes wegen angeschlossen haben, liegen am Boden festgenagelt, die Körper von Pfeilen durchlöchert – Pfeilen mit braun-roten Federn."),
      q("b0", "Erkennst du die Farben der Pfeile?", [
        o("Ja.", [{x:"Alethi"}], null, "Das sind die Farben von Großprinz Thanadal. Thanadal ist ein Rivale von Hellherr Adolin, dem Besitzer eurer Karawane."),
        o("Nein.", [{x:"Andere Kultur (siehe Anhang C)"}])
      ]),
      p("Einst kostbare Pakete liegen verstreut, ihr Inhalt über den Boden verschüttet. Eine der Händlerinnen, eine Thaylen-Frau, liegt auf der Seite und hustet Blut auf ihr leuchtend orangefarbenes Kleid. „Helft mir …“, sagt sie verzweifelt, Blut rinnt aus ihrem Mundwinkel. Violette Fearsprengsel-Kügelchen winden sich um sie und den Pfeil in ihrem Rücken. Bevor du handeln kannst, ruft eine Stimme vom Kamm: „Bogenschützen, bereit!“"),
      q("b1", "Was tust du?", [
        o("Der Frau helfen?", [], [ref("B1")], null, "B1"),
        o("Greifen, was am Boden liegt, und rennen, bevor du das nächste Ziel bist?", [], [ref("B2")], null, "B2"),
        o("Versuchen, die Schluchtwand hinaufzuklettern, um die Bogenschützen zu umgehen?", [], [ref("B3")], null, "B3")
      ])
    ],

    B1: [
      fxc("b1x", ["A:Awareness|Intellect"]),
      p("Du eilst an die Seite der Frau und versuchst zu helfen."),
      q("b1a", "Was tust du?", [
        o("Ihre Wunden versorgen?", ["I:Protection","S:Medicine:2"], [
          T("b1a1","Medicine",10,"Du ziehst die Frau in Deckung und versorgst ihre Wunde so schnell und effizient wie möglich unter dem Hagel feindlichen Feuers. Sie sieht aus, als überlebe sie, verliert aber rasch das Bewusstsein.",[],"Die Wunde ist schwer. Du bietest jedes Quäntchen deines Könnens auf, doch es reicht nicht. Die Frau wird bald sterben.",[])
        ]),
        o("Dich zu ihr setzen und ihre letzten Augenblicke mit ihr verbringen?", ["I:Remembrance","S:Leadership:2"], [
          T("b1a2","Leadership",10,"Die Frau beruhigt sich, sieht zu dir auf und lächelt. In ihren Augen siehst du Dankbarkeit.",[],"Die Frau windet sich und versucht aufzustehen, fällt dann erschöpft zurück. Sie wird bald sterben.",[])
        ])
      ]),
      p("Sie bewegt die Lippen, als wolle sie sprechen, doch die Erschöpfung übermannt sie. Sie drückt dir etwas in die Hand, bevor sie die Augen schließt."),
      q("b1i", "Was ist es?", [
        o("Ein Wetzstein.", ["P:Warrior","R:2",{e:"Wetzstein"}]),
        o("Ein kleines Notizbuch.", ["P:Scholar","R:2",{e:"Kleines Notizbuch"}], [
          q("b1n", "Worum geht es in den Notizen?", [
            o("Alethi-Adelsfamilien", []), o("Azish-Recht", []), o("Herdazianische Rezepte", []), o("Naturgeschichte", []), o("Vorinismus", [])
          ])
        ]),
        o("Eine Medaille für Tapferkeit mit Rang und Abzeichen.", ["P:Leader","R:1",{e:"Tapferkeitsmedaille"}], [
          q("b1m", "Aus welchem Heer stammt diese Medaille?", [
            o("Kholin, ein Heer, bekannt für Disziplin und Wirksamkeit.", []),
            o("Thanadal, ein Heer, bekannt für Stärke und Taktik.", []),
            o("Roion, ein kleines Heer mit gut ausgebildeten Bogenschützen.", []),
            o("Sadeas, ein brutales Heer voller Intrigen und Ungleichheit.", []),
            o("Sebarial, ein gut versorgtes Heer mit unvergleichlicher Logistik.", [])
          ])
        ]),
        o("Ein Glasfläschchen mit einer einzigen Dosis schwachem Gift. Um das Fläschchen ist ein Papierstreifen mit Schrift gewickelt.", ["P:Hunter",{e:"Fläschchen mit schwachem Gift"}], [
          q("b1p", "Liest du die Frauenschrift der Alethi, oder trägt das Papier ein Glyphenpaar?", [
            o("Frauenschrift.", [{x:"Literature"}], null, "Auf dem Papier steht ein einziger Name: „Bettani“. (Bettani ist eine Schreiberin im Kholin-Kriegslager auf den Zerbrochenen Ebenen und kommt in Kapitel 2 von Stonewalkers vor.)"),
            o("Glyphen.", [{x:"Stormwardens"}], null, "Das Glyphenpaar lautet „khokh“ und „linil“ und hat die Form von Büchern. Es kann „Kholin-Bibliothek“ oder „Kholin-Bibliothekar“ bedeuten.")
          ])
        ]),
        o("Ein fein gefertigter Spanreed.", ["P:Envoy",{e:"Spanreed"}], [
          q("b1s", "Welche Art Organisation hat deiner Meinung nach den zweiten Spanreed des Paares?", [
            o("Kriminelle", []), o("Händler", []), o("Adel", []), o("Soldaten", [])
          ])
        ]),
        o("Ein voll aufgeladener Topas-Broam im Wert von 20 Marks.", ["P:Agent",{e:"Topas-Broam (20 Marks)"}])
      ]),
      ref("B4")
    ],

    B2: [
      fxc("b2x", ["A:Speed|Willpower"]),
      p("Du hastest zu den verstreuten Paketen und schnappst dir geschickt eines. Ducken und Ausweichen bringen dich mit deiner Beute zurück in Deckung. Während Pfeile über dich hinwegfliegen, schaust du rasch in das Paket."),
      q("b2i", "Was enthält es?", [
        o("Einen verzierten Zinnbecher mit einem seltsamen Siegel.", ["P:Agent",{e:"Verzierter Zinnbecher"}]),
        o("Ein ledergebundenes, fest verschlossenes Buch.", ["P:Scholar",{e:"Ledergebundenes Buch"}]),
        o("Ein Saiteninstrument aus edlem Holz.", ["P:Envoy",{e:"Saiteninstrument"}]),
        o("Ein Axthund-Halsband und eine Leine aus feinstem Schweinsleder.", ["P:Hunter",{e:"Axthund-Halsband mit Leine"}])
      ]),
      q("b2a", "Was tust du?", [
        o("Das Paket unter deinen Sachen verbergen?", ["S:Thievery:1"], [
          T("b2a1","Thievery",10,"Du versteckst das Paket gerade, als zwei Zivilisten der Karawane neben dir Deckung suchen. Sie sehen verängstigt aus.",["R:1"],"Zwei Zivilisten der Karawane suchen mit dir Deckung, und einer sieht dich angewidert an und mustert dein gestohlenes Gut.",[])
        ]),
        o("Die Deckung verlassen und ein zweites Paket holen?", ["S:Agility:1"], [
          T("b2a2","Agility",10,"Beschreibe, wie du schnell oder behutsam ein weiteres Paket birgst. Was enthält es?",[],"Die Pfeile fallen mit Wut, und du musst umkehren und Deckung suchen, bevor du an die verstreuten Pakete kommst.",["R:-1"]),
          q("b2z", "Was enthält das zweite Paket? (nur bei Erfolg)", [
            o("Einen großen Klumpen hellen, glänzenden Metalls, sorgsam in Stoff gewickelt.", ["P:Scholar",{e:"Klumpen hellen Metalls"}]),
            o("Den Stabkopf eines Feuerer, per Seelengießen in Kristall verwandelt.", ["P:Envoy",{e:"Feuerer-Stabkopf aus Kristall"}]),
            o("Einen Sack Ridgebark, eine Medizin.", ["P:Scholar",{e:"Sack Ridgebark"}]),
            o("Eine Flasche Mudbeer.", ["P:Envoy",{e:"Flasche Mudbeer"}])
          ])
        ])
      ]),
      p("Du suchst Schutz vor dem Pfeilhagel, und mehrere Zivilisten drängen sich hinter dich – und bringen damit alle in Gefahr –, während sich schwarze Kreuze aus Anxietysprengsel um euch winden."),
      q("b2b", "Was tust du?", [
        o("Sie mit Galgenhumor beruhigen und aufheitern?", ["I:Secrecy","S:Persuasion:1"], [
          T("b2b1","Persuasion",10,"Beschreibe, wie du genau das Richtige sagst.",["R:1"],"Die Zivilisten starren dich ausdruckslos an, dann schlägt einer vor, alle sollten einfach die Köpfe unten halten.",["R:-1"])
        ]),
        o("Befehle bellen und sie in Reih und Glied bringen?", ["I:SelfMastery","S:Intimidation:1"], [
          T("b2b2","Intimidation",10,"Die Zivilisten werden still und hören zu, bleiben geordnet und außer Gefahr.",["R:1"],"Einer der Zivilisten brüllt zurück, dann schlägt ein verirrter Pfeil in ihn ein. Die anderen Zivilisten fliehen in die Nacht.",["R:-1"])
        ]),
        o("Ihnen die beste Deckung überlassen und dich selbst verwundbarer machen?", ["I:Protection","S:Discipline:1"], [
          T("b2b3","Discipline",10,"Beschreibe, wie du die kauernden Zivilisten schützt. Sie sehen dich voller Ehrfurcht und Dankbarkeit an.",["R:1"],"Du bleibst einige Augenblicke ungeschützt, musst dich aber in Deckung zurückziehen. Die Zivilisten heißen dich willkommen, und alle quetschen sich unbequem zusammen.",["R:-1"])
        ])
      ]),
      ref("B4")
    ],

    B3: [
      fxc("b3x", ["A:Strength|Speed"]),
      p("Du klammerst dich an die fast senkrechten Wände der Schlucht und entgehst den scharfen Augen der Bogenschützen über dir. Du erreichst den Kamm und rutschst zu einem Felsvorsprung. Von deinem Aussichtspunkt siehst du Bogenschützen, die in die Schlucht zielen, die Pfeile angelegt. „Wartet auf Nachzügler, Männer“, murmelt der Befehlshaber leise seinen Truppen zu. „Holt sie einzeln runter.“"),
      q("b3a", "Was tust du zwischen den Pfeilsalven?", [
        o("Nach Wertsachen zum Einstecken suchen?", ["P:Agent","A:Awareness",{m:"1W6 Marks"}]),
        o("Ein Glyphenschutzzeichen für den Allmächtigen in den Staub ritzen, die Passions anrufen oder eine andere religiöse Geste machen?", ["P:Envoy","A:Willpower",{x:"Gewählte Religion"}]),
        o("Nach weiteren Feinden suchen, die du aus dem Kampf nehmen kannst?", ["P:Hunter","A:Speed",{g:"„Ich räche die Gefallenen unserer Karawane.“"}]),
        o("Eine Gruppe Soldaten suchen, der du dich anschließt?", ["P:Warrior","A:Strength",{g:"„Ich diene dem Kholin-Heer.“"}]),
        o("Eine Gruppe Soldaten suchen, die du führen kannst?", ["P:Leader","A:Presence",{g:"„Ich führe die Überlebenden sicher zu den Kriegslagern.“"}]),
        o("Die Lage des Hinterhalts einschätzen und die Taktik zu durchschauen versuchen?", ["P:Scholar","A:Intellect","R:1",{g:"„Ich enthülle, wer diesen Hinterhalt geplant hat.“"}])
      ]),
      q("b3z", "Was tust du?", [
        o("Einen behelfsmäßigen Nahkampfwaffe improvisieren, dann die Bogenschützen anspringen und im Nahkampf ausschalten?", ["I:Justice","S:"+WAFF+":2"], [
          T("b3z1", WAFF.replace("|"," oder "), 10, "Beschreibe, wie du die Bogenschützen aufhältst.", ["R:2"], "Zwei Bogenschützen sehen dich und drehen sich zu dir. Du musst dich zurückziehen, während Pfeile auf dich zufliegen.", [])
        ]),
        o("Den Karawanenwachen Zeit verschaffen, indem du einen Stein weit von dir wirfst, in der Hoffnung, dass die Schützen auf das Geräusch feuern?", ["I:Secrecy","S:Deception:2"], [
          T("b3z2","Deception",10,"Beschreibe, wie du die Ablenkung nutzt, um einige Schützen zum Rückzug zu zwingen.",["R:2"],"Zwei Bogenschützen sehen dich und drehen sich zu dir. Du musst dich zurückziehen, während Pfeile auf dich zufliegen.",[])
        ]),
        o("Versteckt bleiben, bis sich eine bessere Gelegenheit bietet?", ["I:Potential","S:Stealth:2"], [
          T("b3z3","Stealth",10,"Zwei Kholin-Karawanensoldaten winken dir und geben zu verstehen, dass sie gleichzeitig angreifen wollen.",[],"Zwei Bogenschützen sehen dich und drehen sich zu dir. Du musst dich zurückziehen, während Pfeile auf dich zufliegen.",[]),
          q("b3s", "Was tust du? (nur bei Erfolg)", [
            o("Die Schützen mit Steinen bewerfen, während die Soldaten angreifen?", ["I:Tenacity","R:2"], null, "Die Soldaten stürzen in die Schützen und säen Chaos und Verwirrung. Ein Schütze dreht sich zum Angriff um, doch du erledigst ihn und rettest deinem Verbündeten das Leben. Nur wenige Schützen schaffen es noch, wie geplant in die Schlucht zu schießen."),
            o("Dich in Sicherheit zurückziehen?", [], null, "Die Soldaten stürmen in die Schützen, doch einer von ihnen fällt sofort, und der andere zieht sich zurück.")
          ])
        ]),
        fxc("b3e", [])
      ]),
      E1
    ],

    B4: [
      q("b4", "Auf dem Weg zur Lagermitte: Was tust du?", [
        o("Ein Wagenstück oder eine Kiste als behelfsmäßigen Schild bergen?", ["P:Scholar","A:Strength"]),
        o("Dich vorsichtig und leise von Deckung zu Deckung bewegen und möglichst nicht auffallen?", ["P:Hunter","A:Speed"]),
        o("Den Kampfrufen der Angreifer lauschen und den sichersten Weg ableiten?", ["P:Agent","A:Intellect"]),
        o("Eine Gruppe Überlebender um dich sammeln und sie in Sicherheit geleiten?", ["P:Leader","A:Presence"]),
        o("Jedem, der dumm genug ist, dir in den Weg zu kommen, verdammte rechtschaffene Furcht einjagen?", ["P:Warrior","A:Willpower"]),
        o("Die Kholin-Karawanensoldaten und die Bewegungen der Zivilisten beobachten und die richtigen Gelegenheiten finden, durch Linien und Gefechte zu schlüpfen?", ["P:Envoy","A:Awareness"])
      ]),
      E1
    ],

    /* ---------------- C: In den Kampf ---------------- */
    C: [
      p("Du greifst, was nach einer Kampfwaffe aussieht, und eilst den bedrängten Kholin-Karawanensoldaten zu Hilfe – nur um die meisten aufgespießt am Ende eines Speers zu finden. Die feindlichen Soldaten rücken im Gleichschritt auf deine Stellung vor, Schilde und Speere bereit. Du stehst da, deine behelfsmäßige Waffe in der Hand, eine einzelne Person, die einer ganzen Truppe trotzt. Rote Anticipationsprengsel strömen um dich herum und wehen im Wind."),
      q("c0", "Was tust du?", [
        o("Dich den anrückenden Soldaten stellen?", ["I:Tenacity","I:Protection"], [ref("C1")], null, "C1"),
        o("In die Schatten zurückweichen und hoffen, dass die Speerinfanterie dich im Getümmel nicht entdeckt?", [], [ref("C2")], null, "C2"),
        o("Deine Waffe fallen lassen und dich zur Lagermitte zurückziehen?", [], [ref("C3")], null, "C3")
      ])
    ],

    C1: [
      fxc("c1x", ["A:Strength|Speed"]),
      p("Mit einem der langen Stöcke, mit denen die Chull-Treiber die gutmütigen Lasttiere vorantreiben, hältst du die Stellung."),
      q("c1a", "Was tust du?", [
        o("Die Kholin-Karawanensoldaten zum Kampf antreiben?", ["I:Tenacity","S:Leadership:1"], [
          T("c1a1","Leadership",10,"Beschreibe, wie du die Verteidiger sammelst.",["R:2","A:Presence"],"Deine Verteidigungslinie bricht, und Angreifer strömen in eure wankenden Reihen.",["R:-1","A:-Strength"])
        ]),
        o("Hinter deine Kameraden treten und mit dem peitschenartigen Stock die Feindspeere abschlagen?", ["I:Potential","S:Intimidation:1"], [
          T("c1a2","Intimidation",10,"Die Angreifer sind genug abgelenkt, dass deine Kameraden ein paar beeindruckende Treffer landen, doch die Angreifer rücken weiter vor.",["R:2","A:Willpower"],"Deine Aktion wird ignoriert, und die Angreifer setzen ihr grausames Werk fort und schneiden in deine Kameraden.",["R:-1","A:-Willpower"])
        ])
      ]),
      p("Trotz deiner tapferen Anstrengungen gewinnen die feindlichen Soldaten Boden und geben kaum welchen ab. Du kannst dir die Waffe eines gefallenen Verbündeten nehmen."),
      q("c1w", "Was für eine Waffe hast du?", [
        o("Dolch", ["P:Agent","A:Intellect",{e:"Dolch"}]),
        o("Kurzbogen", ["P:Hunter","A:Awareness",{e:"Kurzbogen"}]),
        o("Kurzspeer", ["P:Warrior","A:Willpower",{e:"Kurzspeer"}], [
          p("In Alethkar ist ein Speer meist eine Waffe der nicht adligen Dunkelaugen."),
          q("c1c3", "Bist du …", [ o("Alethi?", [{x:"Alethi"}]), o("Fremd?", [{x:"Andere Kultur (siehe Anhang C)"}]) ])
        ]),
        o("Seitenschwert", ["P:Leader","A:Presence",{e:"Seitenschwert"}], [
          p("In Alethkar ist ein Seitenschwert meist eine Waffe adliger Hellaugen."),
          q("c1c4", "Bist du …", [ o("Alethi?", [{x:"Alethi"}]), o("Fremd?", [{x:"Andere Kultur (siehe Anhang C)"}]) ])
        ])
      ]),
      q("c1d", "Was tust du?", [
        o("So lange die Stellung halten wie möglich und die Langsameren und weniger Geübten zuerst fliehen lassen?", ["P:Warrior","I:Tenacity","S:Discipline:1"]),
        o("Einen geordneten Rückzug organisieren und Strauchelnden zu Hilfe springen?", ["P:Leader","I:Protection","S:"+WAFF+":1"]),
        o("Aus den Reihen ausbrechen und rennen, sobald du eine Gelegenheit siehst?", ["P:Agent","P:Hunter","S:Insight:1"])
      ]),
      p("Du löst dich vom Kampf und bewegst dich zur Lagermitte."),
      E1
    ],

    C2: [
      fxc("c2x", ["A:Speed|Awareness","I:Secrecy","I:Potential","P:Agent","R:1","S:Stealth:1"]),
      p("Du beschließt, weniger zu riskieren, um mehr zu gewinnen, verschmilzt mit den Schatten und wartest auf deinen Moment, aus dem Dunkel zuzuschlagen. Die feindlichen Soldaten drängen die Kholin-Karawanensoldaten weiter zurück, und nun, da sie an deinem Versteck vorbei sind, kehren sie dir den Rücken zu."),
      q("c2a", "Was tust du?", [
        o("Die ahnungslosen Angreifer mit deiner improvisierten Waffe überfallen?", ["P:Warrior","S:"+WAFF+":1"], [
          T("c2a1", WAFF.replace("|"," oder "), 10, "Beschreibe, wie dein Angriff sie überrascht.", ["R:2","A:Speed"], "Die Angreifer reagieren überraschend schnell und zwingen dich zum Rückzug, bevor du Schaden anrichtest.", [])
        ]),
        o("Ihre Aufmerksamkeit auf dich ziehen, damit die Kholin-Karawanensoldaten sich sammeln?", ["P:Envoy","I:Protection","S:Intimidation:1"], [
          T("c2a2","Intimidation",10,"Die Angreifer sind genug abgelenkt, dass die Kholin-Karawanensoldaten ein paar beeindruckende Treffer landen, doch die Angreifer rücken weiter vor.",["R:2","A:Willpower"],"Deine Aktion wird ignoriert, und die Angreifer setzen ihr grausames Werk fort und schneiden in die Kholin-Karawanensoldaten.",["A:-Willpower"])
        ]),
        o("Einen Weg finden, einen nahen Wagen in den Rücken der Angreifer rollen zu lassen?", ["P:Scholar","I:Potential","S:Crafting:1"], [
          T("c2a3","Crafting",10,"Der Wagen rumpelt einen kurzen Hang hinunter, prallt in die Angreifer und zerstreut sie für einige Augenblicke. Die Kholin-Karawanensoldaten sammeln sich und bewegen sich in Sicherheit.",["R:2","A:Intellect"],"Der Wagen rumpelt einige Fuß voran, trifft auf eine Senke und dreht sich wild. Die Angreifer weichen schnell aus und schicken eine kleine Gruppe, um dich zu verjagen.",["A:-Willpower"])
        ])
      ]),
      p("Der Kampf läuft für die Kholin-Karawanensoldaten nicht gut, und du wirst zur Lagermitte getrieben, wo sich ein letztes Gefecht formt."),
      E1
    ],

    C3: [
      p("Auch wenn es dich schmerzt, Menschen unter feindlichen Speeren fallen zu sehen: Dein Selbsterhaltungstrieb überwiegt jede tollkühne Idee eines glorreichen Untergangs. Du kehrst um und fliehst zum Kommandopavillon in der Lagermitte. Rote und weiße Schamsprengsel schweben wie Blütenblätter in deinem Kielwasser zu Boden."),
      ende("Weiter mit D (gemeinsame Szene).")
    ],

    /* ---------------- D: Brightlady Ralanat finden (Gruppenszene) ---------------- */
    D: [
      p("Alle Spieler dieser Szene entscheiden als Gruppe und lösen die Szene gemeinsam auf. Bei Entscheidungen ohne Probe erhalten alle SC dieselben Vorteile auf dem Charakterbogen oder dem Tracking-Bogen. Verlangt eine Entscheidung eine Probe, würfeln alle SC. Gelingt sie auch nur einem, geht die Geschichte weiter, als wäre sie allen gelungen – aber nur die SC, die die Probe bestanden haben, erhalten die Vorteile des Erfolgs. SC, die scheitern, tragen nichts ein."),
      vl("Die Lagermitte ist im Chaos. Soldaten in Kholin-Blau rennen nach Osten, wo die Feinde zuerst die Verteidigung der Karawane durchbrochen haben. Andere Nichtkämpfer rennen wirr zwischen den Zelten, um zu entkommen. Im Tumult fragt niemand, was du in der Nähe von Hellherrin Ralanats Kommandopavillon zu suchen hast.\n\nZwei Menschen – eine Frau und ein Mann – fallen auf, weil sie gegen den Strom der fliehenden Masse gehen. Die Frau mit dem langen weißen Haar ist Hellherrin Ralanat; ihre Safehand ist vom linken Ärmel ihres lavendelfarbenen Havah-Kleids bedeckt. Der Mann ist ihr Gehilfe, ein weiterer Alethi namens Zinden. Sie betreten den Kommandopavillon, wühlen herum und bewegen sich verschwörerisch. Sie besprechen ihre Flucht."),
      npc("ralanat"), npc("zinden"),
      q("d0", "Was tust du?", [
        o("Dich schnell und leise nähern, um sie besser zu hören?", ["P:Hunter","I:Truth"], [ref("D1")], null, "D1"),
        o("Das Zelt betreten und Hellherrin Ralanat des Verrats an den Kholins bezichtigen?", ["I:Truth"], [ref("D2")], null, "D2"),
        o("Das Zelt betreten und Hellherrin Ralanat deine Hilfe anbieten?", ["P:Agent"], [ref("D3")], null, "D3"),
        o("Warten und Hellherrin Ralanat aus der Entfernung folgen, um diesem Hinterhalt zu entkommen?", ["P:Hunter"], [ref("D4")], null, "D4")
      ])
    ],

    D1: [
      fxc("d1x", ["S:Stealth:1"]),
      T("d1t","Stealth",10,"Du hörst Folgendes mit: „Zinden, sammle alle Brom ein“, zischt Hellherrin Ralanat. „Ich vernichte alles, was als Beweis gegen mich dienen könnte.“ – „Ja, Hellherrin“, kommt die Antwort. Die Sphären klirren, als sie in einen Beutel fallen, während etwas anderes im Feuer knistert. Brandgeruch und Asche wehen aus dem Zelt zu dir.\n\n„Dieser aufgeblasene Narr Adolin ist wirklich in den Crem getreten“, lacht Ralanat höhnisch. „Hellherr Resi wird Adolin die Demütigung heimzahlen, die er bei ihrem letzten Duell durch diesen Gecken erlitten hat! Es wird Adolin und seinen selbstgerechten Vater diese ganze verdammte Karawane kosten! Ashs Augen, ich wünschte, ich könnte dabei sein, wenn Adolin erfährt, dass seine kostbare Karawane zerstört wurde!“\n\n„Aber wir waren so vorsichtig, Hellherrin“, erwidert Zinden mit gespielter Ernsthaftigkeit. „Wir wussten nicht, dass diese Schlucht innerhalb von Thanadals Grenzen liegt.“ Sie lachen finster über ihren Verrat, bevor sie den Pavillon schwer beladen mit Beuteln verlassen und nach Norden gehen.",
        [], "In deiner Hast machst du ein kleines Geräusch und erstarrst.\n\n„Was war das, Hellherrin?“, fragt Zinden aus dem Zelt. „Sicher nichts“, antwortet sie hochmütig, aber vorsichtig, nun, da ihr Argwohn geweckt ist. „Unsere Truppen werden leiden“, sagt Zinden, seine Stimme verklingt leise. „Nicht mein Problem. Jeder Soldat, den dieser Trottel heute tötet, ist wie ein Schnitt in Kholin selbst“, flüstert Ralanat. „Dafür hat er bezahlt. Wir müssen schnell zum Nordrand!“\n\nDie beiden verlassen den Pavillon leise, jeder mit mehreren Beuteln. Du hast nicht alles gehört, aber genug, um zu wissen, dass etwas faul ist.", []),
      p("**Hellherrin Ralanat hat die Kholins verraten!**"),
      q("d1p", "Was hast du vor?", [
        o("Ihren Eidbruch den Kholins melden, sobald ihr ein Kriegslager erreicht?", ["P:Leader","I:Truth",{g:"„Ich melde Ralanat den Kholins.“"}]),
        o("Diese Information verkaufen, um eigene Ziele zu fördern?", ["P:Agent","I:Secrecy",{g:"„Ich finde einen Käufer für Ralanats Geheimnis.“"}])
      ]),
      q("d1n", "Was tust du jetzt?", [
        o("Dich nähern und Hellherrin Ralanat deine Hilfe anbieten?", ["P:Agent"], [ref("D3")], null, "D3"),
        o("Warten und Hellherrin Ralanat aus der Entfernung folgen?", ["P:Hunter"], [ref("D4")], null, "D4")
      ])
    ],

    D2: [
      fxc("d2x", ["A:Willpower|Presence"]),
      p("Du stürmst in den Pavillon und bezichtigst Hellherrin Ralanat des Verrats an den Kholins. Sie und Zinden halten inne und wenden sich dir zu. „Was meint Ihr damit?“, fragt Ralanat, ihre Safehand bedeckt schockiert ihren Mund. Als die Hand sinkt, lächelt sie warm. Ihre Augen aber bleiben kalt. „Ich weiß nicht, was Ihr gehört zu haben glaubt“, sinniert sie, „aber Verrat ist eine sehr ernste Anschuldigung. Niemand wird glauben, dass ich so etwas tun könnte. Ich bin doch das Musterbild einer loyalen Adligen“, sagt sie und klimpert spöttisch mit ihren hellen Augen. „Nicht wahr, Zinden?“ – „Ja, Hellherrin“, antwortet Zinden und setzt seine Arbeit fort – er packt mehr Brom in einen Beutel, als du je gesehen hast."),
      q("d2a", "Was tust du?", [
        o("Hellherrin Ralanat befehlen, sich in deinen Gewahrsam zu begeben?", ["P:Leader","I:Justice","A:Presence"]),
        o("Hellherrin Ralanat und ihren Gehilfen angreifen?", ["P:Warrior","I:Protection","A:Strength|Speed"]),
        o("Hellherrin Ralanat packen und zu den Kholin-Soldaten bringen?", ["P:Envoy","I:SelfMastery","A:Strength"])
      ]),
      p("Bevor du handeln kannst, aktiviert Zinden ein seltsames Fabrial, dessen Drähte unter den Teppich zu deinen Füßen laufen. Schmerz erfüllt deinen Körper, deine Muskeln verkrampfen. Als du dich erholst, sind Hellherrin Ralanat und Zinden entkommen – ein Riss in der Pavillonwand ist ihr wahrscheinlichster Ausgang."),
      q("d2b", "Was tust du?", [
        o("Nach belastenden Beweisen suchen, die sie zurückgelassen haben?", ["P:Agent","I:Secrecy","S:Perception:1"], [
          T("d2b1","Perception",10,"Du findest einen Schweinsleder-Kartenköcher, den Ralanat bei der Flucht fallen ließ. Er enthält Karten der Grenze zwischen Thanadal und Kholin, die die Gebiete der Großprinzen zeigen und beweisen, dass diese Schlucht eindeutig in Thanadals Einflusssphäre liegt.",["R:1",{e:"Schweinsleder-Kartenköcher mit Karten"}],"Hellherrin Ralanat und Zinden scheinen alles Interessante mitgenommen oder vernichtet zu haben.",[])
        ]),
        o("Ralanat und Zinden verfolgen?", ["P:Hunter","I:Justice","S:Athletics:1"], [
          T("d2b2","Athletics",10,"Du folgst Hellherrin Ralanat und Zinden bis zum Lagerrand und siehst, wie sie einer Gruppe Soldaten in Rot und Braun ein Zeichen gibt. Diese geleiten die beiden aus dem Kampfgebiet, außerhalb deiner Reichweite.",[],"Im nächtlichen Chaos verlierst du Hellherrin Ralanat und Zinden.",[]),
          q("d2f", "Erkennst du die Farben der Soldaten? (nur bei Erfolg)", [
            o("Ja.", [{x:"Alethi"},"R:2"], null, "Das sind die Farben von Großprinz Thanadal. Thanadal ist ein Rivale von Hellherr Adolin, dem Besitzer eurer Karawane."),
            o("Nein.", [{x:"Andere Kultur (siehe Anhang C)"},"R:2"])
          ])
        ])
      ]),
      ende("Alle Spieler sollten nun eine Szene abgeschlossen haben; weiter zu Teil 2 (S. 24). Sonst zurück zur Wahl in Teil 1.")
    ],

    D3: [
      fxc("d3x", ["A:Presence|Strength"]),
      p("„Nun denn … ich könnte ein paar starke Rücken gebrauchen“, sagt Hellherrin Ralanat und tippt mit dem Finger an ihre Lippe. „Zehn Marks im Voraus für Eure Dienste“, verkündet sie und reicht dir eine Sphäre und einige schwere Beutel, „und noch eine, wenn wir unser Ziel erreichen. Und jetzt beeilt Euch! Wir haben nicht viel Zeit!“"),
      fxc("d3m", [{m:"10 Marks"}]),
      q("d3a", "Was tust du?", [
        o("Hellherrin Ralanat ins Kampfgetümmel folgen?", ["P:Hunter","I:Potential","A:Speed","S:Agility:1"], [
          T("d3t1","Agility",10,"Mit deiner Last folgst du Ralanat und Zinden durch die wechselnden Linien. Als zwei Angreifer euch abfangen wollen, rufst du um Hilfe. Ralanat sieht dich mit kalten, grausamen Augen an und wendet sich ab, um deine Notlage für ihre Flucht zu nutzen.",[],"Du versuchst, hinterherzukommen, wirst aber nach und nach von Hellherrin Ralanat und Zinden getrennt.",[]),
          q("d3b", "Was tust du? (nur bei Erfolg)", [
            o("Die Soldaten angreifen?", ["P:Warrior","I:Tenacity","R:1","S:"+WAFF+":1"], null, "Beschreibe, wie du einen schnellen, wilden Kampf mit den beiden Soldaten führst."),
            o("Dich vor den Soldaten zurückziehen?", ["P:Agent","I:SelfMastery","R:1","S:Athletics:1"], null, "Beschreibe, wie du den Soldaten entgehst."),
            o("Ihnen deinen schwer beladenen Beutel überlassen?", ["P:Envoy","I:Freedom","S:Discipline:1","S:Insight:1"], null, "Du lässt den schweren Beutel fallen und rennst zurück in den wilden Kampf. Die beiden Soldaten verfolgen dich nicht – aber du erhältst nicht Hellherrin Ralanats schwer beladenen Beutel (siehe Ende dieses Abschnitts).")
          ])
        ]),
        o("Vorschlagen, dass ihr besser fahrt, wenn ihr euch trennt und später trefft?", ["P:Envoy","I:Potential","A:Presence","S:Persuasion:1"], [
          T("d3t2","Persuasion",10,"Hellherrin Ralanat nickt zustimmend, die Augen weit vor dem Gemetzel um sie. Sie ruft dir Anweisungen über den Lärm zu, doch du verstehst nur die Worte: „Findet mich in den Kriegslagern!“",["R:1",{g:"„Ich überbringe Hellherrin Ralanats Beutel.“"}],"Hellherrin Ralanat will deiner Einschätzung gerade widersprechen, als ihr ein Pfeil in die Brust schlägt. Sie bricht zusammen, und ein Pfeilhagel zwingt dich in Deckung. Als der Beschuss nachlässt, sind Ralanat und Zinden nirgends zu finden.",[])
        ])
      ]),
      fxc("d3e", [{e:"Hellherrin Ralanats schwer beladener Beutel"}]),
      p("Dieser Beutel enthält eine Auswahl an Büchern, darunter einen schweren, abgegriffenen Band mit vielen leeren Seiten, gebunden zwischen Deckeln aus Schweinsleder. (Hast du den Beutel abgegeben oder verloren, trägst du ihn nicht ein.)"),
      ende("Alle Spieler sollten nun eine Szene abgeschlossen haben; weiter zu Teil 2 (S. 24). Sonst zurück zur Wahl in Teil 1.")
    ],

    D4: [
      fxc("d4x", ["A:Speed|Intellect"]),
      p("Du wartest, bis Hellherrin Ralanat und Zinden auf ihre Flucht konzentriert sind, bevor du ihnen aus der Entfernung folgst. Das Paar windet sich zwischen den Zelten auf einem Umweg zum Nordrand der Schlucht. Ein direkterer Weg wäre schneller, doch sie meiden die überfülltesten Teile des Lagers. Selbst wenn sie auf Scharmützel stoßen, meiden die angreifenden Soldaten die Hellherrin und ihren Gefolgsmann und lassen sie unbehelligt vorbei. Irgendetwas an dieser ganzen Sache stinkt."),
      q("d4a", "Was tust du?", [
        o("So vorsichtig wie möglich folgen, von Deckung zu Deckung huschen und Konfrontation meiden?", ["P:Agent","I:Truth","I:Secrecy","S:Stealth:1"], [
          T("d4a1","Stealth",10,"Du folgst Hellherrin Ralanat und Zinden bis zum Lagerrand, wo Ralanat einer Gruppe feindlicher Soldaten ein Zeichen gibt. Diese sammeln sich um sie und bringen sie aus dem Kampfgebiet, außerhalb deiner Reichweite.",["R:1"],"Im nächtlichen Chaos verlierst du Hellherrin Ralanat und Zinden.",[])
        ]),
        o("Herausfinden, wo sie die Schlucht verlassen wollen, und dann deinen eigenen Weg dorthin finden?", ["P:Hunter","I:Potential","I:SelfMastery","S:Deduction:1"], [
          T("d4a2","Deduction",10,"Du suchst die Kämme der Schlucht ab und entdeckst einen wahrscheinlichen Fluchtpunkt. Als du ankommst, siehst du, wie Hellherrin Ralanat und Zinden sich mit einer Gruppe feindlicher Soldaten treffen. Diese geleiten die beiden außerhalb deiner Reichweite.",["R:1"],"Der Lärm der Schlacht drängt um dich, und du verlierst deine Beute.",[])
        ]),
        o("Die Jagd aufgeben und den verletzten Zivilisten helfen?", ["P:Scholar","I:Remembrance","I:Freedom","A:Intellect","S:Medicine:1"], [
          T("d4a3","Medicine",10,"Du lässt die Machenschaften der Hellaugen hinter dir und hilfst den Verwundeten.",["R:2"],"Du findest dich unter den Zivilisten wieder und versorgst Pfeil- und Speerwunden. Es ist lange, harte, erschöpfende Arbeit.",[])
        ])
      ]),
      p("Hellherrin Ralanat verhielt sich verdächtig."),
      q("d4b", "Was hast du vor?", [
        o("Ihr Verhalten für die Kholins untersuchen, sobald ihr die Zerbrochenen Ebenen erreicht?", ["P:Leader","I:Truth","S:Leadership:1",{g:"„Ich untersuche Ralanats Taten.“"}]),
        o("Diese Information verkaufen, um eigene Ziele zu fördern?", ["P:Agent","I:Secrecy","S:Insight:1",{g:"„Ich finde einen Käufer für Ralanats Geheimnis.“"}])
      ]),
      fxc("d4r", ["R:1"]),
      ende("Alle Spieler sollten nun eine Szene abgeschlossen haben; weiter zu Teil 2 (S. 24). Sonst zurück zur Wahl in Teil 1.")
    ]
  },

  npcs: {
    ralanat: {n:"Hellherrin Ralanat", img:"fs/ralanat", merk:"Hochmütig, stur, listig.", ziel:"Mit ihren Reichtümern aus der Schlucht entkommen und dafür sorgen, dass sie nicht mit dem Angriff in Verbindung gebracht wird.", aus:"Ralanat (RAHL-uh-naht; sie/ihr) ist eine große, würdevolle Alethi mit gelben Augen und kunstvoll geflochtenem weißem Haar.", b:["Ralanat gehört zum dritten Dahn der Alethi und ist damit eine Person von einiger Bedeutung unter dem Adel. Von ihren Eltern des zweiten Dahn erbte sie nichts, also hat Ralanat beschlossen, ihr Glück selbst zu machen. Sie befiehlt jedem unter ihr, als wäre er ihr persönlicher Diener. Ihre Safehand benutzt sie nie – und ihre Freehand täte sie es am liebsten auch nicht, hätte sie etwas zu sagen."]},
    zinden: {n:"Zinden", img:"", merk:"Pflichtbewusst, stoisch, starr.", ziel:"Den Interessen von Hellherrin Ralanat dienen und sie schützen.", aus:"Zinden (ZIN-dehn; er/ihm) ist ein älterer Alethi mit der typischen gebräunten Haut und schwarzem Haar im Pferdeschwanz. Er trägt schlichte, gut gemachte Kleidung. Als Angehöriger nur des zehnten Dahn meidet er alles Protzige. Seine hellvioletten Augen sind das einzige Zeichen, dass er ein Hellaugen ist.", b:["Zinden ist Hellherrin Ralanats persönlicher Gehilfe, auch wenn sie ihn eher wie einen Leibeigenen behandelt. Er mag mit Ralanats Taten nicht einverstanden sein, widerspricht ihr aber nie laut und führt ihre Befehle nach bestem Können aus."]}
  }
});
})();
