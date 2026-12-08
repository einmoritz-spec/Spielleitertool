COS.abs("mb", "metallkuenste", [
  { id: "zink", t: "Zink", ico: "start/metall-zinc", b: [
    {t:"mkopf", img:"zinc", a:["Entfacht die Gefühle anderer","Aufwiegler · Mental · extern · Pulling"], f:["Speichert geistiges Tempo","Sparker · Kognitiv · rein"], paar:["messing","Messing","brass"]},
    {t:"spalten", x:[[
      {t:"mart", art:"a", p:210, b:[
        "Aufwiegler fachen ein Gefühl an, etwa Unbedachtheit auf einem Ball oder Vertrauen in Fremde; die Betroffenen halten es für ihr eigenes. Wie Besänftiger können sie Gefühle nicht wahrnehmen, sondern müssen Menschen lesen.",
        {t:"mkraft", n:"Burn Zinc", akt:"A2", d:"1 Runde · 1 Investitur oder mehr (bis Limit)", b:[
          "Wähle ein Gefühl und eine 10-Fuß-Fläche in Reichweite: Bis Ende deines nächsten Zugs ist es bei allen anderen dort angefacht.",
          "**Unbemerkt:** Allomantie gegen die Spiritual-Defense jedes Ziels; misslingt er, merkt es die Beeinflussung.",
          "**Aufrechterhalten:** 1 Investitur oder mehr als {FREI}.",
          "**Widerstehen:** als {FREI} Focus in Höhe der Investitur, bis zum nächsten eigenen Zug."
        ]},
        "Komplikationen, überlagerte Einflüsse, Kontrolle über Hämalurgische NSC ab 6 Investitur und das Ausspielen veränderter Gefühle funktionieren wie bei **Messing**.",
        "**Kreativ:** mehrere Gefühle zugleich; vorher mit Insight Gain Advantage, um das passende Gefühl zu finden; einem willigen Verbündeten Mut gegen sein Obstacle machen.",
        {t:"mtal", h:"Talente", x:[
          {n:"Crowd Control", akt:"PASSIV", vor:"Allomantie 2+", b:"Bei Messing oder Zink darf die Fläche bis 30 Fuß groß sein."},
          {n:"Precise Influence", akt:"PASSIV", vor:"Allomantie 3+", von:1, b:"Burn Brass und Burn Zinc kosten eine {A1} weniger; beliebige bekannte Figuren bleiben unberührt."},
          {n:"Subtle Manipulation", akt:"A1", vor:"Insight 3+", von:2, b:"1 Investitur: bis Ende deines nächsten Zugs Vorteil aufs Beeinflussen in Reichweite; Minions und Rivals verlieren beim Widerstehen 2 Focus mehr."},
          {n:"Overwhelming Aggression", akt:"FREI", b:"2 Investitur: Ein geriotetes Ziel mit 0 Focus greift für die Dauer in jedem Zug die nächste Figur an (bei Gleichstand zufällig)."},
          {n:"Riot Resolve", akt:"SPEZ", vor:"Leadership 2+", von:1, b:"Einmal pro Szene statt der normalen Wirkung: Alle anderen in der Fläche erholen halbe Investitur (aufgerundet) als Focus und werden Determined."},
          {n:"Profound Verve", akt:"SPEZ", vor:"Leadership 3+", von:2, b:"Bei Riot Resolve werden so viele Ziele wie Investitur zusätzlich Focused."}
        ]}
      ]}
    ],[
      {t:"mart", art:"f", p:249, b:[
        "Speichern verlangsamt dein Denken; Anzapfen lässt dich blitzschnell begreifen und planen, während die Welt wie in Zeitlupe wirkt. Sparker werden dabei auffallend schnell hungrig.",
        {t:"mkraft", n:"Store Mental Speed", akt:"A1", d:"1 Ladung pro Szene", b:[{t:"ul", x:["Diminished [Intellect −1].","Ready sowie Gain Advantage und Use a Skill mit Intellect kosten eine Action mehr."]}, "Beenden als {FREI}."]},
        {t:"mkraft", n:"Tap Mental Speed", akt:"A1", d:"Runden = Ferrochemie-Ränge · 1 Ladung", b:[{t:"ul", x:["Enhanced [Intellect +2].","Einmal pro Zug Ready oder Gain Advantage bzw. Use a Skill mit Intellect als {FREI}."]}, "**Aufrechterhalten:** 1 Ladung als {FREI}."]},
        "**Kreativ:** langes Warten verkürzen; mit Deduction gegen die Cognitive-Defense vorhersagen, was ein Gegner im nächsten Zug tut.",
        {t:"mtal", h:"Talente", x:[
          {n:"Sparked Aid", akt:"PASSIV", b:"Aid beim Anzapfen: Der Verbündete erhöht einen Würfel (nicht den Plot Die) um deine Ferrochemie-Ränge."},
          {n:"Accelerated Reflexes", akt:"A1", vor:"Ferrochemie 3+", von:1, b:"Beim Anzapfen von Tempo oder geistigem Tempo, 1 Ladung: bis zu deinem nächsten Zug zu Beginn jedes fremden Zugs eine zusätzliche {REAKT}."},
          {n:"Think Again", akt:"A1", vor:"Ferrochemie 2+", b:"Beim Anzapfen 1 Focus: eine bereits genutzte {A1}-Action mit Awareness-, Intellect- oder Willpower-Test noch einmal."},
          {n:"Quick Thinking", akt:"FREI", vor:"Ferrochemie 3+", von:1, b:"Beim Anzapfen 1 Ladung: {A2} für Ready, Recover oder Tests mit Awareness, Intellect oder Willpower; im Gespräch/Endeavor ein zusätzlicher Beitrag."},
          {n:"Eureka Moment", akt:"A1", vor:"Deduction 2+", von:1, b:"1 Ladung: eine Eingebung zur Szene; gibt es nichts zu entdecken, erhältst du {OPP}."},
          {n:"True Sparking", akt:"SPEZ", von:2, b:"Tap Mental Speed mit mehreren Ladungen, bis Ende deines nächsten Zugs: Intellect +(1 + Ladungen), jeden Zug so viele zusätzliche Actions für Ready und Intellect-Tests. Über Accelerated Reflexes oder Quick Thinking."}
        ]}
      ]}
    ]]}
  ]}
]);
