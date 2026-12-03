/* Sölitary Depths – Einführung, Orakel, Chaos-Vorzeichen (S. 1–6) */
var SD = window.SD || (window.SD = {});
SD.intro = {p:1, t:"Einführung", text:[
 "Sölitary Depths ist eine Ergänzung zu Sölitary Defilement von 1d10+5, das seinerseits eine Ergänzung zu MÖRK BORG ist und eine Reihe von Abläufen für das Solospiel bietet.",
 "Sölitary Defilement kann kostenlos von itch.io heruntergeladen werden, ich würde aber die Version von DriveThruRPG empfehlen, wenn möglich, denn sie enthält zusätzlich ausgezeichnete Regeln für Stadterkundungen.",
 "Außerdem wird die Ergänzung Feretory empfohlen, besonders die Abschnitte Überlandreisen und Eat Prey Kill, die in den Regeln für Überlandreisen benutzt werden. Diese Abschnitte stehen auf morkborg.com kostenlos zum Herunterladen bereit.",
 "Sölitary Defilement war für mich in vielerlei Hinsicht der Einstieg ins Solo-Rollenspiel, und über die Monate habe ich eine Sammlung eigener Regeln und Tabellen aufgebaut, die schließlich in Sölitary Depths mündete!",
 "Experimentiert, habt Spaß und, vielleicht am wichtigsten, nehmt euren unvermeidlichen, einsamen Untergang an. – Chaoclypse"]};
SD.nutzung = {p:1, t:"Dieses Buch benutzen", text:[
 "Sölitary Depths folgt einem „Spielzeugkisten“-Ansatz, der auf Baukasten setzt. Nimm, was du willst, lass liegen, was du nicht willst.",
 "Wenn du dieses Buch ohne Sölitary Defilement benutzt (nicht empfohlen!), denk daran: Züge sind ein Wurf mit 2W20 gegen einen Zielwert."],
 l:[["Voller Treffer","Erreichen oder übertreffen beide Würfel den Zielwert, ist es ein Voller Treffer."],["Teiltreffer","Erreicht oder übertrifft nur ein Würfel den Zielwert, ist es ein Teiltreffer."],["Fehlschlag","Erreicht oder übertrifft keiner der Würfel den Zielwert, ist es ein Fehlschlag."]]};
SD.orakel = {p:3, t:"Orakel", text:[
 "Wenn du vor einer Ja-/Nein-Frage stehst, würfle einen W20.",
 "Ist es wahrscheinlich, würfle 2W20 und nimm den höheren. Ist es unwahrscheinlich, würfle 2W20 und nimm den niedrigeren. Ist es sehr wahrscheinlich oder sehr unwahrscheinlich, nimm 3W20."],
 l:[["< 10","Nein"],["10","Ein Zufallsereignis tritt ein! Würfle erneut."],["> 10","Ja"]],
 ende:[
 "Das ergibt Abstufungen: Eine 20 kann zum Beispiel als „Ja, und …“ gelten, eine 9 als „Nein, aber …“.",
 "Zufallsereignisse können sich stapeln: Würfelst du erneut eine 10, geschehen beide (oder mehr) Ereignisse zugleich oder, noch besser, sind miteinander verwoben!",
 "Erhältst du ein Zufallsereignis (oder mehrere), würfle 2W6 auf die Tabelle Fokus des Zufallsereignisses und würfle dann optional auf die Chaos-Vorzeichen, um Ideen für das Geschehen zu bekommen; würfle bei Bedarf neu."],
 fokus:{t:"Fokus des Zufallsereignisses", w:"2W6", l:[["2","Handlung einer Fraktion/Gemeinschaft"],["3","Neuer NSC"],["4","NSC positiv"],["5","SC positiv"],["6","Fortschritt der Handlung"],["7","Handlung eines NSC"],["8","SC negativ"],["9","Hindernis der Handlung"],["10","NSC negativ"],["11","Umgebung"],["12","Wendung der Handlung"]]}};
SD.orakelsg = {p:4, t:"Optionale Orakel-SG-Regeln", text:[
 "Diese optionale (aber sehr empfohlene) Regel erzeugt die SG von Herausforderungen automatisch zusammen mit dem Orakelwurf!",
 "Formuliere die Frage vor dem Wurf so, dass das „Ja“ die schädliche oder weniger erwünschte Antwort ist.",
 "Erhältst du ein „Ja“, ist das Wurfergebnis der SG der Herausforderung, die zur Frage gehört.",
 "Dieser SG liegt standardmäßig höchstens bei 18. (Das kannst du ändern.)",
 "Benutze diese Regel nicht ständig, sondern nur, wenn eine Herausforderung einen SG braucht."],
 bsp:[
 "Beispiel: „Ist der Raum, aus dem ich fliehe, bewacht?“ statt „Ist der Raum, aus dem ich fliehe, unbewacht?“",
 "Beispiel: Ein Wurf mit 2W20 bei wahrscheinlicher Chance ergibt 8 und 19; die 19 wird benutzt. Ja, der Raum ist bewacht, und zwar sehr stark! Um an den Wachen vorbeizuschleichen, lege eine Probe auf Geschicklichkeit SG18 ab (weil der höchste SG 18 ist)."],
 mehr:{t:"Weitere optionale Anpassungen", text:"Mit diesen Ideen kannst du die SG-Erzeugung an dein Spiel anpassen:", l:["Lege einen eigenen Höchst- (oder sogar Mindest-)SG fest.","Wende beim Bestimmen des SG einen eigenen Orakel-Modifikator an. Abziehen senkt die Schwierigkeit, Addieren erhöht sie."], fuss:"Hinweis: In einem Verlies gibt es optionale Regeln (S. 6), um den Orakel-Modifikator an die Bedrohungsstufe des Verlieses anzupassen."}};
SD.chaos = {p:2, t:"Chaos-Vorzeichen",
 verben:["erlauben","verlassen","nehmen","behalten","verlieren","kommen","sehen","bringen","fühlen","halten","fürchten","verblassen","vorausdeuten","sich erheben","verbergen","fallen","kämpfen","heilen","hören","lügen",
  "bluten","brechen","erwachen","setzen","wollen","sterben","heimsuchen","brennen","verfluchen","sich stellen","jagen","vergessen","retten","rennen","beobachten","anfangen","rächen","lauschen","wachsen","brauchen",
  "töten","verzehren","überleben","verschließen","zeigen","ertragen","enden","singen","waschen","versprechen","verstoßen","regnen","schreien","erinnern","opfern","emporsteigen","führen","verwandeln","verletzen","schließen",
  "erschrecken","heulen","trauern","flüstern","gewähren","kriechen","wählen","besiegen","gehen","wenden","verändern","trotzen","entfesseln","zerstören","entzünden","auslöschen","fortsetzen","verrotten","beschützen","scheitern",
  "stärken","ertrinken","schneiden","leuchten","umarmen","beschuldigen","versuchen","pflegen","ziehen","warnen","bleiben","schleichen","atmen","weinen","beginnen","vergeben","unterwerfen","aufgeben","verhöhnen","hungern"],
 dinge:["Traum","Seele","Feuer","Blut","Licht","Finsternis","Nacht","Ende","Heute Nacht","Knochen","Auge","Sonne","Schatten","Verstand","Schmerz","Ungeheuer","Gott","Tod","Furcht","Gefahr",
  "Macht","Wahnsinn","Schicksal","Flüstern","Atem","Einheit","Geist","Flamme","Dämon","Welt","Lüge","Erinnerung","Wette","Herz","Falle","Gespenst","Schlacht","Gezeiten","Heim","Fehler",
  "Schurke","Schuld","Straße","Hölle","Not","Schrei","Thron","Lied","Totenglocke","Bestie","Jagd","Wahrheit","Sturm","Omen","Pfad","Gelegenheit","Ödland","Absolution","Engel","Zeuge",
  "Sieg","Käfig","Erzählung","Zukunft","Fleisch","Stille","Dunkel","Legende","Flut","Bürde","Untergang","Tiefe","Schluss","Albtraum","Unhold","Begierde","Band","Verderbnis","Silber","Verbündeter",
  "Mond","Prophezeiung","Rache","Schleier","Feind","Hass","Jäger","Instinkt","Tat","Spur","Preis","Schande","Opfer","Ruhe","Ruf","Grauen","Turm","Jenseits","Wiedergeburt","Basilisk"]};
