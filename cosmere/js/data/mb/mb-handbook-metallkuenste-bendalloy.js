COS.abs("mb", "metallkuenste", [
  { id: "bendalloy", t: "Bendalloy {ERA2}", ico: "start/metall-bendalloy", b: [
    {t:"mkopf", img:"bendalloy", a:["Erzeugt eine Blase beschleunigter Zeit","Slider · Zeitlich · extern · Pushing"], f:["Speichert Nahrung","Subsumer · Hybrid · Legierung"], paar:["cadmium","Cadmium","cadmium"]},
    {t:"spalten", x:[[
      {t:"mart", art:"a", p:176, b:[
        "Um dich entsteht eine Zeitblase, in der die Zeit schneller läuft. Von außen verschwimmen die Figuren darin.",
        {t:"mkraft", n:"Burn Bendalloy", akt:"A2", d:"1 Runde · 1 Investitur oder mehr (bis Limit)", b:[
          "Blase mit 15 Fuß Durchmesser, fest am Boden verankert (nach Ermessen der SL auch an einem riesigen Fahrzeug).",
          {t:"ul", x:["Nach jeder Runde folgt eine **Bonusrunde** nur für Figuren in der Blase: je ein Zug mit 1 + Investitur Actions. Im Kampf nach dem letzten langsamen Zug, SC zuerst.","Gespräch/Endeavor: ein Beitrag je 2 gewährte Actions (aufgerundet).","Je 2 gewährte Actions vergeht für laufende Effekte in der Blase 1 Runde."]},
          "**Aufrechterhalten:** gleiche Investitur, ohne Action, nur aus der Blase heraus. Nur eine Blase zugleich."
        ]},
        {t:"box", h:"Die Blasengrenze", b:[{t:"ul", x:["Wer freiwillig hindurchgeht, verliert Focus in Höhe der Investitur; bei 0 Focus Stunned bis Ende des nächsten Zugs.","Keine Verständigung durch die Grenze.","Angriffe hindurch: Nachteile in Höhe der Investitur, Waffe wird Dangerous, Treffer nur mit {OPP}."]}, "Überlappende Blasen wirken alle; die Investitur überlappender Bendalloy-Blasen wird addiert."]},
        "**Kreativ:** einen Gegner zum Duell einsperren, Downtime-Aktivitäten im Zeitraffer erledigen, lautlos im Nu ein Schloss knacken.",
        {t:"mtal", h:"Talente", x:[
          {n:"Reflexive Bubble", akt:"REAKT", vor:"Allomantie 2+", b:"Bevor jemand etwas tut, das eine Zeitblase beeinflussen würde: 1 Focus, um Bendalloy oder Cadmium zu brennen. Bei Angriffen vor dem Wurf; der Angriff geht dann durch die Grenze."},
          {n:"Defensive Bubble", akt:"PASSIV", von:1, b:"In deiner Bendalloy-Blase steigen deine Defenses gegen Effekte von außen um die eingesetzte Investitur."},
          {n:"Expedited Bubble", akt:"PASSIV", vor:"Allomantie 3+", von:1, b:"Burn Bendalloy und Burn Cadmium kosten dich eine {A1} weniger."},
          {n:"Expanded Bubble", akt:"SPEZ", b:"Für 1 Investitur mehr (auch beim Aufrechterhalten) misst die Zeitblase 25 statt 15 Fuß."},
          {n:"Quickened Coverup", akt:"SPEZ", vor:"Allomantie 3+", von:1, b:"Misslingt dir in der Blase ein Endeavor-Test: 1 Focus, um stattdessen {KOMP} zu erhalten; der Fehlschlag zählt nicht."}
        ]}
      ]}
    ],[
      {t:"mart", art:"f", p:217, b:[
        "Du isst und trinkst ohne Sättigung und speicherst die Nahrung, um später tagelang ohne Essen auszukommen. Geübte Subsumer speichern auch Arznei, Alkohol oder sogar Gift.",
        {t:"mkraft", n:"Store Nutrition", akt:"A1", d:"1 Ladung pro Tagesration", b:["Du isst und trinkst normal schnell (eine Tagesration ≈ 1 Minute), wirst aber weder satt noch versorgt. Je Tagesration 1 Ladung. Beenden als {FREI}."]},
        {t:"mkraft", n:"Tap Nutrition", akt:"A1", d:"sofort · 1 Ladung", b:[{t:"ul", x:["Du bist versorgt wie nach einem Tag Essen und Wasser.","Exhausted-Abzug sinkt um 2."]}]},
        "**Kreativ:** lange in einem Versteck ausharren, Vorräte für karge Regionen anlegen, jedes Wettessen gewinnen.",
        {t:"box", h:"SL-Tipp: Nahrung und Wasser", b:["In den Romanen brauchen Subsumer getrennte Metalminds für Nahrung und Wasser. Das Spiel vereinfacht auf eines; wer es näher an den Büchern will, teilt das Ladungsmaximum auf zwei auf."]},
        {t:"mtal", h:"Talente", x:[
          {n:"Proactive Nutrition", akt:"SPEZ", vor:"Medicine 2+", b:"Bei einem Test: 1 Ladung, um einen Würfel (nicht den Plot Die) neu zu würfeln, der unter deinen Ferrochemie-Rängen lag."},
          {n:"Steady Nutrition", akt:"SPEZ", vor:"Ferrochemie 3+", von:1, b:"Liegt der neue Wurf weiter darunter, ersetze einen Würfel des Tests durch deine Ferrochemie-Ränge."},
          {n:"Drop of Prevention", akt:"PASSIV", vor:"Medicine 3+", von:1, b:"Speichere ein schluckbares Heilmittel (z. B. Tonikum) als Ladung, ohne dass es wirkt; beim Ausgeben erhältst du seine Wirkung."},
          {n:"Poisoner’s Bane", akt:"PASSIV", vor:"Medicine 4+", von:2, b:"Speichere ein schluckbares Gift als Ladung; beim Ausgeben gelingen dir bis Szenenende alle Tests gegen dieses Gift."},
          {n:"Energy Boost", akt:"SPEZ", vor:"Ferrochemie 2+", b:"Tap Nutrition mit mehreren Ladungen (bis Limit): Heile 1 Metallic-Art-Würfel + Ladungen; Exhausted-Abzug −2 je Ladung."}
        ]}
      ]}
    ]]}
  ]}
]);
