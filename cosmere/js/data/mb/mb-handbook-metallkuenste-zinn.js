COS.abs("mb", "metallkuenste", [
  { id: "zinn", t: "Zinn", ico: "start/metall-tin", b: [
    {t:"mkopf", img:"tin", a:["Schärft deine Sinne","Zinnauge · Physisch · intern · Pulling"], f:["Speichert Sinne","Windwhisperer · Physisch · rein"], paar:["weissblech","Weißblech","pewter"]},
    {t:"spalten", x:[[
      {t:"mart", art:"a", p:208, b:[
        "Zinn schärft alle Sinne, nicht nur das Sehen; Zinnaugen sind ideale Wachen und Späher, gerade im Dunkeln. Gegen Schmerz und Erschöpfung lassen manche es kurz auflodern, um den Kopf freizubekommen.",
        {t:"mkraft", n:"Burn Tin", akt:"A1", d:"Runden = Allomantie-Ränge · 1 Investitur oder mehr (bis Limit)", b:[{t:"ul", x:["Enhanced [Awareness] um die halbe Investitur (aufgerundet).","Alle Sinne werden übernatürlich: aufmerksamer, aber anfällig für Reizüberflutung (Kap. 3)."]}, "**Aufrechterhalten:** 1 Investitur oder mehr als {FREI}."]},
        "**Kreativ:** Gerüche und Bilder genauer erinnern; durch die Nebel und andere gasförmige Investitur sehen.",
        {t:"mtal", h:"Talente", x:[
          {n:"Flaring Refocus", akt:"A1", b:"Investitur ausgeben, ebenso viel Focus zurück; je Investitur 1d4 vital damage."},
          {n:"Sense for Weakness", akt:"PASSIV", vor:"Allomantie 3+", von:1, b:"Beim Brennen und gelungenem Gain Advantage mit Deduction oder einem Awareness-Skill: Health und alle Defenses des Ziels erfahren, nächster Angriff diesen Zug +1 Metallic-Art-Würfel."},
          {n:"Tinpoint Accuracy", akt:"PASSIV", vor:"Heavy oder Light Weaponry 1+", von:1, b:"Mit Zinn oder angezapftem Sinn: Fernkampfreichweiten + deine Sinnesreichweite; bei Zielen nahe Verbündeten keine höheren Stakes."},
          {n:"Sensible Preparation", akt:"SPEZ", vor:"Allomantie 2+", b:"Zinn kostenlos brennen, als wäre 1 Investitur ausgegeben. Zinn brennen beendet Surprised samt verlorenen Actions."},
          {n:"Proactive Sensibility", akt:"PASSIV", von:1, b:"Reizausbrüche, die du oder Verbündete auslösen, machen dich nicht Disoriented."},
          {n:"Wasing About Not Seeing", akt:"FREI", vor:"Allomantie 3+", von:2, b:"Beim Brennen 2 Focus: ein Sinn wird Hauptsinn mit vierfacher Reichweite, alle anderen fallen weg; einmal pro Zug {OPP} auf einen Test mit diesem Sinn. Aufrechterhalten mit 2 Focus als {FREI}."}
        ]}
      ]}
    ],[
      {t:"mart", art:"f", p:246, b:[
        "Windwhisperer speichern einzelne Sinne, die solange abstumpfen, und schärfen sie beim Anzapfen, bis sie Flüstern quer durch einen vollen Saal hören.",
        {t:"mkraft", n:"Store Sense", akt:"A1", d:"1 Ladung pro Szene", b:["Ein Sinn zur Zeit:",{t:"ul", x:["Diminished [Awareness −1].","Nachteil auf Tests, die den Sinn brauchen (z. B. Insight ohne Sehen oder Hören, Angriffe ohne Tastsinn)."]}, "Beenden als {FREI}."]},
        {t:"mkraft", n:"Tap Sense", akt:"A1", d:"Runden = Ferrochemie-Ränge · 1 Ladung je Sinn", b:[{t:"ul", x:["Enhanced [Awareness +2] (stapelt nicht).","Vorteil auf Tests außer Angriffen mit diesem Sinn.","Der Sinn wird übernatürlich und darf Hauptsinn sein."]}, "**Aufrechterhalten:** 1 Ladung als {FREI}, auch für einen anderen Sinn."]},
        "**Kreativ:** Fährten erschnüffeln, Schlosszuhaltungen hören, schlechtes Essen erträglich machen. Auch besondere Sinne lassen sich speichern, etwa das Bronze-Gespür oder die Rhythmen der Sänger.",
        {t:"box", h:"SL-Tipp: Ein Metalmind für alle Sinne", b:["In den Romanen braucht jeder Sinn ein eigenes Zinnmind. Wer es näher an den Büchern will, teilt das Ladungsmaximum auf mehrere auf."]},
        {t:"mtal", h:"Talente", x:[
          {n:"Sensory Control", akt:"PASSIV", b:"Einen Sinn speichern und einen anderen anzapfen; der Awareness-Abzug gilt nicht für Tests mit dem angezapften Sinn."},
          {n:"Reflexive Windwhisperer", akt:"REAKT", vor:"Ferrochemie 2+", von:1, b:"Vor einem Reizeffekt (Lärm, grelles Licht): Store Sense; bis Zugende Vorteil gegen ihn, sein Urheber Nachteil gegen dich."},
          {n:"Multisensory Storing", akt:"SPEZ", vor:"Ferrochemie 3+", von:2, b:"So viele Sinne wie dein Tier zugleich speichern, je eine Ladung und je Awareness −1."},
          {n:"Store Pain", akt:"PASSIV", vor:"Medicine 2+", von:1, b:"Beim Speichern des Tastsinns: Schaden − halbe Ferrochemie-Ränge; Afflicted, Exhausted und Slowed wirken nicht."},
          {n:"True Windwhispering", akt:"SPEZ", vor:"Ferrochemie 3+", von:1, b:"Tap Sense mit mehreren Ladungen, bis Ende deines nächsten Zugs: so viele Sinne wie Ladungen, Awareness +(1 + Ladungen), Vorteil auf alle zugehörigen Tests, alle übernatürlich und Hauptsinn."},
          {n:"Tinpoint Accuracy", akt:"PASSIV", vor:"Heavy oder Light Weaponry 1+", b:"Wie bei der Allomantie: größere Fernkampfreichweite, keine höheren Stakes bei Zielen nahe Verbündeten."}
        ]}
      ]}
    ]]}
  ]}
]);
