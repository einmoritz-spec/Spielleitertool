/* Mörk Borg Cult – weitere Tabellen: Heretic (Kult-Samen, Händler Mikhael, Schwarzpulverwaffen) und Feretory (Monster-Generator, Tenebröses Reliquiar, Krimskrams, Gasthaus). */
var MB_CT = {};

/* ───────── Heretic: Samen eines Kults (innere Umschlagseiten) ───────── */
MB_CT.samen = {
 buch:"mb_z1", titel:"Samen eines Kults",
 name:{w:"2W12", u:"(darf nicht laut ausgesprochen werden)", a:["Ewige","Kinder des","Greif nach","Pfeifen der","Hüter der","Unheilige","Ruinen von","Umarme die","Nacht von","Verlassene","Hasserfüllte","Tempel der"], b:["Morgenröte","Messerbluts","Todesgriff","Verwüstung","Verbrannten Knochen","Ungeweihte Zeichen","Nechrubel","Rostigen Rasiermesser","Sarkantha","Schwarze Tore","Verlorene Gesänge","Dunklen Throne"]},
 ist:{w:"W10", r:[["1–2","fast vernichtet und verzweifelt auf Hilfe angewiesen."],["3–4","blühend, oder würde es sein, wenn nur …"],["5","riesig, offiziell, legitim, geschützt."],["6–7","geheim und unbekannt. Legende. Lügen. Mythos."],["8","in Zellen zersplittert. Fänden sie einen Weg, zusammenzuarbeiten, würden alle zittern."],["9–10","in völligem Aufruhr. Zerfleischt sich und zerstört sich von innen."]]},
 mitglied:{h:"Schlüsselmitglied, vielleicht der Anführer?", w:"3W10",
  a:["Wahnsinniger …","Narzisstischer …","Charmanter …","Ungesehener …","Steingesichtiger …","Lippenvernähter …","Kannibalischer …","Des Schwarzen Diskus’ …","Spöttischer …","„Niemand“, kulthassender …"],
  b:["… Ältester,","… Pastor,","… Dichter,","… Schattenschleicher,","… Vollstrecker,","… Gedankenflüsterer,","… Verwalter,","… Kind,","… Gefangener,","… Zimmermann,"],
  c:["voller Schlüssel","mit Ringen übersät","maskiert und stoisch","von schwarzen Katzen gefolgt","gebrochen und dahinsiechend","von allen geliebt","aus dem Grab zurückgekehrt","vom Wasser unberührbar","lichtscheu","ohne Arme und Beine"]},
 sitz:{h:"Hauptquartier", w:"W10", r:[["1","Düstere Kanalisation von Schleswig."],["2","Unter den ältesten, obskursten Tempeln von Grift."],["3","Wiesen aus Seltsamem Nebel in Sarkash."],["4","Unter dem Darunter in Galgenbeck."],["5","Lagerfeuer in den kältesten Spalten von Kergüs."],["6","Ein granitener Gipfel von Bergen Chrypt, der die sterbenden Himmel durchbohrt."],["7","Ein Mord-Labyrinth-Mausoleum von Graven-Tosk."],["8","Im trüben Moor, wo der Onda-See in Targ-Dungel mündet."],["9","Im zauberstarren Zentrum des Tals der Unglücklichen Untoten."],["10","Die schwärzeste der Kathedralen von Alliáns."]]},
 felder:{h:"Um die Schimmernden Felder zu erreichen, muss man …", w:"W20", fn:"* Viele Kulte behaupten, den Höchsten Turm gebaut zu haben.", r:[
  "Blutstag-Brot mit dem Blut eines Zweibeiners backen.","in starken Bäumen lebende Leichen kopfüber aufhängen.","Fremde in Folterkatakomben einsperren, in denen niemand stirbt.","nichts tragen als das Haar von Fremden.","alle Sinne völlig betäuben, um die Wahrheit zu erkennen.","Portale aus den Knochen von 77 Menschen bauen.","Diener den Höchsten Turm* errichten lassen.","den Jüngsten einer unbekannten Gruppe töten.","alle Kleider in Brand setzen. Die Götter der Sterne müssen dich im Fleisch sehen.","niemals den Namen einer lebenden Seele laut aussprechen.","alles Silber in den tiefen Brunnen der Unterwelten geben.","nur in Rätseln sprechen. Nachts darfst du wieder klar reden.","alle Omen dem Orakel Nech-a-bebul verkünden. Jene hassen, die sich weigern.","niemals Affen etwas antun und stets mit Eseln reiten, denn sie sind heilig.","jede Woche das älteste Mitglied opfern und zwei neue anwerben.","tiefe Gruben graben und Untote (und ein paar Lebende) gefangen halten.","sich von Kräutern, Fleisch und Drogen ernähren.","barfuß gehen und die betörenden Saiten von unten spüren. Manche akzeptieren Sandalen.","tagsüber niemals ehrliche Arbeit verrichten.","die Beine mit juckenden Seilen fesseln und stets langsam gehen."]},
 hass:{h:"Sie hassen wirklich …", w:"W20", r:[
  "die klugen, herablassenden Worte eines Außenstehenden.","die Zweiköpfigen Basilisken, allesamt Rohlinge und falsche Propheten.","Schriftrollen. Lebendige Worte der Macht, gefangen in erbärmlichem Pergament.","Verhu, der behauptet, das Haupt der Wahrheit zu sein. Alles Hochmut und Stolz.","helles Licht und laute Stimmen. SEID STILL!","einen nahen Lebenskult, der ständig droht, dieses Gebiet zu besetzen.","Eindringlinge, die zögern, den einen wahren Kvlt zu umarmen.","alle Arten von Vögeln; Flügel geben dem Kult Minderwertigkeitskomplexe.","jeden von Adel oder, schlimmer noch, königlicher Abstammung, auch bekannt als blasphemische Blaublüter.","jene, die nicht von Drangsal besessen sind. Ihr verschwendet so gutes Leiden.","jeden, der erbärmliche Zeichen oder Siegel trägt. (Nur die des Kults sind würdig.)","Prahlerei und großspurige Worte. Wir hingegen prahlen nie.","Geschichten aus der Welt außerhalb dieser wahren zu hören.","ein unversehrtes Gesicht, zu gut für die Flammen.","jene, die sich um Kinder kümmern.","Alkohol, Rauch und zubereitetes Fleisch.","Eindringlinge, die zögern, den einen wahren Kvlt zu umarmen. (ja, wie bei 7)","rückgratlose Fahnenflüchtige und dreckigen Abschaum der Gosse.","Bleiche, Erdgebundene und seltsame Dochtköpfe, die nicht von Stacheln durchbohrt sind.","eigentlich nichts … oder vielleicht Leichennebel und einen frostigen Mond. Dies ist ein Ort der Harmonie, Liebe und Güte. Komm, tritt dem Kreis der Euphorie bei. Und freue dich! Dir sind alle Nägel abgekaut worden."]}
};

/* ───────── Heretic: Der Händler S. 36–43 ───────── */
MB_CT.haendler = {
 buch:"mb_z1", p:36, titel:"Elender alter Mikhael",
 geschichte:[
  "Er soll aus einer wohlhabenden Kaufmannsfamilie stammen. Mikhaels Familie wurde vor seinen Augen gekreuzigt, für ein längst vergessenes ketzerisches Verbrechen.",
  "Eine finstere Priesterin reichte ihm die Hand und bot Gnade an: *„Bereue die Sünden deiner Familie und dir sei vergeben von der Dunklen Spinne, der Vorbotin des Endes.“*",
  "So wurde Mikhael vergeben und mit verdammtem ewigem Leben verflucht. Die trauernden Toten speien ihn aus schwarzer Erde, wann immer er stirbt, denn er hat keinen Platz unter ihnen.",
  "Bald nahm Mikhael den Handel seiner Familie wieder auf, doch die Zeit in der toten Erde lehrte ihn, dass Seelen ebenso wertvoll sind wie Silber. Ewig wandert er durch die sterbende Welt und hegt einen Groll, der ebenfalls nie sterben wird.",
  "Mikhael handelt nur mit KETZERN und AUSGESTOSSENEN. Er misstraut Dorfbewohnern, die ihn kreuzigen würden, weil er ein unglücklicher Untoter ist."],
 name:"Mikhael der Händler", werte:"TP 6 · Moral 9 · Keine Rüstung · Stab W4",
 regeln:[
  ["Ewiges Unleben:","Stirbt Mikhael, gehen all seine unverkauften Besitztümer in schwarzen Flammen auf. Die Erde speit ihn in W4 Tagen wieder aus. *Bereit, den SC beim ersten Mal zu vergeben.*"],
  ["Verkauft verschiedene Gegenstände,","je nachdem, wo er angetroffen wird. Meist ist er allein oder mit einem Wagen unterwegs, den ein weißäugiges Maultier zieht. Würfle einen W6, um zu sehen, was er an einem bestimmten Tag verkauft. Hat er seinen Wagen dabei, führt er auch Grundausrüstung mit."],
  ["Der Preis jedes Gegenstands","ist ein Teil deiner Seele. *Würfle einen W6:*"]],
 seele:["−1 Stärke.","−1 Präsenz.","−1 Gewandtheit.","−1 Zähigkeit.","−1 maximale TP.","Würfle zweimal auf dieser Tabelle."],
 kauft:["Mikhael kauft auch","seltene, magische oder äußerst ketzerische Gegenstände von dir, für einen Teil einer Seele. Würfle auf der obigen Tabelle, aber ADDIERE das Ergebnis stattdessen."],
 orte:[
  {id:"tveland", t:"Tveland", p:40, w:[
   [1,"Steindolch","W4 Schaden, Stärkeprobe SG12, um den Dolch in ein Lebewesen zu stoßen. Die Kreatur wird sofort zu Stein. Wird der Dolch entfernt, springt die Kreatur wieder zum Leben."],
   [2,"Zunge eines falschen Propheten","Wer die Zunge verzehrt, kann einen Tag lang Mächte mit SG6 wirken. Jeder Fehlschlag führt zu einer arkanen Katastrophe."],
   [3,"Zweiköpfiger Silberring","Ein Silberring in Form zweier Basiliskenköpfe. Getragen erhöht er deinen Krit- und Patzerbereich um eins. Du kannst mehrere Ringe tragen."],
   [4,"Fläschchen Goblin-Ichor","Wird heiß, wenn Goblins in der Nähe sind. Ein Tropfen verfluchtes Blut lässt die Mischung zusammenperlen und in Richtung des Goblins zeigen, der dich verflucht hat."],
   [5,"Dochtkopf-Gehirn","Leuchtet beim Reiben wie eine Fackel. Äußerst zerbrechlich: Zerbricht es, muss jeder Zähigkeit SG12 prüfen oder wird für eine Runde geblendet."],
   [6,"Totenmaske von Galgenbeck","Aus dem Sarkophag eines angesehenen Priesters gestohlen. Legt man sie einer Leiche an, sieht man, wie sie gestorben ist. Gilt als ketzerischer Diebstahl, wenn man damit erwischt wird."]]},
  {id:"waestland", t:"Wästland", p:41, w:[
   [1,"Beutel mit Talschwaden","Seltsam riechende, aschige Dämpfe, nicht für lebende Lungen gemacht. Öffnet man den Beutel und atmet sie ein, werden alle TP aufgefüllt und Infektionen geheilt, doch man bleibt W4 Stunden lang katatonisch."],
   [2,"Krug Trollurin","Auf den Boden verschüttet, sorgt er dafür, dass sich kein Tier in die Gegend wagt, sodass ein sicheres Lager möglich ist. Könnte einen territorialen Troll anlocken."],
   [3,"Feine, aber protzige Kleidung","Lässt dich mit einer Präsenzprobe SG10 als Adliger oder mäßig hoher Beamter durchgehen. Wird vom einfachen Volk und von Ausgestoßenen gnadenlos verspottet. Banditen greifen dich sofort an."],
   [4,"Kompass des Pilgers","Ein kleiner, blutbefleckter Kompass. Seine Nadel zeigt stets auf das lebensgefährlichste Ding in der unmittelbaren Umgebung."],
   [5,"Kuksa des Bauern","Ein aus einem feinen Birkenmaserknollen geschnitzter Holzbecher. Jede damit geschöpfte Flüssigkeit wird zu brauchbarem Trinkwasser."],
   [6,"Glücklicher Fischspeer","In ein Gewässer geworfen, trifft er garantiert ein Lebewesen. Tötet Fische sofort. Könnte weit größere Kreaturen treffen. Schaden W6."]]},
  {id:"kergues", t:"Kergüs", p:42, w:[
   [1,"Leuchtend rotes Band","Ein purpurnes Seidenband. Getragen weicht alle Farbe aus deinem Blick. Die Welt ist schwarzweiß, doch du siehst die pulsierenden Herzschläge der Lebewesen als rote Farbspritzer. Lässt dich Lebende in völliger Dunkelheit sehen."],
   [2,"Fläschchen mit leuchtend blauem Blut","Ein Fläschchen blaues Blut aus dem tiefsten Inneren von Kergüs selbst. Kann als Gift dienen; lässt die Adern jedes Lebewesens fest gefrieren, und es stirbt qualvoll in W4 Runden. Zähigkeit SG16 zum Widerstehen."],
   [3,"Glänzendes goldenes Skalpell","Ein schimmerndes goldenes Skalpell, bösartig scharf. SG8 zum Angreifen. W4 Schaden. Du darfst versuchen, mitten im Kampf eine Vene chirurgisch zu öffnen; lege dem Angriff einen SG-Aufschlag deiner Wahl auf. Gelingt er, addiere diese Zahl zu deinem Schaden."],
   [4,"Angenehmer grüner Umhang","Ein viridianer Umhang unbekannter Machart. Schützt bemerkenswert gut vor den Elementen. Solange du ihn trägst, ist dir nie zu kalt oder zu heiß. Er juckt sehr."],
   [5,"Einäugige, einbeinige, einflügelige Möwe","Muss jeden Tag mit einer Ration gefüttert werden. Kreischt laut und nervtötend. Völlig nutzlos und weicht nie von deiner Seite. Erlaubt dir, beim Rasten gewonnene Omen neu zu würfeln."],
   [6,"Leuchtend gelbe Blume","Eine sonnige, süß duftende Blume, die nie zu welken scheint. Kann einer anderen Person als Zeichen der Zuneigung geschenkt werden; sie wird für das Nächste, was du sagst, äußerst zustimmend."]]},
  {id:"grift", t:"Grift", p:43, w:[
   [1,"Kleine Puppe","Eine kleine Stoffpuppe, mit Heu gefüllt. In deinem Besitz erlaubt sie dir eine einzigartige Macht: Du blickst in den Geist einer Person, deren Augen du sehen kannst. Du kennst ihre Gedanken, ihre Absichten und ihre unmittelbar nächste Handlung."],
   [2,"Schlüssel aus der Múr","Jede Tür, die mit diesem geschwärzten Schlüssel geöffnet wird, führt in einen Steinraum von 15 × 15 Fuß. Dieser Raum lässt sich nur von außen öffnen. Lebewesen, die darin eingesperrt sind, sterben nach 24 Stunden an Sauerstoffmangel."],
   [3,"Chip die Ratte","Chip ist eine ungewöhnlich kluge Ratte, die dich nach dem Kauf bedingungslos liebt, dir ins Ohr zirpt und auf den Hinterbeinen tanzt, um deine Stimmung zu heben.\n\n**TP 4, Moral –** (liebt dich zu sehr, um zu gehen), **Biss W2**, verursacht aber immer Infektion, keine Rüstung, sehr klein, SG16 zum Treffen.\n\nChip versteht dich und befolgt einfache Befehle. Tanzt auch zu deiner Unterhaltung; würfle beim Rasten zusätzlich W4 TP."],
   [4,"Wehmütige Spieldose","Eine kleine Spieldose mit Kurbel. Spielt äußerst traurige Musik. Wer zuhört, kann nicht lügen, außer er besteht eine Präsenzprobe SG12. Die Betroffenen schluchzen unkontrolliert."],
   [5,"Henkersstrick","Ein 30 Fuß langes Seil. Verschmilzt dauerhaft mit allem, woran es geknotet wird. Das Seil ist scheinbar gegen jede Gewalt gefeit. Nichts kann seine Knoten lösen, und es lässt sich nicht durchtrennen."],
   [6,"Meißel des Riesen","W4 Schaden, ein meißelartiges Werkzeug von der Größe eines Kurzschwerts. Statt anzugreifen, kannst du mit einer Stärkeprobe SG14 versuchen, einen Teil der Rüstung eines Gegners zu lösen. Gelingt sie, sinkt seine Rüstung um eine Stufe."]]}
 ]
};

/* ───────── Heretic S. 44: Schwarzpulverwaffen ───────── */
MB_CT.pulver = {
 buch:"mb_z1", p:44, titel:"Schwarzpulverwaffen für die Reichen und Tollkühnen", von:"Von Ian McClung",
 einl:"Teuer, exotisch und sehr laut: Diese seltsamen Waffen könnten aus einer von vielen infernalischen Ebenen stammen. Die meisten Schwarzpulverwaffen zeichnen sich durch folgende Merkmale aus:",
 merk:["Präsenz SG14 zum Treffen.","Ignoriert Rüstung.","Die meisten feuern einmal und müssen dann nachgeladen werden, was W6+2 Runden dauert, sofern nicht anders angegeben. Mit einem Feind im Nahkampf kann man nicht nachladen.","**LAUT.** Geringere Kreaturen würfeln womöglich Moral, wenn ein Schuss fällt. Alles Klügere bemerkt es und geht der Sache nach."],
 munition:[["10 Pulverschüsse","50s"],["10 Basiliskenschüsse","100s"],["4 Kanonenschüsse","250s"]],
 merke:["Erinnere dich:","Wenn du sie kaufen kannst, können es alle anderen auch."],
 w:[
  ["Pistolet","W6. Einhändig.","80s"],
  ["Kulverine","W8.","120s"],
  ["Arkebuse","W10.","180s"],
  ["Drache","2W4. Verbraucht 2 Schüsse pro Ladung. Voller Schaden im Nahkampf oder 1 Schadenswürfel für jedes von zwei benachbarten Zielen auf Entfernung. Einhändig.","200s"],
  ["Basiliskengeschütz","2W10. Zwei Personen müssen es tragen und abfeuern.","300s"],
  ["Donnerbüchse","2W6. Verbraucht 2 Schüsse pro Ladung. Voller Schaden im Nahkampf oder 1 Schadenswürfel für jedes von zwei benachbarten Zielen auf Entfernung.","250s"],
  ["Schwere Arkebuse","W12. Belegt zwei Inventarplätze.","240s"],
  ["Pfefferbüchsen-Pistolet","W4. Kann bis zu 6-mal abgefeuert werden, bevor nachgeladen werden muss. Jede Kammer wird einzeln geladen. Einhändig.","160s"],
  ["Schwarzpulverbombe","3W4. Würfle bei einer 1 einen weiteren Schadenswürfel. Wiederhole.","50s"],
  ["Ribaudequin","6W6. Verbraucht 9 Schüsse pro Ladung. Würfle einen Angriff gegen jedes Ziel vor dir und teile den Schaden dann durch die Gesamtzahl der Ziele oder durch 3, je nachdem, was höher ist. Aufrunden. W4+3 Minuten zum Nachladen. Belegt 2 Inventarplätze.","600s"],
  ["Kanone","4W10. Muss mit einem Packtier (oder einer sehr starken Person) herumgerollt werden. Aktion zum Zielen, Aktion zum Feuern. Zwei verschiedene Charaktere können je eine Aktion in ihrem Zug ausführen. Verursacht W8 Schaden beim Idioten direkt dahinter, wenn sie feuert. W4+1 Minuten zum Nachladen.","1000s"]]
};

/* ───────── Feretory: Der Monster-Generator (Umschlag innen, S. 0–1) ───────── */
MB_CT.gen = {
 buch:"mb_z2", titel:"Das Monster nähert sich,",
 kopf:"Würfle 3W12. Lies diese Tabellen von A bis C. Behalte die Würfel.",
 a:["ein Glied nachschleifend","gekrümmt wie ein Kleiderbügel","geflügelt und flatternd","verzerrt, auf den „falschen“ Gliedern gehend","mit Tentakeln überreich ausgestattet","schimmernd, als wäre es unwirklich","aschgrau, weitäugig und geisterhaft hager","blendend weiß","kriechend wie Flüssigkeit","eindeutig einst menschlich","bebend und dampfend wie ein Kessel","sichtbar nekrotisch"],
 b:["blutverkrustetem Fell,","schmutzigen Krallen wie Schwerter,","blutunterlaufenen Augen,","verschrumpelten Armen,","pochenden, freiliegenden Drüsen,","säurenassem Fleisch,","einem Gesicht wie verfaulte Eingeweide,","aufspießenden Stacheln,","einem breiten, nach Kloake stinkenden Maul,","schorfigen Federn,","vorstehenden Knochen,","langem, strähnigem Haar,"],
 c:["zischt und schneidet wie ein Messer.","blutet aus jeder Öffnung.","strahlt schwindelerregenden Magnetismus aus.","gluckst verdrehte Worte.","verblasst und erscheint wieder, flackernd.","gurrt widerlich.","schluckt jeden Laut, unheimlich totenstill.","krabbelt krampfhaft heran.","stirbt, ist tot, vielleicht wiederbelebt.","ist von der eigenen Brut bedeckt.","leckt schwefliges, ätzendes Öl aus seinem aufgedunsenen Wanst.","besteht mehr aus Metall als aus Fleisch."],
 wert:{h:"Sieh dir die gewürfelten Würfel an.", t:["Das *höchste* Ergebnis ist seine **MORAL.**","Das *niedrigste* Ergebnis ist sein **SCHADEN:**","Nimm das mittlere oder das hohe Ergebnis für eine stärkere Kreatur."],
  schaden:[["1–3","W4"],["4–5","W6"],["6–7","W8"],["8–10","W10"],["11–12","W12"]],
  ruestung:["Die Tabelle mit dem höchsten Ergebnis bestimmt seine **RÜSTUNG:**"], rt:[["Tabelle A","Keine Rüstung"],["Tabelle B","−W2 Rüstung"],["Tabelle C","Ungerades Ergebnis: −W4 Rüstung"],["","Gerades Ergebnis: −W6 Rüstung"]],
  tp:["**Würfle den Schadenswürfel** und verdopple das Ergebnis, um seine **TP** zu erzeugen.","*Eine Kreatur mit W8 Schaden hat 2–16 TP (2W8).*"], fu:"Jetzt verbrenne die Würfel."},
 will:{h:"Mehr als alles andere will es …", w:"W20", r:[
  "Frische Körperteile sammeln.","Jedes Lebewesen verschlingen, das es ergreift.","Etwas Schlimmerem entkommen *(würfle eine weitere Kreatur).*","In Angst schwelgen – verstümmeln oder traumatisieren, statt zu töten.","Frisches Revier finden und beherrschen.","Seinen obskuren Gott im Kampf preisen und Götzen aus den Erschlagenen errichten.","Eins werden mit einer anderen Kreatur. *Oder einem SC.*","Den Weg zu SIE finden.","Sterben, aber nicht allein.","Einen Schatzhort aus Silber, Eisen und blutbeflecktem Stahl anhäufen.","Sein Revier verteidigen.","Sich paaren und ein wundersames neues Grauen gebären.","Alle versklaven, denen es begegnet.","Leblose Gänge und Räume mit warmer, abgezogener Haut bedecken.","Augen sammeln, um Nechrubel zu sehen.","Frisches Fleisch an seinem ewig brennenden Herd kochen.","Bemitleidet, gestreichelt und umgurrt werden. Reagiert gewalttätig, wenn nicht.","Halsketten aus Fingern fertigen.","Genähte Hautpuppen mit Haar ausstopfen. Die Kahlen sind wertlos.","Gezielt und dauerhaft einen Überlebenden in völligen Wahnsinn treiben."]},
 zug:{h:"Schreckliche Eigenarten", w:"W20", r:[
  ["1","Versprüht jede zweite Runde Säure. Normaler Schaden, aber 2 zu 6 Chance, die Rüstung um eine Stufe zu senken (zusätzlich W4 Schaden ohne Rüstung)."],
  ["2–4","Kann sprechen und wird es tun. Versucht, die SC zu überreden, ihm bei seinem Ziel zu helfen."],
  ["5","Kann sprechen und demütigt die SC. −2 Präsenz für die Dauer des Kampfes."],
  ["6","Liebt es, seine Opfer zu würgen und ihren langsamen Tod zu beobachten (−W4 TP/Runde). Gewandtheitsprobe SG10 zum Ausweichen, Stärkeprobe SG14 zum Entkommen."],
  ["7","Existiert teilweise in einer antiarkanen Dimension. In der Umgebung wirken Mächte nicht."],
  ["8","Furchtbar schnell: Angriffe und Verteidigung sind SG14."],
  ["9","Würfle alle 3 Runden auf dieser Tabelle. Wird erneut gewürfelt, jede zweite Runde usw."],
  ["10","Selten – und wertvoll! 200s (lebendig), 150s (abgetrennter Kopf), 80s (Fläschchen Blut)."],
  ["11","Verströmt einen Nebel tödlicher infektiöser Sporen. Jeder in Kontakt würfelt einen W20 und stirbt bei einer 1."],
  ["12","Sichtbar aufgedunsen. Explodiert beim Tod in einer Kaskade kochenden Blutes: W12 Schaden, gleichmäßig auf die SC verteilt."],
  ["13","Vermehrt sich! Erleidet es genau **1** Schaden, teilt es sich. Die neue Kreatur ist schwächer (½ TP und Moral, Rüstung und Schadenswürfel eine Stufe niedriger)."],
  ["14","Versteinernder Blick, Atem oder Stachel. Alle 3 Runden versucht es, einen zufälligen SC zu versteinern. Präsenzprobe SG10, sonst wird die Seele für immer in einer Statue eingeschlossen."],
  ["15+","Furchtbar, aber nicht auf großartige Weise."]]}
};

/* ───────── Feretory S. 47–53: Das Tenebröse Reliquiar (D66) ───────── */
MB_CT.reliq = {
 buch:"mb_z2", p:47, titel:"Das Tenebröse Reliquiar", sub:"D66 Gegenstände des Verderbens",
 w:[
  [11,"Gnadenbrecher","Donny C.","Dornenflegel (W8). Verursacht W6 zusätzlichen Schaden bei sich ergebenden Feinden."],
  [12,"Opiumhaken","Leander E.","Metallhaken, direkt an eine Arterie gesetzt (W4 Schaden). Gibt für 2 Std. doppelt so viele TP als temporäre TP.\n\nWirkt wie ein Opiat. Zähigkeitsprobe SG10, um der Abhängigkeit zu widerstehen (jeder nüchterne Tag richtet Schaden an wie eine Infektion). Der SG steigt mit jedem Fehlschlag. Schließlich ist der Nutzer süchtig und verliert den Vorteil der temporären TP."],
  [13,"Plasmatisches Götzenbild","Paul Wilde","Vergieße beim Rasten Blut über dieses profane Götzenbild und würfle:\n\n**Ungerade:** Das vergossene Blut wird zu rotem Gift (Zähigkeit SG12 oder −10 TP).\n**Gerade:** Bis zur nächsten Rast sind Gewandtheits- und Stärkeproben +2 SG."],
  [14,"Klinge des Aufschlitzers","Leander E.","Verursacht keinen Schaden, entfernt aber W4−1 Rüstung."],
  [15,"Winterrosen","Anders Arpi","Eine sehr seltene, fast ausgestorbene blutrote Dornenblume – keine echte Rose. Ein einzelnes Blütenblatt macht den Esser für einige Minuten gegen Schmerz gefühllos.\n\nSchaden wird normal erlitten, doch der Träger kann während der Wirkung der Blume weder getötet noch gebrochen werden."],
  [16,"Rückgrat Gottes","Dom Cohen","Dieses verschrumpelte, krustige Stück Wirbelsäule ist warm. Der Träger zieht die Armen an, deren Absichten ihnen selbst unbekannt sind.\n\nZerbricht man es, reißen die Wolken auf und beenden jede Wetterwirkung, als Sonnenstrahlen zum ersten Mal seit einem Jahrhundert den Himmel durchstoßen."],
  [21,"Rotzdolch","Anders Arpi","Eine widerliche, triefende Klinge, die nach Kot und Fäulnis stinkt. Wird ein Goblin getötet, zerbricht die Klinge für immer, hebt aber den Fluch auf und befreit die Kreatur im Inneren."],
  [22,"Steinmagnet","Dom Cohen","Ein Paar magnetischer Steine, die knistern und zischen, wenn man sie aneinanderreibt. Ist der eckige Stein in der Nähe von Gefahr, glimmt der runde in mattem Orange. Die Steine können lügen."],
  [23,"Tentakel des Zen","Karl Druid","Beim Reiben dieser rostigen Lampe kriechen Schattententakel hervor; erreichen sie die Nüstern, bohren sie sich hinein: Würfle eine Präsenzprobe SG14. Bei Erfolg wehrt sich das Gehirn und bricht (−1 Präsenz); andernfalls schlagen die Tentakel ohne Widerstand Wurzeln (+1 Präsenz)."],
  [24,"Zunge des Tyrannen","Karl Druid","Steckt man diese Zunge einem Schädel in den Mund, schreit er seine letzten Worte vor dem Tod. Immer wieder und wieder und wieder."],
  [25,"Schleier aus Blut","Johan Nohr","Lege dieses purpurne Tuch einem Feind über den Kopf: Es zieht sich zu, würgt, erdrosselt und zerquetscht den Schädel seines Trägers und ertränkt den Oberkörper in Blut.\n\nVerursacht W6 Schaden pro Runde; Opfer, die erliegen, erheben sich in der nächsten Runde als blutüberströmtes Skelett und greifen zufällig an."],
  [26,"Voodoo-Feuer","Flora v/d B.","Eine ewig brennende grüne Flamme in einer Öllampe. Wird sie zerschmettert, breitet sich die Flamme mit dem verspritzten Öl aus.\n\nSie verursacht beim Aufprall W4 Feuerschaden und lässt sich nur durch die Tränen von SIE löschen."],
  [31,"Voltwerfer","Ben H.","Ein uralter Wurfspieß aus unbestimmbarem, verkohltem und zernarbtem Metall (W6 Schaden).\n\nBei einem Krit schlägt ein Blitz in den Spieß ein: zusätzlich 2W10 Schaden, nicht durch Rüstung gemindert.\n\nBei einem Patzer trifft der Blitz den Werfer, bevor er den Spieß loslässt. Vom Gebrauch in Gebäuden wird abgeraten."],
  [32,"Der Kriegsentfacher","Anders Arpi","Schwerer runder Metallschild mit leuchtend karmesinrotem Muster. Wer ihn ansieht, prüft Präsenz SG14 oder wird dazu getrieben, den Träger anzugreifen."],
  [33,"Tierkreislunge","Dom Cohen","Presst man dieses geschwärzte Organ an die Brust, wird es aufgesogen und hinterlässt faulige Narben und Pusteln. Solange es aufgesogen ist, kann der Nutzer unter Wasser atmen, sofern es unrein ist.\n\nNach einer Stunde unter Wasser kann der Nutzer den Dreck als sich windenden Schlamm ausspeien, der dem nächsten Ziel W4 Schaden zufügt."],
  [34,"Kelch des Friedens","Anders Arpi","Ein wunderschöner, zeremonieller Kelch aus Gold und Silber. Daraus zu trinken löst eine Zähigkeitsprobe SG16 aus, um nicht an akuter Vergiftung zu sterben."],
  [35,"Staub des Paradieses","Johan Nohr","Feine, bleiche weiße Asche in einem pechschwarzen Beutel. Wer sie einatmet, würfelt eine Präsenzprobe SG14, sonst verliert er sich in Visionen einer längst verlorenen, angenehmen Welt voller Freude und Frohsinn – W6 Minuten lang oder bis er Schaden erleidet.\n\nDer Verzückte kann nicht handeln und die wirkliche Welt weder wahrnehmen noch auf sie reagieren."],
  [36,"Ebenholztränen","Paul Wilde","Ein Fläschchen schwarzer Flüssigkeit. Bei Berührung muss ein Lebewesen Präsenz SG14 prüfen oder wird von Trauer überwältigt – im Kampf scheitert es sofort an einer Moralprobe.\n\nAußerhalb des Kampfes verhält sich der Betroffene gleichgültig – er kann nicht angreifen, da er 3W10 Minuten mit der Verzweiflung ringt."],
  [41,"Auge des Horus","Dom Cohen","Auf die Stirn gelegt, gewährt das Auge Einblick in den Abgrund – zu einem Preis.\n\nBeim Suchen nach Fallen siehst du deinen grausigen Tod aus einer weniger vorsichtigen Zeitlinie und findest so besser einen Ausweg.\n\nDie Überlandreise ist mühsam, da du durch Leichen waten musst."],
  [42,"Fingermalereien der Irren","Dom Cohen","Schlüpfrige, ölige Farben, ewig nass auf einer alten Holzpalette. Wer eine der Farben berührt, muss Zähigkeit SG12 prüfen oder verliert sich eine Minute lang darin, die nächste Fläche mit ketzerischen Bildern zu bemalen.\n\nBeschriftet man den Text von Schriftrollen mit der Farbe, erfüllt sie die in den Pigmenten verlorenen Seelen: −W4 von der Präsenzprobe zum Wirken."],
  [43,"Blume der Seuche","Leander E.","Samen eines sich rasch ausbreitenden Dornenunkrauts mit giftigem Duft. Kann ein kleines Dorf in zwei Tagen verschlingen, wenn man es nicht bekämpft. Schwach gegen siedendes Öl. Feuer richtet nichts aus."],
  [44,"Feindhammer","Leander E.","Verfluchter Kriegshammer (2W6 Schaden), dessen Träger täglich einen neuen Groll gegen eine zufällige Person entwickelt. Er hält an, bis Feindhammer ihr den Schädel einschlägt. Einen Groll zu lange zu vernachlässigen zählt als Infektion."],
  [45,"Kessel der Lügen","Leander E.","In diesem Kessel gekochte und geteilte Getränke lassen alle Trinkenden einen Monat lang erkennen, wenn ein anderer lügt.\n\nWird in Kulten und Geheimbünden benutzt, um Verräter auszusondern."],
  [46,"Verfluchte Zunge der Naga","Dom Cohen","Steckt man diese lange, gespaltene Zunge in einen Schädel, richtet sich der Schädel auf und schreit blutigen Unrat, während er auf den beiden Zungenspitzen umherrennt."],
  [51,"Chaosklinge","Leander E.","Zweihänder, der 2W8 Schaden verursacht. Bei maximalem Schaden wird die Macht *Tod* gewirkt."],
  [52,"Ketten des Todes","Donny C.","Ein Satz eisiger schwarzer Fesseln. Stirbst du darin, springen sie auf, verstricken deinen Mörder und schleifen ihn in eine andere Welt, bevor sie verschwinden."],
  [53,"Klaue des Faultiers","Ben H.","Dolch (W4 Schaden); bei einer 1 sind Angriffs- und Verteidigungs-SG gegen dieses Ziel in der nächsten Runde −2.\n\nErreicht der SG 0, erstarrt das Ziel für immer an Ort und Stelle."],
  [54,"Blut der Schlangen","Leander E.","Grünrote (stark ätzende und giftige) Flüssigkeit, die das Blut neongrün färbt und sich durch Körperflüssigkeiten ausbreitet.\n\nWird der Infizierte angegriffen, muss der Angreifer Gewandtheit SG12 prüfen, um einem Blutstrahl auszuweichen (senkt die Rüstung um eine Stufe und überträgt den Zustand)."],
  [55,"Krone der brennenden Sterne","Leander E.","Fügt dem Pool jedes Charakters so viele Omen hinzu, wie Heimsuchungen eingetreten sind. Heimsuchungen treten nun bei 1 und 2 ein."],
  [56,"Buch des Vergessens","Anders Arpi","Ein empfindungsfähiger schwarzer Ledereinband mit leeren Seiten. Mit einer Präsenzprobe SG12 kann eine Kreatur Wissen – einen Gedanken oder eine Erinnerung – dauerhaft in das Buch übertragen und vergisst das Übertragene. Bei einem Fehlschlag nimmt das Buch etwas Zusätzliches.\n\nDu kannst alles lernen, was das Buch zuvor aufgenommen hat, im Tausch gegen etwas, das du nicht hergeben willst."],
  [61,"Geweih des Blitzes","Dom Cohen","Trägst du diesen knisternden Mantel, führst du die Macht des letzten Sturms.\n\nWirf beim Lesen jeder Schriftrolle eine Münze. Bei Kopf wird die Wirkung der Schriftrolle stattdessen durch *Neun violette Zeichen entknoten den Sturm* ersetzt.\n\nBeim Tod wird der Träger vom Blitz getroffen, sein Fleisch reißt von den Knochen, und nur der Mantel bleibt zurück."],
  [62,"Augen und Zähne","Paul Wilde","Ersetze W10 fehlende Zähne und W2 Augen. Zähigkeitsprobe SG14, sonst verursacht die Abstoßung eine Infektion.\n\n**Wirkung der neuen Augen/Zähne (W4):**\n**Augen:** 1. Wandernd: SG +2 bei Fernangriffen. 2. Morbide Visionen: Teile bei jeder Rast deinen Albtraum mit der Gruppe. 3. Es werde Licht! (keine Nachteile) 4. BLICK JENSEITS DES BLICKS! (Präsenzprobe SG10, damit die Augen bei Gefahr zucken – es ist ja nicht DEIN Auge, es kann lügen)\n**Zähne:** 1. Zahnschmerz: SG +2 auf die Präsenzprobe für Mächte. 2. Funktionsfähig, aber hässlich. 3. Du hast Zähne! (keine Nachteile) 4. FÄNGE! Du erhältst einen Biss (W6 Schaden, bei 1–2 erhält der Gegner einen Gratisangriff)."],
  [63,"Schwarze Kerzen","Donny C.","Angezündet flackert die tiefschwarze Flamme in Richtung der größten Bedrohung im Umkreis von einer Meile (oder einem Kilometer)."],
  [64,"Knochenrobe","Dom Cohen","Dieser klumpige Umhang rasselt im Wind. Einmal täglich kannst du eine menschenähnliche Kreatur ausdruckslos anstarren, während der Umhang deine Hände führt.\n\nMit einer Falte der Robe muss das Ziel Zähigkeit SG13 prüfen, oder ein zufälliger Gliedmaßenknochen bricht lautlos, während die Robe knistert."],
  [65,"Asche des Geistes","Paul Wilde","Schmiere ein Siegel auf die Handfläche und berühre ein fühlendes Wesen, um seine Gedanken zu lesen.\n\nPräsenzprobe SG12, sonst werden deren Gedanken zu deinen."],
  [66,"Eingeweide eines Kindermörders","Dom Cohen","Nimm die Eingeweide und drapiere sie über dich, um den Geruch eines Monsters anzunehmen. Böse Kreaturen müssen eine Probe SG14 würfeln, wenn sie versuchen, deinen Aufenthaltsort zu erkennen. Scheitern sie, gehst du unbemerkt vorüber."]
 ]
};

/* ───────── Feretory S. 32: W100 Gegenstände und Krimskrams ───────── */
MB_CT.w100 = {
 buch:"mb_z2", p:32, titel:"W100 Gegenstände und Krimskrams", von:"Von Pelle Svensson",
 r:["ein paar faule Äpfel","Haufen Schädel","zwei blutbefleckte Fackeln","Kamm mit einem einzelnen grauen Haar","Flöte (schmeckt scheußlich)","kleine blutgefüllte Flasche","stachelbesetzte Lederarmschiene","kaputte Porzellanpuppe","Stück schimmeliges Brot","toter schwarzer Kater","Angelrute mit rostigem Haken","purpurne Kapuze und Maske","lange Schlinge","kleine Holztruhe (leer)","W8 bunte Glasmurmeln","Schneeschuh (Heim einer Spinne)","Ölgemälde eines kapuzentragenden Skeletts","Fächer in Form einer Bärenklaue","edler Seidenhandschuh","getrocknetes Fledermausfleisch","Nasenring aus Kupfer","zwei Augen in einem Glas","W6-Würfel (aus Knochen)","W4 riesige Fangzähne","Latrineneimer","kaputte Harfe","gehörnter Helm","kotbeschmierte Schöpfkelle","trauriges Huhn im Käfig","Pfeil im Schild steckend","Handvoll menschlicher Zähne","frisch geschärfte Sense (W8)","leere Parfümflasche","ein paar Schlüssel ohne Schloss","Lederweste mit Nieten","Beutel mit W10 Silber","stark abgenutzter Gürtel","Sack toter Ratten","vergoldeter Schädel im Wert von W20+10 Silber","Stiefel (passt nicht)","W10 Pfeile","Buch: „Königin der Nacht“","ausgestopfte Elster","Schlachtermesser (W4)","Beutel mit W20 Silber","Glas mit fermentiertem Fisch","Mausefalle (1 Schaden)","schwarz-weiße Gesichtsfarbe","Leinensack mit Körperteilen","gesprungener Spiegel","lange Eisenkette","Buch: „Zauberer-Kampf“","krummes Ritualmesser (W4)","Kettenhemd, Oberkörper noch drin","Hundehalsband mit Kette","Beutel mit Salz","rußiger Silberring","Wimpel von einem gesunkenen Schiff","abgezogene Menschenhaut","Decke (mit Flöhen)","verkohlte Metallhalskette","kaputte Lederrüstung","W4 Goldzähne im Wert von je 10 Silber","Schere (W4)","Spitzhacke (W4)","Halsband mit Pentagramm-Amulett","blutiger Bohrer","Buch der Psalmen","Maske mit Vogelschnabel","Kohlezeichnung eines Dämons","halber toter Hund","ziemlich vornehme Augenklappe","Hammer und ein paar Nägel","Kugel und Kette (und ein Fuß)","scharfes Feuereisen (W4+1)","Paar warme Socken (durchnässt)","Kiste mit schwarzen Federn","beschädigtes Wolfsfell","verdorbenes Fleisch (für W2 Tage)","kleine Schachtel mit einer weißen Murmel","Humpen mit einer Nadel darin","hölzernes Gebiss","Glücksbringer (na ja …)","W6 leere Schriftrollen","Blendlaterne","Paar hölzerne Handschellen","Glas mit 3 abgetrennten Daumen","verfilzter Knäuel menschlichen Haars","Daumenschraube","sehr kleines Hufeisen","Schaufel (W4)","Halskette aus Rattenzähnen","halbe Schatzkarte","Flasche rotes Gift","kleines Holzpferd","schwere Eisenzange","schwarzer Sack mit dem Herz einer Katze","großer Klumpen Kohle","zwei abgetrennte Hände","kindgroße Eiserne Jungfrau"]
};

/* ───────── Feretory S. 54–55: Gasthaus „Zum Grauen Galth“ ───────── */
MB_CT.gasthaus = {
 buch:"mb_z2", p:54, titel:"Zum Grauen Galth", sub:"Gasthaus",
 karte:{h:"Wollt Ihr lieber die Speisekarte?", w:"(4s) (W6)", r:["Geschmortes Huhn mit gefährlich alkoholischen, weingetränkten Äpfeln.","Gewürzte Steckrübe aus dunklem Sarkash-Boden, eine Delikatesse.","Galgenbecker Eintopf mit ganzen embryonalen Ebern. Köstlich!","Tvelander Yams-Hasch mit Scheiben beißender Gruft-Trüffel.","Migols Pastete (geschwärztes Wild und Hühnerknochenbrühe-Gelee).","Schwarze Suppe mit gebackenem Schweinsgesicht."]},
 arm:{h:"Ach, Euch fehlt das Geld.", w:"(2s) (W6)", r:["Wässrige Oberschenkelknochensuppe. Der Knochen ist groß. Er liegt schon eine Weile drin.","Dicke Schleimsuppe! Mindestens ein Brocken. Der Schleim ist rein, das versichere ich Euch!","Saurer Selleriepudding mit einer Beilage Komprimiertes-Fleisch-der-letzten-Woche.","Düsterbeeren-Mix. (Zähigkeit SG12, um explosivem Durchfall zu entgehen.)","„Goblin-Galle“, berühmte Schlammsumpf-Brühe. Aus heimischen Sümpfen!","Gebackener Starrender-Schweinekopf mit gefüllten Flüsternden-Lippen. Die meisten rühren ihn nicht an."]},
 zuck:{h:"Warum zuckt der Wirt?", w:"(W10)", r:["Katleen „die Kastratorin“ Keen, die Banditenkönigin, versteckt sich auf dem Dachboden.","Hält euch für den Lokr-Kult, der versprochen hatte, verkleidet zu kommen und ihn lebendig zu begraben (der Kult ist bereits hier).","Drei verschiedene Kinder aus drei verschiedenen Gästefamilien sind in der Nacht lautlos und spurlos verschwunden.","Es heißt, die Zweiköpfigen Basilisken seien auf freiem Fuß und suchten nach Heiden.","Den Kotspuren nach ist etwas in … nun ja, alles gekommen (Zähigkeit SG12 oder verliere W4 TP durch Erbrechen).","Jorat-Tugs rauflustige Bande wurde kürzlich durch … irgendetwas wiederbelebt. Er hat zu viel Angst, ihnen zu sagen, dass sie tot sind.","Der alte Agar zeigt seine ansteckenden Geschwüre. Bald fängt er an, sie im munteren Takt aufplatzen zu lassen.","Einer der Gäste ist offensichtlich ein verkleideter Nekromant. (Fast alle sind es, dieser ist nur schlecht darin.)","Deutliches, hörbares Kratzen an der Kellerluke. Alle anderen ignorieren es.","Sein Käfigvogel hat aufgehört zu singen und angefangen, Prophezeiungen zu sprechen."]},
 gaeste:{h:"Eigenarten der Gäste", w:"(W20) – manchmal auch der Spitzname des Gastes", r:["Dreck.","Saufbold.","Einauge.","Zahnfäule.","Feiner Pinkel (Halbbruder von Ölbube).","Stinker.","Prahlhans.","Neugierig.","Hakenhand.","Schlürfer.","Streithahn.","Meckerfritze.","Erzbischof des Spotts (grinsender Rüpel).","Katastrophaler Husten.","Hysterische Tränen.","Ohne Nase.","Zungenlos.","Ölbube (Halbbruder von Feiner Pinkel).","Traumata-Träume.","Säuregesicht."]},
 spiel:{
  t:"Drei tote Schädel", k:"W4 Glücksspiel-Abschaum will spielen",
  regeln:["Setze mindestens **W6×10 Silber.** Würfle 3W6 und erziele eine Gewinnkombination, sonst verlierst du deinen Einsatz.","Setze zusätzlich 10–30s, um beliebig viele Würfel neu zu würfeln, und addiere dies zum Gesamteinsatz. Das geht nur einmal.","Du kannst einen „Feigling“ nutzen, um ein weiteres Mal neu zu würfeln. Lege W6×5 Silber beiseite, die nicht zum Gesamteinsatz zählen, aber zurückgegeben werden, wenn du gewinnst.","Erzielst du keine Kombination, verlierst du den Einsatz. Zeigt der niedrigste Würfel eine 1, hat jemand gesehen, dass du zu betrügen versuchtest, und der Abschaum will sich prügeln. Würfle einen weiteren W6: Bei einer 1 wirst du erstochen."],
  kombi:[["1 1 1","Einsatz ×1,5 zurück"],["1 2 3","Einsatz ×1,5 zurück"],["2 2 2","Einsatz ×1,5 zurück"],["3 3 3","Einsatz ×2 zurück"],["4 4 4","Einsatz ×2 zurück und ein Schwert!"],["5 5 5","Einsatz ×2 zurück und W4 Dosen Lebenselixier"],["4 5 6","Einsatz ×2 zurück und eine zähe zahme Ratte"],["6 6 6","Einsatz ×3 zurück und ein Zweihänder und W4 zähe zahme Ratten."],["andere Straßen (2-3-4 usw.)","Einsatz zurück. 5–6 auf W6: Du wirst des Betrugs beschuldigt. Der Abschaum will kämpfen!"]],
  abschaum:["Glücksspiel-Abschaum","TP 5 · Moral 7 · Lagen aus Lumpen −W2 · Stumpfes Messer W2, einer hat ein Schwert W6"],
  ratte:["Zähe zahme Ratte","TP 3 · Moral –* · Zottiges Fell −W2 · Biss W4 (1 zu 6 Chance, die Halsschlagader zu beißen, sofort tödlich)"],
  fn:"* Unzuverlässiges Tier, das nur gehorcht, wenn es täglich eine halbe Tagesration Futter bekommt. Bei jeder Fütterung besteht eine 1-zu-6-Chance, dass es geht. Die Ratte findet, anderswo könnte sie viel mehr erreichen."},
 namen:{h:"Noch mehr verlorene Seelen", x:"Benenne den Wirt, die verräterischen Spieler und die anderen Gäste. Oder deinen neuen SC.", w:"W4 · W8", sp:[
  ["Skelh","Burder","Jaurk","Thron","Tarvl","Yvtuk","Urkin","Gretil"],
  ["Lirk","Galt","Oren","Morgar","Fegan","Wakta","Sunn","Gaust"],
  ["Gravuld","Krangel","Gneth","Kluvrist","Mardul","Qift-Mol","Klovan","Dölun"],
  ["Vükkan","Loga","Senkil","Domn","Herkavul","Kathan","Drugel","Schlefzum"]]}
};

/* ───────── Heretic S. 34–35: Du bist verflucht (Johan Nohr) ───────── */
MB_CT.fluch = {titel:"Du bist verflucht", von:"Johan Nohr", p:34, buch:"mb_z1",
 was:{h:"Was nun?", w:"W20", r:[
  "Du musst täglich ein lebendes Wesen töten, sonst stirbst du bei Einbruch der Nacht. Ein dreigesichtiger Leichnam sagt dir das im Traum.",
  "Du bist verflucht, stets zu scheitern. Wann immer du etwas zum ersten Mal versuchst, wirf drei Würfel und nimm das schlechteste Ergebnis.",
  "Du vertraust nun jedem, dem du begegnest. Sie wissen das instinktiv.",
  "Du kannst lebende Wesen im Umkreis von 1,5 m nicht sehen, hören oder auf irgendeine Weise wahrnehmen.",
  "Du kannst nicht lügen.",
  "Unablässig sickert Blut aus deinen Handflächen und Füßen. Die Wunden heilen nicht. Du hinterlässt überall, wohin du gehst, eine purpurne Spur.",
  "Du kannst nicht normal sprechen, nur aus vollem Hals schreien.",
  "Langsam, aber sicher verwandelst du dich in eine riesige Kakerlake. In W4+4 Tagen ist dein Körper insektenhaft, außerhalb deiner Kontrolle. Nach 3 weiteren Tagen ist dein Verstand fort.",
  "Glas zerspringt gewaltsam in deiner Gegenwart.",
  "Deine Hände sind mit schwarzem, teerigem Schmutz bedeckt, der an allem klebt, was du berührst. Er ist hochentzündlich.",
  "Jedes Werkzeug, das du benutzt, zerbricht.",
  "Wohin du auch gehst, folgen dir die Geister deiner früheren Freunde, Eltern oder Mentoren. Sie hören nicht auf, davon zu reden, was für eine Enttäuschung und ein Versager du bist.",
  "Unintelligente Kreaturen greifen dich stets instinktiv an. Intelligente Kreaturen mögen dich nicht.",
  "Schwarzer Schimmel breitet sich in deinen Adern aus. Du musst den Fluch in W4 + 7 Tagen aufheben oder stirbst. Ein Geist sagt dir jeden Morgen, wie viele bleiben.",
  "Wohin du auch gehst, folgen dir schwarze Katzen in großer Zahl. In 2W6+4 Tagen kommt ein schwarzer Ziegenbock im Schlaf zu dir und trägt dich in die Ewige Leere.",
  "Du kannst an Schlamm oder Dreck nicht vorbeigehen, ohne dich darin zu wälzen wie ein Schwein. Waschen tut weh.",
  "Deine Stimme wird vom Summen von Fliegen verstärkt. In W4+1 Tagen beginnen Fliegen aus deinem Mund zu kriechen.",
  "Du kannst nicht sterben. Dein Körper kann noch gebrochen, geschlagen, zerquetscht, durchbohrt und zerfleischt werden. Und es tut immer noch weh. Aber du wirst nie von der Qual erlöst, bis alles schwarz wird und brennt.",
  "Wann immer du dich zum Schlafen hinlegst, fühlt es sich an, als würdest du ertrinken. Was du auch tust. Jeden Morgen erbrichst du Salzlake und bist nicht ausgeruht.",
  "Du kannst keine Freude, Lust oder Befriedigung empfinden. Das Leben ist elend und sinnlos. Du bist nichts. Niemand kümmert sich um dich. Außerdem bist du jetzt mit Kopfschmerzen verflucht."]},
 wer:{h:"Man sagt, einer kann dir helfen. Wer?", w:"W10", r:[
  "**Ketel-Erg,** ein augenloser Einsiedler, der einst einen Fluch aufgehoben haben soll.",
  "**Hukan II.,** mittelloser Prinz, einst selbst ein Fluchschmied. Jetzt ein Wrack, verloren in Trübsinn.",
  "**Ulv und Jóte,** Zwillingsseher am Hof Anthelias in Alliáns.",
  "**Tüwold der Rote.** Ehemaliger Priester, der nun in König Fathmus Verliesen verrottet, weil er in einer wahnsinnigen Nacht Dutzende ermordete. Behauptet, von einem Teufel besessen gewesen zu sein.",
  "In der Gruft von Iktin liegt ein Wälzer, **„Seelen der Verstimmung“,** in dem verschiedene Anti-Hexen-Rituale beschrieben sind. **Derkan** der Trollschlächter kennt den Ort, will aber nicht hingehen.",
  "**Belt,** ein kleiner Junge, der im Schlaf ungesagte, esoterische Geheimnisse flüstert. Streng bewacht.",
  "**Völtu,** Hexe von Wiesentod. Sie lebt im Obsidianmaul einer lebensechten Riesenstatue.",
  "**Agan-Krit.** Um diesen Dämon zu beschwören, musst du zuerst eine unreine Schriftrolle verbrennen und den Rauch einatmen. Es gibt keinen bekannten Weg, ihn wieder zu verbannen.",
  "**Krugan vom Todlosen Felsen.** Dieser Lich wird von einem gespenstischen Ritter bewacht, der kein lebendes Wesen in die Höhle lässt.",
  "**Vater Calth,** Hoher Diakon der Basilika von Gorgh. Empfängt keine Ungetauften."]},
 preis:{h:"Was kostet dieses Wissen?", w:"W10", r:[
  "3W10 Silber und ein Kuss.","Ein gefährlicher Botengang an einen gefährlichen Ort.","Eine Woche harte Arbeit.","Dein dunkelstes Geheimnis.","Ein einziger Tropfen Blut.","Deine Seele. Was auch immer das heißt.","Ein Menschenopfer.","Nichts. Oder so sagt man.","Alles, was du besitzt.","Du tauschst ihn gegen einen anderen Fluch."]},
 wie:{h:"Wie werde ich das los?", w:"W12", r:[
  "Bestreiche einen Spiegel mit Schlangenspeichel. Schütte Asche und Salz in eine Metallschale. Sieh dir beim Weinen darin zu.",
  "Schlafe unter dem Vollmond, bekleidet mit dem Fleisch eines Raubtiers.",
  "Fertige einen zauberbrechenden Talisman aus dem Schädel eines Sünders und dem Ektoplasma des Gespensts und lass ihn von einem Priester weihen. Trage ihn stets bei dir.",
  "Teile 3 Nächte lang das Bett mit einem Untoten. Ihr dürft euch nicht berühren.",
  "Forme eine Tonfigur deiner Mutter und lass einen Troll sie bei einem Wolkenbruch zerbrechen. Du musst den Schmerz ignorieren.",
  "Verzichte 6 Tage und 6 Nächte aufs Essen. Dann iss das Herz eines Sünders.",
  "Ermorde einen Unschuldigen auf grausame Weise. Sein Geist wird dich für immer heimsuchen.",
  "Sammle Leichenkraut, Düsternagel und Heulerblatt; verbrenne sie mit getrocknetem Gras. Steh in den Dämpfen und rezitiere die Prophezeiung, bis du ohnmächtig wirst.",
  "Geh nackt in den tiefsten, dunkelsten Raum eines verfluchten Ortes und kehre unversehrt zurück. Nimm nichts mit. Lass nichts zurück.",
  "Töte eine Person königlichen Blutes und freunde dich mit einem Familienmitglied an.",
  "Opfere Nechrubel drei Ziegen und einen guten Hund.",
  "Schwimm allein in einem dunklen See in einer mondlosen Nacht. Ein Wesen von Jenseits kommt und frisst den Fluch. Aber was auch immer du tust, tu nicht …"]}};
