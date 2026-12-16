// Slayers – Jagd „Reputation“ (Grundbuch S. 70–73)
window.SL = window.SL || {};
SL.monster = SL.monster || [];
SL.jagden = SL.jagden || {};

SL.monster.push({ id: "devastation", name: "Devastation", en: "Devastation", lp: 18, tempo: 6, buch: "core", s: 73,
  quelle: "jagd-ruf",
  text: "Eine Masse aus Fleisch und Knochen, zusammengenäht und angetrieben von der Lebensessenz jener, die geopfert wurden. Ein Gott, von sterblichen Händen vollendet – nichts Gutes kann daraus erwachsen.",
  passiv: [
    ["Fleisch formen", "Wähle zu Beginn von Devastations Zug eine Passiv-Aktion für die Runde:<br>▸ <b>Panzer:</b> −1 auf jeden erlittenen Schaden<br>▸ <b>Flink:</b> 2 Bewegungsaktionen pro Zug statt 1<br>▸ <b>Dehnen:</b> Slayer in Nah-Reichweite gelten als im Nahkampf"]
  ],
  aktionen: { n: "2", zusatz: "", liste: [
    ["Knirschen", "1W8. Nahkampf und Nah. Der Ziel-Slayer kann in seinem nächsten Zug keine Angriffsaktion ausführen."],
    ["Verzehren", "Verschlingt eine der 5 vorbereiteten Leichen. Erhält Tempo +1 und LP +3."],
    ["Weichklopfen", "2W10. Nahkampf. 2 Schaden pro Treffer. Kann zwei Slayer gleichzeitig angreifen."],
    ["Krampf", "2W8. Nahkampf. 1 Schaden pro Treffer bei allen in Nahkampf-Reichweite."]
  ] }
});

SL.jagden.ruf = { titel: "Reputation", en: "Reputation", s: 70,
  abschnitte: [
    { id: "praemisse", titel: "Prämisse", s: 70, html:
      "<p>Opaline ist das Lametta der Stadt, wohin die Bürger in Scharen strömen, um ein bisschen Ruhm zu ergattern. Die sonnigen Strände und das funkelnde Wasser glitzern vor den Glasgebäuden, in denen die Bewohner leben. Nachts ist der Himmel in einen ewigen Sonnenuntergang getaucht. Alles dreht sich darum, berühmt zu werden – oder den Rest seiner qualvollen Nächte hinter der Theke einer sterbenden Taverne zu verbringen. Es ist ein Bezirk, in dem Künstler für ein paar Groschen und euer Ohr auf dem Gehweg singen und tanzen. Wer es geschafft hat, hat mehr als nur seine Zeit geopfert, um dorthin zu gelangen. Die Namen der Berühmten prangen auf Schildern, die über dem gemeinen Volk aufragen. Sie unterzeichnen Verträge, schauspielern und kassieren in ihren Kristallvillen ihre Gagen. Alle anderen arbeiten mehrere Schichten und hetzen von einem Vorsprechen zum nächsten, bis endlich der große Anruf kommt.</p>" +
      "<p><b>Prämisse:</b> Mehrere Menschen sind nach einem Treffen mit einer Talentagentur verschwunden. Sie wurden von einem Kult von Doktoren verschleppt, die innerhalb der Agentur selbst arbeiten. Diese sammeln Lebende wegen ihrer Organe und ihres Fleisches und bewahren sie für ihr nächstes Ritual auf: den Bau eines großen Gottes, Devastation. Dieser Gott wird insgeheim von vielen Bewohnern des Bezirks verehrt, besonders von jenen, die Ruhm und Starstatus erlangt haben, indem sie Niemande auf den Schlachtblock des Kults geliefert haben. Es liegt an den Slayern, den Gott zu besiegen, bevor er den Bezirk zerstört.</p>" },

    { id: "akt1", titel: "Akt 1: Extrablatt! Extrablatt! Lest alles darüber!", s: 71, monster: ["bandit"], html:
      "<p>Es ist ein trüber Tag, der Regen verheißt – die Sorte, die als lästiger Nieselregen stundenlang anhält. In welchem Bezirk sich die Slayer auch gerade befinden: Ein Kind drückt ihnen eine Zeitung in die Hand und ruft lauthals die Schlagzeilen des Tages aus. Beim Überfliegen des Textes stoßen sie auf einige Dinge:</p>" +
      "<ul class=\"hw\"><li>Im nahen Bezirk Opaline verschwinden Menschen – einem wunderschönen, sonnigen Bezirk voller Palmen, in den die Bürger in der Hoffnung auf Ruhm und Reichtum ziehen.</li>" +
      "<li>Ein besorgtes Geschwisterteil ist bereit, gut für Informationen über seinen vermissten Bruder zu bezahlen, der zuletzt bei einer Talentagentur gesehen wurde.</li>" +
      "<li>Es gibt einen brandneuen Star in der Stadt, berühmt für die jüngste Rolle in „Love in a Time of Trouble“.</li>" +
      "<li>Außerdem entdecken sie eine Anzeige einer großen Talentagentur namens Illusion, die frische neue Gesichter sucht.</li></ul>" +
      "<p><b>Konflikt:</b> Jemand belauscht die Slayer, während sie ihre nächsten Pläne besprechen, und schleicht aus den Schatten hervor. Banditen stellen sich den Slayern entgegen, um sie davon abzuschrecken, nach Opaline zu gehen. Nach dem Sieg über die Banditen erfahren die Slayer, dass diese von einem unbekannten Auftraggeber angeheuert wurden, der jeden davon abhält, dem Verschwinden der vermissten Bewohner Opalines nachzugehen.</p>" +
      "{M:bandit}" },

    { id: "akt2", titel: "Akt 2: Tinseltown-Rundgang", s: 72, monster: ["doktor"], html:
      "<p>Kaum betreten die Slayer Opaline, brennt die Sonne auf sie herab und begrüßt sie mit warmen Strahlen. Die Leute lächeln und winken den Neuankömmlingen zu, während diese über die Strandpromenade schlendern. Straßenkünstler spielen Instrumente, tanzen und singen und warten auf ihren großen Durchbruch. Ein großes Bild des Stars aus dem Zeitungsartikel prangt auf einer Reklametafel, die den Bezirk überragt. Ihr Name, Autumn Moonstar, steht in großen, fetten Buchstaben unter ihrem Gesicht.</p>" +
      "<p>Als die Slayer bei der Talentagentur Illusion eintreffen, werden sie einer der Führungskräfte dort vorgestellt. Während des Treffens zählt die Führungskraft all die großartigen Dinge auf, die die Agentur geleistet hat. Bei einem kurzen Blick umher bemerken die Slayer womöglich einiges:</p>" +
      "<ul class=\"hw\"><li>Eine Rabenmaske und ein Umhang lugen unter dem Schreibtisch hervor.</li>" +
      "<li>Auf einem Tisch in der Nähe liegt ein Buch mit der Aufschrift „DEVASTATION“. Darin steht die Anleitung, wie man einen Gott baut.</li>" +
      "<li>Es gibt einige Porträtfotos angehender Schauspieler, darunter eines des vermissten Bruders. Wird die Führungskraft darauf angesprochen, tut sie es ab.</li></ul>" +
      "<p><b>Konflikte:</b> Die Sonne geht unter, als die Slayer Illusion verlassen. Als sie aus der Eingangstür treten, stehen sie unvermittelt einer Gruppe von Doktoren gegenüber. Diese greifen an und versuchen, die Slayer in die Kanalisation zu verschleppen. Nach dem Kampf sehen die Slayer, wie die Doktoren durch einen Kanaldeckel in den Untergrund fliehen.</p>" +
      "{M:doktor}" },

    { id: "akt3", titel: "Akt 3: Begegnung mit Devastation", s: 73, monster: ["devastation"], html:
      "<p>Unten in der Kanalisation finden die Slayer mehrere Doktoren, die zusammen mit dem Star Autumn Moonstar rund um einen großen Zeremonientisch Gesänge anstimmen. Auf dem Tisch liegen mehrere Leichen, denen alles Leben entzogen wurde. Die Doktoren beenden ihren Gesang und öffnen ein Portal, durch das der Gott Devastation hindurchtreten kann. Aus einem Flickwerk aus Haut und Zähnen gemacht, kennt er nur eines: fressen.</p>" +
      "{M:devastation}" }
  ]
};
