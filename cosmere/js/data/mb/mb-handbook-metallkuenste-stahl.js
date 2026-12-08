COS.abs("mb", "metallkuenste", [
  { id: "stahl", t: "Stahl", ico: "start/metall-steel", b: [
    {t:"mkopf", img:"steel", a:["Stößt Metall in der Nähe weg","Münzwerfer · Physisch · extern · Pushing"], f:["Speichert körperliches Tempo","Steelrunner · Physisch · Legierung"], paar:["eisen","Eisen","iron"]},
    {t:"spalten", x:[[
      {t:"mart", art:"a", p:205, b:[
        "Wie beim Eisen siehst du blaue Linien zu jedem Metall, stößt es aber weg: Das Kleinere fliegt vom Größeren fort. Münzen werden so zu tödlichen Geschossen, daher der Name Münzwerfer.",
        {t:"mkraft", n:"Burn Steel", akt:"A1", d:"1 Runde · kostenlos ab 1 Investitur", b:["Bis Ende deines nächsten Zugs spürst du jedes Metall in Reichweite samt Größe; nicht Aluminium und, unter 6 Rängen, keine Invested-Gegenstände oder Metall im Körper.","**Aufrechterhalten:** als {FREI}."]},
        {t:"mkraft", n:"Steelpush", akt:"A1", d:"sofort · 1 Investitur oder mehr (bis Limit)", b:[
          {t:"dl", x:[["Wegstoßen","Das Kleinere bewegt sich bis 20 Fuß je Investitur geradlinig vom anderen weg; bei gleicher Größe wählst du. Prallt das Objekt gegen etwas Großes, fliegst du den Rest."],["Shoot Coin","Ein kleineres Objekt bis 20 Fuß je Investitur schießen: Fernkampf-Allomantie-Angriff gegen Physical, 1 Metallic-Art-Würfel impact (zählt als Metallgeschoss)."]]},
          "Getragenes oder Befestigtes zählt mit seinem Träger zusammen. Größe statt Gewicht wie beim Eisen."
        ]},
        "**Kreativ:** schräg nach unten stoßen und durch die Luft „fliegen“ (ggf. Test, mit {KOMP} harte Landung); einem Verbündeten etwas zuschießen. Viele Münzwerfer tragen Münzbeutel als Ankerpunkte.",
        {t:"mtal", h:"Talente", x:[
          {n:"Leveraging Brace", akt:"PASSIV", b:"Während Brace an einem größeren Objekt nutzt du dessen Größe für Ironpull und Steelpush; gegen Objekte deiner Größe oder kleiner Vorteil."},
          {n:"Steelpush Adept", akt:"PASSIV", vor:"Allomantie 3+", von:1, b:"Steelpush mehrmals pro Zug, ab dem zweiten je 1 Focus. Mit Investitur hast du bei Fernkampfangriffen stets sicheren Stand."},
          {n:"True Steelflight", akt:"A1", von:2, b:"1 Investitur: Flugrate 40 Fuß bis Ende deines nächsten Zugs, solange Boden oder ein fester Bau in Reichweite ist. Aufrechterhalten mit 1 Investitur als {FREI}."},
          {n:"Bubble Shield", akt:"A1", vor:"Allomantie 4+", von:2, b:"1 Investitur: Bis Ende deines nächsten Zugs haben Fernangriffe mit gespürten Metallgeschossen gegen dich Nachteil, und dich zu grazen kostet 1 Focus mehr."},
          {n:"Coin Scattershot", akt:"SPEZ", b:"Shoot Coin mit zusätzlicher Investitur bis Limit: Eigenschaft Blast mit 5 Fuß Radius je zusätzlicher Investitur."},
          {n:"Coin Sharpshooter", akt:"PASSIV", vor:"Allomantie 3+", von:1, b:"Shoot Coin wirft einen weiteren Schadenswürfel."},
          {n:"Pushed Shot", akt:"SPEZ", vor:"Heavy oder Light Weaponry 2+", von:1, b:"Shoot Coin mit einer Fernwaffe mit Metallmunition: Reichweiten +20 Fuß je Investitur, Shoot-Coin-Würfel kommen zum Waffenschaden."}
        ]}
      ]}
    ],[
      {t:"mart", art:"f", p:243, b:[
        "Speichern macht dich träge wie in Sirup, Anzapfen vielfach schneller, bis du nur noch ein Schemen bist. Der Körper hält die Beschleunigung aus, gegen Reibung und Wind müssen Steelrunner trotzdem aufpassen.",
        {t:"mkraft", n:"Store Speed", akt:"A1", d:"1 Ladung pro Szene", b:[{t:"ul", x:["Diminished [Speed −1].","Nur ein Move pro Zug."]}, "Beenden als {FREI}."]},
        {t:"mkraft", n:"Tap Speed", akt:"A1", d:"Runden = Ferrochemie-Ränge · 1 Ladung", b:[{t:"ul", x:["Enhanced [Speed +2].","Einmal pro Zug Move als {FREI}."]}, "**Aufrechterhalten:** 1 Ladung als {FREI}."]},
        "**Kreativ:** Herzschlag verlangsamen und tot wirken, scheinbar an mehreren Orten zugleich sein, langsam und unauffällig schleichen.",
        {t:"mtal", h:"Talente", x:[
          {n:"Hastened Dodge", akt:"PASSIV", b:"Dodge beim Anzapfen: Der Angriff kann dich nicht grazen."},
          {n:"Accelerated Reflexes", akt:"A1", vor:"Ferrochemie 3+", von:1, b:"Beim Anzapfen von Tempo oder geistigem Tempo, 1 Ladung: Bis zu deinem nächsten Zug zu Beginn jedes fremden Zugs eine zusätzliche {REAKT}."},
          {n:"Run It Back", akt:"A1", vor:"Ferrochemie 2+", b:"Beim Anzapfen 1 Focus: eine bereits genutzte {A1}-Action mit körperlichem Test noch einmal."},
          {n:"Speed Burst", akt:"FREI", vor:"Ferrochemie 3+", von:1, b:"Beim Anzapfen 1 Ladung: {A2} für Brace, Disengage, Interact, Move oder körperliche Tests; im Gespräch/Endeavor ein zusätzlicher Beitrag."},
          {n:"Steelsprinter", akt:"SPEZ", von:1, b:"Vor einer Szene 1 Ladung, um früher da zu sein: im Kampf mit schnellem Zug in Runde 1 zusätzlich {A2}, sonst ein zusätzlicher Beitrag."},
          {n:"True Steelrunning", akt:"SPEZ", von:2, b:"Tap Speed mit mehreren Ladungen, bis Ende deines nächsten Zugs: Speed +(1 + Ladungen), so viele Moves als {FREI} pro Zug wie Ladungen. Über Accelerated Reflexes oder Speed Burst."}
        ]}
      ]}
    ]]}
  ]}
]);
