window.SL = window.SL || {};
SL.seiten = SL.seiten || {};

SL.seiten["regeln/grund"] = {
  titel: "Grundregeln", buch: "core", s: 3,
  abschnitte: [
    { id: "was-ist", titel: "Was ist Slayers?", s: 3, html:
      "<p>Slayers ist ein Pen-&-Paper-Rollenspiel über Monsterjäger, die man anheuern kann. Die Slayer durchstreifen eine heimgesuchte Stadt, die vor langer Zeit dazu verflucht wurde, sich für immer bis zum Horizont auszudehnen – Viertel entstehen über Nacht und lösen sich wieder auf.</p>" +
      "<p>Die Slayer säubern die Gassen und Schatten von den Monstern, die dort hausen, und von jenen, die die Stadt anscheinend ganz von selbst hervorbringt. Die Welt von Slayers steht an der Schwelle zu einer industriellen Revolution: Neue Technik prallt auf die arkanen Wege von einst.</p>" +
      "<p><b>Töte oder werde getötet.<br>Also ran an die Arbeit.</b></p>" +
      "<p>Slayers ist ein regelleichtes System für schnelle Action und packende Kämpfe. Um das zu erreichen, wurden die Klassen ganz bewusst asymmetrisch gestaltet. Im Kern verwendet das Spiel für alles einen einzigen Auflösungsmechanismus, die <b>Regel der 4+</b> – doch wie jede Klasse diesen Mechanismus im Kampf nutzt, unterscheidet sich ganz erheblich.</p>"
    },
    { id: "asymmetrie", titel: "Asymmetrie?", s: 4, html:
      "<p>Was meine ich mit asymmetrisch? Asymmetrie bedeutet für mich in einem Rollenspiel, dass sich jede Klasse deutlich von den anderen unterscheidet. Jede geht das Spiel auf ihre eigene Weise an, und die Regeln sollten diesen Unterschied abbilden. Schau dir das derzeit „beliebteste Rollenspiel der Welt“ an: Ein Zauberer und ein Kämpfer wollen beide ein Monster töten. Der eine verändert mit seiner Magie die Wirklichkeit, der andere führt eine tödliche Waffe. Und wie wird das abgebildet? Beide würfeln einen W20 und zählen einen Modifikator dazu. Das geht so einfach nicht.</p>" +
      "<p>Wie macht Slayers das? Die <b>Klinge</b> (siehe {S:18}) soll stilvolle, schnelle Schwertkämpfe nachbilden und nutzt deshalb explodierende Würfel, um gewaltige Angriffskombos aufzubauen. Der <b>Revolverheld</b> (siehe {S:20}) muss im Kampf einen Vorrat von 6 Kugeln verwalten und entscheidet, wie viele er für einen Angriff ausgibt und wann er nachlädt. Diese beiden unterschiedlichen Ansätze sorgen dafür, dass du dich wirklich wie deine Figur fühlst. Und das Beste daran? Beide werden mit der Regel der 4+ abgehandelt – der Kampf bleibt also schnell, obwohl jeder seine eigene Version des Spiels spielt.</p>"
    },
    { id: "schauplatz", titel: "Der Schauplatz", s: 5, html:
      "<p>Slayers spielt in <b>der Stadt</b>, einem verfluchten Häusermeer, das diesen Begriff sehr wörtlich nimmt. Die Stadt breitet sich endlos aus, ohne jede Grenze. Bezirke und Viertel entstehen, als hätte die Stadt sie durch ihren Willen ins Dasein gerufen. Entsprechend weltoffen ist die Stadt, voller Menschen jeder Herkunft und jedes Glaubens. Leider hat die Stadt auch ein Monsterproblem.</p>" +
      "<p>Ob diese Kreaturen jenseits der Mauern lebten und eingemeindet wurden, ob sie schon immer hier waren oder ob das arkane Fundament der Stadt sie hervorgebracht hat, weiß niemand. Klar ist aber: Die Slayer haben alle Hände voll zu tun.</p>"
    },
    { id: "was-braucht-ihr", titel: "Was braucht ihr?", s: 6, html:
      "<p>Um Slayers zu spielen, braucht ihr:</p>" +
      "<p>Mindestens zwei Personen. Eine übernimmt die <b>Spielleitung</b>, alle anderen sind Slayer.</p>" +
      "<p>Jemand sollte dieses Buch gelesen haben und die Grundregeln kennen. Es gibt eine Regelübersicht, die alle griffbereit haben sollten (siehe {S:94}).</p>" +
      "<p>Jede Person am Tisch braucht einen Satz Polyederwürfel (W4, W6, W8, W10, W12) und einen Charakterbogen der gewählten Klasse. Die Charakterbögen und die Regelübersicht findest du online unter gilarpgs.itch.io/slayers.</p>"
    },
    { id: "spielzyklus", titel: "Der Spielzyklus", s: 6, html:
      "<p>Slayers wird in Zyklen gespielt, den sogenannten <b>Jagden</b>. Zu Beginn einer Jagd erfahren die Slayer von der Spielleitung, was sie töten sollen und in welchem Teil der Stadt die Jagd stattfindet. Die Slayer stellen Nachforschungen an, um herauszufinden, was genau vor sich geht und wie sie ihr Ziel am besten zur Strecke bringen. Dann beginnt die Jagd. Ist das Ziel erlegt, blicken die Slayer zurück, nehmen Fortschritte und bereiten sich auf den nächsten Auftrag vor.</p>"
    },
    { id: "notiz-spencer", titel: "Eine Notiz von Spencer", s: 6, html:
      "<div class=\"kasten\"><h4>Eine Notiz von Spencer</h4>" +
      "<p>Ein wichtiges Ziel war für mich, dass Slayers leicht zu lernen und zu spielen ist. Außerdem wollte ich etwas gestalten, das andere dazu anregt, selbst kreativ zu werden und eigene Inhalte zu entwerfen. Wenn du Material für Slayers machen willst: Nur zu! Schau dir das Creator Kit unter gilarpgs.itch.io/slayers-creator-kit an. Darin findest du Richtlinien und Vorlagen, um eigene Klassen, Monster, Bezirke und mehr zu erstellen, dazu jede Menge Ratschläge für Spielleitungen, die über dieses Buch hinausgehen. Ich hoffe, du schließt dich mir an und gestaltest mit mir tolle Dinge, die wir in der Stadt entdecken können!</p></div>"
    },
    { id: "regel-4", titel: "Regel der 4+", s: 7, html:
      "<p>Es gibt eine Regel, die für jeden einzelnen Würfelwurf gilt: <b>Eine 4+ ist ein Treffer.</b> Das gilt für jeden Wurf, im Kampf wie außerhalb. Umgekehrt ist jedes Ergebnis unter 4 ein <b>Fehlschlag</b>.</p>" +
      "<p>Slayers bewegt sich zwischen zwei Modi: Kampf und Erzählung. In der Erzählung handeln die Slayer und die Spielleitung die meisten Handlungen und Konflikte im Rollenspiel ab. Zu den Würfeln greift man erst, wenn ein Slayer etwas versucht, das scheitern kann, und wenn dieses Scheitern spürbare Folgen hat. Immer wenn ein Slayer eine solche Handlung versucht, wird gewürfelt.</p>"
    },
    { id: "scheitern", titel: "Scheitern mit Gewicht", s: 7, html:
      "<p><b>Scheitern mit Gewicht</b> heißt: Misslingt eine Handlung, passiert in der Geschichte etwas. Misslingt eine Handlung, treibt die Geschichte mit dieser Folge voran und gebt den Slayern eine neue Gelegenheit, auf die sie reagieren können. Einfach nur „Es klappt nicht“ zu sagen, ist weder spaßig noch spannend!</p>"
    },
    { id: "fertigkeiten", titel: "Fertigkeiten", s: 8, html:
      "<p>Wenn die Slayer gerade nichts angreifen, machen sie wahrscheinlich einen Fertigkeitswurf. Bestimmt, welche Fertigkeit zur Handlung passt, und würfelt dann den Würfel, der dieser Fertigkeit zugeordnet ist. Wo es passt, können sich Slayer gegenseitig helfen: Dann kommt ein Würfel in der Größe des Fertigkeitswürfels des helfenden Verbündeten dazu. Der Helfende trägt alle Folgen des Wurfs mit, falls es welche gibt. Würfelt ein Slayer für einen Fertigkeitswurf mehr als einen Würfel, zählt das höchste Ergebnis. Eine 4+ ist ein Treffer, und die Handlung gelingt. Alles andere ist ein Fehlschlag: Die beabsichtigte Handlung misslingt, und die Spielleitung bringt eine Komplikation oder Folge ins Spiel.</p>" +
      "<div class=\"beispiel\"><p>Die Figuren von Spencer und Kate wollen einen Kultisten aufspüren, der eine Gasse hinunter geflüchtet ist, also verlangt die Spielleitung einen <b class=\"fw\">Jagen</b>-Wurf. Spencers Figur ist nicht besonders geübt im Jagen und hat nur einen W6 in <b class=\"fw\">Jagen</b>. Kate dagegen ist eine geübte Jägerin und hat einen W10. Da sich ihre Figuren gegenseitig helfen, würfeln sie beide Würfel zusammen und nehmen das höhere Ergebnis. Sie erzielen eine 8 – ein Treffer! Auf einem Fensterbrett entdecken sie einen Fetzen von der Robe des Kultisten und nehmen die Verfolgung auf.</p></div>" +
      "<p>Fertigkeiten werden auch im Kampf eingesetzt und dort genauso abgehandelt wie oben beschrieben (siehe {S:10}). Nichtspielercharaktere (NSC) machen nie Fertigkeitswürfe. Was sie außerhalb des Kampfes tun und wie sie reagieren, ergibt sich stattdessen aus der Geschichte und aus den Würfen der Slayer.</p>"
    },
    { id: "fertigkeitenliste", titel: "Fertigkeitenliste", s: 9, html:
      "<p>Unten stehen die Fertigkeiten, die jeder Slayer hat, mit einigen Beispielen für ihren Einsatz. Ist einmal unklar, welche Fertigkeit gerade gebraucht wird, besprecht es gemeinsam. Alle Slayer haben Zugriff auf jede Fertigkeit – in manchen sind sie nur besser als in anderen. Das zeigt sich an der Größe des Würfels, den sie in der jeweiligen Fertigkeit haben.</p>" +
      "<table class=\"tb\">" +
      "<tr><th>Fertigkeit</th><th>Beispiele</th></tr>" +
      "<tr><td><b class=\"fw\">Gewandt</b></td><td>Ausweichen, Springen, Akrobatik.</td></tr>" +
      "<tr><td><b class=\"fw\">Kraft</b></td><td>Körperliche Arbeit, sich durchbeißen, Einschüchtern.</td></tr>" +
      "<tr><td><b class=\"fw\">Täuschen</b></td><td>Lügen, Hereinlegen, Ablenken.</td></tr>" +
      "<tr><td><b class=\"fw\">Jagen</b></td><td>Jagen, Spurenlesen, Monsterkunde.</td></tr>" +
      "<tr><td><b class=\"fw\">Heilen</b></td><td>Den Tod abwenden, Wunden versorgen, medizinische Ausbildung.</td></tr>" +
      "<tr><td><b class=\"fw\">Verhandeln</b></td><td>Überzeugen, Diplomatie, Überreden.</td></tr>" +
      "<tr><td><b class=\"fw\">Heimlich</b></td><td>Untertauchen, leise bleiben, Fingerfertigkeit.</td></tr>" +
      "<tr><td><b class=\"fw\">Straße</b></td><td>Gesellschaftliche Kreise, sich in der Stadt zurechtfinden, Kaufkraft.</td></tr>" +
      "<tr><td><b class=\"fw\">Studieren</b></td><td>Wahrnehmung, eine Lage oder Person einschätzen, Nachforschungen.</td></tr>" +
      "<tr><td><b class=\"fw\">Taktik</b></td><td>Strategie, Vorbereitung auf den Kampf, Entscheidungen in Sekundenbruchteilen.</td></tr>" +
      "</table>"
    }
  ]
};
