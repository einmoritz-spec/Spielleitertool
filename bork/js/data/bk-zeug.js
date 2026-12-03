/* BORK BORG – Hundezeug (S. 9) und die Optionale Klasse Hermetischer Kynanthrop (S. 10–11) */
window.BK = window.BK || {};
BK.zeug = {t:"Hundezeug", p:9, wuerfel:"W8", text:"Die folgenden Gegenstände können für den Gebrauch mit Hunden gekauft werden.", liste:[
 ["Tragegriff", 10, "Ein kleiner Sattel mit einem Griff oben. Erlaubt es dir, einen Hund einfach über Hindernisse zu heben."],
 ["Entwurmungsfutter", 4, "Bitter und unangenehm, spült aber nach W6 Tagen Parasiten aus."],
 ["Hunderucksack", 10, "Ein kleiner Rucksack für einen Hund. Der Hund kann keine Gegenstände daraus holen und sich nur schwer herauswinden, aber er behindert ihn auch nicht."],
 ["Eisenzähne", 15, "Ein geschärftes Mundstück. Muss dem einzelnen Hund angepasst werden. Erhöht seinen Bissschaden um eine Würfelstufe (etwa von W4 auf W6 oder von W6 auf W8). Außerhalb des Kampfes ungesund zu tragen. Hunde können damit nichts im Maul tragen."],
 ["Gepolsterte Kampfmontur", 20, "Dicke Stoffrüstung für einen vierbeinigen Kämpfer. Verbessert die Rüstung des Hundes um eine Würfelstufe (etwa von 0 auf −W2 oder von −W2 auf −W4), bis höchstens −W4."],
 ["Schlitten", 25, "Wie ein kleiner Wagen, kann aber von Hunden über Schnee oder anderes schwieriges Gelände gezogen werden, ohne stecken zu bleiben."],
 ["Wutsnacks", 15, "Aus Pilzen und Aas gemacht. Verfüttert man sie einem Hund, kann er als Teil seiner nächsten Aktion einen zusätzlichen Angriff machen, erleidet aber am Ende der Runde 2 Schaden, der Rüstung umgeht. Frisst ein Hund vor seiner Aktion mehr als einen Wutsnack, muss er für jede weitere Dosis eine Probe auf Zähigkeit SG 15 bestehen, um nicht sofort zu sterben."],
 ["Langer Ast", 0, "Ein sehr langer Ast, stolz aus einem nahen Wald gefischt. Hält ein Hund ihn im Maul und rennt an dir vorbei, musst du eine Probe auf Gewandtheit SG 7 bestehen, um nicht umzufallen."]
]};
BK.klasse = {t:"Hermetischer Kynanthrop", p:10, opt:"Optionale Klasse", text:[
 "Menschen sind bedürftige, widerwärtige Kreaturen. Du duldest ihre Gesellschaft gelegentlich, aber du verstehst sie nicht wirklich.",
 "Hunde dagegen. Dein Rudel? Deine Sippe?",
 "Du würdest mit ihnen durch jeden Wald rennen, an ihrer Seite jeden Mond anbellen."],
 start:"Beginnt mit W4 × 10 S und W2+1 Omen.", tp:"Zähigkeit + W6 + 1",
 herkunft:{t:"Seltsame Herkunft", w:"W6", liste:[
  "Ein wilder Streuner, von einem verwilderten Rudel adoptiert. Du hast sie verloren und suchst die Wiedervereinigung.",
  "In einem Zwinger von Galgenbeck aufgezogen. Dafür gemacht. Starke, ungelöste Gefühle gegenüber deinen Haltern brodeln in dir.",
  "Du warst ein Grabhund von Bergen Chrypt. Du hast dich dafür entschieden, und die anderen stellten deinen Stammbaum nicht infrage.",
  "Auf einem Felsen im Endlosen Meer hast du in Einsamkeit gelebt. Dass deine Natur seltsam ist, ist dir erst kürzlich bewusst geworden.",
  "Ein Adliger aus Schleswig, von einem mächtigen Appetit ergriffen. Du hast deine Familie und die Köche verschlungen und bist in die Wildnis geflohen.",
  "Du hast eine kleine Holzstatue geleckt, deine Haut mit einer Salbe eingerieben, das richtige Bier getrunken und alle gebührenden Handel angeboten. Keiner wurde angenommen. Du bist eine Fälschung. Du willst, dass andere in dir einen Kynanthropen sehen, denn das ist das Einzige, was deinem Leben Sinn gegeben hat."]},
 faehig:{t:"Fähigkeiten", p:11, fest:[
  ["Rudelführer", "Deine Gruppe darf +2 Hunde mehr adoptieren. Hat bereits ein anderer SC dieses Merkmal, dürfen stattdessen alle Hunde, die deine Gruppe adoptiert, höchstens +1 Befehl mehr lernen."],
  ["Hören und Gehorchen", "Du darfst deine Aktion opfern, um stattdessen einem verbündeten Hund eine Aktion zu geben. Der Hund erhält +3 auf alle Proben und verursacht bei Angriffen in dieser Aktion +2 Schaden."],
  ["Nie allein", "Würfle auf der Tabelle „Wolf wie ich“ statt auf der Waffentabelle. Dein neuer Hund lernt drei Befehle deiner Wahl. Bist du ohne Hund, erleidest du +1 SG auf alle Proben. Stirbt ein Hund unter deinem Kommando, lege eine Probe auf Zähigkeit SG 13 ab oder brich für den Rest deiner nächsten Aktion untröstlich zusammen."]],
  w:"W6", liste:[
  ["Diätplan", "Du darfst einem Hund eine Heilige oder Unreine Schriftrolle verfüttern. Wird dieser Hund im Kampf getroffen, wirkt er sofort den Spruch der gefressenen Schriftrolle und zielt zufällig unter denen in der Nähe. Diese Fähigkeit kann immer nur einen Hund betreffen. Verfütterst du einem einzelnen Hund auf diese Weise mehr als eine Schriftrolle, explodiert er und löst eine Arkane Katastrophe aus."],
  ["Wut des Rudels", "Wird ein verbündeter Hund getroffen, erhältst du für den Rest des laufenden Kampfes −1 SG auf deine Angriffe."],
  ["Vereint bis ins Grab", "Würde ein verbündeter Hund getroffen, darfst du den Schlag an seiner Statt nehmen. Würdest du getroffen, darf ein verbündeter Hund den Schlag an deiner Statt nehmen."],
  ["Vierfüßig", "Du musst nie würfeln, um mit Dickicht, dichtem Bewuchs oder unebenem Gelände fertigzuwerden oder um dich durch kleine Spalten zu zwängen."],
  ["Hundegesang", "Einmal pro Kampf kannst du eine Aktion aufwenden und heulen. Dann erhalten alle deine Verbündeten für den Rest des Kampfes −1 SG auf ihre Angriffe."],
  ["Flöhe", "Wann immer du getroffen wirst, schüttelst du eine Handvoll elender Blutsauger ab. Dein Angreifer erleidet W2 Schaden, der Rüstung ignoriert, sofern er überhaupt einen Blutkreislauf hat."]]}
};
