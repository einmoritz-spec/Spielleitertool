/* Mistborn Kap. 9 – Schaden, Verletzung und Tod (S. 312–315). Tabellen exakt, Regeltexte knapp zusammengefasst. */
COS.abs("mb", "abenteuern", [
  { id: "schaden", t: "Schaden, Verletzung und Tod", p: 312, ico: "gal/mb-handbook/ico-medic", b: [
    "Ob mutiger Rebell gegen unmögliche Übermacht in Ära 1 oder furchtloser Abenteurer in fremden Landen in Ära 2: Das Risiko von Verletzung und Tod ist allgegenwärtig.",
    {t:"h", x:"Schaden"},
    "Erleidest du Schaden, sinkt deine aktuelle Health um diesen Betrag (siehe „Health“ in Kapitel 3). Trägst du Rüstung, kann ihr Deflect-Wert den Schaden je nach Art mindern (siehe „Deflect“ in Kapitel 3). Sinkst du auf 0 Health, wirst du Unconscious und erleidest eine Verletzung (Injury), sodass dir schwere Verletzung oder Tod droht. Jedes Mal, wenn du bei 0 Health Schaden nimmst, erleidest du eine weitere Verletzung. Tötet dich die Verletzung nicht, bleibst du Unconscious, bis du Health erholst oder dich entscheidest, das Bewusstsein wiederzuerlangen (siehe „Zustände“).",
    {t:"h4", x:"Schadensarten"},
    "Die meisten Effekte nennen ihre Schadensart. „Verursacht zusätzlichen Schaden“ ohne Angabe heißt: dieselbe Art wie der zugrunde liegende Schaden. Die Art ändert meist nichts, nur manche Regeln wirken auf einzelne Arten: Dein Deflect-Wert mindert Energy-, Impact- und Keen-Schaden (siehe „Armor“ in Kapitel 7), und manche Gegner sind gegen bestimmte Arten weniger anfällig. Zur Einordnung von Effekten in der Geschichte:",
    {t:"glos", sp:3, x:[
      ["Energy", "Hitze und Energie (Feuer, Blitz). Wird durch deinen Deflect-Wert gemindert."],
      ["Impact", "Zerquetschen und Prügeln (Schlag mit einem Duellstock, ein Stück Metall). Wird durch deinen Deflect-Wert gemindert."],
      ["Keen", "Schneiden, Durchbohren, Aufspießen (Dolch, spitze Holzpfähle). Wird durch deinen Deflect-Wert gemindert."],
      ["Spirit", "Schädigt Körper und Geist. Wird nicht durch deinen Deflect-Wert gemindert."],
      ["Vital", "Belastet deine Konstitution (Gift, Ersticken, extreme Kälte). Wird nicht durch deinen Deflect-Wert gemindert."]
    ]},
    {t:"h", x:"Verletzungen"},
    {t:"bild", src:"gal/mb-handbook/full/s316-help-trained-medic-01", r:"r k"},
    "Deine Health steht für allgemeines körperliches Wohlbefinden und Ausdauer. Erholst du Health, heilen kleine Wunden wie Schrammen und Prellungen schnell. Bei besonders schwerem Schaden kannst du aber eine Verletzung erleiden, die lange heilt oder nie.",
    {t:"karte", n:"Verletzung erleiden", b:["Du erleidest immer eine Verletzung, wenn du auf 0 Health sinkst und wenn du bei 0 Health Schaden nimmst. Auch andere Effekte (Talente, Waffenmerkmale) können Verletzungen verursachen, und die SL kann sie verhängen, wenn die Geschichte es verlangt."]},
    {t:"karte", n:"Injury Roll", b:["Dann machst du einen Injury Roll (wichtige NSC wie wiederkehrende Figuren ebenso, weniger wichtige siehe unten). Er ist keine Fertigkeitsprobe: Wirf einen d20 und wende an:", {t:"ul", x:["**Armor:** Addiere den Deflect-Wert deiner Rüstung.","**Abilities:** Addiere passende Modifikatoren aus Talenten oder anderen Fähigkeiten.","**Injuries:** Subtrahiere 5 für jede Verletzung, die du schon hast. (Anders als bei Proben kann das Ergebnis negativ sein.)"]}, "Vergleiche das Ergebnis mit der Tabelle, um die Dauer zu bestimmen."]},
    {t:"tbl", h:"Injury Duration", w:1, head:["Injury Roll","Dauer"], rows:[
      ["−6 oder weniger","**Tod.** Du stirbst (siehe „Tod“)."],["−5 bis 0","**Permanent Injury.** Du erleidest eine dauerhafte Verletzung."],["1 bis 5","**Vicious Injury.** Zeitweilige Verletzung mit einer Dauer von 6W6 Tagen."],["6 bis 15","**Shallow Injury.** Zeitweilige Verletzung mit einer Dauer von 1W6 Tagen."],["16+","**Flesh Wound.** Zeitweilige Verletzung bis nach einer Long Rest."]]},
    {t:"h4", x:"Wirkung der Verletzung"},
    "Jede Verletzung bleibt, bis sie heilt (dauerhafte gegebenenfalls für immer). Du entscheidest ihre Wirkung: Überlege, was sie verursacht hat und welche Geschichte du für deine Figur willst. Nimm einen Eintrag der Tabelle, würfle einen d8 oder erstelle mit der SL eine eigene Wirkung.",
    {t:"tbl", h:"Injury Effects", w:1, head:["W8","Wirkung","Erzählvorschläge"], rows:[
      ["1–2","Exhausted [−1]","Jede Verletzung, die deine Ausdauer insgesamt senkt."],
      ["3","Exhausted [−2]","Jede Verletzung, die deine Ausdauer insgesamt senkt."],
      ["4–5","Slowed","Verletztes Bein oder Fuß oder jede Verletzung, die dein Tempo insgesamt senkt."],
      ["6","Disoriented","Kopfverletzung oder großflächige Verletzung, die die Sinne überwältigt."],
      ["7","Surprised","Vom Schock der Verletzung überwältigt."],
      ["8","Kann nur eine Hand nutzen","Verletzter Arm oder Hand oder jede Verletzung, die deine Koordination insgesamt senkt."]]},
    {t:"spalten", x:[[
      {t:"karte", n:"Minor NSC und Verletzungen", b:["Erleidet ein Minor NSC eine Verletzung, ist er sofort besiegt. Passt es zur Geschichte, entscheidet der verletzende SC, ob der NSC stirbt oder Unconscious mit einer Verletzung wird. Dann kann er erst wieder aufwachen, wenn er aus anderer Quelle mindestens 1 Health erholt; anders als SC kann er sich nicht selbst entscheiden aufzuwachen. Nach Ermessen der SL sind für Szene oder Geschichte bedeutsame NSC nicht besiegt, sondern können von Verbündeten wiederbelebt werden und weiterkämpfen."]},
      {t:"karte", n:"Von Verletzungen genesen", b:[{t:"bild", src:"gal/mb-handbook/full/s317-adventuring-vin-kelsier-recover-01", r:"r k"}, "Zeitweilige Verletzungen heilen nach der angegebenen Dauer; bei Erholung in der Downtime doppelt so schnell. Einige Talente und Effekte heilen Verletzungen. Dauerhafte heilen nicht ohne übernatürliches Eingreifen, aber deine Figur kann sich anpassen: Der Verlust einer Gliedmaße oder eines gewohnten Sinnes bringt praktische Hürden, die man mit Training, Übung, Spezialerfindungen oder Hilfe von Nahestehenden bewältigen kann."]}
    ],[
      {t:"karte", n:"Verletzungen und Behinderungen", b:["Jeder Spieler darf eine Verletzungswirkung ablehnen und etwas wählen, das zur Geschichte passt. Die Regeln sind nicht dafür gedacht, neue Figuren mit Behinderung zu erschaffen oder zu zeigen, wie Figuren mit Behinderung in diesem Spiel funktionieren. Erschaffst du eine Figur, die nicht alle Sinne voll nutzt (etwa blind), erhältst du nicht die Condition Disoriented, sondern folgst den normalen Regeln der Charaktererschaffung, denn man nimmt an, dass sie Techniken und Hilfsmittel für den Alltag hat. Erzählerisch hat sie Einschränkungen, aber auch Vorteile (etwa unempfindlich gegen rein visuelle Illusionen). Nutzt deine Figur ein Mobilitätshilfsmittel, bestimmt wie bei jeder Figur ihr Speed-Attribut die Bewegungsrate.", "Erleidet deine Figur eine dauerhafte Verletzung, kann sie lernen, sie auszugleichen und die Condition entfernen; erzählerisch erlebt sie die Folgen weiter, aber sie hat Wege gefunden, damit zu leben."]},
      {t:"karte", n:"Verletzungen und Behinderungen darstellen", b:["Recherchiere, wie echte Menschen mit ähnlichen Verletzungen leben, und stelle sie ohne Klischees dar; autobiografische Quellen geben den besten Einblick. Die SL kann mechanische Folgen vorschlagen, aber du führst das Gespräch und hast, anders als sonst im Spiel, immer das letzte Wort darüber, wie eine Verletzung deine Figur beeinflusst."]}
    ]]},
    {t:"bild", src:"gal/mb-handbook/full/s318-lessie-wax-said-lessie-she-01", r:"r k"},
    {t:"h", x:"Tod"},
    "SC sind zäh und halten meist mehrere schwere Verletzungen aus, doch jede Verletzung gibt einen Malus auf künftige Injury Rolls und erhöht die Todesgefahr deutlich. Stirbt deine Figur, kann sie sich gerade lange genug ans Bewusstsein klammern, um letzte Worte zu sprechen: eine letzte Weisheit, ein letzter Scherz, ein letzter Abschied. Ihr kognitiver Aspekt verlässt dann den Körper, bleibt kurz im kognitiven Reich und kehrt dann ins spirituelle Reich zurück, woher die Seele kam.",
    "Nach Ende der Szene kannst du beschreiben, wie ihre Seele in die Beyond übergeht: eine stillere, nachdenkliche Verabschiedung. Ob deine Figur hofft, sich dem Survivor anzuschließen oder sanft ins Nichts zu gleiten, es ist das Ende ihrer Reise, und das Ziel bleibt unbekannt.",
    {t:"spalten", x:[[
      {t:"karte", n:"Zurück ins Leben", b:["In seltenen Fällen können geheimnisvolle Magien im Cosmere eine verweilende Seele wieder an ihren Körper binden. Die Seele muss aber willig sein."]}
    ],[
      {t:"karte", n:"Tod und Invested Effekte", b:["Stirbst du, enden deine aktiven Metallischen Effekte, auch Brennen von Metallen sowie Anzapfen und Speichern in Metalminds. Deine Metalminds mit mindestens 1 Ladung bleiben aber mit diesen Ladungen Invested."]}
    ]]},
    {t:"box", h:"SL-Tipp: SC in Lebensgefahr", b:["In manchen Rollenspielen ist Tod nur eine Unannehmlichkeit, in Mistborn-Geschichten ist er bis auf wenige Ausnahmen endgültig. Überlege daher gut, wann du Figuren in echte Lebensgefahr bringst. Führt eine Entscheidung außerhalb des Kampfes zum sicheren Tod einer Figur, gib dem Spieler eine Warnung außerhalb der Rolle. Im Kampf bietet das Verletzungssystem bedeutsame Risiken und Folgen jenseits des Todes. Will ein Spieler eine Geschichte vom edlen Opfer erzählen, darf seine Figur durch Verletzungen kämpfen und sich in Gefahr begeben! Das ist seine Entscheidung und meist weit befriedigender als ein Tod durch Zufall."]}
  ]}
]);
