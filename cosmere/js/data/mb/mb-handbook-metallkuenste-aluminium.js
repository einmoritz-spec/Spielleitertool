COS.abs("mb", "metallkuenste", [
  { id: "aluminium", t: "Aluminium {ERA2}", ico: "start/metall-aluminum", b: [
    {t:"mkopf", img:"aluminum", a:["Löscht deine eigene Investiture-Reserve","Aluminum Gnat / Void · Verstärkung · intern · Pulling"], f:["Speichert spirituelle Identity","Trueself · Spirituell · rein"], paar:["duralumin","Duralumin","duralumin"]},
    {t:"spalten", x:[[
      {t:"mart", art:"a", p:172, b:[
        "Auf Scadrial gilt die Kraft als Fluch: Sie leert alle Metallreserven ohne Nutzen. Weltenspringer kennen ihren Wert, denn sie macht immun gegen fremde Invested Arts wie Surgebinding.",
        {t:"mkraft", n:"Burn Aluminum", akt:"A1", d:"1 Runde · 1 Investiture", b:[
          "Bis zum Ende deines nächsten Zugs:",
          {t:"ul", x:["Deine Investiture sinkt auf 0, deine anderen Kräfte sind Depleted, auch nach Drink Vial.","Genutzte Metalminds fallen auf 0 Ladungen, ohne Wirkung.","Alle Invested-Effekte auf dir enden.","Du kannst nicht mit Investiture infundiert werden. Was du trägst oder hältst, ist nicht geschützt."]},
          "**Aufrechterhalten:** 1 Investiture als {FREI}; dafür musst du erst wieder Investiture gewinnen."
        ]},
        {t:"box", h:"Wann wählen?", b:["Lohnt sich vor allem in Kampagnen mit Weltenspringern."]}
      ]}
    ],[
      {t:"mart", art:"f", p:213, b:[
        "Trueselves verstehen kaum, was sie tun. Bekannt ist: Wer Identity speichert, lässt sich leichter beeinflussen. Wer sie anzapft, ist kaum zu beeinflussen, weder magisch noch weltlich.",
        {t:"mkraft", n:"Store Identity", akt:"A1", d:"1 Ladung pro Szene", b:[
          {t:"ul", x:["Einfluss widerstehen kostet 1 Focus mehr.","Spiritual-Defense −2."]},
          "Beenden als {FREI}."
        ]},
        {t:"mkraft", n:"Tap Identity", akt:"A1", d:"Runden = Feruchemy-Ränge · 1 Ladung", b:[
          {t:"ul", x:["Einfluss widerstehen kostet 2 Focus weniger.","Spiritual-Defense +4."]},
          "**Aufrechterhalten:** 1 Ladung als {FREI}."
        ]},
        "**Kreativ:** Gespeicherte Identity macht dich etwa empfänglicher für einen Riot von Verbündeten oder lässt eine Forgery besser haften.",
        {t:"mtal", h:"Talente", x:[
          {n:"Core Drive", akt:"PASSIV", b:"Beim Tap Identity erholst du am Zugende 1 Focus, wenn du im Sinne von Purpose, Obstacle oder einem Ziel gehandelt hast."},
          {n:"Adept Introspection", akt:"SPEZ", vor:"Insight 2+", b:"Beim Tap Identity gilt dein Deflect auch gegen spirit damage. Nach einer Long Rest kannst du stattdessen die Downtime Self-Reflection kostenlos nutzen."},
          {n:"Unshakable Quintessence", akt:"SPEZ", vor:"Feruchemy 3+", von:1, b:"Tap Identity mit beliebig vielen Ladungen (bis Limit), bis Ende deines nächsten Zugs: Einfluss widerstehen −(1 + Ladungen) Focus, Spiritual +(2 + 2× Ladungen), keine Grazes gegen Spiritual."}
        ]}
      ]}
    ]]}
  ]}
]);
