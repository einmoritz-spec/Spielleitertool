/* Der erste Schritt – Teil 3: Der Fremde (S. 30–37). */
(function(){
var q = FS.q, o = FS.o, T = FS.T, vl = FS.vl, p = FS.p, ende = FS.ende;
function b(x){ return {k:"b", b:x}; }
function ex(n, t){ return [t.replace(/^[^|]*\|/, ""), n]; }

/* Gemeinsame Ausrüstungstabellen (auch in den Anhängen) */
FS.EQ = {
  res: {t:"tbl", head:["Ressourcen","Gewöhnlich","Ungewöhnlich","Selten"], rows:[["0","5","3","0"],["1–3","6","4","1"],["4–6","8","5","1"],["7–9","10","6","2"],["10+","12","7","3"]]},
  gew: {t:"tbl", w:1, head:["W20","Gegenstand","W20","Gegenstand"], rows:[
    ["1","10 Blatt Papier und 1 Flasche Tinte","11","Dietrich"],["2","Decke","12","Langspeer"],["3","Flasche (Glas)","13","Handschellen"],["4","Feuerstein und Stahl","14","Öl"],["5","Verpflegung (Ration)","15","Seil"],
    ["6","Glyphward","16","Kurzspeer"],["7","Hammer","17","Schleuder"],["8","Wurfspeer","18","Uniform"],["9","Messer","19","Stab"],["10","Lederrüstung","20","Wachs und 5 Kerzen"]]},
  unge: {t:"tbl", w:1, head:["W12","Gegenstand","W12","Gegenstand"], rows:[
    ["1","Axt","7","Gift (wirksam, 1 Dosis)"],["2","Buch (Nachschlagewerk)","8","Stangenaxt"],["3","Kleidung (fein)","9","Kurzbogen"],["4","Langschwert","10","Seitenschwert"],["5","Streitkolben","11","Chirurgenbesteck"],["6","Musikinstrument","12","Stimmgabel"]]},
  sel: {t:"tbl", w:1, head:["W8","Gegenstand","W8","Gegenstand"], rows:[["1","Brustpanzer","5","Langbogen"],["2","Armbrust","6","Flaschenzug"],["3","Großschwert","7","Rapier"],["4","Heatrial","8","Violetter Wein"]]}
};

FS.reg("teil3", {
  head: [
    {t:"h4", x:"Teil 3 leiten"},
    "Nachdem sie die Vorräte aufgeteilt haben, überlassen die Charaktere die Überlebenden einem kräftigen Veteranen namens Velin. Sie brechen auf, um Hilfe zu suchen, und stoßen nach kurzer Reise auf einen einsamen Schin-Reisenden, der von wilden Axthunden bedrängt wird – wilden Raubtieren mit Panzerhaut. Damit beginnt ein Kampf, in dem die Charaktere die Bestien bekämpfen oder verscheuchen müssen.",
    "Nach dem Kampf stellst du ihnen Taszo vor, den Schin-Reisenden. Taszo ist eine Schlüsselfigur im Abenteuer Stonewalkers. Der erste Schritt bietet Wege, die Geschichte mit Stonewalkers oder mit einem eigenen Abenteuer fortzusetzen.",
    "Dieses Kapitel hat zwei Mechanik-Haltepunkte. Der erste folgt gleich und bereitet jeden Charakter auf den Kampf vor. Der zweite am Ende des Abenteuers rundet jeden Charakter ab.",
    {t:"h4", x:"Charakterwerte"},
    "Je nach der endgültigen Verteilung der Attributpunkte hat ein Charakter unterschiedliche abgeleitete Werte. Für den bevorstehenden Kampf sind diese wichtig:",
    {t:"dl", x:[
      ["Defenses","stehen für die Widerstandskraft gegen Angriffe, Zwang und andere unerwünschte Effekte. Je höher die Defense, desto schwerer gelingen Gegnern Fertigkeitsproben gegen den Charakter. Es gibt drei Arten: Physical, Cognitive und Spiritual."],
      ["Health","ist eine Ressource für Ausdauer und Widerstand gegen leichte Verletzungen. Fällt die Health eines Charakters auf 0, erleidet er Verletzungen oder stirbt."],
      ["Focus","ist eine Ressource für geistige Entschlossenheit und die Fähigkeit zu komplexen Manövern. Focus wird ausgegeben, um Fähigkeiten zu speisen und Beeinflussung zu widerstehen."],
      ["Movement rate","bestimmt, wie schnell sich dein Charakter in angespannten Situationen wie Kämpfen bewegen kann."]
    ]},
    "Ausführliche Beschreibungen dieser Werte stehen in Kapitel 3 des Sturmlicht-Handbuch.",
    {t:"box", h:"Mechanik-Haltepunkt 3", b:[
      "Kein Attribut darf bei der Charaktererschaffung über 3 liegen. Liegt eines darüber, senken die Spieler es auf 3.",
      "Alle fügen Attributpunkte hinzu oder streichen welche, bis die Summe genau 12 beträgt, die Gesamtzahl für einen Charakter der Stufe 1.",
      "Mehrere Charakterwerte eintragen: Physical Defense 10 + Strength + Speed · Cognitive Defense 10 + Intellect + Willpower · Spiritual Defense 10 + Awareness + Presence · Health 10 + Strength · Movement Rate 20 Fuß (Speed 0), 25 Fuß (Speed 1–2), 30 Fuß (Speed 3) · Focus 2 + Willpower.",
      "Keine Fertigkeit darf bei der Charaktererschaffung über 2 Ränge haben. Hat eine mehr, senken die Spieler sie auf 2 Ränge.",
      "Alle fügen Fertigkeitsränge hinzu oder streichen welche, bis die Summe 4 Ränge beträgt.",
      "Haben die Charaktere den Endeavor „Die Nacht überleben“ geschafft, erhält jeder SC den Zustand Determined. Sind sie gescheitert, erhält jeder den Zustand Exhausted [−1]."
    ]}
  ],
  tree: [
    {k:"h", x:"Ein neuer Tag beginnt"},
    vl("Im Morgengrauen tritt Velin, der Hauptmann der verbliebenen Kholin-Karawanensoldaten, an euch heran und überblickt die zerrupften Reste der Karawane. Staubbraune Erschöpfungssprengsel winden sich in Spiralen um ihn.\n\n„Die meisten sind in schlechter Verfassung“, knurrt er und deutet auf die Überlebenden. „Und es wird eine Woche dauern, die Felsbrocken wegzuschaffen. Wir brauchen Hilfe.“ Er mustert euch abschätzend.\n\n„Andere Kholin-Truppen sind auf dem Weg zu den Zerbrochenen Ebenen. Würdet ihr sie finden und Hilfe zu uns zurückschicken?“"),
    {k:"npc", id:"velin"},
    q("v1", "Nehmt ihr Velins Auftrag an?", [
      o("Ja, wir nehmen den Auftrag an.", [{g:"Hilfe zur Karawane schicken"}], [
        vl("„Die Herolde seien gepriesen. Eine größere Karawane brach kurz nach unserer auf, in Richtung Covenant Stone Crossroads im Osten. Dort findet ihr vielleicht Hilfe. Aber zuerst schauen wir, welche Ausrüstung den Felssturz überstanden hat, und bewaffnen euch.“"),
        b([{t:"box", h:"Covenant Stone Crossroads", b:["Das Covenant Stone Crossroads ist eine große Steinformation in den Unclaimed Hills, die Karawanen vor Hochstürmen schützt. Der Ort ist in Kapitel 1 von Stonewalkers beschrieben."]}])
      ], "Ein oder alle Charaktere erhalten das Ziel „Hilfe zur Karawane schicken“."),
      o("Nein.", [], [vl("„Stürme, was für ein Schlamassel. Ich kann es euch nicht verübeln, das ist nicht eure Verantwortung. Bevor ihr geht, sorgen wir dafür, dass ihr bewaffnet seid und für uns Zurückbleibende genug bleibt.“")])
    ]),
    {k:"h", x:"Ressourcen verwalten"},
    p("Die Charaktere können Ausrüstung für die Überlebenden zurücklassen, doch das senkt ihre Ressourcen, bevor sie sich selbst ausrüsten. Jeder Charakter entscheidet, ob er Nahrung, Waffen, Wasser, Decken, Werkzeug oder nichts zurücklässt."),
    q("res", "Was lässt dein Charakter zurück?", [
      o("Nahrung – sie brauchen etwas zu essen, wenn sie bis zu ihrer Rettung durchhalten wollen.", ["I:Remembrance","P:Envoy","P:Hunter","R:-1"]),
      o("Waffen – sie geben ihnen wenigstens eine Chance, falls die feindlichen Soldaten zurückkehren.", ["I:SelfMastery","P:Envoy","P:Scholar","R:-1"]),
      o("Wasser – das ist das Mindeste, aber es ist etwas.", ["I:Potential","P:Leader","P:Warrior","R:-1"]),
      o("Decken – sie halten sie warm und bequem, bis ihr mit Hilfe zurückkehrt.", ["I:Secrecy","P:Agent","P:Warrior","R:-1"]),
      o("Ein paar ausgewählte Werkzeuge, damit sie die Wagen reparieren können.", ["I:Tenacity","P:Leader","P:Scholar","R:-1"]),
      o("Nichts – ihr braucht alles, um in Sicherheit zu gelangen.", ["I:Justice","P:Agent","P:Hunter"])
    ]),
    {k:"h", x:"Charaktere ausrüsten"},
    {k:"ausr", id:"ausr"},
    b([
      "Haben die Charaktere entschieden, ob und was sie für die anderen Überlebenden zurücklassen, können sie sich ausrüsten. Mit der Tabelle „Verfügbare Ressourcen“ ermittelst du, wie viele gewöhnliche, ungewöhnliche und seltene Gegenstände verfügbar sind. Die geborgenen Gegenstände erzeugst du mit den Gegenstandstabellen.",
      "Hat die Gruppe an diesem Punkt zum Beispiel 9 Ressourcen angesammelt, würfelst du zehnmal auf der Tabelle „Gewöhnliche Gegenstände“, sechsmal auf „Ungewöhnliche Gegenstände“ und zweimal auf „Seltene Gegenstände“.",
      "Steht die Liste der geborgenen Gegenstände, besprechen die Spieler am besten, wer welches Stück bekommt. Es ist nicht beabsichtigt, dass jeder Charakter gleich viel Ausrüstung hat. Die Werte der Gegenstände stehen in Anhang A. (Die Kapitel 3 und 7 des Sturmlicht-Handbuch regeln Waffen- und Rüstungsexpertises; ignoriere diese Expertises, bis Der erste Schritt abgeschlossen ist.)",
      FS.EQ.res,
      {t:"h4", x:"Gewöhnliche Gegenstände"}, FS.EQ.gew,
      {t:"h4", x:"Ungewöhnliche Gegenstände"}, FS.EQ.unge,
      {t:"h4", x:"Seltene Gegenstände"}, FS.EQ.sel,
      {t:"h4", x:"Rüstung tragen"},
      "Legen Charaktere Rüstung an, erhalten sie womöglich einen Deflect-Wert (siehe „Einen Angriff ausführen“). Suche vorerst den Deflect-Wert der Rüstung in Anhang A und lass die Charaktere ihn eintragen.",
      {t:"band", h:150, x:["fs/ruestung"]},
      {t:"h4", x:"Marks"},
      "Zum Abschluss ihres Inventars würfelt jeder Spieler auf der Tabelle „Marks“, wie viele Marks er einzeln aus den Trümmern birgt.",
      {t:"tbl", head:["2W6","Anzahl Marks"], rows:[["2","0"],["3–5","2W6"],["6–8","4W8"],["9–11","3W12"],["12","4W20"]]},
      {t:"h4", x:"Währung auf Roschar"},
      "Die meisten Nationen Roschars nutzen Kugeln als Hauptwährung. Jede Kugel ist ein Edelstein in einer Glasperle, an einer Seite leicht abgeflacht, damit sie nicht davonrollt. Die Glasperlen sind stets gleich groß, doch Größe und Art des Edelsteins darin bestimmen den Wert. Die drei Edelsteingrößen heißen Chips, Marks und Brom. Der Einfachheit halber nutzt das Cosmere RPG Diamond Marks als Standardwährung bei Abenteuern auf Roschar. Mehr zu Kugeln steht in Kapitel 7 des Sturmlicht-Handbuch."
    ]),
    q("mk", "Marks (2W6 gewürfelt)", [
      o("2 · 0 Marks", []),
      o("3–5 · 2W6 Marks", [{m:"2W6"}]),
      o("6–8 · 4W8 Marks", [{m:"4W8"}]),
      o("9–11 · 3W12 Marks", [{m:"3W12"}]),
      o("12 · 4W20 Marks", [{m:"4W20"}])
    ]),

    {k:"h", x:"Ein Fremder am Weg"},
    vl("Ihr schultert eure Rucksäcke und klettert über Felsbrocken, während sich die rosa und violetten Ranken des Fingermoos in ihre Gehäuse zurückziehen, wenn ihr nach Halt sucht. Velin winkt euch aus der Schlucht zum Abschied. Gegen Mittag habt ihr die Karawane weit hinter euch gelassen.\n\nDer Tag zieht sich lang hin, während ihr durch die karge Landschaft wandert. Kleine Steinknospen – hartschalige Pflanzen – säumen die Wagenspur, und spielerische, durchscheinende Windsprengsel huschen zwischen wogenden Gräsern. Als am ersten Reisetag die Nacht hereinbricht, hört ihr einen Warnschrei, gefolgt von einem unheilvollen Trumpen.\n\nEin lockiger Mann in grauer Robe stolpert ins Blickfeld. Orangefarbene Schmerzsprengsel wie langfingrige Hände kriechen an ihm hinauf zu seinem Arm, den er an die Brust drückt. Als er eure Gruppe sieht, erhellt Hoffnung sein Gesicht. „Hilfe!“, ruft er und taumelt.\n\nHinter ihm preschen mehrere wilde Axthunde – sechsbeinige Kreaturen – mit erschreckender Geschwindigkeit heran."),
    {k:"npc", id:"taszo"},
    {k:"h", x:"Einen Kampf leiten"},
    b([
      "Diese Szene ist als einfache Einführung in den Kampf im Cosmere RPG angelegt. Es folgt eine zusammengefasste Erklärung. Die vollständige Beschreibung steht in Kapitel 10 des Sturmlicht-Handbuch. Der Abschnitt „Die Axthunde bekämpfen“ beschreibt den Aufbau dieses Kampfes.",
      {t:"band", h:200, x:["gal/sl-first-step/full/s032-stranger-running-combat-01"]},
      {t:"h4", x:"Kampfablauf"},
      "Das Cosmere RPG teilt die Kampfzeit in Runden. In jeder Runde hat jeder SC, Gegner und sonstige Teilnehmer einen Zug. Jede Runde erhalten alle Charaktere eine Reaktion und wählen einen schnellen oder langsamen Zug. Das bestimmt die Zahl ihrer Aktionen.",
      {t:"ul", x:[
        "**Schneller Zug.** Der Charakter handelt zügig, hat aber nur zwei Aktionen.",
        "**Langsamer Zug.** Der Charakter handelt nach allen schnellen Charakteren, hat aber drei Aktionen statt zwei.",
        "**Reaktionen.** Charaktere nutzen Reaktionen, um auf ein bestimmtes Ereignis auf dem Schlachtfeld, den Auslöser, zu antworten, meist im Zug eines anderen. Zu Kampfbeginn erhält jeder Charakter eine Reaktion, außer er ist Surprised; er kann sie vor seinem ersten Zug jederzeit nutzen. Jede Reaktion hält bis zum Beginn seines nächsten Zuges (oder bis er sie nutzt); zu Beginn jedes Zuges erhält er eine neue."
      ]},
      "Charaktere können jede Runde zwischen schnellem und langsamem Zug wechseln, und die Entscheidung muss nicht zu Rundenbeginn fallen. Ermutige die Spieler, sich abzustimmen. Jede Runde folgt dieser Reihenfolge:",
      {t:"ol", x:["Schnelle SC-Züge","Schnelle NSC-Züge","Langsame SC-Züge","Langsame NSC-Züge"]},
      "Hat jeder Charakter einen Zug genommen, endet die Runde und die nächste beginnt. Wiederhole das, bis der Kampf entschieden ist.",
      {t:"h4", x:"Aktionen"},
      "Jede Aktion kann pro Zug nur einmal genutzt werden, sofern nichts anderes steht. Für diesen ersten Kampf sind diese Aktionen empfohlen:",
      {t:"dl", x:[
        ["Disengage","Du trittst vorsichtig von einem Feind weg und deckst dich, damit er die Gelegenheit nicht für einen Angriff nutzt. Bewege dich 5 Fuß, ohne Reactive Strikes auszulösen."],
        ["Gain Advantage","Du setzt eine Fertigkeit ein, um dir die Oberhand über den Gegner zu verschaffen, etwa durch Taktik, Finten oder überlegene Kraft. Erkläre, wie, und lege dann eine Probe mit einer passenden Fertigkeit gegen die entsprechende Defense des Gegners ab (Physical, Cognitive oder Spiritual). Bei Erfolg erhältst du einen Advantage auf deine nächste Probe gegen diesen Gegner mit einer anderen Fertigkeit."],
        ["Move","Du bewegst dich bis zu deiner Movement rate. Du kannst Move mehrmals pro Zug nutzen."],
        ["Strike","Du greifst mit einem unbewaffneten Angriff oder einer geführten Waffe die Physical Defense eines Ziels an. Du kannst Strike mehrmals pro Zug nutzen, doch jeder Angriff muss eine andere Hand verwenden. Für einen Angriff mit der Nebenhand musst du 2 Focus ausgeben."],
        ["Use a Skill","Du setzt eine Fertigkeit ein, um knifflige Aufgaben auf dem Schlachtfeld zu erledigen: eine Perception-Probe, um die Umgebung abzusuchen, eine Stealth-Probe, um dich zu verstecken, oder eine Intimidation-Probe, um einen Gegner zu erschrecken. Diese Aktion deckt viele kreative Vorhaben ab."]
      ]},
      {t:"h4", x:"Reaktionen"},
      "Charaktere können außerdem Reaktionen nutzen. Empfohlen sind diese:",
      {t:"dl", x:[
        ["Dodge","Bevor ein Gegner dich mit einem Angriff anvisiert, kannst du diese Reaktion nutzen und 1 Focus ausgeben, um seiner Angriffsprobe einen Disadvantage hinzuzufügen."],
        ["Reactive Strike","Verlässt ein Gegner freiwillig deine Reichweite, kannst du diese Reaktion nutzen und 1 Focus ausgeben, um einen Nahkampf-Waffenangriff gegen die Physical Defense des Gegners auszuführen."]
      ]},
      {t:"h4", x:"Freie Aktionen"},
      "Freie Aktionen folgen denselben Regeln wie andere Aktionen, verbrauchen aber keine deiner verfügbaren Aktionen. Solange keine Bedingung oder kein Effekt dich am Handeln hindert, kannst du in deinem Zug beliebig viele verschiedene freie Aktionen nutzen.",
      "Die vollständige Liste der gängigen Aktionen und Reaktionen umfasst außerdem Aid, Avoid Danger, Banter, Brace, Drop, Grapple, Interact, Ready, Recover und Shove. Für fortgeschrittenes Spiel siehe den Abschnitt „Aktionen und Reaktionen“ in Kapitel 10 des Sturmlicht-Handbuch.",
      {t:"h4", x:"Advantage und Disadvantage"},
      "Manchmal werden Proben durch positive oder negative Umstände verändert, etwa durch die Aktion Gain Advantage.",
      {t:"ul", x:[
        "**Advantage.** Für jeden Advantage, der die Probe betrifft, wählst du einen Würfel, den du gleich würfelst – den W20, den Plot-Würfel, einen Schadenswürfel oder einen anderen. Würfle jeden gewählten Würfel zweimal und behalte eines der beiden Ergebnisse; das andere verfällt ohne Wirkung.",
        "**Disadvantage.** Für jeden Disadvantage, der die Probe betrifft, wählt der SL einen Würfel, den du gleich würfelst. Würfle den vom SL gewählten Würfel zweimal, und der SL behält eines der beiden Ergebnisse; das andere verfällt ohne Wirkung."
      ]},
      "Du kannst jeden Würfel pro Probe nur einmal wählen. Hast du zwei Advantages oder Disadvantages, musst du Kopien zweier verschiedener Würfel werfen, nicht drei desselben. Wirken auf eine Probe Advantages und Disadvantages zugleich, heben sie sich eins zu eins auf.",
      {t:"h4", x:"Einen Angriff ausführen"},
      "In diesem Kampf führen die meisten Charaktere Angriffe mit der Aktion Strike aus. Alle Angriffe folgen diesen Schritten, sofern nichts anderes steht:",
      {t:"ol", x:["Wähle dein Ziel.","Würfle die Angriffsprobe und die Schadenswürfel.","Löse den Schaden auf."]},
      {t:"ul", x:[
        "**Ziel wählen.** Jede Waffe hat eine feste Reichweite. Bei einem Nahkampfangriff muss das Ziel in deiner Reichweite sein, bei einem Fernangriff irgendwo innerhalb der angegebenen Distanz.",
        "**Angriffsprobe und Schadenswürfel würfeln.** Lege eine Fertigkeitsprobe gegen die angegebene Defense des Ziels ab. Bei Strike zielst du auf die Physical Defense und nutzt je nach Waffe meist Light Weaponry oder Heavy Weaponry (siehe Anhang A). Würfle bei der Probe zugleich die im Angriff angegebenen Schadenswürfel.",
        "**Schaden auflösen.** Das Probenergebnis bestimmt den Schaden am Ziel. Hat das Ziel einen Deflect-Wert, senke den Gesamtschaden um diese Zahl und füge den Rest der Health zu."
      ]},
      {t:"ul", x:[
        "**Miss.** Misslingt die Probe, verfehlst du das Ziel und richtest keinen Schaden an. (Du kannst dich dann aber entscheiden, das Ziel zu streifen.)",
        "**Graze.** Verfehlst du ein oder mehrere Ziele, kannst du pro Ziel deiner Wahl 1 Focus ausgeben, um es stattdessen zu streifen. Dann richtest du Schaden in Höhe der Summe der Schadenswürfel an.",
        "**Hit.** Gelingt die Probe, triffst du das Ziel. Du richtest Schaden in Höhe der Schadenswürfel plus deines Modifikators der genutzten Fertigkeit an.",
        "**Critical Hit.** Triffst du mit einem Angriff, kannst du eine Schwachstelle finden, indem du eine Opportunity ausgibst und den Treffer zum kritischen Treffer machst. Das maximiert das Ergebnis deiner Schadenswürfel gegen alle Ziele des Angriffs: Behandle alle Schadenswürfel, als hätten sie ihre höchste Zahl gewürfelt."
      ]},
      {t:"h4", x:"Deflect-Wert"},
      "Beachte: Deflect gilt nur für die Schadensarten Energie, Wucht und Schneiden (siehe „Deflect“ in Kapitel 3 des Sturmlicht-Handbuch). Für Der erste Schritt gilt: Charaktere und NSC, deren Health auf 0 fällt, werden bewusstlos.",
      {t:"h4", x:"Opportunities und Complications"},
      "Denk daran: Opportunities und Complications treten auf, wenn sie auf dem Plot-Würfel erscheinen oder Charaktere mit dem W20 eine natürliche 20 oder 1 würfeln.",
      {t:"h4", x:"Gegner"},
      "Werteblöcke von Gegnern enthalten Fähigkeiten und Werte. Eine vollständige Beschreibung jedes Teils steht im Abschnitt „Gegner verwenden“ in Kapitel 13 des Sturmlicht-Handbuch.",
      {t:"gegner", id:"axehound", n:"Axthund", tier:1, rolle:"Minion", typ:"Kleines Tier",
        att:{str:2,spd:2,int:0,wil:0,awa:3,pre:0}, def:{phy:14,cog:10,spi:13},
        hp:"12 (9–15)", focus:2, inv:0, move:"40 Fuß", senses:"40 Fuß (Geruch)",
        fk:{k:"Agility +4, Athletics +4, Stealth +3", s:"Perception +5, Survival +4"}, lang:"keine",
        merk:[
          ["Geschärfte Sinne","Der Axthund erhält einen Advantage auf Proben ohne Angriff, die auf Geruch beruhen."],
          ["Minion","Die Angriffe des Axthunds können nicht kritisch treffen, und er ist sofort besiegt, wenn er eine Verletzung erleidet."]
        ],
        akt:[
          ["Strike: Biss","A1","Angriff +4, Reichweite 5 Fuß, ein Ziel. **Graze:** 2 (1W4) Schneiden-Schaden. **Hit:** 6 (1W4 + 4) Schneiden-Schaden, und ist das Ziel Medium oder kleiner, kann der Axthund 1 Focus ausgeben, um es Prone zu werfen und sich dann bis zu 10 Fuß zu bewegen, während er das Ziel hinter sich herschleift."],
          ["Rudelinstinkt","FREI","Befindet sich der Axthund im Umkreis von 5 Fuß um einen Verbündeten, kann er die Aktion Gain Advantage als freie Aktion nutzen."],
          ["Auf der Jagd","REAKT","Nachdem ein Feind im Umkreis von 30 Fuß um den Axthund Prone wird, bewegt sich der Axthund bis zu 15 Fuß auf ihn zu."]
        ]}
    ]),
    {k:"h", x:"Die Axthunde bekämpfen"},
    b([
      "Es gibt so viele Axthunde wie Charaktere. Der Einfachheit halber hat Taszo keinen Werteblock: Er nimmt nur schnelle Züge und versucht zu fliehen. Die Axthunde greifen nur die SC an.",
      "Spielst du mit Gitterplan und Miniaturen, stell sie jetzt auf; eine ganzseitige Kopie der Karte steht am Ende des Abenteuers. Platziere Taszo und die Axthunde in der Nordostecke der Karte. Die SC wählen ihre Positionen im Südwesten. Werden die Axthunde konfrontiert, lassen sie Taszo stehen und stürmen auf die Charaktere zu.",
      {t:"h4", x:"Zustände Slowed und Prone"},
      "Solange du Slowed bist, ist deine Movement rate halbiert. Solange du Prone bist, liegst du flach am Boden. Dann bist du auch Slowed, und Nahkampfangriffe gegen dich erhalten einen Advantage. Du kannst dich als Aktion aufrichten und den Zustand beenden. Danach ist deine Movement rate bis zum Beginn deines nächsten Zuges um 5 gesenkt.",
      {t:"h4", x:"Schlachtfeldeffekte"},
      "Während des Kampfes mit den Axthunden ist dieser Effekt aktiv:",
      "**Scheue Räuber.** Werden die Axthunde von lauten Geräuschen aufgeschreckt oder von fähiger Beute eingeschüchtert, überdenken sie ihren Angriff. Gib diese Information weiter, wenn ein SC eine Opportunity erhält oder mit Use a Skill eine Lore-, Survival- oder Insight-Probe gegen SG 8 besteht.",
      "Ein Charakter kann mit Use a Skill versuchen, die Axthunde einzuschüchtern oder zu verscheuchen; dann bitte den Spieler zu beschreiben, wie. Der SG der Probe entspricht der jeweils relevantesten Defense des Axthunds. Will ein Charakter die Kreaturen zum Beispiel anschreien, würfelt er Intimidation gegen die Cognitive Defense des Axthunds. Will er den Laut eines größeren Raubtiers nachahmen, würfelt er Deception gegen die Spiritual Defense.",
      {t:"h4", x:"Den Einsatz erhöhen"},
      "Als SL entscheidest du, wann du bei einer Fertigkeitsprobe den Einsatz erhöhst, sodass der Spieler den Plot-Würfel einbezieht und die Probe als wichtig für die Geschichte markiert ist. Das sagt nichts darüber, wie schwer eine Probe ist – dafür gibt es Advantages und Disadvantages. Den Einsatz zu erhöhen ist ein Werkzeug, um dynamische, spannende und unvorhersehbare Momente zu schaffen."
    ]),
    {k:"h", x:"Nachspiel"},
    p("Der Kampf endet mit einem Sieg am Ende der zweiten Runde oder wenn die Hälfte oder mehr der Axthunde auf 0 Health fällt. Bei Erfolg sehen die überlebenden Axthunde, dass sie unterlegen sind, und fliehen in die Dunkelheit. Sonst endet der Kampf mit einer Niederlage, wenn die Hälfte oder mehr der SC auf 0 Health fällt."),
    q("kampf", "Wie endet der Kampf?", [
      o("Sieg: Die Axthunde fliehen.", [], [], "Lies danach den Text „Nach beiden Ausgängen“."),
      o("Niederlage: Taszo vertreibt die Axthunde.", [], [
        vl("Trotz eurer Bemühungen werdet ihr von den Axthunden zurückgeschlagen. Die Kreaturen wenden sich ihrer ursprünglichen Beute zu und umzingeln den Schin. Mit einem Ausbruch panischer Energie springt der Mann auf, schreit und wedelt wild mit seinem unverletzten Arm. Die Axthunde stocken, und dann – wachsam wegen der neuen Energie ihrer Beute – ziehen sie sich in die Dunkelheit zurück, um eine leichtere Mahlzeit zu suchen. Nach einem Augenblick sinkt der Mann schwer atmend auf die Knie.\n\n„Mir ist klar, dass das eine große, große Zumutung ist“, sagt er ernsthaft, „aber diese Lande bergen solche Gefahren.“ Seine Augen treffen eure, und seine Stimme wird leiser. „Meine gefallenen Brüder und ich waren auf einer Reise von größter Bedeutung zu den Zerbrochenen Ebenen. Ich bin verpflichtet, diese Aufgabe zu vollenden, was ich nicht kann, wenn mich Axthunde fressen. Ich habe Marks. Ich würde euch gern als Leibwächter anheuern.“")
      ])
    ]),
    p("Nach beiden Ausgängen lies weiter: Willst du die Geschichte mit dem Abenteuer Stonewalkers verbinden, geh weiter zum Abschnitt „Das Abenteuer Stonewalkers“. Sonst siehe „Abenteueraufhänger“."),
    vl("Nach einigen Augenblicken sieht der lockige Mann zu euch und hält seinen Arm behutsam.\n\n„Ich bin euch für euer Eingreifen dankbar“, sagt er in stark akzentuiertem Alethi. „Ihr habt meinen Dank. Bitte nennt mich Taszo.“"),
    b([{t:"box", h:"Schin Stone Shamans", b:["In Schinovar, einer weit westlich gelegenen, isolationistischen Nation, überwacht eine Gruppe namens Stone Shamans (oder Shamanate) Gesetze, Kultur und Religion."]}]),
    q("nach", "Wie geht es weiter?", [
      o("Das Abenteuer Stonewalkers", [{g:"Mit Taszo reisen oder ihm helfen"}], [
        p("Taszo erzählt den Charakteren, dass er und seine Gefährten, eine Gruppe Stone Shamans aus Schinovar, vor einigen Tagen auf der Straße von Assassinen angegriffen wurden. Nun ist er allein. Er schließt mit den Worten:"),
        vl("„Ich bitte euch, mich auf dem Weg zu begleiten.“"),
        p("Nehmen die Charaktere Taszos Angebot an, reisen sie mit ihm im Abenteuer Stonewalkers auf der Suche nach Talns Ehrenklinge. Jeder Charakter muss ein Ziel haben, das mit der Reise mit Taszo oder der Hilfe für ihn zusammenhängt und seine Verbindung zu Taszos Geschichte darstellt. Siehe „Abenteuerziele“ in der Einführung zu Stonewalkers. Passe Ziele nach Bedarf an deine Geschichte in Der erste Schritt an. Danach geht es mit dem Abschnitt „Abschluss“ weiter.")
      ]),
      o("Ein eigenes Abenteuer", [], [
        p("Wollen deine Spieler Stonewalkers nicht spielen und haben die Charaktere den Kampf gewonnen, dankt Taszo ihnen für die Hilfe und gibt der Gruppe alle Marks, die er entbehren kann."),
        q("nach2", "Haben die Charaktere den Kampf gewonnen?", [o("Ja", [{m:"10 Marks"}]), o("Nein", [])]),
        p("Taszo lässt sich als Auftraggeber für eigene Abenteuer oder schlicht als freundlicher NSC nutzen. Für weitere Abenteueraufhänger:"),
        {k:"b", b:[{t:"ul", x:["Den Kholins von Hellherrin Ralanats Verrat berichten.","Den mörderischen Splitterträger vor Gericht bringen.","Herausfinden, warum die Thanadal-Truppen angriffen."]}]},
        p("Die Spieler können ein passendes Ziel für ihre Charaktere wählen, möglicherweise aus den obigen Punkten.")
      ])
    ]),

    {k:"h", x:"Abschluss"},
    p("Das Abenteuer ist vorbei! Nachdem sie den Hinterhalt überlebt, die Überlebenden gesammelt und Kontakt zu Taszo-son-Clutio aufgenommen haben, haben die Charaktere Der erste Schritt abgeschlossen. Zähle die Ergebnisse aus den Entscheidungen jedes Spielers zusammen und enthülle dann reihum, welchem heroischen Pfad und welchem Strahlenden-Pfad die Handlungen des Charakters entsprechen. Die Spieler können Anhang B lesen, um die Grundlagen ihres Pfades kennenzulernen. Die Auswertung findest du im Reiter „Tracking-Bogen“."),
    b([{t:"h4", x:"Pfade und Talente"},
      "Zum Abschluss dieses Schritts nutze Kapitel 4 im Sturmlicht-Handbuch, das alle heroischen Pfade vollständig beschreibt. Jeder Pfad besteht aus einem Talentbaum und einer Startfertigkeit. Talente verleihen einen Vorteil oder eine neue Fähigkeit.",
      "Jeder Spieler wählt einen heroischen Pfad als Startpfad (den empfohlenen oder einen anderen). Der gewählte Pfad hat ein Schlüsseltalent, das der Spieler auf seinen Charakterbogen setzt. Der Charakter erhält außerdem 1 Rang in der Startfertigkeit des Pfades. Mehr zu Pfaden und Schlüsseltalenten steht in Anhang B."]),
    q("pfad", "Startpfad", FS.PATHS.map(function(P){ return o(P[0] + " · " + P[2], ["S:" + P[2] + ":1", {z:"Startpfad " + P[0] + " (Schlüsseltalent: " + P[3].split(":")[0] + ")"}]); })),
    b([{t:"h4", x:"Talente der Abstammung"},
      "Hat der Charakter den Startpfad gewählt, hängt der nächste Schritt von seiner Abstammung ab. Bei menschlicher Abstammung wählen die Spieler ein weiteres Talent. Es kann aus demselben heroischen Pfad stammen, oder sie beginnen einen zweiten heroischen Pfad aus Kapitel 4 des Sturmlicht-Handbuch. (Charaktere, die einen zweiten Pfad beginnen, erhalten keine zusätzliche Startfertigkeit aus diesem Pfad.)",
      "Spielt jemand einen Sänger, erhält er stattdessen das Talent Change Form (Sänger-Schlüssel) samt einem damit verbundenen Bonustalent. Siehe Kapitel 2 des Sturmlicht-Handbuch.",
      {t:"h4", x:"Strahlenden-Pfade"},
      "Strahlenden-Pfade werden auf Stufe 2 freigeschaltet. Zu wissen, mit welchem Strahlenden-Orden sich ein Charakter identifiziert, kann dem Spieler im Rollenspiel helfen, eine Bindung zu einem passenden Sprengsel aufzubauen. Siehe „Ein Sprengsel anziehen“ in Kapitel 5 des Sturmlicht-Handbuch.",
      {t:"box", h:"Mechanik-Haltepunkt 4", b:[
        "Kein Attribut darf bei der Charaktererschaffung über 3 liegen. Liegt eines darüber, senken die Spieler es auf 3.",
        "Jeder SC soll genau 12 Attributpunkte haben.",
        "Jeder SC soll zwei kulturelle Expertises plus eine zusätzliche Expertise pro Punkt Intellect haben (Beispiele in Anhang C).",
        "Jeder SC soll 5 Fertigkeitsränge haben, keine Fertigkeit mehr als 2 Ränge, und ein Rang muss in der Startfertigkeit seines heroischen Pfades liegen.",
        "Mehrere Charakterwerte eintragen (siehe Kapitel 3 des Sturmlicht-Handbuch): Recovery die 1W4 (Willpower 0), 1W6 (Willpower 1–2), 1W8 (Willpower 3) · Reichweite der Sinne 5 Fuß (Awareness 0), 10 Fuß (Awareness 1–2), 20 Fuß (Awareness 3) · Tragkraft 100 lb. (Strength 0), 200 lb. (Strength 1–2), 500 lb. (Strength 3). Ausführliche Erklärungen zu Recovery die, Sinnen und Tragkraft stehen in Kapitel 3 des Sturmlicht-Handbuch."
      ]},
      {t:"h4", x:"Ziel und Hindernis"},
      "Zum Schluss legen die Spieler im Rückblick auf die Ereignisse von Der erste Schritt Ziel (purpose) und Hindernis (obstacle) ihres Charakters fest. Das Ziel eines Charakters ist, was ihn antreibt, was ihn ausmacht und was ihn zu den hohen Zielen der kommenden Abenteuer inspiriert. Sein Hindernis ist dagegen ein Makel, der seinem Ziel im Weg steht. Das kann Stolz, Impulsivität, Habgier oder alles andere sein, was ihn daran hindert, sein volles Potenzial zu entfalten. Mehr Hilfe zu beidem steht in Kapitel 8 des Sturmlicht-Handbuch.",
      {t:"h4", x:"Nächste Schritte"},
      "Jeder Spieler sollte nun einen vollständigen Cosmere-RPG-Charakter der Stufe 1 haben. Ist ein Spieler mit seinem Charakter unzufrieden, lass ihn ihn ändern. Oder lass ihn mit seinem besseren Spielverständnis den regulären Erschaffungsprozess durchlaufen. Wie es auch ausgeht: Wir hoffen, deine Spieler hatten Freude an Der erste Schritt und sind bereit für epische Abenteuer in der Welt von Roschar.",
      "Denk daran: Die Reise zählt mehr als das Ziel."
    ])
  ],
  npcs: {
    velin: {n:"Velin", img:"", merk:"Weise, nüchtern, großzügig.", ziel:"Die Überlebenden der Karawane in Sicherheit bringen und berichten, was geschah.", aus:"Velin (VEH-lin; er/ihm) ist ein Alethi-Mensch mit wettergegerbter Haut, ergrauendem Haar und stechend grünen Augen. Als altgedienter Veteran vieler Reisen über die Zerbrochenen Ebenen trägt er den knielangen Mantel, den er als Soldat im Kholin-Heer erhielt.",
      b:["Velin ist ein Hellaugen des achten Dahn im Ruhestand des Militärdienstes. Er ist ein überzeugter Verteidiger der Chulle, Wagen und Reisenden, denen er dient. Trotz seines rauen Äußeren ist er in der Karawane sehr beliebt."]},
    taszo: {n:"Taszo-son-Clutio", img:"fs/taszo", merk:"Pflichtbewusst, einfühlsam, wissbegierig.", ziel:"Roschar schützen, indem er Talns Ehrenklinge nach Schinovar bringt.", aus:"Taszo („TAH-zo“; er/ihm) ist ein Schin-Mensch Anfang dreißig. Er ist klein – selbst für Schin-Verhältnisse –, mit blassrosa Haut, runden dunkelblauen Augen und einem Schopf lockigen, staubblonden Haars. Derzeit hat er einen gebrochenen Arm.",
      b:["Taszo ist mitfühlend, manchmal zu seinem eigenen Nachteil. Er will den SC – und jedem anderen – nützlich sein, auch wenn ihn sein gebrochener Arm behindert. Taszo ist außerdem neugierig, besonders auf Menschen und ihr Leben."]}
  }
});
})();
