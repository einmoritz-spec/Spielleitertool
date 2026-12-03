/* STAR BORG – Rebell werden (S. 1–3, 16–19) */
window.SB = window.SB || {};
SB.lage = {t:"Die Lage", absaetze:[
 "Die Sterne sind im Krieg. Die finstere Galaktische Legion hat ihre Armada von Zerstörerschiffen in jedes bewohnte Sternensystem entsandt. Ihre Fußsoldaten trampeln auf den Flaggen jeder Hauptstadt-Supermetropole herum.",
 "Der Senat der Milliarde Welten wurde abgeschafft und durch furchtbares interstellares Kriegsrecht ersetzt.",
 "Die Überreste der weisen und einst mächtigen Magi-Ritter wurden von den unbezwingbaren Dragonern der Legion fast bis zur Ausrottung gejagt.",
 "Gerüchte gehen um, dass ihre neuen, schrecklichen Superwaffen kurz vor der Vollendung stehen. Die Hoffnung ist fast tot.",
 "Doch der magere Funke der Rebellion greift um sich. In Dutzenden entlegener Systeme schwören tapfere Seelen, ihr Leben dem Kampf gegen die Tyrannei der Galaktischen Legion zu widmen. Manche kämpfen, um ihre eigenen Planeten zu retten, manche, um ihre eigene Haut zu retten, und manche kämpfen verzweifelt für die Freiheit aller.",
 "Aber diese furchtlosen Rebellen können ohne DICH nicht gewinnen!"],
 schluss:"Rette die Galaxis, oder stirb beim Versuch …"};
SB.erschaffen = {t:"Rebell erschaffen", p:2,
 schritte:["Würfle Bits und Krempel","Wähle oder würfle W6 Klasse (S. 4–15)","Würfle Fähigkeiten (S. 16)","Würfle TP und Schicksalspunkte (S. 16, 17)","Würfle galaktische Spezies und Rebellen-Motivation (S. 18, 19)","RETTE DIE GALAXIS!"],
 bits:{t:"Bits ∆", text:"Die Galaxis ist im Chaos, und die meisten Leute tauschen oder handeln nur Gefälligkeiten gegen kostbare Güter und Dienste. Wenn jemand Bargeld annimmt, ist die Standardwährung der Galaxis Bits.", regel:"Rebellen haben entweder Bits oder nicht. Würfle W6:", liste:[["1–3","Keine Bits"],["4–6","Du hast Bits ∆"]]},
 krempel:{t:"Krempel", w:"3W6", p:3, tabellen:[
  {t:"Waffen", liste:["Nutzmesser (W4 Schaden)","Aufgemotzter Stab (W4 Schaden)","Modifizierter Schockstab (W6, klapprig)","Taschenblaster (W6, Nachladen)","Alter Dienstblaster (W6 Schaden)","Kaputtes Blastergewehr (W8, sperrig, klapprig)"]},
  {t:"Kram", liste:["Satz holografischer Spielkarten","Fernglas mit Lasermikrofon","Kopf eines Legionärsbots, der eine Frage beantworten kann, bevor er sich selbst zerstört (kleine Explosion, W8 Schaden)","Raumhelm mit 5 Minuten Luft im Tank","Falsche Bits, die im Moment wahrscheinlich funktionieren, dir aber später Ärger machen","Zusammenklappbares Gravbike (klapprig)"]},
  {t:"Kleidung", liste:["Zerlumpte Roben über einer Tunika","Abgewetzte Stiefel und verschmierte Schutzbrille","Geflickter Fluganzug","Patronengurt und Weste","Schal und Lederjacke (Stufe 1, ‑W2 Schaden)","Aufgesammelte Bot-Plattenrüstung (Stufe 2, ‑W4 Schaden)"]}]},
 schiff:{t:"Rebellenschiff", text:"Frag deinen Galaxiemeister, ob deine Rebellen ein Schiff haben und wenn ja, wem es gehört. Selbst wenn ein Rebell ein Schiff besitzt, könnte es beschlagnahmt sein, ohne Treibstoff, in Reparatur oder gerade gegen Weltraummaden ausgeräuchert werden. Je nach Art des Abenteuers kommt es vielleicht gar nicht zur Sprache."}};
SB.werte = {t:"Fähigkeiten", p:16,
 faehig:[["Gewandtheit (GEW)","Schleichen, Ausweichen, Steuern, Werfen"],["Wissen (WIS)","Technik nutzen, Suchen, Magi-Künste"],["Präsenz (PRÄ)","Charme, Bluffen, Blaster abfeuern"],["Stärke (STÄ)","Schlagen, Ringen, Heben, Aushalten"]],
 text:["Würfle 3W6 und nutze die Tabelle unten, um deine Fähigkeitswerte zu erzeugen. Die SUMME wird im Spiel nicht mehr benutzt, sobald der Charakter erschaffen ist, nur der WERT.","Rebellen mit einer optionalen Klasse folgen den Anweisungen ihrer Klasse und würfeln 3W6 für die übrigen Fähigkeiten. Rebellen ohne Klasse würfeln 4W6 für ihre Fähigkeiten."],
 tab:[["1–4","-3"],["5–6","-2"],["7–8","-1"],["9–12","+0"],["13–14","+1"],["15–16","+2"],["17–20","+3"]],
 tp:{t:"Trefferpunkte", text:"Du beginnst mit STÄ + W8 TP (sofern deine Klasse nichts anderes sagt). Im schlimmsten Fall 1 TP, aber nie weniger. Fällst du durch Schaden unter 0 TP, bist du Zerbrochen. Würfle W4 auf der Tabelle Zerbrochen."},
 trag:{t:"Tragkraft", text:["Du kannst STÄ + 8 normal große Gegenstände ohne Probleme tragen. Danach steigen die SG für STÄ und GEW um 2.","Du kannst nicht mehr als das Doppelte von STÄ + 8 tragen."]}};
SB.spezies = {t:"Galaktische Spezies", p:18, w:"W10", liste:[["Standardmensch",""],["Zottiger Anthrosquatch",""],["Fischäugiger Ichthyoid",""],["Schuppiger Lacertianer",""],["Plattköpfiger Tricladid",""],["Mickriger Zinto",""],["Saugmündiger Anuran",""],["Flugunfähiger Makrobat",""],["Geschmeidiger Pseudopoid",""],["Kleiner Ursanide",""]]};
SB.motivation = {t:"Rebellen-Motivation", p:19, w:"W10", vor:"Jeder Rebell hat seine eigenen Gründe, sich auf einen verdammt närrischen, idealistischen Kreuzzug zur Rettung der Galaxis zu begeben. Für manche geht es schlicht darum, das Böse zu bekämpfen. Für andere ist es der Lockruf des Abenteuers. Für den Rest ist es vielleicht komplizierter und persönlicher. Würfle auf dieser Tabelle, wenn dein Rebell einen saftigeren Grund braucht, gegen die Legion zu kämpfen.", ruf:"„Da fangen wir schon wieder an!“", liste:[
 "Am Missionsort gibt es eine Datenbank mit der Originalkopie deiner Strafakte, und wenn du sie zerstörst, bist du frei wie ein Vogel!",
 "Am Missionsort gibt es eine Gefängniszelle, in der dein lange verschollener Zwilling gefangen gehalten wird. Du musst ihn befreien!",
 "Am Missionsort gibt es ein experimentelles Heilmittel gegen die seltene Krankheit deiner Weltraumeidechse. Das ist die letzte Chance für den Kleinen!",
 "Am Missionsort liegen die ungelösten Fallakten darüber, was dir vor all den Jahren wirklich passiert ist. Das könnte deine einzige Chance sein, die Antworten zu bekommen, nach denen du suchst!",
 "An diesem Missionsort ist dein Kindheitsfreund stationiert. Wenn du nur mit ihm reden könntest, würde er das Licht sehen und zur Rebellion überlaufen.",
 "Am Missionsort versteckt sich dein schwer zu fassender Widersacher schon die ganze Zeit. Das ist die beste Gelegenheit zur Rache, die du kriegen wirst!",
 "Der Rebellengeneral, der die Mission anordnet, hat dir den Hals gerettet, als es sonst keiner tat. Er hat nie zuvor um einen Gefallen gebeten, also lässt du ihn jetzt nicht im Stich!",
 "Alle in der Rebellion halten dich für den Abschaum, der du zu sein scheinst, aber wenn du diese Mission durchziehst, kannst du ein neues Leben beginnen und für etwas kämpfen, das wirklich zählt!",
 "Einer der anderen Rebellen dieser Mission ist dein bester Kumpel, und du weißt, dass er ohne dich, der ihm den Hals rettet, nie überleben wird!",
 "Du hast irgendwie dazu beigetragen, die aktuelle Krise auszulösen. Du bist es der Galaxis schuldig, zu versuchen, es wieder gutzumachen!"]};
