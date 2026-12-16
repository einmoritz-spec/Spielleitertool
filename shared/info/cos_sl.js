/* Überblick: Cosmere RPG – Stormlight (Welcome to Roshar, The First Step) */
GM_INFO.cos_sl = {
  tag: "Roshar · Cosmere RPG",
  stil: { bg: "#121a2e", fg: "#e4e8f1", acc: "#c59e57", ff: "Plantin,Georgia,serif" },
  setting: "Roshar ist eine Welt aus Stein und Stürmen: Etwa alle fünf Tage fegt ein **Großsturm** von Osten nach Westen über den Kontinent und lädt Edelsteine mit **Sturmlicht** auf. Überall erscheinen **Spren** als Antwort auf Gefühle und Naturkräfte. Das Zeitalter der Einsamkeit geht zu Ende – Hass erwacht, und gewöhnliche Leute können Eide schwören und zu neuen **Strahlenden Rittern** werden.",
  fakten: [
    ["Ihr spielt", "Helden mit Abstammung (Mensch oder Sänger), bis zu zwei Kulturen und einem von sechs heroischen Pfaden"],
    ["Pfade", "Agent, Envoy, Hunter, Leader, Scholar, Warrior – ab Stufe 2 auch Radiantenpfade"],
    ["Antrieb", "Purpose, Obstacle und kurzfristige Ziele"],
    ["Szenen", "Kampf, Gespräche (Conversations) und Endeavors"]
  ],
  wurf: { f: "W20-Probe", n: "W20 + Skill-Modifikator gegen den DC", s: [
    ["unter DC", "Fehlschlag", "bad"],
    ["DC oder mehr", "Erfolg", "good"],
    ["20 / 1", "Natürliche 20: Opportunity · natürliche 1: Complication", "mid"]
  ]},
  kern: [
    ["Attribute", "Strength, Speed, Intellect, Willpower, Awareness, Presence – Stufe 1: zusammen 12 Punkte, je höchstens 3."],
    ["Plot Die", "Die SL erhöht den Einsatz: Der Plot Die bringt eine Opportunity, eine Complication (mit +2 oder +4 auf die Probe) oder nichts."],
    ["Advantage", "Für jeden Advantage einen Würfel doppelt werfen und das bessere Ergebnis wählen; Disadvantage: die SL wählt."],
    ["Kampf", "Jede Runde: schneller Zug mit 2 Aktionen oder langsamer Zug mit 3 Aktionen, dazu 1 Reaktion."],
    ["Defenses", "Physical, Cognitive und Spiritual Defense = 10 + zwei Attribute."],
    ["Health & Focus", "Health = 10 + Strength, Focus = 2 + Willpower."]
  ],
  ablauf: { t: "Runde im Kampf", s: ["Schnelle SC", "Schnelle NSC", "Langsame SC", "Langsame NSC"] }
};
