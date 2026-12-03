window.SL = window.SL || {};
SL.seiten = SL.seiten || {};
SL.monster = SL.monster || [];

/* Beispielmonster aus dem Monster-Kapitel (S. 52) – identisch mit dem Kriecher im Bestiarium (S. 77). */
SL.monster.push({ id: "kriecher-leitung", name: "Kriecher", en: "Creep", lp: 5, tempo: 3, buch: "core", s: 52,
  quelle: "leitung",
  text: "Eine rasch wachsende Pflanze in Menschengestalt, die Stein zersetzt und jeden erwürgt, den sie in die „Hände“ bekommt. Viele glauben, sie sei das Symptom einer Krankheit, die die Stadt befallen hat.",
  passiv: [ ["Füttere mich", "Hat ein Kriecher einem Slayer Schaden zugefügt, greift er diesen Slayer von da an immer mit Vorteil an."] ],
  aktionen: { n: "1", zusatz: "+ BEWEGUNG", liste: [
    ["Umschlingen", "1W8. Nah. Der getroffene Slayer hat in seinem nächsten Zug 1 Aktion weniger."],
    ["Gift", "1W6. Nahkampf. 1 Schaden pro Treffer. Der Slayer verliert für den Rest des Kampfes 1 LP, wann immer er mit einer Angriffsaktion verfehlt."]
  ] },
  reaktion: [ ["Erwürgen", "Wird ein Slayer in Nahkampf-Reichweite von Umschlingen getroffen, führe einen Gift-Angriff gegen ihn aus."] ]
});

SL.seiten["leitung/monster"] = {
  titel: "Monster", buch: "core", s: 52,
  abschnitte: [
    { id: "monster", titel: "Monster", s: 52, html:
      "<p>„Monster“ ist ein Sammelbegriff für alle, gegen die die Slayer kämpfen wollen. Meist sind das Bestien und Kreaturen, aber auch Menschen können ziemlich monströs sein. Hier ein Beispielmonster:</p>" +
      "{M:kriecher-leitung}"
    },
    { id: "lp", titel: "LP", s: 53, html:
      "<p>Die Menge an Schaden, die ein Monster einstecken kann. Erreicht ein Monster 0 LP, ist es tot.</p>"
    },
    { id: "tempo", titel: "Tempo", s: 53, html:
      "<p>Anders als Slayer würfeln Monster nicht, um ihren Platz in der Zugreihenfolge zu bestimmen. Stattdessen hat jedes Monster einen festen Tempowert.</p>"
    },
    { id: "aktionen", titel: "Aktionen", s: 53, html:
      "<p>Monster können pro Zug so viele Aktionen ausführen, wie die Zahl neben „Aktionen“ angibt. Zusätzlich können sie eine Bewegung ausführen, die nicht auf die Zahl ihrer erlaubten Aktionen angerechnet wird.</p>" +
      "<p>Jedes Monster hat eigene, einzigartige Aktionen. Manche Aktionen erfordern keinen Wurf. Ist doch einer nötig, stehen die verwendeten Würfel an erster Stelle, und es gilt immer die Regel der 4+: Würfe von 4+ sind Treffer. Falls nötig, ist auch die erforderliche Entfernung für die Aktion angegeben.</p>" +
      "<div class=\"beispiel\"><p><b>Beispiel:</b> <b>Schlinge:</b> 1W6. Nah. Der Slayer verfängt sich. Seine nächste Angriffsaktion hat Nachteil.</p></div>"
    },
    { id: "passiv", titel: "Passiv", s: 53, html:
      "<p>Manche Monster haben dauerhafte Effekte, sogenannte <b>Passive</b>. Sie müssen nicht ausgelöst werden, sondern sind immer vorhanden – oder dann, wenn bestimmte Bedingungen erfüllt sind.</p>" +
      "<div class=\"beispiel\"><p><b>Beispiel:</b> <b>Sprungkraft:</b> Kann in jedem Zug zwei Bewegungen statt einer ausführen.</p></div>"
    },
    { id: "reaktionen", titel: "Reaktionen", s: 53, html:
      "<p>Ein Monster kann außerdem eine oder mehrere <b>Reaktionen</b> haben. Das sind Aktionen, die es außerhalb seines Zuges ausführen kann – allerdings kann ein Monster pro Runde nur eine Reaktion nutzen.</p>" +
      "<div class=\"beispiel\"><p><b>Beispiel:</b> <b>Verachtung:</b> Erleidet die Flammenhand Schaden durch einen Slayer in Nahkampf-Reichweite, erleidet dieser Slayer 1 Schaden.</p></div>"
    },
    { id: "fertigkeiten", titel: "Fertigkeiten", s: 54, html:
      "<p>Monster haben keine Fertigkeiten und würfeln normalerweise auch keine Fertigkeitswürfe. Erscheint es aber in seltenen Fällen passend, dass ein Monster eine Fertigkeitsaktion ausführt, würfelt es einen W6.</p>"
    },
    { id: "erschaffen", titel: "Monster erschaffen", s: 54, html:
      "<p>Im Bestiarium hinten in diesem Buch (ab {S:74}) findest du eine ganze Reihe von Monstern. Wahrscheinlich willst du aber auch bald eigene Monster erschaffen! Bedenke dabei Folgendes:</p>" +
      "<p><b>LP und Tempo</b> legen fest, ob das Monster nur Fußvolk ist oder etwas Mächtigeres. Ein durchschnittlicher Slayer hat ein Tempo von etwa 4 – überlege also, wo in der Zugreihenfolge dieses Monster landen soll. Die meisten einfachen Monster haben wenige LP (2–4) und ein niedriges Tempo (2–3) und führen in ihrem Zug nur eine Aktion aus. Gefährlichere Monster haben mehr LP (7–9), ein höheres Tempo (5–7) und können mehrere Aktionen ausführen.</p>" +
      "<p>Gib Monstern keine absurd hohen LP (z. B. mehr als 20). Sonst müssen die Slayer einfach immer wieder dieselbe Angriffsaktion ausführen, bis das Monster irgendwann tot ist. Mach den Kampf stattdessen gefährlicher, indem du mehrere Monster gleichzeitig auftreten lässt. So bleiben die Slayer abgelenkt und können nicht alle zugleich auf das „Boss“-Monster losgehen. Ein Monster mit 12 LP und jeder Menge Handlanger ist viel spannender zu bekämpfen als ein einzelnes Monster mit 50 LP.</p>" +
      "<p>Ganz gleich, wie viele Aktionen sie ausführen können: Die meisten Monster haben etwa drei Aktionen zur Auswahl, dauerhafte Effekte und Reaktionen eingerechnet. Sind es mehr, wird der Kampf langsam, weil die Spielleitung all ihre Möglichkeiten abwägen muss.</p>" +
      "<p>Erschaffst du ein großes Vorzeigemonster, darfst du ihm ruhig ein paar zusätzliche Spezialaktionen geben. Die Bosse der Jagden in diesem Buch zeigen Beispiele für solche Spezialaktionen.</p>" +
      "<p><b>Dauerhafte Effekte</b> können selbst bei einfacheren Monstern besonders stark sein, weil das Monster dafür keine Aktion aufwenden muss. Das wirkt sich stark auf die Aktionsökonomie eines Kampfes aus. Setze sie sparsam ein, und zwar so, dass sie zum Thema oder Zweck des Monsters passen – nicht, um es aufzuwerten und den Slayern das Leben schwerer zu machen.</p>" +
      "<p><b>Reaktionen</b> sind aus zwei Gründen ein nützliches Werkzeug, um ein Monster gefährlicher wirken zu lassen. Erstens kann es damit außerhalb seines Zuges handeln und gewinnt so mehr Einfluss auf den Kampf. Zweitens bringt es eine unerwartete Aktion des Monsters ins Spiel, die die Slayer dazu bringt, ihre Taktik zu ändern.</p>"
    }
  ]
};

SL.seiten["leitung/rat"] = {
  titel: "Ratschläge für die Spielleitung", buch: "core", s: 56,
  abschnitte: [
    { id: "die-stadt", titel: "Die Stadt", s: 56, html:
      "<p>Die Stadt, der Schauplatz von Slayers, ist dazu verflucht, sich für immer auszudehnen. Mauern und Grenzen verschieben sich mit der Zeit, während Bezirke mit neuen Lebensweisen – und neuen Gelegenheiten für Slayer – aus dem Boden schießen. Deshalb kann ich dir unmöglich sagen, wie die Stadt aussieht. Selbst wenn ich dir eine Liste aller Bezirke gäbe, würden – und sollten – sie an jedem Spieltisch anders zueinander liegen.</p>" +
      "<p>Wie unterscheidet sich die Architektur eines Bezirks von der seines Nachbarn, und welchen Zweck erfüllt dieser Unterschied? Wie werden Slayer gesehen? Welche Monster spuken durch die Straßen? Beantwortet diese Fragen gemeinsam, denn diese Antworten werden unendlich viel bedeutsamer sein als jede Liste, die ich mir ausdenken könnte. Stütze dich als Spielleitung auf diese Antworten. Lass jeden Bezirk lebendig wirken.</p>"
    },
    { id: "regel-4", titel: "Regel der 4+", s: 56, html:
      "<p>Hinter dem 4+-Treffersystem steckt die Absicht, den Würfelteil des Rollenspiels schnell und einfach zu halten. Wann immer jemand würfeln muss, zählt er nur die Treffer, um festzustellen, ob er Erfolg hatte oder wie viel Schaden er verursacht.</p>" +
      "<p>Der andere Zweck ist, dass außerhalb des Kampfes bei den meisten Aufgaben 1 Treffer für einen Erfolg genügt. Bei vielen Handlungen ist ein Erfolg wahrscheinlich, besonders wenn die Slayer Fertigkeiten einsetzen, in denen sie besonders gut sind, und zusammenarbeiten. Das ist gut so! Du willst sie nicht scheitern sehen. Ihr Leben ist im Kampf gegen Monster schon gefährlich genug. Scheitern sie aber doch, nutze die Fehlschläge als Gelegenheit, ihr Leben auf bedeutsame und spannende Weise zu verkomplizieren.</p>"
    },
    { id: "asymmetrie", titel: "Asymmetrie", s: 57, html:
      "<p>Die Grundidee von Slayers ist, dass sich die Spieler durch die Wahl ihrer Klasse wirklich voneinander unterscheiden. Jede Klasse geht den Kampf anders an, doch alle eint die Regel der 4+. Ob ein Slayer explodierende Würfel nutzt (wie die Klinge), Ressourcen verwaltet (wie der Revolverheld oder der Taktiker) oder sein Glück herausfordert (wie der Arkanist) – letztlich wollen sie alle eine 4+ würfeln.</p>" +
      "<p>Wichtig ist allerdings, dass die Spieler die Regeln ihrer Klasse kennen und wissen, wie sie funktioniert. Es kann gut sein, dass an deinem Tisch jeder Spieler je nach Klasse andere Kampfregeln verwendet. Damit das Spiel rund läuft, behalte die Regel der 4+ im Kopf und mach den Spielern klar, dass sie wissen müssen, wie ihre Figur funktioniert. Du als Spielleitung hast genug damit zu tun, die Welt lebendig und furchteinflößend wirken zu lassen – überlass die Regeln den Spielern.</p>"
    },
    { id: "balance", titel: "Balance", s: 57, html:
      "<p>In Slayers gibt es keine Kampfbalance. Es gibt keine magischen Zahlen, die dir sagen, was ein fairer Kampf ist und was ein Blutbad wird. Der Grund: Das hier sind Monsterjäger, die eine sehr gefährliche Arbeit machen. Die Monster werden nicht fair kämpfen – es sind Monster. Die Slayer werden mit der Zeit selbst ziemlich mächtig, aber da draußen gibt es große Bestien, die sie zermalmen können, und das ist in Ordnung. Töte sie nicht, nur um etwas zu beweisen. Wenn du ihnen aber die Gefahren einer Lage deutlich machst, damit sie fundierte Entscheidungen treffen können, bekommst du spannendere Monsterjagden, statt dass sie blindlings in Situationen rennen, die mit dem Tod enden.</p>"
    },
    { id: "regelleicht", titel: "Regelleicht", s: 58, html:
      "<p>Dir wird auffallen, dass Slayers in manchen Bereichen mehr Struktur hat als in anderen. Das soll ganz bewusst Raum für Auslegung im Spiel lassen. Für Geld, Ausrüstung und Heilung gibt es Richtlinien, mit denen du arbeiten kannst, aber nicht viel mehr. Denn das ist nicht das, was Slayers ausmacht. In Slayers geht es darum, Monster zu jagen und hervorzuheben, was jede Klasse „cool“ macht. Eine Rüstung +1 einzukaufen ist nicht cool. Weißt du, was cool ist? Zuzusehen, wie eine Klinge 5 Angriffswürfel hintereinander zu einer Kombo verkettet und den Uhrwerkmörder in einem einzigen Zug niedermäht. Oder den Arkanisten anzuflehen, nicht noch einen Zauber zu verstärken, weil er doch unmöglich noch mehr Verderbnis verkraften kann. Spielt auf solche Situationen hin und macht euch nicht so viele Gedanken darüber, wer Kost und Logis bezahlt.</p>"
    }
  ]
};
