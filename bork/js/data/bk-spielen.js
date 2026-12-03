/* BORK BORG – Optionaler Spielmodus „Alle Hunde kommen auf die Schimmernden Felder“ (S. 12–13) */
window.BK = window.BK || {};
BK.spielen = {t:"Alle Hunde kommen auf die Schimmernden Felder", kurz:"Schimmernde Felder", p:12,
 vor:"Wenn du als Hund spielen möchtest, erschaffe deinen Charakter vollständig auf folgende Weise neu:",
 regeln:[
  "Würfle nicht auf Silber. Du erhältst keinen Wasserschlauch und kein Essen. Würfle nicht auf den W6- und W12-Gegenstandstabellen. Du erhältst keine Rüstung und keine Waffen.",
  "Würfle zweimal auf Hundezeug.",
  "Du darfst keine Waffen benutzen oder Rüstung tragen; Gegenstände aus dem Kapitel Hundezeug sind ausgenommen.",
  "Würfle 3W6 auf Gewandtheit, Präsenz, Stärke und Zähigkeit wie gewohnt.",
  "Du darfst keine Präsenz einsetzen, um Schriftrollen zu lesen oder Fernangriffe zu machen. Du darfst jedoch einmal pro Kampf heulen (SG 12) und so einen Gegner zwingen, eine Probe auf Moral abzulegen, oder er verliert die Nerven.",
  "Du darfst nicht mehr als einen Gegenstand auf einmal tragen, es sei denn, du trägst ihn am Leib oder er steckt in deinem Hunderucksack. Trägst du einen Gegenstand, trägst du ihn im Maul.",
  "Statt eines Faustschlags für W2 Schaden hast du einen Biss für W6 Schaden.",
  "Deine Trefferpunkte sind Zähigkeit + W8 + 4.",
  "Du hast W2+2 Omen.",
  "Du darfst keine Optionale Klasse wählen.",
  "Du kannst für Menschen gemachte Gegenstände nicht ohne Weiteres handhaben. Das erfordert eine Probe auf Präsenz SG 13, sofern es überhaupt möglich ist.",
  "Du kannst dich klar mit allen anderen Hunden, Nutztieren und nichtmenschlichen Haustieren verständigen. Etwas einem Menschen mitzuteilen, das er nicht schon zu verstehen gelernt hat, erfordert eine Probe auf Präsenz, sofern es überhaupt möglich ist."],
 mini:{vor:"Wenn andere Spieler die Regeln für Optionale Klassen verwenden, wähle als Nächstes eine Miniklasse aus der folgenden Liste:", p:13, w:"W6", liste:[
  ["Rohling", "Dein Biss verursacht stattdessen W8+1 Schaden. Du darfst für Menschen gemachte Nahkampfwaffen, auch zweihändige, im Maul führen."],
  ["Hetzer", "Bei einem Angriff kannst du statt Schaden zu verursachen festlegen, dass dein Angriff die Rüstung deines Ziels für den Rest des Kampfes um eine Stufe senkt. Dieser Effekt gilt nur, wenn dein Angriff trifft und dein Ziel eine Art körperlicher Rüstung trägt."],
  ["Sänger", "Zu Beginn jeder Runde im Kampf wähle einen Verbündeten. Er erhält für den Rest dieser Runde +1 auf alle Proben."],
  ["Schleicher", "Du kannst kleine Gegenstände handhaben, ohne eine Probe auf Präsenz abzulegen. Du erhältst außerdem +3 auf Proben, um kleine Gegenstände von Leuten zu stehlen."],
  ["Zauberhund", "Du kannst eine Schriftrolle fressen, um Zugriff auf ihre Kraft zu erhalten. Dein Verdauungssystem kann so viele Schriftrollen speichern, wie du Präsenz hast; danach bedeutet das Fressen neuer Schriftrollen, alte zu vergessen. Du setzt Kräfte genau wie ein Mensch ein."],
  ["Versuchsobjekt", "Deine Trefferpunkte sind Zähigkeit + W8. Immer wenn dich ein Angriff, eine schädigende Kraft oder eine andere feindselige Fähigkeit trifft, besteht eine Chance von 1 zu 4, dass dein Angreifer unmittelbar danach eine Arkane Katastrophe erleidet."]]},
 art:{vor:"Schließlich bestimme, was für ein Hund du bist:", w:"W6", liste:["Mischling unerratbarer Herkunft","Begleithund","Jagdhund","Hund, der kein Hund ist","Zughund","Preisgekrönter Rassehund"]}
};
