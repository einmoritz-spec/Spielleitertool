COS.abs("mb", "metallkuenste", [
  { id: "duralumin", t: "Duralumin {ERA2}", ico: "start/metall-duralumin", b: [
    {t:"mkopf", img:"duralumin", a:["Entlädt deine eigenen Invested-Effekte schlagartig","Duralumin Gnat · Verstärkung · intern · Pushing"], f:["Speichert spirituelle Connection","Connector · Spirituell · Legierung"], paar:["aluminium","Aluminium","aluminum"]},
    {t:"spalten", x:[[
      {t:"mart", art:"a", p:192, b:[
        "Zusammen mit einer anderen Kraft verbrannt, jagt Duralumin deine ganze Reserve in einem einzigen Ausbruch hinaus, weit über die üblichen Grenzen. Allein nützt es nichts, daher der Spottname Duralumin Gnat.",
        {t:"mkraft", n:"Burn Duralumin", akt:"SPEZ", d:"sofort · gesamte Investitur", b:[
          "Bevor du eine Fähigkeit mit Investitur-Kosten nutzt oder aufrechterhältst: Gib ohne Limit deine gesamte restliche Investitur darauf aus.",
          {t:"ul", x:["Größe, Reichweite und Zielzahl sind zwingend maximal.","Wirf einen Plot Die wie bei höheren Stakes: Mit {KOMP} lässt die SL die Kraft außer Kontrolle geraten, mit Schaden für Umgebung, dich, Verbündete oder Unbeteiligte. {OPP} nutzt du normal."]},
          "Auch Fähigkeiten ohne Investitur-Kosten lassen sich so entladen; die Wirkung legt ihr gemeinsam fest."
        ]},
        {t:"box", h:"Ausbrüche bemessen", b:["Die Wirkung wächst grob mit dem Mehreinsatz: Hauptzweck der Fähigkeit (Schaden, Heilung, Focus) entsprechend steigern. Beispiele: Regenerate mit je einem weiteren d6, Bubble Shield mit 5 Fuß mehr Radius pro zusätzlicher Investitur. Gleiches gilt für Nicrosil."]},
        {t:"box", h:"Wann wählen?", b:["Nur sinnvoll mit einer weiteren Kraft: in Weltenspringer-Kampagnen oder wenn Hämalurgische Stacheln zu erwarten sind."]},
        {t:"mtal", h:"Talente", x:[
          {n:"Controlled Burst", akt:"PASSIV", vor:"Allomantie 4+, eine weitere Kraft", b:"Kein Plot Die nötig, keine Pflicht zum Maximum, und du bestimmst die außergewöhnlichen Effekte mit."},
          {n:"Selective Burst", akt:"SPEZ", vor:"zwei weitere Kräfte", b:"Statt die Investitur auszugeben, wirst du nur für die entladene Kraft Depleted; der Ausbruch wirkt trotzdem voll."}
        ]}
      ]}
    ],[
      {t:"mart", art:"f", p:232, b:[
        "Speicherst du Connection, verblassen Freundschaften und Fremde nehmen dich kaum wahr. Zapfst du sie an, wirkst du anziehend und knüpfst mühelos Beziehungen, selbst über Sprachgrenzen.",
        {t:"mkraft", n:"Store Connection", akt:"A1", d:"1 Ladung pro Szene", b:[{t:"ul", x:["Diminished [Presence −1].","Für Fähigkeiten, die Verbündete betreffen, zählst du nicht als Verbündeter."]}, "Beenden als {FREI}."]},
        {t:"mkraft", n:"Tap Connection", akt:"A1", d:"Runden = Ferrochemie-Ränge · 1 Ladung", b:[{t:"ul", x:["Enhanced [Presence +2].","Du sprichst die Muttersprache einer Figur in Reichweite oder deiner Siedlung wie deine eigene, auch von anderen Welten."]}, "**Aufrechterhalten:** 1 Ladung als {FREI}."]},
        "**Kreativ:** die Aufmerksamkeit eines Saals auf dich ziehen, damit Verbündete unbemerkt bleiben; im Gespräch so blass bleiben, dass sich niemand an dich erinnert.",
        {t:"mtal", h:"Talente", x:[
          {n:"Individual Connection", akt:"SPEZ", b:"Beim Speichern bleiben gewählte Figuren ausgenommen. Eine angezapfte Sprache behältst du, bis du eine andere anzapfst."},
          {n:"Instant Bond", akt:"A3", vor:"Ferrochemie 2+", von:1, b:"2 Ladungen, Ferrochemie gegen die Spiritual-Defense eines nicht feindlichen NSC: Bis nach einer Long Rest wird er dein Freund oder vertieft die Beziehung, etwa als Gefährte oder Gönner. Danach entscheidet er selbst, je nachdem, wie man ihn behandelt hat."},
          {n:"Foe to Friend", akt:"PASSIV", vor:"Ferrochemie 3+", von:2, b:"Instant Bond kostet eine {A1} weniger; einmal pro Szene auch gegen einen feindlichen Minion, der dann bis Szenenende Gefährte ist."},
          {n:"Force of Personality", akt:"PASSIV", vor:"Ferrochemie 2+", b:"Beim Anzapfen kostet es 2 Focus mehr, deinem Einfluss zu widerstehen."},
          {n:"True Connecting", akt:"SPEZ", vor:"Ferrochemie 3+", von:1, b:"Tap Connection mit mehreren Ladungen, bis Ende deines nächsten Zugs: Presence +(1 + Ladungen), Widerstehen kostet ebenso viel Focus mehr, du kennst alle Sprachen in Reichweite."}
        ]}
      ]}
    ]]}
  ]}
]);
