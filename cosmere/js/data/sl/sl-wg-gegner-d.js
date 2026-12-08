COS.abs("sl", "gegner", [
  { id: "ghostblood", t: "Geisterblüter", p: 222, b: [
    {t:"bild", src:"welt/gg-ghostblood", r:"r s", x:""},
    "Die Geisterblüter sind eine Geheimorganisation. Sie betreiben zwar eine Zelle auf Roschar, stammen aber vom Planeten Scadrial und haben sich dem Schutz ihrer Heimat verschrieben. Mitglied wird nur, wen ein anderes Mitglied anwirbt. Beim Beitritt erhält jeder ein Erkennungstattoo aus drei sich überlappenden Rauten irgendwo am Körper.",
    "Die Organisation folgt einer strengen Befehlskette und festen Grundsätzen. Geisterblüter teilen Geheimnisse frei untereinander, dürfen das aber nie mit Außenstehenden tun; wer dieses Vertrauen bricht, riskiert, gejagt und getötet zu werden. Für ihr oberstes Ziel – Scadrial um jeden Preis zu verteidigen – schrecken sie nicht davor zurück, jeden zu töten, der sie behindern könnte. Sie arbeiten flexibel mit oder gegen verschiedene Personen und Fraktionen auf Roschar, je nachdem, was ihren Bedürfnissen am besten dient. Der rosharische Zweig ist etwas vom übrigen Körper abgeschnitten, und seine scadrianischen Verbindungen halten sein Vorgehen für erratisch.",
    {t:"h4", x:"Fähigkeiten und Mittel"},
    "Geisterblüter sind geschickte Infiltratoren mit Erfahrung in Täuschung, Sabotage und Attentaten. Selbst Mitglieder, die nicht von Roschar stammen, passen Aussehen und Verhalten nahtlos an rosharische Kulturen und Institutionen an. Da viele von ihnen kosmerebewusste Worldhopper sind, haben sie Zugriff auf wertvolle Technik und Mittel anderer Planeten. Weil Roschar kein Kosmerebewusstsein kennt, nutzen sie diese rätselhaften Mittel, um den Bewohnern des Planeten gegenüber im Vorteil zu sein.",
    {t:"gegner", id:"ghostblood-spy", n:"Geisterblüter-Spion", tier:1, rolle:"Rival", typ:"Mittelgroßer Humanoider",
      att:{str:0,spd:4,int:2,wil:2,awa:1,pre:2}, def:{phy:14,cog:14,spi:13},
      hp:"21 (16–26)", focus:4, inv:0, deflect:"1 (Leder)", move:"30 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Agility +5, Light Weaponry +6, Stealth +6", g:"Deduction +4, Lore +3", s:"Deception +4, Insight +3, Perception +3, Survival +2"}, lang:"je nach Kultur",
      merk:[
        ["Eingeschleust","Der Spion kann 1 Focus ausgeben (keine Aktion nötig), um sich einen Vorteil auf eine Deception-, Insight- oder Persuasion-Probe zu geben."],
        ["Giftgewöhnt","Der Spion hat einen Vorteil auf Proben, um Gifteffekten zu widerstehen. Bevor er Vital-Schaden erleidet, verringert er ihn um 2."],
        ["Schleichender Auftakt","Zu Beginn jeder Szene kann der Spion, wenn er nicht Surprised ist und sich in Deckung oder in einem Bereich befindet, in dem der Hauptsinn seiner Feinde behindert ist, eine Stealth-Probe mit Vorteil gegen die Spirituelle Verteidigung jedes Feindes ablegen, der ihn wahrnehmen kann (keine Aktion nötig). Jeder Feind, gegen den er Erfolg hat, verliert ihn aus den Augen und kann ihn nicht mehr wahrnehmen, bis der Spion angreift oder eine andere Aktion nutzt, die ihn verrät."]
      ],
      akt:[
        ["Strike: Dolch","A1","Angriff +6, Reichweite 5 Fuß oder Distanz 20/60 Fuß, ein Ziel. **Graze:** 2 (1W4) Keen-Schaden. **Hit:** 8 (1W4 + 6) Keen-Schaden."],
        ["Strike: Kurzbogen","A1","Angriff +6, Distanz 80/320 Fuß, ein Ziel. **Graze:** 3 (1W6) Keen-Schaden. **Hit:** 9 (1W6 + 6) Keen-Schaden."],
        ["Verunsichern","A1","Der Spion nutzt sein Wissen über einen Feind, den er beeinflussen kann, um ihn zu verunsichern. Kennt er eines von Zielen, Zweck oder Hindernis des Ziels, verliert das Ziel 1W4 Focus, sonst 1 Focus."],
        ["Waffe beschichten (Kostet 1 Focus)","FREI","Der Spion beschichtet Dolch oder Kurzbogen mit Gift. Der nächste Feind, den ein Angriff mit der beschichteten Waffe trifft, muss eine Athletics-Probe gegen SG 16 bestehen, sonst erleidet er 2W6 Vital-Schaden und hat 1 Minute lang einen Nachteil auf alle Proben."],
        ["Unheimliches Ausweichen (Kostet 1 Focus)","REAKT","Bevor ein Waffenangriff eines Feindes, den der Spion im Umkreis von 60 Fuß wahrnimmt, ihn trifft, weicht er aus. Der Angreifer muss 2 Focus ausgeben, sonst wird der Hit zum Fehlschlag."]
      ]},
    {t:"gegner", id:"ghostblood-enforcer", n:"Geisterblüter-Vollstrecker", tier:2, rolle:"Rival", typ:"Mittelgroßer Humanoider",
      att:{str:3,spd:3,int:2,wil:3,awa:4,pre:4}, def:{phy:16,cog:15,spi:18},
      hp:"42 (34–50)", focus:5, inv:6, move:"30 Fuß", senses:"20 Fuß (Sicht)",
      fk:{k:"Athletics +5, Heavy Weaponry +6, Light Weaponry +6", g:"Intimidation +6", s:"Deception +5, Perception +7"}, lang:"je nach Kultur",
      merk:[
        ["Giftgewöhnt","Der Vollstrecker hat einen Vorteil auf Proben, um Gifteffekten zu widerstehen. Bevor er Vital-Schaden erleidet, verringert er ihn um 2."],
        ["Skrupellos","Nachdem der Vollstrecker einen Feind Prone geworfen hat, kann er in diesem Zug einen zusätzlichen Strike gegen dieses Ziel als {FREI} machen (auch wenn er die Aktion Strike schon genutzt hat)."]
      ],
      akt:[
        ["Strike: Duellstock","A1","Angriff +6, Reichweite 5 Fuß, ein Ziel. **Graze:** 3 (1W6) Wucht-Schaden. **Hit:** 11 (1W6 + 8) Wucht-Schaden, und der Vollstrecker kann 1 Focus ausgeben, um das Ziel Prone zu werfen."],
        ["Strike: Obsidiandolch","A1","Angriff +6, Reichweite 5 Fuß, ein Ziel. **Graze:** 2 (1W4) Keen-Schaden. **Hit:** 10 (1W4 + 8) Keen-Schaden, und hatte der Vollstrecker mindestens einen Vorteil auf den Angriff, macht er 5 (2W4) Keen-Schaden extra. Bei einer Complication bricht die Waffe."],
        ["Pewter verbrennen (Kostet 1 Investitur)","A2","Der Vollstrecker nutzt die Investierten Künste einer anderen Welt und erhält bis zum Beginn seines nächsten Zuges Enhanced [Strength +2], Enhanced [Speed +2] und einen Deflect-Wert von 2. Zu Beginn jedes seiner Züge kann er 1 Investitur ausgeben, um den Effekt eine weitere Runde zu halten."],
        ["Einschüchtern (Kostet 1 Focus)","A2","Der Vollstrecker legt eine Intimidation-Probe gegen die Discipline eines Ziels ab, das er beeinflussen kann. Gelingt sie, verliert das Ziel 1 Focus und ist nicht mehr Focused."]
      ]},
    {t:"box", h:"Taktik: Geisterblüter", b:["Ein Geisterblüter-Spion beginnt den Kampf listig mit Gain Advantage und Waffe beschichten, um seinen Gegner zu schwächen. Dann greift er an und hält sich mit Verunsichern und Unheimlichem Ausweichen am Leben. In sozialen Situationen hält er mit Eingeschleust seine Tarnung aufrecht.","Ein Geisterblüter-Vollstrecker eröffnet den Kampf mit dem Duellstock; wirft er sein Ziel zu Boden, lässt ihn Skrupellos mit dem Obsidiandolch für mehr Schaden nachsetzen. Bedrohlich wirkende Feinde schüchtert er ein, und ahnt er eine harte Prügelei, verbrennt er schon zu Kampfbeginn Pewter."]}
  ]},
  { id: "guard", t: "Wache", p: 224, b: [
    {t:"bild", src:"welt/gg-guard", r:"r s", x:""},
    "Wachen sind das Rückgrat der Verteidigung in Zentren der Zivilisation und für mächtige Personen überall auf Roschar. In einer Stadt kann eine disziplinierte, gut ausgebildete Wache den Unterschied zwischen Ordnung und Anarchie machen, für eine geschützte Person den zwischen Leben und Tod.",
    "Kleine Städte haben nur wenige Wachen, wenn überhaupt, und diese stammen oft aus einer freiwilligen Miliz. Große Städte beschäftigen beträchtliche Wachtruppen, darunter organisierte Einheiten, die durch die Straßen patrouillieren, und feste Wachposten an wichtigen Orten wie Gefängnissen und Schatzkammern. Paläste und andere bedeutende Regierungsgebäude unterhalten teils eigene, spezialisierte und unabhängige Wachen. Manche Adlige heuern persönliche Wachen für ihre Anwesen an, und wichtige politische und militärische Persönlichkeiten, besonders Könige, haben Ehrengarden zu ihrem persönlichen Schutz.",
    {t:"gegner", id:"guard", n:"Wache", tier:1, rolle:"Rival", typ:"Mittelgroßer Humanoider",
      att:{str:3,spd:1,int:1,wil:2,awa:3,pre:1}, def:{phy:14,cog:13,spi:14},
      hp:"24 (19–29)", focus:4, inv:0, deflect:"2 (Kettenhemd)", move:"25 Fuß", senses:"20 Fuß (Sicht)",
      fk:{k:"Athletics +5, Heavy Weaponry +5", g:"Discipline +4, Intimidation +4", s:"Insight +4, Perception +5"}, lang:"je nach Kultur",
      merk:[
        ["Alarm schlagen!","Nachdem ein Feind, den die Wache im Umkreis von 60 Fuß wahrnimmt, eine Stealth-Probe verpatzt oder nachdem die Wache eine Probe besteht, um diesen Feind zu bemerken, erhalten diese Wache und jede verbündete Wache, die den Feind wahrnimmt, bis zum Ende der Szene den Zustand Focused."]
      ],
      akt:[
        ["Strike: Langspeer","A1","Angriff +5, Reichweite 5 Fuß, ein Ziel. **Graze:** 4 (1W8) Keen-Schaden. **Hit:** 9 (1W8 + 5) Keen-Schaden, und die Wache kann 1 Focus ausgeben, um das Ziel Prone zu werfen."],
        ["Schwächen (Kostet 2 Focus)","A2","Angriff +5, Reichweite 5 Fuß, ein Prone-Ziel. **Graze:** 9 (2W8) Wucht-Schaden. **Hit:** 14 (2W8 + 5) Wucht-Schaden."],
        ["Gemeinsam handeln (Kostet 1 Focus)","FREI","Nachdem die Wache mit einem Angriff getroffen hat, wählt sie einen Verbündeten, den sie beeinflussen kann, und treibt ihn zum Vorrücken an. Dieser Verbündete kann sofort Disengage nutzen (keine Aktion nötig)."]
      ]},
    {t:"box", h:"Taktik: Wache", b:["Eine Wache setzt ihre Ziele schnell außer Gefecht, besonders solche, die bei einem Verbrechen ertappt wurden. Sie versucht, den Gegner mit dem Langspeer Prone zu werfen und dann mit Schwächen erheblichen Schaden zu machen. In Begleitung anderer Wachen oder Verbündeter nutzt sie Gemeinsam handeln, um Gegner rasch und effizient zu überwältigen."]}
  ]},
  { id: "khornak", t: "Khornak", p: 225, b: [
    {t:"bild", src:"welt/gg-khornak", r:"r", x:""},
    "Khornaks lauern in flachen Küstengewässern und sind brutale Jäger, die im Rudel gedeihen – doch auch ein einzelner kann Furcht einflößen. Sie haben dicke Schwimmhautglieder, von Panzerstücken geschützt, acht Knopfaugen, einen gezackten Schwanz und ein zahnbewehrtes Maul, vor dem Seeleute zu Recht Angst haben.",
    "Die Bindung der Khornaks an Sprengsel lässt ihre schweren Körper durch das Wasser gleiten und kaum die Oberfläche kräuseln, obwohl ihr dicker Panzer herausragt. Am gefährlichsten sind sie auf kurze Distanz, wo sie einen gewaltigen Kiefer mit vielen Reihen gezackter Zähne entblößen, perfekt, um Beute aufzureißen, sich in Haut festzubeißen und Opfer ins Wasser zu zerren, wo das Rudel herfallen kann. Hat ein Khornak kein Rudel, spielt das kaum eine Rolle – er ertränkt einen eben allein.",
    {t:"gegner", id:"khornak", n:"Khornak", tier:1, rolle:"Rival", typ:"Mittelgroßes Tier",
      att:{str:3,spd:2,int:0,wil:2,awa:2,pre:0}, def:{phy:15,cog:12,spi:12},
      hp:"26 (20–32)", focus:4, inv:0, deflect:"2 (Panzer)", move:"25 Fuß, Schwimmen 30 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Athletics +5, Stealth +4", s:"Perception +3, Survival +4"}, lang:"keine",
      merk:[
        ["Schreckensüberfall","Zu Beginn jeder Szene muss jeder Feind, der den Khornak wahrnehmen kann, eine Discipline-Probe gegen SG 14 ablegen (keine Aktion nötig). Bei Misserfolg kann er in dieser Runde keinen schnellen Zug machen, es sei denn, er gibt 2 Focus aus."],
        ["Skrupelloser Räuber","Greift der Khornak einen Feind an und trifft, der in dieser Runde noch nicht am Zug war, macht der Angriff 1W8 zusätzlichen Schaden."]
      ],
      akt:[
        ["Strike: Zerquetschender Kiefer","A1","Angriff +5, Reichweite 5 Fuß, ein Ziel. **Graze:** 4 (1W8) Wucht-Schaden. **Hit:** 9 (1W8 + 5) Wucht-Schaden, und das Ziel ist vom Kiefer des Khornaks Restrained, solange der Khornak in 5 Fuß Nähe bleibt. Der Khornak kann 1 Focus ausgeben, um das Ziel zusätzlich Afflicted [1W4 Vital] zu machen, bis es mindestens 1 Gesundheit zurückerhält. Als {A2} kann das Ziel oder ein Charakter, der es erreichen kann, eine Agility- oder Athletics-Probe gegen SG 16 ablegen und bei Erfolg Restrained beenden.\nSolange der Khornak dieses Ziel festhält, kann er keinen weiteren Zerquetschenden Kiefer einsetzen."],
        ["Schwanzfeger","A1","Angriff +5, Reichweite 5 Fuß, ein Ziel. Der Khornak kann bis zu 2 Focus ausgeben, um ebenso viele weitere Ziele mit demselben Angriff zu treffen. **Graze:** 3 (1W6) Wucht-Schaden. **Hit:** 8 (1W6 + 5) Wucht-Schaden, und das Ziel muss eine Athletics-Probe gegen SG 15 bestehen, sonst wird es Prone geworfen."],
        ["Zerren","A1","Der Khornak bewegt sich bis zu 15 Fuß in beliebiger Richtung und zieht dabei einen von ihm Restrained gehaltenen Feind hinter sich her."]
      ]},
    {t:"box", h:"Taktik: Khornak", b:["Ein Khornak ist ein gefährlicher, tödlicher Feind. Zuerst packt und zerfleischt er seine Beute mit dem Zerquetschenden Kiefer, verstärkt durch das Schreckensüberfall. Während er diesen Feind im Kiefer hält, wehrt er andere Gegner mit dem Schwanzfeger ab und zerrt seine Beute zum Fressen davon. Entkommt ihm die Mahlzeit, jagt er sie als Skrupelloser Räuber."]}
  ]},
  { id: "larkin", t: "Larkin", p: 226, b: [
    {t:"bild", src:"welt/gg-larkin", r:"r s", x:""},
    "Larkin, auch Uralte Wächter oder Wächter der Uralten Sünden genannt, sind auf Aimia heimische Krustentiere, die fliegen und Sturmlicht fressen können. Als bedrohte Art sind sie hoch geschätzt, ihre Kadaver bringen Vermögen. Ein junger Larkin ist etwa so groß wie eine kleine Melone und hat eine Schnauze, ein Maul und schimmernde silberne Augen. Seine Flügel lassen sich aus dem Rücken ein- und ausklappen und tragen ihn über kurze Strecken. Er versteht menschliche Sprachen, kann sie etwas nachahmen und Rhythmen hören.",
    "Wie die Großschalentiere gingen Larkin einst Bindungen mit Sprengsel ein – hier mit einer großen Art Lucksprengsel auf Aimia –, um zu gewaltiger Größe heranzuwachsen. Seit der Verheerung Aimias können sie nicht mehr dorthin wandern, um die Bindungen zu knüpfen, weshalb die wenigen Larkin auf Roschar klein bleiben.",
    {t:"h4", x:"Sturmlicht-Festmahl"},
    "Larkin ziehen Sturmlicht aus Wogenbindern, Splitterrüstung und Edelsteinen und können Leerlicht aus einer Verschmolzene saugen. Wer in Splitterrüstung steckt, lässt sich nicht aussaugen, nur das Licht der Plate selbst. Außerdem können sie Licht, das sie einer Quelle entzogen haben, nicht zurückgeben, da sie sich von der Investitur ernähren.",
    "Mehrere Gründe sprechen für eine Verbindung der Larkin zu den Strahlenden Rittern: Sie fressen nicht nur Investitur, auch Wogenbinder können die Stimmung eines Larkin spüren. Die genaue Beziehung bleibt ein Rätsel, doch vielleicht gibt es eine historische Verbindung.",
    {t:"gegner", id:"larkin", n:"Larkin", tier:2, rolle:"Rival", typ:"Kleines Tier",
      att:{str:1,spd:3,int:1,wil:2,awa:3,pre:1}, def:{phy:14,cog:13,spi:14},
      hp:"14 (12–16)", focus:4, inv:5, deflect:"2 (Panzer)", move:"30 Fuß, Flug 20 Fuß", senses:"20 Fuß (Sicht)",
      fk:{k:"Agility +5", s:"Insight +4, Perception +5, Survival +4"}, lang:"versteht alle Sprachen Roschars, kann aber nicht sprechen",
      merk:[
        ["Hunger nach Licht","Der Larkin beginnt die Szene mit 1W4 Investitur statt seines üblichen Maximums von 5."],
        ["Schwache Flügel","Der Larkin kann in einem Zug nicht weiter als seine Flugbewegung fliegen, auch wenn er Move erneut nutzt."]
      ],
      akt:[
        ["Biss","A1","Angriff +5, Reichweite 5 Fuß, ein Ziel. **Graze:** 2 (1W4) Keen-Schaden. **Hit:** 7 (1W4 + 5) Keen-Schaden, und der Larkin kann 2 Focus ausgeben, um Licht saugen (keine Aktion nötig) auf dieses Ziel oder einen es erfüllenden Effekt zu nutzen. Die dafür nötige Agility-Probe gelingt ihm automatisch."],
        ["Licht saugen","A2","Ist der Larkin nicht bei voller Investitur, wählt er eines der folgenden Ziele im Umkreis von 5 Fuß und entzieht ihm Kraft:\n◆ **Gegenstand mit Ladungen.** Ein Fabrial oder anderer Gegenstand mit Ladungen verliert 2 (1W4) Ladungen.\n◆ **Gruppe von Kugeln.** Bis zu 2 (1W4) erfüllte Marks oder Brom in Reichweite verlieren das Sturmlicht oder anderes in ihnen steckendes Licht.\n◆ **Erfüllter Gegenstand oder Charakter.** Das Ziel (oder der es erfüllende Effekt) verliert 2 (1W4) Investitur.\nIst das Ziel ein Charakter oder ein von einem Charakter getragener oder gehaltener Gegenstand, muss dem Larkin eine Agility-Probe gegen die Spirituelle Verteidigung dieses Charakters gelingen, sonst wird das Ziel nicht ausgesaugt.\nDer Larkin erhält so viel Investitur zurück, wie er dem Ziel entzogen hat. Einem Charakter in erfüllter Splitterrüstung kann so keine Investitur entzogen werden, der Plate selbst aber können Ladungen entzogen werden."],
        ["Erfüllte Heilung","FREI","Der Larkin kann 1 Investitur ausgeben, um 5 (1W6 + 2) Gesundheit zurückzuerhalten."]
      ]},
    {t:"bild", src:"welt/gg-larkin2", r:"r s", x:""},
    {t:"gegner", id:"larkin2", n:"Größerer Larkin", tier:4, rolle:"Rival", typ:"Kleines Tier",
      att:{str:2,spd:5,int:2,wil:3,awa:4,pre:2}, def:{phy:17,cog:15,spi:16},
      hp:"42 (36–48)", focus:5, inv:6, deflect:"2 (Panzer)", move:"40 Fuß, Flug 40 Fuß", senses:"20 Fuß (Sicht)",
      fk:{k:"Agility +8", g:"Discipline +5", s:"Insight +6, Perception +7, Persuasion +4, Survival +6"}, lang:"versteht alle Sprachen Roschars und spricht kurze, einfache Sätze",
      merk:[
        ["Hunger nach Licht","Der Larkin beginnt die Szene mit 1W4 Investitur statt seines üblichen Maximums von 6."],
        ["Himmelsgeboren","Der Larkin löst beim Fliegen keine Reactive Strikes aus."]
      ],
      akt:[
        ["Biss","A1","Angriff +8, Reichweite 5 Fuß, ein Ziel. **Graze:** 7 (2W6) Keen-Schaden. **Hit:** 18 (2W6 + 11) Keen-Schaden, und der Larkin kann 1 Focus ausgeben, um Licht saugen (keine Aktion nötig) auf dieses Ziel oder einen es erfüllenden Effekt zu nutzen. Die dafür nötige Agility-Probe gelingt ihm automatisch."],
        ["Erfüllte Verstärkung (Kostet 1 Investitur)","A1","Der Larkin wird bis zum Ende seines nächsten Zuges Enhanced [Strength +1] und Enhanced [Speed +1]. Das erhöht vorübergehend jede seiner Körperlichen Fertigkeiten um 1, auch Angriffs- und Schadenswürfe seines Bisses. Am Ende jedes seiner Züge kann er 1 Investitur ausgeben, um den Effekt eine weitere Runde zu halten."],
        ["Licht saugen","A2","Ist der Larkin nicht bei voller Investitur, wählt er eines der folgenden Ziele im Umkreis von 10 Fuß und entzieht ihm Kraft:\n◆ **Gegenstand mit Ladungen.** Ein Fabrial oder anderer Gegenstand mit Ladungen verliert 3 (1W6) Ladungen.\n◆ **Gruppe von Kugeln.** Bis zu 3 (1W6) erfüllte Marks oder Brom in Reichweite verlieren das Sturmlicht oder anderes in ihnen steckendes Licht.\n◆ **Erfüllter Gegenstand oder Charakter.** Das Ziel (oder der es erfüllende Effekt) verliert 3 (1W6) Investitur.\nIst das Ziel ein Charakter oder ein von einem Charakter getragener oder gehaltener Gegenstand, muss dem Larkin eine Agility-Probe gegen die Spirituelle Verteidigung dieses Charakters gelingen, sonst wird das Ziel nicht ausgesaugt.\nDer Larkin erhält so viel Investitur zurück, wie er dem Ziel entzogen hat. Einem Charakter in erfüllter Splitterrüstung kann so keine Investitur entzogen werden, der Plate selbst aber können Ladungen entzogen werden."],
        ["Erfüllte Heilung","FREI","Der Larkin kann 1 Investitur ausgeben, um 7 (1W6 + 4) Gesundheit zurückzuerhalten."]
      ]},
    {t:"box", h:"Taktik: Larkin", b:["Ein Larkin ist von Natur aus eher neckisch als gewalttätig. Er hat fast ständig Hunger nach Sturmlicht und anderer Investitur, flattert umher und nutzt Licht saugen am nächstbesten brauchbaren Ziel.","Larkin sind erbittert treu. Wird ein Larkin von einem Charakter gereizt oder von einem Verbündeten gelenkt, kann er mit Biss und Licht saugen Ausrüstung oder Investitur-Vorräte angreifen. Die geraubte Kraft nutzt er für Erfüllte Heilung, und der Größere Larkin kann bei gefährlicheren Feinden auch Erfüllte Verstärkung einsetzen."]}
  ]},
  { id: "essence", t: "Midnight Essence", p: 228, b: [
    {t:"bild", src:"welt/gg-essence", r:"r s", x:""},
    "Auf Roschar ist Midnight Essence mit einer der Ungemachten verbunden: Re-Shephir, der Mitternachtsmutter. Sie ist eine schleimig schwarze Substanz, ebenso wie die Wesen, die daraus bestehen. Midnight Essence besitzt ungeheure Kraft und kann mit ihren Angriffen sogar Splitterrüstung beschädigen. Wird sie durchbohrt, blutet sie Rauch, und mit genug Schaden fällt ihre Form zusammen wie ein durchlöcherter Weinschlauch aus schwarzer Seide. Sie kann unterschiedliche Gestalten annehmen, von humanoid bis monströs, und ahmt oft nach, was sie in ihrer Umgebung sieht. Ihre Form ist fließend und kann sich amorph durch enge Spalten zwängen.",
    {t:"h4", x:"Menschliche Nachahmung"},
    "Re-Shephir nistete sich im Keller von Urithiru ein, nachdem die alten Strahlende Ritter den Turm verlassen hatten. Als die alethischen Flüchtlinge von den Zerbrochenen Ebenen die Turmstadt besetzten, begann die Ungemachte sich dafür zu interessieren, Menschen zu verstehen. Sie formte das Verhalten der Midnight Essence nach menschlichem Vorbild, vor allem nach der Gewalt, die Menschen einander antun. Wenn man sie stellte, verteidigte sich Re-Shephir mit Midnight Essence und formte sie grob zu Nachahmungen der Gestalten und Gesichter nahestehender Menschen.",
    "Re-Shephir wurde nach einer Konfrontation mit Schallan Davar, einer Lichtweberin, aus Urithiru vertrieben. Da sie einst von einer Strahlender Ritter derselben Orden versiegelt worden war, fürchten Re-Shephir und die von ihr erschaffenen Midnight-Essence-Wesen die Lightweaving.",
    {t:"gegner", id:"essence", n:"Midnight Essence", tier:3, rolle:"Rival", typ:"Mittelgroße Essenz",
      att:{str:5,spd:4,int:1,wil:4,awa:4,pre:2}, def:{phy:19,cog:15,spi:16},
      hp:"52 (42–62)", focus:6, inv:0, move:"30 Fuß", senses:"20 Fuß (Geruch)", immun:"Restrained",
      fk:{k:"Agility +8, Athletics +9", s:"Deception +4, Perception +7, Survival +8"}, lang:"keine",
      merk:[
        ["Amorph","Die Midnight Essence kann sich durch einen nur 1 Zoll breiten Raum bewegen."],
        ["Furcht vor Lightweaving","Nutzt ein Charakter im Umkreis von 60 Fuß um die Midnight Essence die Woge der Illumination, hat sie bis zum Ende ihres nächsten Zuges einen Nachteil auf Angriffswürfe."]
      ],
      akt:[
        ["Strike: Geformte Waffe","A1","Angriff +9, Reichweite 10 Fuß, ein Ziel. **Graze:** 4 (1W8) Wucht- oder Keen-Schaden. **Hit:** 16 (1W8 + 12) Wucht- oder Keen-Schaden, und die Midnight Essence kann 1 Focus ausgeben, um dem Ziel einen der folgenden Zustände zuzufügen: Afflicted [1W8 Schaden derselben Art], Disoriented, Prone oder Slowed."],
        ["Unheimliche Natur","A2","Das Gebaren der Midnight Essence verunsichert ihre Feinde. Jeder Feind im Umkreis von 5 Fuß muss eine Discipline-Probe gegen SG 14 bestehen, sonst verliert er 1 Focus."],
        ["Gewalt nachahmen","REAKT","Nachdem ein Charakter, den die Midnight Essence im Umkreis von 60 Fuß wahrnimmt, eine freie Aktion oder eine Aktion nutzt, die höchstens {A1} kostet, kopiert die Midnight Essence dieselbe Aktion grob und darf sich ein neues Ziel wählen. Sie muss ihre Form glaubhaft so verändern können, dass sie alle für die Aktion wesentlichen Gegenstände oder Kräfte nachahmt, sie kann keine Aktion nutzen, die Investitur verlangt, und sie muss Focus ausgeben, wenn die Aktion das verlangt."]
      ]},
    {t:"bild", src:"welt/gg-essence2", r:"r", x:""},
    {t:"box", h:"Taktik: Midnight Essence", b:["Eine Midnight Essence ist eine Nahkämpferin, die mit Geformter Waffe und Gewalt nachahmen die Waffen und Kampftaktiken ihrer Feinde kopiert. Wird sie umzingelt, verunsichert sie Feinde mit Unheimlicher Natur oder entkommt als Amorph dorthin, wohin man ihr nicht folgen kann."]}
  ]},
  { id: "regal", t: "Regal", p: 230, b: [
    "Ein Regal ist ein Sänger, der ein Leersprengsel gebunden und in einem Großsturm oder im Ewigsturm eine Form der Macht angenommen hat. Die meisten anderen Sänger sehen Regals als Auserwählte. Manche Regals dienen den Verschmolzenen, auch wenn sie nicht immer mit deren Befehlen einverstanden sind. Meist behalten Regals ihre Identität, doch ihre Formen der Macht machen sie anfällig für den Einfluss Odiums, der sie zwingt, ihre ererbten Rhythmen zugunsten seiner eigenen, verderbten aufzugeben.",
    "Es gibt viele Arten von Regals, aber den SC begegnen am ehesten solche in Stormform. Hier stehen zusätzlich Werteblöcke für die schwer gepanzerte Direform, die im Nahkampf dominiert, und für die rätselhafte Nightform, die eine indirekte Herausforderung darstellt.",
    {t:"h4", x:"Direform"},
    {t:"bild", src:"welt/gg-direform", r:"r s", x:""},
    "Ein Sänger, der ein Calloussprengsel bindet, erhält die Direform, eine der Regal-Formen der Macht. Schon bevor sie ihre Körperkraft mit Leerlicht steigern, sind Stärke und Zähigkeit eine Macht, die selbst die Warform an roher Kampfkraft übertrifft. Außerdem macht die Direform einen Sänger gehorsamer gegenüber Odium und seinen Verschmolzene-Kommandanten, mehr noch als andere Regals, und steigert zugleich seine Sturheit gegenüber allen anderen.",
    "Direform-Regals sind meist über sieben Fuß groß und von dicken, ineinandergreifenden, gestapelten Panzerplatten bedeckt, die einer vollen Plattenrüstung gleichen. Die Platten sind mit bösen, gekrümmten Dornen besetzt, besonders an Kopf und Schultern. Direforms haben keine Hairstrands, denn der Panzer bedeckt den größten Teil ihres Kopfes und Körpers und lässt nur Gelenke und Gesicht frei.",
    "Wegen der außerordentlichen Gefahr im Nahkampf werden sie oft als Wachen in Gebäuden aufgestellt, meist für Gefangene oder wichtige Vorräte wie Edelsteine. Mit der Eskalation des Krieges um Roschar werden aber immer mehr Direforms als schwere Infanterie auf Schlachtfeldern eingesetzt. Sie sind unglaublich stark und widerstandsfähig mit kaum Schwächen, besonders wenn Leerlicht Stärke und Schnelligkeit steigert. Ihr Panzer ist fast so zäh wie Splitterrüstung, und ihre gesteigerte Kraft kann es mit einem menschlichen Splitterträger aufnehmen. Mit ihren Panzerdornen strafen sie Feinde, die töricht genug sind, sich auf den Nahkampf einzulassen.",
    {t:"gegner", id:"direform", n:"Direform-Regal", tier:2, rolle:"Rival", typ:"Mittelgroßer Humanoider",
      att:{str:5,spd:3,int:1,wil:3,awa:3,pre:1}, def:{phy:18,cog:14,spi:14},
      hp:"42 (33–51)", focus:5, inv:5, deflect:"4 (Panzer)", move:"30 Fuß", senses:"20 Fuß (Sicht)",
      fk:{k:"Agility +5, Athletics +8, Heavy Weaponry +8, Light Weaponry +6", g:"Discipline +6, Intimidation +6", s:"Perception +5"}, lang:"je nach Kultur",
      merk:[
        ["Kampferfahrung","Die Direform kann in ihrem Zug die Aktion Strike zweimal nutzen."],
        ["Sturer Wächter","Der Direform kostet es 1 Focus weniger, dem Einfluss eines Feindes zu widerstehen."],
        ["Dornenpanzer","Die Direform kann ihren Panzer wie einen Schild nutzen und damit die Aktion Brace verwenden. Solange sie von Brace profitiert, nimmt ein Feind, der sie beim ersten Mal pro Zug mit einem Nahangriff trifft oder streift oder sie erfolgreich mit Grapple oder Shove angeht, 3 (1W6) Keen-Schaden."]
      ],
      akt:[
        ["Strike: Hammer","A1","Angriff +8, Reichweite 5 Fuß, ein Ziel. Die Direform hat einen Vorteil auf diesen Angriff, wenn sie sich in diesem Zug mindestens 10 Fuß in gerader Linie auf das Ziel zubewegt hat. **Graze:** 5 (1W10) Wucht-Schaden. **Hit:** 13 (1W10 + 8) Wucht-Schaden."],
        ["Strike: Langbogen","A1","Angriff +8, Distanz 150/600 Fuß, ein Ziel. **Graze:** 3 (1W6) Keen-Schaden. **Hit:** 11 (1W6 + 8) Keen-Schaden."],
        ["Erfüllte Verstärkung (Kostet 1 Investitur)","A1","Die Direform wird bis zum Ende ihres nächsten Zuges Enhanced [Strength +1] und Enhanced [Speed +1]. Das erhöht vorübergehend jede ihrer Körperlichen Fertigkeiten um 1, auch Angriffs- und Schadenswürfe von Hammer und Langbogen. Am Ende jedes ihrer Züge kann sie 1 Investitur ausgeben, um den Effekt eine weitere Runde zu halten."],
        ["Standhaft (Kostet 1 Focus)","REAKT","Bevor die Direform unfreiwillig bewegt oder Prone geworfen wird, ignoriert sie diesen Effekt."],
        ["Niederringen","REAKT","Löst ein Feind einen Reactive Strike der Direform aus, kann sie stattdessen versuchen, den Feind als {REAKT} zu packen (Grapple) und Focus ausgeben, als hätte sie einen Reactive Strike gemacht. Gelingt der Griff, nimmt der Feind zusätzlich 3 (1W6) Keen-Schaden von den Panzerdornen."]
      ]},
    {t:"box", h:"Taktik: Direform-Regal", b:["Ein Direform-Regal ist ein brutaler Feind, der im Nahkampf dominieren will. Solange sich kein Feind so weit nähert, dass der Regal mit dem Hammer angreifen kann, spickt er Feinde mit dem Langbogen. Kommt ein Feind näher, überbrückt die Direform die Distanz, nutzt Erfüllte Verstärkung und hämmert los, wobei sie die Aktion Brace einstreut, um den Dornenpanzer auszunutzen. Versucht ein angeschlagener Feind zu fliehen, schneidet sie ihm mit Niederringen den Fluchtweg ab."]},
    {t:"h4", x:"Nightform"},
    {t:"bild", src:"welt/gg-nightform", r:"r s", x:""},
    "Ein Sänger, der ein Nightsprengsel bindet, erhält die Nightform, eine der Regal-Formen der Macht. Sie verleiht die Voidbinding-Kraft der Zukunftssicht, mit der er unstete Visionen der Zukunft erlebt und Ereignisse in seiner Nähe beeinflussen kann.",
    "Nightform-Regals haben ungewöhnlich biegsamen, lederartigen Panzer, der fast so viel Schutz bietet wie die Warform. Er ist dunkler als gewöhnlich, näher an Schwarz als an Orangerot; im richtigen Licht schimmert die Haut darunter in kleinen Mustern. Der Panzer bedeckt fast den ganzen Körper außer dem Gesicht, und eine kapuzenartige Schale verbindet Stirn, Hinterkopf und Kopfseiten mit Schultern und Halsansatz. Meist sind sie kahl, manche haben unter der Kapuze Hairstrands.",
    "Steht eine Nightform zur Verfügung, wird sie einer Einheit von Sänger-Kriegern zugeteilt. Sie nutzt ihre Zukunftssicht als Frühwarnsystem für Feindkontakt und als Empfänger für Visionen und Weisungen Odiums und wird so zur Schlachtstrategin, die die Absichten des Feindes erkennt, bevor er überhaupt handelt.",
    "Die Nightform steigert die Physis nicht, verleiht aber außergewöhnliche Nachtsicht und beschleunigt die Aufnahme, Verarbeitung und Umsetzung von Informationen aus verschiedenen Reizen. Zusammen mit der Zukunftssicht können Nightform-Regals ihre Wahrnehmung selbst im Nahkampfgetümmel zwischen Gegenwart und naher Zukunft flackern lassen. Ganz verlässlich ist die Kraft nicht, denn es gibt zu viele Variablen und Möglichkeiten, als dass Zukunftssicht perfekt genau sein könnte. Nightforms können Ereignisse beeinflussen, doch ihre Herrschaft über das Schicksal ist alles andere als absolut. Dennoch verhindert schon die Gegenwart einer Nightform, dass Feinde mit eigener Zukunftssicht von ihrer Kraft profitieren: Jeder Blick in die Zukunft wird zur schwarzen Leere.",
    {t:"gegner", id:"nightform", n:"Nightform-Regal", tier:2, rolle:"Rival", typ:"Mittelgroßer Humanoider",
      att:{str:1,spd:3,int:4,wil:2,awa:5,pre:1}, def:{phy:14,cog:16,spi:16},
      hp:"32 (27–37)", focus:4, inv:7, deflect:"1 (Panzer)", move:"30 Fuß", senses:"50 Fuß (Sicht; Dunkelheit behindert diesen Sinn nicht)",
      fk:{k:"Light Weaponry +6, Stealth +6", g:"Deduction +8, Lore +8", s:"Insight +7, Perception +7"}, lang:"je nach Kultur",
      merk:[
        ["Schicksalskonflikt","Charaktere können keine vergangenen oder zukünftigen Ereignisse übernatürlich betrachten, bei denen der Regal anwesend ist. Außerdem sind der Regal und jeder Verbündete im Umkreis von 20 Fuß immun gegen unerwünschte Effekte, die sie zwingen würden, Würfelergebnisse neu zu würfeln oder zu ersetzen."],
        ["Blicke in die Zukunft (Kostet 1 oder mehr Investitur)","Einmal pro Runde kann der Regal, nachdem er für eine Probe gewürfelt hat, 1 oder mehr Investitur ausgeben, um ebenso viele Würfel neu zu würfeln."]
      ],
      akt:[
        ["Strike: Seitenschwert","A1","Angriff +6, Reichweite 5 Fuß, ein Ziel. **Graze:** 3 (1W6) Keen-Schaden. **Hit:** 9 (1W6 + 6) Keen-Schaden."],
        ["Strike: Kurzbogen","A1","Angriff +6, Distanz 80/320 Fuß, ein Ziel. **Graze:** 3 (1W6) Keen-Schaden. **Hit:** 9 (1W6 + 6) Keen-Schaden."],
        ["Vorhersagen (Kostet 1 Focus)","A1","Der Regal legt eine Deduction-Probe gegen die Kognitive Verteidigung eines Ziels ab, das er wahrnimmt, mit Vorteil, wenn das Ziel in dieser Runde schon gehandelt hat. Bei Erfolg haben der Regal und jeder Verbündete im Umkreis von 20 Fuß bis zum Ende des nächsten Zuges des Ziels einen Vorteil auf Reactive Strikes gegen das Ziel."],
        ["Warnende Vorahnung (Kostet 1 Investitur)","REAKT","Wenn ein Charakter, den der Regal wahrnimmt, eine Probe ablegt, aber bevor sie aufgelöst wird, kann der Regal einen W20 werfen und, wenn er möchte, einen vom Charakter für diese Probe geworfenen W20 durch die geworfene Zahl ersetzen."]
      ]},
    {t:"box", h:"Taktik: Nightform-Regal", b:["Ein Nightform-Regal ist ein schlauer, oft unberechenbarer Feind, der auf Ereignisse reagiert, bevor sie eintreten. Er hält sich gern weit von seinen Gegnern fern, bedrängt sie mit Vorhersagen und Kurzbogen und hilft seinen Verbündeten dabei. Mit Warnender Vorahnung stört er feindliche Manöver und sagt seinen Verbündeten, wo und wie sie angreifen sollen. Setzt ihm ein Feind zu, nutzt er Blicke in die Zukunft für verheerende Schläge."]},
    {t:"h4", x:"Stormform"},
    {t:"bild", src:"welt/gg-stormform", r:"r s", x:""},
    "Ein Sänger, der ein Sturmsprengsel bindet, erhält die Stormform, eine der Regal-Formen der Macht. Die Lauscher wurden am Ende des Zeitalters der Einsamkeit dazu gebracht, diese Form zurückzufordern. Mit ihrer Kraft beschworen sie den Ewigsturm und brachten die Verschmolzenen und Leersprengsel nach Roschar zurück, womit die Wahre Wüstwerdung begann.",
    "Die Stormform verleiht eine unauffällige Rüstung, die den Sänger fast so gut schützt wie der klobige Schutz der Warform. Dornenbesetzter Panzer betont sie und macht sie schwer zu packen. Die Luft um Stormform-Sänger ist oft von Blitzen roten Lichts elektrisiert. Sie dienen als Frontsoldaten zur Verstärkung regulärer Truppen, aber auch als Elite für speziellere Aufgaben.",
    "Trotz ihrer schlanken Erscheinung kann die Stormform die Stärke der Warform übertreffen, sodass ein Sänger mühelos Schluchten überspringt. Ihre größte Macht ist die Fähigkeit, Blitze zu rufen und Feinde zu elektrisieren, wobei ihr genauer Einsatz große Konzentration erfordert. Gegen Wasser ist die Stormform schwach: Kleine Mengen hält sie mit großer Mühe aus, doch ist sie durchnässt, kann sie nicht einmal Blitze rufen, bis sie ganz getrocknet ist.",
    {t:"gegner", id:"stormform", n:"Stormform-Regal", tier:2, rolle:"Rival", typ:"Mittelgroßer Humanoider",
      att:{str:2,spd:4,int:2,wil:4,awa:1,pre:3}, def:{phy:16,cog:16,spi:14},
      hp:"40 (30–50)", focus:6, inv:5, deflect:"1 (Panzer)", move:"30 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Agility +7, Athletics +5, Light Weaponry +6", g:"Discipline +6, Intimidation +7", s:"Perception +4"}, lang:"je nach Kultur",
      merk:[
        ["Wasserschwäche","Solange die Stormform von Wasser durchnässt ist, kann sie Blitzschlag und Elektrische Ladung nicht nutzen."],
        ["Dornenpanzer","Solange die Stormform durch die Aktion Grapple oder einen ähnlichen Effekt Restrained ist, ist der Charakter, der sie festhält, Afflicted [1W8 Keen]."]
      ],
      akt:[
        ["Strike: Kurzspeer","A1","Angriff +6, Reichweite 5 Fuß, ein Ziel. **Graze:** 4 (1W8) Keen-Schaden. **Hit:** 10 (1W8 + 6) Keen-Schaden."],
        ["Blitzschlag (Kostet 1 Investitur)","A2","Angriff +7, Distanz 60 Fuß, ein Ziel. Dieser Angriff hat einen Nachteil, es sei denn, der Regal gibt 1 Focus aus, um ihn zu ignorieren. **Graze:** 8 (2W8) Energie-Schaden. **Hit:** 15 (2W8 + 7) Energie-Schaden."],
        ["Sturmsprung (Kostet 1 Investitur)","A1","Der Regal springt bis zu 60 Fuß weit. Landet er im Umkreis von 5 Fuß eines Feindes, kann er die Aktion Gain Advantage als {FREI} nutzen."],
        ["Elektrische Ladung","FREI","Nachdem der Regal die Aktion Move genutzt hat, ist er bis zum Beginn seines nächsten Zuges elektrisch aufgeladen. Aufgeladen ist er immun gegen Energie-Schaden, und wann immer ein Feind im Umkreis von 5 Fuß den aufgeladenen Regal mit einem Angriff trifft, nimmt der Angreifer 4 (1W8) Energie-Schaden."]
      ]},
    {t:"box", h:"Taktik: Stormform-Regal", b:["Ein Stormform-Regal ist ein schlauer Feind, spezialisiert darauf, Distanzen zu überbrücken und sich zu verteidigen. Er springt mit Sturmsprung zu einem schwach wirkenden Feind, in der Hoffnung, ihn dazu zu verleiten, durch die Elektrische Ladung Schaden zu nehmen. Währenddessen wechselt er zwischen Kurzspeer und Blitzschlag, um verletzte Feinde zu treffen."]}
  ]}
]);
