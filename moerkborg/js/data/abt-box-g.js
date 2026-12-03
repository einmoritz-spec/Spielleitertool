/* The Box of Shadows – Teil G: Untergewölbe, Gärten, Markt, Tore, Kühlhaus, Scheißgrube (PDF S. 69–78) */
window.MB_BOX = window.MB_BOX || {id:"box", buch:"mb_z11", orte:[]};
MB_BOX.orte.push(
{k:"unter", t:"Untergewölbe & Gärten des Palasts", nav:"Untergewölbe & Gärten", p:69, kick:"Grift · Der Palast",
 raeume:[
  {t:"Abfluss", p:69, st:"Hinter dieser verschlossenen Tür ist der Geruch unerträglich. Der große Abfluss gurgelt und blubbert.",
   x:["Ähnlich der Scheißgrube im Norden im Bezirk der Arbeiter.","Diese Grube ist jedoch verstopft oder mit nichts verbunden. Ranziges Wasser läuft aus dem Raum, wenn die Tür geöffnet wird."]},
  {t:"Tür zu den Gärten", p:69, st:"Die Dornen kratzen am Stein, während der Wind in das dunkle Untergewölbe strömt.",
   x:["Hier steht ein Karren voller toter, halb menschlich aussehender Monster.","Es sieht aus, als wäre er oft hin- und hergefahren. Spurrillen im Schlamm führen ordentlich hinaus in die Gärten.","Ein schwächliches Maultier, an den Karren gespannt, blickt hinaus auf die Dornen und das tote Laub der Palastgärten und beachtet euch größtenteils nicht."]},
  {t:"Keller", p:70, st:"Kalt und schäbig; der Keller riecht nach nichts und klingt hohl.",
   x:["Die Regale wurden von allem Wertvollen leergeräumt.","**Norden:** Eine Treppe hinauf in die Palastküche ist nicht verschlossen.","**Süden:** Eine Treppe führt hinauf in einen ebenerdigen Bereich des Untergewölbes, der über große unverschlossene Tore mit den Palastgärten verbunden ist.","**Osten:** Ein unverschlossenes Tor führt hinab in den Palastkerker.","**Westen:** Hinter den leeren Regalen ist eine große Metalltür verschlossen."]},
  {t:"Kerker", p:70, st:"Völlige Dunkelheit, der Geruch von Schimmel und Tod. Es ist kalt.",
   z:"„Was macht ihr hier unten? Ihr armen umherirrenden Seelen. Die Kirche des Schattens reicht euch die Hand.“ – Stimme in der Dunkelheit",
   x:["Sechs unverschlossene Zellen umgeben den klebrigen, schlammbedeckten Boden.","Risse im Boden setzen einen seltsamen schwarzen Nebel frei, ähnlich dem, der in den Straßen zu sehen war.","Eine Stimme spricht aus der Dunkelheit. Nachdem sie gesprochen hat, spricht sie nicht mehr.","Die Zellen sind meist leer. Siehe S. 45 für eine Gegenstandstabelle."]},
  {t:"Die Gärten", p:71, st:"Krähen krächzen laut und ruhen in großer Zahl auf einem Baum. Die Luft riecht nach Salz und Erde.",
   x:["Die Gärten und Anlagen des Palasts sind ungepflegt und von trockenem, brüchigem Pflanzenwuchs überwuchert. Dornen, hohes, fast geschwärztes Gras. Purpurrote Disteln sprenkeln es mit einigen blutroten Flecken.","**Norden:** Der Palast ragt über Grift auf.","**Westen:** Ein steinerner Pavillon bietet einigen großen, aber zahmen Ratten Schutz.","**Süden:** Die Tore zum Offenen Markt verbinden sich mit den Palastgärten. Einst wurden die Anlagen während der Marktzeiten für die Öffentlichkeit geöffnet, damit die Menschen sie genießen konnten."],
   kr:[{t:"Distelungeheuer", d:"Wächst ständig", w:["**TP** 10 **Moral** – **Wächst ständig** −W2 **Schierling** W10 + Besonderes","**Besonderes:** **(Beweglichkeit SG 12)** oder das Ungeheuer packt einen SC und zwingt ihm eine Faust voller kleiner weißer Blumen in den Rachen, was zu einer Vergiftung führt. (W10 Schaden.)"]}]},
  {t:"Würfle W6 pro Bewegung der SC", p:72,
   bilder:["hexkarte"],
   tab:[{t:"Bewegung durch die Gärten", w:"W6", l:["Ein verrottetes altes Zelt; darin findet ihr große Ratten, die sich an einer madenverseuchten Leiche laben.","Messerscharfe Dornen (**Zähigkeit SG 16**) oder W4 Schaden.","Das Distelungeheuer greift an.","Schwarzdornranken: W2 Minuten, um ein Fläschchen Gift (schwarz) zu gewinnen.","Rotstreifengras: (**Zähigkeit SG 12**) oder W10 Schaden.","Ein kleiner Wagen, gut zum Transport von Erde oder Leichen. Ein sicherer Ort zum Rasten und Genießen des Gartens."]}]}
 ]},
{k:"markt", t:"Der Offene Markt", nav:"Offener Markt", p:73, kick:"Grift · Markt",
 st:"Ein staubiger Markt unter freiem Himmel. Das Knistern von Fackeln und ein einzelner Händler, der sie verkauft.",
 z:"„Keiner der anderen Händler ist mutig genug, um so spät noch zu bleiben.“",
 x:["Ein riesiger leerer **Gang geschlossener Läden** und verängstigt wirkender **Bürger**.","Ein **Wächter** steht gegenüber dem Fackelhändler Wache. Seine feine Rüstung schimmert im Licht. Er starrt finster.","Die **Schatten scheinen sich** in einer nahen Gasse zu **bewegen**. Betritt die Gruppe eine nahe Gasse, begegnet sie einer schattenhaften Gestalt. „Kennt ihr die Kirche der Schatten, meine Freunde?“ Egal, wie nah ein Spieler der Gestalt kommt, er kann keine unterscheidbaren Merkmale erkennen. „Ihr seht stark und wertvoll aus. Wenn ihr Interesse habt beizutreten, trefft mich an der alten Scheißgrube im Norden der Stadt.“ Die Gestalt verblasst dann in den Schatten und ist nicht zu verfolgen."],
 raeume:[
  {t:"Wer hier ist", p:73, grid:1, fig:[
   {img:"woz", t:"Händler Woz", w:"**TP** 1 **Moral** 4 **Keine Rüstung**", d:"Verkauft hektisch hauptsächlich Fackeln, hat aber auch einige seltene Gegenstände, die helfen könnten."},
   {img:"wikstroem", t:"Hauptmann Wikström", w:"**TP** 6 **Moral** 4 **Platte** −W6 **Speer** W6", d:"Abweisend und unhöflich. Er sagt, es gebe ein Problem in Grift. Insgeheim ist er Mitglied der Inquisition und unter der Kontrolle der Kiste der Schatten. Dieser Mann half, die Kiste der Schatten unter der Stadt zu platzieren. Wird er getötet und haben die SC seinen Brief in der Kaserne noch nicht gefunden, trägt er ihn bei sich. Siehe S. 11."}],
   waren:[{t:"Einfache Fackel", w:"1", preis:"10 S"},{t:"Okkulte Schätze Nr. 7", w:"2", preis:"100 S"},{t:"Okkulte Schätze Nr. 6", w:"3", preis:"300 S"},{t:"Medizinkasten", w:"4", preis:"30 S"}]}
 ]},
{k:"grube", t:"Scheißgrube", nav:"Scheißgrube", p:74, kick:"Grift · Bezirk der Arbeiter",
 st:"Der ranzige Geruch von Fäkalien flutet eure Nasen in der Nähe dieser Grube.",
 x:["Einige **Menschen** stehen um die **dunkle Grube** und balancieren ihr Hinterteil über ihrem Rand. Jeder gibt **unschickliche Geräusche** von sich, mit **verängstigten Blicken** im Gesicht.","Ein offener Platz, umgeben von **heruntergekommenen Hütten**. In der Mitte führt ein **großes Loch**, bekannt als Scheißgrube, **in die Dunkelheit hinab**. In Grift gibt es keine öffentliche Kanalisation. Diese Grube sollte eine vorübergehende Notlösung sein, bis eine dauerhafte Lösung umgesetzt würde. König Sigfúm sah ihren Bau jedoch nicht mehr als Priorität, sodass sich ein halb fertiges Tunnelsystem unter der Stadt ausbreitete.","**3 Menschen** benutzen die Grube; jeder sichert sich beim Hocken mit einem an einen Pfahl gebundenen Seil. Trotz des Seils wäre es leicht, jemanden in die Dunkelheit unten zu stoßen.","Nähern sich die SC der Grube, hören sie eine **Stimme aus der Tiefe hallen**. „Ah, ihr seid also gekommen, um euch mir anzuschließen? Ich bin tief unten, große Macht und Reichtümer erwarten euch. Eure Seele wird erfüllt sein, wenn ihr meine Gabe annehmt.“ Die Gruppe bemerkt plötzlich eine **schwarze Leiter**, die in die verseuchte Tiefe führt, während die **3 Bürger** an der Grube **voller Schrecken davonrennen**. Siehe S. 78.","**(Präsenz SG 13)**: Die SC hören auch ein Blubbern und Zischen aus der Grube."],
 raeume:[{t:"Wer hier ist", p:74, grid:1, fig:[
   {img:"von", t:"Handwerker Von", w:"**TP** 1 **Moral** 3 **Keine Rüstung**", d:"Einer der niederen Handwerker, die sich keine Werkstatt leisten können. Er müht sich damit ab, Relikte und Plunder für Eklund zu reinigen."},
   {img:"elif", t:"Witwe Elif", w:"**TP** 1 **Moral** 2 **Keine Rüstung**", d:"Elifs Ehemann war vor einem Jahr einer der Ersten, die verschwanden. Sie ist nun blind und der Senilität verfallen und scheint ihn manchmal vergessen zu haben."},
   {img:"varkh", t:"Arbeiter Varkh", w:"**TP** 2 **Moral** 1 **Keine Rüstung**", d:"Varkh lebt von Tag zu Tag, kämpft darum, sich selbst zu ernähren, und wohnt in einer nahen Baracke."}]}]},
{k:"brunnen", t:"Der Trockene Brunnen", nav:"Trockener Brunnen", p:75, kick:"Grift · Ostviertel",
 st:"Das Hämmern der Handwerker ist laut. Der Wind heult von der Klippe Terion.",
 z:"„Ich hatte Vertrauen, dass ihr zumindest einen Blick darauf werfen würdet …“ – Belgrees",
 x:["**Norden:** Einige Lehrlinge der Handwerker hämmern an Rüstungen und bearbeiten Holz.","**Süden:** Ein großes Steingebäude, schmutzig weiß gestrichen (Kühlhaus), liegt in einer Senke.","**Osten:** Ein wasserloser Brunnen voller Ranken und Schlamm steht mitten auf einem großen gemeinsamen Platz.","Handwerker **Belgrees** sitzt hier am Brunnenrand und hofft, dass ihr eure Hilfe anbietet.","Der nahe Stadtwächter am Osttor scheint Belgrees zu kennen und zu vertrauen und würde die SC das Kühlhaus betreten lassen.","Weiter zu S. 74, wenn die SC das Kühlhaus betreten."],
 raeume:[
  {t:"Handwerker Belgrees", p:75, fig:[{img:"belgrees", t:"Handwerker Belgrees", w:"**TP** 2 **Moral** 2 **Leder** −W2"}]},
  {t:"Osttor", p:76, st:"Ein massives Holztor mit einem einzelnen Wächter. Ihr hört das ferne Tosen des endlosen Meeres, das an die Klippe Terion schlägt.",
   x:["Auf Nachfrage sagt der Wächter: „Die Schatten sind kein Grund zur Sorge.“","**Osten:** Durch das Tor sehen die SC die Klippe Terion. Dahinter wälzt sich das endlose Meer mit seinen gewaltigen schwarzen Wellen.","Einige andere besorgte Bürger flehen den Wächter an, die Schatten dem König zur Kenntnis zu bringen.","**Nordosten:** Ein kleines Gebäude, in die Seite der Stadtmauer gebaut. (Wachhaus)"],
   fig:[{img:"nowak", t:"Stadtwächter Nowak", w:"**TP** 4 **Moral** 2 **Schuppen** −W4 **Speer** W6", d:"Desinteressiert an den Hilferufen der Uneingeweihten; dieser Wächter steht unter der Kontrolle des Gottes der Schatten."}]},
  {t:"Wachhaus", p:76, st:"Leer und dunkel.",
   x:["Wo sind all die Wächter? Ein Stück Pergament vom Kommandanten der Kaserne hängt an der Wand. Es vermerkt das Kommen und Gehen der Wächter. Es wurde seit über einem Jahr nicht aktualisiert."],
   tab:[{t:"Den Raum plündern", w:"W6", l:["Krug mit braunem Wasser","Verfaulter roter Apfel","Schimmeliger Mehlsack","Lampenöl","Verfaulter Kohl","Sack Kartoffeln"]}]},
  {t:"Klippe Terion", p:76, st:"Die Wellen sind ohrenbetäubend laut. Die entstehende Gischt ist sauer und lässt unbedeckte Haut brennen.",
   x:["Den SC steht es frei, in den Tod zu springen.","Das strahlende Weiß des Steins, der die Klippe Terion bildet, blendet im scharfen Kontrast zu den Wellen.","Die SC finden eine kleine Statue von König Sigfúm nahe am Rand."]}
 ]},
{k:"kuehl", t:"Das Kühlhaus", nav:"Kühlhaus", p:77, kick:"Grift · Kühlhaus",
 raeume:[
  {t:"Kühlhaus (1)", p:77, st:"Leicht kühl, dunkel und still. Der Geruch verrottenden Essens ist überall.",
   x:["Es ist dunkel, aber mit einer Fackel sehen die SC eine Leiter, die hinab in tiefere Lagerbereiche führt.","Die Wände des Gebäudes sind dick und lassen kaum Licht herein. Es ist viel wärmer als erwartet.","Kisten und Fässer mit ungenutzten Lebensmitteln wurden gehortet und dem Verrotten überlassen."]},
  {t:"Kühlhaus (Leiter)", p:77, st:"Beim Hinabsteigen steigt die Temperatur drastisch. Ein Luftstoß entweicht von irgendwo unten.",
   x:["Ein grob gegrabener, schlammiger Tunnel, gerade groß genug zum Hindurchkriechen, liegt gegenüber der Leiter, wenn die SC hinabsteigen. Ein starker ranziger Geruch geht von ihm aus."]},
  {t:"Kühlhaus (2 & 3)", p:77, st:"Der Geruch, der aus diesen Räumen aufsteigt, ist durchdringend und scharf, mit dem säuerlichen Duft verrottenden Fleisches und Galle. Ein widerlich warmer Luftzug steigt auf, um euch zu begrüßen.",
   x:["Eine schleimige schwarze Ranke windet und schlängelt sich über den Boden und spaltet sich in wurzelartige Strukturen von der Hauptader ab. Sie führt hinab in einen weiteren Raum, kleiner, aber ebenfalls voller Fleisch. Die Ranken reichen empor und wachsen auf vielen der hängenden Fleischbrocken.","Folgt man der schwarzen Ranke, gelangt man zu einem großen Riss in einer Wand. Die Öffnung ist von weiteren schwarzen, rankenartigen Objekten versperrt. Der ranzige Geruch ist stärker denn je. Ein warmer Luftstoß strömt aus dem Spalt.","Betreten die SC den Raum von oben, sehen sie Fleisch an Haken in jede Richtung hängen. Es ist viel zu warm, um Fleisch kühl zu halten. Viele sind von Maden befallen."]},
  {t:"Riss in der Wand", p:78, st:"Die Geräusche von platschendem Schleim und Wasser hallen von der anderen Seite wider. Der Raum hinter den Ranken scheint groß zu sein.",
   x:["Betritt ein SC die Öffnung oder stört die Ranken nahe der Öffnung, erwachen die Ranken zum Leben und greifen an, bevor sie Mitglieder der Gruppe durchlassen.","**Besonderes 1:** 3 Ranken schießen auf alle SC zu.","**Besonderes 2:** Der Ziel-SC muss eine Stärkeprobe **SG 10** bestehen oder wird festgehalten und kann seine nächste Kampfaktion nicht ausführen.","**Besonderes 3:** Der Ziel-SC muss eine Zähigkeitsprobe **SG 10** bestehen oder wird infiziert."],
   kr:[{t:"Schwarze Ranken", d:"Können mit Feuer oder Licht zurückgehalten werden", w:["**TP** 8 **Moral** 5","**Peitschen** W4 + Besonderes 1","**Fesseln** W2 + Besonderes 2","**Wuchern** W4 + Besonderes 3"]}]}
 ]}
);
