COS.abs("sl", "wogen", [
  { id: "progression", ico: "wogen/progression", t: "Progression", p: 229, b: [
    "Die Surge Progression lenkt Wachstum und Heilung lebender Dinge. Ihre zwei Haupteffekte sind Growth (das Pflanzen rasch sprießen und reifen lässt) und Regrowth (das Körper und Seele eines Charakters heilen kann).",
    {t:"talent", ico:"wogen/progression", n:"Progression-Surge", akt:"A2", vor:"Attribut: Awareness · Radiante Orden: {O:edgedancers} Edgedancer, {O:truthwatchers} Truthwatcher", b:[
      "Du flößt einem Lebewesen außer dir selbst in deiner Reichweite Leben ein; du brauchst eine freie Hand und musst das Ziel berühren.",
      "**Pflanzenwachstum.** Nimmst du eine lebende Pflanze (oder ihren Samen) mit Growth zum Ziel, gib 1 Investiture aus, damit sie rasch auf eine Größe deiner Wahl wächst. Diese darf weder die Surge-Größe für deine Ränge in Progression übersteigen (siehe die Tabelle „Surge-Skalierung“ zu Beginn dieses Kapitels) noch die normalen Grenzen der größten Pflanzen ihrer Art.",
      "**Regrowth bei Charakteren.** Nimmst du einen lebenden Charakter mit Regrowth zum Ziel, infundiere 1 oder mehr Investiture in ihn. Die Infusion verbraucht jede Runde 1 Investiture, und für die Dauer erhält der Charakter zu Beginn jedes seiner Züge Health in Höhe von 1W4 + deinem Progression-Modifikator zurück. Die Größe dieses Würfels steigt mit deinen Rängen in Progression: Bei 2 Rängen würfelst du 1W6 (statt 1W4) und so weiter."
    ]},
    {t:"h", x:"Progression nutzen"},
    {t:"h4", x:"Growth"},
    "Growth lässt sich auf viele kreative Arten nutzen. Du könntest einen Pfad über ein Hindernis wachsen lassen oder unauffällige Deckung schaffen. Du könntest die Line of Effect blockieren, Deckung oder schwieriges Gelände erschaffen oder Hindernisse zum Klettern errichten. Solche kreativen Anwendungen lösen du und deine SL gemeinsam auf.",
    {t:"h4", x:"Regrowth"},
    "Regrowth heilt, indem es die physische Gestalt des Ziels so verändert, dass sie besser zu seinem kognitiven und spirituellen Selbst passt. Die erzählerische Wirkung der Heilung hängt daher davon ab, wer der Charakter im Kern ist und wie er sich selbst sieht. Heilst du einen Charakter mit Progression, bestimmt er (nicht du), was wie geheilt wird – wahrscheinlich unbewusst.",
    {t:"h", x:"Progression-Talente"},
    "Die folgenden Talente, hier in alphabetischer Reihenfolge, gehören zum Talentbaum Progression der Pfade Edgedancer und Truthwatcher.",
    {t:"talent", n:"Explosive Growth", akt:"A2", vor:"Voraussetzung: Speak the First Ideal", fl:"Du lässt Pflanzen explosionsartig wachsen, die deine Feinde treffen und umschlingen.", b:[
      "Gib 1 Investiture aus, um Growth in einem Bereich bis zu der Größe zu nutzen, die du mit deinen Rängen in Progression beeinflussen kannst. Mache einen Progression-Angriff und vergleiche das Testergebnis mit der Physical-Verteidigung jedes Charakters deiner Wahl in diesem Bereich. Würfle 2W4 Schaden, wahlweise Impact- oder Keen-Schaden (je nachdem, was zu den gewachsenen Pflanzen passt). Die Größe der Schadenswürfel steigt mit deinen Rängen in Progression; bei 2 Rängen würfelst du 2W6 (statt 2W4) und so weiter.",
      "Du kannst {OPP} ausgeben, damit beliebig viele getroffene Ziele bis zum Ende deines nächsten Zugs Immobilized werden."
    ]},
    {t:"talent", n:"Extended Regrowth", akt:"PASSIV", vor:"Voraussetzung: Talent Swift Regeneration", fl:"Deine Regrowth-Infusionen verbrauchen Stormlight viel langsamer.", b:[
      "Wenn du Regrowth in einen Charakter infundierst, verbraucht die Infusion statt 1 Investiture pro Runde nur 1 Investiture pro so vielen Runden, wie du Ränge in Progression hast. Mit 3 Rängen in Progression verbrauchen diese Infusionen also nur alle 3 Runden Investiture."
    ]},
    {t:"talent", n:"Font of Life", akt:"PASSIV", vor:"Voraussetzung: Talent Extended Regrowth oder Reliable Progression", fl:"Du bist so mächtig geworden, dass Wachstum und Heilung mit unglaublicher Geschwindigkeit aus dir strömen.", b:[
      "Progression und ihre Talente kosten dich ein {A1} weniger."
    ]},
    {t:"talent", n:"From the Brink", akt:"A3", vor:"Voraussetzung: Progression 3+; Talent Extended Regrowth", fl:"Mit Regrowth ziehst du jemanden vom Rand des Todes zurück.", b:[
      "Gib 3 Investiture aus und berühre den Körper eines Charakters, der innerhalb der letzten Minute gestorben ist. Ist das Ziel willig, kehrt es Unconscious mit 0 Health ins Leben zurück."
    ]},
    {t:"talent", n:"Injury Regrowth", akt:"A2", vor:"Voraussetzung: Speak the First Ideal", fl:"Mit Regrowth heilst du Verletzungen rasch, auch dauerhafte und fehlende Körperteile.", b:[
      "Gib 2 Investiture aus, damit du oder ein williger Charakter, den du berührst, sich sofort von einer vorübergehenden Injury nach Wahl des Ziels erholt, oder 3 Investiture für eine dauerhafte Injury."
    ]},
    {t:"talent", n:"Overgrowth", akt:"PASSIV", vor:"Voraussetzung: Talent Explosive Growth", fl:"Du bringst Pflanzen dazu, über ihre normale Größe und Gestalt hinauszuwachsen.", b:[
      "Wenn du Growth in eine Pflanze infundierst, kannst du als Teil dieser Aktion einen Progression-Test gegen SG 15 machen. Bei Erfolg wächst die Pflanze über die normalen Grenzen ihrer Art hinaus, bis zur Surge-Größe für deine Ränge in Progression, und ihre aktuelle und maximale Health steigen um 2W4. Die Größe dieser Würfel steigt mit deinen Rängen in Progression; bei 2 Rängen würfelst du 2W6 (statt 2W4) und so weiter."
    ]},
    {t:"talent", n:"Reliable Progression", akt:"SPEZ", vor:"Voraussetzung: Progression 2+; Talent Overgrowth", fl:"Durch geschickte Kontrolle deines Stormlights werden dein Growth und Regrowth noch verlässlicher.", b:[
      "Würfelst du einen Würfel, dessen Größe mit deinen Rängen in Progression steigt (etwa bei den Talenten Explosive Growth, Overgrowth und Swift Regeneration), oder würfelt ein williger Charakter, um durch dein Regrowth Health zurückzuerhalten, und zeigt der Würfel weniger als deine Ränge in Progression, kannst du das Ergebnis auf deine Ränge in Progression ändern (keine Aktion nötig)."
    ]},
    {t:"talent", n:"Swift Regeneration", akt:"SPEZ", vor:"Voraussetzung: Progression 2+; Talent Injury Regrowth", fl:"Du heilst dich effizienter und machst jene, die du mit Regrowth infundierst, widerstandsfähiger gegen Verletzungen.", b:[
      "Wenn du Regenerate nutzt, kannst du statt der normalen Menge Health in Höhe von 1W6 + deinem Progression-Modifikator zurückerhalten. Die Größe dieses Würfels steigt mit deinen Rängen in Progression: Bei 3 Rängen würfelst du 1W8 (statt 1W6) und so weiter.",
      "Außerdem können du und jeder mit deinem Regrowth infundierte Charakter, solange du 1 oder mehr Investiture hast, deinen Progression-Modifikator zu Injury-Würfen addieren."
    ]},
    {t:"baum", n:"{W:progression} Talentbaum Progression", x:[
      ["A2","Injury Regrowth","Voraussetzung: Speak the First Ideal","Gib 2 Investiture aus, damit ein Ziel sich von einer vorübergehenden Injury erholt, oder 3 für eine dauerhafte."],
      ["A2","Explosive Growth","Voraussetzung: Speak the First Ideal","Gib 1 Investiture aus, um Pflanzen in einem Bereich explodieren zu lassen; Progression-Angriff gegen Physical gewählter Charaktere, 2W4 Impact- oder Keen-Schaden."],
      ["SPEZ","Swift Regeneration","Voraussetzung: Progression 2+; Injury Regrowth","Bei Regenerate erhältst du 1W6 + Progression-Modifikator Health zurück. Mit Investiture addieren du und deine Regrowth-Ziele deinen Progression-Modifikator zu Injury-Würfen."],
      ["PASSIV","Overgrowth","Voraussetzung: Explosive Growth","Infundierst du Growth in eine Pflanze, teste Progression (SG 15), um sie weit über die Grenzen ihrer Art wachsen zu lassen."],
      ["PASSIV","Extended Regrowth","Voraussetzung: Swift Regeneration","Regrowth-Infusionen verbrauchen nur 1 Investiture pro so vielen Runden, wie du Ränge in Progression hast."],
      ["SPEZ","Reliable Progression","Voraussetzung: Progression 2+; Overgrowth","Würfelst du einen Progression-Würfel, kannst du ihn auf deine Ränge in Progression anheben."],
      ["A3","From the Brink","Voraussetzung: Progression 3+; Extended Regrowth","Gib 3 Investiture aus, um einen willigen Charakter ins Leben zurückzuholen, der innerhalb der letzten Minute gestorben ist."],
      ["PASSIV","Font of Life","Voraussetzung: Extended Regrowth oder Reliable Progression","Progression und ihre Talente kosten ein {A1} weniger."]
    ]}
  ]},
  { id: "tension", ico: "wogen/tension", t: "Tension", p: 231, b: [
    "Die Surge Tension verändert die Starrheit von Objekten. So kannst du biegsame Materialien wie Stoff verstärken, bis sie fest und stark wie Stahl sind.",
    {t:"talent", ico:"wogen/tension", n:"Tension-Surge", akt:"A1", vor:"Attribut: Strength · Radiante Orden: {O:bondsmiths} Bondsmith, {O:stonewards} Stoneward", b:[
      "Gib 1 oder mehr Investiture aus, um ein weiches Objekt in deiner Reichweite zu infundieren; du brauchst eine freie Hand und musst das Ziel berühren. Die Infusion verbraucht jede Runde 1 Investiture, und für die Dauer wird das Objekt völlig starr.",
      "Das Objekt darf die Surge-Größe für deine Ränge in Tension nicht übersteigen (siehe die Tabelle „Surge-Skalierung“ zu Beginn dieses Kapitels).",
      "Wenn du diese Surge aktivierst, kannst du das weiche Material als Teil dieser Aktion zuerst grob formen, aufwendigeres Formen braucht aber mehr Zeit (siehe „Objekte und Waffen erschaffen“).",
      "Du kannst diese Surge nicht auf Charaktere anwenden, nicht auf Invested Objekte (wie Shardplate) und nicht auf Objekte, die mit Stormlight infundiert sind (wie infundierte Sphären oder Objekte unter dem Effekt von Surges).",
      "**Gehärtete Verteidigung (Hardened Defense).** Infundierst du ein weiches Material, das du oder ein williger Charakter trägt, kannst du die Physical-Verteidigung des Trägers um 2 erhöhen. Alternativ kannst du das Material vor dem Infundieren als Teil dieser Aktion um einen Charakter wickeln und ihm denselben Effekt geben. Die Physical-Verteidigung eines Charakters kann immer nur von einer Tension-Surge zugleich profitieren."
    ]},
    {t:"h", x:"Tension nutzen"},
    {t:"h4", x:"Objekte und Waffen erschaffen"},
    "Du kannst Stoff, Seil oder andere weiche Materialien in eine bestimmte Form bringen und sie dann mit Tension infundieren, damit sie vorübergehend zu einem brauchbaren Objekt erstarren. Beim Aktivieren der Surge kannst du das Material kurz formen, aufwendigeres Umformen braucht aber zusätzliche Zeit. Im Kampf erfordert das meist eine zusätzliche Aktion Interact (für mäßiges Umformen) oder Use a Skill (wenn deine Schöpfung so kunstvoll ist, dass ein Tension-Test nötig wird). Den SG dieses Tests legt die SL nach der Komplexität des Objekts fest.",
    "Nach Ermessen der SL kannst du mit Tension kreativ nahezu jedes feste Objekt passender Größe erschaffen. Du könntest zum Beispiel eine Plane zu einer Kiste formen und sie infundieren, um sie als Tritt zu nutzen. Du könntest ein Taschentuch in ein Schlüsselloch stopfen und es zu einem Schlüssel infundieren, der das Schloss öffnet. Ein Stück Seil könnte sogar als robuster Stab oder ähnliche Waffe dienen.",
    "Erschaffst du mit Tension vorübergehend eine Waffe, behandle sie als improvisierte, nicht besondere Waffe, aber ohne die Eigenschaft Fragile (siehe „Improvisierte Waffen“ in Kapitel 7).",
    {t:"h4", x:"Tension gegen Gegner"},
    "Unbeaufsichtigten Stoff zu formen ist einfach, deinen Gegner darin einzuwickeln oder etwas zu infundieren, das er bereits trägt, ist schwierig. Um ein Objekt zu infundieren, das ein unwilliges Ziel trägt oder das um es gewickelt ist, mache einen Tension-Test gegen die Physical-Verteidigung des Ziels. Bei einem Fehlschlag infundierst du das Objekt nicht und gibst für den Versuch keine Investiture aus. Bei Erfolg kann sich das Ziel für die Dauer kaum bewegen: Es wird Slowed und erhält einen Nachteil bei allen körperlichen Tests.",
    "Ein Charakter kann versuchen, ein Objekt zu biegen, das du mit Tension versteift hast. Dazu nutzt er Use a Skill für einen Athletics-Test gegen deine Tension. Gelingt er, endet die Infusion.",
    {t:"h", x:"Tension-Talente"},
    "Die folgenden Talente, hier in alphabetischer Reihenfolge, gehören zum Talentbaum Tension des Stoneward-Pfads.",
    {t:"talent", n:"Cloth Mastery", akt:"PASSIV", vor:"Voraussetzung: Tension 2+; Talent Rigged Weaponry", fl:"Infundierst du weiche Materialien mit Tension, verformen sie sich genau so, wie du es dir vorstellst.", b:[
      "Wenn du mit Tension ein Objekt oder eine Waffe erschaffst, kannst du es automatisch umformen, bevor es erstarrt, ohne zusätzliche Aktionen oder Zeit zu brauchen. Dabei formst du das weiche Material augenblicklich zu einem so aufwendigen, kunstvollen und komplexen Objekt, wie du willst. Du könntest zum Beispiel eine große Plane in einen Tisch oder Stuhl verwandeln, einen Umhang um seinen Träger zu einer funktionierenden Halbplattenrüstung formen, einen Enterhaken an einem Seil sich selbst an einem Vorsprung darüber festhaken lassen oder kunstvolle Formen und Bilder erschaffen."
    ]},
    {t:"talent", n:"Clothsmith", akt:"PASSIV", vor:"Voraussetzung: Talent Cloth Mastery oder Surface Tension", fl:"Die improvisierten Waffen und Rüstungen, die du mit Tension erschaffst, sind so mächtig, dass sie es mit Shardblades und Plate aufnehmen.", b:[
      "Wenn du Tension infundierst, um einem Charakter den Effekt Hardened Defense zu geben, steigt seine Physical-Verteidigung um 4 (statt um 2).",
      "Außerdem erhält eine Waffe, die du vorübergehend mit Tension erschaffst (siehe „Objekte und Waffen erschaffen“), einen zusätzlichen W4-Schadenswürfel (eine so erschaffene Axt verursacht etwa 1W6 + 1W4 Keen-Schaden). Die Größe dieses Würfels steigt mit deinen Rängen in Tension; bei 2 Rängen wird der zusätzliche Würfel ein W6 (statt W4) und so weiter."
    ]},
    {t:"talent", n:"Extended Tension", akt:"PASSIV", vor:"Voraussetzung: Talent Stormlight Reclamation", fl:"Deine Tension-Infusionen verbrauchen Stormlight viel langsamer.", b:[
      "Wenn du Tension in ein Objekt infundierst, verbraucht die Infusion statt 1 Investiture pro Runde nur 1 Investiture pro so vielen Runden, wie du Ränge in Tension hast. Mit 3 Rängen in Tension verbrauchen diese Infusionen also nur alle 3 Runden Investiture.",
      "Außerdem kannst du, solange du 1 oder mehr Investiture hast, Tension-Infusionen auf Objekten, die du hältst oder trägst, aufrechterhalten, ohne dass du oder die Infusion Investiture verbraucht."
    ]},
    {t:"talent", n:"Fine Control", akt:"A2", vor:"Voraussetzung: Talent Cloth Mastery", fl:"Sorgfältige Übung erlaubt dir, die Starrheit einzelner Teile eines Objekts gezielt zu verändern – feine Kontrolle, ähnlich der Bewegung von Muskeln und Sehnen.", b:[
      "Infundiere 1 oder mehr Investiture in ein unbeaufsichtigtes Objekt in Reichweite, dessen Größe du mit Tension beeinflussen kannst. Obwohl das infundierte Objekt kein Charakter ist, steigen für die Dauer seine aktuelle und maximale Health auf 5 × deine Ränge in Tension, und jede seiner Verteidigungen beträgt 10 + deinen Tension-Modifikator. Sinkt das infundierte Objekt auf 0 Health, endet die Infusion vorzeitig und das Objekt zerbricht.",
      "Viele Tension-Nutzer infundieren lange Stücke Stoff, Seil oder anderes biegsames Material, das sie steuern können, und vergrößern so ihre Reichweite. In jedem deiner Züge für die Dauer kannst du, während du einen Teil eines mit diesem Talent infundierten Objekts berührst, es bis zu 25 Fuß über Oberflächen (auch Decken) bewegen und damit mit Charakteren und anderen Objekten interagieren. Mit {FREI} kannst du ein infundiertes Objekt einfache Aufgaben ausführen lassen, etwa einen Baum hinaufklettern oder eine Tür öffnen. Mit {A1} kannst du einem infundierten Objekt eine Aufgabe geben, die einen Test oder deine volle Aufmerksamkeit erfordert, etwa jemanden angreifen oder eine Nachricht schreiben. Das Objekt hat keine eigenen Sinne und kann ohne deine Berührung und direkte Steuerung nicht handeln, also kannst du ihm keine Aufgaben geben, die Sinne oder Wissen erfordern, die du nicht hast.",
      "Erfordert die Aufgabe des Objekts einen Test (etwa einen Angriff oder Athletics-Test), musst du sein Ziel wahrnehmen können, und du nutzt deine Tension statt des üblichen Skills.",
      "Das Objekt kann mit Tension einen Nahkampfangriff gegen die Physical-Verteidigung eines Ziels innerhalb von 5 Fuß machen und 2W4 Impact-Schaden würfeln. Die Größe dieser Würfel steigt mit deinen Rängen in Tension; bei 2 Rängen würfelst du 2W6 (statt 2W4) und so weiter."
    ]},
    {t:"talent", n:"Rigged Weaponry", akt:"SPEZ", vor:"Voraussetzung: Talent Tension Parry", fl:"Dynamischer Einsatz von Tension auf Stoff oder Seil verstärkt deine Kampfkunst.", b:[
      "Führst du eine Nahkampfwaffe und hältst Stoff oder ein anderes biegsames Objekt von mindestens 10 Fuß Länge, kannst du als {FREI} 1 Investiture ausgeben, um die Reichweite der Waffe bis zum Ende deines nächsten Zugs um 10 Fuß zu erhöhen.",
      "Außerdem kannst du, nachdem du einen Charakter mit einem Nahkampfangriff getroffen hast, {OPP} oder 2 Focus ausgeben, um Tension auf ein Objekt anzuwenden, das das Ziel hält oder trägt; du infundierst Investiture wie üblich, aber ohne eine Aktion auszugeben. Dein Test, es zu infundieren, gelingt automatisch."
    ]},
    {t:"talent", n:"Stormlight Reclamation", akt:"FREI", vor:"Voraussetzung: Speak the First Ideal", fl:"Du kannst Stormlight aus aktiven Infusionen zurückgewinnen.", b:[
      "Nachdem deine Infusionen zu Beginn deines Zugs ihre infundierte Investiture verbraucht haben, kannst du beliebig viele dieser Infusionen in deiner Reichweite beenden und alle verbleibende Investiture zurückgewinnen, mit der sie infundiert waren."
    ]},
    {t:"talent", n:"Surface Tension", akt:"PASSIV", vor:"Voraussetzung: Talent Extended Tension", fl:"Mit Tension verfestigst du die Oberfläche von Flüssigkeiten zu begehbarem Boden.", b:[
      "Du kannst Tension auf Flüssigkeit anwenden und dabei einen Bereich bis zur doppelten Größe beeinflussen, die du mit deinen Rängen in Tension normalerweise beeinflussen kannst. Für die Dauer steigt die Oberflächenspannung dieser Flüssigkeit, und Charaktere können darauf gehen wie auf festem Boden."
    ]},
    {t:"talent", n:"Tension Parry", akt:"REAKT", vor:"Voraussetzung: Speak the First Ideal", fl:"Du versteifst Kleidung, um eingehende Angriffe abzublocken.", b:[
      "Bevor du oder ein Verbündeter in deiner Reichweite von einem Angriff gegen die Physical-Verteidigung getroffen oder gestreift wird, kannst du mit dieser Reaktion Tension in die Kleidung des Ziels oder ein weiches Material infundieren, das du um das Ziel wickelst, und dabei wie üblich Investiture ausgeben. Das Ziel erhält den Effekt Hardened Defense, der seine Physical-Verteidigung für die Dauer um 2 erhöht, auch gegen den auslösenden Angriff. War der Angriff ein Treffer, kann diese Erhöhung ihn in einen Fehlschlag verwandeln. Hat der Angriff gestreift, ignoriert das Ziel seine Effekte."
    ]},
    {t:"baum", n:"{W:tension} Talentbaum Tension", x:[
      ["REAKT","Tension Parry","Voraussetzung: Speak the First Ideal","Bevor du oder ein Verbündeter getroffen oder gestreift wirst, infundiere die Kleidung des Ziels: Physical-Verteidigung +2, womöglich verfehlt der Angriff."],
      ["FREI","Stormlight Reclamation","Voraussetzung: Speak the First Ideal","Beende Tension-Infusionen in Reichweite und gewinne ihre restliche Investiture zurück."],
      ["SPEZ","Rigged Weaponry","Voraussetzung: Tension Parry","Gib 1 Investiture aus für +10 Fuß Nahkampfreichweite. Nach einem Nahkampftreffer: {OPP} oder 2 Focus, um Tension in ein Objekt des Ziels zu infundieren."],
      ["PASSIV","Extended Tension","Voraussetzung: Stormlight Reclamation","Tension-Infusionen verbrauchen nur 1 Investiture pro so vielen Runden, wie du Ränge in Tension hast; mit Investiture hältst du Infusionen an deinen Objekten kostenlos aufrecht."],
      ["PASSIV","Cloth Mastery","Voraussetzung: Tension 2+; Rigged Weaponry","Erschaffe mit Tension sofort kunstvolle und komplexe Objekte."],
      ["PASSIV","Surface Tension","Voraussetzung: Extended Tension","Erhöhe mit Tension die Oberflächenspannung einer Flüssigkeit und gehe darauf wie auf festem Boden."],
      ["A2","Fine Control","Voraussetzung: Cloth Mastery","Infundiere ein Objekt, das du mit {A1} steuerst, solange du es berührst: Es bewegt sich bis 25 Fuß über Oberflächen, erledigt Aufgaben und greift mit deiner Tension an."],
      ["PASSIV","Clothsmith","Voraussetzung: Cloth Mastery oder Surface Tension","Hardened Defense gibt +4 statt +2 Physical-Verteidigung; mit Tension erschaffene Waffen erhalten einen zusätzlichen W4-Schadenswürfel."]
    ]}
  ]}
]);
