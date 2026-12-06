COS.abs("mb", "metallkuenste", [
  { id: "bronze", t: "Bronze", ico: "start/metall-bronze", b: [
    {t:"mkopf", img:"bronze", a:["Spürt den Einsatz von Invested Arts auf","Seeker · Mental · intern · Pushing"], f:["Speichert Wachheit","Sentry · Kognitiv · Legierung"], paar:["kupfer","Kupfer","copper"]},
    {t:"spalten", x:[[
      {t:"mart", art:"a", p:182, b:[
        "Seeker hören das trommelnde Pulsieren eingesetzter Investiture, auf Scadrial meist von brennenden Allomanten. Am Rhythmus erkennen sie die Metallgruppe, am Tempo extern oder intern, am Gefühl Push oder Pull.",
        {t:"mkraft", n:"Burn Bronze", akt:"A1", d:"Runden = Allomancy-Ränge · 1 Investiture oder mehr (bis Limit)", b:[
          "In Reichweite spürst du jede ausgegebene Investiture und laufende, davon gespeiste Effekte samt grober Richtung.",
          "**Seeken:** ohne Action so viele Effekte wie Investiture; du kennst dann Ort und Quelle und kannst sie verfolgen. Welche Kraft es ist: DC 15 Allomancy als {A1}.",
          "**Aufrechterhalten:** 1 Investiture oder mehr als {FREI}."
        ]},
        {t:"box", h:"Grenzen", b:["In Menschenmengen kann ein Test nötig sein. Lightweaving und Ähnliches ist schwer zu spüren. Hinter einer Coppercloud spürst du nichts, außer du setzt 6 Investiture oder mehr ein (siehe Kupfer)."]},
        "**Kreativ:** auf anderen Welten die Rhythmen Roshars hören, sich in Shadesmar an mächtigen Pulsen orientieren, die Gegenwart eines Shards erkennen.",
        {t:"mtal", h:"Talente", x:[
          {n:"Distant Seeker", akt:"PASSIV", b:"Doppelte Reichweite für Bronze."},
          {n:"Ever Seeking", akt:"SPEZ", vor:"Allomancy 2+", von:1, b:"Bronze kostenlos brennen, als wäre 1 Investiture ausgegeben. Bevor ein Feind in Reichweite eine spürbare Invested-Fähigkeit nutzt, darfst du Surprised ablegen."},
          {n:"Pulse Adept", akt:"PASSIV", vor:"Allomancy 2+", b:"Beim Seeken kennst du die Kraft sofort; DC 15 Allomancy als {A1} verrät Wirkung und Ziele in Reichweite."},
          {n:"Reserve Seeker", akt:"PASSIV", von:1, b:"Du kennst maximale und aktuelle Investiture der Quelle, die du seekst."},
          {n:"Cosmere Seeker", akt:"PASSIV", vor:"Allomancy 3+", von:1, b:"Du spürst fast jede Invested-Fähigkeit: auch Metalminds, Illumination, Shardblades rufen und Rhythmen von Singers (samt welcher)."},
          {n:"Detected Defense", akt:"PASSIV", vor:"Allomancy 3+", von:1, b:"Spürst du einen Feind beim Einsatz einer Invested-Fähigkeit: Nachteil auf seinen nächsten Test gegen dich oder Vorteil für dich auf den nächsten, den er dir aufzwingt."}
        ]}
      ]}
    ],[
      {t:"mart", art:"f", p:222, b:[
        "Wachheit ist die einzige bekannte Eigenschaft, die man im Schlaf speichert. Der Schlaf ist dann fast komatös und kaum zu unterbrechen. Angezapft erfrischt sie sofort; Sentries bleiben so lange wach.",
        {t:"mkraft", n:"Store Wakefulness", akt:"A1", d:"1 Ladung oder mehr pro Rast", b:[
          "Du bist leicht schläfrig. Rasten wirken nicht normal: Du schläfst tief und traumlos, bis du Schaden nimmst.",
          "Nach einer Short Rest 1 Ladung, nach einer Long Rest Ladungen = Feruchemy-Ränge. Beenden als {FREI}."
        ]},
        {t:"mkraft", n:"Tap Wakefulness", akt:"A1", d:"sofort · 1 Ladung", b:["Erhole Health und/oder Focus wie nach einer Short Rest.","Wird eine Long Rest unterbrochen: 2 Ladungen ohne Action für die vollen Vorteile einer Long Rest."]},
        "**Kreativ:** während der Wache trotzdem ausruhen, Schlaflosigkeit überlisten, Downtime-Aktivitäten durch Nachtarbeit doppelt so schnell.",
        {t:"mtal", h:"Talente", x:[
          {n:"Awake and Alert", akt:"A1", b:"1 Ladung: Enhanced [Intellect +1] und [Awareness +1] für Runden = Feruchemy-Ränge. Aufrechterhalten mit 1 Ladung als {FREI}."},
          {n:"Focused Sentry", akt:"A1", vor:"Feruchemy 2+", von:1, b:"1 Ladung: Focused bis Ende deines nächsten Zugs; aufrechterhalten mit 1 Ladung als {FREI}."},
          {n:"Power Nap", akt:"SPEZ", vor:"Feruchemy 3+", von:1, b:"Tap Wakefulness mit mehreren Ladungen (bis Limit): je Ladung die Erholung einer Short Rest."},
          {n:"Instant Sleep", akt:"A2", vor:"Feruchemy 4+", von:2, b:"Einmal pro Szene, 5 Ladungen: sofort die Vorteile einer Long Rest."},
          {n:"Drowsy Storing", akt:"SPEZ", vor:"Feruchemy 2+", b:"Wach speichern: Exhausted [−2] und kein Focused, solange du speicherst; 1 Ladung pro Szene, beim ersten Verlust von Focused je Szene 1 zusätzliche. Nicht ab Exhausted-Abzug 10."}
        ]}
      ]}
    ]]}
  ]}
]);
