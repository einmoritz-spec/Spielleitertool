/* Slayers – Die Bezirke des Grundbuchs (S. 37–51)
   Im Buch stehen Orte, Fraktionen und NSC in einer gemeinsamen Liste „Schlüsselorte, Fraktionen und NSC“;
   hier nach Art aufgeteilt, Reihenfolge innerhalb jeder Gruppe wie im Buch. */
window.SL = window.SL || {};
SL.seiten = SL.seiten || {};
SL.bezirke = SL.bezirke || {};

SL.seiten["stadt/bezirke-intro"] = {
  titel: "Die Bezirke", buch: "core", s: 37,
  abschnitte: [
    { id: "bezirke", titel: "Die Bezirke", s: 37, html: "" }   /* S. 37 ist im Buch eine reine Titelseite (Illustration) */
  ]
};

SL.bezirke["slayers-row"] = {
  name: "Slayer’s Row", buch: "core", s: 38, motto: "",
  einleitung: "<p>Der Bezirk Slayer’s Row trägt seinen Namen zu Recht, denn hier landen die meisten Slayer zwischen zwei Aufträgen. Man findet Ruhe und Erholung, aber auch Hinweise auf die nächste Jagd. Die Straßen sind gepflastert und überfüllt, und die meisten Gebäude passen nebeneinander überhaupt nicht zusammen. Aber genau das macht den Charme der Row aus. Von den meisten Fraktionen merkt man hier wenig, denn die Slayer haben im Bezirk das Sagen, wenn auch nur inoffiziell. Slayer sind in der Regel bereit, für Ruhe und Ordnung zu sorgen, wenn sie dafür einen Bezirk haben, den sie ihr Zuhause nennen können.</p>",
  orte: [
    { nr: 1, name: "Slay a While", s: 39, text: "<p>Beliebtes Gasthaus der Slayer. Die erste Adresse, wenn man legale und illegale Arbeit sucht. Ein Kopfgeldbrett vorne hängt voller Aufträge, die sauber sind; in den Hinterzimmern gibt es die lukrativeren, aber weniger legalen Aufträge.</p>" },
    { nr: 2, name: "Fleshmarket", s: 39, text: "<p>Händler, die buchstäblich mit Fleisch aller Art handeln, auch mit dem von Monstern. Die Corpsers zerlegen Körper in ihre wesentlichen Bestandteile. Sie vollbringen Wunder mit dem, was man ihnen bringt – ein Slayer, der ein gejagtes Monster nicht völlig zerfleischt, hat also die Chance auf einen Bonus, wenn er ein paar Teile für den Markt bergen kann.</p>" },
    { nr: 3, name: "Blade Academy", s: 39, text: "<p>Die größte unabhängige Ausbildungshalle für Schwertkämpfer in der ganzen Stadt. Die meisten Klingen haben dort zumindest eine Zeit lang trainiert. Wer nicht durchfällt, arbeitet meist als Leibwache für eine der großen Magitechnik-Organisationen, für Adelsfamilien oder andere wohlhabende Eliten der Stadt. Die übrigen werden Slayer.</p>" },
    { nr: 4, name: "Blythe’s Boutique", s: 39, text: "<p>Ein kleiner Laden, eingezwängt zwischen zwei riesigen Kneipen. Blythe, dem der Laden gehört, wechselt das Sortiment jeden Tag. Manche finden das frustrierend, aber Slayer scheinen bei jedem Besuch genau das zu finden, was sie brauchen. Das einzige Problem: Blythe handelt lieber mit Abmachungen und Gefallen als mit Münzen – wer durch diese Tür geht, muss also damit rechnen, ein wenig Laufarbeit zu erledigen.</p>" }
  ],
  fraktionen: [],
  nsc: [],
  geruechte: [
    "Slayer werden tot in den Straßen und Gassen aufgefunden. Slayer sterben in ihrem Beruf ständig, doch dies ist ungewöhnlich, weil es in Slayer’s Row geschieht. Wenn man die Leichen findet, tragen ihre toten Gesichter immer ein breites Grinsen.",
    "Einige Slayer protzen mit mehr Münzen als sonst, meist nachdem sie den Fleshmarket verlassen haben. Die Münzen sind anders als alles, was man in der Row je gesehen hat. Grund zur Sorge – oder eine Gelegenheit, abzukassieren?",
    "Es gibt zahlreiche Berichte über Geschäfte in der Row, die gestört werden: Lieferungen kommen nie an, Kundschaft kauft nicht mehr ein. Wer oder was versucht, dem Bezirk zu schaden? Wer hasst die Slayer?"
  ],
  extra: []
};

SL.bezirke["wych-wood"] = {
  name: "Wych Wood", buch: "core", s: 40, motto: "",
  einleitung: "<p>Der inoffizielle Bezirk vieler Hexer (Arkanisten, Psioniker, Okkultisten usw.) in der Stadt und mit Sicherheit der Ort, an dem die meisten von ihnen auf einem Fleck leben. Viele glauben, der Bezirk habe seinen Namen von den Bäumen, die man darin findet. In Wahrheit liegt es daran, dass die Häuser der Einheimischen aus Holz gebaut sind und sich übereinanderstapeln, sodass sie sich wie Bäume verzweigen. Der Wych Wood ist einer der vertikalsten Bezirke der Stadt, und man sollte gut aufpassen, wohin man tritt, denn es ist ein entsetzlich tiefer Sturz bis zum Grund. Und wenn einen der Sturz nicht umbringt, dann die Bestien dort unten …</p>",
  orte: [
    { nr: 1, name: "Wych Walk", s: 41, text: "<p>Ein labyrinthartiger Wald im Zentrum des Bezirks. Spaziergänge hindurch fühlen sich meist länger an, als sie tatsächlich sind. Es gibt keinen besseren Ort, um die Wych Woods zu verstehen, denn die Einheimischen sagen, der Wald des Walk spiegle die aktuelle Stimmung und Stabilität des Bezirks wider, als könnten die Bäume sie spüren.</p>" },
    { nr: 2, name: "Weird Way", s: 41, text: "<p>Eine Reihe von Läden in den Hintergassen mit einigen der seltsamsten Waren, die ein Slayer brauchen könnte. Man mag dort Slayer, denn Slayer haben einzigartige Bedürfnisse und eigene einzigartige Gegenstände zu verkaufen. Hier findest du auch die Wyching Hour, eine bei den Einheimischen besonders beliebte Bar.</p>" },
    { nr: 3, name: "Lunar Bridge", s: 41, text: "<p>Die größte Brücke des Bezirks, deren Form und Größe sich allerdings mit dem Mondzyklus verändern. Bei Vollmond gibt es keinen besseren Weg, den Bezirk zu durchqueren. Doch während der Mond am Himmel abnimmt, werden die Möglichkeiten begrenzter – und gefährlicher.</p>" },
    { nr: 4, name: "Starry Night", s: 41, text: "<p>Ein beliebter Hexer-Club. Die Decke ist verzaubert und erzeugt die Illusion eines offenen, sternenübersäten Himmels. Wer die richtige Person kennt, kann himmlische Weissagungen kaufen. Drogen auch – selbst als Fremder.</p>" },
    { nr: 5, name: "Celeste Manor", s: 41, text: "<p>Sitz der Familie Celeste. Ein kleiner Privatwald umgibt das Anwesen. Auch wenn die Familie meist zurückgezogen lebt, schmeißt sie wirklich überirdische Feste – sofern man auf Hexerkram steht.</p>" }
  ],
  fraktionen: [],
  nsc: [],
  geruechte: [
    "Die Lunar Bridge hält sich in letzter Zeit nicht mehr an den Mondzyklus. Sie ist unberechenbar geworden – und eine Brücke, die ihre Form willkürlich ändert, ist ziemlich gefährlich.",
    "Einheimische berichten, sie fühlten sich bei ihrem täglichen Spaziergang durch den Walk beobachtet. Das schien keine große Sache zu sein – bis ein Mann aus der Gegend mit drei Schnittwunden quer über der Brust aus dem Wald kam, die Haut so bleich wie der Mond.",
    "Die Familie Celeste gibt ein riesiges Fest zum 10. Geburtstag ihres jüngsten Kindes. Alle werden da sein. Ein bestimmter Inquisitor wartet schon lange darauf, dass sich die Hexer der Wälder an einem Ort versammeln …"
  ],
  extra: []
};

SL.bezirke["librarium"] = {
  name: "Librarium", buch: "core", s: 42, motto: "",
  einleitung: "<p>Enge, labyrinthische Straßen verbinden uralte Bibliotheken, Buchhandlungen und Wissensarchive. Das Librarium ist einer der ältesten Bezirke der Stadt und vielleicht der einzige Ort, der ihren wahren Ursprung bewahrt. Slayer nutzen das Librarium als Ort der Recherche, um sich auf Bedrohungen vorzubereiten, die jenseits der Straßen des Bezirks lauern. Es wäre jedoch unklug, es für einen Ort des Friedens zu halten. Fraktionen kämpfen um Wissen, und zwischen den immer volleren Regalen lauern gefährliche Dinge.</p>",
  orte: [
    { nr: 1, name: "The Omphalos", s: 43, text: "<p>Der exakte Mittelpunkt des Bezirks, auf gewöhnlichem Weg fast unmöglich zu erreichen.</p>" },
    { nr: 2, name: "The Grand Hall of the Societe Bibliopolist", s: 43, text: "<p>Ein prunkvolles und doch beengtes Herrenhaus am Rand des Bezirks, das langsam von Büchern verschlungen wird, während die Sammlung wächst.</p>" },
    { nr: 3, name: "The Spine of St. Gallen", s: 43, text: "<p>Der Hauptsitz der Children of St. Gallen, eines heiligen Ordens, der sich um die vielen Bände und Schriftrollen des Bezirks kümmert.</p>" }
  ],
  fraktionen: [
    { name: "The Bibliopolist Society", s: 43, text: "<p>Buchhändler und Kaufleute, die entschieden gegen jene stehen, die die Bücher des Librariums der Welt vorenthalten wollen. Angeführt von Agrav Dean.</p>" },
    { name: "The Tomes", s: 43, text: "<p>Diese älteren Bibliothekare kennen die besten Wege durch die Regalreihen. Es gibt nur fünf von ihnen, aber wenn du einen findest, kann er dich vielleicht zum Omphalos bringen.</p>" }
  ],
  nsc: [
    { name: "The Fifth", rolle: "der fünfte Tome", s: 43, text: "<p>Der einzige Tome, den noch nie jemand gesehen hat. Das Gewisper über The Fifth nimmt zu – er ist der einzige Tome, der dich wirklich zum Omphalos bringen kann, ohne dass du dich für immer zwischen den Regalen verirrst.</p>" },
    { name: "Agrav Dean", rolle: "Oberhaupt der Bibliopolist Society", s: 43, text: "<p>Oberhaupt der Bibliopolist Society, jung und charmant. Weiß mehr darüber, was der Omphalos enthält, als Agrav Dean durchblicken lässt.</p>" }
  ],
  geruechte: [
    "Ein Hausmeister schwört, dass etwas aus einem Buch geklettert ist und seinen Gefährten gefressen hat – doch das Buch ist verschwunden, und der Gefährte wird vermisst. Vielleicht finden sich Hinweise im geborgenen Tagebuch des Gefährten.",
    "Es heißt, Agrav Dean liege nichts am Omphalos, sondern er begehre den Tome, der dorthin führt. Vielleicht gibt es uralte Fetzen, die dich zu ihm führen können.",
    "Eine neue Fraktion hat im Librarium ihre Spuren hinterlassen: Sie stiehlt Seiten aus Büchern und hinterlässt einen Tintenfleck in Form eines Wolfs. Zuerst schienen die Seiten willkürlich gewählt, doch manche glauben, dass sich ein Muster abzeichnet."
  ],
  extra: []
};

SL.bezirke["underground"] = {
  name: "Underground", buch: "core", s: 44, motto: "",
  einleitung: "<p>Nicht alle Bezirke heißen Besucher willkommen. Manche wollen nicht einmal, dass man von ihrer Existenz weiß. Der Underground liegt unter den Kopfsteinpflasterstraßen der Stadt. Dort unten prallt alte, tief vergrabene Technik auf die neue Technik von der Oberfläche. Kleine Häuser, die zugleich als Wohnung und als Hinterhofladen dienen, sind über die Oberfläche verstreut. Es ist dunkel, verrostet und alt, doch hier finden sich einige der lukrativsten illegalen Märkte. Wenn du den Weg hinein findest und die örtlichen Verbrecherorganisationen es zulassen, landest du vielleicht in einer Welt zwielichtiger Gelegenheiten.</p>",
  orte: [
    { nr: 1, name: "Rosie’s Inn", s: 45, text: "<p>Nimmt fast jeden auf, der durch die Tür kommt. Für Leute, die sich während ihres Aufenthalts mit Magitechnik ausstatten lassen wollen, gibt es ein „besonderes“ Angebot.</p>" },
    { nr: 2, name: "Guffin House of Trade", s: 45, text: "<p>Nicht nur ein Laden, sondern das erste Schwarzmarkt-Auktionshaus am Platz. Ein örtlicher Mob betreibt es und hat keinerlei Skrupel, reiche Touristen wie Einheimische übers Ohr zu hauen.</p>" },
    { nr: 3, name: "The Zoo", s: 45, text: "<p>Einer der wenigen Orte in der Stadt, an denen man aktiv versucht, Monster zu zähmen. Nicht aus edlen Gründen, sondern weil sie sich teuer verkaufen. Wer will schon keinen Werwolf als Haustier oder einen Troll als Leibwächter?</p>" }
  ],
  fraktionen: [],
  nsc: [
    { name: "Grace Eversten", rolle: "Jugendliche aus der Gegend", s: 45, text: "<p>Eine Jugendliche aus der Gegend, die die Angewohnheit hat, alle möglichen Gespräche zu belauschen. Sie weiß mehr als die meisten hier.</p>" },
    { name: "Polly and Andi", rolle: "Laden für seltene Technik", s: 45, text: "<p>Betreiben einen Laden, der auf Verkauf und Reparatur seltener Technik spezialisiert ist. Großartig für Reparaturen, aber auch in Schwierigkeiten mit den örtlichen Banden, die ihre Waren sabotieren.</p>" },
    { name: "Kalaveen Criri", rolle: "Marktstand-Besitzerin", s: 45, text: "<p>Alt und schnippisch, besitzt aber drei Marktstände, an denen sie verkauft, was immer ihr in die Finger kommt. So viel Verkaufsfläche bekommt man nicht ohne Beziehungen – Beziehungen zum Guffin House.</p>" },
    { name: "Tomous Nik", rolle: "Informationshändler", s: 45, text: "<p>Handelt eher mit Informationen als mit Waren. Tomous kann dir helfen, dir einen Überblick zu verschaffen, oder weiß, was wirklich vor sich geht. Aber Vorsicht: Er ist dem Geld treuer als allem anderen.</p>" }
  ],
  geruechte: [
    "Der Zoo ist an der Oberfläche immer beliebter geworden, und nun versuchen Leute, weitere „gezähmte“ Monster mit nach oben zu bringen. Was bedeutet das für einen Slayer?",
    "Im Underground heimische Monster greifen jede zweite Nacht an. Sie gehen systematisch vor und haben es offenbar auf etwas Bestimmtes abgesehen.",
    "Einer der Mobs setzt Monster ein, um reiche Leute von der Oberfläche zu entführen. Nachts hört man Schreie unter den Dielen von Rosie’s. Manche meinen, die Monster hätten eben einen erlesenen Geschmack, andere glauben, die Entführten gäben gute Versuchskaninchen für neue Magitechnik ab.",
    "Jemand mit einer Rechnung zu begleichen hat den Zoo freigelassen, und nun suchen alle Deckung. Grace weiß vielleicht etwas darüber, denn sie verbringt viel Zeit dort."
  ],
  extra: []
};

SL.bezirke["chromatic-bazaar"] = {
  name: "Chromatic Bazaar", buch: "core", s: 46, motto: "",
  einleitung: "<p>Der Chromatic Bazaar ist ein schwindelerregender, farbenfroher Bezirk, in dem man alles Alchemistische kaufen kann. Händler, Alchemisten, Künstler und viele mehr streifen zwischen den Zelten umher, auf der Suche nach wertvollen Bestandteilen und Zutaten – nach allem, was ihnen ihre nächste große Entdeckung ermöglicht. Der Bazaar wird von einer Reihe von Kanälen durchzogen, deren farbiges Wasser schnelles und bequemes Vorankommen im Bezirk erlaubt – solange man es sich mit den Skippers nicht verscherzt. Genieße den Bazaar, hier findest du garantiert das Unerwartete!</p>",
  orte: [
    { nr: 1, name: "Fortuna Fountain", s: 47, text: "<p>Ein Brunnen mit vier Statuen, die jeweils eine andersfarbige Flüssigkeit in ein Becken darunter gießen. Die Flüssigkeiten ändern sich je nachdem, was in dieser Woche im Bazaar gebraut wird.</p>" },
    { nr: 2, name: "Color Wheel", s: 47, text: "<p>Eine örtliche Tränke, die alles verkauft außer Wasser. Unter Skippers ist es Brauch, „das Rad zu drehen“ und zu versuchen, an einem Abend jedes Getränk auf der Karte zu trinken.</p>" },
    { nr: 3, name: "The Facet", s: 47, text: "<p>Ein Laden mit Waren rund um die Kunst, Aggregatzustände der Materie umzuwandeln. Seine Spezialität ist ein langsames Tropfverfahren, das harmlose Tinten in wertvolle Edelsteine verwandelt.</p>" }
  ],
  fraktionen: [
    { name: "Skippers", s: 47, text: "<p>Sie befahren und unterhalten die Kanäle und führen Buch über deren Veränderungen. Es heißt, sie kennen alle verborgenen Wasserwege und können dich gegen Bezahlung überallhin bringen – solange es dort Wasser gibt.</p>" },
    { name: "Carnival", s: 47, text: "<p>Eine Truppe von Gauklern und Halunken. Manche sagen, sie seien die tödlichen Harlekine, die ihre Vorstellungen als Tarnung für die verschiedensten Verbrechen nutzen.</p>" },
    { name: "Philosophers", s: 47, text: "<p>Dieser Alchemistengilde kann man nur auf Einladung beitreten. Um ihre Aufmerksamkeit zu erregen, muss man nicht nur kreativ, sondern auch gefährlich sein. Die letzte Person, die eine Einladung erhielt, verwandelte Blei in Gold – so heißt es zumindest.</p>" }
  ],
  nsc: [
    { name: "Red Roger", rolle: "", s: 47, text: "<p>Red Roger sieht bei jeder Begegnung anders aus, aber man erkennt Red Roger an den markanten roten Augen.</p>" },
    { name: "Abbas", rolle: "führender Philosopher", s: 47, text: "<p>Einer der führenden Philosophers, um den sich Gerüchte über seine angebliche Unsterblichkeit ranken. Er teilt die Dinge in nützlich und nutzlos ein. Bete, dass er dich für nützlich hält.</p>" }
  ],
  geruechte: [
    "Red Roger ist ein Kollektiv, und zwar eines, das mit Abmachungen statt mit Münzen handelt. Kürzlich hat jemand einen schlechten Handel mit Red Roger abgeschlossen und braucht Hilfe, um aus der Schuld herauszukommen.",
    "In den Kanälen wächst etwas heran. Die beunruhigendsten Gerüchte handeln von Kreaturen, die aus dem chemischen Wasser der Kanäle bestehen.",
    "The Facet ist ein Ort der Wunder. Es heißt, man könne ihn auf die eine Weise betreten und als eine wahrere Version seiner selbst wieder herauskommen. Ein örtlicher Alchemist möchte, dass du an seiner Stelle hineingehst, um herauszufinden, was hinter dem Geheimnis des Ladens steckt, und ist bereit, dafür zu bezahlen."
  ],
  extra: []
};

SL.bezirke["agora"] = {
  name: "Agora", buch: "core", s: 48, motto: "",
  einleitung: "<p>Agora ist einer der ältesten Bezirke der Stadt. Bauwerke wie das Colosseum und das Amphitheater lassen erahnen, wie das Leben in der Stadt vor langer Zeit gewesen sein muss. Heute stehen sie noch immer fest und bilden den Mittelpunkt eines Bezirks voller wunderschöner Gärten, Häuser aus meisterhaft behauenem Stein und einer Bevölkerung, die weiß, wie wichtig es ist, das Leben zu genießen. Viele in der Stadt reisen mindestens einmal im Leben nach Agora, um eine Vorstellung zu besuchen oder die spektakulären Wettkämpfe in Kraft und Geschick zu verfolgen.</p>",
  orte: [
    { nr: 1, name: "Colosseum", s: 49, text: "<p>Vor Ewigkeiten erbaut, aber hervorragend instand gehalten. Hier finden regelmäßig Geschicklichkeitswettbewerbe statt. Einheimische wie Slayer nehmen daran teil, in der Hoffnung auf Ruhm, Ansehen und natürlich Münzen.</p>" },
    { nr: 2, name: "Three-Headed Hydra", s: 49, text: "<p>Die erste Adresse für Feiern und ausgelassene Gelage nach den Spielen im Colosseum. Ihren Namen hat die Taverne von den Drillingen, die sie führen. Trag bei deinem Besuch unbedingt die Farben deines Teams!</p>" },
    { nr: 3, name: "Bathhouses of Agora", s: 49, text: "<p>Diese Badehäuser nutzen natürliches heißes Quellwasser, das es nur in diesem Bezirk gibt, und gewähren einen Blick in eine frühere Zeit. Besucher halten sie für einen Ort des Luxus; hier reiben sich Slayer und Einheimische die Schultern und entspannen nach einem langen Tag. Auch ein großartiger Ort, um bequem ein Geschäft auszuhandeln.</p>" },
    { nr: 4, name: "The Amphitheater", s: 49, text: "<p>Ein großes Freilufttheater, in dem Einheimische Musik, Theaterstücke und andere Unterhaltung für alle darbieten. Zu einer festgelegten Zeit darf die Bühne von jedem genutzt werden, der möchte. Aufstrebende Talente aus Opaline zieht es zum Amphitheater, denn sie wissen, auf welch ruhmreiche Geschichte es in der Welt der Unterhaltung zurückblickt.</p>" }
  ],
  fraktionen: [
    { name: "The Muses", s: 49, text: "<p>Eine beliebte Theatertruppe. Das Amphitheater ist bis auf den letzten Platz gefüllt, wenn sie eines ihrer legendären Stücke aufführen. Viele der Stücke sind prophetisch, und meistens werden sie wahr.</p>" }
  ],
  nsc: [
    { name: "The Titan", rolle: "Champion des Colosseums", s: 49, text: "<p>Eine örtliche Legende und mehrfacher Sieger der Spiele im Colosseum. Hat noch nie einen Kampf verloren, niemals. Fordert besonders gern Slayer heraus, wenn sie Agora besuchen.</p>" }
  ],
  geruechte: [
    "Das Colosseum veranstaltet ein besonderes Ereignis, an dem nur Slayer teilnehmen dürfen. Ruhm, Bewunderung und ein riesiger Haufen Münzen sind nur ein paar Spiele entfernt.",
    "Gerüchte kursieren, und Dramen auf der Bühne des Amphitheaters erzählen von den Spukgärten des Bezirks und warnen jeden, der sie nachts besuchen will. Die meisten halten das für unterhaltsame Gespenstergeschichten, doch du vermutest, dass ein wahrer Kern darin steckt.",
    "Zeugen berichten, dass der Titan vor den Spielen immer die Badehäuser besucht. Ein Ritual vor dem Kampf – oder steckt etwas anderes dahinter?"
  ],
  extra: []
};

SL.bezirke["wharf"] = {
  name: "The Wharf", buch: "core", s: 50, motto: "",
  einleitung: "<p>Hunderte Plattformen, durch Hängebrücken miteinander verbunden, heben und senken sich mit dem dunklen Wasser unter ihnen. The Wharf ist ein Meer mitten in der Stadt, doch das Wasser wurde von fleißigen Seeleuten, Händlern und anderen zugedeckt, die sich hier ein Zuhause geschaffen haben. Der Geruch von Meerwasser mischt sich mit dem Klang gesungener Shantys. Die steigende Flut hebt in The Wharf alle Schiffe – und das bedeutet Gelegenheiten für dich, wenn du dir Seebeine wachsen lassen kannst.</p>",
  orte: [
    { nr: 1, name: "The Dive", s: 51, text: "<p>Streng bewachte Stellen, an denen mutige Seelen in den Abgrund unter den schwimmenden Plattformen tauchen, auf der Suche nach längst verlorenen Schätzen.</p>" },
    { nr: 2, name: "Moleskine’s Cabaret", s: 51, text: "<p>Im Cabaret läuft immer eine Vorstellung. Seeleute im Ruhestand werfen sich in ihre beste Kleidung und sehen sich eine Show an, während in den Hinterzimmern bei Geschäften Schätze, Geheimnisse und mehr den Besitzer wechseln.</p>" },
    { nr: 3, name: "Lieutenant’s Lighthouse", s: 51, text: "<p>Ein hoch aufragendes Bauwerk in der Mitte des Bezirks. Seit das Meer mit schwimmenden Plattformen bedeckt ist, ist es überflüssig. Trotzdem ist sein Licht nie ausgegangen.</p>" },
    { nr: 4, name: "The Rising Tide", s: 51, text: "<p>Ein „Herrenhaus“ aus mehreren Plattformen, die zusammengebunden und übereinandergestapelt sind. Nur wenige dürfen hinein oder sich auch nur in seiner Nähe aufhalten. Es heißt, hier lebten die einstigen Piratenfürsten, die früher über das Meer unter deinen Füßen herrschten.</p>" }
  ],
  fraktionen: [
    { name: "Broken Sails", s: 51, text: "<p>Eine Gruppe ehemaliger Seeleute, die sich schon vor Generationen aus diesem Beruf zurückgezogen haben. Sie haben es geschafft, diese Fähigkeiten umzumünzen, und betreiben nun das führende Schmuggelunternehmen der Stadt.</p>" }
  ],
  nsc: [
    { name: "Captain „Sterling“", rolle: "Anführer der Broken Sails", s: 51, text: "<p>Führt die Broken Sails an. Gibt sich als ehrbares Mitglied des Bezirks. Wer den Captain verärgert, wird meist am Grund eines Dive gefunden.</p>" },
    { name: "Dockmaster", rolle: "", s: 51, text: "<p>Einer der wenigen Menschen, die dir zwischen all dem Treibgut, aus dem The Wharf besteht, ein tatsächlich funktionstüchtiges Schiff beschaffen können.</p>" },
    { name: "The Trigger", rolle: "Büchsenmacher", s: 51, text: "<p>Ein Büchsenmacher vom allerhöchsten Kaliber. Zwar hat The Trigger noch nicht herausgefunden, wie man den Revolver eines Revolverhelden baut, doch manche seiner Waffen kommen dem gefährlich nahe.</p>" }
  ],
  geruechte: [
    "Letzte Nacht ist das Licht des Leuchtturms ausgegangen – zum ersten Mal, soweit sich irgendein Lebender erinnern kann. In der Dunkelheit sind die Monster der Tiefe an die Oberfläche zurückgekehrt.",
    "Bei einem kürzlichen Tauchgang durch das Treibgut hat der Dockmaster ein legendäres Schiff gefunden. Das einzige Problem: Es spukt darauf ganz, ganz gewaltig.",
    "Die letzten fünf Leute, die zu einem Dive aufgebrochen sind, sind nicht zurückgekehrt. Es ist gefährliche Arbeit, klar, aber so schlimm war es noch nie. Da unten ist etwas, und die Leute von The Wharf wollen, dass Slayer sich darum kümmern."
  ],
  extra: []
};
