/* Mistborn Kap. 9 Abenteuern – Rollenspiel, Zeit, Szenen, Ereignisse (S. 303–306). Knappe Zusammenfassung, Volltext über die S.-Links. */
COS.kap("mb", {
  id: "abenteuern", buch: "mb-handbook", en: "Adventuring", de: "Abenteuern", p: 303,
  abschnitte: [
    { id: "rollenspiel", t: "Rollenspiel", p: 303, ico: "gal/mb-handbook/ico-rolle", b: [
      {t:"bild", src:"gal/mb-handbook/full/s303-jak-elizandra-llama-01", r:"r k"},
      "Zwischen Höhen und Tiefen, vom Überlebenskampf in den Gassen Luthadels bis zum Aufstieg zu den Wolkenkratzern Elendels, erzählen deine Abenteuer auf Scadrial von persönlichen Kämpfen, Willensproben und Siegen über uralte Machtstrukturen. Die Regeln dieses Buches passen auf unzählige Situationen: Nimm, was dir hilft, und behalte nur, was deiner Geschichte dient.",
      "Jede Szene folgt dem gleichen Rhythmus: Die SL beschreibt die Szene, die Spieler entscheiden, was sie tun, die SL erzählt die Folgen. Dabei spielt ihr eure Charaktere: Du bestimmst, wie deine Figur spricht, denkt und handelt.",
      {t:"spalten", x:[[
        {t:"karte", n:"Erste Person", b:["Du versuchst, deine Figur regelrecht zu verkörpern, und beschreibst ihre Handlungen als deine eigenen. Du sprichst oft wie sie, spielst vielleicht Mimik und Gesten nach und lässt Stand oder Beruf in der Sprechweise anklingen. Das kann sehr eintauchend sein; ein paar kulturelle Anhaltspunkte machen die Dialoge noch besser.", "Rollenspiel soll andere einladen, nicht verunsichern: Achte bei ausdrucksstarken Gesten auf den Abstand zu den Mitspielern und verzichte auf Akzente nach realen Kulturen."]}
      ],[
        {t:"karte", n:"Dritte Person", b:["Du nennst deine Figur beim Namen, beschreibst, was sie tut und sagt, und erzählst Stimmung und Gedanken. Das hilft besonders in emotionalen Szenen oder wenn du nichts ausspielen möchtest, und lässt die anderen hinter die Kulisse blicken.", "Bei schwierigen oder kontroversen Figuren trennt es das Verhalten der Figur von deiner eigenen Haltung. Etwa: „Weil das Obstacle meiner Figur Selbstsucht ist, versucht er, sich einen größeren Anteil der Beute der Crew zu sichern.“"]}
      ]]},
      "Beide Stimmen sind richtig; nutze, was zu dir, deiner Figur und der Gruppe passt, und wechsle gern je nach Szene.",
      {t:"h", x:"Was deine Figur weiß"},
      "Trenne, was du als Spieler weißt, von dem, was deine Figur weiß. Es gibt oft Unterschiede bei den Fähigkeiten: Vielleicht erkennst du einen Schluss sofort, während deine Figur ahnungslos bleibt.",
      {t:"spalten", x:[[
        {t:"karte", n:"Wenn du mehr weißt als deine Figur", b:["Mancher Spieler kann dem Reiz kaum widerstehen, Wissen außerhalb der Figur zu nutzen, besonders wenn Unwissen schlecht ausgehen könnte; andere lieben den Kontrast und lenken ihre ahnungslose Figur in dramatische Lagen. Denk an die Geschichte deiner Figur: Statt unmöglichem Wissen über kommende Ereignisse zu folgen, nutze es für dramatische Ironie oder eine schöne Auflösung."]}
      ],[
        {t:"karte", n:"Wenn deine Figur mehr weiß als du", b:["Kennst du das Setting nicht (ganz), heißt das nicht, dass es deine Figur nicht kennt. Glaubst du, sie würde etwas wissen (zu Abstammung, Kultur, Beruf oder Expertises), frag die SL nach Informationen. Deine Figur ist auch nicht auf das Wissen der SL beschränkt: Fasst sie eine Situation nur zusammen, hat deine Figur trotzdem etwas Tolles getan, auch wenn die Kamera nicht darauf gezoomt hat."]}
      ]]},
      {t:"karte", n:"Die Gruppe teilen", b:["Manchmal muss sich die Gruppe teilen, um mehreres gleichzeitig zu erledigen oder gegensätzliche Ziele zu verfolgen. Das macht das Tempo schwieriger, weil Szenen zwischen Gruppen wechseln und die anderen am Tisch wenig zu tun haben. Kapitel 13 gibt der SL Hinweise dazu; meist läuft es besser, wenn alle zusammenbleiben, solange es zur Geschichte passt. Am meisten Spaß macht es, wenn alle mitspielen können."]}
    ]},
    { id: "zeit", t: "Zeit", p: 304, ico: "gal/mb-handbook/ico-zug", b: [
      "Wie in jeder Geschichte ist der Fluss der Zeit das Herz des Rollenspiels: Manchmal vergehen große Zeiträume, manchmal zählt jeder Herzschlag und jede Bewegung wird einzeln erzählt. Die SL legt das Tempo informell fest, oft unmerklich, indem sie die Zeitskala wechselt, etwa vom langsamen „Ihr reist mehrere Stunden durch die Südliche Dominanz“ zum schnellen „Ihr werft euch in Deckung, als ihr Gestalten im Nebel erkennt“. Ausdrücklich verkündet wird das nicht, die Geschichte verlangt es.",
      "So wogt eine Handlung natürlich hin und her: Mal „zoomst“ du heraus, damit Zeit vergeht oder Ereignisse ablaufen, mal „zoomst“ du hinein und spielst sie im Detail aus. Solche Momente heißen Szenen. Die schnelleren Teile sind flexibler: Lange Zeiträume vergehen, ihr ruht zwischen harten Tagen, reist weit oder nutzt Downtime zwischen den aktiven Momenten. Das meiste lässt sich wie eine Montage im Film erzählen; Rast und Downtime haben jedoch Regelfolgen (siehe unten)."
    ]},
    { id: "szenen", t: "Szenen", p: 305, ico: "gal/mb-handbook/ico-strasse", b: [
      "Wenn die Handlung hineinzoomt und einzelne Aktionen Folgen haben, nennt man das eine Szene: harte Kämpfe, heikle Verhandlungen, spannende Erkundungen und mehr. Die Regeln konzentrieren sich auf Szenen, weil sie mehr Anleitung brauchen als schnell erzählte Abschnitte. Die meisten lassen sich einer von drei Arten zuordnen:",
      {t:"glos", sp:3, x:[
        ["Kämpfe", "Mindestens eine Figur steckt in einem körperlich feindseligen Konflikt. Jede Sekunde zählt, Positionen brauchen Präzision, es geht um Leben. Regeln in Kapitel 10."],
        ["Gespräche", "Du sprichst mit anderen Figuren, wenn der Ausgang ungewiss ist und für die Geschichte Bedeutung hat: hitzige Streits, angespannte Verhandlungen, raffinierte Täuschungen. Regeln in Kapitel 11."],
        ["Endeavors", "Du versuchst zu reisen, zu erkunden, zu entdecken, zu verfolgen oder dich zu schleichen. Der Hauptgegner ist meist nicht eine andere Figur, sondern die Umgebung oder die Lage. Regeln in Kapitel 12."]
      ]},
      "Nicht jede Szene passt sauber in eine Art; ein Gespräch kann rasch zum Kampf werden. Wie alle Regeln sind auch die Szenenregeln Richtlinien: Die SL darf sie ändern, nur Teile verwenden oder mischen. Etwa kannst du in einem Gespräch eine Kampfaktion für einen Faustschlag nutzen oder bei einer Verfolgung dem sozialen Einfluss eines NSC widerstehen, mit dem du sprichst.",
      {t:"spalten", x:[[
        {t:"karte", n:"Zwischen Szenen wechseln", b:["Schwung ist wichtig. Ist das Hauptziel einer Szene erreicht (oder verfehlt), geht es meist weiter, damit die Spieler motiviert bleiben. Eine beantwortete Frage wirft oft die nächste auf: Die Figuren feiern, dass sie eine Bande in Elendel gestoppt haben, und erfahren, dass das genau die Gelegenheit für den nächsten Zug des Set war. Manchmal folgen Szenen schnell aufeinander und wirken stark auf Fähigkeiten und Mittel der nächsten. Nach besonders intensiven Szenen braucht die Gruppe vielleicht eine Pause oder die Geschichte springt zur nächsten Entwicklung: Diese Zeit heißt Downtime."]}
      ],[
        {t:"karte", n:"Werte über Szenen hinweg", b:["Rollt eine Szene in die nächste, bleiben deine Werte im Wesentlichen wie zuvor. Aktuelle Health, Focus und Investiture bleiben gleich, bis du sie erholen kannst, durch Fähigkeiten oder eine bedeutende Ruhezeit (siehe „Rast“)."]}
      ]]}
    ]},
    { id: "ereignisse", t: "Ereignisse", p: 305, ico: "gal/mb-handbook/ico-wax", b: [
      {t:"bild", src:"gal/mb-handbook/full/s319-ganzseitig-01", r:"r k"},
      "Die SL kann in einer Szene ein Ereignis einführen. Dieses optionale Werkzeug stellt bevorstehende Umstände dar, die auf einen Moment zulaufen, der die Szene aufrüttelt, und wirkt wie ein tickender Countdown neben dem Hauptziel. Ereignisse können positiv oder negativ sein. Meist sind es zwei oder drei pro Spielsitzung, verteilt auf Szenen; stehen viel auf dem Spiel und viel gleichzeitig an, können mehrere in einer Szene laufen. Manche Sitzungen haben gar keine: Sie sollen keine zufälligen Wendungen sein, sondern bewusst Spannung in wichtigen Szenen erzeugen.",
      "Denk an ein Ereignis wie eine Opportunity oder Complication mit größerer Wirkung: der nahende Sonnenuntergang und der Nebel, die wachsende Wut einer Koloss-Bande, die Garde des Obersten Herrschers in einem Straßenkonflikt in Luthadel oder der Zug, den ihr bei einem Job in den Roughs beobachtet.",
      {t:"spalten", x:[[
        {t:"karte", n:"Ereignisleisten", b:["Ereignisse plant und startet immer die SL, sofern nichts anderes (etwa ein Talent) gilt. Sie sagt an, was es ist und ob es positiv oder negativ ist, und legt eine Ereigniskarte in die Tischmitte (nur als Erinnerung, nötig ist sie nicht).", "Jedes Ereignis hat eine Ereignisleiste mit mindestens zwei Feldern für Opportunities oder Complications (oder beides); die Zahl wählt die SL. Würfelt jemand einen Plot Die, während ein Ereignis ausliegt, kann das Ergebnis dazu beitragen."]},
        {t:"karte", n:"Ereignis auslösen", b:["Sind alle Opportunity- bzw. Complication-Felder gefüllt, wird das Ereignis ausgelöst. Meist läuft nur eine der beiden Arten. Für ein komplexeres Ergebnis kann die SL zwei Leisten gleichzeitig nutzen: Ihr wartet auf Verstärkung, während der Sonnenuntergang die Flucht eurer Feinde im Nebel droht. Was löst zuerst aus?"]}
      ],[
        {t:"karte", n:"Zu Ereignissen beitragen", b:["Spieler und SL können Opportunities und Complications ausgeben, um Felder zu füllen; dann verzichten sie auf deren sonstige Wirkung. So wägt man sofortige Folgen gegen größere, langfristige ab.", "**Opportunities:** Du gibst eine auf ein positives Ereignis aus und füllst ein Feld. Manchmal ist ein sofortiger Nutzen sinnvoller, etwa dringend benötigter Focus für ein Talent; läuft aber ein Ereignis, kann der Weg zum Wendepunkt einer ganzen Schlacht wichtiger sein.", "**Complications:** Die SL kann eine auf ein negatives Ereignis ausgeben und ein Feld füllen oder sie anders einsetzen. So bestimmt sie dramatisch, wann es auslöst, etwa wenn ein feindlicher Misting auftaucht, kurz bevor ihr eure Gegner besiegt."]},
        {t:"karte", n:"Beiträge von NSC", b:["NSC tragen wie Spieler bei. Außer sie sind deine Verbündeten, füllen ihre Opportunities Felder negativer Ereignisse gegen dich und ihre Complications Felder positiver."]}
      ]]}
    ]}
  ]
});
