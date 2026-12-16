window.SL = window.SL || {};
SL.seiten = SL.seiten || {};

SL.seiten["regeln/uebersicht"] = {
  titel: "Regelübersicht", buch: "core", s: 94,
  abschnitte: [
    { id: "regel-4", titel: "Regel der 4+", s: 94, html:
      "<p>Bei allen Würfen ist jeder Würfel mit 4+ ein <b>Treffer</b>, alles andere ein <b>Fehlschlag</b>.</p>"
    },
    { id: "fertigkeiten", titel: "Fertigkeiten", s: 94, html:
      "<p>Würfle deinen Fertigkeitswürfel und zusätzlich den Fertigkeitswürfel jedes Slayers, der dir hilft. Würfelst du mehr als einen Würfel, behalte das höhere Ergebnis.</p>" +
      "<table class=\"tb\">" +
      "<tr><th>Fertigkeit</th><th>Beispiele</th></tr>" +
      "<tr><td><b class=\"fw\">Gewandt</b></td><td>Ausweichen, Springen, sogar Radschlagen.</td></tr>" +
      "<tr><td><b class=\"fw\">Kraft</b></td><td>Körperliche Arbeit, sich durchbeißen, Einschüchtern.</td></tr>" +
      "<tr><td><b class=\"fw\">Täuschen</b></td><td>Lügen, Hereinlegen, Ablenken.</td></tr>" +
      "<tr><td><b class=\"fw\">Jagen</b></td><td>Jagen, Spurenlesen, Monsterkunde.</td></tr>" +
      "<tr><td><b class=\"fw\">Heilen</b></td><td>Den Tod abwenden, Wunden versorgen, medizinische Ausbildung.</td></tr>" +
      "<tr><td><b class=\"fw\">Verhandeln</b></td><td>Überzeugen, Diplomatie, Überreden.</td></tr>" +
      "<tr><td><b class=\"fw\">Heimlich</b></td><td>Untertauchen, leise bleiben, Fingerfertigkeit.</td></tr>" +
      "<tr><td><b class=\"fw\">Straße</b></td><td>Gesellschaftliche Kreise, sich in der Stadt zurechtfinden, Kaufkraft.</td></tr>" +
      "<tr><td><b class=\"fw\">Studieren</b></td><td>Wahrnehmung, eine Szene oder Person einschätzen, Nachforschungen.</td></tr>" +
      "<tr><td><b class=\"fw\">Taktik</b></td><td>Strategische Erkenntnisse, Vorbereitung auf einen Gegner, Reagieren im Kampf.</td></tr>" +
      "</table>"
    },
    { id: "vorteil-nachteil", titel: "Vorteil & Nachteil", s: 94, html:
      "<p><b>Vorteil:</b> Würfle jeden Würfel zweimal und behalte das höhere Ergebnis.</p>" +
      "<p><b>Nachteil:</b> Würfle jeden Würfel zweimal und behalte das niedrigere Ergebnis.</p>" +
      "<p>Vorteil und Nachteil heben sich gegenseitig auf.</p>"
    },
    { id: "kampf", titel: "Kampf", s: 95, html:
      "<p><b>Bereit-Aktion:</b> Alle Slayer haben eine Bereit-Aktion, die sie vor Kampfbeginn ausführen.</p>" +
      "<p><b>Zugreihenfolge:</b> Jeder Slayer würfelt seinen Tempowürfel. Monster verwenden feste Tempowerte.</p>" +
      "<p><b>Runde:</b> Beginnt mit dem höchsten Tempo und endet nach dem Zug des niedrigsten Tempos.</p>" +
      "<p><b>Zug:</b> Slayer können in ihrem Zug bis zu zwei Aktionen ausführen und sich zusätzlich frei bewegen. Sie können diese Aktionen in beliebiger Kombination und Reihenfolge ausführen, aber keine Aktion zweimal.</p>" +
      "<p><b>Bewegung:</b> Wechsle von einer relativen Entfernung zur nächsten (z. B. von Nah auf Fern, von Nahkampf auf Nah usw.).</p>" +
      "<p><b>Angriff:</b> Für jede Klasse einzigartig.</p>" +
      "<p><b>Schnell:</b> Für jede Klasse einzigartig.</p>" +
      "<p><b>Fertigkeit:</b> Funktioniert wie ein normaler Fertigkeitswurf. Kann einen zusätzlichen Effekt bringen.</p>"
    },
    { id: "niedergestreckt", titel: "Niedergestreckt und Tod", s: 95, html:
      "<p>Fällt ein Slayer auf 0 LP, ist er <b>niedergestreckt</b>. Ein gelungener <b class=\"fw\">Heilen</b>-Wurf bringt einen niedergestreckten Slayer mit der Hälfte seiner LP zurück. Niedergestreckte Slayer, die weiteren Schaden erleiden, sind tot.</p>"
    }
  ]
};
