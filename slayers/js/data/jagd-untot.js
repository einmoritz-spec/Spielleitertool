// Slayers – Jagd „Herr der (Un)toten“ (Grundbuch S. 62–65)
window.SL = window.SL || {};
SL.monster = SL.monster || [];
SL.jagden = SL.jagden || {};

SL.monster.push({ id: "drauzhal", name: "Drauzhal", en: "Drauzhal", lp: 18, tempo: 6, buch: "core", s: 65,
  quelle: "jagd-untot",
  text: "",
  sonst: [ { titel: "Machtstufe (MS)", text: "Je mehr Psioniker Drauzhal opfert, desto höher steigt seine MS. Das wirkt sich direkt auf seine Zauber aus und erlaubt ihm, mehr Aktionen auszuführen.",
             zaehler: { name: "Machtstufe", kurz: "MS", start: 0 } } ],
  aktionen: { n: "1", zusatz: "+ 1 JE 2 MS", liste: [
    ["Energieblitz", "2W8. 1 Schaden pro Treffer."],
    ["Altern", "Der Zugreihenfolge-Wert des Ziels sinkt um 1, dann altert es um 1 Jahr pro MS."],
    ["Bezaubern", "Der Slayer muss Taktik würfeln. Bei einem Fehlschlag setzt er seinen nächsten Zug aus."],
    ["Entziehen", "Verursacht 1W3 Schaden bei so vielen Zielen in Nah-Reichweite, wie die aktuelle MS beträgt. Heilt LP in Höhe des zugefügten Schadens."]
  ] },
  reaktion: [
    ["Wiedergeburt", "Erfordert 5 MS. Stirbt ein Slayer, holt Drauzhal ihn unter seiner Kontrolle ins Leben zurück."]
  ]
});

SL.jagden.untot = { titel: "Herr der (Un)toten", en: "Lord of the (Un)dead", s: 62,
  abschnitte: [
    { id: "praemisse", titel: "Prämisse", s: 62, html:
      "<p>The Barrows ist ein Bezirk der Stadt, der abgeriegelt und vom Rest der Stadt isoliert wurde. Wer auch immer den Befehl erteilt hat, hat sich nicht dazu geäußert, doch hinter diesen Mauern leben noch immer gute Menschen. Das Seltsame an dieser Quarantäne ist, dass niemand hinauszuwollen scheint – aber manche versuchen hineinzugelangen. Wer es tut, kommt nicht wieder heraus. Ihr wurdet angeheuert, die Barrows zu untersuchen, herauszufinden, was dort vor sich geht, und – wenn möglich – damit fertigzuwerden.</p>" +
      "<p><b>Prämisse:</b> Ein mächtiger Arkanist namens Drauzhal hat eine Krone in die Hände bekommen, die nun mit seinem Schädel verschmolzen ist. Diese Faulende Krone birgt große Macht, und nun kann Drauzhal die Untoten beherrschen. The Barrows ist für seine Friedhöfe bekannt, und Drauzhal hat begonnen, die dortigen Toten zu erwecken. Doch er kann nicht alle kontrollieren, und so ziehen nun Horden von Untoten durch den Bezirk. Drauzhal schickt einige seiner treuesten Wights aus, um Menschen mit psychischen Fähigkeiten zu fangen und deren Kraft in die Faulende Krone zu leiten, damit sie ihm eine weiterreichende Kontrolle verleiht.</p>" +
      "<p>Haltet die Wights auf, zerstört die Krone und tötet Drauzhal – alles, um ihn aufzuhalten, bevor er diese Mauern niederreißt.</p>" },

    { id: "akt1", titel: "Akt 1: Vor den Barrows", s: 62, monster: ["wight"], html:
      "<p>Die Slayer müssen Nachforschungen anstellen, bevor sie über die Tore in die Barrows springen. Nur wenige wissen, was wirklich vor sich geht, doch mit etwas Nachforschung können die Slayer Folgendes herausfinden:</p>" +
      "<ul class=\"hw\"><li>The Barrows ist ein schöner Ort und wird von vielen verehrt.</li>" +
      "<li>Inquisitoren sind für die Quarantäne verantwortlich – die Bedrohung ist also nicht gewöhnlicher Natur.</li>" +
      "<li>Die Verschleppten stammen aus allen Gesellschaftsschichten.</li>" +
      "<li>Wer genug Fragen stellt, erkennt, dass es um psychische Kräfte geht.</li></ul>" +
      "<p><b>Konflikt:</b> Ein intelligenter Wight streift vor den Barrows umher, und die Slayer ertappen ihn dabei, wie er einen bewusstlosen Psioniker in die Barrows zurückschleift.</p>" +
      "{M:wight}" },

    { id: "akt2", titel: "Akt 2: Die Barrows erkunden", s: 63, monster: ["leichenriese", "ghul", "psioniker", "skelett"], html:
      "<p>Die Straßen der Barrows sind schlecht beleuchtet. Die Laternen werden seit Beginn der Quarantäne kaum noch instand gehalten. Die meisten Straßen sind dunkel, doch hinter zugezogenen Vorhängen und geschlossenen Fensterläden brennt in etlichen Häusern noch Licht. Kaum jemand wird den Slayern helfen oder auch nur mit ihnen reden. Umherziehende Trupps von Untoten greifen jeden an, der ihnen vor die Augen kommt. Die Slayer müssen herausfinden, was Drauzhal vorhat und wo sie ihn finden, um zu Akt 3 zu gelangen.</p>" +
      "<p><b>Konflikte:</b> Die Slayer stoßen auf etliche Untotenhorden, manche gefährlicher als andere. Gegen wen sie kämpfen, bleibt ihnen überlassen. Sie brauchen Spuren, die sie auf die eine oder andere Weise zu Drauzhal führen. Stelle die Untotenhorden aus den unten stehenden Werten für Leichenriese, Ghule, Psioniker und Skelette zusammen.</p>" +
      "{M:leichenriese}{M:ghul}{M:psioniker}{M:skelett}" },

    { id: "akt3", titel: "Akt 3: Drauzhal stellen", s: 65, monster: ["drauzhal", "skelett", "psioniker"], html:
      "<p>Drauzhal ist in seinem Zuhause zu finden, einem recht ansehnlichen Anwesen im Zentrum der Barrows. Drauzhals Behausung überragt die meisten umliegenden Häuser und lässt sich am besten als „spitz“ beschreiben. Gerade leitet er die Energie von Psionikern in die Faulende Krone. Die Slayer können Drauzhal töten – doch was werden sie mit der Krone anfangen?</p>" +
      "<p><b>Konflikte:</b> Der finale Kampf auf Drauzhals Anwesen erfordert einen Kampf an vielen Fronten:</p>" +
      "<ul class=\"dr\"><li>Die Untotenhorden, die sie angreifen</li><li>Der Umgang mit den Psionikern</li><li>Drauzhal töten</li></ul>" +
      "<p>Zu Beginn des Kampfes umfassen Drauzhals Streitkräfte Folgendes:</p>" +
      "<ul class=\"dr\"><li>10 Psioniker, die geopfert werden sollen. Je 1 LP, keine Aktionen im Kampf, und jeder Angriff auf sie gelingt automatisch.</li><li>4 Skelette (siehe Akt 2)</li></ul>" +
      "<p>Zu Beginn jeder Runde nach der ersten geschieht Folgendes:</p>" +
      "<ul class=\"dr\"><li>1 Skelett tritt in den Kampf ein</li><li>1 Psioniker wird geopfert, wodurch Drauzhals Machtstufe um +1 steigt</li></ul>" +
      "{M:drauzhal}" +
      "<p>Auch nach Drauzhals Vernichtung bleibt die Faulende Krone eine Bedrohung. Was werden die Slayer mit einem Artefakt von solch unglaublicher Macht anfangen?</p>" }
  ]
};
