COS.abs("mb", "spielleiten", [
  { id: "gegnerregeln", t: "Gegner einsetzen", p: 359, ico: "gal/mb-handbook/ico-inquisitor", b: [
    {t:"bild", src:"gal/mb-handbook/full/s362-pulling-maelstrom-metal-01", r:"v"},
    "Kapitel 8 des Mistborn World Guide bietet eine Reihe von Gegnerprofilen samt eigenen Werten für deine Abenteuer. Auch die meisten veröffentlichten Abenteuer enthalten Gegner, und die Stat Blocks der Tiergefährten im Anhang dieses Buches folgen demselben Format.",
    {t:"dinge", sp:2, x:[
      {n:"Profile", b:"Jedes Gegnerprofil enthält Hintergrundinformationen, gefolgt von einem Abschnitt „Tactics“ mit Hinweisen, falls du unsicher bist, wie du einen Stat Block im Kampf spielst. Das sind nur Vorschläge; passe sie ruhig an den Kampfverlauf und die Bedürfnisse der Szene an. Am Ende jedes Profils stehen die besonderen Regeln des Gegners als Stat Block."},
      {n:"Stat Blocks", b:"Ein Stat Block ist eine vereinfachte Version der Fähigkeiten und Werte von Spielercharakteren und lässt sich dadurch leichter im Kampf führen. Nutzt du ein fertiges Abenteuer und eine Szene verlangt einen Gegner, nennt das Abenteuer meist, welchen; sein Name steht dann fett. Heißt es „zwei Hazekiller nähern sich“, nutzt du den Hazekiller-Stat-Block zweimal."}
    ]},
    {t:"h4", x:"Bestandteile eines Stat Blocks"},
    {t:"dinge", art:"mas", x:[
      {n:"Titel", b:"Je nach Gegner nennt der Titel Spezies, Funktion oder andere Merkmale. Manche wichtigen NSC in Abenteuern haben einen eigenen Stat Block mit ihrem Namen; die Gegner des World Guide tragen eher allgemeine Titel."},
      {n:"Details", b:"Unter dem Titel steht etwa „Tier 2 Boss – Medium Humanoid“: Der **Tier** hilft dir, passend fordernde Gegner zu wählen; die **Rolle** (Minion, Rival oder Boss) zeigt Bedeutung und Komplexität; die **Größe** gibt wie bei SC den kontrollierten Raum an (Small 2,5 Fuß bis Colossal 30+ Fuß); der **Typ** (Humanoid, Tier …) ist nur beschreibend, kann aber bei passender Geschichte besondere Wirkungen haben."},
      {n:"Attribute und Defenses", b:"Gegner nutzen dieselben sechs Attribute und drei Defenses wie SC. Passen manche Zahlen nicht zusammen, wende der Stat Block unsichtbar Boni oder Mali an, ähnlich wie ein Talent."},
      {n:"Health, Focus, Investitur", b:"Der Wert ist Maximum und aktueller Wert zugleich. Triffst du einen NSC in mehreren Szenen, überlege, ob er Ressourcen wiederherstellen konnte. Mit dem Bereich in Klammern machst du einen Gegner leichter oder schwerer zu besiegen."},
      {n:"Deflect", b:"Entspricht Rüstung, natürlichem Schutz und Sonderfähigkeiten: Senke eingehenden Impact-, Keen- und Energy-Schaden um den Wert (ohne Angabe 0). Die Klammer nennt die Quelle; entspricht sie einer Rüstung aus Kapitel 7, können die SC sie nach dem Sieg erbeuten."},
      {n:"Bewegung und Sinne", b:"Die Bewegungsrate bestimmt die Move-Aktion, auch besondere Arten wie Schwimmen oder Fliegen. Anders als SC werden Gegner dadurch nie Slowed. Die Sinne geben die Grenze an, wenn der Hauptsinn behindert ist; den Hauptsinn kannst du pro NSC ändern."},
      {n:"Immunities", b:"Manche Gegner sind gegen Effekte immun, meist Zustände. Steht dort „Immobilized“, kann der Gegner sich trotz entsprechender Fähigkeiten frei bewegen. Auch das liegt im Ermessen der SL; kreative Spielende finden vielleicht einen Weg darum."},
      {n:"Skills", b:"Gegner können jede Fertigkeit aus Kapitel 3 nutzen, doch der Stat Block listet nur jene mit Rängen, getrennt nach Physical, Cognitive und Spiritual. Fehlt ein Modifikator, nimm einfach das zugehörige Attribut."}
    ]},
    {t:"h4", x:"Die drei Rollen"},
    {t:"dinge", sp:3, x:[
      {n:"Minion", hl:"0,5 Threat", b:"Schwächer als andere Gegner. Ihre Angriffe können nicht kritisch treffen, und sie sind sofort besiegt, wenn sie eine Verletzung (Injury) erleiden."},
      {n:"Rival", hl:"1 Threat", b:"Keine Zusatzregeln; ein normaler Gegner und eine Standard-Herausforderung für Abenteurer."},
      {n:"Boss", hl:"4 Threat", b:"Fordert eine ganze Gruppe heraus. Der Boss kann pro Runde einen schnellen und einen langsamen Zug nehmen. Nach dem Zug eines Feindes kann er 1 Focus ausgeben, um sofort eine weitere {A1} oder {FREI} zu nutzen, und 1 Focus, um in seinem Zug einen Zustand zu entfernen."}
    ]},
    {t:"box", h:"Beispiel-Stat-Block: Detektiv (Tier 2 Rival – Medium Humanoid)", b:[
      {t:"tbl", w:1, head:["","Str","Def","Spd","Int","Def","Wil","Awa","Def","Pre"], rows:[["Physical / Cognitive / Spiritual","2","15","3","5","18","3","3","15","2"]]},
      "**Health** 50 (40–60) · **Focus** 5 · **Investitur** 0 · **Deflect** 1 (Leder) · **Bewegung** 30 Fuß · **Sinne** 20 Fuß (Sicht)",
      "**Physical:** Agility +4, Heavy Weaponry +5, Light Weaponry +6 · **Cognitive:** Deduction +8, Discipline +6 · **Spiritual:** Insight +6, Perception +6",
      {t:"glos", sp:1, x:[
        ["Zäher Verfolger","Würfelt ein Charakter eine Complication, während der Detektiv ihn verfolgt, kann die SL die {KOMP} ausgeben, damit der Detektiv zur Szene stößt."],
        ["Auge des Gesetzes","Scheitert ein Charakter bei einer Deception-Probe gegen den Detektiv, verliert er 1 Focus."],
        ["{A1} Schlag: Duellstock","Angriff +6, Reichweite 5 Fuß, 1W8 + 6 Impact-Schaden. Bei Treffer kann der Detektiv 1 Focus ausgeben, um ein Ziel der Größe Large oder kleiner Prone zu machen."],
        ["{A1} Schlag: Messer {ERA1}","Angriff +6, Reichweite 5 Fuß oder Distanz 20/60 Fuß, 1W4 + 6 Keen-Schaden. Bei einem Fernangriff kann er 1 Focus ausgeben, um das Ziel Slowed zu machen."],
        ["{A1} Schlag: Kurzläufige Pistole {ERA2}","Angriff +6, Distanz 20/60 Fuß, 1W4 + 6 Keen-Schaden. Pierce: Der Schaden kann nicht durch Deflect des Ziels gesenkt werden. Loaded [6]: Nachladen auf volle Munition als {A1}."],
        ["{A2} Schwäche erkennen","Der Detektiv würfelt Insight gegen die Physical Defense eines Ziels, das er im Umkreis von 60 Fuß wahrnimmt. Bei Erfolg wird dessen Deflect bis Ende seines nächsten Zuges 0, der nächste Schlag des Detektivs gegen das Ziel verursacht 2W6 Extraschaden, und er kann als {FREI} Disengage nutzen."],
        ["{REAKT} Hilfe oder Schaden (1 Focus)","Bevor ein Charakter, den der Detektiv beeinflussen kann, eine Fertigkeitsprobe ablegt, gibt der Detektiv ihm einen Advantage oder Disadvantage darauf."]
      ]}
    ]},
    {t:"h4", x:"Sonderregeln für Gegner"},
    {t:"dinge", art:"mas", x:[
      {n:"Besiegte Gegner", b:"Bei 0 Health ist ein Gegner besiegt. Im Kampf gelten die meisten als tot (siehe „Damage, Injury, and Death“ in Kapitel 9). Nach Ermessen der SL können NSC mit erzählerischer Bedeutung stattdessen Unconscious fallen und Injury-Würfe wie SC machen. Wollen die SC mit nicht tödlichen Mitteln besiegen, entscheidet die Person mit dem letzten Schlag, dass der NSC bewusstlos mit einer Injury fällt. Er bleibt es, bis er aus anderer Quelle mindestens 1 Health zurückerhält."},
      {n:"Metallic-Art-Skills", b:"Können Gegner Allomantische Metalle brennen oder Feruchemische Metallgeister nutzen, nennt der Stat Block die Invested-Skills (Allomantie, Ferrochemie oder beides) mit Modifikator, Rängen und Kräften, etwa „Ferrochemie +6 (2 Ranks; Gold)“. Die Kräfte stehen vereinfacht in Features und Aktionen; Kosten stehen in Klammern hinter dem Namen. Nutzt ein Gegner einen Metallgeist, zeigt ein Feature die gespeicherten Charges, mit denen er meist in die Szene startet. Die vereinfachten Kräfte brauchen keine Ränge; willst du die vollen SC-Regeln nutzen, orientiere dich an den gelisteten Rängen."},
      {n:"Features", b:"Besondere Regeln, die den Gegner betreffen, ohne dass sie eine Aktion, freie Aktion oder Reaktion brauchen; sie entsprechen oft den „immer aktiven“ oder „besonders aktivierten“ Fähigkeiten eines SC."},
      {n:"Aktionen", b:"Sie folgen den Regeln der SC-Aktionen, also nie dieselbe Aktion zweimal pro Zug. Gegner können außerdem alle Aktionen aus Kapitel 10 nutzen, etwa Move, Gain Advantage und Reactive Strike. Scadrianische Gegner mit Investitur können Drink Vial nutzen; die SL darf annehmen, dass sie genug Fläschchen dabeihaben. Era-Symbole {ERA1} {ERA2} zeigen auf eine Ära beschränkte Aktionen."},
      {n:"Angriffe", b:"Ein Angriff nennt Modifikator, Reichweite oder Distanz und das Ergebnis eines Treffers. Wo nichts anderes steht, zielt er auf die Physical Defense. Der Waffenname ist nur beschreibend und löst keine Tags wie Two-Handed aus. Angriffe mit Reichweite sind meist Nahkampf, solche mit Distanz Fernkampf. Im Zweifel gestalte die Szene dynamisch und fordernd."},
      {n:"Schaden und Waffenmerkmale", b:"Der Stat Block nennt Würfel, Modifikatoren und Schadensart: 1W4 + 6 Keen heißt, würfle einen W4 und addiere 6. Auch Gegner können streifen (Graze): 1 Focus pro Ziel, Schaden gleich der Würfelsumme. Merkmale wie Pierce, Loaded oder Blast werden im Angriff kurz erklärt (siehe „Weapon Traits“ in Kapitel 7)."},
      {n:"Aluminiumwaffen", b:"Angriffe mit Aluminiumwaffen oder -munition können nicht von Iron- oder Steel-Allomantie oder anderen Invested-Fähigkeiten beeinflusst werden (siehe „Allomantically Inert Materials“ in Kapitel 6)."},
      {n:"Reactive Strikes", b:"Wie SC geben Gegner 1 Focus aus, um anzugreifen, wenn ein Feind freiwillig ihre Reichweite verlässt – mit einer {A1}-Angriffsaktion mit Reichweite, nicht mit einer reinen Distanzwaffe. Trägt eine Gegneraktion denselben Namen wie eine Aktion dieses Buches, gelten sie als Duplikate und lassen sich nicht im selben Zug kombinieren."},
      {n:"Fertig gerechnet", b:"Wo eine Probe nötig ist, stehen die Modifikatoren schon im Stat Block („Attack +11“). Kosten in Focus oder Investitur stehen in Klammern hinter dem Aktionsnamen, wenn sie immer anfallen, sonst im Text."}
    ]},
    {t:"h4", x:"Opportunities und Complications bei Gegnern"},
    "Proben von Gegnern können die Einsätze nicht erhöhen, daher würfeln sie meist keinen Plot Die. Trotzdem können sie Opportunities und Complications erleben: durch ihren d20-Wurf (siehe „Opportunity and Complication Ranges“ in Kapitel 3) oder durch die Würfe der SC. Manche Gegner, vor allem Bosse, haben eine Fähigkeit, auf die du die Complication eines SC ausgeben kannst – dafür haben sie eine Schwäche: Würfelt ein SC eine Opportunity, kann er sie auf den Opportunity-Effekt des Gegners ausgeben und ihn behindern.",
    {t:"dinge", sp:2, x:[
      {n:"Ideen bei Opportunity des Gegners", b:[{t:"ul", x:["Der Gegner oder ein Verbündeter erhält einen Advantage auf die nächste Probe.","Der Gegner erhält 1 Focus (bis zum Maximum).","Der Gegner muss auf seine nächste kostenpflichtige Aktion keinen Focus oder Investitur zahlen.","Der Gegner belegt sein Ziel bis zu seinem nächsten Zug mit einem Zustand.","Die Erzählung verschiebt sich leicht zu seinen Gunsten."]}]},
      {n:"Ideen bei Complication des Gegners (oder Opportunity eines SC)", b:[{t:"ul", x:["Der Gegner oder ein Verbündeter erhält einen Disadvantage auf die nächste Probe.","Der Gegner verliert 1 Focus.","Der Gegner erleidet bis Ende seines nächsten Zuges einen Zustand.","Die Erzählung verschiebt sich leicht zu Gunsten der Gruppe. Lass die Spielenden vorschlagen, wie das aussieht."]}]}
    ]},
    {t:"box", h:"Gegner-Module", b:["Du kannst einem Stat Block optionale Module hinzufügen, die mehr Fähigkeiten verleihen (und meist die Bedrohung erhöhen). Die Module des Mistborn World Guide machen jeden Stat Block zu einem Kandra oder Koloss-Blütigen, verleihen Allomantische oder Feruchemische Kräfte oder implantieren einen Hemalurgischen Dorn. Anleitungen stehen in Kapitel 8 des World Guide."]}
  ]},
  { id: "kampfszenen", t: "Kampfszenen bauen", p: 363, ico: "gal/mb-handbook/ico-zug", b: [
    {t:"bild", src:"gal/mb-handbook/full/s368-gamemastering-twinborn-gunslinger-gracefully-01", r:"r k"},
    "Gespräche und Endeavors folgen den Bedürfnissen der Handlung und lassen sich leichter improvisieren. Kämpfe dagegen hängen stark an der Mathematik des Systems; es ist nicht leicht, sie spaßig und passend fordernd zu planen. Veröffentlichte Abenteuer liefern fertige Kampfszenen für die erwartete Stufe. Willst du eigene mit Gegnerprofilen bauen, hilft dieser Abschnitt, sie gegen Stufe und Kampfstärke deiner Gruppe auszubalancieren.",
    {t:"h4", x:"Tier bestimmen"},
    "Mit steigender Stufe werden die SC stärker und brauchen größere Prüfungen. Jeder Gegner gehört einem Tier (1–4) an, das dem Tier der Gruppe entspricht (siehe „Character Advancement“ am Ende von Kapitel 1). Das Tier zeigt die Stufen, für die ein Gegner gedacht ist; du kannst ihn aber auch darüber oder darunter einsetzen, um ungewöhnliche Kämpfe zu schaffen.",
    {t:"h4", x:"Schwierigkeit festlegen"},
    "Entscheide vor der Gegnerwahl, wie fordernd die Szene sein soll: ein gefährlicher Kampf mit anschließender Erholung oder ein kurzes Scharmützel unterwegs? Die Schwierigkeit ergibt sich aus der Bedrohung (Threat) der Gegner im Verhältnis zur Zahl der SC. Die Threat-Werte der gewählten Gegner sollten zusammen etwa der gewünschten Gesamtbedrohung entsprechen.",
    {t:"dinge", sp:3, x:[
      {n:"Leicht", hl:"½ × Anzahl SC", b:"Bei vier Spielenden: Threat 2. Die Gruppe meistert solche Szenen ohne große Mühe."},
      {n:"Durchschnittlich", hl:"1 × Anzahl SC", b:"Bei vier Spielenden: Threat 4. Nach zwei bis drei solchen Kämpfen braucht die Gruppe womöglich eine Long Rest."},
      {n:"Schwer", hl:"1,5 × Anzahl SC", b:"Bei vier Spielenden: Threat 6. Mehr als einen davon zwischen zwei Long Rests übersteht die Gruppe wahrscheinlich nicht."}
    ]},
    {t:"dinge", sp:2, x:[
      {n:"Eine durchschnittliche Gruppe", b:"Die Threat-Werte setzen eine Mischung aus Stärken voraus: manche SC glänzen im Kampf, andere abseits davon. Sind die meisten auf Kampf optimiert (oder die Spielenden besonders taktisch), erhöhe die Gesamtbedrohung; liegen die Stärken außerhalb des Kampfes oder spielen die Spielenden wenig strategisch, senke sie."},
      {n:"Leistungssprünge", b:"Innerhalb eines Tiers sind die SC beim Eintritt schwächer und kurz vor dem nächsten Tier stärker. Auch Schusswaffen und zusätzliche Angriffsaktionen (etwa das Talent Devastating Blow) lassen die Kampfkraft sprunghaft steigen. Berücksichtige das; eventuell brauchst du mehr Gegner."}
    ]},
    {t:"h4", x:"Gegner wählen"},
    "Die Rolle eines Gegners bestimmt auch seinen Threat-Wert (gültig nur im eigenen Tier). Addiere Gegner, bis die Summe die gewünschte Gesamtbedrohung erreicht. Für einen schweren Kampf mit vier Spielenden (Threat 6) passen etwa ein Boss plus zwei Rivals oder vier Rivals plus vier Minions.",
    {t:"tbl", h:"Gegner-Threat nach Tier", w:1, head:["Tier von Gruppe und Gegner","Minion","Rival","Boss"], rows:[
      ["Gegner 3 Tiers über der Gruppe","4","8","32"],["Gegner 2 Tiers über der Gruppe","2","4","16"],["Gegner 1 Tier über der Gruppe","1","2","8"],
      ["Gleiches Tier","0,5","1","4"],["Gruppe 1 Tier über dem Gegner","0,25","0,5","2"],["Gruppe 2 Tiers über dem Gegner","0","0,25","1"],["Gruppe 3 Tiers über dem Gegner","0","0","0,5"]]},
    "Als Faustregel: Ist ein Gegner ein Tier höher als die SC, verdoppelt sich sein Threat pro Tier; ist er niedriger, halbiert er sich pro Tier (auf das nächste Viertel gerundet). Bei einer Gruppe in Tier 1 hat ein Tier-2-Rival also Threat 2, in Tier 2 Threat 1 und in Tier 3 Threat 0,5.",
    {t:"h4", x:"Gegner-Health anpassen"},
    "Willst du den Kampf nachjustieren (etwa weil die Gruppe auf Kampf optimiert ist), ändere die Health der Gegner. Weniger Health hält schwache Gruppen im Schwung; mehr Health lässt starke Charaktere ihre Fähigkeiten besser ausspielen. Jeder Stat Block nennt Fixwert und Bereich; bei „60 (48–72)“ kannst du 60 nehmen, auf 48 senken, auf 72 erhöhen oder irgendwo dazwischen bleiben. So variierst du auch einzelne Gegner einer Gruppe."
  ]},
  { id: "vielfalt", t: "Abwechslung im Kampf", p: 366, ico: "gal/mb-handbook/ico-patron", b: [
    "Kämpfe brauchen pro Minute Spielzeit am meisten echte Zeit. Setze sie daher sparsam ein und gib jedem ein eigenes Gesicht.",
    {t:"dinge", sp:3, x:[
      {n:"Gelände variieren", b:"Baue Höhenunterschiede ein, lass die SC in unterschiedlichen Abständen starten oder füge gefährliches oder schwieriges Gelände hinzu. Dieselben Gegner auf anderem Schlachtfeld ergeben einen ganz anderen Kampf."},
      {n:"Die vorige Szene bedenken", b:"Die Szene davor kann den Kampfbeginn ändern: Eine gescheiterte Verhandlung lässt die SC mit wenig Focus starten, ein nächtlicher Hinterhalt ohne bereite Ausrüstung."},
      {n:"Ziele jenseits des Tötens", b:"Meist kämpfen beide Seiten für mehr: ein Tor halten, eine Geisel retten, Zuschauer beeindrucken, einen Flüchtigen fangen. Lass die Gegner taktisch so agieren, dass die SC zwischen Kampf und Ziel wählen müssen."},
      {n:"Ressourcen und Gelegenheiten", b:"Verteile Hilfsmittel auf dem Schlachtfeld: wacklige Felsbrocken, herumliegende Allomantische Metalle, offen stehende Sprengstoffe. Greift niemand zu, bitte die Spielenden, Opportunities dafür auszugeben."},
      {n:"Gegner mischen", b:"Gegnerprofile ergänzen einander. Mische verschiedene Typen, um die SC auf neue Weise zu fordern."}
    ]},
    {t:"h4", x:"Metalborn herausfordern"},
    "Können hochstufige Metalborn-SC über Hindernisse fliegen oder beschleunigt heilen, ist es schwer, sinnvolle Herausforderungen zu planen. Scadrial hat Werkzeuge dafür:",
    {t:"dinge", art:"mas", x:[
      {n:"Allomantische Granaten", hl:"Era 2", b:"In Süd-Scadrial Malwish-Primerwürfel genannt; sie lassen Allomanten ihre Kräfte auf Distanz einsetzen, etwa ein Chromium-Nebeling, das einen Bereich Investitur verlieren lässt."},
      {n:"Aluminium", b:"Hemmt Brass-, Iron-, Steel- und Zinc-Allomantie und stört auch andere Allomantische Fähigkeiten auf seltsame Weise."},
      {n:"Atium", hl:"Era 1", b:"Gegner, die Atium brennen, sind fast unbesiegbar; die SC müssen weichen oder die Vorräte aussitzen."},
      {n:"Schusswaffen", hl:"Era 2", b:"Viele Metalborn-Fähigkeiten wirken weniger fantastisch, wenn jeder zum Münzwerfer werden kann."},
      {n:"Hazekiller", b:"Feinde, die Metalborn-Fähigkeiten vorhersehen und kontern. Sie sollten taktisch handeln und Momente nutzen, in denen Metalborn knapp an Ressourcen sind."},
      {n:"Andere Metalborn", b:"Zusammenarbeitende Gruppen sind einprägsam: Chromium- und Nicrosil-Nebelinge offensiv, Bronze-Nebelinge defensiv, in Era 1 auch Mistborn oder Feruchemisten im Verbund."},
      {n:"Ressourcen entziehen", b:"Schnell und störend: Mit Complications stehlen Gegner Metallgeister oder zerstören Fläschchen. Das frustriert, also sparsam nutzen."},
      {n:"Weißer Sand", b:"Meist tiefschwarz, wird er bei Kontakt mit Investitur weiß und verrät so manche Metalborn-Kräfte, besonders in angespannten Momenten. Fremdweltler und Geisterblüter haben möglicherweise Zugang."}
    ]},
    "Setze diese Mittel hin und wieder ein, aber nicht ständig, sonst leidet der Spaß. Statt nur die Schwierigkeit zu erhöhen, gestalte Begegnungen, die sich nicht mit roher Gewalt lösen lassen: Intrigen, Rätsel und größere Verantwortung fordern die SC ebenfalls."
  ]}
]);
