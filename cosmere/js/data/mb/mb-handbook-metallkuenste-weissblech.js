COS.abs("mb", "metallkuenste", [
  { id: "weissblech", t: "Weißblech", ico: "start/metall-pewter", b: [
    {t:"mkopf", img:"pewter", a:["Steigert deine körperlichen Fähigkeiten","Weißblecharm / Thug · Physisch · intern · Pushing"], f:["Speichert Kraft","Brute · Physisch · Legierung"], paar:["zinn","Zinn","tin"]},
    {t:"spalten", x:[[
      {t:"mart", art:"a", p:203, b:[
        "Weißblech macht stärker, schneller und zäher; Thugs kämpfen gern mit Fäusten, im Griff oder mit allem, was greifbar ist. Solange es brennt, spürst du keine Erschöpfung (Pewter Dragging), danach trifft sie dich auf einen Schlag.",
        {t:"mkraft", n:"Burn Pewter", akt:"A1", d:"1 Runde · 1 Investitur oder mehr (bis Limit)", b:[{t:"ul", x:["Enhanced [Speed] und [Strength] um die halbe Investitur (aufgerundet).","Exhausted-Abzüge gelten nicht, solange es brennt."]}, "**Aufrechterhalten:** 1 Investitur oder mehr als {FREI}."]},
        "**Kreativ:** mit Pewter Dragging lange Strecken rennen oder einen Wagen ziehen (Exhausted [−1] in Abständen nach Ermessen der SL); Alkohol, Drogen und Gifte rascher abbauen.",
        {t:"mtal", h:"Talente", x:[
          {n:"Regenerate", akt:"FREI", vor:"Allomantie 2+", b:"1 Investitur: Heile 1d6 + Tier, auch bewusstlos."},
          {n:"Drag It Out", akt:"SPEZ", vor:"Allomantie 3+", von:1, b:"Bei 0 Health mit brennendem Weißblech bleibst du bei Bewusstsein (Injuries gelten), jeder Schaden macht Exhausted [−1]. Endet das Brennen bei 0 Health, wirst du bewusstlos."},
          {n:"Weißblecharm Weaponcraft", akt:"SPEZ", vor:"Heavy oder Light Weaponry 1+", b:"Mit Weißblech oder angezapfter Kraft: Nahkampfwaffen verursachen deinen waffenlosen Schaden (Typ und Eigenschaften der Waffe bleiben)."},
          {n:"Dragging Strikes", akt:"A1", vor:"Allomantie 3+", von:1, b:"Beim Brennen Exhausted [−1] in Kauf nehmen für einen weiteren Strike mit derselben Hand."},
          {n:"Nimble Pugilist", akt:"PASSIV", vor:"Agility 1+", von:1, b:"Beim Brennen nutzt du Speed statt Strength für waffenlose Angriffe, Grapple und Shove."},
          {n:"Pewter Pitcher", akt:"PASSIV", von:1, b:"Mit Weißblech oder angezapfter Kraft haben Waffen Thrown [100/300], auch geworfen mit Weaponcraft-Schaden."}
        ]}
      ]}
    ],[
      {t:"mart", art:"f", p:241, b:[
        "Speichern lässt dich dürr und schwach werden, Anzapfen bläht die Muskeln auf. Brutes tragen dehnbare Metalminds, die in jeder Größe passen.",
        {t:"mkraft", n:"Store Strength", akt:"A1", d:"1 Ladung pro Szene", b:[{t:"ul", x:["Diminished [Strength −1].","Nachteil auf Strength-Tests."]}, "Beenden als {FREI}."]},
        {t:"mkraft", n:"Tap Strength", akt:"A1", d:"Runden = Ferrochemie-Ränge · 1 Ladung", b:[{t:"ul", x:["Enhanced [Strength +2].","Vorteil auf Strength-Tests außer Angriffen."]}, "**Aufrechterhalten:** 1 Ladung als {FREI}."]},
        "**Kreativ:** bei Intimidation bedrohlicher wirken, als Schwächling unterschätzt werden, sich schmal durch eine Lücke zwängen.",
        {t:"mtal", h:"Talente", x:[
          {n:"Weißblecharm Weaponcraft", akt:"SPEZ", vor:"Heavy oder Light Weaponry 1+", b:"Wie bei der Allomantie: Nahkampfwaffen mit deinem waffenlosen Schaden."},
          {n:"Pewter Pitcher", akt:"PASSIV", von:1, b:"Waffen haben Thrown [100/300] und nutzen geworfen deinen Weaponcraft-Schaden."},
          {n:"Toss ’Em Around", akt:"A1", vor:"Heavy Weaponry 3+", von:2, b:"Beim Anzapfen einen willigen Verbündeten oder Restrained-Feind (höchstens eine Größe größer) bis 100 Fuß werfen. Verbündete landen sicher, Feinde dienen als improvisierte Wurfwaffe und nehmen in jedem Fall den Schaden."},
          {n:"Wall of Muscle", akt:"PASSIV", vor:"Ferrochemie 2+", b:"Beim Anzapfen Deflect + halbe Ladungen (aufgerundet); Brace ohne Deckung; du gibst Verbündeten Deckung."},
          {n:"Body Builder", akt:"SPEZ", vor:"Ferrochemie 3+", von:1, b:"Tap Strength mit mehreren Ladungen, bis Ende deines nächsten Zugs: Strength +(1 + Ladungen), halb so viele Vorteile auf Strength-Tests, eine Größe größer."},
          {n:"Pewter Barricade", akt:"PASSIV", von:1, b:"Beim Anzapfen wirkt Pierce weder gegen dich noch gegen Verbündete in deiner Deckung."}
        ]}
      ]}
    ]]}
  ]}
]);
