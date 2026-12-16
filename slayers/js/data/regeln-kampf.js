window.SL = window.SL || {};
SL.seiten = SL.seiten || {};

SL.seiten["regeln/kampf"] = {
  titel: "Kampf", buch: "core", s: 10,
  abschnitte: [
    { id: "theater", titel: "Theater des Geistes", s: 10, html:
      "<p>Kampf in Slayers spielt sich im Theater des Geistes ab: Viele Entscheidungen im Kampf werden danach getroffen, was in der Erzählung sinnvoll ist, statt Dinge wie Bewegungsweite mechanisch zu verfolgen. Ihr braucht keine Karte, könnt aber gern eine benutzen, wenn sie euch hilft, den Überblick zu behalten, wo alle während eines Kampfes stehen.</p>"
    },
    { id: "entfernung", titel: "Relative Entfernung", s: 10, html:
      "<p>Entfernungen werden abstrakt bestimmt. Die Begriffe Entfernung und Reichweite werden in diesem Regelwerk gleichbedeutend verwendet.</p>" +
      "<table class=\"tb\">" +
      "<tr><th>Entfernung</th><th>Bedeutung</th></tr>" +
      "<tr><td><b>Nahkampf</b></td><td>In Nahkampf-Reichweite, ein paar Schritte entfernt.</td></tr>" +
      "<tr><td><b>Nah</b></td><td>Ein kurzer Sprint entfernt, quer durch den Raum oder über die Straße.</td></tr>" +
      "<tr><td><b>Fern</b></td><td>Alles jenseits von Nah.</td></tr>" +
      "</table>" +
      "<p>Ist je unklar, wie weit zwei Dinge voneinander entfernt sind, fragt die Spielleitung.</p>"
    },
    { id: "kampfbeginn", titel: "Kampfbeginn", s: 10, html:
      "<p>Bevor der Kampf beginnt, hat jeder Slayer eine <b>Bereit-Aktion</b>, mit der er sich auf den Kampf vorbereitet. Jede Klasse hat ihre eigene Bereit-Aktion. Sobald jeder Slayer seine Bereit-Aktion abgehandelt hat, legen wir die Zugreihenfolge fest.</p>"
    },
    { id: "zugreihenfolge", titel: "Zugreihenfolge", s: 11, html:
      "<p>Wenn der Kampf beginnt, müssen alle Beteiligten ihren Platz in der Zugreihenfolge bestimmen. Jeder Slayer würfelt den <b>Tempowürfel</b> seiner Klasse. Monster haben feste Tempowerte und würfeln nicht. Hat ein Slayer denselben Wert wie ein Monster, handelt der Slayer zuerst. Haben zwei Slayer denselben Wert, entscheiden sie selbst, wer zuerst handelt. Ein Kampf in Slayers besteht aus Runden und Zügen.</p>"
    },
    { id: "runde-zug", titel: "Runde und Zug", s: 11, html:
      "<p>Eine <b>Runde</b> beginnt mit der Figur mit dem höchsten Tempo und endet, nachdem die Figur mit dem niedrigsten Tempo ihren Zug beendet hat. Slayer behalten ihren Tempowert von Runde zu Runde. Manchmal verändert eine Aktion eines Slayers oder Monsters diesen Tempowert. Ein <b>Zug</b> ist der Moment, in dem eine Figur während der Runde handelt und dabei Kampfaktionen nutzt.</p>"
    },
    { id: "aktionen", titel: "Kampfaktionen & Bewegung", s: 11, html:
      "<p>Spieler können in ihrem Zug bis zu zwei Kampfaktionen und eine Bewegung ausführen.</p>" +
      "<p>Kampfaktionen sind <b>Angriff</b>, <b>Schnell</b> und <b>Fertigkeit</b>. Spieler können diese Aktionen in beliebiger Kombination und Reihenfolge ausführen, aber keine Aktion zweimal. Manche Fähigkeiten oder Fortschritte erlauben es, Aktionen zu wiederholen.</p>" +
      "<p>Spieler können sich in ihrem Zug einmal <b>bewegen</b>. Bewegt sich ein Slayer, wechselt er von einer relativen Entfernung zu einem Ziel oder Ort in eine andere. Das kann heißen, näher heranzurücken (z. B. von Nah auf Nahkampf) oder sich weiter zu entfernen (z. B. von Nah auf Fern).</p>"
    },
    { id: "angriff", titel: "Angriff", s: 12, html:
      "<p>Slayer greifen mit der einzigartigen Angriffsaktion ihrer Klasse an. Beim Angriff ist jeder Würfel mit 4+ ein Treffer – bei jeder Klasse. Alles zu den Angriffsaktionen findest du bei den Klassen (siehe {S:16}).</p>" +
      "<div class=\"beispiel\"><p><b>Beispiel:</b> Die Angriffsaktion der Klinge würfelt 1W6. Trifft sie, würfelt sie einen weiteren W6 und macht so weiter, bis sie einen Fehlschlag würfelt.</p></div>"
    },
    { id: "schnell", titel: "Schnell", s: 12, html:
      "<p>Schnellaktionen sind Gelegenheiten, sich dem laufenden Kampf anzupassen. Jede Klasse hat eine eigens für sie entworfene Schnellaktion.</p>" +
      "<div class=\"beispiel\"><p><b>Beispiel:</b> Mit der Schnellaktion lädt der Revolverheld zwei der kostbaren Kugeln nach, die er im Kampf verschossen hat.</p></div>"
    },
    { id: "fertigkeit", titel: "Fertigkeit", s: 12, html:
      "<p>Fertigkeiten stehen für die Talente, die Ausbildung und die Erfahrung eines Slayers. Ein Slayer kann eine Fertigkeit einsetzen, um seine Lage im Kampf zu verändern oder um eine Erkenntnis oder einen Vorteil zu gewinnen.</p>" +
      "<p>Um eine Fertigkeit einzusetzen, sag der Spielleitung, was du erreichen willst und welche Fertigkeit du benutzt. Hält sie es für machbar, würfle den Würfel der Fertigkeit; jedes Ergebnis von 4+ ist ein Treffer.</p>" +
      "<p>Manchmal verschafft ein gelungener Fertigkeitswurf einen Bonus auf einen späteren Wurf. In anderen Fällen hat sich der Slayer so in Stellung gebracht, dass er etwas erreichen kann, das ihm vorher nicht möglich war.</p>" +
      "<div class=\"beispiel\"><p>Hier einige Beispiele für Fertigkeitswürfe im Kampf:</p><ul class=\"dr\">" +
      "<li>Mit <b class=\"fw\">Kraft</b> ein Monster wegstoßen, das dich oder einen Verbündeten festhält.</li>" +
      "<li>Mit <b class=\"fw\">Taktik</b> herausfinden, wie das Monster funktioniert – vielleicht erfährst du seine LP oder einige seiner Aktionen.</li>" +
      "<li>Nachdem sich der Slayer mit <b class=\"fw\">Heimlich</b> in die Schatten geschlichen hat, bevor er angreift, entscheidet die Spielleitung, dass er mit Vorteil angreift.</li>" +
      "<li>Gutes Zureden (<b class=\"fw\">Verhandeln</b>) kann einen verzweifelten Gegner zum Aufgeben bewegen – oder auf taube Ohren stoßen.</li>" +
      "</ul></div>"
    },
    { id: "vorteil", titel: "Angriff, Vorteil und Nachteil", s: 13, html:
      "<p>Hat sich eine Figur so in Stellung gebracht, dass sie gegenüber einem Gegner im Vorteil ist, darf sie mit <b>Vorteil</b> würfeln. Hat eine Figur Vorteil, würfelt sie alle Würfel zweimal und behält jeweils das höhere Ergebnis. Ist eine Figur in einer richtig schlechten Lage, würfelt sie mit <b>Nachteil</b>. Hat eine Figur Nachteil, würfelt sie alle Würfel zweimal und behält jeweils das niedrigere Ergebnis. Hat jemand gleichzeitig Vorteil und Nachteil, heben sich die Wirkungen auf.</p>" +
      "<p>Vorteil oder Nachteil kann man nicht mehrfach gleichzeitig haben (es gibt also z. B. keinen „doppelten Vorteil“). Spieler und Spielleitung sollten gemeinsam entscheiden, wann eine Figur Vorteil oder Nachteil hat. Hier einige Beispiele, wann das der Fall sein kann:</p>" +
      "<table class=\"tb\">" +
      "<tr><th>Vorteil</th><th>Nachteil</th></tr>" +
      "<tr><td>Jemanden aus dem Hinterhalt angreifen</td><td>Aus dem Hinterhalt angegriffen werden</td></tr>" +
      "<tr><td>Das Ziel ist abgelenkt</td><td>Festgehalten, verlangsamt oder abgelenkt</td></tr>" +
      "<tr><td>Das Ziel zuerst mit <b class=\"fw\">Kraft</b> zu Boden werfen</td><td>Angriff aus großer Entfernung</td></tr>" +
      "</table>"
    },
    { id: "schaden", titel: "Schaden, Heilung und Tod", s: 14, html:
      "<p>Die meisten Angriffsaktionen verursachen Schaden abhängig von der Anzahl der Treffer. Gibt ein Effekt oder eine Fähigkeit einer Figur +/− X Schaden, gilt das für ihren <b>Schaden pro Treffer</b>. Schaden wird von den Lebenspunkten (LP) abgezogen. Außerhalb des Kampfes kann ein Slayer einen Tag lang rasten, um wieder auf volle LP zu kommen. Slayer können auch durch Zauber oder Ausrüstung geheilt werden oder indem sie mit jemandem Heilerdienste aushandeln.</p>" +
      "<p>Sinken die LP eines Monsters auf 0, ist es tot oder besiegt.</p>" +
      "<p>Erreichen die LP eines Slayers 0, ist er <b>niedergestreckt</b>. Ein niedergestreckter Slayer kann in seinem Zug weder Aktionen ausführen noch sich bewegen. Ein Verbündeter kann ihn mit einem <b class=\"fw\">Heilen</b>-Wurf wiederbeleben. Bei einem Treffer kehrt der Slayer mit der Hälfte seiner LP in den Kampf zurück, bei einem Fehlschlag bleibt er niedergestreckt. Jeder Zauber und jede Ausrüstung, die LP wiederherstellt, kann ebenfalls zum Stabilisieren genutzt werden.</p>" +
      "<p>Niedergestreckte Slayer, die während des Kampfes nicht wiederbelebt werden, kommen nach dem Kampf mit 1 LP wieder zu sich.</p>" +
      "<p><b>Erleidet ein Slayer Schaden, während er niedergestreckt ist, stirbt er.</b></p>"
    },
    { id: "ausruestung", titel: "Ausrüstung und Geld", s: 15, html:
      "<p>Slayer führen keine genaue Liste über alles, was sie bei sich tragen. Sie haben ihre Waffen dabei und genug Geld, um einen Tag lang für Essen und Unterkunft aufzukommen. Alles, was sie darüber hinaus wollen, müssen sie aushandeln. Ist fraglich, ob sich ein Slayer etwas leisten kann, würfelt er <b class=\"fw\">Straße</b>. Bessere Ausrüstung kann man auch nicht einkaufen. Ein Slayer ist an seine Waffe gebunden und würde sich nur dann eine neue besorgen, wenn er sie verliert. Deshalb findest du in diesem Buch auch keine umfangreiche Einkaufsliste.</p>" +
      "<p>Hier einige Dinge, um die Slayer feilschen oder die sie zu beschaffen versuchen könnten, um sich die Arbeit zu erleichtern:</p>" +
      "<ul class=\"dr\">" +
      "<li>Heilsalben, Balsame und Tinkturen</li>" +
      "<li>Kletterausrüstung</li>" +
      "<li>Ein Zauber von einem örtlichen Heckenmagier</li>" +
      "<li>Feuerfeste Kleidung</li>" +
      "<li>Futter oder Köder für ein Monster</li>" +
      "<li>Dienste von Einheimischen, etwa als Bote, Spion oder Heiler</li>" +
      "</ul>"
    }
  ]
};
