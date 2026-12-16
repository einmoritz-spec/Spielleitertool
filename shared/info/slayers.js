/* Überblick: SLAYERS */
GM_INFO.slayers = {
  tag: "Monsterjagd in einer verfluchten Stadt",
  setting: "**Die Stadt** wächst seit Jahrhunderten verflucht immer weiter, Bezirk um Bezirk – und in ihren Gassen lauern Monster. Ihr seid **Slayer**: Monsterjäger, die für Geld, Ruhm oder aus Überzeugung Jagd auf das machen, was die Stadt hervorbringt.",
  fakten: [
    ["Ihr spielt", "**Slayer** in einer von vier Klassen: Klinge, Revolverheld, Arkanist, Taktiker"],
    ["Spielleitung", "die **Spielleitung** (SL)"],
    ["Gespielt wird", "in **Jagden**: Auftrag, Nachforschung in den Bezirken, Kampf gegen das Monster"],
    ["Zwei Modi", "Erzählen (Fertigkeitswürfe) und Kampf (Züge nach Tempo)"]
  ],
  wurf: { f: "Würfel der Fertigkeit (W4–W12)", n: "Hilfe: Würfel des Helfers dazu, der höchste zählt", s: [
    ["4+", "Treffer – es gelingt", "good"],
    ["1–3", "Fehlschlag – die SL bringt eine Komplikation", "bad"]
  ]},
  kern: [
    ["Regel der 4+", "Jeder Wurf, im Kampf und außerhalb: 4 oder mehr ist ein **Treffer**, alles darunter ein **Fehlschlag**."],
    ["Scheitern mit Gewicht", "Gewürfelt wird nur, wenn ein Fehlschlag Folgen hat – die Geschichte geht mit der Folge weiter."],
    ["Fertigkeiten", "Gewandt, Kraft, Täuschen, Jagen, Heilen, Verhandeln, Heimlich, Straße, Studieren, Taktik."],
    ["Kampf", "Reihenfolge nach **Tempo**; je Zug Bewegung, Angriff und Schnellaktion. Klassen spielen völlig unterschiedlich."]
  ]
};
