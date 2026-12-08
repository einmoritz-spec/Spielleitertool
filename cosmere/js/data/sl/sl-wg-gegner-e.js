COS.abs("sl", "gegner", [
  { id: "ryshadium", t: "Ryshadium", p: 234, b: [
    {t:"bild", src:"welt/gg-ryshadium", r:"r", x:""},
    "Ryshadium sind eine einzigartige Art intelligenter Pferde, gekennzeichnet durch Größe, Temperament und Verstand. Sie sind nicht nur mindestens zwei Handbreit höher als andere Pferde, sondern auch schneller, stärker und mutiger. Ihre Hufe aus Stein brauchen keine Hufeisen, und sie können einen Shardbearer in voller Plate tragen.",
    "Diese Pferde gehören zu den wenigen nicht auf Roshar heimischen Arten, die eine symbiotische Bindung mit Spren eingegangen sind. Die Bindung eines Ryshadium an ein Musicspren verleiht dem Pferd Verstand und große Zähigkeit. Das gebundene Musicspren lässt sich in die Physische Sphäre ziehen und erscheint manchmal als durchscheinende Bänder, die hinter dem Ryshadium herwehen und seine natürliche Majestät betonen. Ryshadium leben in wilden Herden, die den westlichen Teil des rosharischen Kontinents durchstreifen und sich selten nach Osten verirren. Im Shadesmar hinterlassen Ryshadium als einzige beim Laufen ein leuchtendes Nachbild.",
    {t:"h4", x:"Erwählte Reiter"},
    "Anders als gewöhnliche Pferde lassen sich Ryshadium weder zähmen noch abrichten. Sie lassen sich auch nicht einfangen oder aus der Wildnis holen, es sei denn, sie wählen einen Reiter. Ihr höherer Verstand verleiht ihnen ein gewisses Verständnis von Menschen, und Ryshadium wählen nur „würdige“ Reiter – worin die Würdigkeit besteht, ist unbekannt. Meist gehorcht ein Ryshadium nur seinem erwählten Reiter. Sie sind äußerst treu und riskieren sogar ihr Leben, um ihren Reiter zu finden und ihm zu helfen. Selten erlaubt ein Ryshadium anderen, auf ihm zu reiten, und nur, wenn man ihn von der Notwendigkeit überzeugt hat. Manchmal machen sie klaglos Ausnahmen, etwa um Verwundete in Sicherheit zu tragen. Auch wenn es selten ist, kann ein Ryshadium mehrere würdige Reiter erwählen.",
    {t:"bild", src:"welt/gg-ryshadium2", r:"r", x:""},
    {t:"gegner", id:"ryshadium", n:"Ryshadium", tier:2, rolle:"Rival", typ:"Großes Tier",
      att:{str:4,spd:5,int:1,wil:2,awa:4,pre:1}, def:{phy:19,cog:13,spi:15},
      hp:"48 (38–58)", focus:4, inv:0, move:"40 Fuß", senses:"20 Fuß (Sicht)",
      fk:{k:"Agility +8, Athletics +7", s:"Insight +7, Perception +6"}, lang:"keine",
      merk:[
        ["Lasttier","Die Tragkraft des Ryshadium beträgt 1.000 Pfund. Das Gewicht von Shardplate, die sein erwählter Reiter trägt, ignoriert es."]
      ],
      akt:[
        ["Strike: Hufe","A1","Angriff +7, Reichweite 10 Fuß, ein Ziel. **Graze:** 5 (1W10) Wucht-Schaden. **Hit:** 12 (1W10 + 7) Wucht-Schaden."],
        ["Tritt","A2","Angriff +7, Reichweite 10 Fuß, ein Ziel. **Graze:** 4 (1W8) Wucht-Schaden. **Hit:** 11 (1W8 + 7) Wucht-Schaden, und das Ziel wird 15 Fuß zurückgestoßen."],
        ["Ansturm","A2","Das Ryshadium bewegt sich bis zu 40 Fuß in gerader Linie, ohne Reactive Strikes auszulösen. Dabei kann es durch die Felder unwilliger Charaktere ziehen. Feinde auf dieser Linie müssen eine Athletics-Probe gegen SG 17 bestehen, sonst werden sie Prone geworfen und erleiden 11 (2W10) Wucht-Schaden, weil sie niedergetrampelt werden."],
        ["Treuer Gefährte","FREI","Im Umkreis von 60 Fuß um seinen erwählten Reiter kann das Ryshadium die Aktion Move als {FREI} nutzen."],
        ["Gefahrensinn (Kostet 2 Focus)","REAKT","Bevor der erwählte Reiter des Ryshadium von einem Feind angegriffen wird, den das Ryshadium wahrnimmt, kann es die Körperliche Verteidigung des Reiters gegen den Angriff um 5 erhöhen, wenn der Reiter im Umkreis von 5 Fuß um das Ryshadium ist."]
      ]},
    {t:"box", h:"Taktik: Ryshadium", b:["Nur wenige Tiere sind so intelligent, treu und stark wie ein Ryshadium. Das wilde Streitross bleibt mit Treuem Gefährten und Gefahrensinn in Reichweite seines erwählten Reiters und unterstützt ihn, ist aber auch allein ein gefährlicher Gegner. Seine Hufe teilen einen mächtigen Schlag aus, sein Tritt kontrolliert das Schlachtfeld und verschafft ihm und seinem Reiter Luft. Im richtigen Moment kann sein Ansturm verheerend sein und mehrere Feinde taumeln lassen."]}
  ]},
  { id: "yelignar", t: "Diener von Yelig-Nar", p: 236, b: [
    {t:"bild", src:"welt/gg-yelignar", r:"r s", x:""},
    "Die Ungemachte Yelig-nar, bekannt als der Blightwind, ist eines der uralten Spren Odiums. Statt sich körperlich zu manifestieren, fährt Yelig-nar in einen Amethyst-Edelstein, den ein Singer oder Mensch verschlucken kann, um sich mit ihm zu binden. Die Bindung verleiht dem Wirt unglaubliche Macht, doch er wird unausweichlich von ihr verzehrt.",
    "Bindet sich ein Mensch an Yelig-nar, wirbelt dunkler Rauch um ihn, und er kann neun Surges manipulieren und besitzt übernatürliche Kampfkraft. Der Wirt behält Persönlichkeit und Erinnerungen, doch während er Yelig-nars Kraft kanalisiert, wachsen an seinem ganzen Körper Panzerrüstung und leuchtende Amethystkristalle. Dieser Vorgang höhlt schließlich die Brust des Wirts aus und ersetzt seine Organe – auch das Herz – durch einen riesigen Edelstein, der in Odiums Licht glüht. Wird dieser Edelstein zerstört, stirbt der Wirt, und Yelig-nar entkommt seinem Körper.",
    {t:"h4", x:"Die Verzehrten"},
    "Yelig-nar war in früheren Desolations aktiv. In einer brach er in die Kanzlei Nohadons ein und tötete die Schreiber des Königs. Im Kampf konnte er nacheinander viele Wirte bewohnen und verzehren; einmal tat er das bei einem Dutzend Singern in einer einzigen Schlacht. Während der Wahren Verwüstung band er zwei Wirte. Der erste war Königin Aesudan Kholin von Alethkar, die die Ungemachte jedoch nicht beherrschen konnte; er verzehrte sie irgendwann nach der Belagerung von Kholinar. Yelig-nars zweiter Wirt war Highlord Meridas Amaram, gebunden in der Schlacht auf dem Thaylen-Feld. Er beherrschte die Ungemachte besser und konnte im Kampf auf Yelig-nars Kraft zurückgreifen, wurde aber letztlich getötet.",
    {t:"gegner", id:"yelignar", n:"Diener von Yelig-Nar", tier:4, rolle:"Boss", typ:"Großer Humanoider",
      att:{str:7,spd:6,int:4,wil:6,awa:5,pre:2}, def:{phy:23,cog:20,spi:17},
      hp:"240 (200–280)", focus:10, inv:9, deflect:"4 (Panzer)", move:"40 Fuß", senses:"50 Fuß (Sicht)", immun:"Exhausted, Stunned, Surprised",
      fk:{k:"Agility +11, Athletics +12, Heavy Weaponry +12, Light Weaponry +11", g:"Intimidation +11", s:"Perception +10", w:"Abrasion +10, Cohesion +10, Division +8, Gravitation +9, Illumination +6, Progression +9, Tension +11, Transformation +10, Transportation +8 (je 4 Ränge)"}, lang:"die des Wirts",
      merk:[
        ["Boss","Der Diener von Yelig-Nar kann jede Runde einen schnellen und einen langsamen Zug machen. Nachdem ein Feind seinen Zug beendet hat, kann er 1 Focus ausgeben, um sofort ein zusätzliches {A1} oder {FREI} zu nutzen. Außerdem kann er in seinem Zug 1 Focus ausgeben, um einen Zustand von sich zu entfernen."],
        ["Wirt des Blightwind","Stirbt der Diener von Yelig-Nar, wird seine Seele von der Ungemachten verzehrt und kann sich nicht in der Kognitiven Sphäre formen, und Yelig-nar entweicht dem Leichnam als schwarzer Rauch."],
        ["Kristallpanzer","Bevor ein Angriff den Diener von Yelig-Nar trifft, kann er 1 Focus ausgeben, um ihn zum Graze zu machen (keine Aktion nötig). Außerdem kann er seinen Panzer wie einen Schild nutzen und damit die Aktion Brace verwenden."],
        ["Beweglich","Bewegt sich der Diener von Yelig-Nar freiwillig in seinem Zug, kann er die Bewegung unterbrechen, eine andere Aktion nutzen und dann seine restliche Bewegung als {FREI} jederzeit vor Ende seines Zuges fortsetzen."]
      ],
      akt:[
        ["Strike: Shardblade","A1","Angriff +12, Reichweite 5 Fuß, ein Ziel. **Graze:** 9 (2W8) Geist-Schaden. **Hit:** 25 (2W8 + 16) Geist-Schaden, und der Diener von Yelig-Nar kann 1 Focus ausgeben, um das Ziel Prone zu werfen."],
        ["Ungemachte Division (Kostet 1 Investiture)","A2","Angriff +8 gegen Spirituell, Reichweite 5 Fuß, ein Ziel. **Graze:** 16 (3W10) Energie-Schaden. **Hit:** 24 (3W10 + 8) Energie-Schaden, und das Ziel wird Exhausted [−1]."],
        ["Ungemachte Cohesion (Kostet 1 Investiture)","A1","Der Diener von Yelig-Nar wählt einen Bereich der Größe Huge (15 Fuß) im Umkreis von 30 Fuß und verflüssigt allen Stein darin. Jeder Feind, der in diesem Bereich auf Stein steht, versinkt im Boden und ist Slowed, solange er im flüssigen Stein ist.\nZu Beginn jeder Runde kann der Diener von Yelig-Nar 1 Investiture ausgeben, um den Effekt eine weitere Runde zu halten. Tut er das nicht, erstarrt der Stein, und alle darin befindlichen Charaktere sind Immobilized. Ein gefangenes Ziel oder ein Charakter, der es erreichen kann, kann mit Use a Skill eine Athletics-Probe gegen SG 20 ablegen und bei Erfolg das gefangene Ziel befreien; sonst bleibt das Ziel gefangen, bis man es aus dem Stein gräbt."],
        ["Ungemachte Gravitation (Kostet 1 Investiture)","A1","Der Diener von Yelig-Nar wählt einen der folgenden Effekte:\n**Todessprung.** Er springt bis zu 40 Fuß, ohne Reactive Strikes auszulösen, und nutzt dann seine Shardblade als {FREI} gegen einen Charakter in Reichweite. Dabei kann er keinen Focus ausgeben, um das Ziel Prone zu werfen.\n**Flug.** Der Diener von Yelig-Nar erhält bis zum Beginn seines nächsten Zuges eine Flugbewegung von 40 Fuß. Zu Beginn jedes seiner Züge kann er 1 Investiture ausgeben, um den Effekt eine weitere Runde zu halten."],
        ["Ungemachte Transformation (Kostet 1 Investiture)","A2","Der Diener von Yelig-Nar wählt einen Bereich der Größe Huge (15 Fuß) im Umkreis von 60 Fuß und verwandelt alle Luft darin in Feuer. Jeder Charakter in diesem Bereich nimmt 11 (2W10) Energie-Schaden, und unbeaufsichtigte brennbare Gegenstände darin fangen Feuer."],
        ["Gleiten (Kostet 1 Focus)","FREI","Der Diener von Yelig-Nar bewegt sich bis zu seiner Bewegungsrate in gerader Linie."]
      ],
      oc:["Ein Feind kann {OPP} ausgeben, um die Aktion Strike als {FREI} gegen den Diener von Yelig-Nar zu nutzen. Dieser Strike zählt nicht zur Zahl der Strikes, die der Feind in seinem Zug nutzen kann.","Der SL kann {KOMP} aus der Probe eines Feindes ausgeben, damit der Diener von Yelig-Nar 2 Investiture zurückerhält und dann Ungemachte Gravitation als {REAKT} nutzt, ohne Investiture auszugeben."]},
    {t:"box", h:"Taktik: Diener von Yelig-Nar", b:["Ein Diener von Yelig-Nar kann Gruppen von Feinden verheeren oder sie trennen und einzeln besiegen. Mit Ungemachte Cohesion fängt er Gruppen ein und verbrennt sie dann mit Ungemachte Transformation. Gegen Einzelne setzt er zermürbende Taktiken aus Zuschlagen und Rückzug ein: Er überbrückt die Distanz mit Gleiten oder Ungemachte Gravitation, schlägt mit seiner Shardblade oder Ungemachte Division zu und erhebt sich dann mit Ungemachte Gravitation in die Lüfte. Der Kristallpanzer schützt ihn zusätzlich unter schwerem Beschuss.","Ein Diener von Yelig-Nar kann neun Surges nutzen – alle außer Adhesion. Der Werteblock bietet verkürzte Regeln für vier Surges; der SL kann aber die Regeln aus Kapitel 6 des Stormlight Handbook nutzen, um alle neun Surge-Fertigkeiten zu führen."]}
  ]},
  { id: "shadesmar", t: "Spren des Shadesmar", p: 238, b: [
    {t:"bild", src:"welt/gg-painspren", r:"r s", x:""},
    "Niedere Spren unterscheiden sich darin, wie sehr sie in der Physischen oder der Kognitiven Sphäre existieren. Bei denen, die vorwiegend im Shadesmar leben, ist für die Bewohner der Physischen Sphäre nur ein kleiner Teil ihres Körpers sichtbar. Die kochenden Blutpfützen, die in der Physischen Sphäre als Angerspren bekannt sind, sind in Wahrheit nur der Geifer aus dem Maul der vollen Gestalt des Spren.",
    "Im scharfen Gegensatz zu den versammelten Gesellschaften der Radiant-Spren sind die niederen Spren des Shadesmar meist nomadisch. Viele bewohnen das Perlenmeer, angezogen von Menschen und Phänomenen an den entsprechenden Orten der Physischen Sphäre. Viele von ihnen sind Emotionsspren, und mehrere ihrer Arten gelten im Shadesmar als äußerst gefährlich. Auch im Shadesmar werden Emotionsspren von Emotionen der Physischen Sphäre angezogen und zieht es sie zu den entsprechenden Orten im Shadesmar. Sie werden außerdem von Stormlight und bedeutenden Anwendungen von Surgebinding angezogen.",
    {t:"h4", x:"Erscheinungen im Shadesmar"},
    "Die meisten Spren sind auch im Shadesmar nicht gefährlich, aber manche – wie Angerspren und Painspren – können für Reisende in dieser Sphäre eine erhebliche Bedrohung sein. Angerspren werden von Wut angezogen, weshalb Reisende im Shadesmar gut daran tun, ihr Temperament zu zügeln. Sonst begegnen sie wahrscheinlich diesen geschmeidigen, sechsbeinigen Raubtieren mit peitschenartigen Schwänzen und Stacheln. Ihr zahnbewehrtes Maul geifert ständig Blut, und sie jagen im Rudel, weshalb man selten nur einem begegnet.",
    "In der Physischen Sphäre scharen sich Painspren harmlos um schmerzhafte Wunden, doch in der Kognitiven Sphäre macht ihre Anziehung durch Qual sie weit gefährlicher. Diese winzigen orangefarbenen, gesichtslosen, hageren Humanoiden sind allein schwach – doch schwärmen sie über einen verwundeten Charakter her und greifen mit sehnigen Händen hungrig zu, kann die Wirkung lähmend sein. Zu den Spren Roshars siehe „Spren“ in Kapitel 1, zu Beispielen, wie Spren in der Kognitiven Sphäre erscheinen, „Spren des Shadesmar“ in Kapitel 7.",
    {t:"gegner", id:"painspren", n:"Painspren", tier:1, rolle:"Minion", typ:"Kleine Entität",
      att:{str:1,spd:3,int:0,wil:3,awa:0,pre:0}, def:{phy:14,cog:13,spi:10},
      hp:"12 (9–15)", focus:5, inv:0, move:"30 Fuß", senses:"5 Fuß (Sicht)",
      fk:{k:"Agility +5", s:"Perception +2"}, lang:"keine",
      merk:[
        ["Minion","Die Angriffe des Painspren können nicht kritisch treffen, und es ist sofort besiegt, wenn es eine Verletzung (Injury) erleidet."],
        ["Investiture-Hunger","Das Painspren spürt die Nutzung von Investiture im Umkreis von 5 Meilen."]
      ],
      akt:[
        ["Feind packen","A2","Angriff +3, Reichweite 5 Fuß, ein Ziel. **Graze:** 2 (1W4) Wucht-Schaden. **Hit:** 5 (1W4 + 3) Wucht-Schaden, und das Painspren kann 1 Focus ausgeben, um sich an das Ziel zu heften und es Restrained zu machen, solange es in 5 Fuß Nähe bleibt. Zu Beginn des Zuges dieses Restrained-Ziels nimmt es von jedem angehefteten Painspren 2 (1W4) Vital-Schaden. Das Restrained-Ziel oder ein Charakter, der es erreichen kann, kann als {A1} eine Discipline-Probe gegen SG 10 ablegen und bei Erfolg das Ziel von einem angehefteten Painspren befreien. Solange das Painspren an einem Ziel haftet, kann es Feind packen nicht nutzen."],
        ["Schmerzsinn","REAKT","Nachdem ein Charakter im Umkreis von 60 Fuß um das Painspren Schaden genommen hat, bewegt sich das Painspren bis zu 10 Fuß auf ihn zu."]
      ]},
    {t:"bild", src:"welt/gg-angerspren", r:"r", x:""},
    {t:"gegner", id:"angerspren", n:"Angerspren", tier:2, rolle:"Rival", typ:"Mittelgroße Entität",
      att:{str:3,spd:5,int:0,wil:4,awa:2,pre:2}, def:{phy:18,cog:14,spi:14},
      hp:"38 (30–46)", focus:6, inv:0, move:"50 Fuß, Schwimmen 30 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Agility +8, Athletics +6", g:"Intimidation +7", s:"Perception +5"}, lang:"keine",
      merk:[
        ["Investiture-Hunger","Das Angerspren spürt die Nutzung von Investiture im Umkreis von 5 Meilen."]
      ],
      akt:[
        ["Strike: Biss","A1","Angriff +8, Reichweite 5 Fuß, ein Ziel. **Graze:** 5 (1W10) Keen-Schaden. **Hit:** 13 (1W10 + 8) Keen-Schaden."],
        ["Zerfleischen (Kostet 2 Focus)","A2","Das Angerspren schabt mit Klauen und Stacheln an einem Feind, den es mit seinem Schwanzumschlingen Restrained hält. Dieser Feind nimmt zu Beginn jeder Runde, solange er so Restrained ist, 11 (2W10) Keen-Schaden."],
        ["Rudelinstinkt","FREI","Im Umkreis von 5 Fuß um einen Verbündeten nutzt das Angerspren die Aktion Gain Advantage als {FREI}."],
        ["Schwanzumschlingen (Kostet 1 Focus)","REAKT","Löst ein Feind einen Reactive Strike des Angerspren aus, kann es stattdessen mit seinem Schwanz versuchen, den Feind als {REAKT} zu packen (Grapple) und Focus ausgeben, als hätte es einen Reactive Strike gemacht. Solange das Angerspren einen Feind so festhält, endet der Effekt, wenn das Ziel mehr als 5 Fuß vom Angerspren entfernt ist, wenn das Ziel eine Discipline-Probe gegen SG 14 besteht oder wenn das Angerspren Schwanzumschlingen gegen ein anderes Ziel nutzt."]
      ]},
    {t:"box", h:"Taktik: Spren des Shadesmar", b:["Ein Angerspren kann Einzelne aus der Ferne aufspüren, indem es die Wut seiner Beute spürt. Es ist ein bösartiger Angreifer, der schnell näher kommt, um zuzubeißen. Versucht ein Ziel zu fliehen, folgt die Vergeltung rasch: Mit Schwanzumschlingen fängt es seine Beute ein und verletzt sie mit Zerfleischen schwer.","Ein Painspren heftet sich an die Wunden Verletzter, nachdem es sie mit Schmerzsinn oder Investiture-Hunger gefunden hat. Mit Feind packen hält es sich fest, bleibt am Wesen hängen und fügt weiter Schaden zu, bis es besiegt ist."]}
  ]},
  { id: "shardbearer", t: "Shardbearer", p: 240, b: [
    {t:"bild", src:"welt/gg-shardplate", r:"r s", x:""},
    "Nach dem Tag der Recreance wurden die toten Shards, die die alten Knights Radiant zurückließen, zu begehrten Objekten und Machtsymbolen. In den Jahrtausenden danach, in einer Zeit ohne Radiants, wuchs die politische und militärische Macht, die Shards schufen, nur weiter. Als die Hierokratie ihre Herkunft begrub, erhielten Shards neue Mythologien und wurden zu Gaben des Almighty.",
    "Der Begriff Shardbearer bezeichnet jeden, der eine Shardblade oder Shardplate besitzt. „Voller Shardbearer“ meint jemanden mit Blade und Plate. In der modernen Zeit der Wahren Verwüstung kann Shardbearer auch ein Mitglied der neuen Knights Radiant sein, das eine lebende Blade führt oder lebende Plate trägt. Dieses Profil behandelt aber ausdrücklich Shardbearer mit toten Shards. (Mehr zu Shardblades und Shardplate in Kapitel 7 des Stormlight Handbook.)",
    {t:"h4", x:"Shardblades"},
    "Shardblades sind gewaltige Schwerter, meist sechs Fuß lang oder länger. Trotz ihrer Größe sind sie leichter als andere Klingen. Man kann sich über den Edelstein im Heft an eine tote Shardblade binden. Danach kann der Shardbearer seine Blade nach Belieben beschwören oder entlassen – wobei die erneute Beschwörung zehn Herzschläge Wartezeit verlangt. Eine Shardblade schneidet nicht lebendes Material sauber durch, hinterlässt gegen lebende Ziele aber keine körperlichen Wunden. Stattdessen schneidet sie die Seele. Von einer Shardblade verletzte Glieder werden grau, schlaff und taub, und trifft die Blade Rückgrat oder Kopf, verbrennen dem Opfer die Augen, und es stirbt.",
    {t:"h4", x:"Eine Shardblade aufhalten"},
    "Eine Shardblade aufhalten können nur eine andere Blade, Shardplate, eine Half-Shard (ein Fabrial-Schild, das einer Blade standhält) oder Aluminium. Ein geschickter Feind, der nahe genug herankommt, kann die große Reichweite der Blade zur sperrigen Last machen. Stirbt ein Shardbearer, reißt die Bindung zu seiner Blade. War die Shardblade entlassen, erscheint sie im Moment des Bruchs neben dem Leichnam.",
    {t:"h4", x:"Shardplate"},
    "Tote Shardplate wird von Stormlight aus Edelsteinen auf der Innenseite der Rüstung gespeist. Plate steigert Stärke und Schnelligkeit des Trägers enorm: Er kann weit springen, schnell rennen, erhebliche Lasten tragen und Schläge aushalten, die einen Menschen in normaler Rüstung zerquetschen würden.",
    {t:"gegner", id:"duelist", n:"Duellist-Shardbearer", tier:2, rolle:"Rival", typ:"Mittelgroßer Humanoider",
      att:{str:3,spd:4,int:2,wil:3,awa:2,pre:4}, def:{phy:17,cog:15,spi:16},
      hp:"40 (31–49)", focus:5, inv:0, move:"30 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Agility +6, Heavy Weaponry +6, Light Weaponry +7", g:"Discipline +4, Intimidation +5", s:"Insight +4, Leadership +6, Persuasion +6"}, lang:"je nach Kultur",
      merk:[
        ["Inspirierende Führung","Gelingt dem Duellisten die Aktion Gain Advantage, kann er einen Verbündeten wählen, den er beeinflussen kann. Auch dieser Verbündete erhält einen Vorteil auf die nächste Probe gegen das Ziel des Duellisten."]
      ],
      akt:[
        ["Strike: Shardblade","A1","Angriff +6, Reichweite 5 Fuß, ein Ziel. **Graze:** 9 (2W8) Geist-Schaden. **Hit:** 22 (2W8 + 6) Geist-Schaden."],
        ["Haltung wechseln (Kostet 1 Focus)","A1","Der Duellist geht in eine der folgenden Haltungen über, verliert die Wirkung einer vorherigen Haltung und erhält die der neuen:\n**Flamestance.** Solange nur ein Feind im Umkreis von 5 Fuß um den Duellisten ist und keine Verbündeten im Umkreis von 5 Fuß um ihn oder diesen Feind, kann der Duellist {FREI} nutzen, um {A1} zu erhalten, das er nur für die Aktion Gain Advantage oder eine Aktion mit Angriffsprobe ausgeben kann.\n**Windstance.** Solange zwei oder mehr Feinde im Umkreis von 5 Fuß um den Duellisten sind, kann er {FREI} nutzen, um {A1} zu erhalten, das er nur für die Aktion Disengage oder eine Aktion mit Angriffsprobe ausgeben kann."],
        ["Finte (Kostet 1 Focus)","A1","Der Duellist legt eine Heavy-Weaponry-Probe gegen die Kognitive Verteidigung eines Ziels im Umkreis von 5 Fuß ab. Gelingt sie, verliert das Ziel {REAKT} und 1W4 Focus. Misslingt sie, verliert das Ziel 1 Focus. Der Duellist kann {OPP} aus dieser Probe ausgeben, um Haltung wechseln als {FREI} zu nutzen, ohne Focus auszugeben."],
        ["Alarmierender Einblick","A1","Der Duellist liest seinen Feind mit geübter Leichtigkeit und legt eine Insight-Probe gegen die Discipline des Ziels ab. Gelingt sie, verliert das Ziel zu Beginn seines nächsten Zuges ein {A1}, oder, falls es in einem Gespräch ist, hat es einen Nachteil auf seinen nächsten Beitrag."],
        ["Neu positionieren (Kostet 1 Focus)","REAKT","Bevor der Duellist unfreiwillig bewegt wird, ignoriert er diesen Effekt und nutzt die Aktion Disengage als {FREI}."]
      ]},
    {t:"bild", src:"welt/gg-duellist", r:"r s", x:""},
    {t:"h4", x:"Schlachtfelder"},
    "In den Vorin-Nationen, besonders in Alethkar, werden Shards auf zwei wichtigen Schlachtfeldern eingesetzt: der Duellarena und dem Feld des Krieges. Schwertmeister-Ardents lehren junge Knaben mit den zehn Shardblade-Haltungen, Shardblades zu führen – Kampfstile, die für Duelle wie für den Krieg dienen. Jede Haltung ist nach einer der Zehn Essenzen benannt (siehe das Profil „Soulcaster-Gelehrter“ später in diesem Kapitel).",
    {t:"h4", x:"Duelle"},
    "Die Vorin-Königreiche betrachten ein Duell zwischen Shardbearern als Kunstform. Diese Kämpfe sind große Spektakel mit vielen Regeln, die eher die Tradition als das Gesetz erzwingt. Von Duellisten erwartet man, dass sie traditionelle Duellstile nutzen und mit langsamer Anmut kämpfen, statt den Kampf so schnell wie möglich zu beenden. Duelle werden von einem Highjudge geleitet. Manche werden nur mit Blades ausgefochten, in einem Duell zwischen vollen Shardbearern entscheidet meist die Zahl zerschmetterter Plate-Teile. Normalerweise werden Duelle aus einem von drei Gründen erklärt: zum Vergnügen, zum Wettstreit oder zur Wiedergutmachung.",
    {t:"h4", x:"Krieg"},
    "Im Krieg nehmen Shardbearer meist nur an den wichtigsten Schlachten teil, da ihr strategischer Einsatz fast jede Schlacht wenden kann. Eine übliche Taktik ist, dass der Shardbearer an der Spitze einer Formation die feindliche Linie durchschneidet, wahllos Chaos stiftet und Lücken für gewöhnliche Soldaten lässt. In der Verteidigung kann ein Shardbearer Stellen verstärken, wo Soldaten erlahmen, und ihnen Zeit zur Erholung geben, bevor er an anderer Stelle der Verteidigungslinie eingreift. Auf dem Schlachtfeld müssen Shardbearer darauf achten, die eigenen Verbündeten nicht mit wilden, unkontrollierten Hieben zu verletzen. Die Ehrengarde eines Shardbearers unterstützt ihn oft aus vorsichtigem Abstand – weit genug, um dem Gemetzel zu entgehen, nahe genug, um ihm im Notfall beim Rückzug zu helfen.",
    {t:"bild", src:"welt/gg-elite", r:"r s", x:""},
    {t:"gegner", id:"elite", n:"Elite-Shardbearer", tier:3, rolle:"Rival", typ:"Mittelgroßer Humanoider",
      att:{str:"5∗",spd:"6∗",int:1,wil:5,awa:3,pre:4}, def:{phy:17,cog:16,spi:17},
      hp:"55 (44–66)", focus:7, inv:0, deflect:"5 (Shardplate)", move:"40 Fuß (30 Fuß ohne Shardplate)", senses:"20 Fuß (Sicht)",
      fk:{k:"Agility +10∗, Heavy Weaponry +10∗, Light Weaponry +10∗", g:"Discipline +8, Intimidation +9", s:"Leadership +9, Perception +7, Persuasion +8"}, lang:"je nach Kultur",
      merk:[
        ["Shardplate (4 Ladungen)","Der Elite ist mit Shardplate ausgerüstet. Bevor er Schaden nimmt, kann er eine Ladung verbrauchen (keine Aktion nötig), um seinen Deflect-Wert gegen diesen Schaden um 10 zu erhöhen. Solange die Rüstung Ladungen hat, haben alle Investierten Proben gegen den Elite einen Nachteil, und der Deflect-Wert der Rüstung gilt gegen alle Schadensarten. Sind die Ladungen der Rüstung aufgebraucht, sinken einige Attribute und Fertigkeiten des Elite um 2, ebenso die zugehörigen Modifikatoren; diese Werte sind mit einem Sternchen (∗) markiert."],
        ["Zerbrechliche Rüstung","Nachdem der Elite von einem Angriff getroffen wurde, kann der Angreifer {OPP} ausgeben, um die Shardplate des Elite 1 Ladung verlieren zu lassen."]
      ],
      akt:[
        ["Strike: Shardblade","A1","Angriff +10∗, Reichweite 5 Fuß, ein Ziel. **Graze:** 9 (2W8) Geist-Schaden. **Hit:** 22 (2W8 + 10∗) Geist-Schaden."],
        ["Testhieb","A1","Angriff +10∗, Reichweite 5 Fuß, ein Ziel. **Graze:** keine Wirkung. **Hit:** Das Ziel nimmt keinen Schaden, aber seine Körperliche Verteidigung sinkt bis zum Ende seines nächsten Zuges um 2."],
        ["Haltung wechseln (Kostet 1 Focus)","A1","Der Elite geht in eine der folgenden Haltungen über, verliert die Wirkung einer vorherigen Haltung und erhält die der neuen:\n**Bloodstance.** Die Opportunity-Spanne des Elite für Angriffs- und Körperliche Proben steigt um 2, und seine Körperliche, Kognitive und Spirituelle Verteidigung sinken um 2.\n**Flamestance.** Solange nur ein Feind im Umkreis von 5 Fuß um den Elite ist und keine Verbündeten im Umkreis von 5 Fuß um ihn oder diesen Feind, kann der Elite {FREI} nutzen, um {A1} zu erhalten, das er nur für die Aktion Gain Advantage oder eine Aktion mit Angriffsprobe ausgeben kann.\n**Ironstance.** Nachdem ein Feind im Umkreis von 5 Fuß um den Elite ihn mit einem Angriff verfehlt oder streift, kann der Elite die Reaktion Reactive Strike gegen diesen Feind nutzen, als hätte dieser Feind freiwillig seine Reichweite verlassen."],
        ["Ablenkendes Geplänkel","A2","Der Elite verleitet seinen Feind zu einem selbstgefälligen Wortgefecht und legt eine Intimidation-Probe gegen die Discipline des Ziels ab. Gelingt sie, verliert das Ziel 1W4 Focus."],
        ["Standhaft (Kostet 1 Focus)","REAKT","Bevor der Elite unfreiwillig bewegt oder Prone geworfen wird, ignoriert er diesen Effekt."]
      ]},
    {t:"box", h:"Taktik: Shardbearer", b:["Shardbearer sind unglaubliche Krieger, die das Schlachtfeld beherrschen. Ein Duellist-Shardbearer stört seine Gegner mit Finten und nutzt seine außergewöhnliche Beweglichkeit, um sich für Flamestance oder Windstance zu positionieren. Mit Alarmierendem Einblick bedroht ein Duellist die Pläne seines Gegners im Kampf wie außerhalb.","Ein Elite-Shardbearer schätzt seinen Gegner sorgfältig ein und passt sich an. Er nutzt Ironstance oder Flamestance zusammen mit Ablenkendem Geplänkel, um einen Feind rasch zu brutalisieren, oder spielt mit Bloodstance mit dem Risiko. Sein Testhieb hilft ihm, bei späteren Angriffen die Schwachstellen eines Gegners zu treffen."]}
  ]},
  { id: "shellmite", t: "Shellmite", p: 243, b: [
    {t:"bild", src:"welt/gg-shellmite", r:"r", x:""},
    "Shellmites sind Krustentiere, die in großen Nestern leben und gemeinsam eine einzige Kolonie tragen. Sie gleichen tellergroßen Krabben mit felsigen Panzern, doch wenn sie die Glieder einziehen, sind sie fast perfekt als Steine getarnt. Verschiedene Shellmites erfüllen spezialisierte Rollen zur Unterstützung ihres Nests, von leichter gepanzerten Arbeitern bis zu Soldaten mit scharfem Panzer. Ein einzelner Shellmite stellt kaum eine Gefahr dar, und sein Panzer birgt saftiges Fleisch. Doch eine Gruppe Shellmites kann eine Todesfalle sein, und Jäger markieren vermutete Nester mit leuchtend roter Farbe als Warnung.",
    {t:"gegner", id:"shellmite", n:"Shellmite", tier:1, rolle:"Minion", typ:"Kleines Tier",
      att:{str:2,spd:1,int:0,wil:1,awa:2,pre:0}, def:{phy:13,cog:11,spi:12},
      hp:"9 (7–11)", focus:3, inv:0, move:"25 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Stealth +3", s:"Perception +4"}, lang:"keine",
      merk:[
        ["Minion","Die Angriffe des Shellmite können nicht kritisch treffen, und er ist sofort besiegt, wenn er eine Verletzung (Injury) erleidet."],
        ["Raue Tarnung","Ein unentdeckter Shellmite hat einen Vorteil auf Angriffsproben. Solange er reglos ist, ist er von einem normalen Stein kaum zu unterscheiden; ihn zu erkennen verlangt eine Survival-Probe gegen SG 14. Diese Probe hat einen Nachteil, wenn der Shellmite in Deckung oder in einem Bereich ist, in dem der Hauptsinn des anderen Charakters behindert ist."]
      ],
      akt:[
        ["Strike: Zange","A2","Angriff +2, Reichweite 5 Fuß, ein Ziel. **Graze:** 2 (1W4) Keen-Schaden. **Hit:** 4 (1W4 + 2) Keen-Schaden."],
        ["Fressrausch (Kostet 2 Focus)","A2","Der Shellmite hetzt einen Feind im Umkreis von 5 Fuß in einen Rausch. Jeder Shellmite im Umkreis von 5 Fuß um das Ziel kann {REAKT} nutzen, um sich dem Rausch anzuschließen. Das Ziel nimmt 2 (1W4) Keen-Schaden pro rasendem Shellmite."]
      ]},
    {t:"box", h:"Taktik: Shellmite", b:["Ein Shellmite versteckt sich dank Rauer Tarnung zwischen gewöhnlichen Steinen. Laufen unglückliche Reisende in ein Shellmite-Nest, schlagen die Krustentiere schnell mit der Zange zu und haben einen Vorteil auf ihren ersten Angriff. Dann überwältigen sie die Eindringlinge mit dem Fressrausch, reißen mit ihren kräftigen Scheren an Kleidung und Rüstung und halten zusammen, um ihre Überzahl auszunutzen.","Shellmites sind auf Überraschung angewiesen. Platziere mehrere versteckte Shellmites im Gebiet, damit die SC auf Trab bleiben."]}
  ]}
]);
