COS.abs("mb", "metallkuenste", [
  { id: "messing", t: "Messing", ico: "start/metall-brass", b: [
    {t:"mkopf", img:"brass", a:["Dämpft die Gefühle anderer","Besänftiger · Mental · extern · Pushing"], f:["Speichert Wärme","Firesoul · Kognitiv · Legierung"], paar:["zink","Zink","zinc"]},
    {t:"spalten", x:[[
      {t:"mart", art:"a", p:179, b:[
        "Besänftiger dämpfen gezielt ein Gefühl der Menschen um sie, etwa Wut in einer aufgebrachten Menge oder die Wachsamkeit eines Torwächters. Die Betroffenen halten ihr Handeln für eigene Entscheidungen. Gefühle wahrnehmen können Besänftiger nicht; das bleibt Menschenkenntnis.",
        {t:"mkraft", n:"Burn Brass", akt:"A2", d:"1 Runde · 1 Investitur oder mehr (bis Limit)", b:[
          "Wähle ein Gefühl und eine 10-Fuß-Fläche in Reichweite: Bis Ende deines nächsten Zugs ist es bei allen anderen dort gedämpft. Wie NSC reagieren, entscheidet die SL.",
          "**Unbemerkt:** Allomantie-Test gegen die Spiritual-Defense jedes Ziels. Misslingt er, merkt das Ziel die Beeinflussung und ahnt vielleicht die Quelle.",
          "**Aufrechterhalten:** 1 Investitur oder mehr als {FREI}, die Stärke passt sich an.",
          "**Widerstehen:** Wer es bemerkt, zahlt als {FREI} Focus in Höhe der Investitur und ignoriert die Gefühle bis zu seinem nächsten Zug."
        ]},
        {t:"box", h:"Gefühle im Spiel", b:[{t:"ul", x:["Die SL kann mit {KOMP} aufdecken, dass gesoothet wird oder wer es tut.","Gleichartige Einflüsse addieren sich (nur der stärkste muss überwunden werden), gegensätzliche heben sich auf.","Ab 6 Investitur kann ein Ziel mit 0 Focus, das Kandra, Koloss oder anderes Hämalurgisches Wesen ist, zum Gefährten werden, bis du ihm schadest.","SC spielen ihr verändertes Gefühl selbst aus und zahlen Focus, wenn sie dagegen handeln wollen. Es bleibt Manipulation, keine Gedankenkontrolle: Grenzen vorher in der Gruppe klären."]}]},
        "**Kreativ:** mehrere Gefühle zugleich (mit Nachteil), Gefühle auf eine Person richten, absichtlich auffällig soothen, Aggression auf einen Verbündeten lenken oder von ihm weg (höhere Stakes).",
        {t:"mtal", h:"Talente", x:[
          {n:"Crowd Control", akt:"PASSIV", vor:"Allomantie 2+", b:"Bei Messing oder Zink darf die Fläche bis 30 Fuß groß sein."},
          {n:"Precise Influence", akt:"PASSIV", vor:"Allomantie 3+", von:1, b:"Burn Brass und Burn Zinc kosten eine {A1} weniger; beliebige bekannte Figuren in der Fläche bleiben unberührt."},
          {n:"Subtle Manipulation", akt:"A1", vor:"Insight 3+", von:2, b:"1 Investitur: bis Ende deines nächsten Zugs Vorteil auf Tests, um Figuren in Reichweite zu beeinflussen (auch fürs Unbemerktbleiben); Minions und Rivals verlieren beim Widerstehen 2 Focus mehr. Aufrechterhalten mit 1 Investitur als {FREI}."},
          {n:"Crushing Apathy", akt:"FREI", b:"2 Investitur: Ein gesoothetes Ziel mit 0 Focus ist für die Dauer Stunned."},
          {n:"Soothe Fatigue", akt:"SPEZ", vor:"Insight 2+", von:1, b:"Einmal pro Szene statt der normalen Wirkung: Alle anderen in der Fläche heilen Health in Höhe der Investitur, Exhausted-Abzüge sinken vorübergehend um denselben Wert."},
          {n:"Profound Calm", akt:"SPEZ", vor:"Insight 3+", von:2, b:"Bei Soothe Fatigue zusätzlich so viele Effekte je Ziel beenden wie Investitur: Disoriented, Stunned, Surprised oder erhöhte Focus-Kosten."}
        ]}
      ]}
    ],[
      {t:"mart", art:"f", p:219, b:[
        "Du speicherst Körperwärme: kühl gegen Hitze und Flammen, heiß gegen Kälte. Der eigene Körper gleicht meist aus, aber wer glühend heiß wird, gefährdet auch sich.",
        {t:"mkraft", n:"Store Warmth", akt:"A1", d:"1 Ladung pro Szene", b:[{t:"ul", x:["Körpertemperatur sinkt: Hitze verträgst du gut, Kälte schlecht.","Energy-Schaden gegen dich sinkt um dein Tier."]}, "Beenden als {FREI}."]},
        {t:"mkraft", n:"Tap Warmth", akt:"A1", d:"Runden = Ferrochemie-Ränge · 1 Ladung", b:[{t:"ul", x:["Körpertemperatur steigt: Kälte verträgst du gut, Hitze schlecht.","Energy-Schaden gegen dich steigt um dein Tier.","Am Zugende: Wen du länger berührst (z. B. im Grapple), dem fügst du Energy-Schaden in Höhe deines Ferrochemie-Modifikators zu."]}, "**Aufrechterhalten:** 1 Ladung als {FREI}."]},
        {t:"box", h:"Die Feuermütter des Südens", b:["Nach der Catacendre traf der Eistod Süd-Scadrial. Der Sovereign lehrte die Südvölker Messingmedaillons, mit denen selbst Nicht-Metallgeborene Wärme anzapfen; Feuermütter und Feuerväter opfern ihre Wärme dafür bis heute (Kap. 8)."]},
        "**Kreativ:** Gegenstände abkühlen oder erhitzen, Maschinen überhitzen; mit 1 Ladung Brennbares entzünden.",
        {t:"mtal", h:"Talente", x:[
          {n:"Searing Palm", akt:"A2", b:"Beim Anzapfen: Grapple, Shove oder waffenloser Angriff; bei Erfolg, Treffer oder Graze zusätzlich 1 Metallic-Art-Würfel Energy-Schaden."},
          {n:"Thermal Conduction", akt:"SPEZ", vor:"Ferrochemie 2+", b:"Einmal pro Zug beim Anzapfen nach einer Berührung, auch über Metallwaffen: Energy-Schaden in Höhe deines Ferrochemie-Modifikators."},
          {n:"Besänftigen Touch", akt:"SPEZ", vor:"Medicine 2+", von:1, b:"Beim Speichern oder Anzapfen: Ferrochemie-Ränge auf den Recovery-Würfel eines Verbündeten. Verzichtest du in einer Long Rest auf Erholung, verkürzt sich eine vorübergehende Injury eines Verbündeten um Tage = Ränge."},
          {n:"Numbing Chill", akt:"SPEZ", vor:"Ferrochemie 2+", von:1, b:"Beim Speichern ein Ziel berühren: 2 Focus oder {OPP}, und es ist bis Ende deines nächsten Zugs Diminished [Speed −2]."},
          {n:"Firesoul Adept", akt:"SPEZ", vor:"Ferrochemie 3+", von:2, b:"Bevor etwas geschieht, das Wärme beeinflusst: 1 Focus, um ohne Action Store oder Tap Warmth zu nutzen."},
          {n:"Living Furnace", akt:"SPEZ", von:3, b:"Tap Warmth mit mehreren Ladungen (bis Limit), nur bis Ende deines nächsten Zugs: Hitze in 10 Fuß × Ladungen; am Zugende nimmt jeder darin, auch du, Energy-Schaden = Ferrochemie-Modifikator."}
        ]}
      ]}
    ]]}
  ]}
]);
