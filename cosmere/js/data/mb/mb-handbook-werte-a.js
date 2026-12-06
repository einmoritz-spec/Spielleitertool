COS.kap("mb", {
  id: "werte",
  buch: "mb-handbook",
  en: "Character Statistics",
  de: "Werte",
  p: 49,
  abschnitte: [
    { id: "ueber", t: "Über deine Werte", p: 49, b: [
      {t:"bild", src:"mb/werte-auftakt", r:"v auftakt", x:""},
      "Worin ist dein Charakter besonders gut? Ist er charmant und schlagfertig oder still und zurückhaltend? Flink und geschickt oder mit zwei linken Füßen? Hat er einen eisernen Willen, oder gibt er schnell nach, um Streit zu vermeiden? Ist er eine Quelle der Weisheit oder so leichtfertig wie der Held eines Groschenblatts?",
      "Diese Eigenschaften – und viele weitere – bilden die Werte ab, die du auf deinem Charakterbogen festhältst. Mit ihnen greift dein Charakter in die Regeln dieses Spiels ein und damit in die Welt von Scadrial. Dieses Kapitel beschreibt die Werte, die du bei der Charaktererschaffung wählst (siehe Kapitel 1), und wie sie das Spiel beeinflussen:",
      {t:"glos", sp:3, x:[
        ["Attribute","Deine sechs Attribute bestimmen deine angeborenen Eigenschaften. Im Spiel achtest du kaum auf diese Bausteine, doch sie beeinflussen viele deiner anderen Werte."],
        ["Defenses","Legt ein anderer Charakter einen Test gegen dich ab, entscheiden deine Defenses, ob er gelingt. Ebenso zielen deine Fähigkeiten auf die Defenses deiner Gegner – je höher, desto schwerer der Test."],
        ["Deflect","Dein Deflect-Wert steht für deine Widerstandskraft gegen Schaden. Mit ihm verringerst du Energy-, Impact- und Keen-Schaden."],
        ["Expertises","Deine Skills zeigen, was du tust, deine Expertises, was du weißt – ob du dich in Kulturen zurechtfindest, dich an Wissen erinnerst oder Feuerwaffen baust."],
        ["Health, Focus, Investiture","Health schützt dich vor Verletzung und Tod, Focus und Investiture treiben deine Talente und anderen Fähigkeiten an."],
        ["Skills","Deine Skills stehen für erlernte und geübte Fähigkeiten und bestimmen, wie wahrscheinlich deine Tests gelingen."]
      ]},
      "Außerdem beeinflussen deine Attribute weitere Aspekte deines Charakters; dein Speed bestimmt zum Beispiel deine Bewegungsrate. Der Abschnitt jedes Attributs nennt, was es beeinflusst, und die Charaktererschaffung führt dich durch die Berechnung.",
      {t:"h", x:"Physisch, Kognitiv und Spirituell"},
      "Im gesamten Cosmere besteht die Wirklichkeit aus drei Facetten: dem Physical Realm, dem Cognitive Realm und dem Spiritual Realm. Viele deiner Werte gehören einer dieser Facetten an – wie die drei Spalten deines Charakterbogens zeigen:",
      {t:"reiche", x:[
        {n:"Physisch", en:"1. Spalte", r:"p", att:["Strength","Speed"], sk:["Agility","Athletics","Heavy Weaponry","Light Weaponry","Stealth","Thievery"], w:[["Defense","Physical Defense"],["Ressource","Health"],["Weitere","Bewegungsrate, Hebekraft"]]},
        {n:"Kognitiv", en:"2. Spalte", r:"g", att:["Intellect","Willpower"], sk:["Crafting","Deduction","Lore","Medicine","Discipline","Intimidation","Allomancy","Feruchemy"], w:[["Defense","Cognitive Defense"],["Ressource","Focus"],["Weitere","Recovery Die, Expertises"]]},
        {n:"Spirituell", en:"3. Spalte", r:"s", att:["Awareness","Presence"], sk:["Insight","Perception","Survival","Deception","Leadership","Persuasion"], w:[["Defense","Spiritual Defense"],["Ressource","Investiture"],["Weitere","Sinnesreichweite, Verbindungen"]]}
      ]},
      "Die Kategorien halten den Bogen übersichtlich, und einige Regeln beziehen sich auf sie; so gewährt das erste Talent des Heroic Path Scholar zusätzliche Ränge in kognitiven Skills. Skills, die Strength oder Speed nutzen, sind physische Skills, solche mit Intellect oder Willpower kognitive und solche mit Awareness oder Presence spirituelle Skills."
    ]},
    { id: "attribute", t: "Attribute", p: 50, b: [
      "Jeder Charakter hat sechs Attribute, die seine angeborenen Eigenschaften bestimmen. Jedes ist eine Zahl – je höher, desto besser – und legt die körperlichen, geistigen und spirituellen Grenzen deines Charakters fest. Auf Scadrial haben die meisten Menschen, Kandra und Koloss-Blütigen keine Attribute über 2. Spielercharaktere sind jedoch außergewöhnlich (schon auf Stufe 1), und mit steigender Stufe kannst du deine Werte bis auf 5 anheben. Koloss-blütige und Investierte Charaktere, riesige Bestien und andere mächtige Kreaturen können noch darüber hinausgehen.",
      "Jeder Skill gehört zu einem Attribut (in Klammern auf deinem Charakterbogen). Wie im Abschnitt „Skills“ beschrieben, fließt dieser Attributwert in deinen Skill-Modifikator ein. Außerdem bestimmen Attribute weitere Elemente deines Charakters – von der Last, die du tragen kannst, bis zur Zahl deiner Expertises.",
      {t:"raster", sp:3, x:[
        {t:"att", n:"Strength", kurz:"STR", k:"Physisch", r:"p", b:[
          "Deine körperliche Kraft, Zähigkeit und Athletik: die rohe Wucht, die du aufbringen kannst, dazu deine Konstitution und Widerstandsfähigkeit.",
          {t:"tbl", head:["STR","Hebekraft","Traglast"], rows:[["0","100 Pfund","50 Pfund"],["1–2","200 Pfund","100 Pfund"],["3–4","500 Pfund","250 Pfund"],["5–6","1.000 Pfund","500 Pfund"],["7–8","5.000 Pfund","2.500 Pfund"],["9+","10.000 Pfund","5.000 Pfund"]]},
          "**Hebekraft** ist das Höchstgewicht, das du allein in einem Versuch heben kannst. Lange halten kannst du es nicht, im Notfall aber sicher über den Kopf stemmen. Nach Ermessen der SL kannst du so auch einen unwilligen Charakter heben und bewegen, den du per Grapple oder ähnlich Restrained hältst – je nach Lage nimmst du dabei Schaden, musst einen Test bestehen oder erlebst andere Effekte.",
          "**Traglast** ist, was du beim Gehen bequem tragen kannst. Genau nachhalten musst du das nicht – sei einfach vernünftig. Bewegst du dich mit mehr als deiner Traglast (bis höchstens zur Hebekraft), wirst du Slowed; für je 60 Minuten insgesamt darüber wirst du Exhausted [−1]. Diese Zeit setzt eine Long Rest auf null zurück."
        ], fx:["Physical Defense","Health","Hebekraft","Schadenswürfel unbewaffnet","Athletics","Heavy Weaponry"]},
        {t:"att", n:"Speed", kurz:"SPD", k:"Physisch", r:"p", b:[
          "Deine Schnelligkeit und Geschicklichkeit: deine Gewandtheit und allgemeine Behändigkeit.",
          {t:"tbl", head:["SPD","Bewegungsrate"], rows:[["0","20 Fuß pro Aktion"],["1–2","25 Fuß pro Aktion"],["3–4","30 Fuß pro Aktion"],["5–6","40 Fuß pro Aktion"],["7–8","60 Fuß pro Aktion"],["9+","80 Fuß pro Aktion"]]},
          "**Bewegungsrate.** Mit der Aktion Move (Kapitel 10) bewegst du dich bis zu deiner Bewegungsrate; andere Fähigkeiten nennen, welche Rate sie nutzen. Standardmäßig gehst du über den Boden; weitere Bewegungsarten unter „Movement and Positioning“ in Kapitel 10.",
          "**Außerhalb des Kampfs** schaffst du etwa drei Aktionen alle 10 Sekunden; wie weit du in 10 Sekunden rennst, ist deine Bewegungsrate × 3."
        ], fx:["Physical Defense","Bewegungsrate","Agility","Light Weaponry","Stealth","Thievery"]},
        {t:"att", n:"Intellect", kurz:"INT", k:"Kognitiv", r:"g", b:[
          "Deine angewandte Intelligenz und dein Witz: die Fähigkeit, Wissen zu speichern, abzurufen und Tatsachen zu erschließen.",
          "**Zusätzliche Expertises.** Bei der Charaktererschaffung wählen alle Charaktere zwei kulturelle Expertises. Ist dein Intellect 1 oder höher, wählst du zusätzlich so viele Expertises, wie dein Wert beträgt (siehe „Expertises“). Steigt dein Intellect später, erhältst du für jeden neuen Punkt eine weitere Expertise."
        ], fx:["Cognitive Defense","Anzahl der Expertises","Crafting","Deduction","Feruchemy","Lore","Medicine"]},
        {t:"att", n:"Willpower", kurz:"WIL", k:"Kognitiv", r:"g", b:[
          "Deine Entschlossenheit und geistige Standhaftigkeit: kognitive Widerstandskraft, die Fähigkeit, anderen deinen Willen aufzuzwingen, und Widerstand gegen äußere Einflüsse.",
          {t:"tbl", head:["WIL","Recovery Die"], rows:[["0","1W4"],["1–2","1W6"],["3–4","1W8"],["5–6","1W10"],["7–8","1W12"],["9+","1W20"]]},
          "**Recovery Die.** Er bestimmt, wie wirksam du Health und Focus bei einer Rast wiederherstellst (siehe „Resting“ in Kapitel 9)."
        ], fx:["Cognitive Defense","Focus","Recovery Die","Allomancy","Discipline","Intimidation"]},
        {t:"att", n:"Awareness", kurz:"AWA", k:"Spirituell", r:"s", b:[
          "Deine Weisheit und Verbindung zur Welt: die Fähigkeit, deine Umgebung wahrzunehmen und dich auf andere einzustellen.",
          {t:"tbl", head:["AWA","Sinnesreichweite"], rows:[["0","5 Fuß"],["1–2","10 Fuß"],["3–4","20 Fuß"],["5–6","50 Fuß"],["7–8","100 Fuß"],["9+","Von getrübten Sinnen unbeeinträchtigt"]]},
          "**Sinne** umfassen nicht nur Sehen und Hören, sondern jede Art, die Welt wahrzunehmen. Je höher deine Awareness, desto weiter nimmst du wahr, während Dunkelheit, Lärm oder Ablenkung deine Sinne trüben (siehe „Sinne“)."
        ], fx:["Spiritual Defense","Investiture (falls nicht Presence)","Sinnesreichweite","Insight","Perception","Survival"]},
        {t:"att", n:"Presence", kurz:"PRE", k:"Spirituell", r:"s", b:[
          "Dein Charisma und deine Ausstrahlung: die Fähigkeit, andere zu beeinflussen, Vertrauen aufzubauen und die Massen zu erreichen.",
          {t:"tbl", head:["PRE","Zeit, um Verbindungen zu knüpfen"], rows:[["0","1 Jahr"],["1–2","50 Tage"],["3–4","5 Tage"],["5–6","1 Tag"],["7–8","1 Stunde"],["9+","Dein Ruf eilt dir voraus – du hast Verbindungen an Orten, die du nie besucht hast."]]},
          "**Verbindungen knüpfen.** Führen dich deine Abenteuer in Städte, willst du oft wissen, ob du dort jemanden kennst. Deine Presence hilft der SL zu entscheiden, ob du früher lange genug in der Gegend warst, um eine bestehende Verbindung zu nutzen; die Tabelle ist ein Anhaltspunkt."
        ], fx:["Spiritual Defense","Investiture (falls nicht Awareness)","Bestehende Verbindungen","Deception","Leadership","Persuasion"]}
      ]},
      {t:"band", h:300, x:["gal/mb-handbook/full/s053-character-statistics-strong-characters-excel-01","gal/mb-handbook/full/s055-character-statistics-twinborn-performer-01","gal/mb-handbook/full/s062-skilled-iron-misting-01"]}
    ]},
    { id: "defenses", t: "Defenses und Deflect", p: 53, b: [
      "Deine Attribute verbinden sich zu deinen Defenses, die dich vor unerwünschten Effekten schützen. Jede Defense beträgt:",
      {t:"vl", x:"10 + beide Attribute ihrer Kategorie + alle Boni oder Mali"},
      {t:"pool", x:[
        {n:"Physical Defense", k:"Physisch", r:"p", f:"10 + Strength + Speed", b:["Schützt dich vor physischen Tests – Angriffen, Stößen, Griffen."]},
        {n:"Cognitive Defense", k:"Kognitiv", r:"g", f:"10 + Intellect + Willpower", b:["Schützt dich vor kognitiven Tests – Drohungen, Ablenkungen, geistigem Druck."]},
        {n:"Spiritual Defense", k:"Spirituell", r:"s", f:"10 + Awareness + Presence", b:["Schützt dich vor spirituellen Tests – Täuschung, Überredung, Taschendiebstahl."]}
      ]},
      "Legt ein Charakter einen Test gegen dich ab, testet er meist gegen deine Defense aus derselben Kategorie wie sein Skill (sofern der auslösende Effekt nichts anderes sagt); sie legt den SG fest. Welcher Kategorie jeder Skill angehört, steht oben unter „Physisch, Kognitiv und Spirituell“. Beachte, dass Defenses nicht immer die einzigen Faktoren für den SG sind (siehe „Skills“).",
      {t:"h", x:"Deflect"},
      "Gelingt einem Feind ein Angriffstest gegen dich oder nimmst du anders Schaden, sinkt meist deine Health. Rüstung (oder andere Effekte) kann dir jedoch einen Deflect-Wert verleihen, der Impact-, Keen- und Energy-Schaden um diesen Betrag verringert. Ist dein Deflect zum Beispiel 2 und du nimmst 5 Energy-Schaden, lenkst du 2 ab und verlierst 3 Health. Dein Deflect schützt dich außerdem etwas vor schweren Verletzungen (siehe „Injuries“ in Kapitel 9)."
    ]},
    { id: "expertises", t: "Expertises", p: 54, b: [
      {t:"bild", src:"gal/mb-handbook/full/s058-around-gun-like-ranette-01", r:"r b", x:""},
      "Jeder Charakter hat eigene Wissensgebiete aus Erziehung, Ausbildung, Interessen und Lebenserfahrung. Spezialisiert er sich auf ein Gebiet, erhält er eine Expertise dazu – Wissen und Können in einer Nische, das Charaktere ohne diese Expertise nicht erreichen.",
      {t:"h", x:"Expertises nutzen"},
      "Wie in Schritt 4 der Charaktererschaffung beschrieben, beginnt dein Charakter mit zwei kulturellen Expertises aus Kapitel 2 und zusätzlich so vielen, wie sein Intellect beträgt. Jedes Mal, wenn dein Intellect um 1 steigt, erhältst du eine weitere. Expertises kommen auch aus anderen Entscheidungen der Charaktererschaffung, Talenten, Belohnungen, Erlebnissen im Abenteuer oder Training in der Downtime (siehe „Training“ in Kapitel 9).",
      "Die meisten Quellen nennen entweder die genaue Expertise oder eine Kategorie, aus der du wählst (siehe „Expertise-Kategorien“). Ist nichts angegeben, wählst du eine Rüstungs-, Kultur-, Nutz- oder Waffen-Expertise. (Spezialisten-Expertises nur, wenn die SL eine Ausnahme macht.)",
      {t:"h", x:"Expertises wählen"},
      "Anders als bei Attributen, Defenses und Skills gibt es keine feste Liste. Jede Expertise benennt ein allgemeines Wissensgebiet, doch du entscheidest, wie dein Charakter sie erlangt hat und welches Wissen sie umfasst. Ein Charakter mit der Expertise Military Life könnte ein Skaa sein, der in einer Garnison des Letzten Reichs dient, ein anderer ein Terris-Bewahrer, der die Kriegsgeschichte studiert – gleiche Expertise, völlig verschiedenes Wissen.",
      "Überlege, mit welchen Kulturen, Waffen, Rüstungen und Fachgebieten dein Charakter viel Erfahrung hat – aus seiner Vorgeschichte oder aus aktuellen Abenteuern. Mit Erlaubnis der SL kannst du auch eine neue Expertise erschaffen.",
      "Je enger eine Expertise gefasst ist, desto stärker wirkt sie erzählerisch. Mit der Expertise Religion kennst du im Letzten Reich das Stahlministerium, musst aber womöglich Lore testen, um dich an Einzelheiten längst vom Obersten Herrscher ausgelöschter Religionen zu erinnern. Wählst du dagegen (mit Erlaubnis der SL) eine Expertise in einer toten Religion, hilft sie dir beim Stahlministerium nicht – doch über den alten Glauben weißt du ohne Test sehr viel mehr.",
      {t:"h", x:"Vorteile von Expertises"},
      "Eine Expertise fügt deinem Bogen keine Fähigkeiten hinzu, hilft dir im Spiel aber auf mehrere Arten:",
      {t:"glos", sp:2, x:[
        ["Vorausgesetztes Wissen","Du kennst alle Grundtatsachen deines Fachgebiets automatisch. Wo andere Lore, Deduction oder Insight testen müssten, brauchst du für Grundwissen keinen Test."],
        ["Fortgeschrittenes Denken","Deine Tiefe erlaubt Tests, die anderen unmöglich sind. Will die Gruppe herausfinden, wie die komplizierte Versuchswaffe des Feindes funktioniert, dürfen nur Charaktere mit Munitions Crafting dafür Deduction testen. Bei anderen Tests zu deinem Gebiet erfährst du bei Erfolg oft mehr als ein Laie."],
        ["Fachgerechtes Herstellen","Manche spezialisierten Gegenstände lassen sich nur mit einer bestimmten Expertise herstellen (siehe „Crafting“ in Kapitel 7)."],
        ["Experten-Merkmale","Die meisten Waffen und Rüstungen und einige andere Gegenstände haben Experten-Merkmale (Kapitel 7), die Charakteren mit der passenden Expertise zusätzliche Vorteile geben."],
        ["Bekannte Sprachen","Mit einer kulturellen Expertise verständigst du dich in den Sprachen dieser Kultur – fließend und akzentfrei oder nur genug für einfachen Handel, wie du willst. Andere Expertises bringen Fachjargon oder Codewörter mit: Underworld lässt dich verdeckt mit Diebesgilden reden, Engineering jeden Laien an die Wand. Alle SC können sich untereinander gut genug verständigen, um Pläne zu schmieden – außer die SL macht eine Sprachbarriere bewusst zum Handlungspunkt."]
      ]},
      {t:"box", h:"Kreative Nutzung von Expertises", b:[
        "Das Wissen der Menschen über das Cosmere ist unendlich vielfältig, und Fachgebiete wachsen mit jeder Entdeckung. Darum lässt sich nicht festlegen, was eine Expertise alles umfasst; sie zeigt nur, worauf sich dein Charakter spezialisiert. Was du weißt, entscheidet ihr – je nachdem, wo und wann im Cosmere du bist.",
        "Glaubst du, eine Expertise sollte dir einen Test, ein Wissen oder einen situativen Vorteil verschaffen, frag die SL! Expertises sind Werkzeuge, um eure Geschichte kreativ zu erzählen – dehne sie ruhig."
      ]},
      {t:"h", x:"Expertise-Kategorien"},
      "Alle Expertises gehören zu einer von fünf Kategorien. Rüstungs-, Kultur-, Nutz- und Waffen-Expertises stehen allen offen, Spezialisten-Expertises müssen auf besondere Weise erworben werden. Die Kategorien sind vor allem beschreibend, und du kannst mehrere aus derselben haben; manche Talente gelten aber nur für bestimmte Kategorien. Die Beispiele sind nicht abschließend – sprich mit der SL über andere Gebiete.",
      {t:"raster", sp:3, x:[
        {t:"karte", n:"Rüstung", k:"Armor", b:["Pflege und Tragen einer Rüstungsart. Du reinigst, wartest und baust sie sogar selbst und kannst ihre Experten-Merkmale (Kapitel 7) nutzen.","**Beispiele.** Jede nicht-spezielle Rüstungsart aus Kapitel 7, etwa Leather Armor."]},
        {t:"karte", n:"Kultur", k:"Cultural", b:["Regionales, gesellschaftliches und sprachliches Wissen über eine Region, Kultur, Subkultur oder Gruppe: Traditionen, Bräuche, Aberglaube, Geschichte und aktuelle Politik – und die Fähigkeit, dich mit ihren Mitgliedern in Wort, Gebärde und anderen Formen zu verständigen.","**Beispiele.** Jede Kultur aus Kapitel 2 – ein Charakter vom Südkontinent hat wohl Malwish, ein Adliger High Society."]},
        {t:"karte", n:"Nutzen", k:"Utility", b:["Werkzeuge, Handwerke, technisches Wissen und ähnliche Gebiete – etwa eine Art Ausrüstung herzustellen oder Militärplanung. Du kennst Techniken, Spezialgerät und Fachjargon.","**Beispiele.** Animal Care, Armor Crafting, Engineering, Equipment Crafting, Mental Health Care, Military Strategy, Munitions Crafting, Religion, Riding Horses."]},
        {t:"karte", n:"Waffen", k:"Weapon", b:["Pflege und Führen einer Waffenart. Du reinigst, wartest und baust sie selbst und kannst ihre Experten-Merkmale nutzen. (Seltene Waffen wie die gewaltige Koloss-Klinge verlangen Spezialisten-Expertises.)","**Beispiele.** Jede nicht-spezielle Waffenart aus Kapitel 7, etwa Revolver; außerdem Improvised Weapon und Unarmed Attacks, obwohl sie spezielle Waffen sind."]},
        {t:"karte", n:"Spezialist", k:"Specialist", b:["Eingeschränkte Wissensbereiche, etwa das Führen ungewöhnlicher Waffen wie Koloss-Klingen. Wissen, das der Geschichte verloren ging oder Normalsterblichen verschlossen ist: verlorene Geschichte vor dem Obersten Herrscher, neuartige oder verbotene Waffen und Technik, Wissen mächtiger Gruppen.","**Einschränkung.** Nicht über deinen Intellect wählbar – nur durch Talent, Belohnung oder Erlaubnis der SL."]}
      ]}
    ]},
    { id: "ressourcen", t: "Health, Focus und Investiture", p: 56, b: [
      "Viele deiner Fähigkeiten werden von drei verbrauchbaren Ressourcen angetrieben oder beeinflusst. Sie berechnen sich vor allem aus deinen Attributen, können aber durch Boni oder Mali aus Talenten und anderen Effekten verändert werden.",
      {t:"pool", x:[
        {n:"Health", k:"Physisch", r:"p", f:"10 + Strength + Boni/Mali", b:[
          "Deine Ausdauer und Widerstandskraft gegen kleinere Wunden. Bei jedem Stufenaufstieg steigt sie laut Tabelle „Charakteraufstieg“ (Kapitel 1); ändert sich deine Strength, berechne sie dort neu.",
          "Verlierst du Health, atmest du schwer, taumelst unter einem Schlag, bemerkst Blut an der Kleidung oder schreist vor Anstrengung auf (siehe „Damage, Injury, and Death“ in Kapitel 9).",
          "Bei **0 Health** wirft dich ein schwerer Schlag aus dem Kampf: Du erleidest eine Injury, wirst Unconscious und riskierst Schlimmeres.",
          "Bei einer Short Rest stellst du einen Teil wieder her, bei einer Long Rest alles. Auch Talente helfen – oder jemand mit Medicine versorgt dich im Kampf."
        ]},
        {n:"Focus", k:"Kognitiv", r:"g", f:"2 + Willpower + Boni/Mali", b:[
          "Deine geistige Entschlossenheit und die Fähigkeit, Einfluss und Ablenkung zu widerstehen und komplexe oder präzise Manöver auszuführen.",
          "Du gibst Focus aus, um Talente und andere Fähigkeiten anzutreiben oder Manipulation zu widerstehen (siehe „Focus in Conversations“ in Kapitel 11).",
          "Ohne Focus schweift deine Aufmerksamkeit ab, du starrst angestrengt auf ein Problem, oder Frust und andere Gefühle überwältigen dich.",
          "Bei einer Short Rest stellst du einen Teil wieder her, bei einer Long Rest alles."
        ]},
        {n:"Investiture", k:"Spirituell", r:"s", f:"2 + Awareness oder Presence (höherer Wert) + Boni/Mali", b:[
          "Deine Fähigkeit, Investiture zu halten und zu lenken – die Energie, die das Cosmere durchdringt. Auf Scadrial erreichen Allomanten sie, indem sie bestimmte Metalle schlucken und verbrennen.",
          "Wählst du einen Pfad mit Allomantie, erhältst du einen Investiture-Pool, der ähnlich wie Focus funktioniert.",
          "Regeln dazu stehen unter „Allomancy: Using Investiture“ in Kapitel 5."
        ]}
      ]}
    ]},
    { id: "sinne", t: "Sinne", p: 57, b: [
      {t:"bild", src:"gal/mb-handbook/full/s060-mistborn-tries-hide-pursuing-inquisitor-01", r:"r b", x:""},
      "In jeder Szene sind deine Sinne – und was du wahrnimmst – entscheidend. Auf einem offenen Feld an einem sonnigen Tag ist das einfach, doch kompliziert wird es, wenn Dunkelheit und Mauern ins Spiel kommen – oder wenn die Nebel die ganze Welt bedecken.",
      "Deine Sinne umfassen nicht nur das Sehen, sondern Hören, Riechen, Tasten und sogar Intuition. Wer ein hervorragendes Gehör hat, findet sich mit geübtem Ohr auch in pechschwarzer Dunkelheit zurecht. Dieses Spiel trennt Sehen nicht von anderen Sinnen; du entscheidest mit der SL, auf welchen Hauptsinn du dich am meisten verlässt.",
      {t:"h", x:"Sinnesreichweite"},
      "Meist wird angenommen, dass alle Charaktere Dinge aus vernünftiger Entfernung wahrnehmen. Ist dein Hauptsinn jedoch völlig getrübt – durch das Getöse einer wütenden Menge, eine dichte Nebeldecke und Ähnliches –, begrenzt das, wie weit du etwas erkennst. Deine Sinnesreichweite (bestimmt durch Awareness) gibt an, wie weit du dann noch mühelos wahrnimmst.",
      "Innerhalb dieser Reichweite erkennst du Dinge problemlos mit deinen übrigen Sinnen. Außerhalb nimmst du Objekte und Charaktere nicht wahr; du musst näher heran oder versuchen, sie ohne Sinne anzuvisieren (falls du von ihnen weißt).",
      {t:"glos", sp:2, x:[
        ["Anvisieren ohne Sinne","Zielt eine Fähigkeit auf „einen Charakter, den du wahrnehmen kannst“, und deine Sinne sind getrübt, kannst du niemanden außerhalb deiner Sinnesreichweite anvisieren. Braucht eine Fähigkeit keine Sinne, erhältst du bei vielen Tests gegen ein nicht wahrnehmbares Ziel trotzdem einen Nachteil (siehe „Targeting and Range“ in Kapitel 10)."],
        ["Verborgenes wahrnehmen","Wie gut deine Sinne auch sind: Täuschungen durchschaust du nicht automatisch, und verborgene Charaktere oder Objekte entdeckst du nicht von selbst. Ist etwas gezielt vor dir versteckt (etwa mit Stealth), musst du die üblichen Tests bestehen."]
      ]},
      {t:"h", x:"Übernatürliche Sinne"},
      "Verschiedene Effekte im Cosmere – etwa Zinn-Allomantie und Zinn-Ferochemie – schärfen einen oder mehrere Sinne über die Grenzen Sterblicher hinaus. Ein übernatürlicher Sinn verschafft dir zusätzliche Eindrücke, macht dich im Gegenzug aber anfällig für Reizüberflutung.",
      "**Übernatürliche Sinne nutzen.** Gewährt dir ein Effekt übernatürliche Sinne, erhältst du meist auch die Condition Enhanced [Awareness] (siehe „Conditions“ in Kapitel 9). Darüber hinaus findet ihr kreative Wege, sie einzusetzen. Manchmal erfährst du so automatisch, wofür andere testen müssten – übernatürliches Gehör lässt dich etwa ein Flüstern quer durch einen vollen Ballsaal belauschen. Manchmal erlauben sie Tests (etwa Perception oder Deduction), die anderen unmöglich wären – übernatürlicher Tastsinn spürt die Schritte von Feinden hinter einer Steinmauer, und mit einem gelungenen Deduction-Test weißt du sogar, wie viele dort warten.",
      {t:"box", h:"Reizüberflutung", b:[
        "Übernatürliche Sinne machen dich empfindlich für plötzliche Reize – laute Geräusche für übernatürliches Gehör, Lichtblitze für übernatürliches Sehen, starke Gerüche für übernatürlichen Geruchssinn. Wenn du zum ersten Mal in einer Runde einen solchen Reiz zu einem übernatürlichen Sinn erlebst, musst du einen Discipline-Test bestehen. Der SG beträgt 12 + den Wert deiner Condition Enhanced [Awareness]. Bei einem Misserfolg bist du bis zum Ende deines nächsten Zugs Disoriented."
      ]},
      {t:"h", x:"Sinne und Behinderungen"},
      "Verlierst du plötzlich einen Sinn, auf den du dich sonst verlässt, kann das deine Wahrnehmung stören; verlässt du dich aufs Sehen und jemand wirft dir eine Handvoll Asche in die Augen, wirst du vielleicht zeitweilig Disoriented. Bist du es dagegen gewohnt, einen oder mehrere Sinne nur eingeschränkt zu nutzen (wie manche Charaktere mit Behinderung), verlässt du dich längst auf andere Sinne.",
      "Ein Charakter mit Behinderung, der sich auf andere Sinne eingestellt hat, legt Perception-Tests (und alle anderen) genauso ab wie jeder andere. Soll die Behinderung auch die Regeln beeinflussen, klärt mit der SL, wann deine eingeschränkten Sinne manche Tests unmöglich machen, einen Nachteil auferlegen oder sogar einen Vorteil gewähren (weil du mit anderen Sinnen geübt bist)."
    ]}
  ]
});
