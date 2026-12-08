COS.abs("mb", "metallkuenste", [
  { id: "gold", t: "Gold", ico: "start/metall-gold", b: [
    {t:"mkopf", img:"gold", a:["Zeigt dein früheres und alternatives Ich","Augur · Zeitlich · intern · Pulling"], f:["Speichert Gesundheit","Bloodmaker · Hybrid · rein"], paar:["elektrum","Elektrum","electrum"]},
    {t:"spalten", x:[[
      {t:"mart", art:"a", p:196, b:[
        "Augurs sehen Goldschatten: Versionen ihrer selbst mit anderer Vergangenheit. Ihre Gedanken zu teilen, macht übel, kann aber Klarheit über das eigene Leben bringen. Gold-Nebelinge hielt das Stahlministerium in Ära 1 lange geheim.",
        {t:"mkraft", n:"Burn Gold", akt:"A1", d:"1 Szene · 1 Investitur oder mehr (bis Limit)", b:[
          "So viele körperlose, für andere unsichtbare Goldschatten wie Investitur, stets in 5 Fuß Nähe.",
          "Berührst du einen Schatten zum ersten Mal, siehst du mit seinen Augen. Plot Die: {OPP} = 1 Focus zurück und Focused bis zu deinem nächsten Zug; {KOMP} = Disoriented bis zu deinem nächsten Zug.",
          "**Aufrechterhalten:** gleiche Investitur als {FREI}."
        ]},
        "**Kreativ:** mit DC 15 Allomantie einen Schatten aus einem bestimmten Moment suchen und ihn noch einmal durchleben; gezielt nach einer plausiblen anderen Version suchen, etwa der, die damals anders entschied.",
        {t:"mtal", h:"Talente", x:[
          {n:"Alloy of Self", akt:"SPEZ", vor:"Allomantie 3+", b:"Statt einer Long Rest über einen Schatten nachdenken, 1 Investitur und Plot Die: {OPP} bringt ein Ziel um einen Meilenstein voran (einmal pro Ziel), {KOMP} macht Exhausted [−1]."},
          {n:"Golden Opportunities", akt:"PASSIV", vor:"Allomantie 4+", b:"Leere Plot Dice bei Gold zählen als {OPP}; Focused durch Gold hält Runden = Tier."}
        ]}
      ]}
    ],[
      {t:"mart", art:"f", p:236, b:[
        "Speichernde werden kränklich, mit Schnupfen, Fieber und Schwäche. Angezapft heilt die Gesundheit rasend schnell, selbst tödliche Wunden.",
        {t:"mkraft", n:"Store Health", akt:"A1", d:"1 Ladung pro Szene", b:[{t:"ul", x:["Am Ende jedes Zugs 1d4 vital damage, aber nie unter 1 Health.","Nachteil gegen Krankheiten, Drogen und Gifte."]}, "Ungenutzte Recover-Actions einer Szene geben am Ende je 1 Ladung, auch ohne zu speichern. Beenden als {FREI}."]},
        {t:"mkraft", n:"Tap Health", akt:"A1", d:"Runden = Ferrochemie-Ränge · 1 Ladung", b:["Zu Beginn und an jedem Zugbeginn: Heile 1 Metallic-Art-Würfel Health und beende eine Krankheit, Droge oder ein Gift.","**Aufrechterhalten:** 1 Ladung als {FREI}."]},
        "**Kreativ:** kränklich Mitleid erregen, Schmerz gelassener nehmen, im Rausch augenblicklich nüchtern werden.",
        {t:"mtal", h:"Talente", x:[
          {n:"Injury Specialist", akt:"SPEZ", vor:"Ferrochemie 2+", b:"Statt eine Krankheit oder Ähnliches zu beenden, heilt Tap Health eine vorübergehende Injury oder für 1 weitere Ladung eine dauerhafte."},
          {n:"Expedited Bloodmaking", akt:"A1", vor:"Ferrochemie 3+", von:1, b:"Ladungen bis Limit: je Ladung 1d8 + Ferrochemie-Modifikator Health (Würfel wächst mit den Rängen)."},
          {n:"Instant Regeneration", akt:"A2", vor:"Ferrochemie 4+", von:2, b:"Einmal pro Szene, 5 Ladungen: volle Health, beliebig viele Injuries geheilt, alle Krankheiten, Drogen und Gifte beendet."},
          {n:"Reflexive Bloodmaker", akt:"REAKT", b:"Bevor du Unconscious wirst: Tap Health, bei Bewusstsein bleiben und sofort Health = Ferrochemie-Ränge. Vor dem Fall auf 0 bleibst du auf 1, ohne Injury."},
          {n:"Run From Death", akt:"PASSIV", vor:"Ferrochemie 3+", von:1, b:"Mit Reflexive Bloodmaker zugleich Disengage; jeden Zug eine zusätzliche {REAKT} nur dafür."},
          {n:"Subconscious Bloodmaking", akt:"FREI", vor:"Ferrochemie 3+", von:1, b:"Bewusstlos oder seit höchstens einer Minute tot: Tap Health als {FREI}. Tote kehren bewusstlos mit 0 Health zurück und heilen dann."}
        ]}
      ]}
    ]]}
  ]}
]);
