/* Stonewalkers – Einführung (S. 1–17) */
(function(){
var I = "gal/sl-stonewalkers/full/", G = "gal/sl-stonewalkers/ico-s-", R = "sl/a/stonewalkers/";
COS.kap("sl", {
  id: "stonewalkers-0", buch: "sl-stonewalkers", en: "Introduction", de: "Einführung", p: 1,
  abschnitte: [
  { id: "ueber", t: "Über die Kampagne", p: 1, ico: G + "ueber", b: [
    {t:"figur", lage:"p", img:I + "s003-ganzseitig-01", k:"Sieben Kapitel · Stufe 1–7", auf:"Roshar steht vor dem Umbruch. Kaum jemand ahnt, dass der Everstorm naht, während gefährliche Mächte um Einfluss ringen. Mitten in der Ruhe vor dem Sturm verschwindet eine bedeutende Klinge – oder etwa nicht? Stonewalkers erzählt vom Honorblade des Herolds Taln, von seiner stürmischen Reise nach Shinovar und von den Helden, die über sein Schicksal entscheiden. Sie jagen einen ketzerischen Dieb, verhandeln mit der Nightwatcher und mit Nale und verändern so den Lauf der Geschichte."},
    "Das Abenteuer ist für vier Spielercharaktere (SC) ausgelegt. Sie halten einen verdorbenen Radianten auf und bringen Talns Honorblade nach Shinovar zurück. Die sieben Kapitel führen die SC von Stufe 1 bis Stufe 7; wer will, spielt danach bis Stufe 8 weiter. Neben diesem Buch braucht ihr das Stormlight Handbook.",
    {t:"raster", sp:2, x:[
      {t:"tbl", w:1, h:"Stufen je Kapitel", head:["Kapitel","Stufe"], rows:[
        ["1 · Ehre jenseits des Sturms","1"],["2 · Der Pfad der Weinenden","2"],["3 · Die schwelende Stadt","3"],["4 · Ins Tal","4"],
        ["5 · Der Krieg der Achtzig","5"],["6 · Am Abgrund des Wandels","6"],["7 · Was war und was sein könnte","7"]]},
      {t:"box", h:"Das Abenteuer leiten", b:[
        "Texte im Vorlesekasten werden den Spielern vorgelesen oder sinngemäß erzählt, meist wenn die Figuren einen Ort erreichen oder eine Lage eintritt.",
        "**Fett** gesetzte Namen bedeuten, dass du ihren Werteblock aus Anhang A brauchst. Fett-kursive Gegenstände haben eigene Regeln; erhält ein SC einen davon, gib dem Spieler die Regeln. Sie stehen in Kapitel 7 des Stormlight Handbook oder, wo vermerkt, in Anhang B."]}
    ]}
  ]},
  { id: "roshar", t: "Willkommen auf Roshar", p: 1, ico: G + "roshar", b: [
    "Stonewalkers spielt auf Roshar, der Welt aus Brandon Sandersons Reihe The Stormlight Archive. Das Abenteuer beginnt in den Unclaimed Hills und führt zu den Warcamps der Shattered Plains, in die Ruinen von Rathalas, nach Greater Hexi, Sesemalex Dar und Rall Elorim. Mehr über Welt, Kulturen und Bräuche Roshars steht im Stormlight World Guide.",
    {t:"h4", x:"Eine von Stürmen gezeichnete Welt"},
    "Roshar wird von Highstorms geprägt: gewaltigen Orkanen, die unablässig von Ost nach West über das Land ziehen. Pflanzen tragen Schalen, Tiere Panzer, und Bauweise und Kultur sind ganz auf die Stürme ausgerichtet.",
    {t:"spalten", x:[[
      {t:"dl", x:[
        ["Stormlight","Die Highstorms tragen Stormlight, Roshars wichtigste Quelle von Investiture – einer göttlichen Kraft, mit der manche Figuren und Artefakte Wunder wirken. Edelsteine speichern Stormlight und leuchten dann. Gefangenes Stormlight dient als Licht, treibt Fabriale an – Geräte, die einer magischen Technik gleichen – und befeuert das Surgebinding. Diese Kunst der Lost Radiants erlaubte jedem Radianten, zwei von zehn Surges zu führen, die die Grundkräfte der Natur lenken."],
        ["Shards","Shardblades und Shardplate sind sagenhaft mächtige Schwerter und Rüstungen. Eine Shardblade löscht mit einem Hieb einen ganzen Trupp gewöhnlicher Gegner aus, Shardplate macht ihren Träger unverwundbar für gewöhnliche Schläge. Beide sind äußerst selten; ein Land besitzt höchstens ein paar Dutzend. Im Mittelpunkt dieses Abenteuers steht Talns Honorblade, eine legendäre Shardblade, die einst einem Herold gehörte."]
      ]}
    ],[
      {t:"bild", src:I + "s004-introduction-01", r:"r"}
    ]]},
    {t:"dl", x:[
      ["Spren","Spren sind kleine sichtbare Splitter von Investiture, die Gefühle, Begriffe und Naturerscheinungen verkörpern. Ein zorniger Mensch zieht Angerspren an, die wie brodelnde Blutlachen aussehen; starker Wind lockt Windspren als Lichtbänder an. Eine mächtige Lüge kann einen Cryptic anziehen, einen denkenden Spren in Gestalt eines verschlungenen, sich wandelnden Musters – ein Beispiel für einen Radianten-Spren."],
      ["Legendäre Spren","Zwei einzigartige, legendäre Spren treten auf: der Gray Remnant und die Nightwatcher. Beide sind denkende, mächtige, halbgöttliche Wesen mit eigenen Absichten für Roshars Zukunft."],
      ["Odium","Roshar steht unter dem Einfluss von Cultivation, Honor und Odium. Diese drei Shards tragen je einen Teil der göttlichen Schöpfermacht Adonalsium. Odium ist ein Gott des Hasses, der seit Jahrtausenden im Verborgenen wirkt. Zur Zeit des Abenteuers sammelt er erneut seine Kräfte; er beeinflusst auch Ylt, den Hauptgegner."],
      ["Singer","Die Singer sind die Ureinwohner Roshars: gepanzerte Humanoide, die sich an die Highstorms angepasst haben. Sie verständigen sich mit Sprache und gesummten Rhythmen. Jeder trägt ein Gemheart im Körper und kann die Form wechseln, indem er in einem Highstorm bereitwillig einen Spren aufnimmt. Im Abenteuer gehen die Singer von der Versklavung in eine schwierige Befreiung über; viele Gruppen schließen sich zum Schutz Odium an. Singer sind als Abstammung spielbar (siehe „Singer im Abenteuer“)."]
    ]}
  ]},
  { id: "geschichte", t: "Geschichte Roshars", p: 2, ico: G + "geschichte", b: [
    "Stonewalkers spielt am Ende der Era of Solitude, zeitgleich mit dem Roman Words of Radiance. Eine ausführliche Zeitleiste steht in Kapitel 4 des Stormlight World Guide.",
    {t:"h4", x:"Die Heraldic Epochs"},
    {t:"bild", src:I + "s006-introduction-jezrien-nale-chanaranach-vedel-pailiah-skizze-01", r:"r"},
    "Mehr als siebentausend Jahre vor dem Abenteuer schlossen zehn Menschen gegen Odium das Oathpact: Für das Versprechen, die Menschheit ewig zu schützen, erhielten sie Unsterblichkeit und je ein Honorblade, ein legendäres Schwert, das Surgebinding ermöglichte. Sie wurden als Herolde verehrt. Jahrhundertelang führten sie die Desolations an, verheerende Kriege. Am Ende jeder Desolation verbannten sie Odiums Streitmacht, die Voidbringers, auf den Höllenplaneten Braize und blieben selbst dort gefangen, gefoltert, bis einer von ihnen brach – dann kehrten die Voidbringers zurück, und die nächste Desolation begann.",
    {t:"tbl", w:1, h:"Die Herolde", head:["Herold","Orden","Zahl","Surges","Essenz","Eigenschaften"], rows:[
      ["Jezrien","Windrunners","1","Adhesion, Gravitation","Zephyr","Beschützend, führend"],
      ["Nale","Skybreakers","2","Gravitation, Division","Vapor","Gerecht, selbstsicher"],
      ["Chanaranach","Dustbringers","3","Division, Abrasion","Spark","Mutig, gehorsam"],
      ["Vedel","Edgedancers","4","Abrasion, Progression","Lucentia (Licht)","Liebevoll, heilend"],
      ["Pailiah","Truthwatchers","5","Progression, Illumination","Pulp","Gelehrt, gebend"],
      ["Shalash","Lightweavers","6","Illumination, Transformation","Blood","Kreativ, ehrlich"],
      ["Battar","Elsecallers","7","Transformation, Transportation","Tallow","Weise, umsichtig"],
      ["Kalak","Willshapers","8","Transportation, Cohesion","Foil","Entschlossen, Erbauer"],
      ["Taln","Stonewards","9","Cohesion, Tension","Talus","Verlässlich, findig"],
      ["Ishar","Bondsmiths","10","Tension, Adhesion","Sinew","Fromm, leitend"]]},
    {t:"dl", x:[
      ["Die Knights Radiant","Während der Desolations erschlossen auch andere Menschen das Surgebinding, indem sie sich an denkende Radianten-Spren banden. Wer die bindenden Eide sprach, wurde Knight Radiant, erhielt wie die Herolde zwei Surges und gehörte einem der zehn Orden mit seinem Schutzherold an."],
      ["Das Ende der Herolde und Radianten","Die endlosen Kämpfe und Foltern auf Braize zermürbten die Herolde. In einem letzten Akt der Verzweiflung ließen neun von ihnen Taln allein auf Braize zurück, im Glauben, so die Voidbringers aufzuhalten. Nach diesem Verrat, der Last Desolation, gaben die neun unsterblichen Herolde ihre Rolle als Anführer und Beschützer auf. Die Knights Radiant schützten Roshar noch zweitausend Jahre, bis zur Recreance: Nach gängiger Auffassung legten sie an diesem Tag ihre Waffen nieder und kehrten ihren Pflichten den Rücken."],
      ["Herolde heute","Seither leben die Herolde zurückgezogen oder unerkannt. Drei treten auf: Ylt ist ein Jünger der gelehrten Pailiah, die bei den Iriali Pala heißt und heimlich eine kleine Gemeinschaft gewöhnlicher Akolythen führt, die Eyes of Pala, in den Gewölben unter Rall Elorim. Taln (bei den Alethi Talenelat, bei den Shin Talmut) brach nie unter der Folter; er ist zurückgekehrt, weil der Tod eines anderen Herolds eine neue Desolation ausgelöst hat. Nale, Herold der Gerechtigkeit, führt eine kleine geheime Truppe von Skybreakers – die einzigen Radianten der Era of Solitude. Einst jagte er aufkeimende Radianten; als der Everstorm Roshar verwandelt, ändern sich seine Ziele, und in Kapitel 5 sucht er bereits den Schulterschluss mit den Singern."],
      ["Shinovar und die Honorblades","Nach der Era of Desolations nahm das abgeschottete Shinovar heimlich neun der zehn Honorblades an sich. Der religiöse Orden der Stone Shamans bildet seit Jahrhunderten Mönche, die Honorbearers, im Umgang mit ihnen aus, um sich auf Odiums Rückkehr vorzubereiten. Das zehnte, Talns Honorblade, suchen die Stone Shamans."],
      ["Singer und der War of Reckoning","Für die Singer ist das Ende der Era of Solitude grausam. Die meisten sind in der geistig gefesselten Slaveform gefangen und dienen als „Parshmen“ menschlichen Herren; fast alle menschlichen Gesellschaften halten Singer als Sklaven. Die wenigen Freien nennen sich Listener, die Menschen nennen sie Parshendi. Auf den Shattered Plains führen sie gegen Alethkar den War of Reckoning, einen endlosen Krieg, den sie kaum gewinnen können."],
      ["Die Shadowform-Singer","In den Jahrhunderten nach der Last Desolation führte Ba-Ado-Mishram, ein ehrgeiziger, von Odiums Investiture gestärkter Spren, die Singer in blutigen Konflikten. Sie wollte eine Shadowform erschaffen, eine Armee halbstofflicher Attentäter, und band Singer an Shadowspren. Der Versuch scheiterte: Die Körper dieser Singer wurden zu dauerhaften Schatten, nur ihre Gemhearts blieben fest. Man betrauerte sie und begrub ihre Gemhearts in Rall Elorim. In den Kapiteln 6 und 7 sind sie Teil eines Plans, die Herold Pailiah zu stürzen."]
    ]}
  ]},
  { id: "gegenwart", t: "Gegenwart und Kanon", p: 5, ico: G + "gegenwart", b: [
    "Stonewalkers spielt in den letzten Tagen der Era of Solitude, lange nach dem Verschwinden der Herolde und der Knights Radiant. Weil viel Wissen verloren ging und manches, vor allem von der vorinischen Kirche, umgeschrieben wurde, kennt das einfache Volk kaum Einzelheiten der alten Geschichte.",
    {t:"h4", x:"Was man gemeinhin weiß"},
    {t:"dl", x:[
      ["Herolde und Knights Radiant","Die Herolde gelten als sagenhafte Heilige, die Roshar einst beschützten und nach dem Sieg über die Voidbringers nun in den Tranquiline Halls kämpfen. Einzelheiten zu den Orden und zum Surgebinding kennen nur Volkskundler, Ardents und Geschichtenerzähler. Talns Opfer und das Oathpact sind vergessen."],
      ["Spren binden und Radianten-Kräfte","Spren zu binden, Stormlight einzuatmen und Ideale der Radianten zu schwören, ist vergessenes Wissen. Nachwachsende Gliedmaßen, Fliegen oder Illusionen gelten als Legenden – sie mitzuerleben wäre ein Schock."],
      ["Odium und Ba-Ado-Mishram","Odium wirkt im Verborgenen; man kennt ihn höchstens als Bösen, der dem Allmächtigen – so heißt Honor in weiten Teilen Roshars – gegenübersteht. Die Geschichte von Ba-Ado-Mishram und den Shadowform-Singern ist vergessen."]
    ]},
    {t:"h4", x:"Der Everstorm und Odiums Aufstieg"},
    "Die SC erleben Odiums Wiederkehr und den ersten Everstorm mit: einen schwarzen, von Odium gestärkten Sturm voller tödlicher roter Blitze. Darin können Singer jede Form annehmen – auch Odiums Forms of Power – oder sich opfern, um Gefäße für die Fused zu werden, uralte, mächtige Surgebinder in Odiums Diensten. Zudem gibt der Everstorm den Singern aus der Slaveform ihre volle Selbstbestimmung zurück.",
    "Die Stone Shamans wollen sich mit dem Honorblade auf den Everstorm vorbereiten; sie kennen Odiums Pläne nicht genau, doch die bösen Vorzeichen der Kapitel 1–3 deuten auf den Sturm und sollen Odiums Aufstieg ankündigen. In Kapitel 4 erleben die SC den Everstorm und das Erwachen der Singer selbst. Überall auf Roshar beginnt ein politischer und kultureller Umbruch, den die Helden in Karanak, Sesemalex Dar und Rall Elorim sehen. Der Everstorm bestärkt Ylt, der in Kapitel 7 gegen die Herold Pailiah putscht.",
    {t:"h4", x:"Mit dem Kanon umgehen"},
    "Das Abenteuer berührt mehrere Figuren, Gegenstände und Ereignisse aus den Romanen; Hinweise zum Umgang damit stehen unter „Canon and Continuity“ in Kapitel 13 des Stormlight Handbook. Wer nah an den Büchern bleiben will, findet diese Berührungspunkte:",
    {t:"ul", x:[
      "Bordin bringt den Herold Taln und eine Shardblade ins Kholin-Warcamp. Die Klinge, die Bordin Dalinar übergibt, ist aber nicht Talns Honorblade – die SC begleiten die Karawane und werden in Kapitel 1 Zeugen des Diebstahls.",
      "Liss arbeitet von den Warcamps aus; die SC treffen sie in Kapitel 2.",
      "Taln wird im Ardentia-Kloster festgehalten, und Amaram vermutet, dass er ein Herold ist. Am Ende von Kapitel 2 dringen die SC ins Kloster ein und sprechen mit Taln (und vielleicht mit Amaram).",
      "In der Schlacht von Narak wird der Everstorm beschworen. Kurz darauf erfasst er die SC auf ihrer Bootsfahrt nach Karanak in Kapitel 4.",
      "Talns Honorblade gelangt nach Shinovar: Am Ende können die SC die Klinge den Shin übergeben."
    ]}
  ]},
  { id: "radianten", t: "Radianten im Abenteuer", p: 6, ico: G + "radianten", b: [
    {t:"figur", lage:"p", img:I + "s010-introduction-singers-chapters-12-01", k:"Roil, ein Voidspren", auf:"Ein Höhepunkt jeder Stormlight-Kampagne ist der Weg einer Figur zum Radianten – voller Wachstum und Selbsterkenntnis. Viele Spieler werden ihn in Stonewalkers gehen. Regeln und SL-Hinweise dazu stehen in Kapitel 5 des Stormlight Handbook; hier folgen Hinweise speziell für dieses Abenteuer."},
    {t:"h4", x:"Spren binden"},
    {t:"dl", x:[
      ["Kapitel 1","Die SC erhalten Po’ahu, Taszos Peakspren. Sie reist als wichtige Figur mit und berät die Gruppe – wer Stoneward werden will, kann sie naheliegend binden."],
      ["Kapitel 3","Cipher, ein Cryptic, wartet in der Kammer der Herolde."],
      ["Kapitel 4","Roil, ein Voidspren, findet sich im Everstorm. Außerdem kann Nale eine Figur bei den Skybreakers aufnehmen. Am Ende lernen die SC Kaiana näher kennen und vielleicht ihren Mistspren Horizons-Ever-Drifting; stirbt Kaiana, könnte sich dieser Spren irgendwann an einen SC binden."],
      ["Am Ende","Die Gruppe trifft Tyche, Ylts Enlightened Mistspren."]
    ]},
    {t:"h4", x:"Radiant werden"},
    "Radianten sind selten, und das Wissen über sie ging in der Era of Solitude verloren – wer Radianten-Kräfte entwickelt, versteht kaum, was mit ihm geschieht. Ab Kapitel 2 spricht Po’ahu mit den SC; sie ist leicht erreichbar und kann die Knights Radiant erklären. Der Abschnitt „Aufstieg der Charaktere“ am Anfang jedes Kapitels schlägt Szenen vor, in denen Spren auftauchen, Radianten- und gewöhnliche Ziele vorankommen und Radianten Ideale schwören können.",
    {t:"box", h:"Kästen „Weg zur Radianz“", b:["Solche Kästen ziehen sich durch das ganze Buch. Jeder zeigt eine Gelegenheit, für einen bestimmten Radianten-Orden einen Spren einzuführen oder ein Ideal schwören zu lassen."]}
  ]},
  { id: "singer", t: "Singer im Abenteuer", p: 7, ico: G + "singer", b: [
    {t:"figur", lage:"p", img:I + "s011-introduction-01", k:"Ein als Parshman verkleideter Listener", auf:"Stonewalkers ist für menschliche und Singer-Figuren gleichermaßen gedacht. Die Era of Solitude war für die Singer zutiefst traumatisch: Besprecht als Gruppe, wie ihr mit Singer-SC und -NSC umgehen wollt. Hilfe dazu bieten der „Safety Guide“ und „Including Marginalization Responsibly“ in Kapitel 13 des Stormlight Handbook. Die Abstammung soll der Geschichte Tiefe geben, aber keine Figur in ihren Möglichkeiten deutlich einschränken; das Abenteuer nennt Szenen, in denen Singer besonders glänzen können."},
    {t:"dl", x:[
      ["Kapitel 1–2","Sie spielen in der menschlichen Gesellschaft der Alethi, die versklavte Singer gewohnt ist. Dullform, Workform, Nimbleform und Scholarform ähneln der Slaveform genug, dass Menschen den Unterschied nicht bemerken. Warform erkennen Alethi-Soldaten von den Shattered Plains dagegen sofort; nach dem Kanon reagieren die meisten Alethi feindselig, schockiert oder ängstlich. Macht den Spielern klar, welche Formen als feindliche Soldaten gelten und welche als Tarnung taugen."],
      ["Kapitel 3","Die Gruppe ist in einem Banditenlager als Ganzes fremd; eine Singer-Figur in beliebiger Form fällt nicht weiter auf."],
      ["Kapitel 4–7","Während und nach dem Everstorm erwachen und befreien sich die Singer; sie sind keine Sklaven oder Parshmen mehr. Im Everstorm können Singer-Figuren Forms of Power erlangen. In Karanak und Sesemalex Dar begegnet man ihnen misstrauisch, aber mit Respekt; in Rall Elorim kehrt sich das um, dort werden menschliche SC strenger beäugt."],
      ["Stürme und Formen","Singer brauchen reichlich Gelegenheit zum Formwechsel. Highstorms gibt es in den Kapiteln 1 und 4, den Everstorm in Kapitel 4; auch auf den Reisen in und zwischen den ersten fünf Kapiteln kann man Highstorms annehmen."]
    ]},
    {t:"h4", x:"Vorschläge für Hintergründe"},
    {t:"raster", sp:2, x:[
      {t:"karte", n:"Listener-Spion", b:["Parshman-Diener sind so verbreitet, dass ein vorsichtiger Listener sich leicht als einer ausgeben kann – für den Krieg oder aus Eigennutz. Die übrige Gruppe sollte die Tarnung kennen und mittragen, damit der Listener voll mitentscheiden kann. Anregung bietet der Build „Verdeckte Workform“ des Agent-Pfads (Kapitel 4 des Stormlight Handbook); als SL kannst du Tuxli, eine Listener-Spionin aus Kapitel 3, in seine Vorgeschichte einbauen."]},
      {t:"karte", n:"Diplomat", b:["Wer nicht verdeckt reisen will, kann als Diplomat mit einem mächtigen Gönner in der Regierung auftreten und der Gruppe freies Geleit über die Shattered Plains verschaffen. Gib der Figur ein amtliches Schreiben für sichere Reise, und lass andere SC diese Aufgabe unterstützen."]}
    ]}
  ]},
  { id: "ablauf", t: "Ablauf", p: 9, ico: G + "ablauf", b: [
    "Eine Gruppe von Helden deckt einen Plan auf, ein Honorblade zu stehlen und einen Herold zu stürzen. Spielt vor Kapitel 1 eine Session Zero mit „Charakterverbindungen“ (am Ende der Einführung): Sie stiftet die Bindung der Gruppe an den Shin-Mönch Taszo, dessen Tod in Kapitel 1 die SC auf die Suche nach dem Honorblade und nach Ylt schickt.",
    {t:"h4", x:"Hintergrund"},
    "Eine Gruppe von Shin-Stone-Shamans verlässt Shinovar mit dem geheimen Auftrag, Talns Honorblade zu holen. Unterwegs überfallen sie Ylt und seine Sekte der Eyes of Pala, Akolythen der Herold Pailiah. Ylt ist ein selbstverliebter Radiant mit mächtiger Zukunftsschau; er spürt den großen Wandel, der Roshar bevorsteht, und will die Klinge ebenfalls, überzeugt, dass nur er sich ihm entgegenstellen kann. Seine Leute töten alle Mönche außer Taszo, der aus Angst um sein Leben die Helden anwirbt, ihn sicher zu den Shattered Plains zu bringen.",
    {t:"ablauf", bg:I + "s020-ganzseitig-character-backstory-ideas-01", r:R, eh:"Die Kampagne · Stufe 1–7", x:[
      {i:1, k:1, s:"1", n:"Ehre jenseits des Sturms", b:"Auf dem Weg zu den Shattered Plains erleben die SC, wie Talns Honorblade aus einer Alethi-Karawane gestohlen wird. Banditen lenken ab, Ylt und die Eyes of Pala nehmen die Klinge. Der sterbende Taszo bittet die SC, seinen Auftrag zu vollenden, vertraut ihnen seinen Peakspren Po’ahu an und nennt ihnen Liss, die Kontaktfrau der Shamanen."},
      {i:2, k:2, s:"2", n:"Der Pfad der Weinenden", b:"In den Warcamps suchen die SC Liss. Sie weiß nicht, wer die Klinge nahm, doch der Herold Taln, festgehalten im Ardentia-Kloster, kann sie über seine Bindung finden. Die SC dringen ins Kloster ein; Po’ahu weckt Taln lange genug, um zu verraten, dass die Klinge in Rathalas liegt."},
      {i:3, k:3, s:"3", n:"Die schwelende Stadt", b:"In den Ruinen von Rathalas herrschen die Banditen vom Überfall – sie verehren Ylt, der ihre Königin töten ließ und ihnen Radianten-Kräfte versprach. Die SC greifen direkt an oder entfachen einen Gefängnisaufstand, treffen Axies und Kaiana und stellen Ylt in der großen Halle. Er flieht; der Gray Remnant verrät gegen eine „schmerzliche Wahrheit“ sein Ziel."},
      {i:4, k:4, s:"4", n:"Ins Tal", b:"Mit Schiff und Mannschaft der neuen Banditenführung verfolgen die SC Ylt. Der Everstorm schlägt zu und befreit die Singer. Im Tal der Nightwatcher sehen die SC Visionen von Ylts Fall, erleben, wie er um die Macht bittet, einen Herold zu töten, und kämpfen um ein Raysium-Messer und um Kaianas Treue."},
      {i:5, k:5, s:"5", n:"Der Krieg der Achtzig", b:"Die Nightwatcher schickt die SC mit dem Messer zum Herold der Gerechtigkeit. In der Schlacht um Ashiqqil Keep an der Grenze von Emul und Tukar finden sie Nale, der einen idealistischen Radianten hinrichten will. Für das Messer erhalten sie Auskunft, vielleicht das Leben des Radianten, und freies Geleit nach Sesemalex Dar."},
      {i:6, k:6, s:"6", n:"Am Abgrund des Wandels", b:"Rall Elorim ist von Odiums Fused besetzt. Die SC durchqueren die Stadt und ihre Politik, entscheiden, ob sie dem Singer-Widerstand helfen, und geraten an die zerstörerische Fused Lilinum, kurz bevor sie die Gewölbe betreten."},
      {i:7, k:7, s:"7", n:"Was war und was sein könnte", b:"Tief unter Rall Elorim putscht Ylt gegen Pailiah, und seine treuesten Anhänger opfern sich, um die rachsüchtigen Geister der Shadowform-Singer freizusetzen. Nach dem Endkampf können die SC die verwirrte Herold überzeugen, sich wieder der Welt zuzuwenden, und das Honorblade nach Shinovar bringen."}
    ]}
  ]},
  { id: "ylt", t: "Ylt der Truthwatcher", p: 11, ico: G + "ylt", b: [
    {t:"figur", lage:"p", img:I + "s014-introduction-kaiana-01", k:"Hauptgegner · Truthwatcher", auf:"Ylt (er) ist der Hauptgegner. Nachdem er in Kapitel 1 das Honorblade gestohlen hat, erfahren die SC von seinem Plan, einen Herold zu stürzen, und müssen ihn aufhalten.",
      f:[["Wesen","Unbeugsam, verdorben, selbstverliebt"],["Ziel","Die Herold Pailiah stürzen"],["Aussprache","IHLT"]],
      x:[{n:"Aussehen", b:"Ein großer, statuenhafter Iriali mit goldener Haut und goldenem Haar; die Glyphe der Truthwatchers ist ihm in kräftigem Dunkelgrün übers Gesicht gemalt."},
        {n:"Vorgeschichte", b:"Selbst unter frommen Iriali fiel Ylt durch fanatische Hingabe an den Einen auf. Auf einer Pilgerreise nach Kasitor bemerkte ihn der scheue Enlightened Mistspren Tyche (er) und zeigte ihm, wie der höchste geistliche Führer der Stadt die Gläubigen bestahl. Am Tag, an dem Ylt diesen Verrat aufdeckte, sprach er die Worte und wurde Radiant. In der Bindung sah er sich selbst der Herold Pailiah ewig dienen. In Rall Elorim schwor er ihr Treue und belebte ihre kümmerliche Gemeinschaft gewöhnlicher Akolythen, die Eyes of Pala, neu. Dort hatte er eine bedeutende Vision von Krieg und Verwüstung über ganz Roshar; als Pailiah ihm sagte, Talns Honorblade werde darin eine Schlüsselrolle spielen, schwor er, es ihr zur Verwahrung zu bringen. Seinen Visionen folgend reiste er nach Alethkar, tötete die Banditenkönigin von Rathalas und machte viele ihrer Leute zu Eiferern, die nach Talns Karawane Ausschau hielten. Mit seiner Zukunftsschau fand er den perfekten Augenblick für den Diebstahl. Im Lauf des Abenteuers wird er überzeugt, die Klinge selbst führen zu müssen, und hält Pailiah schließlich für unfähig, die Eyes of Pala oder die Truthwatchers zu leiten."},
        {n:"Darstellung", b:"Ylt ist der Wahrheit ergeben, sieht sie aber durch die verzerrte Linse der Selbstgerechtigkeit. Seine ersten Visionen ließen ihn verborgenes Unrecht erkennen und viel Gutes tun, gaben ihm aber auch ein Gefühl der Unfehlbarkeit, an das er sich klammert. Zunehmend weist er Tatsachen anderer zurück und glaubt, der Zweck – sein Zweck – heilige gewaltsame Mittel. Er leidet unter tiefem Größenwahn, ist aber oft paranoid und feige, wenn echte Gefahr droht."}]}
  ]},
  { id: "kaiana", t: "Kaiana die Truthwatcher", p: 11, ico: G + "kaiana", b: [
    {t:"figur", lage:"p", img:I + "s014-introduction-kaiana-truthwatcher-01", k:"Ylts Stellvertreterin · Truthwatcher", auf:"Kaiana (sie) ist Ylts zerrissene Stellvertreterin. Im Lauf des Abenteuers kann die Gruppe sie von Ylts Verrat überzeugen und vielleicht als Verbündete gewinnen.",
      f:[["Wesen","Abenteuerlustig, loyal, stur"],["Ziel","Die Welt sehen und Spuren hinterlassen, indem sie Unrecht aufdeckt und Unterdrückte stärkt"],["Aussprache","KIE-ah-nuh"]],
      x:[{n:"Aussehen", b:"Eine Reshi mit runden Zügen und langem, glatt zurückgekämmtem schwarzem Haar, meist in einem praktischen grünen Kleid; die Glyphe der Truthwatchers ist ihr in kräftigem Dunkelgrün übers Gesicht gemalt."},
        {n:"Vorgeschichte", b:"Vor zwei Jahren nahm sie Arbeit bei Alethi-Händlern an, um die Welt zu sehen – bis sie merkte, dass deren Geschäft auch gefälschte Waren für fremde Märkte umfasste. Sie deckte den Betrug bei den Geschädigten auf und band dabei ihren Mistspren Horizons-Ever-Drifting (sie). Kurz darauf suchte Ylt sie auf und bot an, sie in ihren Truthwatcher-Fähigkeiten zu unterweisen. Nach kurzer Ausbildung in der geheimen Basis der Eyes of Pala in Rall Elorim begleitete sie ihn auf der Jagd nach dem Honorblade. Seine Überzeugung, seine Visionen und seine Ausstrahlung zogen sie anfangs an, doch je unberechenbarer und gefährlicher er wird, desto mehr zweifelt sie insgeheim."},
        {n:"Darstellung", b:"Aufgewachsen in einer großen, liebevollen Familie auf den Reshi-Inseln, war sie immer neugierig auf das weitere Roshar. Sie liebt Streitgespräche, hasst es aber, töricht oder naiv zu wirken. Sie hält selten den Mund, hat ein hitziges Temperament und weist schnell auf Unwahrheiten hin – mitunter zu ihrem Schaden. In ruhigen Momenten ist sie gern am Wasser, mag fröhliche Musik und trommelt oft mit den Händen. Trotz innerer Zweifel verteidigt sie Ylt nach außen und will anfangs nicht zugeben, dass er sie in die Irre geführt hat."}]}
  ]},
  { id: "axies", t: "Axies der Sammler", p: 12, ico: G + "axies", b: [
    {t:"figur", lage:"p", img:I + "s015-introduction-poahu-01", k:"Gelehrter der Spren · Siah Aimian", auf:"Axies (er), ein freundlicher Gelehrter, der Spren erforscht, trifft die SC in Kapitel 3. In den Kapiteln 6 und 7 begegnet die Gruppe ihm erneut als möglichem Verbündeten, denn er sucht die Shadowspren, die für Ylts Putsch entscheidend sind.",
      f:[["Wesen","Gesellig, gelassen, zielstrebig"],["Ziel","So viel wie möglich über seltene Spren lernen"],["Aussprache","AK-seez"]],
      x:[{n:"Aussehen", b:"Ein Siah Aimian in Gestalt eines schlaksigen Mannes mit blasser blauer Haut, über und über mit handgeschriebenen Tätowierungen bedeckt. Sein Schatten zeigt zum Licht hin."},
        {n:"Vorgeschichte", b:"Axies lebt lange genug, um vor Jahrtausenden die Zerstörung seiner Heimat, des Silver Kingdom von Aimia, gesehen zu haben. Seither wandert er umher und findet seinen Sinn darin, seltene Spren zu erforschen und zu verzeichnen. Als Siah Aimian – ein uraltes, kaum bekanntes, praktisch unsterbliches Volk – kann er sein Aussehen beliebig ändern und tätowiert sich ständig wechselnde Notizen und Erinnerungen auf den Körper. Er will jede Art von Spren auf Roshar sehen. Seine Fast-Unsterblichkeit macht ihn mutig, doch er ist kein Kämpfer und meidet Gewalt. Ihn verfolgt, was er den „Curse of Kind“ nennt: ständiges Pech, das ihn eher belustigt und ergeben macht als wütend – selbst wenn er eingesperrt, verstümmelt oder Schlimmeres wird."},
        {n:"Darstellung", b:"Freundlich und bis zur Nachlässigkeit entspannt – außer wenn ihn die Suche nach einem seltenen Spren packt. Dann gehen Unannehmlichkeiten, Rückschläge und Gefahren unter, auch für andere: Er ist ohne Arg, bedenkt auf heißer Spur aber nicht, wie er seine sterblichen Begleiter in Gefahr bringt."}]}
  ]},
  { id: "poahu", t: "Po’ahu", p: 12, ico: G + "poahu", b: [
    {t:"figur", lage:"p", img:I + "s015-introduction-axies-collector-01", k:"Peakspren des verstorbenen Taszo", auf:"Po’ahu (sie) ist der Peakspren des verstorbenen Shin-Mönchs Taszo. Sie reist mit der Gruppe als Führerin und als Erinnerung daran, wie wichtig ihre Aufgabe ist.",
      f:[["Wesen","Unermüdlich unterstützend, zuversichtlich, schüchtern"],["Ziel","Taszos Auftrag vollenden und Talns Honorblade zurückholen"],["Aussprache","poh-AH-hoo"]],
      x:[{n:"Aussehen", b:"Im Physical Realm grob behauener braungrauer Basalt; zeigt sie sich dort, hat sie eine weibliche, menschenähnliche Gestalt. Ihre Stimme klingt wie mahlender Kies."},
        {n:"Vorgeschichte", b:"Einige Jahre vor ihrer Begegnung mit Taszo beschlossen Po’ahu und zwei Cousinen, Menschen zum Binden zu suchen – ein Aufbegehren gegen die ältere Generation der Peakspren, die es für sinnlos hielt, sich Odium entgegenzustellen. Die Cousinen versprachen einander, ihrer Familie durch Menschen mit großen Beiträgen im Kampf gegen Odium das Gegenteil zu beweisen. Po’ahu zog durch Roshar, überging Kandidaten mit mehr Ruhm und folgte schließlich einem naiven, aber offenherzigen Schüler der Stone Shamans namens Taszo auf seinem langen Weg nach Alethkar. Sie gab sich ihm zu erkennen, wachte über ihn und schützte ihn vor Ylts Mordanschlag, der seine Gefährten tötete. Sie war stolz, als er den Dieben in den Sturm folgte, und am Boden zerstört, als sein Mut nicht reichte. Nun folgt sie den SC und will, dass sie ihr Versprechen halten."},
        {n:"Darstellung", b:"Von Natur aus fröhlich; manchmal scheu, sucht sie freundliche, offene Menschen. Sie liebt freundschaftlichen Wettstreit, der sie an ihre Familie erinnert, und schlägt gern vor, Aufgaben zum Wettbewerb zu machen – auch wenn das seltsam wirkt."}]}
  ]},
  { id: "nebenfiguren", t: "Nebenfiguren", p: 13, ico: G + "nebenfiguren", b: [
    "Weitere benannte Figuren in alphabetischer Reihenfolge; bei mehreren Auftritten steht das Kapitel des ersten.",
    {t:"tbl", w:1, head:["Name","Kap.","Beschreibung"], rows:[
      ["Ashil (er)","5","Neuer Rekrut der Tukari-Armee; Gastgeber im Sesemalex Guest Register."],
      ["Axoq (er)","4","Nostalgischer emulischer Sanitäter, von Ylts Nachhut gefangen."],
      ["Batazi (sie)","5","Gutmütige Quartiermeisterin der Measured Response."],
      ["Bordin (er)","1","Vertrauter Diener von Hochprinz Dalinar Kholin; führt die Kholinar-Karawane mit Taln und dem Honorblade."],
      ["Brightlord Meridas Amaram (er)","2","Angesehener General von Hochprinz Sadeas, enger Freund Dalinars und heimlich ein Son of Honor."],
      ["Brightness Bettani (sie)","2","Fahrige Alethi-Schreiberin für Hochprinz Dalinar."],
      ["Cabsan (er)","6","Iriali-Schuhmacher am Trail of Stars, den Kaiana kennt."],
      ["Calinai (sie)","2","Anführerin einer Singer-Gruppe, die in der Schlucht ein Familienerbstück sucht."],
      ["Captain Vaqqui (they)","5","Tatkräftiger azishischer Kapitän der Measured Response; verheiratet mit Jazirin."],
      ["Chanil (er)","5","Frisch verheirateter Ehemann von Loxim; Gastgeber im Sesemalex Guest Register."],
      ["Cipher (they)","3","Cryptic, der sich für prahlerische Figuren interessiert; in der Kammer der Herolde."],
      ["Dymab (er)","6","Lilinums Gegenstück; ordentlicher Verwaltungs-Fused, der die Besetzung Rall Elorims leitet und den Widerstand aufspüren soll."],
      ["Ellar (er)","1","Selbstgefälliger Sergeant bei der Kholin-Karawane, der den Herold Taln schikaniert; führt später einen Einsatz auf den Shattered Plains."],
      ["Farriqa (sie)","5","Stormform-Regal, die in die Schlacht um Ashiqqil Keep eingreift."],
      ["Gamish (er)","5","Verzweifelter emulischer Soldat in der Schlacht um Ashiqqil Keep."],
      ["Hana (sie)","1","Rebins jugendliche Tochter."],
      ["Herold Nale (er)","5","Herold der Gerechtigkeit; überwacht in Ashiqqil Keep die Hinrichtung des Radianten Vanzi."],
      ["Herold Pailiah (sie)","7","Herold des Wissens, in verwirrte Nostalgie versunken; Vorbild einer Akolythen-Gemeinschaft. Auch Pala genannt (und anders)."],
      ["Herold Taln (er)","1","Verwirrter Herold des Krieges, von den Alethi festgehalten. Auch Talenel genannt (und anders)."],
      ["Heth (er)","6","Iriali, Anführer des Iriali-Singer-Widerstands."],
      ["Horizons-Ever-Drifting (sie)","4","Kaianas fernwehgetriebener Mistspren."],
      ["Ishali (sie)","2","Junge Artifabrian, Inhaberin des Blueworks."],
      ["Jazima (sie)","5","Großzügige emulische Befehlshaberin in der Schlacht um Ashiqqil Keep."],
      ["Jazirin (er)","5","Emulischer Lotse der Measured Response; Ehemann von Captain Vaqqui."],
      ["Ka (sie)","2","Bedienung im Ornery Chull."],
      ["Kalay (sie)","2","Skeptische Ardent im Devotary of the Mind im Kholin-Warcamp."],
      ["Lilinum (sie)","6","Dymabs Gegenstück; chaotische, gewalttätige Fused, die die Besetzung Rall Elorims leitet und sich für die SC interessiert."],
      ["Lirdan (er)","2","Streitlustiger, betrunkener Soldat Aladars im Red Rockbud."],
      ["Liss (sie)","2","Attentäterin; Kontaktfrau und Vermittlerin der Stone Shamans in den Warcamps, versteckt in der Bäckerei Crem Oven."],
      ["Lorn (er)","3","Alter Mann und ehemaliger Bandit; trifft die SC auf dem Weg nach Rathalas."],
      ["Loxim (sie)","5","Chanils frisch verheiratete, schwangere Frau; Gastgeberin im Sesemalex Guest Register."],
      ["Nadari (sie)","3","Raue Alethi-Deserteurin, leitet die Geschäfte im Devotary von Rathalas."],
      ["Nanath (er)","6","Envoyform-Regal, bewacht die Tore von Rall Elorim."],
      ["Nattaqim (sie)","5","Beschützende Archivarin in den Kadasix Archives."],
      ["Nel (sie)","2","Verwegene, neugierige Bavländerin, Inhaberin des Red Rockbud."],
      ["Nen (er)","1","Alethi-Händler für Stangenwaffen, der die Warcamps beliefert; trifft die SC an der Covenant Stone Crossroads."],
      ["Nightwatcher (sie)","4","Legendärer, rätselhafter Spren, der Besuchern ihres Tals Gaben samt Flüchen gewährt."],
      ["Odax (er)","5","Leiter des Dawnchain-Markts."],
      ["Rit-daughter-Clutio (sie)","7","Taszos ältere Schwester; nimmt das Honorblade entgegen, wenn die SC es nach Shinovar bringen."],
      ["Roil (sie)","4","Ehrgeiziger Voidspren, im Everstorm zu finden."],
      ["Ryel (sie)","7","Schreckhafte Späherin der Eyes of Pala, auf Ylts Seite."],
      ["Ryvlk (er)","2","Schnell redender thaylenischer Besitzer einer Wandermenagerie vor dem Ruthar-Warcamp."],
      ["Shansan (they)","2","Kenner exotischer Glyphen; Ardent im Devotary of the Mind im Kholin-Warcamp."],
      ["Shull (sie)","6","Vorsichtiges Mitglied des Singer-Widerstands in Rall Elorim."],
      ["Svalka (sie)","1","Modebewusste thaylenische Tuchhändlerin, die die Warcamps beliefert; trifft die SC an der Covenant Stone Crossroads."],
      ["Tam (er)","4","Singer in der Mannschaft der Storm’s Jest, erwacht im Everstorm."],
      ["Taszo-son-Clutio (er)","1","Freundlicher Mönch, den seine Suche nach Talns Honorblade weit von zu Hause fortgeführt hat."],
      ["Teba (sie)","6","Odium-treue Singer, die die Gruppe in Rall Elorim begleiten soll."],
      ["Teryn (sie)","3","Pragmatische Stellvertreterin der gestürzten Banditenkönigin."],
      ["Tet Rebin (er)","1","Vedenischer Weinhändler, dessen Wagen in einer Furche feststeckt; Hanas Vater."],
      ["Tuxli (sie)","3","Listener-Spionin, gefangen im Banditengefängnis von Rathalas."],
      ["Tyche (er)","7","Ylts ängstlicher Enlightened Mistspren."],
      ["Ubo (er)","3","Beschwichtigender herdazianischer Quartiermeister der Banditen von Rathalas."],
      ["Vanzi (er)","5","Friedfertiger Tukari-Dustbringer; von Nale in Ashiqqil Keep gefangen und zur Hinrichtung bestimmt."],
      ["Veda (sie)","4","Singer in der Mannschaft der Storm’s Jest, erwacht im Everstorm."],
      ["Vedolin (er)","2","Zwielichtiger Spitzel für Liss."],
      ["Veth (er)","1","Einer der Eyes of Pala, Ylt treu; bewaffnet und bei Taszos Tod dabei."],
      ["Volikk (sie)","2","Azishische Rivalin Ryvlks, ebenfalls Menageriebesitzerin."],
      ["Yana (sie)","6","Odium-treue Singer, die die Gruppe in Rall Elorim begleiten soll."],
      ["Yarren (er)","2","Bekannter Ex-Sergeant und Makler an der Spear Exchange."],
      ["Yasiqqi (they)","5","Meinungsstarke alte Künstlerin; Gastgeberin im Sesemalex Guest Register."]
    ]}
  ]},
  { id: "aussprache", t: "Aussprache", p: 15, ico: G + "aussprache", b: [
    "Englische Aussprache wichtiger Orte, Ereignisse und Begriffe; die Aussprache der Figuren steht bei den Hauptfiguren und der Tabelle der Nebenfiguren. Wie überall im Cosmere schwankt sie je nach Region – wer anders spricht, kommt einfach aus einem anderen Land.",
    {t:"glos", sp:4, x:[
      ["Alethi","uh-LETH-ee"],["Alethkar","AL-eth-kar"],["Ardentia","ar-DEN-tee-ah"],["Artifabrian","ar-tih-FAB-ree-uhn"],["Ashiqqil Keep","ah-SHEEK-hil KEEP"],["Azir","AY-zeer"],["Ba-Ado-Mishram","BAH AY-doh MISH-rahm"],["Chull","CHUL"],
      ["Cosmere","KOZ-meer"],["Crem","KREM"],["Dahn","DAHN"],["Dalinar","DAL-in-ar"],["Emul","EH-muhl"],["Fabrial","FAB-ree-uhl"],["Havah","HAH-vah"],["Hexi","HEK-see"],
      ["Iri","IR-ee"],["Kadasix","KAD-uh-siks"],["Karanak","KAR-uh-nak"],["Kholin","koh-LIN"],["Kholinar","KOH-lin-ar"],["Khornak","KHOR-nak"],["Nahn","NAHN"],["Parshendi","par-SHEN-dee"],
      ["Pralla","PRAH-luh"],["Rall Elorim","RAL eh-LOR-im"],["Rathalas","RATH-uh-lass"],["Raysium","RAHZ-ee-uhm"],["Reshi","RESH-ee"],["Roshar","ro-SHAR"],["Sesemalex Dar","seh-SEHM-uh-lex DAR"],["Shinovar","SHIN-oh-var"],
      ["Talenel’Elin","TAL-uh-nel ee-LIN"],["Thaylenah","THAY-len-ah"],["Tukar","too-KAR"],["Urithiru","yur-ith-EE-roo"],["Vorin","VOR-in"]
    ]}
  ]},
  { id: "verbindungen", t: "Verbindungen", p: 16, ico: G + "verbindungen", b: [
    "Organisiert vor dem Spiel eine Session Zero, in der die Spieler gemeinsam ihre Figuren erschaffen, ihren Platz in der Welt bestimmen und festlegen, woher sie einander kennen. Hinweise zu Sicherheitswerkzeugen und Ton stehen unter „Session Zero“ in Kapitel 13 des Stormlight Handbook, die Charaktererschaffung in Kapitel 1. Noch reicher wird es mit The First Step, einem kurzen Abenteuer, in dem die Spieler ihre Figuren der Stufe 1 in einem Prolog zu dieser Kampagne erschaffen.",
    {t:"h4", x:"Ziele im Abenteuer"},
    "Zu Beginn reisen die SC mit Taszo oder in seinen Diensten, einem Shin-Stone-Shaman auf der Suche nach Talns Honorblade – alle seit mindestens einer Woche. Jede Figur sollte ein Ziel haben, das mit Taszo zu tun hat und eine Verbindung vor dem Abenteuer ausdrückt. Die Spieler entwickeln eigene Ziele oder wählen eine der sechs Ideen unten; jede nennt passende Pfade, einen Grund, Fragen und ein vorgeschlagenes Ziel.",
    "Für eigene Ziele: Taszo suchte Hilfe für die Reise zu den Shattered Plains. Er erzählte, dass er ein altes Artefakt sucht und dass seine Begleiter, eine Gruppe Shin-Mönche, getötet wurden. Die SC halfen ihm für Sphären oder aus eigenen Gründen; vielleicht reizt sie auch das Artefakt oder Taszos ungewöhnliches Geschichtswissen. Ein SC könnte sogar als Verwalter, Führer oder zusätzliche Muskelkraft zur ursprünglichen Mönchsgruppe gehört haben.",
    {t:"raster", sp:3, x:[
      {t:"karte", n:"Agent oder Hunter", b:["Taszo erwähnte, seine Gefährten seien von Agenten in grünen Roben mit seltsamen Glyphen auf den Gesichtern getötet worden. So ein Rätsel kannst du nicht ignorieren.","**Frage.** Warum nimmst du persönlich Anteil an den rätselhaften Umständen des Mordes an den Shin-Mönchen?","**Ziel.** Herausfinden, wer Taszos Gefährten tötete und warum."]},
      {t:"karte", n:"Envoy oder Scholar", b:["Dich interessieren Völker, Kulturen oder Religionen der Welt. Taszo ist einer der wenigen Shin, die du kennst; du hilfst ihm und erklärst ihm die Kultur der Alethi.","**Frage.** Wie hilft dir mehr Wissen über die Welt? Warum sind dir gerade die Shin wichtig?","**Ziel.** Mehr über die Shin-Stone-Shamans erfahren."]},
      {t:"karte", n:"Agent oder Leader", b:["Seit einem Jahr träumst du von einem dunklen Sturm, größer und schrecklicher als jeder Highstorm, in dessen Auge ein Shin-Mönch mit lockigem Haar steht. Vor einer Woche bist du ihm begegnet.","**Frage.** Warum kannst du die Träume nicht abtun? Hast du jemandem davon erzählt?","**Ziel.** Die Bedeutung deiner Träume ergründen."]},
      {t:"karte", n:"Leader oder Warrior", b:["Du reistest mit den Stone Shamans, die das Honorblade holen sollten. Beim Überfall rettete Taszo dir unter Einsatz seines Lebens das Leben; nun wollt ihr die Aufgabe gemeinsam vollenden.","**Frage.** Wie stehst du zu Taszo, und welche Rolle hattest du in der Gruppe? Bist du Akolyth aus Shinovar oder unterwegs dazugekommen?","**Ziel.** Taszo vergelten, dass er dein Leben rettete."]},
      {t:"karte", n:"Scholar oder Envoy", b:["Du erforschst Mythen über die Lost Radiants, Herolde oder Honorblades. Unterwegs zu den Shattered Plains trafst du Taszo, und sein Wissen über geheime Geschichte fasziniert dich.","**Frage.** Was führte dich auf diesen Weg? Welche lebhafte theologische Debatte hattest du mit Taszo?","**Ziel.** Die Geheimnisse der Lost Radiants und der Herolde erforschen."]},
      {t:"karte", n:"Warrior oder Hunter", b:["Ein seltsamer, verletzter Shin-Mönch suchte einen Führer und Leibwächter für den Weg zu den Shattered Plains. Du hast zugesagt.","**Frage.** Wer warst du, bevor du Leibwächter wurdest? Warum hast du zugesagt?","**Ziel.** Taszo beschützen und ihm helfen, seinen Auftrag zu vollenden."]}
    ]},
    {t:"h4", x:"Beziehungen untereinander"},
    "Wenn das Abenteuer beginnt, reist die Gruppe seit mindestens einer Woche gemeinsam durch die gefährlichen Unclaimed Hills. Reihum wählt jeder Spieler eine der folgenden Fragen und liest sie vor; ein anderer Spieler beantwortet sie aus Sicht seiner Figur. Beide bauen darauf auf und müssen der Verbindung zustimmen. Ihr könnt auch alle Fragen durchgehen oder eigene erfinden.",
    {t:"ul", x:[
      "Du traust mir nicht. Welche verdächtige Tat hast du bei mir beobachtet?",
      "Unterwegs hatte ich dir gegenüber einen schwachen Moment. Was löste ihn aus, und warum konntest du es nachempfinden?",
      "Du bist mit mir früh aufgestanden oder lange aufgeblieben. Was haben wir übereinander erfahren?",
      "Zufällig haben wir einen gemeinsamen Freund oder Verwandten. Wer ist es, und wie habe ich das herausgefunden?",
      "Wir sind aneinandergeraten. Worum ging der Streit?",
      "Wir sind schnell Freunde geworden. Welchen Zeitvertreib haben wir unterwegs geteilt?",
      "Ich habe eine umstrittene Meinung über Taszo. Warum stimmst du mir zu, und wie haben wir uns abseits der anderen verständigt?",
      "Mich fasziniert etwas an dir oder deinem Leben. Auf welche meiner Fragen warst du noch nicht bereit zu antworten?",
      "Beim Abendessen habe ich einen Brauch oder eine Familientradition geteilt. Kanntest du sie schon? Wenn nicht, warum hast du mitgemacht?",
      "Ich brauchte unterwegs einen kleinen Gefallen. Warum bin ich zu dir gekommen statt zu jemand anderem, und worum habe ich gebeten?"
    ]}
  ]}
  ]
});
})();
