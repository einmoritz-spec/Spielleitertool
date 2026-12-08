COS.abs("mb", "metallkuenste", [
  { id: "atium", t: "Atium {ERA1}", ico: "start/metall-atium", b: [
    {t:"mkopf", img:"atium", a:["Zeigt die unmittelbaren Zukünfte anderer","Seer · Gottmetall"], f:["Speichert Jugend","Timewinder · Gottmetall"]},
    {t:"spalten", x:[[
      {t:"mart", art:"a", p:173, b:[
        "Du siehst Atiumschatten: die möglichen nächsten Sekunden aller Menschen und Dinge in Sicht. Im Kampf bist du damit kaum zu treffen und kaum zu verfehlen. Wer selbst Zukünfte sieht, zerfällt dagegen in unzählige Schatten.",
        {t:"mkraft", n:"Swallow Atium", akt:"A1", d:"Perlen getrennt zählen", b:["Schluckt eine oder mehrere Atiumperlen für später; zugleich darfst du Drink Vial nutzen. Atium erhöht deine Investitur nicht."]},
        {t:"mkraft", n:"Burn Atium", akt:"A1", d:"Runden (außerhalb: Minuten) = Allomantie-Ränge · 1 Perle", b:[
          {t:"ul", x:["Deine Tests zur körperlichen Interaktion mit Figuren in Reichweite: kein Wurf, alle d20 zeigen 15.","Solche Tests von Feinden gegen dich: ihre d20 zeigen 5.","Setzen zwei Effekte denselben Würfel verschieden (z. B. beide brennen Atium), wird normal gewürfelt."]},
          "**Aufrechterhalten:** 1 Perle als {FREI}."
        ]},
        {t:"box", h:"Besonderheiten", b:["Kein nascentes Atium und kein Ziel „Trainiere deine Kraft“: Wer Zugang hat, nutzt sofort die volle Kraft. Gegen einen Gegner, der ebenfalls Atium brennt, wirken deine Talente außer Clear Your Mind nicht."]},
        {t:"mtal", h:"Talente", x:[
          {n:"Shadow Mastery", akt:"PASSIV", b:"Dein fester d20-Wert steigt um deine Allomantie-Ränge, der von Feinden sinkt ebenso. Über 20 bzw. unter 1 wird zu zusätzlicher Opportunity bzw. Complication."},
          {n:"Social Seer", akt:"PASSIV", vor:"Insight 3+", von:1, b:"Burn Atium wirkt auch auf geistige und spirituelle Interaktionen (Cognitive- und Spiritual-Defense)."},
          {n:"Vital Precision", akt:"PASSIV", vor:"Allomantie 4+", von:1, b:"Beim Atiumbrennen zeigen deine Schadenswürfel ihren Höchstwert."},
          {n:"God Mode", akt:"SPEZ", vor:"Allomantie 5+", von:2, b:"Nach dem Zug eines Feindes: 1 Focus für eine zusätzliche {A1} oder {FREI}."},
          {n:"Worst-Case Scenario", akt:"PASSIV", vor:"Deception 3+", b:"Beim Atiumbrennen löst du auf Wunsch keine feindlichen Reactions aus, und Angriffe können dich nicht grazen."},
          {n:"Clear Your Mind", akt:"SPEZ", vor:"Discipline 4+", von:1, b:"Bevor ein Effekt deine Würfel auf einen festen Wert setzt: 1 Focus, um ihn zu ignorieren."}
        ]}
      ]}
    ],[
      {t:"mart", art:"f", p:215, b:[
        "Du speicherst Jugend: Beim Speichern alterst du körperlich, beim Anzapfen wirst du jünger, bis hin zum Kind. Persönlichkeit, Wissen und Skills bleiben gleich; töten kann dich die Kraft nicht. Bekannt ist kein einziger Timewinder.",
        {t:"dl", x:[["Altersstufen","1 Sehr jung · 2 Jung · 3 Mittleres Alter · 4 Alt · 5 Sehr alt"]]},
        {t:"mkraft", n:"Store Youth", akt:"A1", d:"1 Ladung je Stufe pro Szene", b:["Wähle eine Altersstufe über deinem echten Alter. Nach jeder vollen Szene gewinnst du 1 Ladung pro Stufe Abstand. Beenden als {FREI}."]},
        {t:"mkraft", n:"Tap Youth", akt:"A1", d:"Runden = Ferrochemie-Ränge", b:["Gib beliebig viele Ladungen aus (ohne Limit): Du wirst pro Ladung eine Stufe jünger, höchstens bis Sehr jung.","**Aufrechterhalten:** gleiche Ladungszahl als {FREI}."]},
        "Deine Größe passt sich dem Alter an, deine Ausrüstung nicht. Andere Werte ändern sich nicht, aber wie man dich wahrnimmt: Kinder übersieht man, Älteren hört man zu, Bekannte erkennen dich nicht.",
        {t:"mtal", h:"Talente", x:[
          {n:"Act Your Age", akt:"PASSIV", vor:"Deception 2+", b:"Vorteil auf Presence-Tests, um Figuren deiner aktuellen Altersstufe zu beeinflussen."},
          {n:"Peak Condition", akt:"A1", vor:"Ferrochemie 3+", b:"Ab mittlerem Alter: 2 Ladungen, um bis Ende deines nächsten Zugs Jung und Enhanced [+1 auf alle Attribute] zu sein. Aufrechterhalten mit 2 Ladungen als {FREI}."}
        ]}
      ]}
    ]]}
  ]}
]);
