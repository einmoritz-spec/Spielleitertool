COS.abs("mb", "metallkuenste", [
  { id: "elektrum", t: "Elektrum {ERA2}", ico: "start/metall-electrum", b: [
    {t:"mkopf", img:"electrum", a:["Zeigt deine unmittelbar möglichen Zukünfte","Oracle · Zeitlich · intern · Pushing"], f:["Speichert Entschlossenheit","Pinnacle · Hybrid · Legierung"], paar:["gold","Gold","gold"]},
    {t:"spalten", x:[[
      {t:"mart", art:"a", p:194, b:[
        "Oracles sehen Schatten ihrer eigenen nächsten Sekunden, aber nicht, was sie auslöst. Das ist schwer zu deuten und schwächer als Atium, macht dich aber immun gegen fremdes Atium.",
        {t:"mkraft", n:"Burn Electrum", akt:"A1", d:"1 Runde · 1 Investitur oder mehr (bis Limit)", b:[
          "Wirf so viele d20 wie Investitur und notiere sie: deine **Elektrumschatten** bis Ende deines nächsten Zugs.",
          "Testet ein Feind gegen dich, ersetze ohne Action seinen d20 durch einen Schatten, auch nach Vor- und Nachteilen, aber vor der Auswertung.",
          "**Aufrechterhalten:** 1 Investitur oder mehr als {FREI}; die Schatten werden neu gewürfelt."
        ]},
        "**Kreativ:** Fallen aufspüren oder beim Glücksspiel die richtige Entscheidung erahnen: Investitur ausgeben, Perception bzw. Insight mit einem Vorteil je Investitur über der ersten.",
        {t:"mtal", h:"Talente", x:[
          {n:"Prescient Reactions", akt:"PASSIV", b:"Dodge oder Reactive Strike gegen Feinde in Reichweite mit einem Schatten statt {REAKT}, auch wenn sie schon verbraucht ist."},
          {n:"Prophetic Electrum", akt:"SPEZ", vor:"Allomantie 2+", von:1, b:"Einen Schattenwürfel neu würfeln. Elektrum brennen beendet Surprised samt verlorenen Actions."},
          {n:"Slippery Target", akt:"PASSIV", vor:"Allomantie 3+", von:1, b:"Beim Elektrumbrennen kann man dich nicht grazen; Reactive Strikes gegen dich mit Nachteil."},
          {n:"Lingering Shadows", akt:"SPEZ", vor:"Allomantie 2+", b:"Beim Aufrechterhalten zusätzliche Investitur bis Limit: so viele alte Schatten bleiben eine weitere Runde."},
          {n:"Proactive Oracle", akt:"SPEZ", vor:"Insight 2+", von:1, b:"Auch deine eigenen Tests gegen Figuren in Reichweite darfst du durch einen Schatten ersetzen."},
          {n:"Theoretical Exercise", akt:"SPEZ", vor:"Allomantie 3+", von:2, b:"Einmal pro Runde, 3 Investitur: Eine gerade ausgeführte Action oder Reaction wird rückgängig gemacht, samt aller Kosten; danach handelst du neu."}
        ]}
      ]}
    ],[
      {t:"mart", art:"f", p:234, b:[
        "Wer Entschlossenheit speichert, wirkt ziellos, ist aber offen für fremde Sichtweisen. Angezapft gibt sie gewaltige Willensschübe: die Höhen und Tiefen der Pinnacles.",
        {t:"mkraft", n:"Store Determination", akt:"A1", d:"1 Ladung pro Szene", b:[{t:"ul", x:["Diminished [Willpower −1].","Determined entfällt und kann nicht neu entstehen; beim ersten Verlust je Szene 1 zusätzliche Ladung."]}, "Beenden als {FREI}."]},
        {t:"mkraft", n:"Tap Determination", akt:"A1", d:"Runden = Ferrochemie-Ränge · 1 Ladung", b:[{t:"ul", x:["Enhanced [Willpower +2].","Widerstehst du einem Einfluss, verliert der Urheber 1 Focus."]}, "**Aufrechterhalten:** 1 Ladung als {FREI}."]},
        "**Kreativ:** Zorn über Unrecht bändigen, im Chaos bei der Sache bleiben, durch Speichern die Beweggründe anderer besser verstehen.",
        {t:"mtal", h:"Talente", x:[
          {n:"Go With the Flow", akt:"PASSIV", b:"Beim Speichern kostet Widerstehen 1 Focus mehr, dafür Vorteil auf Insight und Persuasion."},
          {n:"Endless Agreeability", akt:"SPEZ", vor:"Ferrochemie 2+", von:1, b:"Beim Speichern einem Einfluss bewusst nachgeben: 2 Focus zurück und eine Schlüsselinformation über die Figur (Purpose, Obstacle oder Ziel)."},
          {n:"Hardened Will", akt:"SPEZ", b:"Beim ersten Tap Determination je Szene, bis Szenenende: Determined oder eine vorübergehende Injury ignorieren."},
          {n:"Adamant Resolve", akt:"SPEZ", vor:"Ferrochemie 3+", von:1, b:"Tap Determination mit mehreren Ladungen, bis Ende deines nächsten Zugs: Willpower +(1 + Ladungen), ebenso viele Injuries ignorieren."},
          {n:"Intensity of Purpose", akt:"SPEZ", vor:"Ferrochemie 2+", von:1, b:"Beim Anzapfen {OPP} bei einem Test: Du und beeinflussbare Verbündete werden Determined, beeinflussbare Feinde Exhausted [−1]."},
          {n:"Indomitable Essence", akt:"SPEZ", vor:"Ferrochemie 3+", von:2, b:"Kommst du aus Unconscious zurück: Ladungen bis Limit, je ein Recovery-Würfel auf Health und/oder Focus."}
        ]}
      ]}
    ]]}
  ]}
]);
