// Slayers – Bestiarium, Teil 1 (Grundbuch S. 74–80, Gassentroll bis Geist)
window.SL = window.SL || {};
SL.monster = SL.monster || [];

SL.monster.push({ id: "gassentroll", name: "Gassentroll", en: "Alley Troll", lp: 17, tempo: 4, buch: "core", s: 74,
  quelle: "bestiarium",
  text: "Stadttrolle haben Haut wie Stein und sind die Beschützer des Gassennetzes, aus dem jeder Bezirk besteht. Ältere Trolle sind größer, gemeiner und verlangen mehr dafür, dass man ihre Straßen betritt.",
  passiv: [
    ["Wegzoll", "Würfelt ein Slayer bei einem Straße-Wurf mehr als die aktuellen LP des Trolls, hört der Troll auf zu kämpfen und verhandelt stattdessen mit den Slayern."],
    ["Wut", "Immer wenn der Gassentroll auf einmal mehr als 3 Schaden erleidet, steigt sein Tempo um 1."]
  ],
  aktionen: { n: "3", zusatz: "+ BEWEGUNG", liste: [
    ["Keule", "2W8. Nahkampf. 2 Schaden pro Treffer."],
    ["Brüllen", "1W6. Alle Slayer in Nah-Reichweite haben in ihrem nächsten Zug 1 Aktion weniger."],
    ["Tor", "Errichtet eine etwa 5 m (15 Fuß) hohe Steinmauer zwischen zwei beliebigen Wänden in Sichtweite."]
  ] }
});

SL.monster.push({ id: "bandit", name: "Bandit", en: "Bandit", lp: 3, tempo: 3, buch: "core", s: 75,
  quelle: "bestiarium",
  text: "Sie tragen kaum mehr als Lumpen am Leib und kleine Klingen bei sich und sind in großer Zahl gefährlich.",
  aktionen: { n: "1", zusatz: "+ BEWEGUNG", liste: [
    ["Schlitzen", "1W6. Nahkampf. 1 Schaden pro Treffer, +1, wenn er von hinten angreift."],
    ["Unfair kämpfen", "1W6. Nahkampf. Angriffe gegen den Slayer erfolgen bis zum Ende des nächsten Zuges des Ziels mit Vorteil."]
  ] },
  reaktion: [
    ["Verzweiflung", "Fällt der Bandit auf 1 LP, setzt er sofort Schlitzen gegen einen Slayer in Nahkampf-Reichweite ein."]
  ]
});

SL.monster.push({ id: "banditenanfuehrer", name: "Banditenanführer", en: "Bandit Leader", lp: 6, tempo: 4, buch: "core", s: 75,
  quelle: "bestiarium",
  text: "Mit einem echten Schwert und gehärtetem Leder ausgerüstet, sind sich diese Anführer nicht zu schade, ihre Untergebenen zu opfern.",
  aktionen: { n: "1", zusatz: "+ BEWEGUNG", liste: [
    ["Stechen", "1W6. Nahkampf. 2 Schaden pro Treffer."],
    ["Anfeuern", "Bis zum Ende des nächsten Zuges des Anführers erhalten alle Banditen +1 auf Angriffswürfe oder Schaden."]
  ] },
  reaktion: [
    ["Befehl", "Stirbt ein Bandit, befiehlt der Anführer einem Banditen, Schlitzen gegen einen Slayer in Nahkampf-Reichweite einzusetzen."]
  ]
});

SL.monster.push({ id: "blinkhund", name: "Blinkhund", en: "Blink Dog", lp: 7, tempo: 6, buch: "core", s: 75,
  quelle: "bestiarium",
  text: "In wallenden Rauch gehüllt, können sich diese Dämonen selbst und alle, die sie berühren, quer über das Schlachtfeld teleportieren.",
  passiv: [
    ["Blinzeln", "Immer wenn der Blinkhund Schaden erleidet, bewegt er sich zu seinem Angreifer und setzt Klaue gegen ihn ein."]
  ],
  aktionen: { n: "1", zusatz: "+ BEWEGUNG", liste: [
    ["Klaue", "1W6. Nahkampf. 1 Schaden pro Treffer."],
    ["Ziehen", "1W6. Nahkampf. Blinkhund und Slayer teleportieren sich an einen Ort in Nah- oder Fern-Reichweite."]
  ] }
});

SL.monster.push({ id: "knochenpriester", name: "Knochenpriester", en: "Bone Priest", lp: 9, tempo: 5, buch: "core", s: 76,
  quelle: "bestiarium",
  text: "Nach einem Pakt mit den Mächten des Jenseits sprechen diese „Priester“ für ihre Anhänger: die Knochen unter unseren Füßen.",
  aktionen: { n: "2", zusatz: "+ BEWEGUNG", liste: [
    ["Beschwören", "Erweckt ein Skelett (siehe {S:85}) aus dem Boden. Es darf in dieser Runde am Ende der Zugreihenfolge handeln."],
    ["Gliederschmerz", "Nah. Die Knochen des Ziel-Slayers schmerzen. Alle Aktionen, die er in seinem nächsten Zug ausführt, erfolgen mit Nachteil."],
    ["Zersplittern", "Nah. Ein Ziel-Skelett zerspringt in Stücke und verursacht bei allen in Nahkampf-Reichweite Schaden in Höhe seiner aktuellen LP."]
  ] }
});

SL.monster.push({ id: "uhrwerkmoerder", name: "Uhrwerkmörder", en: "Clockwork Killer", lp: 10, tempo: 8, buch: "core", s: 76,
  quelle: "bestiarium",
  text: "Ein Automat in Menschengestalt, jedoch aus Metall und surrenden Motoren. Meist werden sie als Auftragsmörder eingesetzt und arbeiten für den, der sie gebaut hat.",
  passiv: [
    ["Sprungfeder", "Darf in jedem Zug zwei Bewegungsaktionen statt einer ausführen."]
  ],
  aktionen: { n: "2", zusatz: "+ BEWEGUNG", liste: [
    ["Aufziehen", "Im nächsten Zug führt er keine Aktionen, Reaktionen oder Bewegungen aus. In jedem Zug danach darf der Uhrwerkmörder für den Rest des Kampfes 3 Aktionen pro Zug ausführen."],
    ["Schrapnell", "2W6. Nah. 2 Schaden pro Treffer beim Slayer und bei allen in dessen Nahkampf-Reichweite."],
    ["Aufschlitzen", "1W8. Nahkampf. 2 Schaden pro Treffer oder 3 Schaden, wenn der Slayer höchstens die Hälfte seiner LP hat."]
  ] },
  reaktion: [
    ["Anpassen", "Nachdem der Uhrwerkmörder Schaden erlitten hat, erfolgt der nächste Angriff gegen ihn mit Nachteil."]
  ]
});

SL.monster.push({ id: "leichenriese", name: "Leichenriese", en: "Corpse Giant", lp: 12, tempo: 2, buch: "core", s: 77,
  quelle: "bestiarium",
  text: "Eine Abscheulichkeit aus zusammengenähten Leichen. Wer würde so etwas erschaffen?",
  aktionen: { n: "2", zusatz: "+ BEWEGUNG", liste: [
    ["Zerschmettern", "1W10. Nahkampf. 3 Schaden pro Treffer."],
    ["Verschlingen", "Nahkampf. Verzehrt jemanden – Verbündeten oder Feind – mit 2 LP oder weniger und heilt ebenso viele LP."]
  ] },
  reaktion: [
    ["Explodieren", "Stirbt der Leichenriese, explodiert er und verursacht 2 Schaden bei allen in Nahkampf- oder Nah-Reichweite."]
  ]
});

SL.monster.push({ id: "kriecher", name: "Kriecher", en: "Creep", lp: 5, tempo: 3, buch: "core", s: 77,
  quelle: "bestiarium",
  text: "Eine rasch wachsende Pflanze in Menschengestalt, die Stein zersetzt und jeden erwürgt, den sie in die „Hände“ bekommt. Viele glauben, sie sei das Symptom einer Krankheit, die die Stadt befallen hat.",
  passiv: [
    ["Füttere mich", "Hat ein Kriecher einem Slayer Schaden zugefügt, führt er alle seine Angriffe gegen diesen Slayer mit Vorteil aus."]
  ],
  aktionen: { n: "1", zusatz: "+ BEWEGUNG", liste: [
    ["Umschlingen", "1W8. Nah. Der Ziel-Slayer hat in seinem nächsten Zug 1 Aktion weniger."],
    ["Gift", "1W6. Nahkampf. 1 Schaden pro Treffer. Der Slayer verliert für den Rest des Kampfes jedes Mal 1 LP, wenn er bei einer Angriffsaktion einen Fehlschlag hat."]
  ] },
  reaktion: [
    ["Erwürgen", "Wird ein Slayer in Nahkampf-Reichweite von Umschlingen getroffen, führt der Kriecher einen Gift-Angriff gegen ihn aus."]
  ]
});

SL.monster.push({ id: "doktor", name: "Doktor", en: "“Doctor”", lp: 8, tempo: 6, buch: "core", s: 78,
  quelle: "bestiarium",
  text: "Das Geräusch flatternder Flügel ist immer zu hören, bevor ein „Doktor“ in Umhang und Maske erscheint. Sie behandeln eine Krankheit, die ihrer Überzeugung nach jeder in der Stadt hat.",
  passiv: [
    ["Eitern", "Jeder Slayer in Nah-Reichweite erleidet zu Beginn seines Zuges 1 Schaden."]
  ],
  aktionen: { n: "1", zusatz: "+ BEWEGUNG", liste: [
    ["Transfusion", "1W6. Nahkampf. 2 Schaden pro Treffer, und der Doktor erhält ebenso viele LP."],
    ["Injektion", "Nahkampf. Das Ziel erhält +1 auf sein Tempo. Alle Aktionen, die es im nächsten Zug ausführt, erfolgen mit Vorteil."]
  ] }
});

SL.monster.push({ id: "unheilsprophet", name: "Unheilsprophet", en: "Doom Prophet", lp: 6, tempo: 5, buch: "core", s: 78,
  quelle: "bestiarium",
  text: "In zerlumpte Roben gehüllt, doch mit Augen hell wie die Sonne. Im Kopf des Propheten tickt eine Uhr. Wenn sie abläuft, ist das Ende der Welt gekommen.",
  passiv: [
    ["Wahnhafte Prophezeiungen", "Alle Slayer in Nah-Reichweite des Unheilspropheten führen ihre Angriffsaktionen mit Nachteil aus."]
  ],
  aktionen: { n: "KEINE", zusatz: "+ BEWEGUNG", liste: [] },
  reaktion: [
    ["Es kommt, wie es kommen muss", "Hat der Unheilsprophet 3 oder weniger LP, bricht die Endzeit an. Lebt er zu Beginn seines nächsten Zuges noch, explodiert er und verursacht 5 Schaden bei allen in Nah-Reichweite."]
  ]
});

SL.monster.push({ id: "dryade", name: "Dryade", en: "Dryad", lp: 3, tempo: 3, buch: "core", s: 79,
  quelle: "bestiarium",
  text: "Auf den ersten Blick wirken sie wie jeder andere Mensch – bis man ihr Revier betritt und sie das Monster zeigen, das darunter verborgen ist. Äußerst territoriale Wesen, die einen Teil eines Bezirks als ihr Revier beanspruchen und ihn mit ihrem Leben verteidigen.",
  passiv: [
    ["Zuflucht", "Dryaden schützen einen gewählten Ort innerhalb eines Bezirks. Solange sie sich an diesem Ort befinden, können sie nicht mehr als 1 Schaden pro Treffer erleiden."]
  ],
  aktionen: { n: "1", zusatz: "+ BEWEGUNG", liste: [
    ["Zorn der „Natur“", "1W6. Beschwört eine Erscheinung der Natur des Bezirks. Wähle einen Effekt:<br>▸ 1 Schaden bei allen in Nah-Reichweite der Dryade<br>▸ Alle in Nah-Reichweite der Dryade heilen 1 LP<br>▸ Niemand in Nah-Reichweite der Dryade kann sich bewegen"]
  ] },
  reaktion: [
    ["Sammeln", "Stirbt eine Dryade, würfle 1W4. Bei einem Treffer tritt eine weitere Dryade dem Kampf bei."]
  ]
});

SL.monster.push({ id: "flammenhand", name: "Flammenhand", en: "Flame Hand", lp: 9, tempo: 4, buch: "core", s: 79,
  quelle: "bestiarium",
  text: "Beschwörer arkanen Feuers. Sie würden die Stadt gern brennen sehen und auf der Asche tanzen.",
  passiv: [
    ["Den Scheiterhaufen entzünden", "Immer wenn die Flammenhand Schaden erleidet, setzt sie den Boden unter ihrem Angreifer in Brand."],
    ["Im Feuer geschmiedet", "Solange die Flammenhand in Feuer steht, heilt sie zu Beginn ihres Zuges 1 LP."]
  ],
  aktionen: { n: "2", zusatz: "+ BEWEGUNG", liste: [
    ["Flammenstoß", "1W6. 1 Schaden pro Treffer bei jedem Slayer in Nah-Reichweite."],
    ["Einhüllen", "1W4. Nahkampf. Bei einem Treffer fängt das Ziel Feuer und erleidet für den Rest des Kampfes zu Beginn seines Zuges 2 Schaden. Ein erfolgreicher Gewandt- oder Heilen-Wurf beendet diesen Effekt."]
  ] },
  reaktion: [
    ["Verachtung", "Erleidet die Flammenhand Schaden durch einen Slayer in Nahkampf-Reichweite, erleidet dieser Slayer 1 Schaden."]
  ]
});

SL.monster.push({ id: "gargoyle", name: "Gargoyle", en: "Gargoyle", lp: 10, tempo: 4, buch: "core", s: 80,
  quelle: "bestiarium",
  text: "Gewaltige Wesen aus Stein, geformt wie Monster und Krieger. Man sagt, sie seien die natürlichen Wächter der Stadt, während diese sich immer weiter über unsere Welt ausbreitet.",
  aktionen: { n: "2", zusatz: "+ BEWEGUNG", liste: [
    ["Prankenhieb", "1W8. Nahkampf. 2 Schaden pro Treffer."],
    ["Ausbessern", "Heilt 3 LP."]
  ] },
  reaktion: [
    ["Zertrümmern", "Hat ein Slayer in Nahkampf-Reichweite bei einem Angriff einen Fehlschlag, verursacht der Gargoyle 1 Schaden."],
    ["Raserei", "Bei 5 LP oder weniger steigt sein Tempo um +2."]
  ]
});

SL.monster.push({ id: "geist", name: "Geist", en: "Ghost", lp: 6, tempo: 3, buch: "core", s: 80,
  quelle: "bestiarium",
  text: "Gespenstische Überreste jener, die Unerledigtes zurückgelassen haben.",
  passiv: [
    ["Körperlos", "Angriffe mit physischen Waffen verursachen nur 1 Schaden pro Treffer."]
  ],
  aktionen: { n: "1", zusatz: "+ BEWEGUNG", liste: [
    ["Heimsuchen", "1W6. Nahkampf und Nah. Fährt in den Körper eines Slayers. Dieser Slayer erleidet zu Beginn jedes Zuges 1 Schaden, bis der Geist mit einem Heilen-Wurf ausgetrieben wird."],
    ["Eiseskälte", "1W8. Nahkampf. 1 Schaden pro Treffer, und der Slayer kann sich in seinem nächsten Zug nicht bewegen."]
  ] }
});
