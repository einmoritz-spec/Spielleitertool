/* Mistborn: Legacy – Anhang D: Handouts, Teil 1 (S. 243–249) */
(function(){
var G = "gal/mb-legacy/ico-l-d-";
COS.kap("mb", {
  id: "legacy-14", buch: "mb-legacy", en: "Appendix D: Handouts", de: "Handouts", p: 243,
  abschnitte: [
  { id: "briefe", t: "Briefe aus Kapitel 1", p: 243, ico: G + "briefe", b: [
    "Dieser Anhang listet alle wichtigen Handouts für die Spieler aus dem Abenteuer, in der Reihenfolge, in der sie auftauchen.",
    {t:"raster", sp:3, x:[
      {t:"brief", art:"anz", k:"Kapitel 1", n:"Vadileks Brief 1", x:"Die Ewigkeit wartet. Die Aufstiegszeremonie beginnt bei Einbruch der Nacht. Nur die Würdigen werden überstehen, was folgt; das Feuer offenbart die Reinheit des Erzes.", sig:"— V."},
      {t:"brief", k:"Kapitel 1", n:"Vadileks Brief 2", x:"Engeanthe,\nich bedauere unsere letzten Worte zutiefst. Was ich von dir verlangte, hielt ich für notwendig. Ich verstand nicht, was ich wirklich verlangte – jetzt kenne ich die vollen Kosten. Dir gebührt eine Entschuldigung und eine Erklärung. Erlaube mir, es wieder gutzumachen. Kehre zu Velstane’s zurück. Wisse, dass du würdig bist und hier immer ein Platz für dich sein wird.", sig:"— V."},
      {t:"brief", k:"Kapitel 1", n:"Enges Brief", x:"Ich erledige kurz etwas Persönliches, bin aber vor Einbruch der Nacht zurück – mit Spirituosen für die Fahrt! Nutzt den Tag zum Entspannen und Ausruhen. Ihr habt es alle verdient. Auf noch viele Aufträge – mit der besten verdammten Crew, die ich mir wünschen konnte!", sig:"— Enge"}
    ]}
  ]},
  { id: "tagebuch", t: "Vadileks Tagebuch", p: 244, ico: G + "tagebuch", b: [
    {t:"raster", sp:2, x:[
      {t:"brief", k:"Kapitel 1", n:"Vadileks Tagebuch", u:"Eintrag 47", x:"Die Stachel singen lauter. Dennoch halte ich die Linie.\n\nBesinnung, Opfer, Edelmut. Das fehlte dem Obersten Herrscher – und das werde ich vollenden.\n\nDie Vergoldeten Wenigen sind nicht bereit. Die Mitternachtsprüfungen machen das deutlich. Delina maskiert Ehrgeiz als Loyalität, doch ich sehe den Hunger in ihren Augen. Engeanthe verweigert sich mir … und vielleicht ist das ihre Stärke. Willig oder nicht, sie ist unser Weg nach vorn.\n\nMein Opfer wird unsere große Zukunft in Gang setzen. Meine erwählte Erbin wird aufsteigen. Und sollte ich am Ende straucheln, sind meine Vorkehrungen getroffen, den Aufstieg eines würdigen Nachfolgers für das Reich zu sichern.\n\nDas Vermächtnis wird fortbestehen."},
      {t:"brief", k:"Kapitel 1", n:"Brief an Idren", x:"Idren,\ndu musst Vadileks Launen und seinem verdammten System nicht zustimmen. Er weiß vieles, aber er kann den Wert eines Menschen weder messen noch beurteilen. Du musst nicht „die Welt neu erschaffen“ oder „geschmiedet“ werden. Verlass Urteau. Es macht dich weder zur Schande noch zum Versager, das Überleben zu wählen. Komm nach Hause.", sig:"– Dein Vater"}
    ]}
  ]},
  { id: "einladung", t: "Balleinladung", p: 245, ico: G + "einladung", b: [
    {t:"brief", k:"Kapitel 2", n:"Balleinladung", x:"Liebste Engeanthe (und Freunde),\n\nihr seid herzlich zu einem geheimen Maskenball auf dem Anwesen Seeris in Fellise eingeladen (Einzelheiten anbei). Ich freue mich darauf, eure Gesellschaft bei der exklusivsten und heimlichsten Veranstaltung der Saison zu genießen.\n\nLegt diese Einladung vor, um Einlass zu erhalten. Eure gesamte Gruppe ist willkommen, ungeachtet von Rang oder Stand. Es gibt keine Kleiderordnung, passend zu unserer neuen Ära – aber kommt bitte mit einer Maske.\n\nBringt unbedingt das Kuriosum mit, das ihr aus Urteau geholt habt. Erwartet meinen Ruf nach dem Ende des zweiten Tanzes, und eure Belohnung wird so stattlich sein wie ich, wenn nicht stattlicher!\n\nEure äußerste Diskretion wird geschätzt, um unerwünschte Aufmerksamkeit zu vermeiden.\n\nMit großer Zuneigung,",
     sig:"— Lord Guiverre Seeris\n\nP. S.: Ein kleiner Nebelgeist hat mir zugeflüstert, ihr hättet womöglich ein unerwünschtes Problem aus Urteau mitgebracht. Falls ja, habe ich vielleicht einige Einsichten, die ihr bedenken solltet."}
  ]},
  { id: "gewoelbe", t: "Karte des Ewigkeitsgewölbes", p: 246, ico: G + "gewoelbe", b: [
    {t:"plan", src:"mb/legacy-karte-d-gewoelbe"}
  ]},
  { id: "fallen", t: "Gewölbefallen", p: 247, ico: G + "fallen", b: [
    "Die Tabellen der Gewölbefallen und Fallenverbesserungen listen auf, was ihr in eurem Gewölbe bauen könnt. Jeder Eintrag hat diese Attribute:",
    {t:"dl", x:[
      ["Voraussetzung","Anforderungen an den Bau. Pläne werden nicht verbraucht (anders als Arbeitskraft und Material): Mit Pläne 2 könnt ihr alles bauen, das „Pläne 2“ oder weniger verlangt. Bei Verbesserungen gehören die Fallen, die sie verbessern, zu den Voraussetzungen."],
      ["Material","Die Zahl der Materialpunkte, die von eurem Material abgezogen werden. Material wird beim Versuch verbraucht (egal ob Erfolg oder Misserfolg)."],
      ["SG","Das Probenergebnis, das zum erfolgreichen Bau nötig ist. Durch Einsatz von Arbeitskraft sinkt er."],
      ["Wirkung","Was die Falle bewirkt."],
      ["Größe","Der Platz, den die Falle auf der Karte einnimmt, in Fuß und Rasterfeldern. Die Größen sind ungefähre Vorschläge."]
    ]},
    "Grundfallen können beliebig oft gebaut werden, solange ihr das Material habt. Jede Verbesserung (etwa Säurebeschichtung) kann aber nur einmal zu einer Falle hinzugefügt werden.",
    {t:"tbl", w:1, h:"Gewölbefallen", head:["Falle","Voraussetzung","Material","SG","Wirkung","Größe"], rows:[
      ["Säurebecken","Pläne 4","3","19","Wer den Boden betritt, lässt ihn zu einem großen Säurebecken aufklappen. Schadet auch Kandra.","15×15 Fuß (3×3) oder 20×20 Fuß (4×4)"],
      ["Attrappe","Pläne 2","1","16*","Sieht aus wie die echte Hülle des Stachels; lenkt Eindringlinge ab und hält sie auf.","5×10 Fuß (1×2)"],
      ["Fallgrube","Pläne 1","1","17","Grube voller tödlicher Spieße, getarnt mit Schutt; schadet und verlangsamt.","10×10 Fuß (2×2)"],
      ["Rollender Felsbrocken","Pläne 3","2","16","Ein Felsbrocken fällt von der Decke und rollt den Gang entlang; die Richtung wird beim Platzieren festgelegt.","10×10 Fuß (2×2)"],
      ["Spießfalle","—","1","15","Spieße schießen aus Boden oder Decke und verletzen einen Eindringling.","10×10 Fuß (2×2)"],
      ["Schwingende Äxte","Pläne 3","2","18","Metallene Äxte schwingen durch den Raum hin und her.","10×25 Fuß (2×5) oder 15×25 Fuß (3×5)"],
      ["Wandpfeile","Pläne 1","1","15","Pfeile schießen aus den Wänden.","5×15 Fuß (1×3)"]]},
    "* Ein echter hämalurgischer Stachel im Bau der Attrappe gibt Vorteil auf die Bauprobe.",
    {t:"tbl", w:1, h:"Fallenverbesserungen", head:["Verbesserung","Voraussetzung","Material","SG","Wirkung"], rows:[
      ["Säurebeschichtung","Spießfalle oder Wandpfeile; Pläne 2","1","17","Spieße oder Pfeile mit dauerhafter Säure: mehr Schaden, schadet auch Kandra."],
      ["Verstärkt","Beliebige Falle; Pläne 1","1","13","Robuster, übersteht die Zeit."],
      ["Gut versteckt","Beliebige Falle; Pläne 1","1","14","Besser verborgen und damit wirksamer."]]},
    {t:"h4", x:"Eine bessere Idee?"},
    "Vielleicht habt ihr Ideen für weitere Bauteile im Gewölbe. Arbeitet mit eurer SL zusammen und nutzt die Attribute eines ähnlichen Bauteils dieser Liste, um die Werte des neuen Bauteils festzulegen."
  ]},
  { id: "nebaal", t: "NeBaals Brief", p: 248, ico: G + "nebaal", b: [
    {t:"brief", k:"Kapitel 4", n:"NeBaals Brief", x:"Wenn ihr das lest, bin ich fort. Nach allem, was ihr getan habt, um mir zu helfen, verdient ihr eine Erklärung.\n\nMein wahrer Name ist NeBaal. Ich bin ein Kandra, und mein Vertrag bestand mit Vadilek. Er folterte Tausende Menschen und ließ sie dann sterben, doch ich war gebunden, ihm zu dienen. Also tat ich es. Mir wurde aufgetragen, über seine Nichte zu wachen. So hatte ich die Ehre, Enge zu kennen – und euch alle.\n\nVadilek tat eines richtig: Er erkannte Enges Potenzial. Doch das Einzige, was sie mit ihrem Onkel teilte, war ihre Leidenschaft. Sie war gut. Ich sah sie aufwachsen. Und als Vadilek sie wieder anlockte, sah ich, wie Delina sie tötete. Ich trauerte um Enge, und dann wurde ich sie.\n\nIch verstehe, wenn ihr euch verraten fühlt. Ich habe euch getäuscht, doch ihr habt mir ein Geschenk gemacht. In den vergangenen Monaten durfte ich die Welt durch Enges Augen sehen. Ich sah, wie sehr ihr sie alle geliebt habt, und fühlte, wie sehr sie euch alle liebte. Wie sehr wir euch liebten. Es tut mir nur leid, dass ich euch die Wahrheit nicht früher gesagt habe.\n\nVorerst ist der Stachel sicher – doch wenn man so lange lebt wie ich, begreift man, wie ungewiss unsere Zukunft wirklich ist. Ich bin nicht wirklich euer Boss und habe kein Recht zu fragen, doch ein letzter Schmuggelauftrag wartet auf diese Crew. Ich habe eine Karte angefertigt, die auf den Ort des Gewölbes weist, damit wir den Stachel für die Zukunft sichern können … egal, was mit mir oder euch geschieht. Ich habe die Karte in zwei Teile geteilt und mit vertrauenswürdigen Kontakten in Tresting dafür gesorgt, dass diese Teile von sehr verschiedenen Gruppen von Menschen sicher verwahrt werden.\n\nIch hoffe, dass die gesamte Menschheit – nicht nur ein Einzelner – entscheidet, wie die Geschichte des Ewigkeitsstachels endet. Doch zuerst müssen wir die Kartenteile sicher aus der Stadt schmuggeln, außerhalb der Reichweite der Vergoldeten Wenigen und derer, die Luthadel belagern.\n\nIch wünschte, ich müsste das nicht von euch verlangen. Der Auftrag wird unglaublich schwierig, durch die Belagerung tödlich, und ihr könntet dabei sterben. Aber ich vertraue euch – so wie Enge euch vertraute. Vadilek war ihr Blut, doch ihr wart ihre Familie. Und diese Karte ist meine letzte, beste Hoffnung.\n\nVielleicht lernt die Menschheit eines Tages dazu. Vielleicht wird die Zukunft freundlicher. In einer Welt ohne die Vergoldeten Wenigen könnte der Stachel für Gutes genutzt werden. Oder vielleicht wächst das Wissen um die Metallkünste, bis jemand den Stachel endlich zerstören kann. So oder so muss die Karte überleben, um die Zukunft des Stachels – und die Zukunft der Welt – zu sichern.\n\nBitte trefft diese Entscheidung nicht leichtfertig. Denkt eine Nacht darüber nach. Abzulehnen ist sicher die sicherere Wahl. Wenn ihr euch aber zur Hilfe entscheidet, ruht heute Nacht gut und brecht vor der Morgendämmerung auf.\n\nIch lasse euch ein paar letzte Geschenke da. Ich hoffe, ihr nehmt sie an und tragt die Karte in Sicherheit. Ich hoffe, ihr überlebt und verdient euch die Chance, eure Lasten abzulegen – so wie ich meine vielleicht endlich abgelegt habe. Ich mag fort sein, doch für alles, was ihr getan, für alles, was ihr gegeben habt, und dafür, dass ihr Enge eine wahre Familie gegeben habt – ich liebe euch. Immer.", sig:"In ewiger Dankbarkeit, euer\nNeBaal"}
  ]},
  { id: "vermaechtnis", t: "Mein Vermächtnis", p: 249, ico: G + "vermaechtnis", b: [
    {t:"brief", art:"form", k:"Kapitel 4", n:"Mein Vermächtnis", x:"Name des Spielers:\nName des Charakters:\nVermächtnis:\n\nWas soll das Vermächtnis deines Charakters sein? Wie soll man sich an ihn erinnern?\n\nErscheint dein Charakter im Morgengrauen, um NeBaals Auftrag anzunehmen, obwohl er dabei sterben könnte?\n❍ JA, ich nehme den Auftrag an\n❍ NEIN, ich lehne den Auftrag ab\n\nDatum, Uhrzeit und Art des Todes:"}
  ]}
  ]
});
})();
