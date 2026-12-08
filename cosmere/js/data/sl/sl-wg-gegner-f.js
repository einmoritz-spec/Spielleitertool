COS.abs("sl", "gegner", [
  { id: "singer", t: "Sänger", p: 244, b: [
    {t:"bild", src:"welt/gg-singer", r:"r", x:""},
    "Sänger ähneln zwar in manchem den Menschen, doch ihre Art lebt schon viel länger auf Roschar und ist körperlich eigenständig. Ihre Haut ist von Wirbeln in Rot, Schwarz und Weiß gefärbt, den Marblings, die in ihrem Muster stark variieren und meist rot-schwarz oder rot-weiß sind; selten haben Sänger Haut in allen drei Farben. Ihr Haar ist meist orange oder rot, und ihr Körper ist wenigstens teilweise von Panzer bedeckt, oft Kopf und Arme. Die Augen sind graugrau-schwarz, und ihre kräftigen Zähne beißen sich durch Schalen.",
    "Sänger tragen ihren Namen wegen ihrer Fähigkeit, sich in besonderen Rhythmen zu verständigen, die mit Roschar selbst verbunden sind. Sie können außerdem ihre Form wandeln, indem sie sich an ein Sprengsel binden; jede Form verändert den Sänger körperlich und geistig. Für viele Sänger ist diese Fähigkeit relativ neu: Jahrtausendelang hießen sie Parscher und wurden von Menschen versklavt, nachdem man vielen Sängern Teile ihrer Identity und Connection entrissen hatte. Der Ewigsturm hat sie inzwischen geheilt und ihnen ihre volle Selbstbestimmung zurückgegeben. (Mehr zu Sängern in „Sänger und Lauscher“ in Kapitel 2.)",
    {t:"h4", x:"Formen der Sänger"},
    "Sänger haben Edelsteinherzen, die mit ihrem Brustbein verwachsen sind; sie erlauben ihnen, sich an Sprengsel zu binden und so Form, Aussehen, Fähigkeiten und Denkweise zu ändern. Jede Form hat einen bestimmten Zweck und macht den Sänger geeigneter für eine Aufgabe wie Kampf oder künstlerischen Ausdruck.",
    "Wer Sängern im Kampf begegnet, trifft am ehesten auf Warform oder Workform. In der Warform werden Sänger größer und wuchtiger und tragen einen vollen, rüstungsartigen Panzer; auch Stärke, Ausdauer und Widerstandskraft steigen. Nimbleform-Sänger sind im Kampf weniger einschüchternd und robust, aber ihre geschmeidigen Körper machen sie zu hervorragenden Spähern.",
    "Als Odiums Streitkräfte zum ersten Mal auf Dalinars Koalition trafen, waren viele Sänger kampfunerfahren oder unsicher über ihre Rolle im Konflikt. Mit dem Fortgang der Wahren Wüstwerdung sind Sängerarmeen unter der Aufsicht der unsterblichen Verschmolzene zu einem tödlichen Gegenstück menschlicher Streitkräfte geworden.",
    {t:"gegner", id:"warform", n:"Warform-Sänger", tier:1, rolle:"Rival", typ:"Mittelgroßer Humanoider",
      att:{str:3,spd:1,int:1,wil:2,awa:2,pre:2}, def:{phy:14,cog:13,spi:14},
      hp:"24 (20–28)", focus:4, inv:0, deflect:"2 (Panzer)", move:"25 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Athletics +5, Heavy Weaponry +4, Light Weaponry +3", g:"Discipline +5, Intimidation +4", s:"Leadership +4, Perception +4"}, lang:"je nach Kultur",
      merk:[
        ["Äußerer Panzer","Die Warform kann ihren Panzer wie einen Schild nutzen und damit die Aktion Brace verwenden."],
        ["Kampferfahrung","Die Warform kann in ihrem Zug die Aktion Strike zweimal nutzen."]
      ],
      akt:[
        ["Strike: Axt","A1","Angriff +4, Reichweite 5 Fuß, ein Ziel. Die Warform kann vor oder nach diesem Angriff bis zu 10 Fuß springen. **Graze:** 3 (1W6) Keen-Schaden. **Hit:** 7 (1W6 + 4) Keen-Schaden."],
        ["Strike: Kurzbogen","A1","Angriff +3, Distanz 80/320 Fuß, ein Ziel. **Graze:** 3 (1W6) Keen-Schaden. **Hit:** 6 (1W6 + 3) Keen-Schaden."],
        ["Kriegspaar-Abstimmung (Kostet 1 Focus)","REAKT","Nachdem eine andere Warform im Umkreis von 5 Fuß um diese Warform die Aktion Move genutzt hat, bewegt sich diese Warform bis zu ihrer Bewegungsrate und beendet die Bewegung im Umkreis von 5 Fuß um die andere Warform."]
      ]},
    {t:"gegner", id:"nimbleform", n:"Nimbleform-Sänger", tier:1, rolle:"Rival", typ:"Mittelgroßer Humanoider",
      att:{str:1,spd:3,int:3,wil:2,awa:3,pre:2}, def:{phy:14,cog:15,spi:15},
      hp:"20 (15–25)", focus:4, inv:0, move:"30 Fuß", senses:"20 Fuß (Sicht)",
      fk:{k:"Agility +5, Light Weaponry +5, Stealth +4", g:"Crafting +4, Deduction +5, Lore +4", s:"Perception +5, Survival +5"}, lang:"je nach Kultur",
      merk:[
        ["Tödliche Schnelligkeit","Zu Beginn jeder Szene kann der Nimbleform-Sänger, wenn er nicht Surprised ist, vor allen anderen Charakteren einen schnellen Zug machen (das zählt nicht als sein Zug in dieser Runde)."],
        ["Scharfe Sinne","Der Nimbleform-Sänger kann 1 Focus ausgeben, um einen Vorteil auf eine Perception-Probe zu erhalten (keine Aktion nötig)."]
      ],
      akt:[
        ["Strike: Streitkolben","A1","Angriff +5, Reichweite 5 Fuß, ein Ziel. **Graze:** 3 (1W6) Wucht-Schaden. **Hit:** 8 (1W6 + 5) Wucht-Schaden."],
        ["Strike: Kurzbogen","A1","Angriff +5, Distanz 80/320 Fuß, ein Ziel. **Graze:** 3 (1W6) Keen-Schaden. **Hit:** 8 (1W6 + 5) Keen-Schaden."],
        ["Erwähltes Ziel (Kostet 2 Focus)","A2","Der Nimbleform-Sänger wählt einen Feind, den er im Umkreis von 120 Fuß wahrnimmt. 1 Stunde lang macht er 3 (1W6) zusätzlichen Schaden, wenn er seinen erwählten Feind mit einem Waffenangriff trifft. Außerdem hat er einen Vorteil auf Survival-Proben, um diesen Feind aufzuspüren."]
      ]},
    {t:"box", h:"Taktik: Sänger", b:["Ein Warform-Sänger ist ein brutal effizienter Kämpfer, besonders im Kampf an der Seite seines Kriegspaars – einer anderen Warform. Kriegspaare stürzen sich mit Kriegspaar-Abstimmung gemeinsam auf ein Ziel und machen dank Kampferfahrung mehrere Axtangriffe gegen einen einzelnen Feind, um ihn zu fällen. In der Klemme sucht die Warform Entlastung im Äußeren Panzer, während ihr Kriegspaar weiterkämpft.","Nimbleform-Sänger kämpfen selten, sind aber Experten im Aufspüren von Wesen und im Erkunden eines Gebiets und nutzen die Schwäche eines Feindes leicht mit Erwähltes Ziel aus."]},
    {t:"h4", x:"Eine Kultur im Konflikt"},
    "Sänger sind eine der großen kulturellen Kräfte auf Roschar. Als von Menschen unterworfene Parscher wurden sie zu einem großen Teil des Wirtschaftsmotors vieler Nationen und Königreiche. Außerdem stehen die Lauscher – eine Gemeinschaft von Sängern aus der Stadt Narak – seit Jahren im Krieg der Abrechnung mit den Alethi. Beide Beziehungen verkompliziert die Existenz der Verschmolzenen, uralter Sänger-Seelen, die die Körper lebender Sänger besitzen können. Die Verschmolzenen, die tiefen Hass auf Menschen hegen, befehlen den neu geformten Sängern, Roschar in Odiums Namen zu erobern."
  ]},
  { id: "skybreaker", t: "Himmelsbrecher", p: 246, b: [
    {t:"bild", src:"welt/gg-skybreaker", r:"r s", x:""},
    "Die Himmelsbrecher, vielfach als Fanatiker gesehen, glauben an einen strengen Moralkodex und stellen das Gesetz über fast alles andere. Sie waren der einzige Orden, der seine Eide während der Wiedererschaffung nicht aufgab, und arbeiteten jahrtausendelang im Geheimen unter der Führung von Nale, dem Herold der Gerechtigkeit. Nach dem Ewigsturm haben Nale und die meisten anderen Himmelsbrecher beschlossen, den Sängern zu folgen, da sie als ursprüngliche Eigentümer des Landes das Recht auf Roschar hätten.",
    {t:"h4", x:"Wogenbinden"},
    "Himmelsbrecher nutzen die Wogen der Gravitation und der Division, die sie durch die Bindung an Großsprengsel erhalten. Mit Gravitation können sie Richtung und Stärke der Anziehungskraft eines Gegenstands ändern; so können sie fliegen, Wände hinauflaufen oder andere Menschen und Gegenstände davonschleudern. Mit Division können sie einen Gegenstand berühren und ihn (oder einen Teil davon) brennen, zu Staub zerfallen oder verfallen lassen, etwa um ein Muster in ein Stück Holz zu brennen. Die meisten Himmelsbrecher erhalten diese Fähigkeit erst, wenn sie das Dritte Ideal ihres Ordens sprechen; dieser Fortschritt ist gegenüber anderen Orden verlangsamt, sodass nur wenige Himmelsbrecher diese Woge erlangen.",
    {t:"bild", src:"welt/gg-skybreaker2", r:"r s", x:""},
    {t:"gegner", id:"skybreaker2", n:"Himmelsbrecher des Zweiten Ideals", tier:2, rolle:"Rival", typ:"Mittelgroßer Humanoider",
      att:{str:2,spd:3,int:2,wil:3,awa:4,pre:1}, def:{phy:15,cog:15,spi:15},
      hp:"40 (30–50)", focus:5, inv:6, move:"30 Fuß", senses:"20 Fuß (Sicht)",
      fk:{k:"Agility +6, Heavy Weaponry +5, Light Weaponry +6", g:"Deduction +5, Discipline +6, Intimidation +6, Lore +4", s:"Insight +7, Perception +6", w:"Gravitation +6 (2 Ränge)"}, lang:"je nach Kultur",
      merk:[
        ["Wahrheitssucher","Der Himmelsbrecher hat einen Vorteil auf Deduction- und Insight-Proben, um die Wahrheit festzustellen."]
      ],
      akt:[
        ["Strike: Seitenschwert","A1","Angriff +6, Reichweite 5 Fuß, ein Ziel. **Graze:** 3 (1W6) Keen-Schaden. **Hit:** 9 (1W6 + 6) Keen-Schaden."],
        ["Peitschender Schuss (Kostet 1 Investitur)","A1","Angriff +6, Distanz 30 Fuß, ein Ziel. Der Himmelsbrecher berührt einen unbeaufsichtigten Gegenstand der Größe Medium oder kleiner und schleudert ihn auf das Ziel. **Graze:** 9 (2W8) Wucht- oder Keen-Schaden. **Hit:** 15 (2W8 + 6) Wucht- oder Keen-Schaden."],
        ["Offensive Gravitation (Kostet 1 Investitur)","A1","Der Himmelsbrecher legt eine Gravitation-Probe gegen die Körperliche Verteidigung eines Ziels in Reichweite ab. Bei Erfolg bewegt er das Ziel bis zu 25 Fuß in beliebiger Richtung, und es ist bis zum Beginn seines nächsten Zuges Restrained. Trifft das Ziel einen Gegenstand oder eine Fläche, erleidet es 9 (2W8) Wucht-Schaden. Kommt das Ziel in Reichweite eines Gegenstands, den es nicht treffen wird, kann es eine Agility-Probe gegen SG 16 ablegen und bei Erfolg den Gegenstand greifen, womit die erzwungene Bewegung endet."],
        ["Gravitationsstütze (Kostet 1 Investitur)","A1","Der Himmelsbrecher erhält bis zum Beginn seines nächsten Zuges eine Flugbewegung von 25 Fuß. Zu Beginn jedes seiner Züge kann er 1 Investitur ausgeben, um den Effekt eine weitere Runde zu halten.\nAlternativ kann er einen Verbündeten bis zum Ende von dessen nächstem Zug mit einer Flugbewegung von 25 Fuß erfüllen. Dabei kann er zusätzliche Investitur ausgeben, um den Effekt um so viele Runden zu verlängern, wie er Investitur ausgegeben hat."],
        ["Regenerate (Kostet 1 Investitur)","FREI","Der Himmelsbrecher erhält 5 (1W6 + 2) Gesundheit zurück. Diese freie Aktion geht auch bewusstlos oder wenn er sonst keine Aktionen nutzen kann."],
        ["Bedrohen","REAKT","Nachdem der Himmelsbrecher von einem Angriff getroffen wurde, legt er eine Intimidation-Probe gegen die Kognitive Verteidigung des Angreifers ab. Bei Erfolg verliert der Angreifer 1 Focus."]
      ]},
    {t:"gegner", id:"skybreaker4", n:"Himmelsbrecher des Vierten Ideals", tier:4, rolle:"Rival", typ:"Mittelgroßer Humanoider",
      att:{str:"5∗",spd:"5∗",int:5,wil:4,awa:5,pre:3}, def:{phy:16,cog:19,spi:18},
      hp:"65 (50–80)", focus:6, inv:7, deflect:"5 (Strahlenden-Splitterrüstung)", move:"40 Fuß (30 Fuß ohne Splitterrüstung)", senses:"50 Fuß (Sicht)",
      fk:{k:"Agility +10∗, Heavy Weaponry +9∗, Light Weaponry +10∗", g:"Deduction +9, Discipline +8, Intimidation +9, Lore +8", s:"Insight +9, Leadership +8, Perception +8", w:"Division +8 (3 Ränge), Gravitation +9 (4 Ränge)"}, lang:"je nach Kultur",
      merk:[
        ["Strahlenden-Splitterrüstung (4 Ladungen)","Der Himmelsbrecher ist mit Splitterrüstung ausgerüstet. Bevor er Schaden nimmt, kann er eine Ladung verbrauchen (keine Aktion nötig), um seinen Deflect-Wert gegen diesen Schaden um 10 zu erhöhen. Solange die Rüstung Ladungen hat, haben alle Investierten Proben gegen den Himmelsbrecher einen Nachteil, und der Deflect-Wert der Rüstung gilt gegen alle Schadensarten. Sind die Ladungen der Rüstung aufgebraucht, sinken einige Attribute und Fertigkeiten des Himmelsbrechers um 2, ebenso die zugehörigen Modifikatoren; diese Werte sind mit einem Sternchen (∗) markiert."],
        ["Zerbrechliche Rüstung","Nachdem der Himmelsbrecher von einem Angriff getroffen wurde, kann der Angreifer {OPP} ausgeben, um die Splitterrüstung des Himmelsbrechers 1 Ladung verlieren zu lassen."],
        ["Wahrheitssucher","Der Himmelsbrecher hat einen Vorteil auf Deduction- und Insight-Proben, um die Wahrheit festzustellen."]
      ],
      akt:[
        ["Strike: Splitterklinge","A1","Angriff +9∗, Reichweite 5 Fuß, ein Ziel. **Graze:** 11 (2W10) Geist-Schaden. **Hit:** 20 (2W10 + 9) Geist-Schaden."],
        ["Peitschender Schuss (Kostet 1 Investitur)","A1","Angriff +9∗, Distanz 30 Fuß, ein Ziel. **Graze:** 13 (2W12) Keen- oder Wucht-Schaden. **Hit:** 22 (2W12 + 9∗) Keen- oder Wucht-Schaden."],
        ["Unentrinnbarer Verfall (Kostet 1 Investitur)","A2","Angriff +8, Distanz 30 Fuß, ein Ziel, das dieselbe feste Fläche berührt wie der Himmelsbrecher. **Graze:** 18 (4W8) Geist-Schaden. **Hit:** 26 (4W8 + 8) Geist-Schaden, und das Ziel muss eine Agility-Probe gegen SG 16 bestehen, sonst rostet und zerfällt seine Rüstung und verliert dauerhaft 1 Punkt Deflect-Wert. So beschädigte Rüstung lässt sich mit passenden Materialien als Downtime-Aktivität reparieren."],
        ["Gravitationsstütze (Kostet 1 Investitur)","A1","Der Himmelsbrecher erhält bis zum Beginn seines nächsten Zuges eine Flugbewegung von 40 Fuß. Zu Beginn jedes seiner Züge kann er 1 Investitur ausgeben, um den Effekt eine weitere Runde zu halten.\nAlternativ kann er einen Verbündeten bis zum Ende von dessen nächstem Zug mit einer Flugbewegung von 40 Fuß erfüllen. Dabei kann er zusätzliche Investitur ausgeben, um den Effekt um so viele Runden zu verlängern, wie er Investitur ausgegeben hat."],
        ["Offensive Gravitation (Kostet 1 Investitur)","A1","Der Himmelsbrecher legt eine Gravitation-Probe gegen die Körperliche Verteidigung eines Ziels in Reichweite ab. Bei Erfolg bewegt er das Ziel bis zu 40 Fuß in beliebiger Richtung, und es ist bis zum Beginn seines nächsten Zuges Restrained. Trifft das Ziel einen Gegenstand oder eine Fläche, erleidet es 13 (2W12) Wucht-Schaden. Kommt das Ziel in Reichweite eines Gegenstands, den es nicht treffen wird, kann es eine Agility-Probe gegen SG 16 ablegen und bei Erfolg den Gegenstand greifen, womit die erzwungene Bewegung endet."],
        ["Regenerate (Kostet 1 Investitur)","FREI","Der Himmelsbrecher erhält 7 (1W6 + 4) Gesundheit zurück. Diese freie Aktion geht auch bewusstlos oder wenn er sonst keine Aktionen nutzen kann."],
        ["Bedrohen","REAKT","Nachdem der Himmelsbrecher von einem Angriff getroffen wurde, legt er eine Intimidation-Probe gegen die Kognitive Verteidigung des Angreifers ab. Bei Erfolg verliert der Angreifer 1W4 Focus."]
      ],
      oc:["Ein Feind kann {OPP} ausgeben, um den Himmelsbrecher bis zum Ende seines nächsten Zuges an Offensiver Gravitation, Unentrinnbarem Verfall und Regenerate zu hindern.","Der SL kann {KOMP} aus der Probe eines Feindes ausgeben, damit der Himmelsbrecher Unentrinnbaren Verfall als {REAKT} nutzt."]},
    {t:"box", h:"Taktik: Himmelsbrecher", b:["Ein Himmelsbrecher des Zweiten Ideals ist ein Luftkämpfer, der Gravitation mit verheerender Wirkung einsetzt. Er beginnt den Kampf mit Gravitationsstütze, um sich einen taktischen Vorteil zu verschaffen, und nutzt dann Offensive Gravitation und Peitschenden Schuss gegen nahe und ferne Feinde. Er darf Kämpfer frei bedrohen – und ein mächtiger Himmelsbrecher des Vierten Ideals ergänzt sein Repertoire um die Woge der Division und schwächt schwer gepanzerte Feinde mit Unentrinnbarem Verfall.","Himmelsbrecher widmen sich der Suche nach Gerechtigkeit. Deshalb bevorzugen sie Feinde, die sie für Verbrecher halten, und ignorieren zunächst andere, die sie nicht festnehmen und bestrafen müssen."]}
  ]},
  { id: "sleepless", t: "Sleepless", p: 250, b: [
    {t:"bild", src:"welt/gg-sleepless", r:"r s", x:""},
    "Dysianische Aimianer gehören zu einer intelligenten, nicht menschlichen Art, die nicht auf Roschar heimisch ist. Jedes „Individuum“ eines Aimianers ist in Wahrheit ein Kollektivgeist aus vielen kleinen Wesen, den Hordelings. Dysianische Aimianer nennen sich die Sleepless, weil einige ihrer Hordelings immer wach sind.",
    "Die Hordelings eines Sleepless können sich zu jeder Form anordnen und so die Gestalt anderer Wesen nachahmen, etwa von Menschen. Die Sleepless züchten ihre Hordelings gezielt auf bestimmte Eigenschaften, damit sie sich besser in das örtliche Ökosystem einfügen, wobei diese Arbeit Generationen dauert. Manche Sleepless haben sogar Auswüchse und Körperformen gezüchtet, die menschliche Züge und Gliedmaßen überzeugend nachahmen. Auf Roschar haben die Sleepless ihre Hordelings so gezüchtet, dass sie Kremlingen ähneln. Sie können einen einzelnen Hordeling vom Hauptkörper abtrennen, sodass er sich unabhängig bewegt, aber verbunden bleibt und als Spion dient. Da ein Sleepless neue Hordelings erschaffen kann, um verlorene zu ersetzen, ist er praktisch unsterblich, solange er nicht alle wesentlichen Hordelings verliert.",
    {t:"h4", x:"Beschützer des Dawnshard"},
    "In den Heraldischen Epochen lebten die Sleepless im Silbernen Königreich Aimia. Einige überlebten die Verheerung Aimias, doch statt wie andere Überlebende von den Inseln zu fliehen, bewachten die meisten Sleepless weiter das Dawnshard-Wandbild, das unter den Ruinen von Akinah verborgen liegt. Die Sleepless kennen das größere Kosmere und wissen, dass böse Kräfte nach dem Dawnshard suchen. Zu seinem Schutz waren sie gnadenlos, sabotierten Schiffe nach Aimia und schlachteten deren Besatzungen ab.",
    "In der Wahren Wüstwerdung endete ihre Wacht, wie sie sie kannten. Eine Expedition unter Rysn Ftori erreichte Aimia, und das Dawnshard verband sich mit ihr. Während viele Sleepless sie beobachten, um die Sicherheit des Dawnshards zu gewährleisten, sind andere nun eher bereit, mit Menschen und Strahlende zusammenzuarbeiten.",
    {t:"gegner", id:"sleepless", n:"Sleepless", tier:3, rolle:"Rival", typ:"Mittelgroßer Humanoider",
      att:{str:3,spd:3,int:4,wil:4,awa:6,pre:3}, def:{phy:16,cog:18,spi:19},
      hp:"60 (40–72)", focus:6, inv:0, move:"30 Fuß", senses:"50 Fuß (Sicht)", immun:"Stunned, Surprised",
      fk:{k:"Agility +6, Stealth +7", g:"Discipline +7, Intimidation +8, Lore +6", s:"Deception +6, Insight +10, Perception +10"}, lang:"Sprache der Sleepless, zwei weitere Sprachen",
      merk:[
        ["Teilbar","Nachdem der Sleepless Wucht- oder Keen-Schaden erlitten hat, kann er sofort Teilen nutzen, um einen Hordeling auszusenden (keine Aktion nötig)."]
      ],
      akt:[
        ["Überwältigen","A1","Angriff +7, Reichweite 5 Fuß, ein Ziel. **Graze:** 7 (2W6) Keen-Schaden. **Hit:** 17 (2W6 + 10) Keen-Schaden, und hat der Sleepless mindestens 25 Gesundheit, kann er das Ziel ersticken. Beim Ersticken besetzt der Sleepless das Feld des Ziels und kann keine anderen Feinde angreifen. Zu Beginn jedes Zuges des Sleepless nimmt ein erstickendes Ziel 7 (2W6) Vital-Schaden. Nimmt der Sleepless durch einen einzigen Angriff mehr als 20 Schaden oder sinkt er unter 25 Gesundheit, lässt er das Ziel los, fällt im Umkreis von 5 Fuß um das Ziel Prone und besetzt dessen Feld nicht mehr."],
        ["Verwüsten","A2","Angriff +7, Reichweite 5 Fuß, ein Ziel. **Graze:** 11 (2W10) Keen-Schaden. **Hit:** 24 (2W10 + 13) Keen-Schaden, und das Ziel ist 2 Runden lang Afflicted [1W8 Keen]."],
        ["Verunsichern (Kostet 1 Focus)","A1","Der Sleepless verzerrt unheimlich seine Form in Richtung eines Feindes, den er im Umkreis von 30 Fuß wahrnimmt. Das Ziel muss eine Discipline-Probe gegen SG 15 bestehen, sonst verliert es 1W4 Focus."],
        ["Teilen","FREI","Der Sleepless kann den Schwarm teilen, aus dem er besteht, und verringert dabei seine Gesundheit um 5 pro ausgesandtem Hordeling. Jeder Hordeling ist ein Small-Charakter mit 5 Gesundheit, der sonst die Werte eines Sleepless nutzt. Diese Hordelings erhalten sofort eine Reaktion, können aber erst in der nächsten Runde Aktionen nutzen. Was ein Hordeling erfährt, weiß der Rest seiner Horde."],
        ["Schwarmwaffe","REAKT","Nachdem der Sleepless von einem Nahangriff getroffen wurde, können die Hordelings, aus denen er besteht, kurz die Waffe des Angreifers überschwärmen, sodass der Angreifer einen Nachteil auf seine nächste Probe gegen den Sleepless hat."]
      ],
      oc:["Ein Feind kann {OPP} ausgeben, um den Sleepless bis zum Beginn des nächsten Zuges des Feindes an Verwüsten und Schwarmwaffe zu hindern.","Der Sleepless kann {KOMP} aus der Probe eines Feindes ausgeben, um Verunsichern als {REAKT} gegen einen oder mehrere Feinde im Umkreis von 30 Fuß zu nutzen. Der Sleepless muss pro anvisiertem Feind 1 Focus ausgeben (höchstens 5)."]},
    {t:"band", h:150, x:["welt/gg-horde1","welt/gg-horde2","welt/gg-horde3"]},
    {t:"box", h:"Taktik: Sleepless", b:["Im Kampf will ein Sleepless Feinde rasch destabilisieren und überwältigen. Zuerst Verwüstet er, um anhaltenden Schaden zu beginnen, dann Überwältigt er, um den Feind zu ersticken. Jedes Mal, wenn er Wucht- oder Keen-Schaden nimmt, sendet er mit Teilbar einen Hordeling aus. Läuft der Kampf schlecht, kann ihm die Schwarmwaffe einen Vorteil verschaffen. Hat er eine Aktion übrig, verunsichert er seine Feinde oft.","Außerhalb des Kampfes nutzt der Sleepless Teilen, wenn er einen oder mehrere Hordelings zur Erkundung braucht."]}
  ]},
  { id: "soldier", t: "Soldat", p: 252, b: [
    {t:"bild", src:"welt/gg-soldiers", r:"r s", x:""},
    "Das Leben auf Roschar ist oft vom Krieg geprägt, und ohne Soldaten gibt es keinen Krieg. Während sich Schlachten auf der Weltbühne entfalten, sind manche Anführer versucht, Soldaten als entbehrlich zu behandeln und blanke Zahlen ohne Rücksicht auf die Kosten gegen den Feind zu werfen. Doch Roschars Militärmächte wären ohne ihre Soldaten am Boden nichts.",
    {t:"h4", x:"Rollen der Soldaten"},
    "Rolle und Können der Soldaten unterscheiden sich von Militär zu Militär, aber im Allgemeinen gibt es drei Gruppen: einfache Soldaten, Soldaten mit Spezialausbildung sowie Offiziere und militärische Anführer. Je nach Ausbildung, Erfahrung und Fachwissen stellt jede Art eine andere Bedrohung und Gelegenheit für ihre Gegenüber dar.",
    {t:"h4", x:"Einfache Soldaten"},
    "Die meisten Fußsoldaten sind an einer oder zwei Waffen ausgebildet und werden an der Front als Bodentruppen eingesetzt, meist um eine bestimmte Stellung oder Ressource zu erkämpfen. Die Waffen dieser Soldaten unterscheiden sich von Region zu Region stark. Im Azirischen Reich führen Soldaten Bögen, Speere und Großschilde und tragen zu ihrer Plattenrüstung bunte Kappen. In Alethkar, das das größte stehende Heer Roschars unterhält, führen die meisten Bodentruppen Speere oder Bögen, und Schwerter sind Offizieren vorbehalten. In Jah Keved sind Truppen nicht für ihre Waffen bekannt, sondern für ihre Strategie, den Feind zu zermürben, ohne direkt in den Kampf zu gehen.",
    {t:"h4", x:"Spezialisierte Soldaten"},
    "Manche rosharischen Militärs setzen spezialisierte Soldatengruppen ein. Viele davon erhalten eine eigene Ausbildung, andere müssen sich aus logistischen Gründen von den Truppen um sie herum unterscheiden. So nutzen Alethi und Azir Kavallerie, wo es Pferde gibt, und schaffen damit eine Spezialrolle für die Offiziere, die in der Kavallerie reiten, und für die Pferdeknechte, die die Tiere versorgen. Die Brückenmannschaften Alethkars sind dagegen keine geschätzten Spezialisten, tragen aber schwere Brücken, mit denen die anderen Soldaten die Schluchten der Zerbrochenen Ebenen überqueren. Diese Brückenmannschaften sind ein attraktives Ziel für feindliche Soldaten, und wegen der hohen Verluste besetzen Offiziere sie mit Versklavten, Deserteuren, Kriminellen und Menschen, die sonst nirgends hinkönnen.",
    {t:"h4", x:"Offiziere und Anführer"},
    "In der Schlacht haben die meisten rosharischen Streitkräfte Offiziere, die eine Gruppe aus Boden- und Spezialtruppen befehligen. Manche Offiziersposten haben kaum Autorität und spiegeln nur Rang und Fähigkeit des Soldaten wider, aber viele Offiziere führen große oder kleine Gruppen ihrer Mitsoldaten. Die Armee des Azirischen Reiches ist in Bataillone von etwa tausend Soldaten gegliedert. Kavalleriegruppen führen Offiziere, die Cavalrylords genannt werden und deren knallrote Hosen auf dem Schlachtfeld auffallen.",
    "Bei den Alethi, die eine militaristischere Kultur und strenge Regeln zu Kaste und sozialer Mobilität haben, sind die Offiziersrollen festgelegt, vom Sergeant (der eine Unterschwadron aus sechs bis acht Soldaten führt) bis zu Battalionlords und Generälen (die Gruppen von eintausend bzw. zweitausend Soldaten befehligen). Alethi-Offiziere müssen Hellaugen sein und sind die einzigen Armeeangehörigen, die regelmäßig Schwerter führen dürfen. Während Soldaten im Allgemeinen von Heer zu Heer ähnliche Aufgaben haben, kann sich die Rolle der Offiziere je nach Bedarf und Schwerpunkt einer Militärmacht verschieben. In Thaylenah etwa sind viele Offiziere auf Seekampf spezialisiert, weil die Nation auf Schiffe angewiesen ist.",
    {t:"h4", x:"Soldat werden"},
    "Es gibt viele Wege, Soldat zu werden: Manche folgen einer Leidenschaft oder Berufung, manche werden dazu gezwungen, andere sehen darin einen Ausweg aus schwierigen Umständen. In den Vorin-Königreichen ist der Militärdienst einer der einfachsten Wege für Menschen der unteren Klassen, aufzusteigen; dabei steigt ihr Rang in der Kaste – dem Nahn – automatisch um eins. Wer einen niedrigen genug Nahn hat, wird sogar zwangsrekrutiert, wenn seine Rolle in der Gemeinde nicht als wertvoll gilt. Auch für Hellaugen erhöht der Aufstieg als Offizier den Rang in ihrer Kaste, dem Dahn.",
    "In Schinovar leben Soldaten neben Klöstern und folgen dem General, der dem Farmer untersteht. Eine kleine Zahl Krieger dient als Akolythen von Honorbearern in den Klöstern, lernt fortgeschrittene Kampftechniken und trainiert mit den Blades selbst. In Extremfällen werden Soldaten Oathstones als Strafe gegeben, die an Schwere nur vom Tod übertroffen wird.",
    {t:"h4", x:"Die Mitreißung"},
    "Die Mitreißung ist ein Phänomen, das in einigen Regionen Roschars dokumentiert ist. Er wird von der Ungemachten Nergaoul verursacht und flößt eine Mischung aus Wettkampf- und Siegeswillen, der Fähigkeit, Schmerz und andere vom Sieg ablenkende Sorgen zu ignorieren, und gesteigerter Konzentration ein. Meist wird er mit Schlachten verbunden, kann aber jederzeit erlebt werden. Alethi-Soldaten sehnen sich besonders danach, die Mitreißung zu spüren, betrachten sie aber als zutiefst privates Erlebnis und sprechen nicht darüber, wenn sie sie erlebt haben. So berauschend die Mitreißung ist, kann sie einen Soldaten unter ihrem Einfluss zu besonders abscheulichen Taten treiben, da er ihm erlaubt, Empathie und Neigung zur Gnade in der Hitze der Schlacht zu ignorieren.",
    {t:"bild", src:"welt/gg-archer", r:"r s", x:""},
    {t:"gegner", id:"archer", n:"Bogenschütze", tier:1, rolle:"Minion", typ:"Mittelgroßer Humanoider",
      att:{str:2,spd:1,int:2,wil:1,awa:2,pre:1}, def:{phy:13,cog:13,spi:13},
      hp:"12 (9–15)", focus:3, inv:0, deflect:"1 (Leder)", move:"25 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Agility +3, Heavy Weaponry +4, Light Weaponry +3", g:"Discipline +3", s:"Perception +4, Survival +3"}, lang:"je nach Kultur",
      merk:[
        ["Minion","Die Angriffe des Bogenschützen können nicht kritisch treffen, und er ist sofort besiegt, wenn er eine Verletzung (Injury) erleidet."]
      ],
      akt:[
        ["Strike: Messer","A1","Angriff +3, Reichweite 5 Fuß, ein Ziel. **Graze:** 2 (1W4) Keen-Schaden. **Hit:** 5 (1W4 + 3) Keen-Schaden."],
        ["Strike: Langbogen","A1","Angriff +4, Distanz 150/600 Fuß, ein Ziel. **Graze:** 3 (1W6) Keen-Schaden. **Hit:** 7 (1W6 + 4) Keen-Schaden."],
        ["Anlegen","FREI","In seinem ersten Zug jeder Szene kann der Bogenschütze, wenn er nicht Surprised ist, die Aktion Gain Advantage als {FREI} nutzen."],
        ["Lähmender Schuss (Kostet 1 Focus)","REAKT","Bewegt sich ein Feind, den der Bogenschütze wahrnimmt, während dieser im Umkreis von 150 Fuß um ihn ist, macht der Bogenschütze einen Langbogen-Angriff gegen ihn. Bei einem Hit ist das Ziel zusätzlich bis zum Ende des nächsten Zuges des Bogenschützen Immobilized."]
      ]},
    {t:"gegner", id:"berserker", n:"Mitreißungs-Berserker", tier:1, rolle:"Rival", typ:"Mittelgroßer Humanoider",
      att:{str:2,spd:2,int:1,wil:3,awa:2,pre:2}, def:{phy:14,cog:14,spi:14},
      hp:"22 (18–26)", focus:5, inv:0, deflect:"2 (Brustpanzer)", move:"25 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Athletics +4, Heavy Weaponry +4, Light Weaponry +3", g:"Intimidation +5", s:"Leadership +3, Perception +4"}, lang:"je nach Kultur",
      merk:[
        ["Ansteckender Mitreißung","Würfelt ein Feind bei einer Angriffsprobe gegen den Berserker eine {KOMP}, erhält er +3 auf diesen W20. Ob der Angriff trifft oder verfehlt: Sind andere Charaktere im Umkreis von 5 Fuß um den Berserker, muss der Feind einen wählen. Der Angriff des Feindes streift auch den gewählten Charakter (ohne Focus auszugeben)."]
      ],
      akt:[
        ["Strike: Langschwert","A1","Angriff +4, Reichweite 5 Fuß, ein Ziel. **Graze:** 4 (1W8) Keen-Schaden. **Hit:** 8 (1W8 + 4) Keen-Schaden, und ist das Ziel Prone, nimmt es 4 (1W8) zusätzlichen Schaden."],
        ["Strike: Dolch","A1","Angriff +3, Distanz 20/60 Fuß, ein Ziel. **Graze:** 2 (1W4) Keen-Schaden. **Hit:** 5 (1W4 + 3) Keen-Schaden."],
        ["Schildstoß (Kostet 1 Focus)","A1","Der Berserker legt eine Athletics-Probe gegen die Körperliche Verteidigung eines Charakters der Größe Large oder kleiner im Umkreis von 5 Fuß ab und wirft ihn bei Erfolg Prone."],
        ["Berserkerwut (Kostet 2 Focus)","FREI","Die Mitreißung rast im Berserker. Sein nächster Strike trifft jeden Charakter im Umkreis von 5 Fuß um ihn und macht bei einem Hit 3 (1W6) zusätzlichen Schaden."],
        ["Ausholen (Kostet 1 Focus)","REAKT","Nachdem ein Feind im Umkreis von 5 Fuß den Berserker angegriffen hat, fügt der Berserker dem Angreifer 4 (1W8) Keen-Schaden zu."]
      ]},
    {t:"gegner", id:"spearinf", n:"Speerinfanterie", tier:1, rolle:"Minion", typ:"Mittelgroßer Humanoider",
      att:{str:2,spd:2,int:1,wil:1,awa:2,pre:1}, def:{phy:14,cog:12,spi:13},
      hp:"14 (11–17)", focus:3, inv:0, deflect:"2 (Kette)", move:"25 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Athletics +4, Heavy Weaponry +4, Light Weaponry +3", g:"Discipline +2, Intimidation +3", s:"Perception +4"}, lang:"je nach Kultur",
      merk:[
        ["Minion","Die Angriffe der Speerinfanterie können nicht kritisch treffen, und sie ist sofort besiegt, wenn sie eine Verletzung (Injury) erleidet."],
        ["Militärischer Drill","Zu Beginn jeder Szene erhält die Speerinfanterie, wenn sie ihren Schild hat und nicht Surprised ist, bis zum Beginn ihres ersten Zuges die Vorteile der Aktion Brace."],
        ["Militärische Taktik","Einmal pro Runde kann die Speerinfanterie 1 zusätzlichen Focus ausgeben, um die Reaktion Aid oder Reactive Strike zu nutzen, ohne ihre Reaktion (↻) zu verbrauchen."]
      ],
      akt:[
        ["Strike: Kurzspeer","A1","Angriff +3, Reichweite 5 Fuß, ein Ziel. **Graze:** 4 (1W8) Keen-Schaden. **Hit:** 7 (1W8 + 3) Keen-Schaden, und ist das Ziel Prone, nimmt es 4 (1W8) zusätzlichen Keen-Schaden."],
        ["Strike: Kurzbogen","A1","Angriff +3, Distanz 80/320 Fuß, ein Ziel. **Graze:** 3 (1W6) Keen-Schaden. **Hit:** 6 (1W6 + 3) Keen-Schaden."],
        ["Schildstoß","A1","Die Speerinfanterie legt eine Athletics-Probe gegen die Körperliche Verteidigung des Ziels ab und wirft es bei Erfolg Prone."]
      ]},
    {t:"box", h:"Taktik: Soldat", b:["Soldaten sind darauf trainiert, in ihren Spezialrollen auf dem Schlachtfeld wirksam zu sein. Ein Bogenschütze kämpft auf Distanz. Mit Lähmendem Schuss verschafft er sich sofort die Oberhand und setzt dann mit dem Langbogen nach.","Ein Speerinfanterist stößt Feinde mit dem Schildstoß um und trifft dann mit dem Kurzspeer. Seine Militärische Taktik kann fliehende Ziele festnageln oder Mitsoldaten stärken, je nach Schlachtverlauf.","Ein Mitreißungs-Berserker stürmt in die Schlacht, unbeirrt von furchtbaren Gegnern und sorgfältigen Befestigungen. Mit alarmierender Wildheit bahnt er sich mit Berserkerwut und Schildstoß seinen Weg, ob Freund oder Feind im Weg steht."]}
  ]}
]);
