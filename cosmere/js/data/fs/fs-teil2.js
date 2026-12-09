/* Der erste Schritt – Teil 2: Eine Nacht in der Schlucht (S. 24–29). */
(function(){
var q = FS.q, o = FS.o, T = FS.T, vl = FS.vl, p = FS.p, ende = FS.ende;
function t12(id, sk){ return T(id, sk, 12, "", ["R:1"], "", []); }
function b(x){ return {k:"b", b:x}; }
var KU = [["Alethi","Trainingsmedaille"],["Azish","Rechtsbuch"],["Herdazian","Funkenzünder"],["Iriali","Handwerkszeug oder Kunstbedarf"],["Kharbranthian","Nachschlagewerk"],["Natan","Seekarten"],["Reschi","Andenken an eine Inselreise"],["Schin","Schlichte Kleidung in gedecktem Braun"],["Thaylen","Muschel als Glücksbringer"],["Unkalaki","Feder eines Huhns (Gans)"],["Veden","Vorin-Glyphward"],["Wayfarer","Bettrolle"]];
function kult(n){ return KU.map(function(k){ return o(k[0] + " · " + k[1], [{x:"Kultur " + k[0]}, {e:k[1]}]); }); }

FS.reg("teil2", {
  head: [
    {t:"h4", x:"Teil 2 leiten"},
    "Hellherr Resi, ein mächtiger Adliger mit Splitter – sagenumwobenen Waffen und Rüstungen –, trifft ein und zerschlägt jeden organisierten Widerstand der Kholin-Karawane. Nach seiner Demütigung in der Duellarena auf den Zerbrochenen Ebenen sinnt er auf Rache an seinem Gegner, Adolin Kholin, dem älteren Sohn von Großprinz Dalinar.",
    "In dieser Szene beschreiben die Spieler, wie ihre Charaktere auf die sich wandelnde Lage reagieren, und führen so mehr erzählerisches Rollenspiel ein. Nachdem Resi abgezogen ist, beschreiben die Spieler, wie ihre Charaktere sich sammeln und die Überlebenden versorgen. Dieser Abschnitt führt einen Endeavor ein: eine Szene, in der Charaktere eine Reihe von Fertigkeitsproben für ein gemeinsames Ziel ablegen. Am Morgen versammeln sich die Charaktere ums Frühstücksfeuer, und jeder Spieler legt Kultur, Abstammung und Beziehungen seines Charakters fest.",
    {t:"box", h:"Mechanik-Haltepunkt 2", b:["Kein Attribut darf bei der Charaktererschaffung über 3 liegen. Liegt eines darüber, senken die Spieler es auf 3.","Die Spieler verteilen Punkte auf die Attribute, bis die Summe 9 beträgt. (Am Ende des Abenteuers verteilen sich 12 Punkte auf die Attribute.)"]}
  ],
  tree: [
    {k:"h", x:"Die Karawane sammelt sich"},
    vl("Trotz des anfänglichen Schocks sind die Soldaten von Haus Kholin gut ausgebildet. Die übrigen Truppen bilden eine geschlossene Linie, sammeln sich und werfen sich den Angreifern wie eine Sturmwand entgegen. Neu geordnet und beflügelt wendet sich das Blatt zugunsten der blau gewandeten Kholin-Truppen, und ihre Feinde geraten ins Wanken. Jubel erhebt sich unter den Karawanensoldaten, deren Mut sie zur Verteidigung trägt."),
    p("Bietet jedem Spieler diese Möglichkeiten an. Jeder erzählt, ob er Erfolg hat oder scheitert und wie er die Karawane und die Menschen um sich beeinflusst. Für jeden Erfolg: Ressourcen +1."),
    q("k1", "Wie reagierst du, während sich das Blatt der Schlacht wendet?", [
      o("Den Truppen aufmunternde Worte zurufen.", ["P:Envoy","I:Secrecy"], [t12("k1t1","Persuasion")]),
      o("Die Verletzten in Deckung bringen.", ["P:Scholar","I:Remembrance"], [t12("k1t2","Medicine")]),
      o("Die gefallenen Angreifer nach Wertsachen plündern.", ["P:Agent","I:Potential"], [t12("k1t3","Thievery")]),
      o("Die Truppen sammeln und vorstoßen, um den Angreifern den Mut zu brechen.", ["P:Leader","I:Tenacity"], [t12("k1t4","Leadership")]),
      o("Dich einem Angreifer in den Weg stellen, der einen Kholin-Karawanensoldaten aufspießen will.", ["P:Warrior","I:Protection"], [t12("k1t5","Heavy Weaponry oder Light Weaponry")]),
      o("Gefallene Feinde prüfen, damit sie keine Falle vorbereiten.", ["P:Hunter","I:SelfMastery"], [t12("k1t6","Insight")])
    ]),
    p("Hat jeder Spieler eine Probe gewürfelt und die Handlung seines Charakters beschrieben, lies vor:"),
    vl("Über dem Getöse hallt ein wortloser Schlachtruf durch die Schlucht. Alle Blicke wenden sich einer imposanten Gestalt in schwarzer Rüstung am südlichen Ende zu. Aus dünner Luft verdichtet sich eine böse Klinge in ihrer Hand, und der Boden um ihre Füße brodelt vor Zornsprengsel. Sie brüllt noch einmal und stürzt sich durch die Luft.\n\nIhre massige Gestalt verdunkelt, was vom Tageslicht übrig ist, als sie mitten unter den verbliebenen Kholin-Karawanensoldaten landet und sie wie Kremlinge vor einem Kluftteufel zerstreut. Der Krieger schreitet voll höchster Zuversicht voran, seine Klinge gleitet mühelos durch Körper. Leichen mit rauchenden Augen bedecken den Boden. Die Kholin-Karawanensoldaten haben gegen einen vollen Splitterträger in seiner ganzen sturmgeborenen Pracht keine Chance."),
    p("Dieser Splitterträger ist der verkleidete Hellherr Resi. Die Charaktere sollen nicht gegen Hellherr Resi kämpfen – ein Splitterträger ist an diesem Punkt jeder Laufbahn eher eine Naturgewalt als ein Gegner."),
    {k:"npc", id:"resi"},
    p("Bietet den Spielern diese Möglichkeiten an; sie erzählen die Handlungen ihrer Charaktere."),
    q("r1", "Was tust du?", [
      o("Wegen des Umschwungs in Deckung rennen?", ["P:Agent","P:Scholar"]),
      o("Einen Pfeil auflegen und trotz der Übermacht angreifen?", ["P:Hunter","P:Leader","I:Justice"]),
      o("Versuchen herauszufinden, wer dieser neue Gegner sein könnte?", ["P:Agent","P:Scholar","I:Truth"], [
        T("r1t","Lore",15,"Der Angreifer steht im Stonestance. Die Rüstung wirkt übermalt – wo sie zerkratzt ist, blitzt Gelb durch.",[{x:"Duellkonventionen oder Hohe Gesellschaft"}],"Splitterträger sind selten und sagenumwoben, doch du bist nicht sicher, wer das ist.",[])
      ]),
      o("Dich trotz der Gefahr um die Verwundeten kümmern?", ["P:Scholar","I:Remembrance"]),
      o("Die verbliebenen Kholin-Karawanensoldaten auffordern, sich um dich zu sammeln?", ["P:Leader","P:Warrior","I:Tenacity","I:Protection"])
    ]),
    p("Haben alle Spieler beschrieben, wie ihre Charaktere reagieren, lies vor:"),
    vl("Der gepanzerte Krieger springt erneut, die Splitterklinge gen Himmel gerichtet, und seine Splitterrüstung treibt ihn zu seinem Ziel: einer grob gezimmerten Mauer auf der Klippe am nördlichen Rand der Schlucht. Er schlägt in einem bösen Bogen nach unten und durchtrennt die Holzwand mit einem einzigen Streich. Ein tiefes Grollen wird rasch zum Getöse, als riesige Steine in die Schlucht stürzen.\n\n„Lauft!“, ruft jemand. Gnadenlos zermalmen die Felsen die letzten Verteidiger der Karawane. Schmerzsprengsel schießen aus dem Boden und heften sich an jeden Kholin-Karawanensoldaten, der der brutalen Falle nicht erlegen ist."),
    q("r2", "Was tust du?", [
      o("Einen gestürzten Händler aus der Gefahrenzone ziehen?", ["I:Remembrance"]),
      o("Dich aufs Entkommen konzentrieren, trotz der vielen Verletzten um dich?", ["A:Willpower"]),
      o("Deine eigene Sicherheit opfern und einen verwundeten Soldaten decken, der im Chaos zertrampelt zu werden droht?", ["I:Protection"]),
      o("Den panischen Überlebenden zurufen und sie in Sicherheit führen?", ["I:Freedom"])
    ]),
    p("Haben alle Spieler beschrieben, wie ihre Charaktere reagieren, lies vor:"),
    vl("Die Falle ist mit tödlicher Wirkung zugeschnappt, die Karawane eingeschlossen. Weder der feindliche Splitterträger noch seine Truppen bleiben, um die Folgen des Angriffs mitanzusehen, und überlassen die Überlebenden herzlos ihrem Schicksal. Nur leises Stöhnen und furchtsames Klicken sind zu hören – ein scharfer Gegensatz zum Tumult des Kampfes.\n\nDie meisten der kleinen Kholin-Truppe zur Bewachung der Karawane sind tot, ebenso viele der reisenden Zivilisten."),

    {k:"h", x:"Die Nacht überleben"},
    vl("Zum Sterben zurückgelassen, müsst ihr und alle anderen die Nacht durchstehen. Die wenigen Überlebenden beäugen einander misstrauisch, und offen ist die Rede davon, dass jeder seiner Wege geht. Ihr müsst die Überlebenden sammeln, die Verwundeten versorgen und das Lager neu errichten, wenn nicht auch noch der Rest dieser Karawane auseinanderbrechen soll."),
    p("Diese Szene ist ein Endeavor, ein Szenentyp aus Kapitel 12 des Sturmlicht-Handbuch. Ein Endeavor lässt Charaktere auf ein klar umrissenes Ziel hinarbeiten und verbindet Rollenspiel mit Fertigkeitsproben, um den Ausgang zu bestimmen. Die Zeit vergeht in dem Tempo, das zur Geschichte passt. Dieser Endeavor ist eine Montage davon, wie jeder Charakter die Überlebenden organisiert und anführt."),
    b([{t:"h4", x:"Den Endeavor leiten"},
      {t:"ul", x:[
        "Frag die Spieler, wie jeder SC dazu beiträgt, die Überlebenden zu sammeln und die Nacht in der Schlucht vorzubereiten. Ist ein Spieler unsicher, schlag etwas aus „Ums Überleben kämpfen“ vor.",
        "Wählt der SC etwas Ähnliches, legt er die vorgeschlagene Probe gegen SG 12 ab, und der vorgeschlagene Pfad und das Ideal werden festgehalten. Bei einem Ansatz, der nicht in der Liste steht, siehe „Andere Vorgehensweisen“.",
        "Gelingt es, erzähl, wie die Handlung zum Ziel beiträgt, und trag einen Erfolg ein. Misslingt es, beschreib, wie der Charakter strauchelt oder alles schlimmer macht, und trag einen Fehlschlag ein.",
        "Löse Beschreibung und Wurf jedes Spielers auf, bevor der nächste dran ist, und sorge dafür, dass jeder einmal beiträgt, bevor jemand ein zweites Mal beiträgt.",
        "**Gelingen 6 Erfolge vor 4 Fehlschlägen, ist der Endeavor geschafft**, sonst misslingt er."
      ]}]),
    {k:"en", id:"en"},
    b([
      {t:"h4", x:"Andere Vorgehensweisen"},
      "Schlagen Spieler eigene Ansätze vor, wähle zuerst die passende Fertigkeit. Der SG ist 12, und ist die Handlung riskant, erhöhe den Einsatz wie unter „Den Einsatz erhöhen“. Jeder Ansatz liefert Pfad und Ideal; wähle sie mit Anhang B und trag sie auf dem Tracking-Bogen ein.",
      "Will ein Spieler etwa sein wärmendes Fabrial die ganze Nacht aktiv halten, würfelt er Crafting gegen SG 12. Frag nach dem Warum, um Ideal und Pfad zu bestimmen: Will der Charakter körperliche Gefahr vermeiden und zugleich für den Komfort der Überlebenden sorgen, notierst du Scholar und Protection.",
      {t:"h4", x:"Den Einsatz erhöhen"},
      "Ist eine Probe riskant, angespannt oder wichtig für die Handlung, kannst du einem Spieler sagen, er solle „den Einsatz erhöhen“. Bei der Probe würfelt er zusätzlich den Plot-Würfel. Du kannst einen normalen W6 nehmen und die Zahl mit dem Symbol abgleichen:",
      {t:"tbl", head:["W6","Plot-Würfel"], rows:[["1–2","Kein Symbol: der Plot-Würfel hat keine Wirkung."],["3–4","Opportunity: der Charakter erhält eine Opportunity."],["5","Complication: der Charakter erhält eine Complication und addiert +2 zur Probe."],["6","Complication: der Charakter erhält eine Complication und addiert +4 zur Probe."]]},
      "Opportunities und Complications gibt es unabhängig vom Probenergebnis; sie stehen für Nebenwirkungen. Eine Opportunity bedeutet einen vorteilhaften Nebeneffekt, den der Spieler anwendet; eine Complication einen nachteiligen, den der SL anwendet. Sag den Spielern: Würfeln sie beim W20 eine 20, erhalten sie eine Opportunity, bei einer 1 eine Complication.",
      {t:"tbl", head:["Ergebnis","Beispiel"], rows:[
        ["Opportunity","Ein Bebauungssprengsel interessiert sich für einen Charakter, der „Verwundete heilen“ gewählt hat."],
        ["Opportunity","Einer der NSC fühlt sich den Charakteren verpflichtet."],
        ["Opportunity","Ressourcen +1"],
        ["Complication","Ein Charakter erleidet im Kampf gegen die Elemente eine leichte Wunde. Berechnet er in Teil 3 seine Gesundheit, nimmt er 1 Schaden und seine aktuelle Gesundheit sinkt um 1."],
        ["Complication","Ressourcen −1"],
        ["Complication","Ein Charakter ist überfordert, in dieses Chaos Ordnung zu bringen. Berechnet er in Teil 3 seinen Fokus, verliert er 1 Fokus."]
      ]}
    ]),
    {k:"enr", id:"enr"},

    {k:"h", x:"Ums Frühstücksfeuer"},
    p("Beim Anbruch des neuen Tages versammeln sich die Charaktere, und manche begegnen sich zum ersten Mal."),
    {k:"b", b:[{t:"h4", x:"Kulturen"},
      "Im Cosmere RPG wählen Charaktere bis zu zwei Kulturen, die die Gesellschaft(en) darstellen, in der sie aufwuchsen oder Zeit verbracht haben. Kennen deine Spieler Roschar, lass jeden eine seiner Kulturen jetzt nennen; sie wird zur Expertise. Sonst wählen die Charaktere einen Gegenstand aus der Tabelle „Kulturgegenstände“ und erhalten die zugehörige Kultur als Expertise. Mehr zu den Kulturen steht in Anhang C. Alle Charaktere finden dann einen Gegenstand ihrer Kultur unter ihren Habseligkeiten. Hat ein Charakter eine Kultur aus einem früheren Ereignis, kann der Spieler einen Gegenstand aus einer der beiden Kulturen wählen.",
      {t:"band", h:150, x:["fs/kult-alethi","fs/kult-azish","fs/kult-herdazian","fs/kult-thaylen","fs/kult-veden","fs/kult-unkalaki"]}]},
    q("ku1", "Erste Kultur (Gegenstand)", kult()),
    q("ku2", "Zweite Kultur (nur wenn gewünscht)", [o("Keine zweite Kultur", [])].concat(kult())),
    {k:"b", b:[{t:"h4", x:"Eine Sänger spielen"},
      "Dieses Abenteuer spielt etwa zur Zeit von Words of Radiance und vor dem Ewigsturm. Will ein Spieler einen Sänger spielen, wählt er die kulturelle Expertise Lauscher und erklärt, ein Sänger zu sein. Sein Kulturgegenstand ist dann ein Stück Chitin eines Kluftteufel, eines riesigen Krustentier-Raubtiers der Zerbrochenen Ebenen."]},
    q("ku3", "Sänger?", [o("Nein, Mensch", []), o("Ja, Sänger · Lauscher", [{x:"Kultur Lauscher"}, {e:"Stück Kluftteufel-Chitin"}])]),
    {k:"b", b:[{t:"h4", x:"Beziehungen der Charaktere"},
      "Die Charaktere haben schon viel zusammen erlebt, von Wochen auf der Straße bis zum Hinterhalt, den sie gestern überlebten. Geh einmal reihum und bitte jeden Spieler, eine Aufforderung aus der Tabelle zu wählen und so seine Beziehungen festzulegen. Er liest sie laut vor, dann beantwortet ein anderer Spieler sie aus Sicht seines Charakters. Beide bauen aufeinander auf und müssen sich auf die Verbindung einigen.",
      {t:"tbl", head:["W10","Beziehungs-Aufforderung"], rows:[
        ["1","Du vertraust mir nicht. Welche heimliche Tat hast du bei mir beobachtet?"],
        ["2","Ich hatte unterwegs einen Moment der Verletzlichkeit vor dir. Was hat ihn ausgelöst, und warum konntest du es nachempfinden?"],
        ["3","Du bist mit mir früh aufgewacht oder lange aufgeblieben. Was haben wir dabei übereinander erfahren?"],
        ["4","Zufällig haben wir einen Freund oder ein Familienmitglied gemeinsam. Wer ist unsere Verbindung? Wie habe ich es herausgefunden?"],
        ["5","Du und ich sind aneinandergeraten. Worum ging der Streit?"],
        ["6","Ich bin schnell mit dir befreundet. Welchen Zeitvertreib haben wir auf unseren Reisen geteilt?"],
        ["7","Ich habe eine umstrittene Meinung über unsere Karawanengefährten. Warum stimmst du zu? Wie haben wir uns abseits der anderen verständigt?"],
        ["8","Ich finde etwas an dir oder deinem Leben faszinierend. Auf welche meiner Fragen warst du nicht vorbereitet?"],
        ["9","Eines Abends beim Essen habe ich einen kulturellen Brauch oder eine Familientradition geteilt. Kanntest du ihn schon? Wenn nicht, was brachte dich zum Mitmachen?"],
        ["10","Ich brauchte unterwegs einen kleinen Gefallen. Warum bin ich gerade auf dich zugegangen, und worum habe ich dich gebeten?"]
      ]},
      {t:"h4", x:"Aussehen und Abstammung"},
      "Geh reihum, und jeder Spieler stellt seinen Charakter mit Namen vor und beschreibt sein allgemeines Aussehen. Dabei wählt er eine Abstammung: von welcher Spezies – Menschen oder Sänger – er abstammt. Fällt einem Spieler kein Name oder keine Beschreibung ein, helfen die Listen im Abschnitt „Kultur“ in Kapitel 2 des Sturmlicht-Handbuch."]},
    ende("Sind die Beziehungen festgelegt, weiter zu Teil 3.")
  ],
  npcs: {
    resi: {n:"Hellherr Resi", img:"fs/resi", merk:"Rachsüchtig, stur, imposant.", ziel:"Adolin demütigen, indem er die Kholin-Karawane vernichtet.", aus:"Resi (REH-zee; er/ihm) ist eine körperlich imposante Gestalt dank seines vollen Satzes der Splitter des Großprinz. Normalerweise trägt er gelbe Splitterrüstung, die jetzt schwarz übermalt ist, um seine Anwesenheit zu verbergen.",
      b:["Resi ist ein kampferprobter Hellaugen-Krieger mit dem Titel Königlicher Verteidiger von Thanadal samt allen Vorrechten dieses Ranges. Eine Niederlage nimmt er nie leicht, selbst wenn wenig auf dem Spiel steht, und wer ihn oder seinen Lehnsherrn seiner Meinung nach gekränkt hat, den straft er hart. Resi glaubt, er könne Rache nehmen und seine Rolle beim Angriff glaubhaft abstreiten. Sollten wider Erwarten Zeugen überleben, kann er den „Grenzscharmützel“ immer als Missverständnis bezeichnen. Gewaltsame Zusammenstöße zwischen Fürstentümern sind in der Alethi-Kultur allzu häufig."]}
  }
});
})();
