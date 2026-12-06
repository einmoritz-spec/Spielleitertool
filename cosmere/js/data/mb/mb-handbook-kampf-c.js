COS.abs("mb", "kampf", [
  { id: "bewegung", t: "Bewegung und Position", p: 325, ico: "gal/mb-handbook/ico-sturz", b: [
    {t:"bild", src:"gal/mb-handbook/full/s330-combat-variant-using-grid-01", r:"r k"},
    "Schlachtfelder bieten selten ebenes, offenes Gelände. Meist musst du klettern, springen oder andere Kunststücke vollführen, um dich im Raum zu bewegen. Nutzt du die Aktion Move oder Disengage (oder eine andere Fähigkeit, die dich über das Schlachtfeld bewegt), beachte diese Richtlinien.",
    {t:"h", x:"Größe und Platz"},
    "Je nach Größe kontrolliert jeder Charakter im Kampf unterschiedlich viel Raum. Ein alter Koloss, der über dem Schlachtfeld aufragt, hat eine viel größere Reichweite als ein einzelner Soldat mit Speer.",
    {t:"h4", x:"Charaktergröße"},
    "Alle Charaktere dieses Spiels gehören einer von sechs Größenkategorien an. Die Größe spiegelt nicht direkt die körperlichen Maße, sondern den Raum, den der Charakter im Kampf kontrolliert. (Zielt ein Effekt etwa auf Wesen „deiner Größe oder kleiner“, gehören auch Wesen dazu, die massiger sind als du, aber in deiner Größenkategorie liegen.)",
    "Stell dir vor, ein Charakter kontrolliert einen dreidimensionalen Bereich in etwa Würfelform; die ungefähre Größe dieses Bereichs bestimmt die Größe des Charakters, wie die Tabelle „Charaktergrößen“ zeigt. (Der SL entscheidet über Form und Maße jedes Bereichs; er muss nicht würfelförmig sein, je nach Art von Charakter oder Effekt.)",
    {t:"tbl", h:"Charaktergrößen", w:1, head:["Größe","Kontrollierter Bereich"], rows:[["Small","2,5 Fuß"],["Medium","5 Fuß"],["Large","10 Fuß"],["Huge","15 Fuß"],["Gargantuan","20 Fuß"],["Colossal","30+ Fuß"]]},
    "**Platz.** Jeder Charakter füllt einen Platz von der Größe seiner Kategorie. Sein Platz entspricht nicht zwingend der Fläche, die sein Körper einnimmt – er steht für den Bereich, den er leicht beeinflussen und in dem er sich bewegen kann.",
    "Sofern nicht anders angegeben, kann nur ein Charakter zur Zeit einen Platz einnehmen (du kannst aber durch den Platz williger Wesen gehen, siehe „Sich um andere herum bewegen“). Das begrenzt, wie viele Charaktere sich neben einem anderen Gegenstand oder Charakter bewegen können. Drängen sich genug Large-Charaktere um einen Small-Charakter, bleibt für niemanden sonst Platz.",
    "**Durch kleine Bereiche zwängen.** Da du nicht den ganzen Bereich deines Platzes ausfüllst, kannst du dich in einen Platz zwängen, der eine Größe kleiner ist als du. Dabei bist du aber Slowed, und Angriffe gegen dich erhalten einen Advantage (weil du dich nicht bewegen kannst, um der Gefahr auszuweichen).",
    {t:"h", x:"Bewegungsarten"},
    "Die Aktion Move und andere Bewegungsfähigkeiten nutzen im Allgemeinen deine Bewegungsrate (siehe „Speed“ in Kapitel 3). Willst du aber fliegen, brauchst du eine eigene Flugrate (die Effekte wie Stahl-Allomantie gewähren).",
    {t:"dinge", sp:3, x:[
      {n:"Normale Bewegung", b:"Nutzt du die Aktion Move oder bewegst dich ähnlich, gehst du im Allgemeinen oder bewegst dich ähnlich über den Boden, gebunden an die Gesetze der Schwerkraft. Du kannst diese Bewegung aber nach Belieben ausschmücken – rennen, rollen, hüpfen –, solange du die Spielregeln befolgst. Die folgenden Regeln gelten für anspruchsvollere Arten, sich mit deiner Bewegungsrate zu bewegen."},
      {n:"Klettern, Kriechen und Schwimmen", b:"Beim Klettern, Kriechen oder Schwimmen bist du für diesen Teil deiner Bewegung Slowed. Ist ein Aufstieg oder eine Schwimmstrecke äußerst schwierig (etwa wegen rutschiger Oberfläche oder rauem Wasser), musst du für Fortschritte vielleicht eine Athletics-Probe bestehen."},
      {n:"Springen", b:"Verlangt ein Teil deiner Bewegung, dass du über eine Lücke oder in die Luft springst, brauchst du für einen waagrechten Sprung in Höhe deiner Größe oder einen senkrechten in Höhe der halben Größe im Allgemeinen keine Probe. Für weitere Sprünge siehe „Athletics“ in Kapitel 3."},
      {n:"Schleichen", b:"Schleichst du (siehe „Stealth“ in Kapitel 3), bist du Slowed. Außerdem musst du außerhalb der Line of Effect deines Gegners bleiben, sonst riskierst du, entdeckt zu werden."},
      {n:"Fliegen", b:"Nutzt du Move oder bewegst dich sonst, während du eine Flugrate hast, kannst du entweder deine normale Bewegungsrate nutzen (und dich über den Boden bewegen) oder deine Flugrate (und dich durch die Luft bewegen), nicht beides. Im Flug schwebst du über dem Schlachtfeld und musst dich nicht um die Plätze von Charakteren oder Gelände unter dir kümmern; du musst aber weiter um Charaktere und Gelände in der Luft navigieren. Bögen und andere Fernkampfwaffen sind im Flug schwer zu nutzen. Alle Fernkampfangriffe erhalten wegen deines unsicheren Stands einen Disadvantage (siehe „Fernkampfangriffe“ weiter oben). Wirst du Prone, fällst du und nimmst womöglich Schaden (siehe „Stürzen“)."}
    ]},
    {t:"h", x:"Sich um andere herum bewegen"},
    "Du kannst dich durch den Bereich eines willigen Charakters bewegen; man geht davon aus, dass ihr beide den Platz durchqueren und einander ausweichen könnt. Durch den Platz eines unwilligen Charakters kannst du dich aber nicht bewegen, sofern ein Effekt es nicht erlaubt. In jedem Fall kannst du keine Bewegung im selben Platz wie ein anderer Charakter beenden, ob Freund oder Feind.",
    {t:"h", x:"Erzwungene Bewegung"},
    "Manche Aktionen oder Fähigkeiten können Charaktere zur Bewegung zwingen, etwa durch Stoßen oder Ziehen. Erzwungene Bewegung wird weder von der Bewegungsrate des Charakters beeinflusst noch von etwas, das diese Rate beeinflusst. Außerdem löst erzwungene Bewegung weder die Reaktion Reactive Strike noch andere Fähigkeiten aus, die auslösen, wenn ein Charakter deine Reichweite verlässt.",
    {t:"h", x:"Stürzen"},
    "Stürzt du aus mindestens 10 Fuß Höhe, nimmst du Schaden, wenn du auf einer Fläche unter dir aufschlägst. Nach der Landung nimmst du 1W6 Impact-Schaden für je 10 Fuß Sturzhöhe. Nimmst du durch einen Sturz Schaden, liegst du bei der Landung Prone.",
    {t:"h", x:"Gelände"},
    "Bestimmtes Gelände auf dem Schlachtfeld kann Kämpfer beeinflussen.",
    {t:"dinge", sp:3, x:[
      {n:"Cover", hl:"Brace", b:"Du kannst nahe Hindernisse als Deckung nutzen, wenn sie die Line of Effect eines Feindes zu dir blockieren oder sonst vernünftigerweise Waffen aufhalten, vor Geschossen schützen oder dich schwerer wahrnehmbar machen. Bist du innerhalb von 5 Fuß einer Deckung, kannst du die Aktion Brace nutzen, um den meisten eingehenden Angriffen einen Disadvantage hinzuzufügen."},
      {n:"Difficult Terrain", hl:"Slowed", b:"Schwieriges Gelände verlangt Mühsal – Klettern, Stapfen – oder ist sonst schwer zu durchqueren. Du bist Slowed, solange du dich durch schwieriges Gelände bewegst."},
      {n:"Dangerous Terrain", hl:"Schaden", b:"Gefährliches Gelände verursacht körperlichen Schaden, etwa das Laufen über Glut oder Spitzen. Bewegst du dich in gefährliches Gelände oder beginnst dort deinen Zug, nimmst du den Schaden, den das Gelände angibt. Nennt das Gelände keinen Schaden, kann der SL zur Inspiration die Tabelle „Gefährliches Gelände“ nutzen."}
    ]},
    {t:"tbl", h:"Gefährliches Gelände", head:["Beispielgelände","Schaden"], rows:[["Säurebecken","1W10 Vital"],["Bittere Kälte","1W4 Vital"],["Lodernde Flammen","1W8 Energy"],["Giftiger Rauch","1W6 Vital"],["Holzspitzen","1W4 Keen"]]}
  ]},
  { id: "raster", t: "Variante: Raster", p: 327, ico: "gal/mb-handbook/ico-raster", b: [
    {t:"bild", src:"gal/mb-handbook/full/s331-corners-01", r:"v"},
    "In vielen Kämpfen kannst du dich auf die Beschreibungen des SL von Umgebung und Kämpfern verlassen und dir im Kopfkino vorstellen, wie sich die Handlung entfaltet. Bei komplexeren Kämpfen finden manche Gruppen aber visuelle Hilfen nützlich, um den Überblick zu behalten und alle auf demselben Stand zu halten.",
    "Dann nutzt der SL meist Miniaturen für die Charaktere und ein quadratisches Raster, um Entfernungen und Positionen zu verfolgen. Spielt man vor Ort, zeichnen SL oft auf große abwischbare Vinylkarten (online oder im Hobbyladen erhältlich). Gelände und Hindernisse lassen sich auf das Raster zeichnen oder durch dreidimensionales Gelände darstellen. Spielt man online, zeigen SL Gelände und Charaktermarker oft in einem virtuellen Spieltisch.",
    "Nutzt ihr ein quadratisches Raster für euren Kampf, geben die folgenden Abschnitte Hinweise, wie ihr die Regeln dieses Buches auf ein Raster anpasst.",
    {t:"h", x:"Taktisches Raster"},
    "Die meisten Gruppen nutzen ein Raster aus 1-Zoll-Quadraten. Diese Größe passt zu den meisten handelsüblichen Rollenspielminiaturen. Bei dieser Rastergröße steht jede Quadratseite für 5 Fuß. Die meisten Größen, Entfernungen und Reichweiten in diesem Spiel sind durch 5 teilbar und lassen sich leicht übertragen. Ein Medium-Charakter oder -Effekt füllt etwa ein einzelnes 5-Fuß-Quadrat. (Nutzt eure Gruppe regelmäßig ein Raster, teilt ihr vielleicht Bewegungsrate und Reichweiten durch 5, um sie in die entsprechende Zahl von Quadraten zu übertragen, und notiert diese zum Nachschlagen auf eurem Charakterbogen.)",
    "Manche Gruppen bevorzugen ein Sechseckraster; es funktioniert ähnlich wie ein Quadratraster, erlaubt aber realistischere und flexiblere Bewegung.",
    {t:"dinge", sp:2, x:[
      {n:"Bewegung", b:["Bewegst du deinen Charakter, gehst du von Quadrat zu Quadrat (oder Sechseck zu Sechseck) auf dem Raster. Jedes neue Quadrat steht für 5 Fuß Bewegung. Ob du dich waagrecht, senkrecht oder diagonal bewegst, es kostet dieselben 5 Fuß. (Die Diagonale ist technisch länger, doch diese Regel vereinfacht die Bewegung im Spiel erheblich.) Um ein Quadrat zu betreten, musst du mindestens 5 Fuß Bewegung übrig haben (oder 10, wenn du Slowed bist).","**Ecken.** Du kannst dich nicht diagonal bewegen, wenn du eine Ecke überquerst, die von einem Feind, einer Wand oder einem anderen Geländemerkmal blockiert wird, das das Quadrat sperrt."]},
      {n:"Reichweite und Line of Effect", b:["Um deine Reichweite oder Entfernung zu anderen Kämpfern zu bestimmen, zähle die kürzeste Route von dir zum Objekt, als würdest du dich dorthin bewegen. Machst du einen Fernkampfangriff, ignoriere Hindernisse, über die dein Geschoss vernünftigerweise fliegen kann.","Um zu bestimmen, ob ein anderes Quadrat in deiner Line of Effect liegt (siehe den früheren Abschnitt „Ziele und Reichweite“), zeichne eine gedachte Linie von einer Ecke deines Quadrats zu einer beliebigen Ecke dieses Quadrats. Kannst du diese Linie ziehen, ohne einen festen Gegenstand zu durchqueren oder zu berühren, liegt das Quadrat in deiner Line of Effect."]}
    ]},
    {t:"h", x:"Größen und Wirkungsbereiche"},
    "Der Platz jedes Charakters (siehe den früheren Abschnitt „Größe und Platz“) füllt je nach Größe ein oder mehrere Quadrate. Passt eine genutzte Miniatur nicht genau zu diesen Maßen, ist das in Ordnung – nutze der Einfachheit halber den Fußabdruck der Miniatur, um zu bestimmen, wie viele Quadrate sie auf dem Schlachtfeld einnimmt. Nutze aber die Spielgröße des Charakters für alle anderen Regeln.",
    "Die Maße von Wirkungsbereichen werden in 5-Fuß-Schritten angegeben, passend zu den Rasterlinien. Bestimmst du den Ursprungspunkt eines Effekts, kannst du den Effekt in jedem Platz beginnen lassen, der an einen von dir besetzten Platz grenzt (der Bereich muss deinen Platz nicht einschließen). ",
    "Betrifft ein Effekt nur einen Small-Bereich (2,5 Fuß Durchmesser), betrifft er im Allgemeinen trotzdem ein ganzes 5-Fuß-Quadrat, da das die kleinste Rasterstufe ist – der SL nimmt sich aber vielleicht kreative Freiheiten bei der Auflösung, wenn es zur Erzählung passt."
  ]},
  { id: "oppkomp", t: "Opportunities und Complications", p: 329, ico: "gal/mb-handbook/ico-feuer", b: [
    "Manche Talente und Gegnerprofile schlagen Verwendungen für Opportunities und Complications vor (siehe „Plot Die“ in der Einleitung dieses Buches), doch einige der besten Geschichten entstehen aus kreativen Auslegungen dieser Plot-Die-Ergebnisse. Nutze deine Umgebung und die Stärken und Schwächen deiner Gegner für denkwürdige, spaßige Effekte!",
    "Feinde zu besiegen ist im Kampf zwar meist ein Hauptziel, oft willst du aber etwas anderes erreichen (etwa fliehen, andere beschützen oder einen wichtigen Gegenstand ergreifen). Überlege, wie du Opportunities und Complications nutzen kannst, um deine anderen Ziele in der Szene voranzubringen (oder zu behindern). Klar, du greifst einen Gegner an, aber warum?",
    "Die Tabelle „Opportunities und Complications im Kampf“ bietet Inspiration für mögliche Ergebnisse.",
    {t:"tbl", h:"Opportunities und Complications im Kampf", head:["{OPP} Opportunity","{KOMP} Complication"], rows:[
      ["Freundliche Verstärkung trifft ein.","Feindliche Verstärkung trifft ein."],
      ["Ein verwundeter Feind beschließt zu fliehen oder sich zu ergeben.","Ein Verbündeter stolpert und fällt Prone."],
      ["Ein Unbeteiligter rettet sich in Sicherheit.","Ein Verbündeter oder Unbeteiligter ist in Gefahr und muss gerettet werden."],
      ["Ein Feind ist abgelenkt, was allen Angriffen gegen ihn einen Advantage gibt.","Ein Feind wird auf deine Anwesenheit aufmerksam."],
      ["Ein Feind lässt seine Waffe oder Ausrüstung fallen.","Du lässt deine Waffe oder Ausrüstung fallen oder beschädigst sie."],
      ["Du entdeckst einen Aussichtspunkt oder ein anderes Geländemerkmal, das du nutzen kannst.","Der Nebel zieht auf und verhüllt das Schlachtfeld."],
      ["Du entdeckst Metallphiolen oder ein Metalmind, das du deinem Gegner stehlen könntest.","Dir gehen die Metalle aus, oder du verlierst eine Ladung deines Metalminds."],
      ["Der Effekt deiner Allomantischen Kraft ist stärker als erwartet.","Der Effekt deiner Allomantischen Kraft ist schwächer als erwartet."],
      ["Du entdeckst einen versteckten Gegner und enthüllst ihn deinen Verbündeten.","Während du abgelenkt bist, entkommt dir ein Gegner, ohne einen Reactive Strike auszulösen."],
      ["Aus Selbstüberschätzung verrät ein Gegner versehentlich ein Geheimnis.","Du erledigst versehentlich einen Feind, den du für ein Verhör am Leben lassen wolltest."],
      ["Du nutzt deine Feruchemische Kraft effizient, und ihre Vorteile halten 1 Runde länger.","Du zapfst zu viel von deinem Metalmind auf einmal an, und die Vorteile deiner Kraft halten 1 Runde weniger."],
      ["Ein Geländemerkmal verändert sich und entblößt oder behindert deinen Gegner.","Ein Geländemerkmal verändert sich und zwingt dich, dich zu bewegen oder Folgen zu tragen."]
    ]}
  ]},
  { id: "beritten", t: "Berittener Kampf", p: 329, ico: "gal/mb-handbook/ico-reiter", b: [
    {t:"bild", src:"gal/mb-handbook/full/s333-ganzseitig-01", r:"r k"},
    "Wenn du willst, kannst du im Kampf ein Reittier reiten. Dazu muss das Reittier größer sein als du und logisch in der Lage, dich zu tragen. Der SL entscheidet endgültig, was du als Reittier nutzen kannst.",
    {t:"dinge", sp:3, x:[
      {n:"Reittiere reiten", b:["Um sicher auf- oder abzusitzen, musst du {A2} ausgeben. Reitest du ein Reittier, belegst du denselben Platz wie das Reittier, und wenn du dich in deinem Zug bewegst, nutzt du seine Bewegungsrate statt deiner eigenen.","Unter normalen Bedingungen brauchst du keine Fertigkeitsprobe, um das Reittier zu bewegen. Für schwierige Manöver verlangt der SL vielleicht eine Survival-Probe zum Lenken deines Reittiers und erhöht die Einsätze, wenn das Reittier sich widersetzt. Der SL kann aus dieser Probe – oder aus anderen Proben, die du beim Reiten machst – eine {KOMP} ausgeben, damit du vom Reittier fällst und Prone am Boden landest."]},
      {n:"Fähigkeiten des Reittiers nutzen", b:"Hast du eine Utility-Expertise im Reiten deines Reittiers (etwa eine Expertise in Riding Horses), kannst du Fähigkeiten aus seinem Profil aktivieren, indem du deine eigenen Ressourcen ausgibst (einschließlich Focus, {A1} und {REAKT}). Diese Fähigkeiten geschehen in deinem Zug, nicht in einem eigenen Zug des Reittiers. Hast du keine Expertise im Reiten dieses Reittiers, unternimmt es keine eigenen Aktionen."},
      {n:"Reittiere angreifen", b:"Du kannst ein Reittier oder einen Reiter mit Angriffen und anderen Fähigkeiten anvisieren – aber das können deine Feinde auch! Löst du etwa beim Reiten einen Reactive Strike aus, entscheidet der Feind vielleicht, statt dich dein Reittier anzugreifen. Machst du einen Nahkampfangriff gegen einen Reiter, dessen Reittier größer ist als du, erhältst du einen Disadvantage auf den Angriff, sofern du nicht auch ein Reittier dieser Größe oder größer reitest."}
    ]}
  ]}
]);
