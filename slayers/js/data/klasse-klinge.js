/* Slayers – Klasse: Klinge (Grundbuch S. 18–19) */
window.SL = window.SL || {};
SL.klassen = SL.klassen || {};

SL.klassen.klinge = {
  name: "Klinge", en: "Blade", s: 18,
  intro: "Die Klinge ist eine erfahrene Kämpferin, die sich mit anmutiger Tödlichkeit ihren Weg über das Schlachtfeld bahnt. Mit beinahe übernatürlicher Geschwindigkeit treffen Klingen ihre Feinde wieder und wieder und zerfetzen sie, bevor diese überhaupt reagieren können. Klingen wechseln ihre Kampfhaltung im Handumdrehen, um sich dem ständig wandelnden Kampf anzupassen.",
  start: { lp: "10", tempo: "W8", ww: "1W6", schaden: "2" },
  startExtra: "",
  aktionen: [
    { art: "BEREIT-AKTION", name: "Haltung einnehmen", s: 18,
      html: "<p>Wähle eine deiner Haltungen (Fluss, Parade oder Gemetzel), in der du zu Beginn des Kampfes bist.</p>" },
    { art: "ANGRIFFSAKTION", name: "Kombo", s: 18,
      html: "<p>Eine Klinge schlägt nicht nur einmal zu, sondern trifft ihren Feind mit tausend Schnitten, bevor er auch nur einen Augenblick reagieren kann. Wähle ein Monster in Nahkampf-Reichweite und würfle deine Waffenwürfel. Jeder Treffer löst eine Kombo aus, und du würfelst einen weiteren Würfel. Du setzt die Kombo fort, bis du keinen Treffer mehr erzielst. Verursache Schaden entsprechend der Gesamtzahl deiner Treffer.</p>" },
    { art: "SCHNELLAKTION", name: "Haltung", s: 19,
      html: "<p>Klingen nutzen im Kampf Kampfhaltungen, mit denen sie stets die Oberhand behalten. Wechsle deine Kampfhaltung. Die Wirkung gilt, bis du mit einer weiteren Schnellaktion die Haltung wechselst.</p>" }
  ],
  zusatz: [
    { titel: "Haltungen", s: 19, karten: [
      { name: "Fluss", en: "Flow", text: "Nachdem du ein Monster getötet hast, darfst du eine freie Bewegungsaktion ausführen." },
      { name: "Parade", en: "Parry", text: "Monster brauchen eine 5+, um dich zu treffen, statt einer 4+." },
      { name: "Gemetzel", en: "Slay", text: "+1 Schaden pro Treffer, aber Monster verursachen +1 Schaden pro Treffer." }
    ] }
  ],
  extra: [],
  basis: [
    { name: "Scharfsinn", en: "Shrewd", text: "Der erste Wurf deines Angriffs hat immer Vorteil." },
    { name: "Standfest", en: "Footing", text: "Wiederhole die erste 1, die du während eines Angriffs würfelst." },
    { name: "Verteidiger", en: "Defender", text: "Parade gilt auch für Verbündete in Nahkampf-Reichweite zu dir." },
    { name: "Killer", en: "Killer", text: "Erhöhe beide Effekte von Gemetzel um +1." },
    { name: "Quecksilber", en: "Mercury", text: "Erhöhe dein Tempo auf W10 und würfle es immer mit Vorteil." },
    { name: "Zäh", en: "Hearty", text: "Erhöhe deine maximalen LP beim Aufstieg immer um 4, statt wie üblich 1W4 zu würfeln." },
    { name: "Verachtung", en: "Scorn", text: "Greift dich ein Monster an, führst du deinen nächsten Angriff gegen es mit Vorteil aus." }
  ],
  experte: [
    { name: "Hieb trifft Schnitt", en: "Hack, Meet Slash", text: "Erhöhe deine Waffenwürfel auf 2W6." },
    { name: "Tödliches Quecksilber", en: "Deadly Quicksilver", text: "Tötest du in der Haltung Fluss ein Monster, darfst du eine freie Angriffsaktion gegen ein Monster ausführen, zu dem du dich bewegst." },
    { name: "Geschliffene Klinge", en: "Honed Blade", text: "Beim Angreifen triffst du mit 3+ statt 4+." },
    { name: "Gib ihm den Rest", en: "Finish Them", text: "Hat ein Monster nur noch die Hälfte seiner LP oder weniger, führst du deine Angriffe gegen es mit Vorteil aus." },
    { name: "Effizienter Slayer", en: "Efficient Slayer", text: "Würfelst du einen Angriff mit Vorteil, verursachen deine Treffer +1 Schaden." }
  ]
};
