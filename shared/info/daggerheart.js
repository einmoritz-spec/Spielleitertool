/* Überblick: DAGGERHEART */
GM_INFO.daggerheart = {
  tag: "Hochfantasy · Darrington Press",
  stil: {bg:"#17152b", fg:"#ece8f3", acc:"#e7c873", hf:"'DH Eveleth','Figtree',sans-serif", ff:"'DH Questa','Figtree',sans-serif", hbg:"#17152b", hfg:"#ffffff", bad:"#e0707a", mid:"#a279e6", good:"#e7c873", border:"1px solid #3a3560"},
  setting: "Hochfantasy ohne festes Setting: Ihr erzählt gemeinsam mit der Spielleitung die Geschichte einer Gruppe von Held:innen und baut die Welt am Tisch zusammen. Wie im Buch geht es um Mut, Verbundenheit und einen **Tisch für alle** – Kämpfe, Rollenspiel und Erkundung greifen ineinander. Wer mag, startet mit einem **Kampagnenrahmen**.",
  fakten: [
    ["Ihr spielt", "Held:innen aus neun **Klassen** – mit Abstammung, Gemeinschaft und zwei **Domänen**"],
    ["Spielleitung", "die SL – verwaltet die **Furcht** und führt Gegner und Welt"],
    ["Würfel", "zwei zwölfseitige **Dualitätswürfel**: Hoffnung und Furcht"],
    ["Karten", "**Domänenkarten**: Zauber, Fähigkeiten und Grimoires, auf Stufe gelernt"],
    ["Gespielt wird", "Einzelabend, Kurzabenteuer oder lange Kampagne"]
  ],
  wurf: { f: "2W12 + Attribut", n: " gegen die Schwierigkeit", s: [
    ["Mit Hoffnung", "Hoffnungswürfel höher: Erfolg – ihr erhaltet **Hoffnung**", "good"],
    ["Mit Furcht", "Furchtwürfel höher: die SL erhält **Furcht**", "twist"],
    ["Pasch", "Kritischer Erfolg – gelingt immer", "mid"],
    ["Fehlschlag", "Wurf unter der Schwierigkeit: die SL spielt einen Zug", "bad"]
  ]},
  kern: [
    ["Dualitätswürfel", "Jeder Wurf erzählt zugleich, ob es gelingt – und wer die Oberhand behält."],
    ["Rampenlicht", "Statt Initiative wandert das Rampenlicht frei am Tisch von Person zu Person."],
    ["Furcht", "Die Währung der Spielleitung: Sie lädt sich bei Furchtwürfen und treibt Gegner und Wendungen an."],
    ["Domänenkarten", "Neun Domänen mit je 21 Karten – ihr stellt eure Ausrüstung aus Zaubern und Fähigkeiten zusammen."]
  ],
  ablauf: { t: "Ablauf", s: ["Aktion ansagen", "Würfeln", "Hoffnung oder Furcht", "Rampenlicht weitergeben"] }
};
