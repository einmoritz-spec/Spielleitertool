COS.abs("sl", "gegenstaende", [
  { id: "waffen", t: "Waffen", p: 243, b: [
    "Seit der Ankunft des Ewigsturm ist es gefährlich, unbewaffnet zu reisen, und selbst die friedlichsten Charaktere greifen oft zur Selbstverteidigung zu Waffen. Dieser Abschnitt stellt die gängigsten Waffen Roschars vor. Jede Waffenkarte nennt:",
    {t:"dl", x:[
      ["Name.","Die allgemeine Art der Waffe – du kannst deine eigene aber gern kreativ beschreiben, solange sie dieselben Werte nutzt."],
      ["Skill.","Der Skill, den du beim Angriff mit dieser Waffe testest."],
      ["Schaden.","Wie viel Schaden die Waffe bei einem Treffer oder Streifen verursacht (oben rechts auf der Karte)."],
      ["Reichweite.","Wie weit die Waffe angreifen kann (siehe „Waffenreichweite“)."],
      ["Traits.","Sonderregeln, die für diese Waffe gelten (siehe „Weapon Traits“)."],
      ["Expert Traits.","Sonderregeln, die nur gelten, wenn du eine Expertise in dieser Waffe hast. Manche Waffen verlieren dadurch einen unerwünschten Trait, statt einen erwünschten zu gewinnen; mit einer Expertise in Longswords etwa verliert dein Longsword den Trait Two-Handed, und du kannst es einhändig führen."],
      ["Gewicht und Preis.","Gewicht und üblicher Preis der Waffe."]
    ]},
    "Die vollständigen Regeln für Angriffe mit diesen Waffen stehen im Abschnitt „Angreifen“ in Kapitel 10.",
    {t:"h", x:"Light Weaponry"},
    {t:"dinge", art:"waffen", sp:3, x:[
        {n:"Javelin", bild:"w-javelin", hl:"1W6 keen", k:"Light Weaponry", w:[["Reichweite","Melee"],["Traits","Thrown [30/120]"],["Expert Traits","Indirect"],["Gewicht · Preis","2 lb. · 20 mk"]]},
        {n:"Knife", bild:"w-knife", hl:"1W4 keen", k:"Light Weaponry", w:[["Reichweite","Melee"],["Traits","Discreet"],["Expert Traits","Offhand, Thrown [20/60]"],["Gewicht · Preis","1 lb. · 8 mk"]]},
        {n:"Mace", bild:"w-mace", hl:"1W6 impact", k:"Light Weaponry", w:[["Reichweite","Melee"],["Traits","—"],["Expert Traits","Momentum"],["Gewicht · Preis","3 lb. · 20 mk"]]},
        {n:"Rapier", hl:"1W6 keen", k:"Light Weaponry", w:[["Reichweite","Melee"],["Traits","Quickdraw"],["Expert Traits","Defensive"],["Gewicht · Preis","2 lb. · 100 mk"]]},
        {n:"Shortspear", bild:"w-shortspear", hl:"1W8 keen", k:"Light Weaponry", w:[["Reichweite","Melee"],["Traits","Two-Handed"],["Expert Traits","Unique: verliert Two-Handed"],["Gewicht · Preis","3 lb. · 10 mk"]]},
        {n:"Sidesword", bild:"w-sidesword", hl:"1W6 keen", k:"Light Weaponry", w:[["Reichweite","Melee"],["Traits","Quickdraw"],["Expert Traits","Offhand"],["Gewicht · Preis","2 lb. · 40 mk"]]},
        {n:"Staff", bild:"w-staff", hl:"1W6 impact", k:"Light Weaponry", w:[["Reichweite","Melee"],["Traits","Discreet, Two-Handed"],["Expert Traits","Defensive"],["Gewicht · Preis","4 lb. · 1 mk"]]},
        {n:"Shortbow", bild:"w-shortbow", hl:"1W6 keen", k:"Light Weaponry", w:[["Reichweite","Ranged [80/320]"],["Traits","Two-Handed"],["Expert Traits","Quickdraw"],["Gewicht · Preis","2 lb. · 80 mk"]]},
        {n:"Sling", bild:"w-sling", hl:"1W4 impact", k:"Light Weaponry", w:[["Reichweite","Ranged [30/120]"],["Traits","Discreet"],["Expert Traits","Indirect"],["Gewicht · Preis","1 lb. · 2 mk"]]}
      ]},
    {t:"h", x:"Heavy Weaponry"},
    {t:"dinge", art:"waffen", sp:3, x:[
        {n:"Axe", bild:"w-axe", hl:"1W6 keen", k:"Heavy Weaponry", w:[["Reichweite","Melee"],["Traits","Thrown [20/60]"],["Expert Traits","Offhand"],["Gewicht · Preis","2 lb. · 20 mk"]]},
        {n:"Greatsword", bild:"w-greatsword", hl:"1W10 keen", k:"Heavy Weaponry", w:[["Reichweite","Melee"],["Traits","Two-Handed"],["Expert Traits","Deadly"],["Gewicht · Preis","7 lb. · 200 mk"]]},
        {n:"Hammer", bild:"w-hammer", hl:"1W10 impact", k:"Heavy Weaponry", w:[["Reichweite","Melee"],["Traits","Two-Handed"],["Expert Traits","Momentum"],["Gewicht · Preis","8 lb. · 40 mk"]]},
        {n:"Longspear", bild:"w-longspear", hl:"1W8 keen", k:"Heavy Weaponry", w:[["Reichweite","Melee [+5]"],["Traits","Two-Handed"],["Expert Traits","Defensive"],["Gewicht · Preis","9 lb. · 15 mk"]]},
        {n:"Longsword", bild:"w-longsword", hl:"1W8 keen", k:"Heavy Weaponry", w:[["Reichweite","Melee"],["Traits","Quickdraw, Two-Handed"],["Expert Traits","Unique: verliert Two-Handed"],["Gewicht · Preis","3 lb. · 60 mk"]]},
        {n:"Poleaxe", bild:"w-poleaxe", hl:"1W10 keen", k:"Heavy Weaponry", w:[["Reichweite","Melee"],["Traits","Two-Handed"],["Expert Traits","Unique: Melee [+5]"],["Gewicht · Preis","5 lb. · 40 mk"]]},
        {n:"Shield", hl:"1W4 impact", k:"Heavy Weaponry", w:[["Reichweite","Melee"],["Traits","Defensive"],["Expert Traits","Offhand"],["Gewicht · Preis","2 lb. · 10 mk"]]},
        {n:"Crossbow", bild:"w-crossbow", hl:"1W8 keen", k:"Heavy Weaponry", w:[["Reichweite","Ranged [100/400]"],["Traits","Loaded [1], Two-Handed"],["Expert Traits","Deadly"],["Gewicht · Preis","7 lb. · 200 mk"]]},
        {n:"Longbow", bild:"w-longbow", hl:"1W6 keen", k:"Heavy Weaponry", w:[["Reichweite","Ranged [150/600]"],["Traits","Two-Handed"],["Expert Traits","Indirect"],["Gewicht · Preis","3 lb. · 100 mk"]]}
      ]},
    {t:"h", x:"Besondere Waffen"},
    {t:"dinge", art:"waffen", sp:3, x:[
        {n:"Improvised Weapon", hl:"wie ähnliche Waffe", k:"wie ähnliche Waffe", w:[["Reichweite","Melee"],["Traits","Fragile, Unique"],["Expert Traits","—"],["Gewicht · Preis","— · —"]]},
        {n:"Unarmed Attack", hl:"Unique", k:"Athletics", w:[["Reichweite","Melee"],["Traits","Unique"],["Expert Traits","Momentum, Offhand"],["Gewicht · Preis","weightless · —"]]},
        {n:"Half-Splitter", hl:"2W4 impact", k:"Heavy Weaponry", w:[["Reichweite","Melee"],["Traits","Defensive, Two-Handed, Unique"],["Expert Traits","Momentum"],["Gewicht · Preis","10 lb. · 2.000 mk"]]},
        {n:"Splitterklinge", bild:"w-shardblade", hl:"2W8 spirit", k:"Heavy Weaponry", w:[["Reichweite","Melee"],["Traits","Dangerous, Deadly, Unique"],["Expert Traits","Unique: verliert Dangerous"],["Gewicht · Preis","4 lb. · nur als Belohnung"]]},
        {n:"Splitterklinge (Strahlender)", hl:"2W* spirit", k:"*", w:[["Reichweite","Melee"],["Traits","Deadly, Unique"],["Expert Traits","—"],["Gewicht · Preis","weightless · nur durch Talent"]]},
        {n:"Warhammer", hl:"2W10 impact", k:"Heavy Weaponry", w:[["Reichweite","Melee"],["Traits","Cumbersome [5], Two-Handed"],["Expert Traits","Unique"],["Gewicht · Preis","150 lb. · 400 mk"]]},
        {n:"Grandbow", hl:"2W6 keen", k:"Heavy Weaponry", w:[["Reichweite","Ranged [200/800]"],["Traits","Cumbersome [5], Two-Handed"],["Expert Traits","Pierce"],["Gewicht · Preis","20 lb. · 1.000 mk"]]}
      ]},
    "*Siehe „Splitterklingen und Strahlende Splitterklingen“.",
    {t:"h", x:"Waffen führen"},
    "Jede Waffe braucht eine Hand zum Führen, sofern ihre Traits nichts anderes sagen. Während du eine Waffe führst, kannst du mit ihr angreifen oder andere Fähigkeiten nutzen. Regeln für „deine Waffe“ gelten nur, wenn du diese Waffe führst.",
    "Führst du in einer Hand keine Waffe (und hältst kein Objekt), ist diese Hand für andere Fähigkeiten frei, die eine freie Hand verlangen. Sind beide Hände voll, verlangt eine Fähigkeit aber keine freie Hand, entscheidet die SL, ob du sie in der Erzählung sinnvoll nutzen kannst.",
    "**Waffen ziehen.** Mit der Aktion Interact kannst du eine Waffe in deinem Besitz ziehen und in die Hand nehmen; danach führst du sie und kannst mit ihr angreifen und andere Effekte nutzen. Mit der freien Aktion Drop kannst du eine gehaltene Waffe loslassen (etwa direkt bevor du mit Interact eine andere ziehst). Beginnt eine Szene und bist du nicht Surprised, ziehst du deine Waffen instinktiv vor der ersten Runde (ohne Interact). Bist du zu Beginn einer Szene Surprised, kannst du deine Waffen nicht instinktiv ziehen.",
    "**Waffen in der Nebenhand.** Führst du mehr als eine Waffe, musst du wählen, welche in deiner Haupthand ist; Angriffe mit ihr erfolgen wie üblich. Eine Waffe, die nicht in deiner Haupthand ist, ist in deiner Nebenhand (Offhand). Bevor du mit einer Waffe in der Nebenhand die Aktion Strike nutzt, musst du 2 Focus ausgeben. (Andere Angriffe als Strike kosten diesen Focus nicht.)",
    "Manche Charaktere führen Waffen womöglich nicht mit den Händen. Das geht, solange du nur Waffen führst, die ein anderer Charakter mit zwei Händen führen könnte. Bestimme dann, welche Waffe als „Haupthand“ und welche als „Nebenhand“ gilt (egal wie du sie hältst), und folge sonst den Waffenregeln. Sofern die SL nichts anderes entscheidet, kannst du nicht mehr als zwei Waffen (oder eine Two-Handed-Waffe) zugleich führen, ob mit den Händen oder nicht.",
    "**Munition.** Hat deine Waffe den Trait Loaded oder Ranged, musst du ihre Munition weder kaufen noch auf dem Charakterbogen verfolgen (außer bei besonderer Munition). Der Trait Loaded begrenzt aber, wie viele Schüsse du vor dem Nachladen abgeben kannst. Man geht davon aus, dass du dir Standardmunition immer beschaffen oder improvisieren kannst, außer die SL entscheidet, dass du in einer ungewöhnlichen Lage ohne Munition bist.",
    {t:"bild", src:"gegenstaende/w-pfeil", r:"r", x:"Die meisten rosharischen Pfeile sind mit Grashalmen oder Scragglebark befiedert."},
    {t:"box", h:"Waffen in feiner Gesellschaft", b:[
      "Trotz des allgegenwärtigen Krieges auf Roschar – oder vielleicht gerade deswegen – sind Waffen in den meisten „feinen“ Teilen der Gesellschaft unerwünscht. Wer auf einem Markt oder einem Fest offen eine Waffe trägt, zieht oft Aufmerksamkeit, Feindseligkeit oder die Obrigkeit auf sich. Willst du dort eine Waffe tragen, musst du sie meist verbergen (etwa mit einem Stealth-Test).",
      "Leichte Waffen sind abseits des Schlachtfelds weit verbreiteter als schwere. Auch sie sind mitunter unwillkommen, lassen freundliche Gespräche unter Fremden aber nicht so erstarren und werden von Menschen aller Schichten getragen. Waffen mit dem Trait Discreet sind in den meisten Lagen noch akzeptabler (oder leichter zu verstecken)."
    ]},
    {t:"h", x:"Waffenreichweite"},
    "Waffen können nur Ziele in einer bestimmten Reichweite angreifen. Jede Waffe ist entweder eine Nahkampf- oder eine Fernkampfwaffe. Mehr zu Reichweite und Reach steht unter „Ziele und Reichweite“ in Kapitel 10.",
    "**Nahkampfwaffen (Melee).** Mit einer geführten Nahkampfwaffe kannst du ein Ziel innerhalb deines Reach angreifen (siehe „Reach“ in Kapitel 10). Manche Nahkampfwaffen vergrößern beim Führen deinen Reach für Angriffe mit ihnen. Steht bei der Reichweite eine Zahl in Klammern, erhöht sich dein Reach um so viele Fuß; eine Waffe mit Melee [+5] vergrößert einen üblichen Reach von 5 Fuß etwa auf 10 Fuß.",
    "**Fernkampfwaffen (Ranged).** Mit einer geführten Fernkampfwaffe verschießt du Munition auf ein Ziel innerhalb oder außerhalb deines Reach. Die Reichweite nennt zwei Zahlen in Klammern, etwa Ranged [80/320]; die erste ist die kurze, die zweite die lange Reichweite in Fuß. Fernangriffe außerhalb der kurzen Reichweite erhalten einen Disadvantage (siehe „Ziele und Reichweite“ in Kapitel 10). Außerdem erhältst du einen Disadvantage bei Fernangriffen, solange du im Reach eines Feindes bist. Greifst du ein Ziel innerhalb von 5 Fuß um einen Verbündeten an, erhöhe den Einsatz: Bei einer Complication droht dein Verbündeter gestreift zu werden.",
    {t:"h", x:"Weapon Traits"},
    "Diese Regeln gelten für jede Waffe, bei der der Trait angegeben ist.",
    {t:"dl", x:[
      ["Cumbersome [X].","Um diese Waffe mühelos zu führen, muss dein Strength-Wert mindestens die Zahl in Klammern betragen. Ist er niedriger, erhältst du einen Disadvantage bei allen Angriffen mit dieser Waffe und bist Slowed, solange du sie führst."],
      ["Dangerous.","Die SL kann {KOMP} aus einem Angriff mit dieser Waffe ausgeben, damit du versehentlich auch einen Verbündeten in Reach oder Reichweite der Waffe streifst. Das verursacht den üblichen Schaden eines Streifens."],
      ["Deadly.","Triffst du ein Ziel mit dieser Waffe, kannst du {OPP} ausgeben, damit es sofort eine Injury erleidet."],
      ["Defensive.","Solange du diese Waffe führst, kannst du die Aktion Brace auch ohne nahe Deckung nutzen."],
      ["Discreet.","Diese Waffe ist unauffälliger als andere und wird an gesicherten Orten seltener abgenommen. In Szenen ohne Kampf erhältst du einen Advantage bei Tests, die Waffe zu tarnen, an dir zu verstecken oder andere zu überzeugen, sie dir nicht abzunehmen."],
      ["Fragile.","Greifst du mit dieser Waffe an, kann die SL {KOMP} ausgeben, damit sie nach dem Angriff zerbricht."],
      ["Indirect.","Mit dieser Fernkampfwaffe kannst du im Bogen über Deckung und sichtbehinderndes Gelände schießen. Ist ein Ziel nicht in deiner Line of Effect, kannst du es aber wahrnehmen, darfst du es trotzdem angreifen, wenn es einen halbwegs offenen Weg gibt, auf dem dein Geschoss es im Bogen erreichen kann. Dein Ziel kann gegen Angriffe mit dieser Waffe nicht von Brace profitieren."],
      ["Loaded [X].","Diese Waffe fasst so viel Munition, wie die Zahl in Klammern angibt. Für einen Fernangriff musst du 1 gespeicherte Munition verbrauchen. Mit {A1} lädst du die Waffe voll nach. Die SL kann {KOMP} aus einem Angriff mit dieser Waffe ausgeben, um deine Munition zu verringern; danach bleibt der Waffe nur noch ein Schuss."],
      ["Momentum.","Hast du dich in diesem Zug bereits mindestens 10 Fuß in gerader Linie auf dein Ziel zubewegt, erhältst du beim Angriff mit dieser Waffe einen Advantage."],
      ["Offhand.","Führst du diese Waffe in der Nebenhand, kostet ein Strike mit ihr nur 1 Focus (statt 2)."],
      ["Pierce.","Der Schaden dieser Waffe kann nicht durch den Deflect-Wert des Ziels verringert werden."],
      ["Quickdraw.","Du kannst die Aktion Interact als {FREI} nutzen, um diese Waffe zu ziehen."],
      ["Thrown [X/Y].","Du kannst diese Waffe auf ein Ziel werfen und machst dabei einen Fernangriff (siehe „Fernangriffe“ in Kapitel 10). Die beiden Zahlen geben kurze und lange Reichweite an; wie bei Fernkampfwaffen erhältst du außerhalb der kurzen Reichweite einen Disadvantage. Geworfen ist die Waffe verloren, bis du sie beim Ziel wieder aufhebst."],
      ["Two-Handed.","Du musst diese Waffe mit zwei Händen führen. Greifst du mit ihr an, nutzt sie beide Hände."],
      ["Unique.","Diese Waffe hat eigene Regeln. Sie stehen in der Beschreibung der Waffe oder direkt hinter dem Wort „Unique“ (etwa „Unique: verliert Two-Handed“)."]
    ]},
    {t:"h", x:"Unarmed Attacks"},
    "Schläge, Tritte, Ellbogenstöße, Kopfstöße und Bisse sind Beispiele für waffenlose Angriffe. Du machst einen waffenlosen Angriff mit Athletics.",
    "**Expertise.** Anders als die übrigen besonderen Waffen kannst du Unarmed Attacks als Waffen-Expertise wählen.",
    "**Unique Traits.** Waffenlose Angriffe haben folgende eigene Traits:",
    {t:"dl", x:[
      ["Immer verfügbar.","Waffenlose Angriffe zählen nicht als Waffenangriffe, sind aber Nahkampfangriffe, die jedem Charakter innewohnen. Du musst keine Waffe halten, um waffenlos anzugreifen, und man kann dich ihrer nicht entwaffnen. Du kannst auch waffenlos angreifen, wenn beide Hände etwas halten; ist dein zweiter Strike in einem Zug aber ein waffenloser Angriff, folgt er den Regeln für Nebenhand-Angriffe."],
      ["Krafttraining.","Der Schadenswürfel eines waffenlosen Angriffs hängt von deinem Strength-Wert ab, siehe Tabelle „Waffenloser Schaden“."]
    ]},
    {t:"tbl", h:"Waffenloser Schaden", head:["Strength","Schaden"], rows:[["0–2","1 impact (kein Wurf)"],["3–4","1W4 impact"],["5–6","1W8 impact"],["7–8","2W6 impact"],["9+","2W10 impact"]]},
    {t:"h", x:"Improvised Weapons"},
    "In der Hitze des Augenblicks greifst du vielleicht mit einem Gegenstand an, der keine richtige Waffe ist (etwa mit einem Topf), oder nutzt eine Waffe ungewöhnlich (etwa einen Shortbow wie einen Staff). Kannst du einen Gegenstand mit einer oder beiden Händen aufheben, kannst du ihn als improvisierte Waffe nutzen!",
    "**Expertise.** Anders als die übrigen besonderen Waffen kannst du Improvised Weapons als Waffen-Expertise wählen. Dann profitieren deine Angriffe mit improvisierten Waffen von den Expert Traits der ähnlichsten Waffe, auch ohne Expertise in dieser Waffe.",
    "**Eine improvisierte Waffe nutzen.** Greifst du mit einer improvisierten Waffe an, entscheidet die SL, welcher nicht besonderen leichten oder schweren Waffe sie am ähnlichsten ist. Greife an wie mit dieser Waffe, füge aber den Trait Fragile hinzu.",
    {t:"box", h:"Spezial-Expertisen", b:[
      "Die Expert Traits jeder Waffe und Rüstung verlangen eine bestimmte Expertise (siehe „Expertises“ in Kapitel 3). Für die meisten Waffen und Rüstungen kannst du diese Expertise bei der Erschaffung oder beim Stufenaufstieg wählen. Manche Gegenstände dieses Kapitels verlangen jedoch Spezial-Expertisen, die nur über Talente, Belohnungen oder Ausbildung (siehe „Downtime“ in Kapitel 9) zu erhalten sind: **Grandbow, Half-Splitter, Splitterklinge, Splitterrüstung** und **Warhammer**."
    ]}
  ]}
]);
