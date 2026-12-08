COS.abs("mb", "metallkuenste", [
  { id: "kupfer", t: "Kupfer", ico: "start/metall-copper", b: [
    {t:"mkopf", img:"copper", a:["Verbirgt Invested Arts in der Nähe","Raucher / Coppercloud · Mental · intern · Pulling"], f:["Speichert Erinnerungen","Archivist · Kognitiv · rein"], paar:["bronze","Bronze","bronze"]},
    {t:"spalten", x:[[
      {t:"mart", art:"a", p:190, b:[
        "Eine unsichtbare Wolke verbirgt jede Investitur darin vor Seekern, und wer Kupfer brennt, ist gegen emotionale Allomantie fast immun. Auf anderen Welten stört die Wolke noch mehr, etwa die Rhythmen der Sänger.",
        {t:"mkraft", n:"Burn Copper", akt:"A1", d:"Runden = Allomantie-Ränge · 1 Investitur", b:[
          "Wolke um dich, Radius bis 10 Fuß (bei jedem Einsatz wählbar), sie wandert mit:",
          {t:"ul", x:["Invested-Sinne erkennen weder die Wolke noch was darin geschieht; von innen sieht man auch nichts nach außen.","Du selbst bist gegen Einflüsse auf Geist und Gefühle immun.","Effekte mit 6 oder mehr Investitur (oder Ladungen) ignorieren beides."]},
          "**Aufrechterhalten:** 1 Investitur als {FREI}."
        ]},
        {t:"box", h:"Copperclouds durchdringen", b:["Ab 6 Investitur wirkt ein Effekt durch die Wolke, auch ohne von ihr zu wissen. Ein Sucher mit 6 Investitur spürt die Wolke und alles Verborgene für den Rest der Szene. Die meisten kommen nie über Limit 5, merken aber, wenn ihre Kräfte seltsam ins Leere gehen."]},
        "**Kreativ:** Kupfer an- und ausschalten, um Sucher und Besänftiger zu entlarven; die Wolke so legen, dass ein Lockvogel außerhalb brennt und der Hinterhalt verborgen bleibt.",
        {t:"mtal", h:"Talente", x:[
          {n:"Expanded Coppercloud", akt:"PASSIV", b:"Höchstradius +5 Fuß je Allomantie-Rang."},
          {n:"Reflexive Cover", akt:"REAKT", b:"Bevor jemand eine dir bekannte, durch Wolken blockierbare Fähigkeit nutzt, oder sobald du davon erfährst: 1 Focus, um Kupfer zu brennen."},
          {n:"Efficient Raucher", akt:"PASSIV", vor:"Allomantie 2+", von:1, b:"Burn Copper hält doppelt so lange; Wolkengröße als {FREI} änderbar. Über beide Talente erreichbar."},
          {n:"Covert Coordination", akt:"SPEZ", vor:"Stealth 3+", von:1, b:"Bevor ein Verbündeter in deiner Wolke einen Stealth-Test oder einen Test mit höheren Stakes macht: 1 Focus für Vorteil."}
        ]}
      ]}
    ],[
      {t:"mart", art:"f", p:229, b:[
        "Archivists lagern Erinnerungen aus und holen sie später ohne jeden Verlust zurück. Anders als bei anderen Metallen kehrt das Gespeicherte nicht von allein zurück; geht das Metalmind verloren, ist auch die Erinnerung fort.",
        {t:"mkraft", n:"Store Memory", akt:"A1", d:"sofort · +1 Ladung je Erinnerung", b:[
          "Du vergisst eine Erinnerung und notierst, welcher Ladung sie gehört. Höchstlänge je nach Ferrochemie-Rängen:",
          {t:"tbl", head:["Ränge","1","2","3","4","5","6+"], rows:[["Dauer","10 Min.","1 Std.","8 Std.","1 Tag","7 Tage","30 Tage"]]}
        ]},
        {t:"mkraft", n:"Tap Memory", akt:"A1", d:"sofort · 1 Ladung", b:["Die Erinnerung ist frisch wie am ersten Tag. Jetzt oder später in der Szene als {A1} kannst du neue Details herausziehen, eventuell mit Test (Deduction, Insight, Lore, Perception)."]},
        {t:"box", h:"Die Keeper der Terris", b:["In Ära 1 bewahrten die Keeper Wissen und Kultur ihres Volkes in Copperminds vor dem Obersten Herrscher und gaben es an Schüler weiter."]},
        "**Kreativ:** die Erinnerung an ein Verbrechen auslagern und glaubhaft leugnen, Schmerzliches aufschieben, Auswendiggelerntes für einen sicheren Erfolg abrufen.",
        {t:"mtal", h:"Talente", x:[
          {n:"Expertise Archivist", akt:"PASSIV", b:"Speichere eine Expertise wie eine Erinnerung (sie fehlt dir solange). Abgerufen: Vorteil auf passende geistige und spirituelle Tests bis Szenenende."},
          {n:"Cramming Pupil", akt:"SPEZ", von:1, b:"Nach einer Rast mit mindestens 1 Stunde Lernen oder Üben: eine vorübergehende Expertise speichern; abgerufen gilt sie bis Szenenende, für 2 Focus kommt sie zurück ins Metalmind."},
          {n:"Muscle Memory", akt:"PASSIV", vor:"Agility oder Athletics 2+", von:1, b:"Abgerufene Expertisen geben auch Vorteil auf passende körperliche Tests, etwa Angriffe mit der Waffe."},
          {n:"Indexed Coppermind", akt:"SPEZ", vor:"Ferrochemie 2+", b:"Tap Memory mit mehreren Ladungen (bis Limit) ruft alle zugehörigen Erinnerungen ab."},
          {n:"Mnemonic Adept", akt:"PASSIV", vor:"Lore 2+", von:1, b:"Kupfer-Effekte bis Szenenende halten bis nach einer Long Rest."},
          {n:"Keeper of Knowledge", akt:"PASSIV", vor:"Ferrochemie 3+, Lore 3+", von:2, b:"Coppermind +5 Ladungen; Intellect und sein Höchstwert +2 (mit zwei neuen Expertisen)."}
        ]}
      ]}
    ]]}
  ]}
]);
