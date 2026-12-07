/* Mistborn: Legacy – Charaktere erschaffen (S. 19–25) */
(function(){
var I = "gal/mb-legacy/full/", G = "gal/mb-legacy/";
COS.kap("mb", {
  id: "legacy-1", buch: "mb-legacy", en: "Creating Characters", de: "Charaktere erschaffen", p: 19,
  abschnitte: [
  { id: "session", t: "Session Zero", p: 19, ico: G + "ico-l-session", b: [
    "Vor dem Spiel erschaffen die Spieler in einer Session Zero gemeinsam ihre Charaktere, legen ihren Platz in der Welt fest und klären, woher sie sich kennen. Für die Ära-1-Gruppe geht ihr so vor; am Ende von Kapitel 4 entstehen die Ära-2-Charaktere (Stufe 3) auf dieselbe Weise.",
    {t:"haken", x:[
      ["Erwartungen klären","Führt eine Session Zero wie in Kapitel 13 des Mistborn Handbook: Sicherheitswerkzeuge, Ton der Kampagne und Nähe zum Kanon."],
      ["Die Bande","Stellt mit „Wer sind die Charaktere?“ das Grundkonzept der Gruppe vor."],
      ["Vermächtnisse","Erklärt die Vermächtnisse und lasst jeden eines wählen."],
      ["Charaktere bauen","Erschafft Charaktere der 1. Stufe nach Kapitel 1 des Mistborn Handbook."],
      ["Verbindungen","Klärt mit den Verbindungsfragen gemeinsame Vorgeschichte."],
      ["Ziele","Wählt passende Ziele für das Abenteuer."]
    ]},
    {t:"h4", x:"Wer sind die Charaktere?"},
    "In beiden Ären gehören die SC schon vor Beginn zu einer Bande – in Ära 1 Schmuggler, in Ära 2 Schatzjäger. Die Charaktere müssen zum Konzept passen; Rivalitäten und kleine Dramen sind willkommen, doch sie müssen sich im Grunde mögen und gut zusammenarbeiten.",
    {t:"raster", sp:2, x:[
      {t:"box", h:"Die Ära-1-Gruppe {ERA1}", b:["**Ziel der Bande:** nach dem Fall des Letzten Reichs als Schmuggler Erfolg haben.","Eine kleine Schmugglerbande auf einem Kanalboot zwischen Urteau und Luthadel. An einem Tag geben sich die SC als Adlige aus, um seltene Bücher zu liefern, und treffen sich danach mit einer Skaa-Diebesbande. Der Fall des Reichs hat das Geschäft verändert, doch ihr Können ist gefragt. Enge ist die laute Chefin; sie hat die Bande vor einigen Jahren auf dem Boot versammelt und passt wie eine große Schwester auf alle auf."]},
      {t:"box", h:"Die Ära-2-Gruppe {ERA2}", b:["**Ziel der Bande:** historische Artefakte aufspüren und mit der Welt teilen.","Eine Gruppe von Schatzjägern und abtrünnigen Gelehrten aus Elendel (ab Stufe 3), deren Theorien – oder Persönlichkeiten – sich an der feinen Gesellschaft reiben. Sie „befreien“ Artefakte aus Luthadel, um wichtige Wahrheiten über Scadrials Geschichte ans Licht zu bringen. Professor Azmine Wilko ist ihre engste Verbündete und Mitverschwörerin, forscht für sie und liefert Spuren."]}
    ]}
  ]},
  { id: "vermaechtnisse", t: "Vermächtnisse", p: 19, ico: G + "ico-l-vermaechtnisse", b: [
    "Vermächtnisse stehen für Geschichte und Platz eines SC in der Welt. Über Vermächtnis-Momente – Szenen im Rampenlicht mit persönlichen Entscheidungen, Enthüllungen oder Rollenspiel – werden die Charaktere direkt in Welt und Geschichte verwoben. Zugleich verbinden die Vermächtnisse die Helden über die Jahrhunderte: Was ein Ära-1-SC tut, prägt die Geschichte eines verbundenen Ära-2-SC.",
    {t:"dl", x:[
      ["Bei der Erschaffung in Ära 1","Jeder Spieler wählt eines der sechs Ära-1-Vermächtnisse, beantwortet dessen Fragen und erhält die Expertise des Vermächtnisses zusätzlich."],
      ["Bei der Erschaffung in Ära 2","Jeder Spieler wählt ein Ära-2-Vermächtnis, das mit einem gewählten Ära-1-Vermächtnis verbunden ist. Wurden etwa Beamter, Sträfling, Straßenkind und Adliger gewählt, stehen Gesetzeshüter, Geschichtenerzähler, Unternehmer und Erbe zur Wahl. Ermutige die Spieler, Vermächtnisse zu nehmen, die mit den Charakteren der anderen verbunden sind. Dann beantworten sie die Fragen und erhalten die Startbelohnung, die sich aus den Taten des Ära-1-SC ergibt."],
      ["Im Spiel","Ein Kasten „PC-Vermächtnis“ ist ein Vermächtnis-Moment für genau diesen SC. Spielt niemand dieses Vermächtnis, überspring ihn."]
    ]},
    {t:"tbl", w:1, h:"Verbindungen der Vermächtnisse", head:["Ära 1","Verbindung","Ära 2"], rows:[
      ["Adliger","Stammt aus derselben Familie wie der Erbe.","Erbe"],
      ["Chronist","Seine Schriften sind der Kern des Wissens des Entdeckers.","Entdecker"],
      ["Straßenkind","Seine Entscheidungen kommen seinem Nachfahren, dem Unternehmer, zugute.","Unternehmer"],
      ["Beamter","Seine Philosophie prägt die Arbeit des Gesetzeshüters.","Gesetzeshüter"],
      ["Sträfling","Seine Geschichte ist das Hauptthema des Geschichtenerzählers.","Geschichtenerzähler"],
      ["Veteran","Seine legendären Heldentaten sind für den Neuling schwer zu erreichen.","Neuling"]]}
  ]},
  { id: "aera1", t: "Vermächtnisse in Ära 1", p: 20, ico: G + "ico-l-aera1", b: [
    {t:"erbe", x:[
      {e:"chronicler", n:"Chronist", v:"Chronicler · verbunden mit dem Entdecker", b:"Der Chronist ist berufen, die sich entfaltende Geschichte zu bezeugen; seine Aufzeichnungen sollen in der kommenden Welt ein Bollwerk der Wahrheit sein. Die Aufgabe kann persönlich sein oder von einer Institution stammen, etwa den ferochemischen Bewahrern der Terris.",
        f:["Worauf liegt der Schwerpunkt deiner Aufzeichnungen?","Wie führst du sie? Haben sie einen Namen?"], x:"Wayfarer oder Terris Dominance (Cultural), je nach früheren Reisen oder dem Ort, an dem er seine Aufzeichnungen sammelte."},
      {e:"convict", n:"Sträfling", v:"Convict · verbunden mit dem Geschichtenerzähler", b:"Der Sträfling saß auf Geheiß des Obersten Herrschers ein. Nach einem waghalsigen Ausbruch musste er dem Stahlministerium ausweichen; Enges Schmuggelbetrieb ist ein natürlicher Ort für einen Neuanfang.",
        f:["Für welches Verbrechen wurdest du verurteilt, und hast du es wirklich begangen?","Wie bist du ausgebrochen?"], x:"Law Enforcement (Utility) oder Underworld (Cultural), je nachdem, was er im System gelernt hat."},
      {e:"noble", n:"Adliger", v:"Noble · verbunden mit dem Erben", b:"Der Adlige hatte einen privilegierten Platz in der grausamen Hierarchie des Letzten Reichs. Durch Trotz oder Versagen wurde er verstoßen und muss nun seinen eigenen Weg finden.",
        f:["Wie heißt deine Familie, und wofür war sie bekannt?","Warum kannst du nie zu ihr zurück?"], x:"High Society oder Luthadel (Cultural); Letzteres passt, wenn er seine Familie in der Hauptstadtpolitik vertrat."},
      {e:"official", n:"Beamter", v:"Official · verbunden mit dem Gesetzeshüter", b:"Jedes Reich braucht Bürokraten. Der Beamte war Obligator des Stahlministeriums oder arbeitete eng mit der Verwaltung des Reichs. Nach dem Fall des Obersten Herrschers schloss er sich Enge an; vielleicht verfolgt ihn seine Zeit im Ministerium, doch nun kann er seine Fähigkeiten für etwas Besseres nutzen.",
        f:["Mit welchem Kanton des Stahlministeriums warst du am meisten verbunden (etwa Finanzen, Orthodoxie oder Ressourcen)? Hast du die Augentätowierungen eines Obligators?","Was ließ dich das Gewicht der Ungerechtigkeiten des Ministeriums oder deiner Institution erkennen?"], x:"Steel Ministry (Utility) oder Inner Dominances (Cultural), je nachdem, ob er enger mit dem Ministerium oder dem Adel arbeitete."},
      {e:"urchin", n:"Straßenkind", v:"Urchin · verbunden mit dem Unternehmer", b:"Trotz bescheidener Herkunft will das Straßenkind dem Elend entkommen und aus der Bedeutungslosigkeit aufsteigen. Der Oberste Herrscher ist tot, doch Klassendenken lebt in Luthadel fort: Adlige begegnen ihm meist mit Argwohn, Skaa mit Sympathie.",
        f:["Was kannst du Besonderes, das dich für die Bande unentbehrlich macht?","Würdest du lieber zur reichen Elite gehören oder für gleiche Bedingungen sorgen?"], x:"Meist Underworld (Cultural); wer nach oben will oder als Hochstapler Adlige spielt, nimmt High Society (Cultural)."},
      {e:"veteran", n:"Veteran", v:"Veteran · verbunden mit dem Neuling", b:"Ob als einfacher Rekrut gezwungen oder als Befehlshaber für sein Haus: Der Veteran kämpfte in den Scharmützeln des Obersten Herrschers. Nach Jahren ausgezeichneten Dienstes war er unzufrieden oder angewidert von der Wirklichkeit des Krieges und desertierte, um sein Schicksal selbst zu bestimmen.",
        f:["Welche Rolle hattest du im Heer (etwa Soldat, Sanitäter oder Stratege)?","Wie hast du das Heer verlassen?"], x:"Military Life (Utility) oder Outer Dominances (Cultural), je nachdem, wo er in den Garnisonen diente."}
    ]}
  ]},
  { id: "aera2", t: "Vermächtnisse in Ära 2", p: 22, ico: G + "ico-l-aera2", b: [
    {t:"figur", lage:"q", img:I + "s024-elendel-entrepreneur-01", k:"Erben der Ära-1-Gruppe", auf:"Die Spieler wählen Ära-2-Vermächtnisse, die mit den Ära-1-SC der anderen verbunden sind. Jedes bietet zwei Startbelohnungen; ein Spieler erhält nur eine, und welche möglich ist, hängt von den Taten des verbundenen Ära-1-SC ab. Passt keine, sucht gemeinsam eine angemessene Belohnung auf Tier 1 aus oder nehmt diese:",
      f:[["Erinnerung an die Belagerung","Der Ära-2-Charakter wuchs in einer Straße auf, die nach dem verbundenen Ära-1-Charakter benannt ist. Einmal pro Woche kann er einen Nachbarn um einen Gefallen bitten, der ihn einen Tag als Leibwächter-Gefährte begleitet."]]},
    {t:"erbe", x:[
      {e:"entrepreneur", n:"Unternehmer", v:"Entrepreneur · Erbe des Straßenkinds", b:"Elendel ist eine Stadt voller Verheißung, und der Unternehmer will ihre Zukunft gestalten. Mit einem wertvollen Erbe seines Vorfahren, des Straßenkinds, ist er auf dem Weg, seine großen Ideen zu verwirklichen.",
        f:["Was wollen du oder deine Firma erschaffen?","Welchen nicht-geldlichen Teil deines Erbes schätzt du am meisten – eine Idee, eine berühmte Verbindung oder einen Lieblingsort zum Nachdenken?"],
        l:[["Kandors Förderung","Nahm das Straßenkind Kandors Mentorschaft an, leitet der Unternehmer ein kommerzielles Unternehmen der Größe 1 (Organisationen, Kapitel 8 des Handbook), beginnt mit 100 Boxings mehr und erzielt 100 Boxings Gewinn im Monat."],["Cynwises Netzwerk","Trat das Straßenkind Cynwises Netzwerk bei, erhält der Unternehmer die Cultural-Expertisen Elendel und Underworld. Gab Cynwise dem Straßenkind in Kapitel 3 Boxings für die Absage an Kandor, erhält er zusätzlich 100 Boxings."]]},
      {e:"explorer", n:"Entdecker", v:"Explorer · Erbe des Chronisten", b:"Der exzentrische, unkonventionelle Entdecker aus gutem Haus will die Vergangenheit aufdecken und interessiert sich besonders für die Schriften des Chronisten.",
        f:["Warum passt du nicht ins akademische Establishment?","Warum konzentrierst du dich gerade so sehr auf die Aufzeichnungen des Chronisten?"],
        l:[["Bezryls Muse","Half der Chronist Bezryl bei ihrer Rede auf der Arbeiterkundgebung, schätzt der Entdecker die Geschichte der Terris und erhält einen Terris-Berater als Gefährten."],["Cetts Propagandist","Verbreitete der Chronist Ashweather Cetts Propaganda, weiß der Entdecker um den Wert pragmatischer Verbindungen: Er ist Mitglied von Ashweather’s Friends, einem Gesellschaftsclub der Größe 1 mit eigenem Flugblatt."]]},
      {e:"heir", n:"Erbe", v:"Heir · Nachfahre des Adligen", b:"Die Adelslinie des Erben reicht Jahrhunderte zurück bis vor die Catacendre und bis zum Adligen. Seine lebenden Verwandten sind besonders boshaft, und er widersetzt sich oft ihren Erwartungen, die vielleicht der Adlige geprägt hat. Besonders gut für einen metallgeborenen SC (siehe den Vermächtnis-Moment in Kapitel 6).",
        f:["Inwiefern hast du die Erwartungen deiner Familie enttäuscht?","Verweigerst du dich ihnen aus freien Stücken – oder kannst du sie nicht erfüllen?"],
        l:[["Anastas’ Treue","Half der Adlige Cadme, mit Anastas Elariel durchzubrennen, wurde sein Ruf für kluge Bündnisse Teil der Familienidentität. Der Erbe erhält einen Vorrat eines seltenen Metalls (Tier 1) nach Wahl."],["Duvall täuschen","Traf sich der Adlige mit Duvall Haught, um über Verrat zu sprechen, ist sein Ruf für Manipulation und Täuschung über die Zeit gewachsen. Die Familie hat dem Erben einen mit Aluminium gefütterten Hut gegeben."]]},
      {e:"lawkeeper", n:"Gesetzeshüter", v:"Lawkeeper · geprägt vom Beamten", b:"Das Gesetz ist fehlerhaft, und der Gesetzeshüter weiß es. Einst Teil der Konstablerei Elendels, sucht er nun, was Gerechtigkeit wirklich bedeutet, und orientiert sich am historischen Beispiel des Beamten, der sich ebenfalls vom Establishment abwandte.",
        f:["Welcher Fall oder welche Lage führte zu deinem Rücktritt oder deiner Entlassung?","Wie lässt sich dein Arbeitsethos oder dein Verständnis von Gerechtigkeit vom Ethos des Beamten leiten – oder wie lehnst du es ab?"],
        l:[["Theorie des Urteils","Half der Beamte Murn, sich der neuen Regierung Luthadels zu stellen, hat der Gesetzeshüter ein Beispiel dafür, dass der Beamte auf Gerechtigkeit vertraute. Er erhält die Utility-Expertise Elendel Constabulary oder Elendel Senate."],["Theorie der Institution","Nahm der Beamte das Ziel „Das Hospital wiederaufbauen“ an, bestehen Ableger heute noch, und der Gesetzeshüter hat einen Arzt als Gönner. Einmal pro Woche in der Downtime verkürzt dieser die Dauer einer Verletzung um 1W3 Tage je Meilenstein, den der Beamte bei diesem Ziel markierte."]]},
      {e:"rookie", n:"Neuling", v:"Rookie · Nachfahre des Veteranen", b:"Der Neuling stammt von einem großen, berühmten Helden ab – dem Veteranen –, dessen Geschichte zum Mythos geworden ist. Ob er will oder nicht: Er steht im Schatten einer Legende.",
        f:["Woran erkennt man dich sofort als Verwandten des berühmten Veteranen (Name, Aussehen oder anderes)?","Wie willst du dich vom Veteranen abheben?"],
        l:[["Beschützer aller","Stellte sich der Veteran schützend vor die Gefangenen und das hämalurgische Ungeheuer, findet der Neuling immer Leute, die einen Gefallen tun. Hat er ein Versteck, erhält es automatisch die Erweiterung Pantry oder Storeroom (Hideouts, Kapitel 8 des Handbook)."],["Demoux’ Fürsprache","Beeindruckte der Veteran Demoux bei den Verhandlungen bei Kandor, legte dieser bei Elend und der Kirche des Überlebenden ein gutes Wort ein; der Neuling profitiert noch heute davon und hat den Nutzen einer politischen Körperschaft der Größe 1, ohne selbst Politiker zu sein."]]},
      {e:"storyteller", n:"Geschichtenerzähler", v:"Storyteller · erzählt vom Sträfling", b:"Der Geschichtenerzähler glaubt tief an die Bedeutung von Geschichten und Fabeln. Er hat einen Teil der Lebensgeschichte des Sträflings entdeckt und folgt der Spur, um das nächste große Epos zu schreiben.",
        f:["Wie hast du von der Geschichte des Sträflings erfahren?","Welchen Teil seiner Geschichte kannst du am wenigsten mit dem Rest vereinbaren, und warum?"],
        l:[["Geschichte der Kameradschaft","Entschärfte der Sträfling in Kapitel 3 beim Lagerhausbrand bei Kandor die Rebellen, schreibt der Geschichtenerzähler über einen Helden des einfachen Volks. Einmal pro Woche kann er einen Rebellen als Gefährten für einen Tag rufen."],["Geschichte des Einfallsreichtums","Brachte der Sträfling seine Gefängniserfahrung in mindestens eine Markierung des Gewölbes ein, schreibt der Geschichtenerzähler über einen Helden, der für Einfallsreichtum bekannt ist. Er erhält einen Nebelmantel oder eine allomantische Granate (Tier 1) und beschreibt, wie er sie bekam."]]}
    ]}
  ]},
  { id: "fragen", t: "Verbindungsfragen", p: 24, ico: G + "ico-l-fragen", b: [
    {t:"figur", lage:"q", img:I + "s027-introduction-character-questions-01", k:"Gemeinsame Vorgeschichte", auf:"Die Bande arbeitet in beiden Ären seit über einem Jahr zusammen und hat gelernt, einander zu vertrauen. Bei der Erschaffung in Ära 1 beantwortet jeder Spieler eine Frage zu Enge und eine Gruppenfrage, in Ära 2 nur eine Gruppenfrage."},
    {t:"h4", x:"Fragen zu Enge {ERA1}"},
    "Jeder Spieler wählt eine Frage und beantwortet sie für seinen Charakter.",
    {t:"w6", x:["Enge repariert gern – Dinge wie Gefühle. Kürzlich hat sie dir geholfen, etwas Wichtiges zu nähen, zu flicken oder zu reparieren. Was war es?","Enge vertraute dir, als es sonst niemand tat. Was hattest du getan, dass du so unzuverlässig wirktest?","Bei einer frühen Schmuggelfahrt ermutigte dich Enge zu etwas, von dem du nicht wusstest, dass du es kannst – und du konntest es. Was ist dein verborgenes Talent?","Vor einigen Jahren warst du die erste Person, die Enge in ihre Bande holte. Zuerst zögertest du. Was bot sie dir an?","Enge verlor einmal etwas, um dich bei einem Auftrag zu schützen. Was opferte sie für dich?","Enge hat ein Geheimnis von dir bewahrt. Welches?"]},
    {t:"h4", x:"Gruppenfragen {ERA1}"},
    "Jeder Spieler stellt der Gruppe eine Frage; ein anderer beantwortet sie, sodass eine Verbindung zwischen ihren Charakteren entsteht. Jeder sollte mindestens eine Frage stellen und eine beantworten; die genaue Art der Verbindung legt ihr gemeinsam fest.",
    {t:"haken", x:[
      ["Wettstreit","Wir führen einen freundschaftlichen Wettstreit mit laufender Strichliste. Worum geht es? Wer führt gerade?"],
      ["Früher","Wir arbeiteten schon vor Enges Bande zusammen. Was taten wir, und warum verstanden wir uns so gut?"],
      ["Adelsduo","Bei Aufträgen spielen wir immer ein adliges Duo. Wie ist die Dynamik dieser Rollen – und wie ist sie das genaue Gegenteil unserer echten Freundschaft?"],
      ["Unterricht","Du hast mir stundenlang etwas beigebracht. Was war es, und wo auf dem Boot üben wir?"],
      ["Ritual","Ich habe ein kleines Ritual vor jedem Auftrag. Welches, und warum machst du begeistert mit?"],
      ["Schutz","Ich fühle mich verpflichtet, dich bei Schmuggelfahrten zu schützen. Warum?"],
      ["Versprechen","Früh wollte ich die Bande verlassen, doch du hast mich zum Bleiben überredet. Was hast du mir versprochen?"],
      ["Geheimnis","Wir teilen ein Geheimnis über eine schiefgelaufene Schmuggelfahrt, von dem nur wir wissen. Was geschah?"]
    ]},
    {t:"h4", x:"Gruppenfragen {ERA2}"},
    {t:"haken", x:[
      ["Spitzname","Ich habe einen Spitznamen für dich, dessen Geschichte nur wir kennen. Wie lautet er?"],
      ["Debatte","Wir führen seit Jahren eine Debatte. Worum geht es?"],
      ["Tätowierung","Wir haben passende Tätowierungen. Woran erinnern sie?"],
      ["Gemeinsamer Bekannter","Wir kennen beide denselben NSC aus Elendel, haben aber völlig verschiedene Meinungen über ihn. Wer ist es, und hat das zu Peinlichkeiten geführt?"],
      ["Rat","Zu dir gehe ich, wenn ich Lebensrat brauche. Welchen Rat hast du mir zuletzt gegeben?"],
      ["Ungeliebte Aufgabe","Es gibt eine Aufgabe, die du hasst und bei der ich dir immer helfe. Welche?"],
      ["Expedition","Nur wir zwei waren bei einer berüchtigten Expedition dabei, die völlig aus dem Ruder lief. Wie nennen wir sie – Insiderwitz, verschlüsselte Warnung oder etwas anderes?"],
      ["Rückzugsort","Wir gehen an denselben Ort in Elendel, um zu entspannen oder Ruhe zu finden. Welchen?"]
    ]}
  ]},
  { id: "ziele", t: "Ziele", p: 25, ico: G + "ico-l-ziele", b: [
    {t:"figur", lage:"q", img:I + "s028-introduction-adventure-goals-01", k:"Ziele für das Abenteuer", auf:"Ausgehend von den Antworten auf die Vermächtnis- und Verbindungsfragen erarbeitest du mit jedem Spieler mindestens ein persönliches Startziel: etwas, das der SC erreichen will, ein Rätsel, das er lösen will, eine Schuld, die er begleichen will, oder Ähnliches."},
    {t:"dl", x:[
      ["Vermächtnisse","Ziele rund um das Vermächtnis sind eine gute Wahl, denn die Vermächtnis-Kästen jedes Kapitels bieten Gelegenheit, Meilensteine zu markieren und neue Ziele zu setzen."],
      ["Städte","Auch Ziele zu Orten und NSC in Luthadel (Ära 1) und Elendel (Ära 2) passen gut, denn in jeder Downtime können die SC diese Städte erkunden (Anhang E)."],
      ["Enge","Die Ära-1-SC arbeiten seit mindestens einem Jahr mit Enge. Ziele rund um Reisen mit ihr oder Hilfe für sie oder die Bande bergen angesichts der kommenden Enthüllungen spannendes Potenzial."]
    ]}
  ]}
  ]
});
})();
