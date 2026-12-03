/* Sölitary Depths – Verliese: Bedrohungsstufe, Begegnungen, Türen, Folgen, Fallen (S. 6–10) */
var SD = window.SD || (window.SD = {});
SD.bs = {p:6, t:"Bedrohungsstufe (BS)", text:[
 "Jedes Verlies hat eine Bedrohungsstufe (BS), getrennt vom SG, mit dem neue Räume erwürfelt werden.",
 "Sie gibt an, wie gefährlich ein Verlies in Bezug auf seine Fallen und Gegner ist.",
 "Im Überland beträgt die BS 12.",
 "Überall in diesem Buch wird auf „BS-Züge“ verwiesen. Das sind im Grunde Züge mit der Bedrohungsstufe als Zielwert.",
 "Tipp: Schreib dir zu Beginn jedes Verlieses den Verlies-SG und die BS auf, damit du sie nicht vergisst!"],
 l:[["9","Leicht"],["12","Normal"],["15","Schwer"]]};
SD.bsorakel = {p:6, t:"Vereinbarkeit mit den optionalen Orakel-SG-Regeln", text:[
 "Viele Gefahren in diesem Buch, darunter Fallen und Gegner, benutzen die BS direkt.",
 "Willst du die BS aber nutzen, um die optionalen Orakel-SG-Regeln anzupassen, addiere zu Beginn des Verlieses BS−12 zu deinem Orakelwurf und wende dann die Obergrenze (standardmäßig 18) auf den entstehenden SG an.",
 "Zum Vergleich ergäben sich daraus folgende Modifikatoren:"],
 l:[["−3","Leicht"],["±0","Normal"],["+3","Schwer"]],
 ende:["Schreib diesen Orakel-Modifikator zusammen mit Verlies-SG und BS auf!","So erhalten Bedrohungen, die dieses Buch nicht abdeckt, automatisch einen SG, und der SG wächst mit der BS."]};
SD.begegnung = {p:7, t:"Gegnern begegnen", text:[
 "Wenn du einen Gegner siehst, heißt das nicht unbedingt, dass der Gegner dich gesehen hat.",
 "Mache einen BS-Geschicklichkeitszug (BS−3, wenn der Gegner beschäftigt und nicht alarmiert ist, BS+3, wenn er alarmiert ist), um festzustellen, ob er dich zuerst sieht."],
 l:[{n:"Voller Treffer", t:"Er bemerkt dich überhaupt nicht.", k:["Ziehst du dich in den Raum zurück, aus dem du kamst, gelingt das automatisch.","Willst du dich vorbeischleichen, musst du einen BS−3-Präsenzzug treffen, sonst sieht er dich.","Willst du kämpfen, hast du die Initiative."]},
  {n:"Teiltreffer", t:"Er ahnt etwas. Er ist jetzt alarmiert.", k:["Ziehst du dich in den Raum zurück, aus dem du kamst, gelingt das automatisch.","Willst du dich vorbeischleichen, musst du einen BS-Präsenzzug treffen, sonst sieht er dich.","Willst du kämpfen, würfle Initiative."]},
  {n:"Fehlschlag", t:"Er sieht dich. Er ist jetzt alarmiert.", k:["Würfle seine Reaktion. Will er Blut sehen, würfle Initiative und beginne den Kampf. Wenn nicht, würfle auf die Chaos-Vorzeichen, um zu erfahren, was er will."]}]};
SD.tueren = {p:7, t:"Verschlossene Türen/Hindernisse", text:[
 "Mache einen BS-Zug mit dem passenden Wert, meist Stärke oder Präsenz.",
 "Ist es eine verschlossene Tür und du hast einen Dietrich, lege die Probe mit −3 Schwierigkeit ab. Bei einem Teiltreffer/Fehlschlag bricht der Dietrich."],
 l:[["Voller Treffer","Öffne die Tür/räume das Hindernis aus dem Weg und mach weiter."],["Teiltreffer","Du kommst weiter, aber eine Gefahr wird enthüllt. (Würfle neu auf „Verschlossene Tür/Hindernis“.)"],["Fehlschlag","Du kommst nicht weiter, und eine Gefahr wird enthüllt. (Würfle neu auf „Verschlossene Tür/Hindernis“.)"]]};
SD.folgen = {p:8, t:"Folgen eines Teiltreffers", w:"W6", text:"Wenn du in einem Verlies bist und ein Teiltreffer unklar ist, würfle einen W6:",
 l:[["1","Kleiner Schaden (W2/W4, je nach Schwere der Handlung)"],["2","Führe eine neue Gefahr ein (siehe „Eine Gefahr enthüllen“)"],["3","W6: 1–3 verliere einen Gegenstand, 4–6 verliere W20 Silber"],["4","Deine Handlung hat eine unbeabsichtigte negative Wirkung"],["5","Überraschende negative Entwicklung"],["6","Ein Freund (oder du, wenn du allein bist) gerät in Gefahr"]],
 ende:"Benutze das Orakel, wenn du bei Einzelheiten noch unsicher bist."};
SD.gefahr = {p:8, t:"Eine Gefahr enthüllen", w:"W6", text:"Würfle einen W6:",
 l:[["1","Falle"],["2","Verschlossene Tür/Hindernis in der Umgebung"],["3","Gefahr aus der Umgebung"],["4","Gewöhnliche Begegnung"],["5","Vorrat verbraucht (Fackel/Lampenöl im Verlies, Nahrung im Überland)"],["6","NSC – würfle die Reaktion mit −2 Modifikator"]]};
SD.laerm = {p:8, t:"Zeit verschwenden/Lärm machen", text:[
 "Jede Tätigkeit, die Zeit verschwendet oder Lärm macht, hat eine Chance von 1 zu 6, eine Gefahr zu enthüllen. (Benutze die Tabelle oben.)",
 "Verschwendest du viel Zeit oder machst viel Lärm, erhöhe das auf eine Chance von 2 zu 6, eine Gefahr zu enthüllen.",
 "Dazu gehören: zurückgehen, rasten, langwierige Kämpfe, Türen einschlagen usw."]};
SD.fallen = {p:9, t:"Fallen", text:"Finde Fallen mit einem BS-Präsenzzug.",
 l:[["Voller Treffer","Du bemerkst die Falle und ihre Art; du kannst dich zurückziehen (falls möglich)."],["Teiltreffer","Du bemerkst eine Art verborgene Falle, kennst aber die Einzelheiten nicht. Willst du sie entschärfen/umgehen, mache einen BS-Präsenzzug. Triffst du (voll oder teilweise), ist sie entschärft/umgangen (und du kannst erkennen, was für eine Falle es war); sonst trage die Folgen."],["Fehlschlag","Die Falle erwischt dich."]],
 ende:"Scheiterst du beim Entdecken der Falle, bestimme ihre Art (durch einen Wurf auf die Liste der gewöhnlichen Fallen) und lege dann die passende Probe ab:",
 ende2:[["Voller Treffer","Du entgehst allen Folgen (und weißt jetzt, was die Falle ist!)."],["Teiltreffer oder Fehlschlag","Trage die passenden Folgen."]],
 normal:{t:"Gewöhnliche Fallen", w:"W8", l:[
  {n:"Giftnadeln", z:"BS-Zähigkeitszug", tt:"Wähle: W8 Schaden oder du wirst infiziert.", f:"W8 Schaden + du wirst infiziert."},
  {n:"Falltür", z:"BS-Geschicklichkeitszug", tt:"W4 Schaden.", f:"W8 Schaden."},
  {n:"Kampfgrube", z:"BS-Geschicklichkeitszug", tt:"Gewöhnliche Begegnung.", f:"Gewöhnliche Begegnung + W4 Sturzschaden."},
  {n:"Heulende Bärenfalle", z:"BS-Geschicklichkeitszug", tt:"Sofort W4 Schaden, jede Runde weitere W4 Schaden. −2 Geschicklichkeit, solange du gefangen bist. BS-Stärkeprobe, um die Falle zu öffnen.", f:"Wie Teiltreffer, und der Lärm lockt eine Gewöhnliche Begegnung an. Sie trifft in W4+2 Runden ein."},
  {n:"Fauliges Gas", z:"BS-Omenzug", tt:"Gas füllt den Raum in W4 Runden, außer die Falle wird mit einer BS+3-Präsenzprobe entschärft. Kannst du sie nicht rechtzeitig entschärfen: Fehlschlag.", f:"Gas füllt den Raum. Jede Runde W2 Schaden, bis die Falle mit einer BS-Präsenzprobe entschärft ist."},
  {n:"Speerfalle", z:"BS-Geschicklichkeitszug", tt:"Wähle: W6 Schaden oder ein zufälliges Ausrüstungsstück/ein zufälliger Gegenstand zerbricht.", f:"W6 Schaden + ein zufälliges Ausrüstungsstück/ein zufälliger Gegenstand zerbricht."},
  {n:"Feuerfalle", z:"BS-Geschicklichkeitszug", tt:"W4 Schaden für W4 Züge, außer die Flammen werden gelöscht.", f:"W8 Schaden + Folge des Teiltreffers."},
  {n:"Besondere Falle", z:"", tt:"", f:"", text:"Würfle auf die Besonderen Fallen."}]},
 besonders:{t:"Besondere Fallen", w:"W4", l:[
  {n:"Mutationsschlamm", z:"BS-Geschicklichkeitszug", tt:"Dir wächst ein zusätzliches Glied. Wähle: zusätzliche Beine geben dir +2 Geschicklichkeit, zusätzliche Arme geben dir +2 Stärke. Die Leute halten dich für eine Missgeburt, und deine Reaktionswürfe erhalten −2.", f:"Dir wächst ein zusätzliches Glied, aber es ist eher eine Geschwulst als etwas Brauchbares. Wähle: eine Geschwulst an den Beinen gibt dir −2 Geschicklichkeit, eine Geschwulst an den Armen gibt dir −2 Stärke. Die Leute halten dich für eine vollkommene Abscheulichkeit, und deine Reaktionswürfe erhalten −3."},
  {n:"Blutdurstgas", z:"BS-Geschicklichkeitszug", tt:"Du wirst unglaublich blutdürstig und greifst einen zufälligen Verbündeten an. Ist niemand in der Nähe, fügst du dir sofort den Schaden deiner Waffe selbst zu. Die Wirkung endet unmittelbar danach.", f:"Wie Teiltreffer, aber du bist rasend – doppelter Schaden."},
  {n:"Magische Falle", z:"BS-Präsenzzug", tt:"Würfle eine zufällige Schriftrolle und wende sie auf die schlimmstmögliche Weise auf dich an. (Würfle bei Bedarf neu.)", f:"Erleide eine zufällige Arkane Katastrophe."},
  {n:"Schnapper", z:"BS-Geschicklichkeitszug", tt:"Erleide W8 Schaden, und ein Stück deines Beins wird herausgerissen.", f:"W8+4 Schaden – du verlierst ein Bein. Ohne irgendeine Prothese −4 Geschicklichkeit."}]}};
