COS.abs("sl", "abenteuern", [
  { id: "schaden", t: "Schaden und Tod", p: 295, b: [
    "Die Gefahr von Injury oder Tod ist während der Wahre Wüstwerdung fast allgegenwärtig. Diese Regeln beschreiben, wie ihr mit Schaden und Injuries umgeht.",
    {t:"h", x:"Schaden"},
    "Wird dir Schaden zugefügt, verringerst du deine aktuelle Health um diesen Betrag (siehe „Health“ in Kapitel 3). Trägst du Rüstung, verringert dein Deflect-Wert je nach Schadensart womöglich den erlittenen Schaden (siehe „Deflect“ in Kapitel 3).",
    "Sinkst du auf 0 Health, wirst du Unconscious und erleidest eine Injury (siehe unten) – damit droht dir eine schwere Injury oder der Tod. Jedes Mal, wenn du bei 0 Health Schaden nimmst, erleidest du eine weitere Injury. Tötet dich deine Injury nicht, bleibst du Unconscious, bis du Health zurückerhältst oder dich entscheidest, wieder zu Bewusstsein zu kommen (siehe „Zustände“).",
    {t:"h4", x:"Schadensarten"},
    "Verschiedene Waffen, Wogen und andere Effekte verursachen verschiedene Schadensarten. Die meisten Effekte nennen ihre Schadensart. Verursacht ein Effekt „zusätzlichen Schaden“, ohne die Art zu nennen, ist es dieselbe Art wie der zugrunde liegende Schaden.",
    "Die Art ändert einen Effekt meist nicht, doch andere Regeln können manche Schadensarten betreffen. Gibt dir deine Rüstung etwa einen Deflect-Wert, verringert er Energy-, Impact- und Keen-Schaden (siehe „Rüstung“ in Kapitel 7). Ebenso sind manche Gegner gegen bestimmte Schadensarten weniger anfällig. Nutze bei der Bestimmung der Schadensart folgende Richtlinien:",
    {t:"dinge", sp:5, x:[
      {n:"Energy", hl:"Deflect", b:"Effekte von Hitze und Energie (etwa Feuer und Blitz)."},
      {n:"Impact", hl:"Deflect", b:"Effekte, die zerquetschen oder prellen (etwa ein Hammerschlag oder ein fliegender Felsbrocken)."},
      {n:"Keen", hl:"Deflect", b:"Effekte, die schneiden, stechen oder pfählen (etwa ein Dolch oder spitze Holzpfähle)."},
      {n:"Spirit", hl:"kein Deflect", b:"Effekte, die deinem körperlichen und spirituellen Selbst schaden – meist durch Splitterklingen, aber auch durch einige Wogen."},
      {n:"Vital", hl:"kein Deflect", b:"Effekte, die deine Konstitution auf die Probe stellen (etwa Gift, Ersticken und extreme Kälte)."}
    ]},
    {t:"h", x:"Injuries"},
    "Deine Health steht für dein allgemeines körperliches Wohlbefinden und deine Ausdauer, wie in Kapitel 3 beschrieben. Erhältst du Health zurück, heilen kleinere Wunden wie Schrammen und Prellungen rasch. Erleidest du aber besonders schwere Verletzungen, bekommst du womöglich eine Injury, die lange zum Heilen braucht – oder nie heilt.",
    {t:"h4", x:"Eine Injury erleiden"},
    "Du erleidest immer eine Injury, wenn du auf 0 Health sinkst und wenn du bei 0 Health Schaden nimmst. Auch andere Effekte (etwa Talente und Waffen-Traits) können Injuries verursachen, und der SL kann eine Injury verhängen, wenn die Geschichte es verlangt.",
    {t:"h4", x:"Injury-Würfe"},
    "Erleidest du eine Injury, musst du einen Injury-Wurf machen. Wichtige NPCs, etwa wiederkehrende Figuren, machen Injury-Würfe auf dieselbe Weise. (Zu weniger wichtigen NPCs siehe „Kleinere NPCs und Injuries“.)",
    "Ein Injury-Wurf ist keine Fertigkeitsprobe. Würfle stattdessen einen W20 und wende folgende Modifikatoren an:",
    {t:"dl", x:[
      ["Rüstung","Addiere den Deflect-Wert deiner getragenen Rüstung."],
      ["Fähigkeiten","Addiere passende Modifikatoren aus Talenten oder anderen Fähigkeiten."],
      ["Injuries","Ziehe für jede Injury, die du schon hast, 5 ab. (Anders als bei Fertigkeitsproben kann das Ergebnis eines Injury-Wurfs negativ sein!)"]
    ]},
    "Vergleiche das Ergebnis mit der Tabelle „Verletzungsdauer“, um die Dauer deiner Injury zu bestimmen, und bestimme dann unter „Wirkung von Injuries“ ihre Folgen.",
    {t:"skala", h:"Verletzungsdauer", x:[
      ["−6 oder weniger","Death","Du stirbst (siehe „Tod“).",0],
      ["−5 bis 0","Permanent Injury","Du erleidest eine dauerhafte Injury.",0.6],
      ["1 bis 5","Vicious Injury","Vorübergehende Injury für 6W6 Tage.",1.3],
      ["6 bis 15","Shallow Injury","Vorübergehende Injury für 1W6 Tage.",2.4],
      ["16+","Flesh Wound","Vorübergehende Injury bis nach einer Long Rest.",3.8]
    ]},
    {t:"h4", x:"Wirkung bestimmen"},
    {t:"bild", src:"regeln/ab-lopen", r:"r k"},
    "Jede Injury bleibt, bis sie heilt (bei dauerhaften Injuries womöglich für immer). Erleidet dein Charakter eine Injury, bestimmst du ihre Wirkung. Überlege dazu, was sie verursacht hat und welche Geschichte du für deinen Charakter erzählen willst.",
    "Die Tabelle „Wirkung von Injuries“ schlägt Wirkungen und passende Beschreibungen vor. Wähle einen beliebigen Eintrag, würfle einen W8 oder entwickle mit dem SL eine eigene Wirkung.",
    {t:"tbl", h:"Wirkung von Injuries", head:["W8","Wirkung","Erzählvorschläge"], rows:[
      ["1–2","Exhausted [−1]","Jede Injury, die deine allgemeine Ausdauer senkt."],
      ["3","Exhausted [−2]","Jede Injury, die deine allgemeine Ausdauer senkt."],
      ["4–5","Slowed","Verletztes Bein oder Fuß oder jede Injury, die deine allgemeine Geschwindigkeit senkt."],
      ["6","Disoriented","Kopfverletzung oder großflächige Verletzung, die deine Sinne überwältigt."],
      ["7","Surprised","Überwältigt vom Schock einer Verletzung."],
      ["8","Nur eine Hand nutzbar","Verletzter Arm oder Hand oder jede Injury, die deine allgemeine Koordination senkt."]
    ]},
    {t:"zitat", x:"Er sog so viel Sturmlicht ein, dass die Sphären in seiner Hand warm wurden, während sich zarter Frost über seine Finger legte. Seine Haut leuchtete. Die Macht in ihm drängte nach außen, in den Stumpf, wo einst sein linker Arm gewesen war."},
    {t:"dinge", sp:2, x:[
      {n:"Kleinere NPCs und Injuries", b:[
        "Erleidet ein kleinerer NPC eine Injury, ist er sofort besiegt. Passt es zur Geschichte, entscheidet der SC, der die Injury zufügt, ob der NPC stirbt oder nur mit einer Injury Unconscious wird. Ist er Unconscious, kann er erst wieder zu Bewusstsein kommen, wenn er aus einer anderen Quelle mindestens 1 Health zurückerhält; anders als SCs können NPCs nicht selbst entscheiden, aufzuwachen.",
        "Nach Ermessen des SL sind NPCs, die für die Szene oder die größere Geschichte wichtig sind, durch eine Injury womöglich nicht besiegt und können von Verbündeten wiederbelebt werden und in den Kampf zurückkehren."
      ]},
      {n:"Von Injuries genesen", b:[
        "Vorübergehende Injuries heilen nach der angegebenen Dauer – oder doppelt so schnell, wenn du in der Downtime genest (siehe „Downtime“). Einige Talente und andere Effekte können eine Injury ebenfalls heilen.",
        "Dauerhafte Injuries heilen ohne übernatürliches Eingreifen nicht, doch dein Charakter kann sich an Injuries gewöhnen, auch an dauerhafte. Der Verlust einer Gliedmaße oder eines gewohnten Sinns bringt gewiss praktische Herausforderungen, doch du kannst dich mit Training, Übung, speziellen Fabrialen oder der Unterstützung deiner Lieben anpassen."
      ]}
    ]},
    {t:"box", h:"Injuries und Behinderungen", b:[
      "Charaktere können auf ihren Abenteuern Injuries erleiden, doch jeder Spieler darf jede Injury-Wirkung ablehnen und etwas anderes wählen, das zu seiner Geschichte passt. Die Injury-Regeln sind weder dafür gedacht, neue Charaktere mit Behinderungen zu erschaffen, noch dafür, abzubilden, wie Charaktere mit Behinderungen in diesem Spiel funktionieren.",
      "Erschaffst du etwa einen Charakter, der nicht alle Sinne voll nutzen kann (etwa einen blinden Charakter), erhältst du nicht die Condition Disoriented. Du folgst stattdessen den allgemeinen Erschaffungsregeln (sofern du nichts anderes wählst), denn man geht davon aus, dass du verschiedene Techniken und Hilfsmittel für den Alltag hast. Erzählerisch hast du vielleicht gewisse logische Einschränkungen, weil du nicht sehen kannst – aber auch gewisse Vorteile, etwa weil du nicht auf Sicht angewiesen bist und dich rein optische Illusionen nicht täuschen. Nutzt dein Charakter ein Mobilitätshilfsmittel wie ein Freechair-Fabrial (siehe Kapitel 7), richtet sich deine Bewegungsrate wie bei jedem Charakter nach deiner Speed.",
      "Ebenso kannst du nach einer dauerhaften Injury auf deinen Abenteuern lernen, sie auszugleichen, und die Wirkung der Conditions entfernen, die sie verursacht hat. In der Geschichte erlebst du weiterhin die erzählerischen Folgen der Injury, hast aber Wege gefunden, dich anzupassen – und um das darzustellen, kannst du die regeltechnische Condition der Injury sogar entfernen."
    ]},
    {t:"box", h:"Injuries und Behinderungen darstellen", b:[
      "Erleidest du eine Injury, recherchiere ruhig, wie reale Menschen sich an ähnliche Verletzungen und Behinderungen angepasst haben, und versuche, sie realistisch und ohne Stereotype darzustellen. Autobiografische Quellen bieten den besten Einblick. Der SL kann mit dir die regeltechnischen Folgen einer Injury ausarbeiten, doch du solltest das Gespräch leiten – und anders als in den meisten Bereichen des Spiels hast immer du das letzte Wort, wie eine Injury deinen Charakter beeinflusst.",
      "**Sturmlicht und Behinderungen.** Sturmlicht kann nahezu jede Wunde heilen (etwa mit dem Talent Wound Regeneration der Woge Progression). Diese Heilung geschieht jedoch, indem dein körperliches Selbst an dein spirituelles Selbst angeglichen wird – will ein Charakter einen Teil seiner selbst nicht verändern, gibt es für Sturmlicht nichts zu heilen. Für manche Menschen ist ihre Behinderung etwa Teil ihrer Identität; dann heilt Sturmlicht sie womöglich nicht, weil sie bereits ganz sind."
    ]},
    {t:"h4", x:"Tod und Infusionen"},
    "Stirbst du, enden deine aktiven Woge-Effekte, sofern sie nicht jede Runde Investitur verbrauchen. Alle anderen Infusionen auf deinem Körper oder auf Gegenständen bleiben aber bestehen, bis ihre Investitur aufgebraucht ist.",
    {t:"h", x:"Tod"},
    {t:"bild", src:"regeln/ab-tod", r:"r k"},
    "Spielercharaktere sind zäh und überstehen meist mehrere schwere Injuries, bevor sie ihnen erliegen. Wie unter „Injury-Würfe“ beschrieben, bringt aber jede Injury deines Charakters einen Malus auf künftige Injury-Würfe und erhöht seine Todesgefahr erheblich.",
    "Stirbt dein Charakter, kann er sich gerade lang genug ans Bewusstsein klammern, um seine letzten Worte zu sprechen: eine letzte Weisheit, ein letzter Scherz, ein letzter Abschied. Dann verlässt sein Cognitive Aspect die körperliche Form, verweilt kurz in Schadesmar und kehrt danach mit seiner Seele ins spirituelle Reich zurück, aus dem sie kam.",
    "Ist diese Szene vorbei, möchtest du vielleicht beschreiben, wie die Seele deines Charakters ins Beyond übergeht. Das ist eine Gelegenheit für einen nachdenklicheren, friedlichen Abschied. Ob dein Charakter erwartet, sich dem Kampf um die Rückeroberung der Tranquiline Halls anzuschließen, oder sanft ins Nichts zu gleiten – hier endet seine Reise, und ihr letztes Ziel bleibt unbekannt.",
    {t:"h4", x:"Rückkehr ins Leben"},
    "In seltenen Fällen können Kräfte wie die Old Magic eine verweilende Seele wieder mit ihrem Körper verbinden. Je stärker ein Mensch im Moment seines Todes Invested ist, desto länger verweilt seine Seele. Eine Seele muss jedoch bereit sein, wieder verbunden zu werden.",
    {t:"box", h:"SL-Tipp: SCs in Lebensgefahr bringen", b:[
      "In manchen Rollenspielen ist der Tod nur eine Unannehmlichkeit – doch in Sturmlicht-Geschichten ist er, von wenigen Ausnahmen abgesehen, endgültig. Deshalb sollten SL gut überlegen, wann sie Charaktere in echte Lebensgefahr bringen.",
      "Trifft ein Spieler außerhalb des Kampfes eine Entscheidung, die sicher zum Tod eines SC führen würde, erwäge eine Warnung außerhalb des Spiels. Im Kampf bietet das Injury-System bedeutsame Risiken und Folgen jenseits des Todes. Ein Spieler möchte aber vielleicht die Geschichte eines edlen Opfers erzählen; dann kann sein Charakter sich entscheiden, trotz Injuries weiterzukämpfen und sich in Gefahr zu begeben! Das ist dann die Wahl des Spielers – und die führt meist zu einem weit befriedigenderen Ende als ein Tod durch Zufall."
    ]}
  ]},
  { id: "rast", t: "Rast und Nahrung", p: 299, b: [
    {t:"bild", src:"regeln/ab-rast", r:"r k"},
    "Zwischen den Szenen findest du (hoffentlich) Zeit, dich auszuruhen und zu erholen. Dann kannst du Kraft schöpfen, essen, deine Wunden versorgen und die kommenden Tage planen. Es gibt zwei Arten von Rast: Short Rests und Long Rests.",
    {t:"zitat", x:"Felsbrocken krachten über ihnen herab, zerschellten an den Plateaus, brachen Stücke ab und schleuderten sie um ihn herum in die Tiefe. Der Wind tobte. Unter ihm schwoll das Wasser an und stieg ihm entgegen. Er klammerte sich an Schallan, doch ihre nassen Hände begannen zu rutschen. Und dann, in einem plötzlichen Aufwallen, wurde ihr Griff fester."},
    {t:"dinge", sp:2, x:[
      {n:"Short Rest", hl:"1 Stunde+", b:[
        "Eine Short Rest ist jeder ungestörte Zeitraum von einer Stunde oder länger, in dem du dich entspannen, erholen und deine Wunden versorgen kannst.",
        "**Health und Focus wiederherstellen.** Nach einer Short Rest kannst du deinen Recovery Die würfeln, um zu bestimmen, wie gut du dich erholst (zur Größe siehe „Willpower“ in Kapitel 3). Addiere das Ergebnis zu deiner aktuellen Health, deinem aktuellen Focus oder verteile es auf beide. Würfelst du etwa eine 5, stellst du vielleicht 3 Health und 2 Focus wieder her.",
        "**Alternativen.** Du kannst auf deine eigene Erholung verzichten und die Rast für einen der folgenden Vorteile nutzen:",
        {t:"ul", x:[
          "**Andere versorgen.** Du leistest einem oder mehreren willigen Verbündeten, mit denen du rastest, medizinische Hilfe. Sie addieren deinen Medicine-Modifikator zu ihrem Recovery-Die-Wurf.",
          "**Sammeln.** Du nutzt Survival, um Vorräte zu sammeln (siehe „Survival“ in Kapitel 3).",
          "**Anderes.** Willst du etwas erledigen, während der Rest der Gruppe rastet, kannst du auf die Vorteile der Rast verzichten. Alles, was eine Fertigkeitsprobe erfordert, ist meist zu anstrengend, um dabei auch zu rasten."
        ]},
        "**Weitere Effekte.** Manche Talente und andere Effekte kannst du während oder nach einer Short Rest nutzen oder aktivieren. Sofern nicht anders angegeben, profitierst du davon auch, wenn du Health und Focus wiederherstellst (oder eine der Alternativen nutzt)."
      ]},
      {n:"Long Rest", hl:"8 Stunden+", b:[
        "Eine Long Rest ist jeder ungestörte Zeitraum von acht Stunden oder länger, in dem du dich wirklich erholst. Meist gehört etwas Entspannung und eine volle Nacht Schlaf dazu – oder ein halber Tag Schlaf, denn bei Einsätzen hinter feindlichen Linien muss man schlafen, wo man kann.",
        "**Health und Focus wiederherstellen.** Nach einer Long Rest erhältst du alle verlorene Health und allen verlorenen Focus zurück. Außerdem sinkt dein Exhausted-Malus um 1 (siehe „Zustände“).",
        "**Weitere Effekte.** Wie bei Short Rests aktivieren sich manche Talente und Effekte beim Rasten, und du kannst dich in derselben Rast erholen, in der du von ihnen profitierst."
      ]}
    ]},
    {t:"h", x:"Nahrung und Wasser"},
    "Isst und trinkst du nicht jeden Tag genug, kannst du Erschöpfung erleiden. Bist du in einer Gegend mit ausreichend Nahrung und Wasser unterwegs, verlangt der SL meist nicht, dass du beides eigens verfolgst, sondern geht davon aus, dass du dich ausreichend versorgst. Ist dein Zugang zu Nahrung und Wasser aber begrenzt (etwa hinter feindlichen Linien oder in Schadesmar), lässt dich der SL beides womöglich genauer verfolgen.",
    "Der Einfachheit halber werden Nahrung und Wasser pro Tag gezählt. Ein Tag Nahrung oder Wasser reicht, um einen Charakter einen Tag lang zu ernähren oder mit Flüssigkeit zu versorgen. Kannst du nicht genug essen oder trinken, treten üble Folgen auf.",
    {t:"dinge", sp:2, x:[
      {n:"Zu wenig Nahrung", hl:"Willpower Tage", b:[
        "Du kannst so viele Tage ohne Nahrung auskommen, wie deine Willpower beträgt, bevor du Folgen spürst. Für jeden weiteren Tag ohne ausreichend Nahrung wirst du Exhausted [−1]. Sinkst du dadurch auf Exhausted [−10] oder tiefer, stirbst du.",
        "Isst du eine Tagesration, beginnt die Zählung von vorn (du bleibst aber Exhausted), und du kannst wieder so viele Tage ohne Nahrung auskommen, wie deine Willpower beträgt, bevor du weitere Erschöpfung erleidest."
      ]},
      {n:"Zu wenig Wasser", hl:"sofort", b:"Ohne Wasser hältst du nicht lange durch. Für jeden Tag ohne ausreichend Wasser wirst du Exhausted [−1]. Sinkst du dadurch auf Exhausted [−10] oder tiefer, stirbst du."}
    ]}
  ]}
]);
