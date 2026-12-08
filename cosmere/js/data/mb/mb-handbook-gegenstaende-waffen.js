/* Mistborn Kap. 7 – Waffen (S. 255–264). Waffenwerte exakt, Regeltexte knapp zusammengefasst. */
(function(){
  function num(s){ return parseFloat(String(s).replace(/\./g, "").replace(",", ".")) || 0; }
  var LW = "Light Weaponry", HW = "Heavy Weaponry", NK = "Nahkampf", FK = "Fernkampf ";
  // n, en, cat, sk, [Schaden, Art], Reichweite, rng, Eigenschaften, Expert Traits, Gewicht, Preis, Zusatz
  function W(n, en, cat, sk, m, rt, rng, tr, ex, w, p, o){ var r = {n:n, en:en, cat:cat, sk:sk, m:m, rt:rt, rng:rng, tr:tr, ex:ex, w:w, p:p, wn:num(w), pn:/bx/.test(p) ? num(p) : 1e9}; for(var k in (o || {})) r[k] = o[k]; return r; }
  var I = "gal/mb-handbook/full/s";
  var items = [
    W("Glasdolch", "Glass Dagger", "l", LW, ["1d4","keen"], NK, "n", ["Discreet","Fragile"], ["Offhand","Thrown [20/60]"], "0,5 lb.", "50 bx"),
    W("Messer", "Knife", "l", LW, ["1d4","keen"], NK, "n", ["Discreet"], ["Offhand","Thrown [20/60]"], "1 lb.", "2 bx"),
    W("Streitkolben", "Mace", "l", LW, ["1d6","impact"], NK, "n", [], ["Momentum"], "3 lb.", "10 bx", {img:"261-items-mace-01"}),
    W("Kurzspeer", "Shortspear", "l", LW, ["1d8","keen"], NK, "n", ["Two-Handed"], ["Unique: verliert Two-Handed"], "3 lb.", "5 bx", {img:"261-items-shortspear-01"}),
    W("Seitenschwert", "Sidesword", "l", LW, ["1d6","keen"], NK, "n", ["Quickdraw"], ["Offhand"], "2 lb.", "15 bx"),
    W("Holzstab", "Wooden Staff", "l", LW, ["1d6","impact"], NK, "n", ["Discreet","Two-Handed"], ["Defensive"], "4 lb.", "5 bx"),
    W("Kurzbogen", "Shortbow", "l", LW, ["1d6","keen"], FK + "[80/320]", "f", ["Two-Handed"], ["Quickdraw"], "2 lb.", "40 bx", {img:"261-items-shortbow-01"}),
    W("Schleuder", "Sling", "l", LW, ["1d4","impact"], FK + "[30/120]", "f", ["Discreet"], ["Indirect"], "1 lb.", "1 bx", {img:"261-items-sling-01"}),

    W("Axt", "Axe", "s", HW, ["1d6","keen"], NK, "n", ["Thrown [20/60]"], ["Offhand"], "2 lb.", "10 bx"),
    W("Hammer", "Hammer", "s", HW, ["1d10","impact"], NK, "n", ["Two-Handed"], ["Momentum"], "8 lb.", "30 bx", {img:"262-items-hammer-01"}),
    W("Langspeer", "Longspear", "s", HW, ["1d8","keen"], NK + " [+5]", "n", ["Two-Handed"], ["Defensive"], "9 lb.", "20 bx"),
    W("Langschwert", "Longsword", "s", HW, ["1d8","keen"], NK, "n", ["Quickdraw","Two-Handed"], ["Unique: verliert Two-Handed"], "3 lb.", "30 bx", {img:"262-items-longsword-01"}),
    W("Obsidianaxt", "Obsidian Axe", "s", HW, ["1d6","keen"], NK, "n", ["Fragile"], ["Offhand"], "1 lb.", "100 bx", {img:"262-items-axe-01"}),
    W("Stangenaxt", "Poleaxe", "s", HW, ["1d10","keen"], NK, "n", ["Two-Handed"], ["Unique: Nahkampf [+5]"], "5 lb.", "20 bx"),
    W("Schild", "Shield", "s", HW, ["1d4","impact"], NK, "n", ["Defensive"], ["Offhand"], "2 lb.", "5 bx"),
    W("Holzschild", "Wooden Shield", "s", HW, ["1d6","impact"], NK, "n", ["Defensive","Two-Handed"], ["Unique: verliert Two-Handed"], "4 lb.", "50 bx", {img:"262-items-shield-01"}),
    W("Armbrust", "Crossbow", "s", HW, ["1d8","keen"], FK + "[100/400]", "f", ["Loaded [1]","Two-Handed"], ["Deadly"], "7 lb.", "100 bx"),
    W("Langbogen", "Longbow", "s", HW, ["1d6","keen"], FK + "[150/600]", "f", ["Two-Handed"], ["Indirect"], "3 lb.", "75 bx", {img:"262-items-longbow-01"}),

    W("Improvisierte Waffe", "Improvised Weapon", "x", "wie ähnliche Waffe", ["wie ähnliche Waffe",""], NK, "n", ["Fragile","Unique"], ["Unique"], "—", "—", {b:"Die SL wählt, welcher nicht speziellen leichten oder schweren Waffe der Gegenstand am ähnlichsten ist. Du greifst wie mit ihr an, die Waffe bekommt aber zusätzlich Fragile. Als Expertise wählbar: Dann gelten die Expert Traits der ähnlichsten Waffe, auch ohne deren Expertise."}),
    W("Unbewaffneter Angriff", "Unarmed Attack", "x", "Athletics", ["nach Stärke","impact"], NK, "n", ["Unique"], ["Momentum","Offhand"], "gewichtslos", "—", {b:"Zählt nicht als Waffenangriff, ist immer verfügbar und nicht entwaffenbar. Schadenswürfel nach deiner Stärke, Tabelle unten. Als Expertise wählbar."}),
    W("Duellstock", "Dueling Cane", "x", "Heavy oder Light Weaponry", ["1d8","impact"], NK, "n", ["Discreet","Unique"], ["Offhand"], "3 lb.", "40 bx", {b:"Flexible Fighting: Du darfst Heavy Weaponry oder Light Weaponry benutzen. Specialist-Expertise."}),
    W("Koloss-Klinge", "Koloss Blade", "x", HW, ["1d12","impact"], NK + " [+5]", "n", ["Cumbersome [6]","Dangerous","Deadly","Two-Handed","Unique"], ["Unique: verliert Dangerous, Schaden wird 1d20 impact"], "200 lb.", "Belohnung", {img:"263-items-soundsticks-01", nur:true, b:"Unwieldy: Angriffe mit der Koloss-Klinge können nicht streifen. Specialist-Expertise."}),
    W("Schallstock", "Soundstick", "x", LW, ["1d4","impact"], NK, "n", ["Fragile","Unique"], ["Offhand"], "0,5 lb.", "100 bx", {b:"Ear-Splitting: siehe unten. Specialist-Expertise."}),

    W("Splittergranate", "Fragmentation Grenade", "l", LW, ["2d4","keen"], FK + "[20/60]", "f", ["Blast [5]","Dangerous","Pierce","Single-Use","Thrown [20/60]"], ["Unique: verliert Dangerous"], "0,5 lb.", "75 bx", {fw:true, era:2}),
    W("Stiefelpistole", "Boot Pistol", "l", LW, ["1d4","keen"], FK + "[20/40]", "f", ["Discreet","Loaded [1]","Pierce"], ["Quickdraw"], "0,5 lb.", "125 bx", {fw:true, era:2}),
    W("Jagdgewehr", "Hunting Rifle", "l", LW, ["1d8","keen"], FK + "[150/600]", "f", ["Loaded [1]","Pierce","Two-Handed"], ["Unique: Loaded [3] statt Loaded [1]"], "5 lb.", "400 bx", {fw:true, era:2, img:"265-items-hunting-rifle-01", wide:true}),
    W("Revolver", "Revolver", "l", LW, ["1d6","keen"], FK + "[20/80]", "f", ["Loaded [6]","Pierce","Two-Handed"], ["Unique: verliert Two-Handed"], "1 lb.", "250 bx", {fw:true, era:2, img:"265-items-boot-01", wide:true}),
    W("Kurzlaufpistole", "Snub Nose Pistol", "l", LW, ["1d4","keen"], FK + "[20/60]", "f", ["Loaded [6]","Pierce"], ["Discreet","Offhand"], "1 lb.", "175 bx", {fw:true, era:2}),
    W("Druckgranate", "Concussion Grenade", "s", HW, ["2d6","impact"], FK + "[20/60]", "f", ["Blast [10]","Dangerous","Single-Use","Thrown [20/60]"], ["Unique: verliert Dangerous"], "0,5 lb.", "50 bx", {fw:true, era:2}),
    W("Repetiergewehr", "Bolt Rifle", "s", HW, ["1d10","keen"], FK + "[150/600]", "f", ["Loaded [1]","Pierce","Two-Handed"], ["Unique: Reichweite wird [250/1.000]"], "9 lb.", "600 bx", {fw:true, era:2, img:"266-items-bolt-rifle-01", wide:true}),
    W("Karabiner", "Carbine", "s", HW, ["1d8","keen"], FK + "[80/320]", "f", ["Loaded [4]","Pierce","Two-Handed"], ["Unique: Loaded [4] wird Loaded [8]"], "7 lb.", "750 bx", {fw:true, era:2, img:"266-items-carbine-01", wide:true}),
    W("Handkanone", "Hand Cannon", "s", HW, ["1d8","keen"], FK + "[20/80]", "f", ["Loaded [6]","Pierce","Two-Handed"], ["Unique: verliert Two-Handed"], "2 lb.", "300 bx", {fw:true, era:2, img:"266-items-cannon-01", wide:true}),
    W("Schrotflinte", "Shotgun", "s", HW, ["1d10","keen"], FK + "[20/60]", "f", ["Dangerous","Loaded [2]","Pierce","Two-Handed"], ["Blast [5]"], "7 lb.", "600 bx", {fw:true, era:2, img:"266-items-shotgun-01", wide:true}),
    W("Dynamit (1 Stange)", "Dynamite", "x", HW, ["4d6","impact"], NK, "n", ["Blast [30]","Dangerous","Single-Use","Thrown [20/60]","Unique"], ["Unique"], "0,5 lb.", "100 bx", {fw:true, era:2, img:"266-items-dynamite-01", b:"Delayed Detonation und Volatile: siehe unten. Specialist-Expertise."}),
    W("Rotationsgewehr", "Rotary Gun", "x", HW, ["3d4","keen"], FK + "[20/60]", "f", ["Cumbersome [6]","Dangerous","Loaded [20]","Pierce","Two-Handed","Unique"], ["Unique: verliert Dangerous"], "170 lb.", "2.500 bx", {fw:true, era:2, img:"266-items-grenade-01", wide:true, b:"Fire Velocity und Unwieldy Weight: siehe unten. Specialist-Expertise."})
  ];
  items.forEach(function(o){ if(o.img) o.img = "s" + o.img; });

  COS.abs("mb", "gegenstaende", [
    { id: "waffen", t: "Waffen", p: 255, ico: "gal/mb-handbook/full/s262-items-longsword-01", b: [
      "Die häufigsten Waffen Scadrials. Du kannst eine Waffe frei beschreiben, solange sie dieselben Werte nutzt. Skill ist der Test, den du beim Angriff wirfst (leichte und schwere Waffen nutzen Light bzw. Heavy Weaponry). Reichweite, Eigenschaften und Expert Traits erklärt der Abschnitt darunter; die vollen Angriffsregeln stehen in Kapitel 10, „Attacking“. Ein Klick auf eine Eigenschaft filtert die Liste.",
      {t:"igrid", id:"waffen", art:"w", cats:[["l","Leichte Waffen"],["s","Schwere Waffen"],["x","Spezialwaffen"]], items:items},
      {t:"h", x:"Waffen führen"},
      {t:"glos", sp:2, x:[
        ["Führen", "Jede Waffe braucht eine Hand, außer ihre Eigenschaften sagen anderes. Regeln für „deine Waffe“ gelten nur, solange du sie führst. Eine Hand ohne Waffe oder Gegenstand ist frei für Fähigkeiten, die das verlangen; bei vollen Händen und einer Fähigkeit ohne Handpflicht entscheidet die SL."],
        ["Ziehen", "Mit der Action Interact {A1} ziehst du eine Waffe aus deinem Besitz und hältst sie. Mit der freien Action Drop {FREI} lässt du sie los. Beginnt eine Szene und du bist nicht Surprised, gelten deine Waffen vor der ersten Runde als gezogen; bist du Surprised, nicht."],
        ["Nebenhand", "Führst du mehrere Waffen, legst du eine als Haupthand fest, mit ihr greifst du normal an. Strike mit einer Waffe in der Nebenhand kostet vorher 2 Focus (andere Angriffe als Strike nicht). Mehr als zwei Waffen oder eine Two-Handed-Waffe gleichzeitig kannst du nur mit Erlaubnis der SL führen, auch wenn du sie anders als mit Händen hältst."],
        ["Munition", "Bei Waffen mit Loaded oder Ranged musst du Munition weder kaufen noch notieren (außer Spezialmunition). Loaded begrenzt aber die Schüsse bis zum Nachladen. Standardmunition gilt als stets beschaffbar, außer die SL entscheidet, dass sie in einer ungewöhnlichen Lage fehlt."]
      ]},
      {t:"h", x:"Reichweite"},
      {t:"glos", sp:2, x:[
        ["Nahkampfwaffen", "Du greifst Ziele in deiner Reichweite an. Steht in Klammern eine Zahl wie „Nahkampf [+5]“, steigt deine Reichweite mit dieser Waffe um so viele Fuß (aus 5 Fuß werden 10)."],
        ["Fernkampfwaffen", "Die beiden Zahlen in Klammern (zum Beispiel [80/320]) sind kurze und lange Reichweite in Fuß. Außerhalb der kurzen Reichweite hast du Nachteil, ebenso bei Fernangriffen innerhalb der Reichweite eines Feindes. Greifst du ein Ziel innerhalb von 5 Fuß um einen Verbündeten an, erhöhst du den Einsatz (Raise the Stakes): Eine Complication kann den Verbündeten streifen."]
      ]},
      {t:"h", x:"Waffeneigenschaften"},
      {t:"glos", sp:2, x:[
        ["Blast [X]", "X ist der Explosionsradius in Fuß. Nach einem Treffer oder Streifer streifst du zusätzlich jeden anderen Charakter im Radius. Bei einem Treffer kannst du {OPP} ausgeben, um stattdessen alle Gestreiften zu treffen."],
        ["Cumbersome [X]", "Deine Strength muss mindestens X betragen. Liegt sie darunter, hast du Nachteil auf alle Angriffe mit der Waffe und bist Slowed, solange du sie führst."],
        ["Dangerous", "Die SL kann {KOMP} aus einem Angriff ausgeben: Du streifst dabei versehentlich einen Verbündeten in Reichweite (normaler Streifschaden)."],
        ["Deadly", "Bei einem Treffer kannst du {OPP} ausgeben, damit das Ziel sofort eine Injury erleidet."],
        ["Defensive", "Mit dieser Waffe darfst du Brace auch ohne Deckung in der Nähe nutzen."],
        ["Discreet", "Unauffälliger, wird in gesicherten Umgebungen seltener abgenommen. In Szenen ohne Kampf hast du Vorteil auf Tests, sie zu verbergen, zu tarnen oder andere zu überzeugen, sie dir zu lassen."],
        ["Fragile", "Bei einem Angriff kann die SL {KOMP} ausgeben: Die Waffe bricht, nachdem der Angriff aufgelöst ist."],
        ["Indirect", "Fernwaffe, die über Deckung und Hindernisse hinweg schießt. Ist ein Ziel nicht in deiner Line of Effect, du nimmst es aber wahr und es gibt einen halbwegs offenen Bogen dorthin, darfst du es trotzdem angreifen. Das Ziel kann gegen diese Angriffe nicht Brace nutzen."],
        ["Loaded [X]", "Die Waffe speichert X Munition. Jeder Fernangriff verbraucht 1. Mit {A1} lädst du voll nach. Die SL kann {KOMP} ausgeben, um die Munition auf nur noch einen Schuss zu senken."],
        ["Momentum", "Bist du in diesem Zug schon mindestens 10 Fuß geradlinig auf dein Ziel zu gelaufen, hast du Vorteil auf den Angriff."],
        ["Offhand", "In der Nebenhand kostet Strike nur 1 Focus statt 2."],
        ["Pierce", "Der Schaden wird nicht durch den Deflect-Wert des Ziels gesenkt."],
        ["Quickdraw", "Du ziehst die Waffe mit Interact als freie Action {FREI}."],
        ["Single-Use", "Nach dem Einsatz ist die Waffe endgültig verbraucht."],
        ["Thrown [X/Y]", "Du kannst die Waffe werfen und führst dabei einen Fernangriff aus. Kurze und lange Reichweite stehen in der Klammer; außerhalb der kurzen hast du Nachteil. Geworfen ist sie verloren, bis du sie beim Ziel einsammelst."],
        ["Two-Handed", "Du führst die Waffe mit beiden Händen; beim Angriff nutzt sie beide."],
        ["Unique", "Besondere Regeln, in der Beschreibung oder direkt hinter „Unique“ in der Tabelle."]
      ]},
      {t:"box", h:"Waffen in guter Gesellschaft", b:["Waffen sind in den „besseren“ Teilen der Gesellschaft nicht willkommen: In Ära 1 wegen der strengen Gesetze des Letzten Reichs, in Ära 2 wegen des Friedens nach der Catacendre. Wer offen eine Waffe auf dem Markt oder auf einem Fest trägt, zieht Aufmerksamkeit, Feindseligkeit oder die Behörden an und muss sie meist verbergen (etwa per Stealth-Test). Waffen mit Discreet, etwa Messer und Stäbe, fallen viel weniger auf."]},
      {t:"box", h:"Metallfreie Gegenstände", b:["Manche Gegenstände enthalten kein Metall, Iron- und Steel-Allomancer können sie dann nicht beeinflussen (siehe „Allomantically Inert Materials“ in Kapitel 6). Die SL entscheidet, was metallfrei ist. Meist trifft das zu, wenn der Name ein Nichtmetall nennt (Glasdolch), die Beschreibung das Material nennt (Duellstock, Mistcloak) oder du den Gegenstand gezielt metallfrei kaufst oder baust; solche Waffen und Rüstungen können Fragile oder Dangerous werden oder Eigenschaften verlieren. Aluminium ist ebenfalls inert. Hast du eine Expertise in einer ähnlichen Waffe, darf die SL sie für den metallfreien Gegenstand zählen lassen (Knife für Glass Dagger)."]},
      {t:"h", x:"Besondere Waffen"},
      {t:"spalten", x:[[
        {t:"karte", n:"Koloss-Klinge", k:"nur als Belohnung", b:["Riesige, grob gegossene Eisenklumpen in Schwertform, 7 bis 8 Fuß lang und so breit wie ein Mensch, durch Generationen roher Gewalt stumpf, schartig und verbeult. **Unwieldy:** Angriffe mit der Koloss-Klinge können nicht streifen."]},
        {t:"karte", n:"Schallstock", b:["Hölzerne Stöcke, die beim Aufschlagen, besonders gegeneinander, einen lauten, grellen Ton geben. Hazekiller nutzen sie gegen Zinnaugen und Windwhisperer.", "**Ear-Splitting {A1}:** Während du ihn führst, machst du einen Light-Weaponry-Test gegen die Spiritual-Defense jedes anderen Charakters, dessen Senses-Bereich deinen Space einschließt. Wer verliert, nimmt 1d6 vital Schaden und ist bis Ende seines nächsten Zugs Disoriented (übernatürliches Gehör wird zusätzlich überreizt). Mit zwei Schallstöcken hast du Vorteil gegen Charaktere mit übernatürlichem Gehör, und diese sind bei Erfolg bis Ende ihres nächsten Zugs auch Stunned."]}
      ],[
        {t:"karte", n:"Duellstock", b:["Ein Gehstock aus Holz, der einen Kampf aushält und doch harmlos wirkt; Gewicht und Größe passen zu vielen Kampfstilen, ein Favorit der Hazekiller. **Flexible Fighting:** Du darfst Heavy oder Light Weaponry benutzen."]},
        {t:"karte", n:"Unbewaffnete Angriffe", b:["Schläge, Tritte, Ellbogen, Kopfstöße, Bisse: Du greifst mit Athletics an. **Always Available:** Sie zählen nicht als Waffenangriff, du brauchst keine Waffe und kannst nicht entwaffnet werden; auch mit vollen Händen darfst du sie nutzen, sie zählen aber als Angriff mit einer Hand deiner Wahl, und mit dieser Hand kannst du kein zweites Strike mit einer Waffe machen. **Strength Training:** Der Schadenswürfel hängt von deiner Strength ab. Knucklebones (siehe Ausrüstung) steigern ihn."]},
        {t:"tbl", h:"Unarmed Damage", w:1, head:["Strength","Schaden"], rows:[["0–2","1 impact (ohne Wurf)"],["3–4","1d4 impact"],["5–6","1d8 impact"],["7–8","2d6 impact"],["9+","2d10 impact"]]}
      ]]},
      {t:"box", h:"Specialist-Expertises", b:["Die Expert Traits von Waffen und Rüstungen setzen eine bestimmte Expertise voraus, die du meist bei Erschaffung oder Stufenaufstieg wählst. Folgende Specialist-Expertises gibt es nur über Talente, Belohnungen oder Training (siehe „Downtime“ in Kapitel 9): Dueling Cane, Dynamite, Koloss Blade, Mistcoat, Mistcloak, Rotary Gun und Soundstick."]},
      {t:"box", h:"At One’s Mercy", b:["Ein Messer an der Kehle, eine Waffe am Kopf oder ein riesiger Kräfteunterschied: Wer seinen Gegner mit Worten wie mit Taten nicht bekämpfen kann, ist ihm ausgeliefert. Im Kampf kommt das nur in Ausnahmefällen vor, in Conversations und Endeavors öfter. Willst du einen Feind töten, der dir völlig ausgeliefert ist, brauchst du keinen Angriffswurf, die SL erzählt das Ergebnis wie bei jeder Action ohne nennenswerte Fehlschlagchance. Wer gegen dich Influence abwehrt, behandelt sie immer als Strong Influence."]},
      {t:"h", x:"Feuerwaffen {ERA2}"},
      "Nach der Catacendre machte die Technik riesige Sprünge, auch die der Kriegsführung: Zündmunition veränderte den Kampf auf Scadrial von Grund auf. Feuerwaffen folgen den normalen Waffenregeln, sind aber launisch und komplizierter. Die Tabelle gibt Ideen für Opportunities und Complications bei Tests mit ihnen.",
      {t:"tbl", h:"Firearm Opportunities and Complications", w:2, head:["Opportunity","Complication"], rows:[
        ["Der Schuss erschreckt das Ziel: Es verliert 1d4 Focus. Sinkt sein Focus so auf 0, ist es bis Ende der Szene Stunned.","Die Waffe klemmt mit lautem Knall: Jeder Charakter im Umkreis von 5 Fuß (du eingeschlossen) ist bis Ende deines nächsten Zugs Disoriented."],
        ["Dein Schuss zerschlägt die Deckung des Ziels: Es verliert die Wirkung von Brace, und die Deckung nützt nichts mehr.","Eine Patrone oder Hülse verklemmt sich im Mechanismus; bis du nachlädst, kannst du nicht feuern."],
        ["Der Schuss prallt günstig ab, etwa auf das Seil eines Kronleuchters oder einem Feind die Waffe aus der Hand.","Ein wichtiges Teil bekommt einen Riss: Die Waffe wird Dangerous, bis du sie in einer Long Rest mit einem Crafting-Test (DC 12) reparierst. War sie schon Dangerous, ist sie unbrauchbar, bis dir der Test gelingt."]
      ]},
      {t:"spalten", x:[[
        {t:"karte", n:"Dynamit", k:"Specialist-Expertise: Dynamite", b:["Mächtiger, gefährlicher Sprengstoff für Abbruch und Tagebau, als Waffe nutzbar, aber schon das Tragen ist riskant. Meist mit Lunte, notfalls geworfen; mehrere Stangen an einer Lunte verstärken eine Zeitzündung. Ordnungshüter wie die Konstabler achten genau darauf: Ohne einen Patron (siehe „Reward Categories“ in Kapitel 8), der dir Besitz und Einsatz erlaubt, ist Dynamit kaum zu kaufen, und wer damit erwischt wird, wird verhaftet und angeklagt.", "**Delayed Detonation:** Berührst du Dynamit, befestigst und zündest du mit {A2} eine Lunte und wählst eine Zeit von 10 bis 60 Sekunden (1 bis 6 Runden). Dann explodiert es: Du machst einen Crafting-Angriff gegen die Physical-Defense jedes Charakters im Umkreis von 5 Fuß, weiter entfernte Ziele laufen über Blast. Die SL darf Objekte im Radius beschädigen oder zerstören.", "**Volatile:** Dynamit kann bei starkem Stoß oder Reibung von selbst zünden. Auf Charakter, Objekt oder Fläche geworfen explodiert es sofort wie mit Lunte. Trägst du es, kann die SL {KOMP} aus einem deiner Tests ausgeben: Eine Stange explodiert, ist verbraucht und streift jeden in Blast-Reichweite (auch dich). Mit der Expertise Dynamite trägst du es gefahrlos."]}
      ],[
        {t:"karte", n:"Rotationsgewehr", k:"Specialist-Expertise: Rotary Gun", b:["Viele Läufe auf einem drehbaren Sockel, meist an ein Munitionsmagazin oder -band angeschlossen; mit einer Handkurbel werden die Patronen in unglaublicher Folge verschossen. Auch hier gilt: Ohne Patron, der Erwerb, Transport und Einsatz erlaubt, ist es kaum zu bekommen, und wer erwischt wird, wird verhaftet.", "**Fire Velocity:** Du darfst beliebig viele Strike-Actions mit dem Rotationsgewehr pro Zug machen, doch jeder Angriff hat so viele Nachteile, wie du in diesem Zug schon Angriffe damit gemacht hast (der dritte Angriff also zwei).", "**Unwieldy Weight:** Ohne Halt auf stabiler Fläche ist es kaum zu führen und hat Cumbersome [6]. Du oder ein Charakter in Reichweite verankert es mit Interact auf einer waagerechten, festen Fläche; jedes Mal sinkt der Cumbersome-Wert um 2. Wird es von der Fläche bewegt, ist es wieder nicht verankert und wieder Cumbersome [6]."]}
      ]]}
    ]}
  ]);
})();
