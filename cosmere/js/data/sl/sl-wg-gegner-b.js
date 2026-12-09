COS.abs("sl", "gegner", [
  { id: "buerger", t: "Bürger", p: 195, b: [
    {t:"bild", src:"welt/gg-buerger", r:"r", x:""},
    "Die Menschen Roschars stammen aus vielfältigen Kulturen, und jeder hat eigene Hoffnungen, Träume und Fähigkeiten. Die meisten gewöhnlichen Bürger meiden Gewalt, schützen ihre Lieben und suchen den Wohlstand, den sie finden können.",
    {t:"dl", x:[
      ["Gemeine","Die typischen Bürger jeder Nation Roschars. Bauer, Bäcker, Weber, Schreiber oder sonst jemand mit einfachem Leben kann ein Gemeiner sein."],
      ["Fachleute","Ob in der Großstadt oder im abgelegenen Dorf: Sie heben sich von der Menge ab – ein örtlicher Anführer, ein dickköpfiger junger Mensch oder ein gewiefter Händler. Fähiger als der Durchschnitt, sind sie einprägsame Bürger mit festen Überzeugungen."],
      ["Gesellschaftslöwen","Von hoher Geburt oder Stellung, verströmen sie überall Reichtum und Einfluss. Meist aus einer angesehenen Familie oder Organisation, führen sie Worte und Politik so geschickt wie Waffen. Manches ihrer Geschäfte wirkt belanglos, doch ihre Beweggründe sind so undurchsichtig und bissig wie ihre wechselnden Loyalitäten."]
    ]},
    {t:"h4", x:"Persönliche Gegenstände"},
    {t:"tbl", head:["W6","Was ein Bürger bei sich tragen könnte"], w:1, rows:[
      ["1","Ein verstecktes Messer"],
      ["2","2W10 Diamantchips (Gemeiner), Marks (Fachmann) oder Brom (Gesellschaftslöwe) in einem kleinen Stoffbeutel"],
      ["3","Eine Karte, in einen flachgedrückten Kremlingpanzer geritzt"],
      ["4","Ein Gürtelbeutel aus Schweinsleder mit dem Werkzeug seines Handwerks"],
      ["5","Eine verschlüsselte Nachricht in stilisierten Glyphen"],
      ["6","Der Schlüssel zu einer nahen Tür oder Truhe"]
    ]},
    {t:"gegner", id:"gemeiner", n:"Gemeiner", tier:1, rolle:"Minion", typ:"Mittelgroßer Humanoid",
      att:{str:0,spd:1,int:1,wil:0,awa:1,pre:0}, def:{phy:11,cog:12,spi:11},
      hp:"10 (8–12)", focus:2, inv:0, move:"25 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Athletics +1", g:"Crafting +2", s:"Insight +2, Perception +2"}, lang:"je nach Kultur",
      merk:[["Minion","Die Angriffe des Gemeinen können nicht kritisch treffen, und er ist sofort besiegt, wenn er eine Verletzung erleidet."],["Fähig","Der Gemeine hat eine praktische Expertise in einem Beruf und erhält einen Vorteil auf Fertigkeitsproben, die damit zu tun haben."]],
      akt:[
        ["Strike: Behelfswaffe","A1","Angriff +1, Reichweite 5 Fuß, ein Ziel. Bei einer Complication zerbricht die Behelfswaffe. **Graze:** 2 (1W4) Wucht-Schaden. **Hit:** 3 (1W4 + 1) Wucht-Schaden."],
        ["Ablenken (Kostet 1 Focus)","REAKT","Legt ein Verbündeter eine Probe gegen einen Feind in Reichweite des Gemeinen ab, gewährt ihm der Gemeine einen Vorteil darauf."]
      ]},
    {t:"gegner", id:"fachmann", n:"Fachmann", tier:1, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:1,spd:1,int:1,wil:2,awa:2,pre:1}, def:{phy:12,cog:13,spi:13},
      hp:"18 (15–21)", focus:4, inv:0, move:"25 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Agility +2, Athletics +2, Light Weaponry +2", g:"Crafting +2, Deduction +2", s:"Deception +2, Insight +4, Perception +4, Persuasion +3"}, lang:"je nach Kultur",
      merk:[["Fähig","Der Fachmann hat eine praktische Expertise in einem Beruf und erhält einen Vorteil auf Fertigkeitsproben, die damit zu tun haben."],["Strenge Miene","Nachdem der Fachmann Focus ausgegeben hat, um dem Einfluss eines Charakters zu widerstehen, verliert dieser Charakter 1 Focus."]],
      akt:[
        ["Strike: Behelfswaffe","A1","Angriff +2, Reichweite 5 Fuß, ein Ziel. Bei einer Complication zerbricht die Behelfswaffe. **Graze:** 2 (1W4) Wucht-Schaden. **Hit:** 3 (1W4 + 2) Wucht-Schaden."],
        ["Gegenargument","A1","In einem Gespräch legt der Fachmann eine Persuasion-Probe gegen die spirituelle Verteidigung eines Charakters ab. Bei Erfolg verliert das Ziel 3 Focus."]
      ]},
    {t:"gegner", id:"gesellschaftsloewe", n:"Gesellschaftslöwe", tier:2, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:2,spd:2,int:3,wil:3,awa:2,pre:5}, def:{phy:14,cog:16,spi:17},
      hp:"38 (30–46)", focus:5, inv:0, move:"25 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Light Weaponry +6", g:"Deduction +4, Discipline +4", s:"Deception +8, Perception +5, Persuasion +8"}, lang:"je nach Kultur",
      merk:[["Charmante Persönlichkeit","Einmal pro Gespräch, nachdem der Gesellschaftslöwe Focus ausgegeben hat, um dem Einfluss eines Charakters zu widerstehen, kann er einen am Gespräch beteiligten Charakter wählen, der 2 Focus verliert."]],
      akt:[
        ["Strike: Messer","A1","Angriff +6, Reichweite 5 Fuß, ein Ziel. Auf seinen ersten Messerangriff in einer Szene erhält der Gesellschaftslöwe einen Vorteil. **Graze:** 2 (1W4) Keen-Schaden. **Hit:** 8 (1W4 + 6) Keen-Schaden."],
        ["Ablenkende Miene (Kostet 1 Focus)","A1","Der Gesellschaftslöwe wählt einen Feind im Umkreis von 15 Fuß, der ihn wahrnimmt. Dessen Deflect-Wert sinkt bis zum Ende des nächsten Zuges des Gesellschaftslöwen auf 0."],
        ["Betörender Einfluss","A2","Der Gesellschaftslöwe legt eine Persuasion-Probe gegen die spirituelle Verteidigung eines Feindes im Umkreis von 30 Fuß ab, der ihn wahrnimmt. Bei Erfolg verliert das Ziel 2 Focus."],
        ["Flurfunk","REAKT","Würfelt ein Charakter in einem Gespräch eine Complication, enthüllt der Gesellschaftslöwe, dass er ein kompromittierendes Geheimnis über einen der Beteiligten kennt."]
      ]},
    {t:"box", h:"Taktik: Bürger", b:[
      "Im Kampf fliehen Bürger meist und suchen Sicherheit, es sei denn, ihre Lieben sind in unmittelbarer Gefahr.",
      "**Gemeine** greifen im Notfall zur Behelfswaffe oder nutzen Ablenken, um einem fähigeren Verbündeten zu helfen. In Gesprächen geben sie meist denen nach, die sie für kompetenter halten.",
      "**Fachleute** kämpfen meist vorsichtig mit ihrer Behelfswaffe, stürzen sich aber anders als Gemeine mitunter in Gefahr, wenn sie an eine Sache glauben oder eine Chance auf Ruhm sehen. In Gesprächen behaupten sie sich eher. Stellt ein SC ihre Überzeugungen infrage, geben sie eher Focus aus, um dem Einfluss zu widerstehen, und machen es dem Gegenüber mit Gegenargument und Strenge Miene schwer.",
      "**Gesellschaftslöwen** glänzen in Gesprächen, wo ihre Charmante Persönlichkeit ihnen Macht und Fassung bewahrt und die des Gegners zerschlägt; Flurfunk verschafft ihnen weiteren Hebel. Kämpfen wollen sie nur gezwungen und fliehen lieber. In die Enge getrieben, schwächen sie Feinde mit Betörender Einfluss und Ablenkende Miene für stärkere Verbündete und greifen erst zuletzt zum Messer."
    ]}
  ]},
  { id: "cremlinge", t: "Kremlingschwarm", p: 197, b: [
    {t:"bild", src:"welt/gg-cremlinge", r:"r k", x:""},
    "Kremling ist der Sammelbegriff für viele Arten winziger, aasfressender Krustentiere. Sie sehen sehr unterschiedlich aus, mit verschiedenen Farben, Schwanzformen, Scherengrößen und Fühlerlängen, doch die meisten haben einen langgestreckten Körper und viele Beine.",
    "Manche Kremlinge fressen Blut und Fleisch toter Geschöpfe, andere sind Pflanzenfresser, die nach einem Großsturm die Vegetation abweiden, wenn Roschars Pflanzen ihr verletzliches Inneres zeigen; manche fressen beides. Einige Kremlinge sind giftig, doch die meisten Arten sind harmlos, solange sie sich nicht zu einem größeren Schwarm sammeln. Ein Kremlingschwarm – oder sogar ein einzelner Kremling – ist allerdings nicht immer, was er scheint, wie das Profil der Sleepless zeigt.",
    "Überall auf Roschar gelten Kremlinge als lästiges Ungeziefer. Das Wort ist eine verbreitete Beleidigung und beschreibt oft feiges Verhalten.",
    {t:"gegner", id:"cremlingschwarm", n:"Kremlingschwarm", tier:1, rolle:"Rival", typ:"Mittelgroßer Schwarm",
      att:{str:1,spd:3,int:1,wil:2,awa:2,pre:1}, def:{phy:14,cog:13,spi:13},
      hp:"22 (17–27)", focus:4, inv:0, move:"30 Fuß", senses:"10 Fuß (Sicht)", immun:"Immobilized, Prone, Restrained, Stunned",
      fk:{k:"Agility +5"}, lang:"keine",
      merk:[["Schwarm","Der Schwarm besteht aus vielen winzigen Geschöpfen und kann keine Gesundheit zurückgewinnen. Er kann sich durch von anderen Charakteren belegte Felder und durch Öffnungen von 3 Zoll Durchmesser bewegen, solange er seine Bewegung vollständig auf der anderen Seite beendet."]],
      akt:[
        ["Strike: Biss","A1","Angriff +5, Reichweite 5 Fuß, ein Ziel. **Graze:** 5 (2W4) Keen-Schaden, oder 2 (1W4) bei höchstens halber Gesundheit. **Hit:** 10 (2W4 + 5) Keen-Schaden, oder 4 (1W4 + 2) bei höchstens halber Gesundheit."],
        ["Kreischen (Kostet 2 Focus)","A2","Der Schwarm stößt ein ohrenbetäubendes Kreischen und Klicken aus. Jeder Charakter im Umkreis von 10 Fuß legt eine Discipline-Probe gegen SG 14 ab. Bei Misserfolg muss er 2 Focus ausgeben oder ist bis zum Ende seines nächsten Zuges Disoriented. Kremlinge und Charaktere, die nicht hören können, bestehen automatisch."]
      ]},
    {t:"box", h:"Taktik: Kremlingschwarm", b:["Ein Kremlingschwarm kreischt, solange möglichst viele Feinde in Reichweite sind, und beißt dann, um so viel Schaden wie möglich zu machen, bevor er ausdünnt. Unter halber Gesundheit versucht er, mit Gain Advantage über Agility genauer zu treffen."]}
  ]},
  { id: "kriminelle", t: "Kriminelle", p: 198, b: [
    {t:"bild", src:"welt/gg-dieb", r:"r k", x:""},
    "Im besten Fall schaffen Gesetze Ordnung und stützen die Gemeinschaft, doch manche brechen sie immer. Im Schatten von Roschars Städten lauern viele gewöhnliche Kriminelle – kleine Diebe, charmante Betrüger, kaltblütige Mörder – und jene, die sie anführen. Manche gehen ihrem Gewerbe am helllichten Tag nach, andere halten sich an zwielichtige Märkte und verrufene Spelunken für Glücksspiel, Ringkampf oder Firemoss.",
    "Scharfäugige Ganoven erkennen leicht, wer fehl am Platz ist, und stürzen sich schnell auf scheinbar wehrlose Leute in fremdem Gebiet.",
    {t:"h4", x:"Vorgehen"},
    "Ein kleiner Dieb rempelt sein Opfer auf einem belebten Markt an, schnappt sich einen losen Sphärenbeutel oder Schmuck und verschwindet in der Menge. Andere ziehen den Betrug vor: Sie lungern in Tavernen, Gasthäusern und an anderen Orten voller Gelegenheiten herum, bereit, einem Narren mit silberner Zunge Reichtum und Würde abzuschwatzen.",
    {t:"gegner", id:"dieb", n:"Dieb", tier:1, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:1,spd:3,int:2,wil:1,awa:2,pre:1}, def:{phy:14,cog:13,spi:13},
      hp:"20 (16–24)", focus:3, inv:0, deflect:"1 (Leder)", move:"30 Fuß", senses:"20 Fuß (Sicht)",
      fk:{k:"Agility +5, Light Weaponry +5, Stealth +5, Thievery +5", s:"Deception +3, Perception +4, Persuasion +3"}, lang:"je nach Kultur",
      merk:[
        ["Flinke Finger","Löst ein Charakter einen Reactive Strike des Diebs aus, kann der Dieb stattdessen Taschendiebstahl als {REAKT} nutzen (ohne Focus für einen Reactive Strike auszugeben)."],
        ["Verschwinden","Am Ende seines Zuges kann der Dieb, wenn er in Deckung oder in einem Bereich ist, in dem der Hauptsinn seiner Feinde behindert ist, eine Stealth-Probe mit Vorteil gegen die spirituelle Verteidigung jedes Feindes ablegen, der ihn wahrnimmt (keine Aktion nötig). Jeder Feind, gegen den er Erfolg hat, verliert ihn aus den Augen, bis der Dieb angreift oder etwas anderes tut, das ihn verrät."]
      ],
      akt:[
        ["Strike: Dolch","A1","Angriff +5, Reichweite 5 Fuß oder Distanz 20/60 Fuß, ein Ziel. **Graze:** 2 (1W4) Keen-Schaden. **Hit:** 7 (1W4 + 5) Keen-Schaden. Ist das Ziel bei Hit oder Graze Disoriented, erleidet es zusätzlich 2 (1W4) Keen-Schaden."],
        ["Verwirrende Ablenkung (Kostet 1 Focus)","A1","Der Dieb wirft Sand, Mehl oder Ähnliches, um Feinde abzulenken. Jeder Feind im Umkreis von 10 Fuß muss eine Agility-Probe gegen SG 13 bestehen oder ist bis zum Ende des nächsten Zuges des Diebs Disoriented."],
        ["Taschendiebstahl (Kostet 2 Focus)","A2","Der Dieb durchwühlt die Habe eines Humanoiden im Umkreis von 5 Fuß mit einer vergleichenden Thievery-Probe gegen dessen Perception. Ist das Ziel Disoriented, erhält es einen Nachteil. Gelingt es, stiehlt der Dieb bis zu 50 Marks oder einen Gegenstand, den das Ziel weder führt noch trägt."],
        ["Aalglatt","REAKT","Nachdem ein Feind eine Move-Aktion im Umkreis von 5 Fuß um den Dieb beendet, kann der Dieb die Aktion Disengage als {REAKT} nutzen. Endet er in Deckung oder in einem Bereich, in dem der Hauptsinn eines Feindes behindert ist, erhalten davon betroffene Feinde bis zum Ende des nächsten Zuges des Diebs einen Nachteil auf Angriffe gegen ihn."]
      ]},
    {t:"gegner", id:"gangsterboss", n:"Gangsterboss", tier:1, rolle:"Boss", typ:"Mittelgroßer Humanoid",
      att:{str:2,spd:3,int:5,wil:2,awa:2,pre:4}, def:{phy:15,cog:17,spi:16},
      hp:"50 (40–60)", focus:6, inv:0, deflect:"1 (Leder)", move:"30 Fuß", senses:"20 Fuß (Sicht)", immun:"Surprised",
      fk:{k:"Light Weaponry +6, Thievery +5", g:"Deduction +8, Discipline +6, Intimidation +6", s:"Deception +7, Leadership +7, Perception +5, Persuasion +6"}, lang:"je nach Kultur",
      merk:[
        ["Boss","Der Gangsterboss kann jede Runde einen schnellen und einen langsamen Zug machen. Nachdem ein Feind seinen Zug beendet hat, kann er 1 Focus ausgeben, um sofort ein zusätzliches {A1} oder {FREI} zu nutzen. Außerdem kann er in seinem Zug 1 Focus ausgeben, um einen Zustand von sich zu entfernen."],
        ["Zwingender Anführer","Nutzt der Gangsterboss Gain Advantage erfolgreich oder erhält er eine Opportunity, kann er diesen Vorteil oder diese Opportunity einem Verbündeten im Umkreis von 60 Fuß geben."],
        ["Gerissene Vorbereitung","Zu Beginn jeder Szene kann der Gangsterboss bis zu drei böse Überraschungen enthüllen (keine Aktion nötig). Jede macht einen Bereich von bis zu 5 Fuß im Quadrat zu schwierigem oder gefährlichem Gelände. Im Umkreis von 10 Fuß um einen Feind kann keine enthüllt werden."],
        ["Giftfest","Der Gangsterboss erhält einen Vorteil auf Proben gegen Gift. Außerdem senkt er Vital-Schaden, bevor er ihn erleidet, um 2."]
      ],
      akt:[
        ["Strike: Messer","A1","Angriff +6, Reichweite 5 Fuß, ein Ziel. **Graze:** 2 (1W4) Keen-Schaden. **Hit:** 8 (1W4 + 6) Keen-Schaden plus 7 (2W6) Vital-Schaden, und das Ziel muss eine Athletics-Probe gegen SG 16 bestehen oder wird Exhausted [−1]."],
        ["Blitz-Fabrial (Kostet 1 Focus)","A1","Der Gangsterboss aktiviert ein Fabrial, dessen Edelstein grelles Licht aussendet. Jeder Charakter im Umkreis von 10 Fuß muss eine Discipline-Probe gegen SG 15 bestehen oder ist bis zum Ende des nächsten Zuges des Gangsterbosses Disoriented."],
        ["Einschüchtern","A1","Der Gangsterboss bedroht einen Feind mit einer vergleichenden Intimidation-Probe gegen dessen Discipline. Gelingt sie, verliert das Ziel 1W4 Focus und erhält bis zum Ende des nächsten Zuges des Gangsterbosses einen Nachteil auf Proben gegen ihn."],
        ["Firemoss","A2","Der Gangsterboss zerreibt Firemoss, atmet den Rauch ein und erhält 6 Focus zurück."],
        ["Enttäusch mich nicht (Kostet 1 Focus)","REAKT","Bevor ein Verbündeter mit einem Angriff verfehlt, lässt der Gangsterboss ihn den W20 neu würfeln, wodurch der Fehlschlag womöglich zum Hit wird. Der Verbündete muss das neue Ergebnis nehmen und kann nach dem Wurf einen Graze wählen."]
      ],
      oc:["Ein Feind kann {OPP} ausgeben, damit der Gangsterboss bis zum Ende seines nächsten Zuges weder Zwingender Anführer noch Enttäusch mich nicht nutzen kann.","Der SL kann {KOMP} aus der Probe eines Feindes ausgeben, damit der Gangsterboss weitere Gerissene Vorbereitungen enthüllt (keine Aktion nötig) oder mit {REAKT} bis zu 2 weitere Handlanger (etwa Diebe oder Banditen) herbeiruft."]},
    {t:"box", h:"Taktik: Kriminelle", b:[
      "Ein **Dieb** beginnt mit Verwirrender Ablenkung und folgt – will er einen Kampf vermeiden – sofort mit Taschendiebstahl, um mit der Beute zu verschwinden. Im Kampf macht die Ablenkung seinen Dolch tödlicher. Wird er festgenagelt, flieht er mit Aalglatt.",
      "Ein **Gangsterboss** kämpft selten ohne Diebe oder Banditen an seiner Seite. Er beherrscht die Szene und schwächt Feinde mit Einschüchtern, Blitz-Fabrial und Messer, während Zwingender Anführer und Enttäusch mich nicht seine Leute scharf und wirksam halten."
    ]}
  ]},
  { id: "dustbringer", t: "Staubbringer", p: 200, b: [
    {t:"bild", src:"welt/gg-dustbringer", r:"r k", x:""},
    "Der Orden der Staubbringer gehört zu den Strahlenden Rittern. Sie gehen eine Nahel-Bindung mit Aschesprengsel ein und sind Wogenbinder mit Zugriff auf die Wogen Division und Abrasion.",
    "Früher mochten die Staubbringer ihren Ordensnamen wegen seiner Ähnlichkeit zu Bringer der Leere nicht und nannten sich lieber Releasers. Wegen der zerstörerischen Natur ihrer Wogen hielten Öffentlichkeit und andere Strahlende – besonders die Himmelsbrecher – sie oft für gefährlich. Orden und Eide drehten sich um die Beherrschung dieser zerstörerischen Macht; innerhalb der Strahlenden Ritter dienten sie oft als Pioniere, Strategen und Ingenieure. Seit der Neugründung der Strahlenden sind die Staubbringer in ihrer Loyalität wankelmütig: Manche arbeiten gegen Dalinars Koalition, und selbst die, die scheinbar in ihr wirken, sind ungehorsam und aufmüpfig.",
    {t:"h4", x:"Wogenbinden"},
    "Mit der Woge Division lassen Staubbringer Gegenstände – oder lebendes Fleisch – brennen, zerfallen oder zu Staub werden. Ihre genaue Kontrolle erlaubt flächendeckende Zerstörung ebenso wie feinste Gravuren. Die Woge Abrasion verändert die Reibung zwischen zwei Oberflächen, sodass sie sich ungehindert durch Wasser und anderes schwieriges Gelände bewegen. Zusammen verleihen diese Wogen enorme Beweglichkeit und Zerstörungskraft: Auf dem Schlachtfeld sind Staubbringer gefürchtete Pioniere und bewegliche Artillerie, in friedlicheren Zeiten neigen sie zu Ingenieurswesen und anderen Tätigkeiten, die Präzision verlangen.",
    {t:"box", h:"Strahlenden-Gegner improvisieren", b:[
      "In seltenen Fällen kämpfen SC gegen Strahlende Ritter, etwa wegen widerstreitender Ideale, Ziele oder Einmischung von außen. Dieses Kapitel bietet Profile für Himmelsbrecher und Staubbringer, die beiden Orden, mit denen SC am ehesten aneinandergeraten. Strahlenden-Gegner anderer Orden improvisierst du so:",
      {t:"ol", x:["**Werteblock wählen.** Nimm einen Humanoiden-Werteblock.","**Orden wählen.** Wähle einen Strahlenden-Orden (Kapitel 5 des Sturmlicht-Handbuch). Füge beide Woge-Fertigkeiten des Ordens hinzu, jeweils mit so vielen Rängen, wie der Werteblock Tier hat.","**Investitur hinzufügen.** Gib einen Investitur-Wert von 2 + Awareness oder Presence.","**Woge-Talente wählen.** Gib dem Gegner aus den Strahlenden- und Woge-Talenten für SC (Kapitel 5 und 6) so viele Talente, wie sein Ideal beträgt. Achte auf Fertigkeits-, aber nicht auf Talentvoraussetzungen."]},
      "Fertig ist der Strahlenden-Gegner! Das Tier musst du nicht anpassen, doch die Wogenbinden-Fähigkeiten machen ihn spürbar stärker. Überlege auch, wie seine Ideale seine Taktik prägen: Handelt ein Strahlender offen gegen seine Eide, leiden Sprengsel-Bindung und Zugriff auf die Wogen."
    ]},
    {t:"gegner", id:"dustbringer2", n:"Staubbringer des Zweiten Ideals", tier:2, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:2,spd:3,int:3,wil:2,awa:3,pre:1}, def:{phy:15,cog:15,spi:14},
      hp:"40 (30–50)", focus:4, inv:5, deflect:"2 (Kette)", move:"40 Fuß (30 Fuß bei Investitur 0)", senses:"20 Fuß (Sicht)",
      fk:{k:"Agility +6, Light Weaponry +6, Stealth +6", g:"Discipline +4, Intimidation +4", s:"Leadership +3, Perception +5", w:"Abrasion +5 (2 Ränge), Division +6 (3 Ränge)"}, lang:"je nach Kultur",
      akt:[
        ["Strike: Seitschwert","A1","Angriff +6, Reichweite 5 Fuß, ein Ziel. **Graze:** 3 (1W6) Keen-Schaden. **Hit:** 9 (1W6 + 6) Keen-Schaden, und der Staubbringer kann 1 Focus ausgeben, um Disengage als {FREI} zu nutzen."],
        ["Strike: Kurzbogen","A1","Angriff +6, Distanz 80/320 Fuß, ein Ziel. **Graze:** 3 (1W6) Keen-Schaden. **Hit:** 9 (1W6 + 6) Keen-Schaden."],
        ["Zersetzende Berührung (Kostet 1 Investitur)","A1","Angriff +6 gegen spirituelle Verteidigung, Reichweite 5 Fuß, ein Ziel. **Graze:** 13 (3W8) Geist-Schaden. **Hit:** 19 (3W8 + 6) Geist-Schaden, und das Ziel muss eine Agility-Probe gegen SG 14 bestehen, sonst rostet und zerfällt seine Rüstung, deren Deflect-Wert dauerhaft um 1 sinkt. Mit passendem Material lässt sie sich in der Downtime reparieren."],
        ["Flammenstoß (Kostet 2 Investitur)","A3","Der Staubbringer stößt einen Feuerschwall aus, der jedem Charakter im Umkreis von 10 Fuß 4 (1W8) Energie-Schaden zufügt und unbeaufsichtigte Gegenstände dort in Brand setzt. Zusätzlich kann er 1 oder mehr Focus ausgeben, um ebenso viele Feinde im Umkreis von 30 Fuß mit Funken zu überschütten; jedes Ziel muss eine Agility-Probe gegen SG 14 bestehen oder verliert in seinem nächsten Zug ein {A1}."],
        ["Erodierende Flucht (Kostet 1 Investitur)","A1","Der Staubbringer wählt sich oder einen Verbündeten in Reichweite und beendet dort einen Zustand, der Immobilized, Restrained oder einen Nachteil auf eine körperliche Probe bewirkt."],
        ["Regenerate (Kostet 1 Investitur)","FREI","Der Staubbringer erhält 5 (1W6 + 2) Gesundheit zurück. Diese freie Aktion kann er auch Unconscious oder anderweitig handlungsunfähig nutzen."],
        ["Gleiten (Kostet 2 Focus)","FREI","Der Staubbringer bewegt sich in gerader Linie bis zu seiner Bewegungsrate."]
      ]},
    {t:"gegner", id:"dustbringer3", n:"Staubbringer des Dritten Ideals", tier:3, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:2,spd:4,int:4,wil:3,awa:4,pre:1}, def:{phy:16,cog:17,spi:15},
      hp:"47 (37–57)", focus:5, inv:6, deflect:"2 (Kette)", move:"40 Fuß (30 Fuß bei Investitur 0)", senses:"20 Fuß (Sicht)",
      fk:{k:"Agility +8, Light Weaponry +8, Stealth +8", g:"Discipline +6, Intimidation +6", s:"Leadership +5, Perception +7", w:"Abrasion +7 (3 Ränge), Division +8 (4 Ränge)"}, lang:"je nach Kultur",
      merk:[["Aalglatt","Solange er mindestens 1 Investitur hat, kann der Staubbringer nicht gestreift werden (kein Graze), und Reactive Strikes gegen ihn erhalten einen Nachteil."]],
      akt:[
        ["Strike: Splitterklinge","A1","Angriff +8, Reichweite 5 Fuß, ein Ziel. **Graze:** 11 (2W10) Geist-Schaden. **Hit:** 19 (2W10 + 8) Geist-Schaden, und der Staubbringer kann 1 Focus ausgeben, um Disengage als {FREI} zu nutzen."],
        ["Strike: Kurzbogen","A1","Angriff +8, Distanz 80/320 Fuß, ein Ziel. **Graze:** 3 (1W6) Keen-Schaden. **Hit:** 11 (1W6 + 8) Keen-Schaden."],
        ["Zersetzende Berührung (Kostet 1 Investitur)","A1","Angriff +8 gegen spirituelle Verteidigung, Reichweite 10 Fuß, ein Ziel. **Graze:** 16 (3W10) Geist-Schaden. **Hit:** 24 (3W10 + 8) Geist-Schaden, und das Ziel muss eine Agility-Probe gegen SG 14 bestehen, sonst rostet und zerfällt seine Rüstung, deren Deflect-Wert dauerhaft um 1 sinkt. Mit passendem Material lässt sie sich in der Downtime reparieren."],
        ["Flammenstoß (Kostet 2 Investitur)","A2","Feuerschwall: 6 (1W12) Energie-Schaden an jedem Charakter im Umkreis von 10 Fuß, unbeaufsichtigte Gegenstände fangen Feuer. Für je 1 Focus trifft ein Funkenregen einen Feind im Umkreis von 30 Fuß; jedes Ziel muss eine Agility-Probe gegen SG 14 bestehen oder verliert in seinem nächsten Zug ein {A1}."],
        ["Erodierende Flucht (Kostet 1 Investitur)","A1","Der Staubbringer wählt sich oder einen Verbündeten in Reichweite und beendet dort einen Zustand, der Immobilized, Restrained oder einen Nachteil auf eine körperliche Probe bewirkt."],
        ["Regenerate (Kostet 1 Investitur)","FREI","Der Staubbringer erhält 6 (1W6 + 3) Gesundheit zurück, auch wenn er Unconscious oder anderweitig handlungsunfähig ist."],
        ["Gleiten (Kostet 1 Focus)","FREI","Der Staubbringer bewegt sich bis zu seiner Bewegungsrate."]
      ],
      oc:["Ein Feind kann {OPP} ausgeben, damit der Staubbringer bis zum Ende seines nächsten Zuges weder Flammenstoß noch Regenerate nutzen kann.","Der SL kann {KOMP} aus der Probe eines Feindes ausgeben, damit Zersetzende Berührung und Gleiten bis zum Ende des nächsten Zuges des Staubbringers keine Investitur kosten."]},
    {t:"gegner", id:"dustbringer4", n:"Staubbringer des Vierten Ideals", tier:4, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:"4∗",spd:"6∗",int:5,wil:4,awa:5,pre:3}, def:{phy:16,cog:19,spi:17},
      hp:"65 (50–80)", focus:6, inv:7, deflect:"5 (Strahlenden-Splitterrüstung)", move:"50 Fuß (−10 Fuß bei Investitur 0, weitere −10 Fuß ohne Splitterrüstung)", senses:"50 Fuß (Sicht)",
      fk:{k:"Agility +11∗, Light Weaponry +10∗, Stealth +10∗", g:"Discipline +9, Intimidation +8", s:"Leadership +7, Perception +8", w:"Abrasion +10∗ (4 Ränge), Division +9 (4 Ränge)"}, lang:"je nach Kultur",
      merk:[
        ["Strahlenden-Splitterrüstung (4 Ladungen)","Der Staubbringer trägt Splitterrüstung. Bevor er Schaden nimmt, kann er eine Ladung verbrauchen (keine Aktion nötig), um seinen Deflect-Wert gegen diesen Schaden um 10 zu erhöhen. Solange die Rüstung Ladungen hat, erhalten alle Investierten Proben gegen ihn einen Nachteil, und ihr Deflect gilt gegen alle Schadensarten. Sind die Ladungen verbraucht, sinken einige Attribute und Fertigkeiten samt Modifikatoren um 2 (mit ∗ markiert)."],
        ["Zerbrechliche Rüstung","Nachdem der Staubbringer von einem Angriff getroffen wurde, kann der Angreifer {OPP} ausgeben, damit die Splitterrüstung 1 Ladung verliert."],
        ["Aalglatt","Solange er mindestens 1 Investitur hat, kann der Staubbringer nicht gestreift werden (kein Graze), und Reactive Strikes gegen ihn erhalten einen Nachteil."]
      ],
      akt:[
        ["Strike: Splitterklinge","A1","Angriff +10∗, Reichweite 5 Fuß, ein Ziel. **Graze:** 11 (2W10) Geist-Schaden. **Hit:** 21 (2W10 + 10) Geist-Schaden, und der Staubbringer kann 1 Focus ausgeben, um Disengage als {FREI} zu nutzen."],
        ["Strike: Kurzbogen","A1","Angriff +10∗, Distanz 80/320 Fuß, ein Ziel. **Graze:** 3 (1W6) Keen-Schaden. **Hit:** 13 (1W6 + 10) Keen-Schaden."],
        ["Zersetzende Berührung (Kostet 1 Investitur)","A1","Angriff +9 gegen spirituelle Verteidigung, Reichweite 20 Fuß, ein Ziel. **Graze:** 16 (3W10) Geist-Schaden. **Hit:** 25 (3W10 + 9) Geist-Schaden, und das Ziel muss eine Agility-Probe gegen SG 16 bestehen, sonst rostet und zerfällt seine Rüstung, deren Deflect-Wert dauerhaft um 1 sinkt. Mit passendem Material lässt sie sich in der Downtime reparieren."],
        ["Flammenstoß (Kostet 2 Investitur)","A2","Feuerschwall: 6 (1W12) Energie-Schaden an jedem Charakter im Umkreis von 20 Fuß, unbeaufsichtigte Gegenstände fangen Feuer. Für je 1 Focus trifft ein Funkenregen einen Feind im Umkreis von 30 Fuß; jedes Ziel muss eine Agility-Probe gegen SG 16 bestehen oder verliert in seinem nächsten Zug ein {A1}."],
        ["Erodierende Flucht (Kostet 1 Investitur)","A1","Der Staubbringer wählt sich oder einen Verbündeten in Reichweite und beendet dort einen Zustand, der Immobilized, Restrained oder einen Nachteil auf eine körperliche Probe bewirkt."],
        ["Regenerate (Kostet 1 Investitur)","FREI","Der Staubbringer erhält 7 (1W6 + 4) Gesundheit zurück, auch wenn er Unconscious oder anderweitig handlungsunfähig ist."],
        ["Gleiten (Kostet 1 Focus)","FREI","Der Staubbringer bewegt sich bis zu seiner Bewegungsrate."]
      ],
      oc:["Ein Feind kann {OPP} ausgeben, damit der Staubbringer bis zum Ende seines nächsten Zuges weder Flammenstoß noch Regenerate nutzen kann.","Der SL kann {KOMP} aus der Probe eines Feindes ausgeben, damit Zersetzende Berührung und Gleiten bis zum Ende des nächsten Zuges des Staubbringers keine Investitur kosten."]},
    {t:"box", h:"Taktik: Staubbringer", b:[
      "Ein Staubbringer des **Zweiten Ideals** zieht eine Schneise der Zerstörung in den Nahkampf und wieder hinaus: Er gleitet heran, schlägt mit dem Seitschwert zu und löst sich wieder. Gegen Gruppen setzt er vor allem Flammenstoß ein, Zersetzende Berührung schwächt robustere Feinde. Er verwüstet ein Gebiet und ist schwer zu stellen – dafür sorgt Erodierende Flucht.",
      "Nach dem nächsten Eid wird ein Staubbringer des **Dritten Ideals** stärker, besser im Wogenbinden und kann eine Splitterklinge führen.",
      "Als vollwertiger Strahlender Ritter des **Vierten Ideals** ist er noch mächtiger und hat einen Schwarm Gravitationssprengsel, den er als Splitterrüstung beschwören kann."
    ]}
  ]}
]);
