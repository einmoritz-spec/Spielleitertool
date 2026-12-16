// Slayers – Bestiarium, Teil 2 (Grundbuch S. 80–87, Ghul bis Lindwurm)
window.SL = window.SL || {};
SL.monster = SL.monster || [];

SL.monster.push({ id: "ghul", name: "Ghul", en: "Ghoul", lp: 7, tempo: 6, buch: "core", s: 80,
  quelle: "bestiarium",
  text: "Feige Bestien, die totes Fleisch verschlingen und deren Gift selbst den schnellsten Slayer verlangsamen kann.",
  passiv: [
    ["Kauen", "Heilt 1 LP, wann immer dieser Ghul einem Slayer Schaden zufügt."]
  ],
  aktionen: { n: "2", zusatz: "+ BEWEGUNG", liste: [
    ["Faulige Klaue", "1W8. Nahkampf. 2 Schaden pro Treffer, und die nächste Angriffsaktion des Slayers erfolgt mit Nachteil."],
    ["Sprung", "Springt auf einen Slayer in Nah-Reichweite. Der Slayer legt einen Gewandt-Wurf ab und erleidet bei einem Fehlschlag 2 Schaden, bei einem Treffer 0 Schaden."]
  ] }
});

SL.monster.push({ id: "riesenspinne", name: "Riesenspinne", en: "Giant Spider", lp: 10, tempo: 4, buch: "core", s: 81,
  quelle: "bestiarium",
  text: "Jede Spinne trägt Zeichnungen, die einzigartig für den Bezirk sind, den sie ihr Zuhause nennt. Sie spinnen ihre Netze in den Gassen und der Kanalisation der Stadt und warten darauf, dass ihnen ein Abendessen ins Netz geht – oder ein Slayer.",
  passiv: [
    ["Giftig", "Jeder Slayer, dem die Riesenspinne Schaden zufügt, erleidet am Ende seines Zuges 1 Schaden. Der Effekt endet mit einem Heilen-Wurf."]
  ],
  aktionen: { n: "1", zusatz: "+ BEWEGUNG", liste: [
    ["Biss", "2W6. Nahkampf. 1 Schaden pro Treffer."],
    ["Umgarnen", "Alle Slayer in Nah-Reichweite legen einen Gewandt-Wurf ab. Bei einem Fehlschlag können sie sich in ihrem nächsten Zug nicht bewegen. Der Effekt endet mit einem Kraft-Wurf."]
  ] },
  reaktion: [
    ["Flucht", "Erleidet die Riesenspinne durch einen Treffer mehr als 3 Schaden, verringert sie den Schaden um 1 und führt eine freie Bewegungsaktion aus."]
  ]
});

SL.monster.push({ id: "goblin", name: "Goblin", en: "Goblin", lp: 3, tempo: 4, buch: "core", s: 81,
  quelle: "bestiarium",
  text: "Jeder Bezirk hat Goblins, und ihr Aussehen passt zum jeweiligen Bezirk. Die meisten wollen nur Unfug treiben, doch manchmal gehen sie zu weit, und die Slayer müssen eingreifen.",
  sonst: [ { titel: "Besonderheit", text: "Die Goblins sollten eine einzigartige Aktion haben, die zum Thema des Bezirks passt." } ],
  passiv: [
    ["Unfug", "Solange es mehr Goblins als Slayer gibt, dürfen die Goblins ihren Zug zu einem beliebigen Zeitpunkt der Zugreihenfolge ausführen."]
  ],
  aktionen: { n: "1", zusatz: "+ BEWEGUNG", liste: [
    ["Piken", "1W4. Nahkampf. 1 Schaden pro Treffer."],
    ["Schlinge", "1W6. Nah. Der Slayer verheddert sich. Seine nächste Angriffsaktion erfolgt mit Nachteil."]
  ] }
});

SL.monster.push({ id: "harlekin", name: "Harlekin", en: "Harlequin", lp: 4, tempo: 7, buch: "core", s: 82,
  quelle: "bestiarium",
  text: "Diese maskierten fahrenden Schauspieler erzählen Geschichten aus den vielen Historien der Stadt. Doch das ist alles nur Fassade, um von den Morden und Diebstählen abzulenken, die sie begehen, wenn sie euren Bezirk besuchen.",
  passiv: [
    ["Truppe", "Befindet sich ein weiterer Harlekin in Nah-Reichweite, erhält dieser Harlekin 1 zusätzliche Bewegung."]
  ],
  aktionen: { n: "1", zusatz: "+ BEWEGUNG", liste: [
    ["Bühnenkampf", "1W6. Nahkampf. 1 Schaden pro Treffer."],
    ["Schlussvorhang", "1W4. Nahkampf. Bei einem Treffer ist ein Ziel-Slayer mit 2 LP oder weniger tot."]
  ] },
  reaktion: [
    ["Purzeln", "Nachdem er Schaden erlitten hat, führt der Harlekin sofort eine Bewegungsaktion aus."]
  ]
});

SL.monster.push({ id: "inquisitor", name: "Inquisitor", en: "Inquisitor", lp: 6, tempo: 4, buch: "core", s: 82,
  quelle: "bestiarium",
  text: "Die maskierten Inquisitoren haben sich selbst zum Gesetz erklärt, wenn es um die Jagd auf „Hexer“ geht.",
  aktionen: { n: "2", zusatz: "+ BEWEGUNG", liste: [
    ["Hexerfesseln", "1W6. Nahkampf. Der Slayer kann keine Zauber wirken, bis der Inquisitor getötet ist."],
    ["Einschüchtern", "1W6. Nah. Alle Slayer müssen in ihrem nächsten Zug eine Bewegungsaktion vom Inquisitor weg ausführen."],
    ["Schießen", "1W6. Nah und Fern. 1 Schaden pro Treffer."],
    ["Schlitzen", "1W6. Nahkampf. 2 Schaden pro Treffer."]
  ] }
});

SL.monster.push({ id: "pesthund", name: "Pesthund", en: "Plague Hound", lp: 5, tempo: 6, buch: "core", s: 83,
  quelle: "bestiarium",
  text: "Lachende Hunde, angeblich Diener eines Seuchengottes, den die Stadt vergessen hat.",
  passiv: [
    ["Rudel", "Hunde können zwei Bewegungsaktionen ausführen, solange sie einen anderen Hund sehen können."]
  ],
  aktionen: { n: "1", zusatz: "+ BEWEGUNG", liste: [
    ["Zuschnappen", "1W6. Nahkampf. 1 Schaden pro Treffer. Der Slayer führt seine nächste Aktion mit Nachteil aus."],
    ["Gallengebell", "Nah. Der Slayer und alle in seiner Nahkampf-Reichweite legen einen Gewandt-Wurf ab. Bei einem Fehlschlag erleiden sie 1 Schaden, und ihr Tempo sinkt um 1."]
  ] }
});

SL.monster.push({ id: "psioniker", name: "Psioniker", en: "Psyker", lp: 5, tempo: 5, buch: "core", s: 83,
  quelle: "bestiarium",
  text: "Sie nutzen ihre angeborenen Kräfte, um ein Heer von Hörigen zu erschaffen, die jedem ihrer Befehle folgen. Die meisten halten Psioniker für eine Bedrohung der Stadt, und die Inquisitoren sind ihnen stets dicht auf den Fersen.",
  passiv: [
    ["Kontrolle halten", "Immer wenn ein Psioniker Schaden erleidet, würfle 1W6. Bei einem Fehlschlag verwildert der nächste Verbündete in der Zugreihenfolge und greift den nächststehenden Charakter an, Verbündete eingeschlossen."]
  ],
  aktionen: { n: "1", zusatz: "+ BEWEGUNG", liste: [
    ["Anstacheln", "Wähle einen Verbündeten in Nah-Reichweite, der eine freie Aktion ausführt."],
    ["Beschleunigen", "Alle Verbündeten in Nah-Reichweite erhalten +1 auf ihr Tempo. Hält bis zum nächsten Zug des Psionikers an."],
    ["Zurückgewinnen", "Gewinnt die Kontrolle über alle verwilderten Verbündeten in Nah-Reichweite zurück."]
  ] }
});

SL.monster.push({ id: "puppe", name: "Puppe", en: "Puppet", lp: 2, tempo: 0, buch: "core", s: 83,
  quelle: "bestiarium",
  text: "Sie waren nicht immer so, weißt du.",
  sonst: [ { titel: "Besonderheit", text: "Puppen haben keine Züge und handeln nur als Reaktionen des Puppenspielers (siehe {S:84})." } ],
  aktionen: { n: "0", zusatz: "", liste: [
    ["Prügeln", "1W6. Nahkampf. 1 Schaden pro Treffer."]
  ] },
  reaktion: [
    ["Letzter Tanz", "Stirbt eine Puppe, explodiert sie. Alle Slayer in Nah-Reichweite legen einen Gewandt-Wurf ab und erleiden bei einem Fehlschlag 1 Schaden."]
  ]
});

SL.monster.push({ id: "puppenspieler", name: "Puppenspieler", en: "Puppeteer", lp: 9, tempo: 5, buch: "core", s: 84,
  quelle: "bestiarium",
  text: "Puppen erheben sich, um zu einer Melodie zu tanzen, die nur der Puppenspieler hören kann. Oh, du hörst sie nicht? Hier, halt mal kurz diesen Faden …",
  sonst: [ { titel: "Besonderheit", text: "Der Puppenspieler führt keine Aktionen aus. Er darf pro Runde für jede Puppe (siehe {S:83}), die er hat, eine Reaktion ausführen." } ],
  aktionen: { n: "KEINE", zusatz: "+ BEWEGUNG", liste: [] },
  reaktionZusatz: "WÄHLE PRO RUNDE FÜR JEDE PUPPE EINE REAKTION",
  reaktion: [
    ["Choreografie", "Führt ein Slayer eine Bewegungsaktion aus, bewege eine Puppe."],
    ["Ernst machen", "Führt ein Slayer eine Angriffsaktion aus, setzen alle Puppen in Nahkampf-Reichweite Prügeln gegen diesen Slayer ein."],
    ["Bollwerk", "Erleidet der Puppenspieler Schaden, bewegen sich alle Puppen sofort auf den angreifenden Slayer zu."]
  ]
});

SL.monster.push({ id: "runenbestie", name: "Runenbestie", en: "Runebeast", lp: 16, tempo: 3, buch: "core", s: 84,
  quelle: "bestiarium",
  text: "Von den Runeningenieuren gebaut. Meist ein Lasttier, doch sie lassen sich auch für gefährlichere Aufgaben einsetzen.",
  passiv: [
    ["Anpassen", "Nachdem die Runenbestie Schaden erlitten hat, erfolgt der nächste Angriff gegen sie mit Nachteil."]
  ],
  aktionen: { n: "2", zusatz: "+ BEWEGUNG", liste: [
    ["Aufspießen", "1W8. Nahkampf. 2 Schaden pro Treffer, und der Slayer wird auf Nah-Reichweite zurückgestoßen."],
    ["Niedertrampeln", "Führt eine Bewegungsaktion aus. Alle in Nahkampf-Reichweite der Runenbestie legen einen Gewandt-Wurf ab. Bei einem Treffer erleiden sie 1 Schaden, bei einem Fehlschlag 3 Schaden."],
    ["Aufladen", "Die Runenbestie verharrt reglos. Alle Aktionen gegen sie erfolgen bis zu ihrem nächsten Zug mit Vorteil. In ihrem nächsten Zug führt die Runenbestie 4 Aktionen aus und darf dieselbe Aktion mehrmals einsetzen."]
  ] }
});

SL.monster.push({ id: "skelett", name: "Skelett", en: "Skeleton", lp: 3, tempo: 2, buch: "core", s: 85,
  quelle: "bestiarium",
  text: "Skelette treten in Horden auf. Allein sind sie schwach, doch gemeinsam überrennen sie ihre Feinde.",
  passiv: [
    ["Schwarm", "Befinden sich 3 oder mehr Skelette in Nahkampf-Reichweite eines Slayers, haben die Skelette jeweils Vorteil."],
    ["Horde", "Solange 4 oder mehr Skelette im Spiel sind, steigt der Schaden von Klaue um +1."]
  ],
  aktionen: { n: "1", zusatz: "+ BEWEGUNG", liste: [
    ["Klaue", "1W6. Nahkampf. 1 Schaden pro Treffer."]
  ] }
});

SL.monster.push({ id: "strohmann", name: "Strohmann", en: "Strawman", lp: 5, tempo: 3, buch: "core", s: 85,
  quelle: "bestiarium",
  text: "Aus dem schwächsten Material gemacht, aber frustrierend zu bekämpfen. Sie zappeln im Kampf herum, und bei jedem Schritt quillt Stroh aus ihrer schlecht sitzenden Kleidung.",
  aktionen: { n: "1", zusatz: "+ BEWEGUNG", liste: [
    ["Picken", "1W6. Nahkampf. 1 Schaden pro Treffer."],
    ["Starren", "1W6. Nah. Das Ziel führt alle Aktionen mit Nachteil aus, solange der Strohmann es sehen kann."]
  ] },
  reaktion: [
    ["Davonhuschen", "Nachdem er Schaden erlitten hat, darf der Strohmann eine freie Bewegung ausführen."]
  ]
});

SL.monster.push({ id: "zeitarkanist", name: "Zeitarkanist", en: "Temporal Arcanist", lp: 7, tempo: 8, buch: "core", s: 85,
  quelle: "bestiarium",
  text: "Alle Arkanisten schließen für ihre Macht einen Handel. Doch wer wagt es, mit der Zeit selbst zu handeln?",
  aktionen: { n: "1", zusatz: "+ BEWEGUNG", liste: [
    ["Zurückspulen", "1W4. Verringert das Tempo aller Slayer in Nah-Reichweite um 2."],
    ["Anhalten", "1W8. Nah und Fern. Der Ziel-Slayer kann in seinem nächsten Zug nur 1 Aktion ausführen."],
    ["Vorspulen", "Nah. Ein Verbündeter führt in seinem nächsten Zug eine zusätzliche Aktion aus."]
  ] },
  reaktion: [
    ["Paradoxon", "Wenn der Zeitarkanist zum ersten Mal sterben würde, führt er sofort einen weiteren Zug mit 2 Aktionen aus und stirbt dann."]
  ]
});

SL.monster.push({ id: "vampir", name: "Vampir", en: "Vampire", lp: 11, tempo: 7, buch: "core", s: 86,
  quelle: "bestiarium",
  text: "Wenn sich ein widerlicher Parasit in den Geist eines Menschen gräbt, verwandelt er ihn in ein Monster. Ein blutsaugendes, mordendes Monster.",
  aktionen: { n: "2", zusatz: "+ BEWEGUNG", liste: [
    ["Hörigkeit", "1W4. Nah und Fern. Bei einem Treffer legt der Slayer einen Verhandeln-Wurf ab. Ist dieser Verhandeln-Wurf ein Fehlschlag, bestimmt im nächsten Zug des Slayers die Spielleitung statt der Spielerin oder des Spielers, was er tut."],
    ["Aussaugen", "1W8. Nahkampf. Fügt dem Ziel 2 LP Schaden zu, und der Vampir heilt 2 LP."],
    ["Beißen und Reißen", "2W8. Nahkampf. 2 Schaden pro Treffer."]
  ] },
  reaktion: [
    ["Todlos", "Stirbt ein Vampir, zerfällt er zu Nebel oder zu einem Schwarm Fledermäuse. Nach 1 Tag nimmt er in seinem Sarg wieder Gestalt an."]
  ]
});

SL.monster.push({ id: "wight", name: "Wight", en: "Wight", lp: 10, tempo: 5, buch: "core", s: 86,
  quelle: "bestiarium",
  text: "Hochintelligente Untote. Sie haben einen eigenen Verstand und arbeiten meist für jene, die ihnen bei ihren Plänen helfen.",
  passiv: [
    ["Anpassen", "Sobald der Wight auf die Hälfte seiner LP gesunken ist, steigt jeder Schaden, den er verursacht, um +1."]
  ],
  aktionen: { n: "2", zusatz: "", liste: [
    ["Hieb", "2W8. 1 Schaden pro Treffer."],
    ["Giftmesser", "1W6. Slayer erleiden zu Beginn ihres Zuges 1 Schaden, bis eine Heilen-Aktion gelingt."]
  ] }
});

SL.monster.push({ id: "gespenstermagier", name: "Gespenstermagier", en: "Wraith Mage", lp: 12, tempo: 3, buch: "core", s: 87,
  quelle: "bestiarium",
  text: "Manche Magier verweigern sich dem Tod und verfluchen stattdessen Geister dazu, eine Rüstung zu bewohnen, damit sie ihre arkanen Studien fortsetzen können.",
  aktionen: { n: "2", zusatz: "+ BEWEGUNG", liste: [
    ["Blitz", "1W8. Nah und Fern. 1 Schaden pro Treffer."],
    ["Verhexen", "1W8. Nah und Fern. Wähle 1 Effekt (hält bis zum Ende des nächsten Zuges des Ziels an):<br>▸ Muss unabhängig von Fortschritten oder Fähigkeiten des Slayers 5+ würfeln, um zu treffen.<br>▸ Kann sich nicht bewegen."],
    ["Entkräften", "Nah. Alle Fertigkeitswürfe der Slayer erfolgen bis zum Ende des nächsten Zuges des Gespenstermagiers mit Nachteil."]
  ] },
  reaktion: [
    ["Gegenzauber", "1W4. Nah. Ein Zauber, den ein Slayer gerade wirkt, bleibt wirkungslos."]
  ]
});

SL.monster.push({ id: "lindwurm", name: "Lindwurm", en: "Wyrm", lp: 19, tempo: 5, buch: "core", s: 87,
  quelle: "bestiarium",
  text: "Uralt, geschuppt, gefährlich. Manche glauben, das Erscheinen eines Lindwurms kündige an, dass ein Bezirk bald aus der Stadt entfernt wird.",
  passiv: [
    ["Riesig", "Wer sich in Nah-Reichweite befindet, gilt als im Nahkampf."]
  ],
  aktionen: { n: "2", zusatz: "+ BEWEGUNG", liste: [
    ["Umschlingen", "2W10. Nahkampf. 2 Schaden pro Treffer. Kann zwei Slayer gleichzeitig angreifen."],
    ["Säure", "1W8. Nah. Der Slayer und alle in seiner Nahkampf-Reichweite erleiden 1 Schaden und bis zum Ende des Kampfes zu Beginn jedes ihrer Züge 1 Schaden."],
    ["Zerstören", "Zerstört den Boden eines Ortes in Nahkampf-Reichweite. Alle, die darauf stehen, müssen einen Gewandt-Wurf ablegen oder erleiden 4 Schaden."]
  ] },
  reaktion: [
    ["Verschlingen", "1W6. Sinkt ein Slayer auf 3 LP oder weniger und ist er im Nahkampf mit dem Lindwurm, frisst der Lindwurm ihn und tötet ihn."]
  ]
});
