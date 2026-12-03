/* Slayers – Klasse: Arkanist (Grundbuch S. 22–25), Zauber (S. 24–25), Fluchtabelle (S. 23) */
window.SL = window.SL || {};
SL.klassen = SL.klassen || {};

/* Zauber des Arkanisten (S. 24–25) */
SL.zauber = [
  { name: "Verderbende Berührung", en: "Corrupting Touch", s: 24,
    text: "<p><i>Die Verderbnis in dir springt aus deinen Händen auf jene über, die du berührst.</i></p>" +
      "<p><b>Grundeffekt:</b> Das Ziel wird mit deiner Verderbnis infiziert. Jedes Mal, wenn du danach einen Zauber wirkst, erleidet das infizierte Ziel 1 Schaden. Der Effekt hält an, bis das Ziel oder du niedergestreckt seid.</p>" +
      "<p><b>Reichweite:</b> Nahkampf.</p>" +
      "<p><b>Verstärken:</b> Jedes Mal, wenn du einen Zauber wirkst, erleidet das infizierte Ziel Schaden in Höhe deines Verderbniswerts.</p>" +
      "<p><b>Verbessern:</b> Stirbt das Ziel, wähle sofort ein anderes Ziel in Nah-Reichweite, das den Effekt der Verderbenden Berührung erhält.</p>" },
  { name: "Verderbende Welle", en: "Corrupting Wave", s: 24,
    text: "<p><i>Die Verderbnis in dir bricht hervor und peitscht auf alles um dich herum ein.</i></p>" +
      "<p><b>Grundeffekt:</b> Alle in Nahkampf- und Nah-Reichweite, auch Verbündete, erleiden Schaden in Höhe deines aktuellen Verderbniswerts.</p>" +
      "<p><b>Reichweite:</b> Nahkampf und Nah.</p>" +
      "<p><b>Verstärken:</b> Der Schaden wird verdoppelt.</p>" +
      "<p><b>Verbessern:</b> Verbündete erleiden durch den Effekt nur 1 Schaden.</p>" },
  { name: "Energieblitz", en: "Energy Bolt", s: 24,
    text: "<p><i>Schleudere einen Blitz roher, knisternder Energie.</i></p>" +
      "<p><b>Grundeffekt:</b> Feuere einen Energieblitz auf ein Ziel ab, der 2 Schaden pro Treffer verursacht.</p>" +
      "<p><b>Reichweite:</b> Nah und Fern.</p>" +
      "<p><b>Verstärken:</b> +1 Schaden pro Treffer.</p>" +
      "<p><b>Verbessern:</b> Der Grundeffekt verursacht nun 3 Schaden pro Treffer.</p>" },
  { name: "Angstwolke", en: "Fear Cloud", s: 24,
    text: "<p><i>Pflanze deinen Feinden ihre schlimmsten Ängste in den Kopf und sieh zu, wie sie in Panik geraten.</i></p>" +
      "<p><b>Grundeffekt:</b> Das Ziel und alle in Nahkampf-Reichweite zu ihm führen bis zum Beginn deines nächsten Zuges stets eine Bewegungsaktion von dir weg aus.</p>" +
      "<p><b>Reichweite:</b> Nah.</p>" +
      "<p><b>Verstärken:</b> Statt zu fliehen, sind die Betroffenen gelähmt und führen in ihrem nächsten Zug 1 Aktion weniger aus.</p>" +
      "<p><b>Verbessern:</b> Die Angstwolke wirkt nun auf jede Reichweite.</p>" },
  { name: "Verhexen", en: "Hex", s: 25,
    text: "<p><i>Du hast immer genau den richtigen Trick parat, um deine Feinde zu schwächen und verwundbar zu machen.</i></p>" +
      "<p><b>Grundeffekt:</b> Wähle 1 Effekt. Der Effekt hält bis zum Ende des nächsten Zuges des Ziels an.</p>" +
      "<ul class='dr'><li><b>Dunst</b> (Haze): Das Ziel braucht eine 5+, um zu treffen.</li><li><b>Erstarren</b> (Lock Up): Das Ziel kann sich nicht bewegen.</li><li><b>Verrat</b> (Betray): Das Ziel greift den nächsten Feind aus den eigenen Reihen an.</li></ul>" +
      "<p><b>Reichweite:</b> Beliebig.</p>" +
      "<p><b>Verstärken:</b> Die Effekte halten 2 Züge lang an.</p>" +
      "<p><b>Verbessern:</b> Wähle stattdessen 2 Effekte.</p>" },
  { name: "Heilung", en: "Mend", s: 25,
    text: "<p><i>So verderbend deine Macht auch ist – sie kann jene heilen, die dir am Herzen liegen, zu einem Preis.</i></p>" +
      "<p><b>Grundeffekt:</b> Das Ziel heilt 1W6 LP pro Treffer. Damit kann auch ein niedergestreckter Charakter wiederbelebt werden.</p>" +
      "<p><b>Reichweite:</b> Beliebig.</p>" +
      "<p><b>Verstärken:</b> 2W6 LP pro Treffer.</p>" +
      "<p><b>Verbessern:</b> Heilst du einen Charakter um mindestens 4 LP, darfst du außerdem einen Punkt Verderbnis von dir entfernen.</p>" },
  { name: "Lebensraub", en: "Siphon", s: 25,
    text: "<p><i>Entziehe deinen Feinden unmittelbar die Lebenskraft und mache sie dir zu eigen.</i></p>" +
      "<p><b>Grundeffekt:</b> Das Ziel verliert 2 LP, und du heilst 2 LP.</p>" +
      "<p><b>Reichweite:</b> Nahkampf.</p>" +
      "<p><b>Verstärken:</b> Heile alle deine verlorenen LP und füge dem Ziel Schaden in dieser Höhe zu.</p>" +
      "<p><b>Verbessern:</b> Die Grundeffekte steigen um +1.</p>" },
  { name: "Zeitverschiebung", en: "Temporal Shift", s: 25,
    text: "<p><i>Die Zeit zu brechen ist gefährlich, aber du weißt, wie man ihr einen kleinen Schubs gibt.</i></p>" +
      "<p><b>Grundeffekt:</b> Wähle 1 Effekt.</p>" +
      "<ul class='dr'><li><b>Verlangsamen</b> (Slow): Das Ziel führt in seinem nächsten Zug 1 Aktion weniger aus.</li><li><b>Beschleunigen</b> (Haste): Das Ziel führt in seinem nächsten Zug 1 Aktion mehr aus.</li></ul>" +
      "<p><b>Reichweite:</b> Nah und Fern.</p>" +
      "<p><b>Verstärken:</b> Betrifft normalerweise 2 Aktionen statt 1.</p>" +
      "<p><b>Verbessern:</b> Slayer dürfen unter dem Einfluss der Zeitverschiebung dieselbe Aktion zweimal ausführen.</p>" }
];

/* Fluchtabelle (S. 23), 1W6 */
SL.fluch = [
  { w: "1", text: "−1 auf den nächsten Fertigkeitswurf" },
  { w: "2", text: "Nächstes Zauberwirken mit Nachteil" },
  { w: "3", text: "Im nächsten Zug keine Bewegungsaktion möglich" },
  { w: "4", text: "Im nächsten Zug keine Schnellaktion möglich" },
  { w: "5", text: "Im nächsten Zug nur 1 Aktion möglich" },
  { w: "6", text: "Erleide Schaden in Höhe der Verderbnis" }
];

(function () {
  var zh = "", i, fl = "<table class='tb'><tr><th>W6</th><th>Fluch</th></tr>";
  for (i = 0; i < SL.zauber.length; i++) {
    zh += "<h3>" + SL.zauber[i].name + "</h3>" + SL.zauber[i].text;
  }
  for (i = 0; i < SL.fluch.length; i++) {
    fl += "<tr><td>" + SL.fluch[i].w + "</td><td>" + SL.fluch[i].text + "</td></tr>";
  }
  fl += "</table>";

  SL.klassen.arkanist = {
    name: "Arkanist", en: "Arcanist", s: 22,
    intro: "Der Arkanist ist ein Zauberwirker, dessen Macht aus einer Quelle stammt, die ihn langsam zerstört. Geist und Körper des Arkanisten werden ausgezehrt, während die Verderbnis seiner Machtquelle an ihm zehrt – doch diese Macht lässt sich anzapfen, um seine Zauber zu furchterregenden Schauspielen zu verstärken. Wer seine Zauber allerdings zu oft einsetzt, dessen Verderbnis stiftet Chaos in den Plänen aller.",
    start: { lp: "6", tempo: "W6" },
    startExtra: "Bekannte Zauber: 4 wählen",
    aktionen: [
      { art: "BEREIT-AKTION", name: "Bevorzugter Zauber", en: "Favored Spell", s: 22,
        html: "<p>Wähle einen deiner bekannten Zauber als bevorzugten Zauber. Wenn du deinen bevorzugten Zauber einsetzt, markierst du keine Verderbnis, es sei denn, er wird verstärkt.</p>" },
      { art: "ANGRIFFSAKTION", name: "Zauber wirken", en: "Cast Spell", s: 22,
        html: "<p>Ein Arkanist ruft gefährliche Mächte an und webt daraus vielerlei Zauber. Um einen Zauber zu wirken, wähle einen bekannten Zauber, markiere 1 Punkt Verderbnis und würfle 1W6. Bei einem Treffer (4+) handle den Effekt des Zaubers ab. Bei einem Fehlschlag misslingt der Zauber und wirkt nicht.</p>" +
          "<p>Zauber können vor dem Würfeln verstärkt werden. Um einen Zauber zu verstärken, füge dem Wurf einen W6 hinzu und erhöhe die Verderbnis um 1. Bei Zaubern mit einem Effekt „pro Treffer“ können beide Würfel treffen.</p>" +
          "<p>Vergleiche nach dem Wirken eines Zaubers den höchsten gewürfelten Würfel mit deinem aktuellen Verderbniswert. Ist dein Verderbniswert höher als dein höchster gewürfelter Würfel, würfle auf der Fluchtabelle (siehe unten) und setze deine Verderbnis auf 0 zurück.</p>" +
          "<p>Am Ende des Kampfes wird die Verderbnis auf 0 zurückgesetzt.</p>" },
      { art: "SCHNELLAKTION", name: "Verderbnis austreiben", en: "Purge Corruption", s: 23,
        html: "<p>Angestaute arkane Kraft muss aus dem Körper ausgetrieben werden, sonst zerstört sie dich. Würfle 1W8. Bei einem Treffer entferne 1 Punkt Verderbnis, bei einem Fehlschlag keinen.</p>" }
    ],
    zusatz: [],
    extra: [
      { titel: "Fluchtabelle", en: "Bane Table", s: 23, html: fl },
      { titel: "Zauber des Arkanisten", en: "Arcanist Spells", s: 24, html: zh }
    ],
    basis: [
      { name: "Lernen", en: "Learn", text: "Füge deinen bekannten Zaubern einen Zauber hinzu. [Kann 2-mal gewählt werden]" },
      { name: "Vervollkommnen", en: "Excel", text: "Verbessere einen Zauber: Du erhältst dauerhaft seinen Verbessern-Effekt, wann immer du ihn wirkst. [Kann 2-mal gewählt werden]" },
      { name: "Feilschen", en: "Bargain", text: "Würfelst du auf der Fluchtabelle, würfle zwei Würfel statt einem. Wähle, welches Ergebnis du behältst." },
      { name: "Kanal", en: "Conduit", text: "Du kannst wahlweise 1 LP verlieren, statt einen Punkt Verderbnis zu nehmen." },
      { name: "Gunst", en: "Boon", text: "Wenn du einen Zauber verstärkst, füge dem Wurf einen W8 statt eines W6 hinzu." }
    ],
    experte: [
      { name: "Büffeln", en: "Hit the Books", text: "Füge deinen bekannten Zaubern einen Zauber hinzu. [Kann 2-mal gewählt werden]" },
      { name: "Noch besser", en: "Even Better", text: "Verbessere einen Zauber: Du erhältst dauerhaft seinen Verbessern-Effekt, wann immer du ihn wirkst. [Kann 2-mal gewählt werden]" },
      { name: "Meine wahre Gestalt", en: "My Final Form", text: "Würfle 1W8 statt 1W6, wenn du einen Zauber wirkst." }
    ]
  };
})();
