COS.abs("mb", "metallkuenste", [
  { id: "chrom", t: "Chrom {ERA2}", ico: "start/metall-chromium", b: [
    {t:"mkopf", img:"chromium", a:["Löscht die Investitur-Reserven anderer","Leecher · Verstärkung · extern · Pulling"], f:["Speichert spirituelles Fortune","Spinner · Spirituell · rein"], paar:["nicrosil","Nicrosil","nicrosil"]},
    {t:"spalten", x:[[
      {t:"mart", art:"a", p:188, b:[
        "Eine Berührung genügt, und die Kraftreserve eines Invested-Wesens ist fort, zurück bleibt nur Kälte. Auf Scadrial gehört ein Leecher in jede Crew, die mit Metallgeborenen rechnet.",
        {t:"mkraft", n:"Burn Chromium", akt:"A1", d:"sofort · 1 Investitur", b:[
          "Berühre ein Invested-Wesen oder einen solchen Gegenstand in Reichweite. Gegen Unwillige erst Allomantie gegen Physical-Defense; misslingt der Test, kostet er nichts.",
          {t:"ul", x:["**Wesen:** verliert 1 Metallic-Art-Würfel Investitur, wahlweise aus einem in ihm wirkenden Effekt.","**Infundierter Gegenstand:** verliert ebenso viel Investitur.","**Gegenstand mit Ladungen:** verliert die Hälfte des Wurfs. Ein Metalmind nur, wenn sein Träger 0 Investitur hat und es gerade nutzt."]}
        ]},
        "**Kreativ:** so langsam leechen, dass das Opfer es erst beim Einsatz merkt; Gefangene regelmäßig leeren.",
        {t:"mtal", h:"Talente", x:[
          {n:"Draining Grasp", akt:"SPEZ", b:"Nach einem gelungenen Test mit körperlichem Skill gegen ein Ziel in Reichweite: {OPP} oder 2 Focus, um es ohne Action und ohne Test zu leechen."},
          {n:"Simultaneous Leeching", akt:"SPEZ", vor:"Allomantie 3+", von:1, b:"Zwei Ziele in Reichweite zugleich; sind beide unwillig, höhere Stakes gegen beide Defenses. Investitur und Wurf gelten einmal für beide."},
          {n:"Hyperleech", akt:"SPEZ", von:1, b:"Zusätzliche Investitur bis Limit, je eine weiterer Metallic-Art-Würfel. Auch über Reactive Leech erreichbar."},
          {n:"Metalmind Siphoner", akt:"PASSIV", vor:"Allomantie 4+", von:2, b:"Gegenstände verlieren den vollen Wurf an Ladungen; Metalminds auch, wenn ihr Träger noch Investitur hat (er muss es nutzen)."},
          {n:"Reactive Leech", akt:"REAKT", vor:"Allomantie 2+", b:"Bevor jemand in Reichweite eine dir bekannte Invested-Fähigkeit nutzt: leeche ihn. Fehlen ihm danach die Mittel, scheitert die Fähigkeit samt Actions."},
          {n:"Evasive Leecher", akt:"SPEZ", vor:"Thievery 2+", von:1, b:"Zu Kampfbeginn und jedem Zug eine zusätzliche {REAKT} nur für Dodge oder Reactive Leech. Nach einem Dodge: 1 Focus, um den Angreifer zu leechen."}
        ]}
      ]}
    ],[
      {t:"mart", art:"f", p:226, b:[
        "Fortune ist kein Glück, sondern ein Gespür für die Fäden des Schicksals im spirituellen Reich. Speichernde verlieren es; Anzapfende spüren, wo und wann sich Wichtiges kreuzt, ohne die Zukunft zu kennen. Das zieht sie in entscheidende Momente, im Guten wie im Schlechten.",
        {t:"mkraft", n:"Store Fortune", akt:"A1", d:"1 Ladung pro Szene", b:[{t:"ul", x:["Bei deinen Tests werden die Stakes nie erhöht.","Opportunities und Complications verfallen; für jede erhältst du stattdessen 1 Ladung."]}, "Beenden als {FREI}."]},
        {t:"mkraft", n:"Tap Fortune", akt:"A1", d:"Runden = Ferrochemie-Ränge · 1 Ladung", b:[{t:"ul", x:["Leere Plot Dice werden neu gewürfelt.","Opportunity- und Complication-Bereich wachsen je um 2."]}, "**Aufrechterhalten:** 1 Ladung als {FREI}."]},
        "**Kreativ:** speichern, um eine Atempause zu genießen; anzapfen, um sich vom Schicksal die Richtung zeigen zu lassen oder einen unscheinbaren Helden in der Menge zu finden.",
        {t:"mtal", h:"Talente", x:[
          {n:"Whispers of Destiny", akt:"SPEZ", b:"Nach einer Rast, 1 Ladung: Die SL deutet an, wie bedeutsam die nächste Szene ist und welche Person, welcher Ort oder Moment wichtig wird. Triffst du darauf, bist du Focused bis Ende deines nächsten Zugs."},
          {n:"Right Place", akt:"SPEZ", vor:"Insight 2+", von:1, b:"Zu Szenenbeginn Ladungen bis Limit: je Ladung ein Move ohne Action und ohne Reactions auszulösen."},
          {n:"Nexus of Fortune", akt:"SPEZ", vor:"Ferrochemie 3+", von:2, b:"Tap Fortune mit mehreren Ladungen, bis Ende deines nächsten Zugs: alle Tests mit höheren Stakes, leere Plot Dice neu, beide Bereiche wachsen um 1 + Ladungen."},
          {n:"Right Time", akt:"PASSIV", vor:"Ferrochemie 2+", von:1, b:"Beim Anzapfen nutzt du Ready als {FREI}."},
          {n:"Not Quite Yet", akt:"REAKT", b:"Erhöht die SL beim Anzapfen die Stakes: wechsle zu Store Fortune, teste ohne höhere Stakes und erhalte 1 Ladung."},
          {n:"Share Fate", akt:"REAKT", vor:"Leadership 2+", von:1, b:"Beim Anzapfen, bevor ein williger Verbündeter testet: 1 Ladung, um seine Stakes zu erhöhen."}
        ]}
      ]}
    ]]}
  ]}
]);
