COS.abs("sl", "gegenstaende", [
  { id: "shardblades", t: "Shardblades und Half-Shards", p: 249, b: [
    {t:"bild", src:"gegenstaende/w-shardblade", r:"r"},
    {t:"h", x:"Shardblades und Radiante Shardblades"},
    "Shardblades gehören zu den kostbarsten Gegenständen Roshars. Diese Waffen sind fünf bis sechs Fuß lang, mindestens eine Handspanne breit, prachtvoll verziert und erstaunlich leicht. Sie schneiden durch fast alles wie ein heißes Messer durch Chull-Schmalz, und wer an sie gebunden ist, kann sie aus dem Nichts herbeirufen.",
    "Shardblades bestehen aus einem unbekannten Metall, in Griff oder Parierstange ist ein Edelstein eingelassen. Anders als nicht Invested Waffen schneiden Shardblades fast jedes nicht lebende Material – auch nicht Invested Stein und Metall – so mühelos wie Wasser. Lebende Wesen durchdringen sie ohne die übliche Wunde: Sie schneiden die Seele statt Fleisch und Knochen. Wird der Kern einer Gliedmaße von einer Shardblade „durchtrennt“, wird alles jenseits des Schnitts Blade-tot – grau und leblos. Trifft das die Wirbelsäule oder den Kopf eines Charakters, brennen seine Augen aus, und er stirbt sofort.",
    "**Unique Traits.** Shardblades haben folgende eigene Traits:",
    {t:"dl", x:[
      ["Herbeirufen und Entlassen.","Einmal gebunden (siehe „Eine Shardblade binden“), braucht eine Shardblade zehn Herzschläge, um zu erscheinen. Ziehst du sie mit Interact, materialisiert sie erst zu Beginn deines nächsten Zugs in deiner Hand. Entlassen kannst du sie mit einem bloßen Gedanken (keine Aktion nötig); dann löst sie sich in Nebel auf, bis du sie wieder brauchst."],
      ["Spirituelle Verletzung.","Shardblades sind Invested Waffen, die den Geist eines Menschen durchtrennen können. Zwingt eine Shardblade ein Ziel zu einem Injury-Wurf (etwa weil es auf 0 Health sinkt oder durch den Trait Deadly), bestimme die Injury mit der Tabelle „Shardblade-Verletzungsdauer“, ohne den Deflect-Wert des Ziels zu addieren (statt mit der Tabelle „Verletzungsdauer“ in Kapitel 9)."]
    ]},
    {t:"tbl", h:"Shardblade-Verletzungsdauer", head:["Injury-Wurf","Injury"], rows:[
      ["16+","**Fleischwunde.** Der Charakter erleidet für den Rest des Tages eine vorübergehende Injury."],
      ["1–15","**Spirituelle Verletzung.** Das Ziel erleidet eine dauerhafte Injury. Durchtrenntes Fleisch wird grau und leblos. Nicht Invested Heilung kann diese Injury nicht heilen."],
      ["0 oder weniger","**Tod.** Der Charakter stirbt (siehe „Tod“)."]
    ]},
    {t:"h4", x:"Eine Shardblade binden"},
    "Über den Edelstein einer Shardblade kannst du dich an sie binden. Das dauert meist etwa 5 Tage, doch lösen kannst du die Bindung mit wenigen Augenblicken Konzentration. Bist du an eine Shardblade gebunden, kannst du sie überall herbeirufen, indem du es willst – zehn Herzschläge später verdichtet sie sich aus Nebel in deiner Hand. Verlässt deine gebundene Shardblade deine Hand, löst sie sich sofort wieder auf, außer du willst es nicht.",
    "Du kannst mehrere Shardblades zugleich gebunden haben, doch jede Shardblade kann nur an einen Charakter gebunden sein. Die Shardblade eines anderen Charakters kannst du nur binden, wenn er tot ist oder seine Bindung freiwillig gelöst hat.",
    {t:"h4", x:"Radiante Shardblades"},
    {t:"bild", src:"gegenstaende/radiantblade", r:"r", x:"Die lebende Shardblade einer Edgedancerin leuchtet in diamantenem Licht."},
    "Vor Tausenden von Jahren verloren die Menschen Roshars das Wissen, woraus Shardblades bestehen und wie man sie herstellt. Bestimmte Charaktere – uralte Wesen, Radianten höherer Ideale und Menschen in ihrem Umfeld – wissen jedoch, was Shardblades wirklich sind: die Leichen Radianter Spren, getötet, als ihre gebundenen Ritter in der Recreance ihren Eiden abschworen.",
    "Radianten des Third Ideal oder höher können „lebende“ Shardblades führen: ihr gebundenes Spren, physisch als Waffe manifestiert. Eine solche Blade lässt sich herbeirufen, sobald ihr Spren bereit ist (statt nach zehn Herzschlägen wie bei Shardblades toter Spren). Anders als bei anderen Shardblades leuchten meist Glyphen und Symbole auf der Klinge, doch du kannst sie jederzeit wie eine „tote“ Blade aussehen lassen. Während du deine Radiante Shardblade führst, kannst du telepathisch mit deinem Spren sprechen. In Klingengestalt kann der Spren aber keine Fähigkeiten nutzen, für die er sich selbstständig bewegen müsste.",
    "**Unique Traits.** Radiante Shardblades haben folgende eigene Traits:",
    {t:"dl", x:[
      ["Schnelleres Herbeirufen.","Ziehst du deine Radiante Shardblade mit Interact, erscheint sie sofort in deiner Hand. Entlassen kannst du sie mit einem bloßen Gedanken (keine Aktion nötig); dann löst sie sich in Nebel auf, bis du sie wieder brauchst."],
      ["Formbare Gestalt.","Mit {FREI} kannst du die Form deiner Radianten Shardblade ändern und eine beliebige nicht besondere Nahkampfwaffe aus den Waffenkarten wählen. Deine Blade nutzt dann deren Skill und erhält deren Traits, solange sie diese Form hat; hast du eine Expertise in der gewählten Waffe, erhält sie auch deren Expert Traits. Du würfelst die doppelten Schadenswürfel dieser Waffe (ein Shard-Longspear würfelt etwa 2W8 statt 1W8), und sie verursacht Spirit-Schaden statt ihres üblichen Typs."],
      ["Radiante Shardblade.","Deine Radiante Shardblade hat Schnelleres Herbeirufen statt Herbeirufen und Entlassen und nicht den Trait Dangerous anderer Shardblades. Ansonsten folgt sie den Regeln gewöhnlicher Shardblades."]
    ]},
    {t:"box", h:"Radianten mit nicht radianten Shardblades", b:[
      "Radianten, die eine nicht radiante Shardblade führen wollen, hören unablässiges, gequältes Schreien. Hast du ein First-Ideal-Key-Talent, wirst du Disoriented und erhältst einen Disadvantage bei allen Tests, solange du eine solche Shardblade berührst oder hältst. Zu Beginn deines Zugs kannst du 3 Focus ausgeben, um diesen Effekt bis zum Beginn deines nächsten Zugs zu ignorieren."
    ]},
    {t:"h", x:"Half-Shards"},
    "Half-Shards sind rautenförmige, zweihändige Drachenschilde mit einem besonderen Augmenter-Fabrial auf der Rückseite, das sie den Hieben von Shardblades widerstehen lässt. Wie normale Schilde dienen Half-Shards vor allem der Verteidigung, lassen sich aber auch als Waffe führen.",
    "**Unique Traits.** Half-Shards haben folgende eigene Traits:",
    {t:"dl", x:[
      ["Charges (1 Charge).","Ein Half-Shard verstärkt sich mit Stormlight aus den Edelsteinen seines Fabrials. Ein normaler Half-Shard hat 1 Charge (manche auch mehr); solange er mindestens 1 Charge hat, ist er Invested. Bevor du Schaden erleidest, während du einen Half-Shard führst, kannst du eine Charge verbrauchen (keine Aktion nötig), um deinen Deflect-Wert gegen diesen Angriff um 10 zu erhöhen; bis der Angriff abgehandelt ist, gilt dein Deflect-Wert gegen alle Schadensarten. (Wenn es zur Geschichte passt, kann die SL entscheiden, dass du vor manchen Schadensquellen nicht geschützt bist, etwa extremer Kälte.)"],
      ["Aufladen.","Half-Shards werden wie üblich aufgeladen (siehe „Gegenstände nutzen“), über ungefasste Edelsteine oder einen Radianten. Ihre Charges brauchen aber deutlich mehr Investiture als die meisten Fabriale: 5 Investiture oder 5 Edelsteine (statt 1) für eine einzige Charge."]
    ]},
    {t:"h", x:"Warhammers"},
    "Rosharische Warhammers haben Stiele so dick wie das Handgelenk eines Kriegers und einen Metallkopf fast so groß wie sein Rumpf. Wegen ihres enormen Gewichts können sie meist nur Menschen in Shardplate führen. Daher nennt man sie gewöhnlich Shardhammers, obwohl sie aus gewöhnlichem Material bestehen.",
    "**Unique Traits.** Hast du die Spezial-Expertise Warhammer, erhältst du folgenden besonderen Expert Trait:",
    {t:"dl", x:[
      ["Zermalmendes Gewicht.","Triffst du einen Charakter deiner Größe oder kleiner mit dieser Waffe, kannst du ihn zusätzlich bis zu 10 Fuß waagrecht stoßen. Dann kannst du auch {OPP} ausgeben, um beliebig viele weitere Charaktere deiner Größe oder kleiner in deinem Reach zu wählen und sie in dieselbe Richtung gleich weit zu stoßen."]
    ]}
  ]}
]);
