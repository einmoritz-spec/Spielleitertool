COS.abs("mb", "metallkuenste", [
  { id: "nicrosil", t: "Nicrosil {ERA2}", ico: "start/metall-nicrosil", b: [
    {t:"mkopf", img:"nicrosil", a:["Entlädt die Invested-Effekte anderer schlagartig","Nicroburst · Verstärkung · extern · Pushing"], f:["Speichert Invested-Fähigkeiten","Soulbearer · Spirituell · Legierung"], paar:["chrom","Chrom","chromium"]},
    {t:"spalten", x:[[
      {t:"mart", art:"a", p:201, b:[
        "Eine Berührung im richtigen Moment, und die Kraft deines Gegenübers entlädt sich mit seiner ganzen Reserve. Für Verbündete ein Kraftschub, für Überraschte ein gefährliches Chaos.",
        {t:"mkraft", n:"Burn Nicrosil", akt:"REAKT", d:"sofort · 1 Investiture", b:[
          "Bevor jemand in Reichweite eine Invested-Fähigkeit nutzt oder aufrechterhält, von der du weißt: entlade sie. Gegen Unwillige erst Allomancy gegen Physical; misslingt er, kostet er nichts.",
          {t:"ul", x:["Das Ziel gibt alle zugehörigen Ressourcen (Investiture bzw. Ladungen) ohne Limit darauf aus.","Größe, Reichweite und Zielzahl sind maximal.","Es wirft einen Plot Die: Mit {KOMP} verliert es die Kontrolle (bei Feinden entscheidest du, sonst die SL); {OPP} nutzt es normal."]}
        ]},
        "Die Wirkung bemisst sich wie bei Duralumin nach dem Mehreinsatz.",
        {t:"mtal", h:"Talente", x:[
          {n:"Proactive Nicroburst", akt:"A1", b:"1 Investiture oder mehr (bis Limit): so viele laufende Fähigkeiten einer Figur in Reichweite entladen, als hättest du beim Aktivieren reagiert. Gemeinsame Ressourcen werden aufgeteilt."},
          {n:"Bursting Grasp", akt:"SPEZ", vor:"Athletics oder Thievery 2+", von:1, b:"Nach einem gelungenen körperlichen Test gegen ein Ziel in Reichweite: {OPP} oder 2 Focus für Proactive Nicroburst, ohne Action und ohne Test."},
          {n:"Unexpected Burst", akt:"SPEZ", vor:"Stealth 3+", von:2, b:"Beim ersten gelungenen Ausbruch je Szene: Nachteil auf den Plot Die des Feindes, und bei {KOMP} bestimmst du mit, wie er die Kontrolle verliert."},
          {n:"Assisted Burst", akt:"PASSIV", vor:"Allomancy 4+", b:"Entlädst du die Kraft eines Verbündeten, muss er keinen Plot Die werfen, nicht maximal wählen und bestimmt die Effekte mit."}
        ]}
      ]}
    ],[
      {t:"mart", art:"f", p:240, b:[
        "Du speicherst die Fähigkeit selbst, eine Invested-Kraft zu führen. Angezapft wird sie stärker, und anders als bei Duralumin oder Nicrosil-Allomantie bleibt das sicher und kontrolliert. Verstanden wird die Kraft kaum, selbst nach 1.500 Jahren Terris-Forschung.",
        {t:"mkraft", n:"Store Investiture", akt:"A1", d:"1 Ladung pro Szene", b:["Wähle eine eigene Kraft (auch z. B. eine Surge): Für sie zählst du 1 Rang weniger im Invested Skill (nicht für Metalmind-Maximum oder Voraussetzungen). Notiere, zu welcher Kraft die Ladung gehört. Beenden als {FREI}."]},
        {t:"mkraft", n:"Tap Investiture", akt:"A1", d:"Runden = Feruchemy-Ränge · 1 Ladung", b:["Für die zugehörige Kraft zählst du 2 Ränge mehr im Invested Skill (wieder ohne Metalmind-Maximum und Voraussetzungen).","**Aufrechterhalten:** 1 Ladung als {FREI}, auch von einer anderen Kraft."]},
        {t:"box", h:"Wann wählen?", b:["Nur mit einer weiteren Invested-Fähigkeit sinnvoll: in Weltenspringer-Kampagnen oder wenn Hämalurgische Stacheln zu erwarten sind."]},
        "**Kreativ:** durch schnelles Speichern für Seeker oder den Lebenssinn eines Awakeners unsichtbar werden; mit 6 oder mehr Rängen die Grenzen einer Kraft sprengen."
      ]}
    ]]}
  ]}
]);
