/* Slayers – Klasse: Revolverheld (Grundbuch S. 20–21) */
window.SL = window.SL || {};
SL.klassen = SL.klassen || {};

SL.klassen.revolverheld = {
  name: "Revolverheld", en: "Gunslinger", s: 20,
  intro: "Während die meisten mit Messern oder Steinschlosswaffen in die Schlacht ziehen, hat der Revolverheld Zugang zu einer unglaublich seltenen Waffe: dem sechsschüssigen Revolver. Diese Waffen werden eigens angefertigt, und jeder Revolverheld hat eine besondere Verbindung zu seinem Sechsschüsser, denn er ritzt nach eigenem Belieben Runen hinein. Ein Revolverheld kann Bleihagel versprühen und das Schlimmste zur Strecke bringen, was die Stadt zu bieten hat. Wegen dieser gefährlichen Waffen gehen die meisten Revolverhelden lieber aus dem Weg, und viele von ihnen führen ein Leben als Herumtreiber und Slayer.",
  start: { lp: "8", tempo: "W6", schaden: "2" },
  startExtra: "",
  aktionen: [
    { art: "BEREIT-AKTION", name: "Durchladen", en: "Load Up", s: 20,
      html: "<p>Lege zu Beginn des Kampfes 6W6 vor dich hin. Sie stellen die Kugeln in deinem Revolver dar.</p>" },
    { art: "ANGRIFFSAKTION", name: "Bleihagel", en: "Spray Lead", s: 20,
      html: "<p>Revolverhelden entfesseln verheerende Feuerkraft auf jeden, der das Pech hat, ihr Ziel zu sein. Wenn du Bleihagel einsetzt, wähle ein Monster in Nah- oder Fern-Reichweite und nimm so viele Kugeln auf, wie du abfeuern möchtest. Du darfst Kugeln aus jeder geladenen Kammer verwenden. Jede Kugel, die trifft, verursacht deinen Schaden. Gewürfelte Kugeln sind verschossen und stehen erst wieder zur Verfügung, wenn du mit einer Schnellaktion nachlädst.</p>" },
    { art: "SCHNELLAKTION", name: "Nachladen", en: "Reload", s: 21,
      html: "<p>Ein geübter Revolverheld weiß genau, wann der richtige Moment gekommen ist, die Deckung fallen zu lassen und seine Waffe bereitzumachen. Du darfst bis zu zwei Kugeln in beliebige leere Kammern nachladen.</p>" }
  ],
  zusatz: [
    { titel: "Runen", s: 21,
      html: "<p>Eine arkane Magie, die nur der Revolverheld versteht – sie verleiht seiner Waffe große Macht. Wenn du eine Rune in deinen Revolver ritzt, wähle eine Rune aus der folgenden Liste und schreibe sie auf eine Kammer, die noch keine Rune trägt. Jede Kugel, die aus dieser Kammer abgefeuert wird, hat zusätzlich den Effekt der Rune. Eine Kammer kann nur eine Rune tragen, und hat eine Kammer einmal eine Rune, lässt sich das nicht mehr rückgängig machen.</p>",
      karten: [
        { name: "Hohlspitz", en: "Hollowpoint", text: "Verursacht bei einem Treffer +2 Schaden." },
        { name: "Druckwelle", en: "Blast", text: "Verursacht normalen Schaden, und das Ziel wird von Nah- auf Fern-Reichweite zurückgestoßen." },
        { name: "Teer", en: "Tar", text: "Verursacht stattdessen 1 Schaden. Das Ziel führt in seinem nächsten Zug 1 Aktion weniger aus." },
        { name: "Schlinge", en: "Snare", text: "Verursacht stattdessen 1 Schaden. Das Ziel führt seine nächste Aktion mit Nachteil aus." },
        { name: "Blutung", en: "Bleed", text: "Verursacht stattdessen 1 Schaden. Das Ziel verliert zu Beginn jedes seiner Züge 1 LP, bis es tot ist." },
        { name: "Sucher", en: "Seeker", text: "Trifft mit 3+ statt 4+." }
      ] }
  ],
  extra: [],
  /* Strukturdaten für Bogen/Kampftafel: 6 Kammern (6W6), Nachladen = 2 Kugeln je Schnellaktion */
  trommel: { kammern: 6, wuerfel: "W6", nachladen: 2 },
  basis: [
    { name: "Trickreich", en: "Tricky", text: "Setze bei der Fertigkeitsaktion zwei Fertigkeiten statt einer ein." },
    { name: "Schmieden", en: "Forge", text: "Ritze eine Rune in deinen Revolver. [Kann 3-mal gewählt werden]" },
    { name: "Ziehen", en: "Draw", text: "Erhöhe dein Tempo auf W8." },
    { name: "Schnellziehen", en: "Quick Draw", text: "(Erfordert Ziehen.) Erhöhe dein Tempo auf W10 und würfle es immer mit Vorteil." },
    { name: "Vorbereitet", en: "Prepared", text: "Kugeln, die aus einem voll geladenen Revolver abgefeuert werden, würfelst du mit Vorteil." },
    { name: "Verzweifelt", en: "Desperate", text: "Die letzte Kugel im Revolver verursacht 5 Schaden pro Treffer." }
  ],
  experte: [
    { name: "Feuer frei", en: "Light ’Em Up", text: "Du kannst beim Bleihagel mehr als ein Ziel wählen. Lege vor dem Würfeln fest, wie viele Würfel auf welches Ziel gehen." },
    { name: "Waffenflüsterer", en: "Gun Whisperer", text: "Ritze eine Rune in deinen Revolver. [Kann 3-mal gewählt werden]" }
  ]
};
