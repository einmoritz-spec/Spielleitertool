COS.abs("mb", "metallkuenste", [
  { id: "eisen", t: "Eisen", ico: "start/metall-iron", b: [
    {t:"mkopf", img:"iron", a:["Zieht Metall in der Nähe heran","Lurcher · Physisch · extern · Pulling"], f:["Speichert Gewicht","Skimmer · Physisch · rein"], paar:["stahl","Stahl","steel"]},
    {t:"spalten", x:[[
      {t:"mart", art:"a", p:198, b:[
        "Blaue Linien führen von dir zu jedem Metall in der Nähe. Beim Ironpull bewegt sich das Kleinere zum Größeren hin: das Objekt zu dir oder du zum Objekt. Lurcher tragen oft Holzschilde, um herangezogene Geschosse abzufangen.",
        {t:"mkraft", n:"Burn Iron", akt:"A1", d:"1 Runde · kostenlos ab 1 Investitur", b:["Bis Ende deines nächsten Zugs spürst du jedes Metall in Reichweite samt Größe; nicht Aluminium und, unter 6 Rängen, keine Invested-Gegenstände oder Metall im Körper.","**Aufrechterhalten:** als {FREI}."]},
        {t:"mkraft", n:"Ironpull", akt:"A1", d:"sofort · 1 Investitur oder mehr (bis Limit)", b:[
          {t:"dl", x:[["Heranziehen","Das Kleinere bewegt sich bis 20 Fuß je Investitur geradlinig zum anderen; bei gleicher Größe wählst du. Prallt das Objekt gegen etwas Großes, fliegst du den Rest."],["Lurching Crash","An einem größeren Objekt ziehst du dich durch ein Ziel dazwischen: Allomantie-Nahkampfangriff gegen Physical, 1 Metallic-Art-Würfel impact; mit {KOMP} grazt du dich selbst."]]},
          "Getragenes oder Befestigtes zählt mit seinem Träger zusammen."
        ]},
        {t:"box", h:"SL-Tipp: Größe statt Gewicht", b:["In den Romanen zählt das Gewicht, im Spiel die Größe, damit niemand mitten in der Szene rechnen muss. Gefährliche oder ungewöhnliche Manöver können einen Test verlangen."]},
        "**Kreativ:** Entwaffnen (Allomantie gegen Athletics, die Waffe fliegt zu dir), sich an Metallwand oder -decke festhalten.",
        {t:"mtal", h:"Talente", x:[
          {n:"Projectile Lurch", akt:"REAKT", b:"Bevor ein Verbündeter in Reichweite mit einem Metallgeschoss angegriffen wird: 1 Investitur, du wirst das Ziel (vor dem Wurf)."},
          {n:"Disarming Lurch", akt:"PASSIV", vor:"Allomantie 2+", von:1, b:"Auch gegen Angriffe auf dich und mit Metallwaffen: Allomantie gegen den Angriffswurf; bei Erfolg trifft der Angriff dich und die Waffe fliegt danach zu dir."},
          {n:"Ironpull Adept", akt:"PASSIV", vor:"Allomantie 3+", von:2, b:"Ironpull mehrmals pro Zug, ab dem zweiten je 1 Focus. Jeden Zug eine zusätzliche {REAKT} nur für Projectile Lurch."},
          {n:"Lurcher’s Gear", akt:"PASSIV", vor:"Expertise Defensive-Waffe oder Rüstung mit Deflect 3+", von:1, b:"Beim Eisenbrennen mit dieser Ausrüstung: Deflect gegen gespürte Metallwaffen + Allomantie-Ränge, Pierce wird ignoriert."},
          {n:"Leveraging Brace", akt:"PASSIV", b:"Während Brace an einem größeren Objekt nutzt du dessen Größe für Ironpull und Steelpush; gegen Objekte deiner Größe oder kleiner Vorteil."},
          {n:"Ironpull Shot", akt:"SPEZ", vor:"Allomantie 2+", von:1, b:"Steht jemand in der Bahn eines herangezogenen Objekts: Fernkampf-Allomantie-Angriff gegen Physical, 1 Metallic-Art-Würfel impact; kein Nachteil durch nahe Feinde, Brace bleibt bestehen."},
          {n:"Lurching Strike", akt:"SPEZ", vor:"Athletics oder Heavy Weaponry 2+", von:1, b:"Lurching Crash als Waffen- oder waffenloser Angriff; der Crash-Schaden kommt zum Waffenschaden dazu."}
        ]}
      ]}
    ],[
      {t:"mart", art:"f", p:238, b:[
        "Speichern macht dich leicht, Anzapfen schwer; dein Körper bewegt sich dabei ganz normal. Geübte Skimmer vervielfachen ihr Gewicht, bis Böden brechen und nichts sie mehr rührt.",
        {t:"mkraft", n:"Store Weight", akt:"A1", d:"1 Ladung pro Szene", b:[{t:"ul", x:["Bis zu halb so schwer, gilt (außer für den Platzbedarf) als eine Größe kleiner.","Kein Fallschaden.","Nahkampfangriffe gegen dich mit Vorteil; erzwungene Bewegung doppelt so weit."]}, "Beenden als {FREI}."]},
        {t:"mkraft", n:"Tap Weight", akt:"A1", d:"Runden = Ferrochemie-Ränge · 1 Ladung", b:[{t:"ul", x:["Bis zu doppelt so schwer, gilt als eine Größe größer.","Deine Nahkampfangriffe mit Vorteil.","Erzwungene Bewegung kannst du beliebig verkürzen."]}, "**Aufrechterhalten:** 1 Ladung als {FREI}."]},
        "**Kreativ:** nach dem Absprung leicht werden und weit fliegen, durch den Boden krachen, einen am Boden Liegenden festnageln (Flucht mit Agility oder Athletics gegen deine Physical-Defense).",
        {t:"mtal", h:"Talente", x:[
          {n:"Heavyweight Blow", akt:"A2", b:"Beim Anzapfen: Nahkampf- oder waffenloser Angriff mit zusätzlich 1 Metallic-Art-Würfel Schaden; kleinere Ziele werden bei Treffer 10 Fuß je Ladung weggestoßen."},
          {n:"Immovable Object", akt:"REAKT", von:1, b:"Trifft dich ein kleinerer Gegner im Nahkampf: Er liegt Prone."},
          {n:"Critical Mass", akt:"SPEZ", vor:"Ferrochemie 3+", von:2, b:"Tap Weight mit mehreren Ladungen (bis Limit), nur bis Ende deines nächsten Zugs: alle Effekte je Ladung gestapelt, etwa zwei Größen mehr und zwei Vorteile."},
          {n:"Featherweight Slip", akt:"REAKT", b:"Beim Speichern, vor impact- oder keen-Schaden: Schaden − Ferrochemie-Modifikator, dann 10 Fuß weg, ohne Reactive Strikes."},
          {n:"Light on Your Feet", akt:"PASSIV", vor:"Agility 2+", von:1, b:"Beim Speichern Vorteil auf Speed-Tests außer Angriffen; ohne Test so weit springen wie deine Bewegung, halb so hoch."},
          {n:"Skimming Adept", akt:"SPEZ", vor:"Ferrochemie 3+", von:2, b:"Bevor etwas geschieht, das dein Gewicht betrifft: 1 Focus für Store oder Tap Weight ohne Action. Über Immovable Object oder Light on Your Feet."}
        ]}
      ]}
    ]]}
  ]}
]);
