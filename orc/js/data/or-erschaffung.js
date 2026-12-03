/* ORC BORG – Deinen Ork erschaffen (S. 7–10), Aufstieg, Wunder; Orcborg (S. 19) */
window.OR = window.OR || {};
OR.fae = {t:"Deinen Ork erschaffen", p:7,
 text:["Würfle 4W6, entferne den niedrigsten Würfel und zähle den Rest zusammen, um deinen Modifikator für jede Fähigkeit zu bestimmen. (Hast du eine Klasse gewählt, wie den Orcborg weiter hinten im Buch, würfle stattdessen 3W6.) Die gewürfelte Zahl brauchst du danach nicht mehr.","Du kannst das der Reihe nach tun oder alle vier würfeln und beliebig zuteilen – alle am Tisch sollten dieselbe Methode benutzen."],
 werte:[["1–4","−3"],["5–6","−2"],["7–8","−1"],["9–12","+0"],["13–14","+1"],["15–16","+2"],["17–20","+3"]],
 faehig:[["Präsenz","Erspähen, zielen, quatschen, Kräfte einsetzen"],["Gewandtheit","Ausweichen, rennen, schleichen, neu verdrahten"],["Stärke","Zerschmettern, hieven, treten, greifen"],["Zähigkeit","Widerstehen gegen Leere/Elektrizität/Hitze/Kälte, beeindrucken"]],
 tp:"Deine Trefferpunkte (TP) sind gleich W8 plus dein Zähigkeits-Modifikator.",
 dann:"Würfle auf allen folgenden Tabellen so oft wie angegeben, in der abgedruckten Reihenfolge – außer auf den Tabellen Musikschnecken und Musikrichtung, die optionale Untertabellen ineinander sind.",
 proben:{t:"Proben", p:7, text:"Addiere oder subtrahiere deinen Modifikator zu bzw. von einem W20-Wurf, um eine PROBE abzulegen. Vergleiche das Gesamtergebnis mit dem Schwierigkeitsgrad (SG) der Probe – erreichst du ihn oder mehr, gelingt sie. Weniger, und sie misslingt.", sg:[["10","Einfach genug"],["12","Normal"],["14","Anspruchsvoll"],["16","Richtig schwer"],["18","Kaum möglich"]]}};
OR.herkunft = {t:"Herkunft", w:"W8", p:8, vor:"Teilst du eine Herkunft mit einem anderen SC, gibt es da eine gemeinsame Geschichte.", liste:[
 "Von wilden Menschen in den Raumfahrer-Gebieten gejagt, bis du stark genug warst, dich zu verteidigen",
 "Akolyth eines kürzlich verbannten Brüllpriesters in einer der großen Brüllhallen",
 "Treuer (?) Leibwächter eines berüchtigten, inzwischen toten Rumpfkönigs",
 "Aus deinem Großen Roboter gerissen (du trägst noch die Narben) und begierig, wieder zu fahren",
 "Von einem rivalisierenden Pilzhirten aus dem Geschäft gedrängt, Hof in Trümmern",
 "Clan wegen mangelnder Frömmigkeit in Ungnade gefallen, verzweifelt bemüht, deinen Glauben zu beweisen",
 "Einziger Überlebender eines Frostschutzmittel trinkenden Kults, begierig auf eine neue spirituelle Beschäftigung",
 "Alles beim Wetten auf Tentakelbestien-Grubenkämpfe verloren, schuldest ein paar fiesen Orks Geld"]};
OR.merkmale = {t:"Körperliche Merkmale", w:"2 × W12", p:8, liste:[
 "Riesige verdammte ZÄHNE","Irres AUGE","Wilde Frisur","Anstößiger Modegeschmack","So breit wie hoch",
 "Bionisches Teil (W6: 1–3 Arm, 4–5 Bein, 6 Kiefer)","Kraftvoll fett","Vernarbt und gezeichnet","Auffälliges Tattoo","Großer Arsch",
 "TREUE-BRANDZEICHEN eines Rumpfkönigs auf der Brust","Eingebaute WAFFE (würfle W6+1, ersetzt eine Hand)"]};
OR.zeug = {t:"Zeug", w:"3 × W20", p:9, liste:[
 "Messingschlagring eines Akolythen (W3)","Brandbombe (W6, streut)","Trommel","Ghettoblaster und W3 Musikschnecken","Technozauberer-Deck","25 m verstärktes Verlängerungskabel","Große Rolle Gaffer-Klebeband","Außerirdisches Hundevieh (5 TP, Moral 5, Biss W6, Präsenz zum Befehligen)","2W10 schmierige Zigarren","Verdammt großer Hut","Scheißtreter-Nagelsohlen","Sechserpack Pilzschnaps","Beutel Mist-Pilze","Großer Schraubenschlüssel (W4)","Dose Sprühfarbe","Nietenpistole (W4) und W20 Nieten","Schweißbrenner (W3)","Brüllhelm","Zufälliges Gebet","Zufällige Technozauberer-Rune"]};
OR.musik = {t:"Musikschnecken", w:"W6", vor:"Siehe Musikrichtungen unten für mehr Infos", liste:[
 ["Asteroid Jam","Rokk Bastard"],["Slugfuckers Inc","Slugfuckers Inc"],["Big Doktor Apokalypse","Lil Skabba Razz"],["Junk Junk Junk","Mogs Hulldecker"],["Kickdoor One Hundred","Dog Full-Auto"],["[ TRASH ]","Sixty Six Seventy"]],
 gen:{t:"Musikrichtungen", w:"W8, wenn du willst", liste:["Trommel-Bastard","Thrash-Gebrüll","Orkische Hymnen","Klavierhammer","Industrial-Lärm","Apokalypse-Gothic","Goblin-Skiffle","Müllkanone"]}};
OR.ruest = {t:"Rüstung", w:"W4, aber W2, wenn du mit einer Kraft startest", p:10, liste:[
 ["Keine","+1 auf deinen Angriff"],["Schrott und Gerümpel","−W2 auf Schaden, den du nimmst"],["Schweres Metall","−W4 Schaden, −1 auf deinen Angriff"],["Kraftgestell","−W4 Schaden, 3t ausgeben, um es eine Stunde zu betreiben (sonst −4 auf alles)"]]};
OR.waffen = {t:"Waffen", w:"W12, aber W6, wenn du mit einer Kraft (einem orkischen Gebet oder einer Technozauberei-Rune) startest", p:11, vor:"Benutzt du eine zweihändige Waffe einhändig, würfle den Angriff mit −4.", liste:[
 ["Zähne und Klauen","W2",""],["Stichmesser","W4",""],["Knüppel","W4",""],["Zertrümmerer","W6",""],["Schneider","W6",""],
 ["Blaster","W6","Fernkampf, einhändig, mit Präsenz+6 Schuss"],["Zapper","W8",""],["Kanone","W8","Fernkampf, zweihändig, mit Präsenz+6 Schuss"],
 ["Verwüster","W10","zweihändig"],["Untergangskanone","W8","zweihändig; feuert das ganze Magazin auf einmal, also würfle W3 Angriffe pro Angriff; kommt mit Präsenz+3 Magazinen"],["Reißklaue","W10",""],["Autozerfleischer","W12","zweihändig"]]};
OR.wunder = {t:"Wunder", p:10, text:["Du bist dazu bestimmt, in interessanten Zeiten zu leben, und die Ork-Götter sind dir gnädig, oder lachen dich zumindest aus, was ziemlich dasselbe ist.","Du startest mit W2 Wundern und erhältst W2 Wunder zurück, jedes Mal wenn du eine Nacht durchschläfst."],
 wahl:"Gib ein Wunder aus, um (eins wählen):", liste:["Doppelten Schaden bei einem einzelnen Angriff zu verursachen","Einen beliebigen Würfel, den du sehen kannst, neu zu würfeln","Schaden, den man dir zufügt, zu halbieren","Den SG einer Probe um 4 zu senken"]};
OR.aufstieg = {t:"Aufsteigen", p:10, text:"Wenn du einen Auftrag abschließt, etwas Wichtiges tötest oder die Ork-Götter auf irgendeine dreiste Weise erfreust, bekommst du:", liste:["+W6 TP","Eine beliebige Fähigkeit um 1 Punkt erhöhen, und","Würfle einmal W6 auf der folgenden Tabelle und erhalte:"], tab:[["1–3","nichts"],["4","3W10 TEK"],["5","ein Gebet"],["6","eine Technozauberer-Rune"]]};
OR.orcborg = {t:"Klasse: Orcborg", p:19,
 vor:"Du kannst bei der Charaktererschaffung wählen, einen Orcborg zu spielen. Tust du das, würfle 3W6 statt 4W6 (niedrigsten streichen) für deine Werte.",
 text:"Deine Beine sind Federn und Kolben. Deine Arme sind bestachelte und rostige Mordwerkzeuge. Deine Eingeweide laufen mit Autobatterien und Raumschiffsprit. Deine Augen wurden durch eine Billig-Videokamera ersetzt. Dein Gehirn ist ein umfunktionierter MP3-Player. Du bist der Beweis für den Einfallsreichtum orkischer Chirurgen und Ingenieure (und die Widerstandskraft des Orkkörpers), und je näher der UNTERGANG rückt, desto mehr Metall wirst du.",
 start:["Du bekommst die gewöhnliche Startausrüstung plus eine zufällige Technozauberer-Rune – da du mit einer Kraft startest, würfelst du auf bestimmten Ausrüstungstabellen mit kleineren Würfeln, wie angegeben.","Deine Rune ist in einem Körperteil installiert (such dir eins aus), und du bist so an ihren Gebrauch gewöhnt, dass du sie mit SG10 statt SG12 wirkst.","Du kannst sie gegen jede andere Rune austauschen, die du findest.","Wird das gewählte Körperteil VERSTÜMMELT, ist die Rune zerstört."],
 auch:"Beginne außerdem mit einem der folgenden:",
 vorzug:[["1","VIELE KAMERAS","Du handelst immer vor den Gegnern; gelingt dir die Initiativeprobe in der ersten Kampfrunde, darfst du eine zusätzliche Aktion ausführen, bevor irgendjemand sonst handelt."],
  ["2","RÄDER","Du hast Räder statt Beinen. (Oder ein Rad und einen guten Gleichgewichtssinn.) Auf ebenem Boden bist du schneller als alle anderen, aber mit rauem Gelände tust du dich schwer. Treppen steigen ist sehr schwierig."],
  ["3","TECHNOKOPIERER","Du hast eine Satellitenschüssel auf dem Kopf, mit der du Technozauberei kopieren kannst, die du jemand anderen wirken siehst; die Rune zählt bis zu deinem nächsten Schlaf als eine der Kräfte, auf die du Zugriff hast. Geht beim Wirken etwas schief, geht es gewaltig schief."],
  ["4","ELEKTRISCHE HÄNDE","Deine bloßen Hände zählen als W4-Waffen. Probe auf Stärke SG12, um jemanden zu packen: Er lässt fallen, was er hält, während er zuckt. Du kannst mit den Fingern auch kleine Maschinen betreiben oder lustige Lichtshows veranstalten."],
  ["5","ÜBERTAKTET","Nimm W3 Schaden und wähle einen Wert. +2 auf Proben mit diesem Wert für die nächste Stunde. Hast du noch eine Nase, bekommst du dabei schreckliches Nasenbluten."],
  ["6","TOASTER","Dein Kopf wurde durch einen Toaster ersetzt. +1 auf Präsenz-Proben wegen deines kühlen Kopfes. Verwandelt Brot in Toast; schafft auch Muffins und Crumpets, aber die Rezepte für beide sind der Zeit verloren gegangen."]],
 herkunft:{t:"Orcborg-Herkunft", w:"W6", liste:["Leibwächter eines in Ungnade gefallenen Technozauberers","Wirklich der Industrialmusik verschrieben","Selbstgebautes „perfektes Wesen“","Roboter-Messias eines erloschenen UNTERGANGS-Kults","KI-Experiment, in eine Leiche eingebaut","Goblin, der den kleinsten Großen Roboter im Wrack steuert"]}};
