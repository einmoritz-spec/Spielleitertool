/* DUKK BÖRG – Klassen (S. 10–16) */
window.DK = window.DK || {};
DK.klassen = [
 {id:"schatzjaeger", n:"Schatzjäger", p:10, bild:"schatzjaeger", farbe:"#ff3eb0",
  x:"Ein geborener Anführer: Der Schatzjäger ist zielorientiert, konzentriert und fast verbissen in seiner Jagd nach immer aufregenderen Funden. Bei zu großer Versuchung kann er besessen und selbstgerecht werden.",
  start:["2W12 × 10 S","W2 Omen","TP: Zähigkeit + W8"],
  faeh:[["Leichte Hand","würfle 3W6+2 für Gewandtheit"],["Durchsichtige Gier","würfle 3W6−2 für Präsenz"]],
  tabs:[
   {t:"Der Schatz, der dir entging", w:"W8", l:["ein Smaragd so groß wie eine Birne","der Siegelring von König Duclair","das Rapier der Baronin Estaires","Drakes verlorenes Gold","Germanatas Krone","die Ente, die Feuer in deinem Herzen entfachte","das Zepter von Ancona","das Porträt der Piratenkönigin von Allier"]},
   {t:"Kapital – beginne mit einem der folgenden", w:"W6", l:["Unvollständige Karte der dunklen Wälder jenseits von Dukk Börg","Räuchergefäß und Blätter halluzinogenen Rauchs","In Gold getauchter Schädel","Ein Schlüssel von der Länge deines Arms, zu einer Klinge geschärft (W6)","Eine Peitsche (W4), die zur Not als Seil dienen kann","Eine Pistole (W8) mit W6 verbleibenden Kugeln"]}]},
 {id:"titan", n:"Eidgebundener Titan", p:12, bild:"titan", farbe:"#d33a2c",
  x:"Alle überragend hat sich der Eidgebundene Titan seinen Platz im Clan durch beeindruckende Taten und unerschütterliche Treue verdient. Eine dunkle Vergangenheit verbirgt sowohl ungesehene Fähigkeiten als auch peinigende Schwächen.",
  start:["W6 × 10 S","W2 Omen","TP: Zähigkeit + W10"],
  faeh:[["Gigantisch","würfle 3W6+2 für Zähigkeit"],["Treu bis zum Fehler","würfle 3W6−2 für Präsenz"]],
  tabs:[
   {t:"Eid – würfle auf der Eidtabelle und lies ihn laut vor", w:"W6", lang:1, l:[
    "Eid des Piloten/Chauffeurs: „Wie der Hütehund sein Leben niederlegt, um seine Herde zu schützen, so will ich meine Clansleute zu ihrem gewählten Ziel geleiten. Ich verpfände mein Blut den Mächtigen Enten von Einst und übernehme die Zügel als euer Chauffeur.“ (Beginne das Spiel mit einer Limousine.)",
    "Eid der Haushälterin: „Alle Türen werden sich dir öffnen, und was du darin findest, wird in kurzer Zeit frei von Schmutz und Widersachern sein. Ich schwöre, dass euer Banner keinen Staub kennen soll, solange ich euer Heim hüte.“ (Beginne das Spiel mit einem Ring Hauptschlüssel.)",
    "Eid des Butlers: „Die beißende Kälte, die sengende Hitze, die Klinge des Attentäters sollen jede an der Tür gehalten werden, unter meiner Wache und von meiner Hand. Vor den tobenden Stürmen nehme ich meinen Platz an deiner Seite ein, auf immer dein Butler.“ (Beginne das Spiel mit einem Regenschirm, W2.)",
    "Eid des Kochs: „In prächtigen Hallen oder an bescheidenen Herden wird euer Schnabel nie von Gift benetzt und euer Magen nie vor Hunger knurren. Auf meinen Wetzstahl verpfände ich meine Künste als Koch eures Clans.“ (Beginne das Spiel mit einem Kochmesser, W8, und einer Pfeffermühle, W2.)",
    "Eid des Buchhalters/Hauptbuchführers: „Euer Wohlstand soll unter meiner leitenden Hand fließen, stets wandelnd, stets wachsend, jede Münze verbucht. Ich nehme das Hauptbuch als euer Buchhalter bei den Münzen auf den Augen meines Vorfahren.“ (Beginne das Spiel mit Hedgefonds-Geldern – zwei W20 fremdes Silber.)",
    "Eid des Anwalts: „Als euer Anwalt möchte ich Sie daran erinnern, dass alles, was Sie mir sagen, vertraulich ist. Ich lobe Ihre Voraussicht: Meine Expertise ist in einem gesetzlosen Land wie diesem doppelt wichtig. Bei den Phasen des Mondes schwöre ich, dass das Gesetz Ihnen stets den Rücken decken wird.“ (Beginne das Spiel mit einem kleinen schwarzen Büchlein voller Kontakte.)"]},
   {t:"Geheime Vergangenheit – dem Clan unbekannt", w:"W6", l:["Hat sich aus einem Raub zurückgezogen, der auf den Clan zielte.","Hat den verlorenen Schatz von Violent Violet gefunden und wieder begraben.","Wurde in deiner Heimatstadt als verlorener Messias verehrt.","Hat sich durch das Einstellungsverfahren geblufft – du improvisierst das Ganze.","Hat vor diesem Job als der anonyme Würger-Attentäter eine berüchtigte Spur von Leichen hinterlassen.","Du hast nie deine Steuern gemacht, und die Eintreiber wissen es."]}]},
 {id:"gizmo", n:"Gizmo-Sprecher", p:14, bild:"gizmo", farbe:"#ffe600",
  x:"Genialer Erfinder, fragwürdige Ethik. Dem Gizmo-Sprecher fehlt es an sozialen Fähigkeiten, aber er könnte vermutlich eine Maschine zusammenbasteln, die das ausgleicht (bis sie schlecht wird. Sie wird nicht schlecht werden. Wahrscheinlich.)",
  start:["2W6 × 10 S","W2 Omen","TP: Zähigkeit + W6"],
  faeh:[["Gebrechlich","würfle 3W6−1 für Stärke und Gewandtheit"],["Nervig klug","würfle 3W6+2 für Präsenz"],["Ausgerüstet","würfle zweimal auf der Rüstungstabelle und nimm das höhere Ergebnis"]],
  tabs:[
   {t:"Die Erfindung, die dir Ruhm brachte – und wo sie ist", w:"W6", l:["Mikro-Wasserreiniger (ausgestellt im Beacon-Wissenschaftsmuseum)","Schrumpfstrahl (im tiefsten Tresor weggeschlossen)","Schnellbeeren – Sofortwachstums-Obst (verkauft an und versteckt von Pickens Agriculture)","Selbstfahrendes, solarbetriebenes Motorrad (seit der Sommersonnenwende nicht mehr gesehen, als es von allein davonfuhr)","Tragbares Planetarium (gestohlen von Eleanor De Spell)","Barnaby, der freundliche Spielzeugroboter (wurde Böse. Im Zuchthaus von Dukk Börg isoliert.)"]}],
  bau:{t:"Konstruktion – du beginnst mit einem Prototyp, der sich unerwartet verhält", w:"W8", sp:[["Wie er sich bewegt",["laufend","propellergetrieben","schwebend","einrädrig","kreiselnd","springend","leuchtend","dampfend"]],["Was er ist",["Glühbirne","Börsenticker","Bunsenbrenner","Kuckucksuhr","Aktenkoffer","Fernseher","Zylinder","Sparschwein"]],["Was er tut",["explodiert (W10)","singt (W2)","kocht","erzählt Witze","zeigt genau nach Norden","beißt (W4)","enthält einen elektromagnetischen Puls (W6)","gibt Samen aus"]]]}},
 {id:"ergebene", n:"Der Ergebene", p:16, bild:"ergebene", farbe:"#3ddc84",
  x:"Blind für Gefahr ist der Ergebene vor allem wegen des Abenteuers hier. Dieses wild begeisterte Clanmitglied weiß mehr über die Clangeschichte als jeder andere. Zieht am ehesten einen Enterhaken aus dem Nichts.",
  start:["2W6 × 10 S","W4 Omen","TP: Zähigkeit + W6"],
  faeh:[["Klein","würfle 3W6−2 für Stärke"],["Frühreif","Alle Proben auf Präsenz haben ihren SG um 2 gesenkt (normale Proben haben SG 10 statt SG 12)"],["Parkour","würfle 3W6+1 für Gewandtheit"]],
  tabs:[
   {t:"Lieblingsfarbe", w:"W4", l:["Rot","Blau","Grün","Rosa"]},
   {t:"Schrauben und Muttern – beginne mit einem der folgenden", w:"W8", l:["Wälzer über die Linie eines toten Clans","Kleine Flasche Glitzer (W2)","Ball und Schläger für ein schnelles Spiel (W4)","Steinschleuder (W6)","Taschenlampe","Angelrute mit Ködern","Ausziehbares Fernrohr","Hängegleiter"]}]}
];
