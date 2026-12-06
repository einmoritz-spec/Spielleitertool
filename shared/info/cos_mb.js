/* Überblick: Cosmere RPG – Mistborn (Mistborn Handbook, Einführung) */
GM_INFO.cos_mb = {
  tag: "Scadrial · Cosmere RPG",
  stil: { bg: "#1d1c1f", fg: "#ece6dc", acc: "#c59e57", ff: "Plantin,Georgia,serif" },
  setting: "Auf Scadrial zeigt sich Investiture durch Metalle: Manche verbrennen Metalle in ihrem Körper (**Allomantie**), andere speichern ihre Kräfte in getragenem Metall (**Ferochemie**), und wieder andere durchbohren sich mit Metallstacheln (**Hämalurgie**). Zwei Ären stehen zur Wahl: das **Letzte Reich** unter dem **Obersten Herrscher** voller Asche und **Nebel** – und Jahrhunderte nach der Katakendre die aufstrebende Stadt **Elendel** im Becken.",
  fakten: [
    ["Ära 1", "Das Jahr vor dem Tod des Obersten Herrschers: Intrigen, Überleben, Revolution – Skaa-Diebesbanden, Adel, Stahlministerium"],
    ["Ära 2", "Drei Jahrhunderte nach der Katakendre: Action, Abenteuer, Politik – Konstablerei, Twinborn in den Roughs"],
    ["Pfade", "Agent, Envoy, Hunter, Leader, Scholar, Warrior – dazu Metallgeborenen-Pfade"],
    ["Szenen", "Kampf, Gespräche (Conversations) und Endeavors"]
  ],
  wurf: { f: "W20-Probe", n: "W20 + Skill-Modifikator gegen den DC", s: [
    ["unter DC", "Fehlschlag", "bad"],
    ["DC oder mehr", "Erfolg", "good"],
    ["20 / 1", "Natürliche 20: Opportunity · natürliche 1: Complication", "mid"]
  ]},
  kern: [
    ["Metallgeborene", "Misting, Nebelgeborene, Feruchemist, Ferring, Twinborn."],
    ["Metallkünste", "16 Metalle, je mit allomantischer und ferochemischer Wirkung; Hämalurgie als eigene Kunst."],
    ["Plot Die", "Die SL erhöht den Einsatz: Der Plot Die bringt eine Opportunity, eine Complication (mit +2 oder +4 auf die Probe) oder nichts."],
    ["Kampf", "Jede Runde: schneller Zug mit 2 Aktionen oder langsamer Zug mit 3 Aktionen, dazu 1 Reaktion."]
  ],
  ablauf: { t: "Runde im Kampf", s: ["Schnelle SC", "Schnelle NSC", "Langsame SC", "Langsame NSC"] }
};
