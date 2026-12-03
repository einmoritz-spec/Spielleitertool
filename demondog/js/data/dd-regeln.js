/* Demon Dog – Regeln (S. 18–23) */
var DD = window.DD || (window.DD = {});
DD.regeln = [
 {id:"kampf", t:"Kämpfen", p:18, b:[
  {t:"p", x:"Spieler würfeln sowohl für ihre Angriffe als auch für ihre Verteidigung. Kreaturen und Feinde würfeln im Kampf nicht. Der SG für Angriffe und Verteidigung wird wie bei jeder Probe modifiziert."},
  {t:"kv", x:[["Nahkampf","SG 12 STÄRKE"],["Fernkampf","SG 12 PRÄSENZ"],["Verteidigung","SG 12 BEWEGLICHKEIT"],["Trotzig brüllen","SG 12 ZÄHIGKEIT (hilft nicht)"]]},
  {t:"p", x:"Du landest bei einer **20** einen Treffer und patzt bei einer **1**."},
  {t:"ul", x:["**Treffer beim Angriff:** Senke die Rüstung des Feindes um 1 Stufe und richte doppelten Schaden an.","**Treffer bei der Verteidigung:** Würfle sofort einen Angriff, gratis!","**Patzer beim Angriff:** Deine Waffe zerbricht oder geht verloren.","**Patzer bei der Verteidigung:** Senke deine Rüstung um 1 Stufe und erleide doppelten Schaden."]},
  {t:"p", x:"Fällst du unter 0 TP, bist du tot. Bei genau 0 TP bist du gebrochen – würfle einen W4."},
  {t:"w", h:"Bin ich tot?", w:"W4", x:[
   "Du fällst für W4 Runden bewusstlos um und erwachst mit W4 TP.",
   "Würfle einen W6: 1–5 = gebrochenes oder abgetrenntes Glied. 6 = Auge verloren. Du schreist W4 Runden vor Schmerz und erhältst dann W4 TP.",
   "Blutsturz: Tod in W2 Stunden, wenn nicht behandelt. Alle Proben haben in der ersten Stunde SG 16, in der letzten Stunde SG 18.",
   "Du verlierst 1W20 TP und stirbst."]}]},
 {id:"moral", t:"Moral & Reaktion", p:19, b:[
  {t:"h", x:"Moral"},
  {t:"p", x:"Ist ein Monster allein und bei 1/3 seiner TP, oder ist sein Anführer bzw. die Hälfte seiner Kumpane getötet, würfle 2W6. Liegt das Ergebnis über der Moral der Kreatur, würfle einen W6."},
  {t:"w", h:"Moralprobe", w:"W6", x:["Haut ab.","Fängt an, um sein Leben zu betteln.","Macht sich in die Hose und fängt an zu betteln.","","",""].slice(0,3), von:["1–3","4–5","6"]},
  {t:"h", x:"Reaktion"},
  {t:"p", x:"Wenn du einem Monster oder einem anderen Rüpel begegnest, würfle 2W6 und sieh unten nach, was sie von dir halten."},
  {t:"w", h:"Reaktion", w:"2W6", x:["Töten","Wütend (droht dir)","Wütend (beschimpft dich)","Gleichgültig","Fast freundlich","Hilfsbereit"], von:["2–3","4–5","6–7","8–9","10–11","12"]}]},
 {id:"schaden", t:"Schaden & Heilung", p:20, b:[
  {t:"p", x:"Schreib deine Startwerte auf. Auf sie fällst du zurück, wenn du stirbst. Schummel nicht; wir merken es, wenn du schummelst."},
  {t:"p", x:"Wenn du Schaden nimmst, kannst du sterben, wenn du nicht aufpasst, und Sterben ist nicht gut. Ich meine, es ist nicht das Ende, aber du fängst wieder von vorn an."},
  {t:"p", x:"Wirst du verletzt und stirbst nicht, kannst du Trefferpunkte durch Biertrinken zurückbekommen. Die normale Medizin wirkt bei dir nicht mehr, aber dieses schäumende Elixier macht dich wieder heil. Es lässt dir auch Haare auf der Brust wachsen und macht dir Lust auf Schlägereien, also gewinnt man doppelt."},
  {t:"p", x:"Hast du das Pech zu sterben, können dich deine Gefährten zurückholen, indem sie deinen Aufseher rufen und einen weiteren Pakt schließen. Ja, das ist nicht gut, also tut es nicht oft. Du kommst als frischer Hund zurück, ohne die Gaben deiner letzten Stufe. Die musst du dir erst wieder verdienen. Zum Glück verändert dich das Erreichen aller Gaben einer Stufe so sehr, dass du mit allen Gaben der niedrigeren Stufen zurückkehrst."},
  {t:"p", x:"Stirbst du auf Stufe zwei, kehrst du auf Stufe zwei zurück, aber ohne Gaben. Stirbst du auf Stufe drei, musst du ziemlich blöd gewesen sein, denn jetzt bist du schwer totzukriegen. Verliere deine Gaben, setze deine Werte zurück und beginne Stufe drei von vorn – nur dass dir diesmal das Zeichen des Idioten ins Fleisch tätowiert ist."},
  {t:"kv", x:[["Ein Schluck Bier","heilt W4 TP"],["Ein ganzes Pint","heilt W6 TP"],["Ein ordentlicher Kneipenabend","heilt W10 TP"]]},
  {t:"p", x:"Was könnte schon schiefgehen?"}]},
 {id:"lernen", t:"Überleben & Lernen", p:21, b:[
  {t:"p", x:"Am Ende einer Aufgabe oder eines Abenteuers sagt dir die Spielleitung, ob du genug getan hast, um auf den Tabellen unten zu würfeln und eine Gabe des Barons von deinem Aufseher zu bekommen. Erledigt der Aufseher, was seine Barone wollen, stärken sie ihn mit Gaben, die an dich weitergegeben werden."},
  {t:"h", x:"Mehr TP"},
  {t:"p", x:"Würfle 6W10. Ist das Ergebnis gleich oder größer als deine aktuell maximalen TP, erhöhe sie um W6."},
  {t:"h", x:"Taschengeld"},
  {t:"p", x:"Hat dein Aufseher beim Deal etwas Kohle gemacht, gibt er vielleicht etwas weiter. Oder auch nicht. Es sind launische Bastarde."},
  {t:"w", h:"Kohle", w:"W6", x:["Nichts","Nüscht","Einen Scheiß","1W10 Silber","2W10 Silber","3W10 Silber"]},
  {t:"h", x:"Wertänderungen"},
  {t:"p", x:"Würfle einen W6 gegen jeden Wert. Ergebnisse gleich oder höher als der Wert erhöhen ihn um 1, bis maximal +6. Ergebnisse darunter senken den Wert um 1. Werte von −3 bis +1 werden immer um 1 erhöht, außer das W6-Ergebnis ist eine 1. Dann wird der Wert um 1 gesenkt, aber nie unter −3."}]},
 {id:"gaben", t:"Gaben des Dämonenbarons", p:22, b:[
  {t:"p", x:"So wirst du richtig mächtig. Hunde der Stufe eins sind zäh, aber größere Zahlen sind besser, also sind Hunde der Stufe zwei noch zäher. Wenn du eine Stufe aufsteigst, schreib deine Werte auf. Stirbst du, setzt du auf diese zurück."},
  {t:"p", x:"Auf Stufe zwei darfst du deine Gunst zweimal einsetzen, auf Stufe drei dreimal."},
  {t:"gabe", h:"Stufe 1", x:["Addiere 1 zum Waffenschaden.","Nimm 1 Schaden weniger.","Schneller heilen. Bier gibt 1 TP mehr.","Addiere 1 zu Schatzwürfen.","Brüllen. Einmal am Tag jemandem Angst einjagen.","Essen? Wer braucht das schon? Ich nicht."], n:"Würfelst du ein Duplikat, darfst du eine Gabe wählen. Hast du alle sechs, steige auf Stufe 2 auf."},
  {t:"gabe", h:"Stufe 2", x:["**Dämonenschwert.** Ein Dämon besetzt deine Waffe. +2 Schaden.","**Unheilvoller Imp.** Du scheißt eine Miniaturkopie deiner selbst aus. Nutzlos im Kampf, aber verdammt gerissen!","**Boshaftes Auskotzen.** Einmal pro Tag W6 Schaden – kein Trefferwurf!","**Süßer Nektar.** Einmal pro Tag kannst du einen Weinschlauch mit Pisse füllen. Für irgendeinen anderen Deppen zählt sie als Bier.","**Das Mal der Macht.** (Würfle zweimal auf der Tabelle der Dämonenmale und wähle eines davon.)","**Dämonischer Rückhandschlag.** (Wähle einen zweiten Dämonenfürsten; du musst 2 Fleißarbeiten für seine Gabe erledigen.)"], n:"Würfelst du ein Duplikat, darfst du eine Gabe wählen. Hast du alle sechs, steige auf Stufe 3 auf."},
  {t:"gabe", h:"Stufe 3", x:["**Gottlose Flügel.** Du kannst ein Stück herumfliegen. (Würfle jede Minute Zähigkeit SG 14, um oben zu bleiben.)","**Von toten Kindern heimgesucht.** Du erhältst W6 Geisterchen, die dir so weit gehorchen wie dein Imp.","**Spottender Schatten.** Dein Schatten hat einen eigenen Willen und eine niedrige Meinung von dir.","**Kräftiger Körperbau.** Du wächst einen Fuß und bekommst Muskelberge.","**Schattenwandel.** Einmal am Tag kannst du dich zwischen zwei Schatten teleportieren, die du sehen kannst.","**Flammendes Blut.** Du kannst dich schneiden (W3 Schaden), um ein Feuer zu entfachen oder Feuer auf einen Feind zu schleudern (W6 Schaden)."], n:"Würfelst du ein Duplikat, darfst du eine Gabe wählen. Hast du alle sechs, bist du so gut, wie man nur werden kann. Gut gemacht. Nimm einen Drink."}]}
];
