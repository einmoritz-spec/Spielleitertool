window.SL = window.SL || {};
SL.seiten = SL.seiten || {};

SL.seiten["regeln/charakter"] = {
  titel: "Charaktererschaffung", buch: "core", s: 16,
  abschnitte: [
    { id: "erschaffung", titel: "Charaktererschaffung", s: 16, html:
      "<p>Bereit, ein paar Monster zu jagen? Erschaffen wir einen Slayer.</p>" +
      "<ol>" +
      "<li><b>Wähle deine Klasse.</b></li>" +
      "<li><b>Lege deine Fertigkeitswerte fest:</b> Jeder Fertigkeit ist eine Würfelgröße zugeordnet. Setze eine Fertigkeit auf W10, zwei Fertigkeiten auf W8 und alle übrigen auf W6.</li>" +
      "<li><b>Wähle zwei Basis-Fortschritte</b>, mit denen du beginnst.</li>" +
      "<li><b>Notiere deine Startwerte</b> gemäß deiner Klasse und den gewählten Fortschritten.</li>" +
      "<li><b>Schreibe deinen Namen auf deinen Charakterbogen</b>, dazu eine kurze Beschreibung deines Aussehens und Stils. Warum bist du Slayer geworden? Wo wurdest du ausgebildet – falls überhaupt? Wie lange machst du das schon? Wird es je enden?</li>" +
      "</ol>"
    },
    { id: "grundlagen", titel: "Grundlagen einer Slayer-Klasse", s: 16, html:
      "<p>Auch wenn jede Klasse in Slayers so gestaltet ist, dass sie sich im Kampf anders spielt als die übrigen, haben sie einiges gemeinsam. Jede Klasse hat <b>LP</b>, die angeben, wie viel Schaden sie in einem Kampf einstecken kann, und einen <b>Tempowürfel</b>, der ihren Platz in der Zugreihenfolge bestimmt.</p>" +
      "<p>Außerdem haben alle Slayer eine <b>Bereit-</b>, eine <b>Angriffs-</b> und eine <b>Schnellaktion</b>, auch wenn diese Aktionen regeltechnisch bei jeder Klasse anders funktionieren. Und schließlich haben alle Slayer eine Reihe von <b>Basis-</b> und <b>Experten-Fortschritten</b>, mit denen sie auf der Jagd noch tödlicher werden.</p>"
    },
    { id: "aufstieg", titel: "Deinen Slayer verbessern", s: 17, html:
      "<p>Nach einer erfolgreichen Jagd wird dein Slayer besser. Vorher aber blickst du auf das Erlebte zurück und beantwortest mindestens eine der folgenden Fragen:</p>" +
      "<ul class=\"dr\">" +
      "<li>Was hast du auf dieser Jagd über dich selbst gelernt?</li>" +
      "<li>Was hast du auf dieser Jagd über einen Verbündeten gelernt?</li>" +
      "<li>Hättest du etwas anders gemacht?</li>" +
      "<li>Was an dieser Jagd wird dich noch lange begleiten?</li>" +
      "</ul>" +
      "<p>Sobald mindestens eine der Fragen beantwortet ist, ist es Zeit, deine LP und einen Fertigkeitswert zu erhöhen und einen Fortschritt zu wählen.</p>" +
      "<p>Um deine LP zu erhöhen, würfle 1W4 und erhöhe deine LP um das Ergebnis. Als Nächstes erhöhst du eine Fertigkeit von W6 auf W8. Sind bereits alle deine Fertigkeiten mindestens W8, erhöhst du stattdessen eine Fertigkeit auf W10. Zum Schluss wählst du einen Fortschritt. Basis-Fortschritte können jederzeit gewählt werden, Experten-Fortschritte erst, wenn du 5 Basis-Fortschritte hast.</p>"
    }
  ]
};
