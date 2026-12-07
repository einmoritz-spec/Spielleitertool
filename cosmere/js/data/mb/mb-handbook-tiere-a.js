COS.kap("mb", {
  id: "tiere", buch: "mb-handbook", en: "Animal Companions", de: "Tiergefährten", p: 384,
  abschnitte: [
  { id: "uebersicht", t: "Übersicht", voll: 1, b: [{t:"kueb", art:"tiere", h:"Tiergefährten", bilder:{"Wolfshund":"gal/mb-handbook/full/s388-actions-01", "Löwe":"gal/mb-handbook/full/s389-animal-companions-tier-2-companions-01"}}]},
  { id: "nutzung", t: "Tiergefährten nutzen", p: 384, ico: "gal/mb-handbook/ico-wolf", b: [
    {t:"bild", src:"gal/mb-handbook/full/s388-actions-01", r:"r k"},
    "Auf deinen Abenteuern durch Scadrials beide Ären kann dein Spielercharakter vielen Arten von Tieren begegnen, von gewöhnlichen Katzen, Hunden, Pferden und Raben bis zu den rätselhaften Mistwraiths. Manche kannst du sogar zum Freund gewinnen, nur wohl keinen Mistwraith.",
    "Schließt du ein Ziel ab, kann die SL dich mit einem Tiergefährten belohnen: Du darfst ein bestimmtes Tier zähmen und ausbilden. Ein solcher Gefährte erfüllt auch die Voraussetzung des Hunter-Talents Animal Bond. Die folgenden Stat Blocks sind nach Tier geordnet; danach findest du Hinweise, wie du sie für andere Tiere abwandelst.",
    {t:"dinge", sp:3, x:[
      {n:"Stat Block lesen", b:"Tiergefährten folgen den Regeln aus „Gegner einsetzen“ in Kapitel 13. Wie andere Stat Blocks können sie auch die Aktionen, freien Aktionen und Reaktionen aus Kapitel 10 nutzen; zum Bewegen nutzen sie etwa die Aktion Move."},
      {n:"Verhalten deines Gefährten", b:"Wie andere NSC steuert die SL den Tiergefährten, außer ein Effekt (etwa Animal Bond) lässt dich seine Handlungen bestimmen. Er handelt aber meist in deinem Sinne und wie dein Charakter es verlangt, wird aber nicht gegen seine Instinkte handeln."},
      {n:"Bei 0 Health", b:"Fällt dein Tiergefährte auf 0 Health, wird er Unconscious, ähnlich wie ein SC. Anders als ein SC kann er aber nicht freiwillig zu Bewusstsein kommen, sondern nur, wenn er aus anderer Quelle mindestens 1 Health zurückerhält, etwa durch einen Recovery Die bei einer Short Rest. Fällt er an einem Ort bewusstlos, an dem er nicht sicher geborgen werden kann, entscheidet die SL, was geschieht; je nach Umstand geht er womöglich für immer verloren."}
    ]},
    "Die folgenden Stat Blocks stehen als Tiergefährten-Belohnungen zur Verfügung. Der Mistborn World Guide enthält weitere Stat Blocks, die du mit Erlaubnis der SL als Gefährten nutzen kannst (siehe „Stat Blocks anpassen“)."
  ]},
  { id: "tier1", t: "Gefährten der Tiers 1 und 2", p: 384, ico: "gal/mb-handbook/ico-kaempfer", b: [
    {t:"bild", src:"gal/mb-handbook/full/s389-animal-companions-tier-2-companions-01", r:"v"},
    "Katze, Rabe und Wolfshund sind für Charaktere des Tiers 1 empfohlen, Löwe und Pferd für Tier 2.",
    {t:"dinge", sp:2, x:[
      {n:"Katze", hl:"Tier 1 Minion · Small Animal", b:["*Cat*",
        "**Physical** Str 1 · Def 14 · Spd 3   **Cognitive** Int 0 · Def 10 · Wil 0   **Spiritual** Awa 3 · Def 15 · Pre 2",
        "**Health** 11 (8–14) · **Focus** 2 · **Investiture** 0 · **Bewegung** 30 Fuß · **Sinne** 20 Fuß (Sicht)",
        "**Physical:** Agility +4, Stealth +5 · **Spiritual:** Perception +5, Persuasion +4, Survival +4",
        {t:"glos", sp:1, x:[["Geschärfte Sinne","Die Katze hat einen Advantage auf Proben ohne Angriff, die auf Sicht beruhen."],["Heimlicher Kletterer","Klettern und Schleichen machen die Katze nicht Slowed."],["Minion","Die Angriffe der Katze können nicht kritisch treffen, und sie ist sofort besiegt, wenn sie eine Injury erleidet."],["Behände","Die Katze kann sich durch Felder von Feinden bewegen und ihren Zug im selben Feld wie ein williger Charakter beenden. Teilt sie ein Feld mit einem anderen Charakter, kann sie nicht gestreift werden, und Angriffe gegen sie haben einen Disadvantage."],["{A1} Schlag: Biss","Angriff +4, Reichweite 5 Fuß, 1W4 + 4 Keen-Schaden."]]}]},
      {n:"Rabe", hl:"Tier 1 Minion · Small Animal", b:["*Raven*",
        "**Physical** Str 0 · Def 13 · Spd 3   **Cognitive** Int 1 · Def 11 · Wil 0   **Spiritual** Awa 3 · Def 14 · Pre 1",
        "**Health** 10 (7–13) · **Focus** 2 · **Investiture** 0 · **Bewegung** 30 Fuß, Flug 30 Fuß · **Sinne** 30 Fuß (Sicht)",
        "**Physical:** Agility +5, Stealth +4, Thievery +4 · **Cognitive:** Deduction +3 · **Spiritual:** Perception +5",
        {t:"glos", sp:1, x:[["Geschärfte Sinne","Der Rabe hat einen Advantage auf Proben ohne Angriff, die auf Sicht beruhen."],["Minion","Die Angriffe des Raben können nicht kritisch treffen, und er ist sofort besiegt, wenn er eine Injury erleidet."],["Himmelsgeboren","Im Flug löst der Rabe keine Reactive Strikes aus."],["Flinker Griff","Bei einem Krallenangriff oder einer Thievery-Probe hat der Rabe einen Advantage, wenn er sich in diesem Zug mindestens 10 Fuß geradlinig auf das Ziel zubewegt hat."],["{A1} Schlag: Kralle","Angriff +5, Reichweite 5 Fuß, 1W4 + 5 Keen-Schaden."]]}]},
      {n:"Wolfshund", hl:"Tier 1 Rival · Medium Animal", b:["*Wolfhound*",
        "**Physical** Str 3 · Def 16 · Spd 3   **Cognitive** Int 0 · Def 11 · Wil 1   **Spiritual** Awa 3 · Def 14 · Pre 1",
        "**Health** 15 (11–19) · **Focus** 3 · **Investiture** 0 · **Bewegung** 40 Fuß · **Sinne** 40 Fuß (Geruch)",
        "**Physical:** Agility +4, Athletics +5 · **Cognitive:** Intimidation +3 · **Spiritual:** Perception +5, Survival +5",
        {t:"glos", sp:1, x:[["Geschärfte Sinne","Der Wolfshund hat einen Advantage auf Proben ohne Angriff, die auf Geruch beruhen."],["{A1} Schlag: Biss","Angriff +5, Reichweite 5 Fuß, 1W6 + 5 Keen-Schaden. Bei Treffer kann der Wolfshund ein Ziel der Größe Large oder kleiner mit 1 Focus Prone machen und sich danach bis zu 10 Fuß bewegen, wobei er das Ziel hinter sich herzieht."],["{FREI} Rudelinstinkt","Innerhalb von 5 Fuß um einen Verbündeten kann der Wolfshund Gain Advantage als {FREI} nutzen."],["{REAKT} Auf der Jagd","Fällt ein Feind innerhalb von 30 Fuß um den Wolfshund Prone, bewegt er sich bis zur halben Bewegungsrate auf ihn zu."]]}]},
      {n:"Löwe", hl:"Tier 2 Rival · Medium Animal", b:["*Lion*",
        "**Physical** Str 4 · Def 17 · Spd 3   **Cognitive** Int 0 · Def 12 · Wil 2   **Spiritual** Awa 3 · Def 13 · Pre 0",
        "**Health** 30 (24–37) · **Focus** 4 · **Investiture** 0 · **Bewegung** 40 Fuß · **Sinne** 40 Fuß (Sicht)",
        "**Physical:** Agility +5, Athletics +7, Stealth +6 · **Cognitive:** Intimidation +5 · **Spiritual:** Perception +6",
        {t:"glos", sp:1, x:[["Hinterhalt","Zu Beginn jeder Szene kann der Löwe, wenn er nicht Surprised ist, eine Stealth-Probe gegen die höchste Spiritual Defense seiner Feinde ablegen. Bei Erfolg nimmt er einen schnellen Zug vor allen anderen Charakteren (zählt nicht als sein Zug dieser Runde)."],["Geschärfte Sinne","Der Löwe hat einen Advantage auf Proben ohne Angriff, die auf Sicht beruhen."],["Skrupelloser Räuber","Trifft der Löwe einen Feind, der in dieser Runde noch nicht am Zug war, verursacht der Angriff 1W8 Extraschaden."],["{A1} Schlag: Klaue","Angriff +7, Reichweite 5 Fuß, 1W8 + 7 Keen-Schaden."],["{A2} Sprung (1 Focus)","Der Löwe springt in ein freies Feld bis zu seiner Bewegungsrate weit. Landet er innerhalb von 5 Fuß eines Feindes, greift er ihn mit der Klaue an. Bei Treffer wirft er ein Ziel der Größe Medium oder kleiner Prone."]]}]},
      {n:"Pferd", hl:"Tier 2 Rival · Large Animal", b:["*Horse*",
        "**Physical** Str 3 · Def 17 · Spd 4   **Cognitive** Int 0 · Def 11 · Wil 1   **Spiritual** Awa 3 · Def 14 · Pre 1",
        "**Health** 25 (19–31) · **Focus** 3 · **Investiture** 0 · **Bewegung** 40 Fuß · **Sinne** 20 Fuß (Sicht)",
        "**Physical:** Agility +7, Athletics +6 · **Spiritual:** Perception +5",
        {t:"glos", sp:1, x:[["Lasttier","Die Tragkraft des Pferdes beträgt 500 Pfund."],["{A1} Schlag: Hufe","Angriff +6, Reichweite 5 Fuß, 1W6 + 6 Keen-Schaden."],["{A2} Tritt","Angriff +6, Reichweite 10 Fuß, 1W8 + 6 Impact-Schaden. Bei Treffer wird ein Ziel der Größe Medium oder kleiner 10 Fuß zurückgestoßen."],["{A2} Ansturm (1 Focus)","Das Pferd bewegt sich bis zu seiner Bewegungsrate geradlinig, ohne Reactive Strikes auszulösen, und kann dabei durch Felder von Feinden der Größe Medium oder kleiner pflügen. Jeder solche Feind, dessen Feld es betritt, muss eine Athletics-Probe gegen DC 15 bestehen oder wird Prone und erleidet 2W6 Impact-Schaden."]]}]}
    ]}
  ]},
  { id: "anpassen", t: "Stat Blocks anpassen", p: 387, ico: "gal/mb-handbook/ico-patron", b: [
    "Die Profile oben sind nur ein kleiner Ausschnitt der ikonischen Geschöpfe aus Scadrials reicher Tierwelt. Willst du andere Tiere darstellen, nenne einen bestehenden Stat Block einfach um: Vielleicht ist dein treues Reittier kein Pferd, sondern eine Giraffe! Hätte das gewünschte Tier einzigartige Fähigkeiten, die kein Stat Block abbildet, kannst du mit Erlaubnis der SL einen bestehenden Stat Block dieses Kapitels abwandeln oder einen Gegner-Stat-Block aus einem anderen Cosmere-RPG-Buch (etwa den Anhang „Animal Companions“ im Stormlight Handbook). Beachte dabei:",
    {t:"ul", x:["Benenne den Stat Block nach dem gewünschten Tier um.","Fügt mit der SL neue Fertigkeiten, Features und Fähigkeiten hinzu oder ersetzt bestehende, sodass die Werte gut zum Tier passen.","Entferne Features, die nicht zum Tier passen. Als Faustregel gilt: Für jede Fertigkeit, jedes nützliche Feature oder jede eigene Aktion, die du hinzufügst, entfernst oder senkst du eine bestehende. Soweit die SL nichts anderes sagt, sollte der geänderte Stat Block danach etwa so stark sein wie zuvor.","Nutzt dein Gefährte einen Gegner-Stat-Block aus einem anderen Cosmere-RPG-Buch, entferne den Abschnitt zu Opportunities und Complications, der für Gefährten nicht gilt."]},
    {t:"h4", x:"Beispiel-Features"},
    "Diese Features helfen, verschiedene Tiere Scadrials darzustellen. Bei Features mit mehreren Optionen wählst du eine; du kannst das Feature auch mehrfach nehmen und jedes Mal eine andere Wirkung wählen (etwa Wasserlebend und Kletterer).",
    {t:"dinge", art:"mas", x:[
      {n:"Wasserlebend / Kletterer / Verstohlen / Wendig", b:"Schwimmen, Klettern, Schleichen oder schwieriges Gelände (eins wählen) macht das Tier nicht Slowed."},
      {n:"Panzer / Fell / Schuppen / Schale", b:"Erhöhe den Deflect-Wert des Tiers um +2."},
      {n:"Geschärfte Sinne", b:"Das Tier hat einen Advantage auf Proben ohne Angriff, die auf seinem Hauptsinn beruhen."},
      {n:"Ausweichend / Himmelsgeboren / Glitschig", b:"Das Tier löst bei Bewegung, Flug oder Schwimmen (eins wählen) keine Reactive Strikes aus."},
      {n:"Flink", b:"Erhöhe eine oder mehrere Bewegungsraten um 10 Fuß."},
      {n:"Flug", b:"Verleiht dem Tier eine Flugrate von 30 Fuß."},
      {n:"Robust", b:"Erhöhe die Health des Tiers um 10."},
      {n:"Springer", b:"Das Tier kann ohne Probe doppelt so weit springen."},
      {n:"Behände", b:"Das Tier kann sich durch Felder von Feinden bewegen und seinen Zug im selben Feld wie ein williger Charakter beenden. Teilt es ein Feld mit einem anderen Charakter, kann es nicht gestreift werden, und Angriffe gegen es haben einen Disadvantage."},
      {n:"Geschult", b:"Das Tier erhält einen zusätzlichen Fertigkeitsrang in einer Fertigkeit deiner Wahl; ab Tier 2 zwei und ab Tier 3 drei zusätzliche Ränge."},
      {n:"Schlank", b:"Das Tier zählt beim Zwängen durch enge Stellen als eine Größe kleiner."}
    ]},
    "Diese Features sind nur Anregungen und nicht erschöpfend; erfindet gern mit der SL neue.",
    {t:"h4", x:"Beispiel-Aktionen"},
    "Um Aktionen besser an ein anderes Tier anzupassen, reicht oft eine Umbenennung oder ein anderer Schadenstyp. Für größere Änderungen bieten sich an:",
    {t:"dinge", sp:3, x:[
      {n:"Größere Reichweite", b:"Erhöhe die Reichweite eines Angriffs um 5 Fuß (etwa von 5 auf 10 Fuß)."},
      {n:"Kraftvoller Angriff", b:"Erhöhe die Schadenswürfel eines Angriffs um eine Stufe (etwa von W4 auf W6)."},
      {n:"Giftiger Angriff", b:"Bei Treffer kann das Tier 1 Focus ausgeben, damit das Ziel Afflicted [1W4 Vital] wird, bis es mindestens 1 Health zurückerhält."}
    ]},
    {t:"h4", x:"Beispiele für abgewandelte Stat Blocks"},
    "Diese Beispiele zeigen, wie du die obigen Stat Blocks zu neuen Tiergefährten umbaust; alle hinzugefügten Features stehen unter „Beispiel-Features“.",
    {t:"dinge", sp:2, x:[
      {n:"Alligator", hl:"aus Löwe", b:[{t:"ul", x:["Füge Schuppen hinzu (+2 Deflect).","Füge Wasserlebend hinzu (schwimmt ohne Slowed).","Ändere den Klauenangriff zu Biss (Schaden gleich).","Entferne die Aktion Sprung.","Senke die Bewegungsrate um 10 Fuß (auf 30 Fuß)."]}]},
      {n:"Delfin", hl:"aus Wolfshund", b:[{t:"ul", x:["Gib ihm eine Schwimmrate von 40 Fuß.","Senke die Bewegungsrate außerhalb des Wassers um 30 Fuß (auf 10 Fuß).","Ändere den Hauptsinn von Geruch zu Gehör (auch bei Geschärfte Sinne).","Füge Glitschig hinzu (keine Reactive Strikes beim Schwimmen).","Füge Springer hinzu (doppelte Sprungweite).","Entferne die Ränge in Intimidation."]}]},
      {n:"Falke", hl:"aus Rabe", b:[{t:"ul", x:["Füge Flink hinzu (Flugrate +10 Fuß).","Füge Geschult hinzu (Fertigkeit Survival).","Verstärke den Krallenangriff von 1W4 auf 1W6 (siehe „Beispiel-Aktionen“).","Entferne die Ränge in Deduction und Thievery.","Entferne das Feature Flinker Griff."]}]},
      {n:"Schlange", hl:"aus Katze", b:[{t:"ul", x:["Füge Schuppen hinzu (+2 Deflect).","Ändere den Hauptsinn von Sicht zu Geschmack (auch bei Geschärfte Sinne).","Füge Schlank hinzu (zwängt sich durch kleinere Räume).","Mache den Bissangriff giftig (siehe „Beispiel-Aktionen“).","Entferne die Ränge in Stealth und Persuasion.","Entferne Heimlicher Kletterer."]}]}
    ]}
  ]}
  ]
});
