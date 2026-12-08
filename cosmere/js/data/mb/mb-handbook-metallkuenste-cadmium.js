COS.abs("mb", "metallkuenste", [
  { id: "cadmium", t: "Cadmium {ERA2}", ico: "start/metall-cadmium", b: [
    {t:"mkopf", img:"cadmium", a:["Erzeugt eine Blase verlangsamter Zeit","Pulser · Zeitlich · extern · Pulling"], f:["Speichert Atem","Gasper · Hybrid · rein"], paar:["bendalloy","Bendalloy","bendalloy"]},
    {t:"spalten", x:[[
      {t:"mart", art:"a", p:185, b:[
        "In deiner Zeitblase läuft die Zeit langsamer; von außen wirken alle darin wie erstarrt.",
        {t:"mkraft", n:"Burn Cadmium", akt:"A2", d:"bis die Verzögerung abgebaut ist · 1 Investitur oder mehr (bis Limit)", b:[
          "Blase mit 15 Fuß Durchmesser, am Boden verankert. Jeder darin, auch du, erhält **Verzögerungspunkte** = 1 + Investitur.",
          {t:"ul", x:["Wer Verzögerung hat, nutzt alles dafür, sie abzubauen: je {A1} 1 Punkt, je Beitrag im Gespräch/Endeavor 2 Punkte. Andere Actions und Reactions sind gesperrt.","Laufende Effekte dieser Figuren pausieren ihre Dauer.","Die Blase endet am Ende der Runde, in der du deinen letzten Punkt abbaust; Restpunkte verfallen."]},
          "**Aufrechterhalten:** gleiche Investitur als {FREI}, alle darin erhalten neue Punkte. Nur eine Blase zugleich."
        ]},
        {t:"box", h:"Die Blasengrenze", b:[{t:"ul", x:["Wer hindurchgeht, verliert Focus in Höhe der Investitur (bei 0 Stunned). Hinaus: alle Punkte weg; hinein: 1 + Investitur Punkte.","Keine Verständigung hindurch; Angriffe mit Nachteilen = Investitur, Dangerous, Treffer nur mit {OPP}.","Überlappende Cadmium-Blasen addieren ihre Punkte."]}]},
        {t:"box", h:"Allomantische Granaten", b:["Mit dem Ettmetall-Wissen des Südens setzen Pulser Zeitblasen auf Distanz, nur um Gegner (Kap. 8)."]},
        "**Kreativ:** Akrobatik in Zeitlupe, Phänomene beobachten, einen Gegner oder einen Zünder aufhalten, bis Hilfe da ist.",
        {t:"mtal", h:"Talente", x:[
          {n:"Reflexive Bubble", akt:"REAKT", vor:"Allomantie 2+", b:"Bevor jemand etwas tut, das eine Zeitblase beeinflussen würde: 1 Focus, um Bendalloy oder Cadmium zu brennen (bei Angriffen vor dem Wurf)."},
          {n:"Expedited Bubble", akt:"PASSIV", vor:"Allomantie 3+", von:1, b:"Burn Bendalloy und Burn Cadmium kosten eine {A1} weniger."},
          {n:"Expanded Bubble", akt:"SPEZ", b:"Für 1 Investitur mehr (auch beim Aufrechterhalten) misst die Zeitblase 25 statt 15 Fuß."},
          {n:"Time Dilation", akt:"PASSIV", vor:"Allomantie 3+", von:1, b:"Mit Expanded Bubble darf die Cadmium-Blase 35 oder 45 Fuß messen."}
        ]}
      ]}
    ],[
      {t:"mart", art:"f", p:224, b:[
        "Durch hastiges Atmen füllst du dein Metalmind; später gibt es Sauerstoff direkt ins Blut. So erholen sich Gasper schneller, mobilisieren Reserven oder atmen eine Weile gar nicht.",
        {t:"mkraft", n:"Store Breath", akt:"A1", d:"1 Ladung pro Szene", b:[{t:"ul", x:["Ein schneller Zug kostet dich 1 Focus.","Jede Fähigkeit mit Focus-Kosten kostet 1 mehr."]}, "Beenden als {FREI}."]},
        {t:"mkraft", n:"Tap Breath", akt:"A1", d:"Runden = Ferrochemie-Ränge · 1 Ladung", b:[{t:"ul", x:["Du musst nicht atmen und erstickst nicht.","{REAKT} und {FREI} kosten 1 Focus weniger."]}, "**Aufrechterhalten:** 1 Ladung als {FREI}."]},
        "**Kreativ:** reglos und lautlos verstecken, Höhentraining simulieren, aus der Ferne tot wirken.",
        {t:"mtal", h:"Talente", x:[
          {n:"Boosted Oxygenation", akt:"SPEZ", vor:"Ferrochemie 2+", b:"Tap Breath mit mehreren Ladungen (bis Limit): {REAKT} und {FREI} kosten so viel Focus weniger wie Ladungen. Aufrechterhalten mit 1 Ladung oder mehr als {FREI}."},
          {n:"Feruchemical Endurance", akt:"A1", von:1, b:"Bist du Afflicted oder Disoriented: 1 Ladung, um den Zustand zu beenden."},
          {n:"Deprivation Training", akt:"PASSIV", vor:"Athletics 2+", b:"Tap Breath hält doppelt so lange. Ohne Speichern oder Anzapfen kostet deine erste {REAKT} oder {FREI} mit Focus-Kosten je Szene 1 weniger."},
          {n:"Aerobic Excellence", akt:"PASSIV", vor:"Ferrochemie 3+", von:1, b:"Tap Breath, Deprivation Training und Boosted Oxygenation senken die Focus-Kosten aller Actions."},
          {n:"Recovery Burst", akt:"PASSIV", vor:"Athletics 3+", von:2, b:"Erholst du beim Anzapfen Health oder Focus, zusätzlich in Höhe deiner Ferrochemie-Ränge."}
        ]}
      ]}
    ]]}
  ]}
]);
