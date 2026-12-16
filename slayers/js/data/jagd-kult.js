// Slayers – Jagd „Kult der Ausgerenkten Hand“ (Grundbuch S. 66–69)
window.SL = window.SL || {};
SL.monster = SL.monster || [];
SL.jagden = SL.jagden || {};

SL.monster.push({ id: "wight-magier", name: "Wight-Magier", en: "Wight-Mage", lp: 10, tempo: 3, buch: "core", s: 68,
  quelle: "jagd-kult",
  text: "",
  aktionen: { n: "2", zusatz: "", liste: [
    ["Stechen", "1W8. Nahkampf. 2 Schaden pro Treffer."],
    ["Ältestenblitz", "1W10. Nah und Fern. 3 Schaden pro Treffer."]
  ] },
  reaktion: [
    ["Verwirrung", "1W6. Nah. Der Slayer muss in seinem nächsten Zug den nächststehenden Charakter angreifen."]
  ]
});

SL.monster.push({ id: "agent-der-gottbestie", name: "Agent der Gottbestie", en: "Agent of the God-Beast", lp: 20, tempo: 5, buch: "core", s: 69,
  quelle: "jagd-kult",
  text: "",
  sonst: [ { titel: "Der Treibstoff des Yur", text: "Für je 5 Schaden, die dem Agenten zugefügt werden, verursacht er mehr Schaden und erhält eine zusätzliche Aktion." } ],
  aktionen: { n: "1", zusatz: "+ 1 JE 5 ERLITTENEN SCHADEN", liste: [
    ["Spalten", "2W6. Nahkampf und Nah. 2 Schaden pro Treffer und +1 Schaden je 5 erlittenen Schaden. Trifft bis zu zwei Slayer."],
    ["Yurs Wildheit", "Bis zum Ende des nächsten Zuges des Agenten steigen der Schaden, den er erleidet, und der Schaden, den er verursacht, um +2."],
    ["Zermalmen", "1W8. Nahkampf. 1 Schaden pro Treffer. Außerdem hält der Agent den Slayer fest. Der Slayer kann sich weder bewegen noch angreifen, bis er sich befreit, und der Agent kann eine Aktion nutzen, um dem festgehaltenen Slayer 2 Schaden zuzufügen. Um sich zu befreien, muss der Slayer bei einem Gewandt- oder Kraft-Wurf einen Treffer erzielen."]
  ] }
});

SL.jagden.kult = { titel: "Kult der Ausgerenkten Hand", en: "Cult of the Disjointed Hand", s: 66,
  abschnitte: [
    { id: "praemisse", titel: "Prämisse", s: 66, html:
      "<p>Der Bezirk Revulsion ist beengt, dunkel und in Nebel und Dunst gehüllt. Ein dicht gedrängter Ort voller seltsamer Leute und noch seltsamerer Schrecken. Anders als andere Bezirke beherbergt Revulsion Nichtmenschen und Monster aller Art. Nicht jeder Schrecken ist feindselig, und nicht jeder Mensch ist ein Freund.</p>" +
      "<p><b>Prämisse:</b> Sybil Willmarker vom Bureau of Interdimensional Logistics heuert die Slayer an, um ein Ritual zu untersuchen und zu verhindern, das der Kult der Ausgerenkten Hand durchführt. Der Kult versucht, seine Gottbestie in den Bezirk zu beschwören. Sein Endziel ist zwar, mehr Einfluss in der Stadt als Ganzes zu gewinnen, doch derzeit will er seine Fehde mit dem Sigil of Valiance anheizen und einen offenen Krieg im Bezirk entfachen.</p>" },

    { id: "akt1", titel: "Akt 1: Das Hauptquartier des Bureau", s: 66, monster: ["bandit"], html:
      "<p>Das Hauptquartier des Bureau liegt im Central Circle, wirkt sehr klinisch und wird von weißen Magitech-Lampen erhellt. Dort hängt eine Fahndungstafel voller Gesichter von Bewohnern, mutmaßlicher Verbrechen und Belohnungen. Sybil Willmarker erteilt den Slayern ihren Auftrag und gibt folgende Informationen weiter, die sie allesamt für wahr hält:</p>" +
      "<ul class=\"hw\"><li>Der Kult plant, sein Ritual in 3 Tagen durchzuführen. (Das stimmt zwar, doch der Kult wird seinen Zeitplan verkürzen, wenn er das Gefühl hat, dass ihm jemand auf der Spur ist.)</li>" +
      "<li>Das Sigil stellt sich gegen den Kult und ist möglicherweise bereit zu helfen. (Wahr)</li>" +
      "<li>Der Kult will damit eine Revolution auslösen. (Falsch: Gelingt das Ritual, wird Professor Wadge Morgan das einzige lebende Mitglied des Kults sein, und niemand wird mehr übrig sein, um ihn aufzuhalten.)</li></ul>" +
      "<p>Die Slayer sollten den Bezirk erkunden und Nachforschungen anstellen. Einiges können sie erfahren, indem sie verschiedenen Bewohnern kleine Gefallen tun:</p>" +
      "<ul class=\"hw\"><li>Es gab Fälle willkürlichen Vandalismus im Zusammenhang mit den Fraktionen, doch eines kehrt immer wieder: okkulte Symbole, die in die Türen einiger Kirchen eingebrannt wurden.</li>" +
      "<li>Seit einem Monat wächst die Unruhe, und viele Bewohner haben das Gefühl, auf einem Pulverfass zu sitzen.</li>" +
      "<li>Vor Kurzem gab es eine laute, beinahe gewalttätige Kundgebung von Mitgliedern des Kults.</li></ul>" +
      "<p>Die Slayer können dem Sigil of Valiance einen Besuch abstatten. Tun sie das, werden sie von der Dritten im Kommando, Lord Captain Cilia Auburn, mit offenen Armen empfangen. Cilia ist sehr selbstbewusst und prahlerisch und lacht über alles Unhöfliche, was die Spielenden sagen mögen. Sie erzählt den Slayern, dass sie ein verlassenes Amphitheater am Rand des Bezirks im Auge behält. Sie hat dort zwielichtige Gestalten gesehen, und das Zeichen, das in die Kirchentüren eingebrannt wurde, findet sich in die Gänge zwischen den Sitzreihen geritzt.</p>" +
      "<p><b>Konflikte:</b> Während die Spielenden Nachforschungen anstellen, werden sie von Banditen überfallen. Danach findet jeder von ihnen in seiner Tasche ein seltsames Symbol, auf Pergament gekritzelt, zusammen mit dem Wort „Bald“.</p>" +
      "{M:bandit}" },

    { id: "akt2", titel: "Akt 2: Die verbrannten Kirchen", s: 68, monster: ["wight-magier"], html:
      "<p>Nicht jede Kirche am Rand von Revulsion wird Ziel von Brandstiftung. Manche haben ihre Türen ersetzt oder repariert, nur um sie innerhalb eines Tages erneut verbrannt zu sehen, während andere nie angerührt wurden. Im Gespräch mit den Betroffenen erfahren die Slayer, dass diese Kirchen Schriften über etwas beherbergen, das „Die Gottbestie Yur-Galthoth“ genannt wird.</p>" +
      "<p>Die Schriften liefern folgende Informationen:</p>" +
      "<ul class=\"hw\"><li>Die Gottbestie kann nur durch ein Massenopfer beschworen werden.</li>" +
      "<li>Sie hat einen zweiten Namen: „Die Ausgerenkte Hand“.</li>" +
      "<li>Sie ist anfällig für Feuer und Licht.</li>" +
      "<li>Sie ist ein Gott des Gemetzels und des Krieges – Gerüchten zufolge wird sie von Gewalt angetrieben.</li></ul>" +
      "<p><b>Konflikte:</b> Die Slayer erhaschen einen Blick auf eine verhüllte Gestalt mit glühenden Augen. Die Gestalt schleudert einen Ältestenblitz-Zauber auf sie und flieht dann einen nebelverhangenen Pfad hinab. Die Gestalt ist ein Wight-Magier und lockt die Spielenden auf einen nebligen Friedhof, um dort zu kämpfen. Der Wight-Magier trägt ein Stück Pergament bei sich, das jenem der Banditen aus Akt 1 gleicht, einen Brief mit Anweisungen, …</p>" +
      "{M:wight-magier}" },

    { id: "akt3", titel: "Akt 3: Das Amphitheater des Todes", s: 69, monster: ["agent-der-gottbestie"], html:
      "<p>Als die Slayer eintreffen, ist das Amphitheater brechend voll. Der Anführer des Kults, Wadge Morgan, predigt auf der Bühne. Sind die Slayer schnell und leise genug, können sie zu Wadge gelangen und das Ritual aufhalten – doch wird Alarm geschlagen, treibt er es überstürzt voran und beschwört einen Agenten der Gottbestie. Halten sie das Ritual auf, müssen sie mit Wadge fliehen und ihn zum Sigil zurückbringen.</p>" +
      "{M:agent-der-gottbestie}" }
  ]
};
