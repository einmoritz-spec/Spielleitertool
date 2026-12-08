/* Mistborn: Legacy – Einführung (S. 2–18) */
(function(){
var I = "gal/mb-legacy/full/", G = "gal/mb-legacy/", R = "mb/a/legacy/";
COS.kap("mb", {
  id: "legacy-0", buch: "mb-legacy", en: "Introduction", de: "Einführung", p: 2,
  abschnitte: [
  { id: "ueber", t: "Über die Kampagne", p: 2, ico: G + "ico-l-ueber", b: [
    {t:"figur", lage:"q", img:I + "s006-is-harsh-unforgiving-world-01", k:"Zwei Ären · neun Kapitel", auf:"Auf Scadrial gibt es immer noch ein Geheimnis. In Schatten und Nebeln versammeln sich gerissene Gegner und führen grauenvolle Experimente durch, die den Lauf der Geschichte verändern können. Mistborn: Legacy erzählt vom Ewigkeitsstachel – einem Artefakt mit grausamem Ursprung und unerforschtem Potenzial – und von der Besessenheit, die sich über Generationen um ihn rankt: von gierigen Seelen, die nach Aufstieg und Unsterblichkeit greifen, und von zwei Heldengruppen, die sie aufhalten, getrennt durch Jahrhunderte und eine verwandelte Welt."},
    "Das Abenteuer ist für vier Spielercharaktere (SC) ausgelegt; die Gruppe wechselt nach der Hälfte. In Ära 1 vereiteln die Helden einen gefährlichen Geheimbund, in Ära 2 stellt sich eine zweite Gruppe einer neuen Generation von Schurken – und beide Male dreht sich alles um den Ewigkeitsstachel. Die Kapitel 1–4 erzählen die Geschichte in Ära 1 und führen die SC von Stufe 1 bis 6, die Kapitel 5–9 die Geschichte in Ära 2 von Stufe 3 bis 9, mit der Möglichkeit, danach bis Stufe 10 weiterzuspielen. Gilt ein Abschnitt nur für eine Ära, ist er mit {ERA1} oder {ERA2} markiert. Neben diesem Buch braucht ihr das Mistborn Handbook.",
    {t:"raster", sp:2, x:[
      {t:"tbl", h:"Stufen je Kapitel", head:["Kapitel","Stufe","Ära"], rows:[
        ["1 · Echos der Verlorenen","1","1"],["2 · Hinter vergoldeten Masken","2","1"],["3 · Die Vielen und die Wenigen","3–4","1"],["4 · Das Gewölbe der Ewigkeit","5–6","1"],
        ["5 · Motoren und Spionage","3","2"],["6 · Gier einer hungrigen Seele","4","2"],["7 · Den Amboss schlagen","5","2"],["8 · Tödliche Mode","6–7","2"],["9 · Alles endet in Luthadel","8–9","2"]]},
      {t:"box", h:"Geheime Geschichte", b:["Das Abenteuer baut auf den Mistborn-Romanen bis einschließlich „The Bands of Mourning“ auf. Viele Hintergründe sind wichtige Enthüllungen der ersten Trilogie: Es enthält große Spoiler zu Ära 1 und kleinere zu Ära 2."]}
    ]},
    {t:"h4", x:"Ära 1: Das Letzte Reich {ERA1}"},
    "Die Kapitel spielen 1024 NR, ein Jahr nach der Revolution, die den Obersten Herrscher stürzte und tötete.",
    {t:"dl", x:[
      ["Sturz des Obersten Herrschers","In der Revolution des Überlebenden besiegte die Nebelgeborene Vin den Obersten Herrscher. Luthadel wird nun von König Elant Wager und der Versammlung regiert, einer dreiteiligen Kammer aus Adel, Kaufleuten und Skaa."],
      ["Freiheit der Skaa","Die Skaa sind befreit; in Luthadel können sie frei Geschäften, Kunst, Religion und anderen Leidenschaften nachgehen. Wichtige Gruppen sind die Kirche des Überlebenden und die wachsende Kaufmannschaft."],
      ["Adelshäuser","Die Großen Häuser sind aus der Hauptstadt geflohen oder wurden beim Sturz getötet. Kleinere Häuser schlossen sich der neuen Regierung an oder fanden andere Wege. Mehrere wichtige NSC stammen aus den Häusern Elariel, Haught, Seeris und Tekiel."],
      ["Das Stahlministerium","Manche Obligatoren schworen ihrem Glauben ab und blieben in Luthadel, andere gingen mit den Großen Häusern. Anderswo arbeiten einige daran, das Erbe des Obersten Herrschers fortzuführen."],
      ["Die Terris","Bewahrer verbreiten ihr Wissen offen im einstigen Reich, viele Haushofmeister kehren aber in die Terris-Dominanz zurück."]
    ]},
    {t:"h4", x:"Ära 2: Das Elendel-Becken {ERA2}"},
    "Dreihundert Jahre sind vergangen, seit ein neuer Gott, Harmony, die Welt neu erschuf. Die Kapitel spielen 345 NK, wenige Jahre nach der Bergung der Bands of Mourning und der Entdeckung der Malwischen und der Völker des südlichen Scadrial.",
    {t:"dl", x:[
      ["Aufstieg der Technik","Technische Wunder überall: Adlige fahren Prototyp-Motorwagen in Straßenrennen, Flugblätter verbreiten Nachrichten in Massen, und Funktechnik, einst nur geheimen Gruppen vorbehalten, wird auf neue Weise genutzt."],
      ["Feine Gesellschaft","Die Nachfahren der alten Adelshäuser haben im Becken noch immer überproportional viel Macht. Wichtige Gegner stammen aus den Häusern Conrad, Elariel und Tekiel."],
      ["Die Roughs","Ein Grenzland der Freiheit, der Weite und oft der Gesetzlosigkeit, das unter dem Joch von Bergbau- und Transportfirmen Rohstoffe fürs Becken liefert. Hier leben die Ironbrand-Gesetzlosen und der Koloss-Clan Wilko."]
    ]},
    {t:"box", h:"Düstere Themen", b:["Mistborn: Legacy ist ein actionreiches Abenteuer in einer moralisch grauen Welt voller Horrorelemente. Inhaltswarnungen (nicht vollständig): Blut, Gewalt und Körperhorror, Menschenversuche, Selbstverletzung (Kultopfer), angedeutete Folter, Anspielungen auf Suizid, Eugenik, Rassismus, extremer Klassismus, Schikane und ein Gasangriff auf Zivilisten. Sprecht vorher darüber und klärt, womit sich alle wohlfühlen – siehe den Sicherheitsleitfaden in Kapitel 13 des Mistborn Handbook."]},
    {t:"h4", x:"So ist das Abenteuer aufgebaut"},
    {t:"vl", x:"Text in einem Kasten wie diesem wird vorgelesen oder sinngemäß wiedergegeben, meist wenn die Charaktere einen Ort erreichen oder eine bestimmte Lage eintritt."},
    {t:"lm", e:"chronicler", n:"Vermächtnis-Moment", b:["Ein solcher Kasten zeigt, wie das Vermächtnis eines bestimmten SC in eine Szene eingebunden wird. Diese Momente geben dem SC das Rampenlicht und Einfluss auf die Geschichte (siehe „Vermächtnisse“ unter „Charaktere erschaffen“)."]},
    {t:"zs", b:["Ein solcher Kasten zeigt eine Verbindung zwischen den Abenteuern der beiden Ären. In Ära 1 markiert er, wann du Entscheidungen der SC oder Ereignisse festhalten sollst; in Ära 2, wann du in diesen Notizen nachsiehst, wie die Taten der Ära-1-SC die Geschichte beeinflussen."]},
    "Ist der Name eines NSC **fett**, brauchst du für die Szene seinen Werteblock (alle in Anhang A). Ein **fett und kursiv** gesetzter Gegenstand hat Sonderregeln; erhält ein SC ihn, gib dem Spieler die Regeln (Mistborn Handbook Kap. 7 oder 8 bzw. Anhang B). Einzige Ausnahme ist der Ewigkeitsstachel in Anhang C – den bekommen die Spieler nicht zu sehen."
  ]},
  { id: "kanon", t: "Kanon", p: 5, ico: G + "ico-l-kanon", b: [
    {t:"bild", r:"r", src:I + "s007-pc-legacy-moment-01"},
    "Mistborn: Legacy berührt viele Figuren, Orte und Ereignisse der Romane. Der Abschnitt „Kanon und Kontinuität“ in Kapitel 13 des Mistborn Handbook beschreibt verschiedene Umgangsweisen damit.",
    {t:"h4", x:"Das Letzte Reich {ERA1}"},
    "Teile der Kampagne überschneiden sich direkt mit „The Well of Ascension“. Wollt ihr dicht an den Büchern bleiben, berührt Ära 1 den Kanon an diesen Stellen:",
    {t:"dl", x:[
      ["Kapitel 1 · Sommer 1024 NR","Ein Jahr nach dem Tod des Obersten Herrschers beginnt das Abenteuer in Urteau, einer Adelsfestung, die noch Straff Venture beherrscht. Kurz nachdem die SC Urteau verlassen, bricht Straff gegen Luthadel auf."],
      ["Kapitel 2 · Herbst 1024 NR","Die SC besuchen einen geheimen Ball in Fellise (Elant hat Bälle in Luthadel abgeschafft). Aus den Büchern bekannte Gäste: Kliss, Lord Haltier Habren, Triss Urbain und Yestal Haught. Am Ende werden Straffs Truppen gesichtet, und die Belagerung Luthadels beginnt."],
      ["Kapitel 3 · Herbst 1024 NR","Ashweather Cetts Heer schließt sich der Belagerung an, Breeze kehrt nach Luthadel zurück, die Vorräte werden knapp. Straff unternimmt einen Probeangriff, als die SC für Kandor zu ermitteln beginnen. Demoux predigt über den Überlebenden."],
      ["Kapitel 4 · Winter 1024 NR","Elant verliert ein Misstrauensvotum, die Versammlung berät über einen neuen König, und Cett zieht in die Feste Hasting ein. Die Gruppe überfällt das Lager Venture, während Zane, Straff und Amaranta dort sind, und trifft Cett in derselben Woche wie Vin und Elant. Als der Bau des Gewölbes beginnt, wird Penrod gewählt, und Cett zieht ab. Am Vorabend der Schlacht um Luthadel kämpfen die SC gegen Delina und schmuggeln die Vergoldete Karte aus der Stadt, als die Schlacht beginnt."]
    ]},
    {t:"h4", x:"Nach der Catacendre {ERA2}"},
    "Ära 2 spielt im Frühjahr 345 NK zwischen „The Bands of Mourning“ und „The Lost Metal“. Währenddessen geschehen keine großen Kanon-Ereignisse."
  ]},
  { id: "zeitsprung", t: "Der Zeitsprung", p: 5, ico: G + "ico-l-zeitsprung", b: [
    {t:"figur", lage:"f", kl:1, img:I + "s008-introduction-traversing-time-skip-01", k:"Zwei verbundene Kampagnen", auf:"Mistborn: Legacy besteht aus zwei miteinander verbundenen Kampagnen in zwei Epochen. Die Entscheidungen der SC in Ära 1 spiegeln sich in Ära 2 wider, sodass die Spieler ganz natürlich an einer Geschichte mitschreiben, die drei Jahrhunderte nachhallt.",
      x:[{n:"Verbindungen", b:"Kästen „Zeitsprung-Verbindung“ markieren die Stellen, an denen sich beide Geschichten kreuzen. Auch die Vermächtnisse der SC verknüpfen die Ären: Die Ära-1-SC prägen die Zukunft Scadrials und die Vorgeschichte der Ära-2-SC. Jede Gruppe entscheidet in Ära 1 anders – daher erbt jede Ära-2-Gruppe andere Belohnungen."}]},
    {t:"haken", h:"Was in Ära 1 immer geschehen muss", x:[
      ["NeBaal gefangen","Die Vergoldeten Wenigen nehmen NeBaal gefangen (meist in Kapitel 4)."],
      ["Stachel im Gewölbe","Der Ewigkeitsstachel wird im Gewölbe versteckt (Kapitel 4)."],
      ["Karte erhalten","Die Kartenteile überstehen die Schlacht um Luthadel (Kapitel 4) und schließlich die Catacendre."]
    ]}
  ]},
  { id: "metallgeborene", t: "Metallgeborene und Kandra", p: 6, ico: G + "ico-l-metallgeborene", b: [
    {t:"bild", r:"r", src:I + "s009-introduction-playing-metalborn-01"},
    "Kapitel 5 des Mistborn Handbook enthält alle Regeln und SL-Hinweise für metallgeborene SC. Hier steht, was für diese Kampagne zusätzlich gilt.",
    {t:"dl", x:[
      ["Ausbildung","Im Rahmen der üblichen Grenzen (Ära, verfügbare Metalle) finden die Charaktere reichlich Lehrer, Metalle und Übung. In Ära 1 ist der Oberste Herrscher gestürzt und das Stahlministerium zerstreut; Terris-Ferochemiker üben ihre Kunst offen aus, Skaa-Nebelinge müssen sich nicht mehr verstecken. In Ära 2 gibt es keine Nebelgeborenen und vollen Ferochemiker mehr, doch Nebelinge, Ferrings und Twinborn finden leicht Lehrer und Material."],
      ["Metallkünste in Aktion","Metallgeborene Kräfte nützen in vielen Szenen, nicht nur im Kampf. Lass die Spieler sie kreativ für Beiträge in Unternehmungen und Gesprächen einsetzen."],
      ["Kandra und Koloss-blütige","Die Kampagne ist für Menschen, Kandra und Koloss-blütige ausgelegt; die Spieler dürfen frei wählen (Koloss-blütige nur in Ära 2). Herkunft, Kultur oder Vermächtnis geben der Geschichte Tiefe, sollen aber niemanden wesentlich einschränken. Hinweise zum rücksichtsvollen Einbinden bietet der Sicherheitsleitfaden in Kapitel 13 des Handbook."]
    ]},
    {t:"h4", x:"Kandra-SC"},
    {t:"dl", x:[
      ["Schurken verkörpern","Ein Kandra-SC kann mehrfach die Knochen eines Gegners erlangen. Er hat aber keinen Monat Zeit, die Gegner (etwa Duvall, Delina oder das Vergoldete Trio) zu beobachten, und muss die üblichen Deception-Proben für seine Verkleidung ablegen (Talent Kandra Disguise, Kapitel 2 des Handbook)."],
      ["NeBaal","Ein Kandra-SC spürt NeBaal und dessen Täuschung nicht. NeBaal enthüllt sich ihm aber vielleicht früher, in der Hoffnung auf Verständnis (siehe „NeBaal leiten“). In Ära 2 kann ein Kandra-SC NeBaal ab Kapitel 6 helfen, sich in der neuen Welt zurechtzufinden."],
      ["Unsterblichkeit","Kandra sind praktisch unsterblich, ein Kandra-SC kann also in beiden Ären auftreten. Er beginnt Ära 2 trotzdem auf Stufe 3 – aus der Übung, mit neuer Identität oder nach Gedächtnisverlust ohne Stachel. Wo die Kartenteile sind, weiß er nicht; klärt mit dem Spieler, wie er das in drei Jahrhunderten verloren hat."],
      ["Kandra in Ära 1","Ein Jahr nach dem Tod des Obersten Herrschers leben die Kandra abgeschottet in ihrer Heimat und verlassen sie nach dem Kanon nur mit einem Vertrag, der stets verbietet, Menschen zu töten oder zu verletzen. Enge könnte den Vertrag halten, finanziert aus einem „geliehenen“ Atiumvorrat der Elariels; oder ein Haus wie Erikell oder Hasting hat von den Vergoldeten Wenigen gehört und einen Kandra auf Vadileks abtrünnige Nichte angesetzt."],
      ["Kandra in Ära 2","Kandra werden ermutigt, eigenen Zielen nachzugehen, was sie natürlich zur Gruppe führen kann. Oder Harmony bat den Kandra, das Vergoldete Trio im Auge zu behalten – dann sieht Ironeyes ihn in Kapitel 8 oder 9 vielleicht als Gehilfen."]
    ]},
    {t:"h4", x:"Vermächtnisse für Kandra"},
    {t:"dl", x:[
      ["Beamter {ERA1}","Klärt, wann und warum der Kandra die Knochen eines Obligators nahm; viele Banden, auch Enges Schmuggler, können einen Obligator-Spion brauchen. War er es nur kurz vor dem Sturz des Reichs, ersetze die Frage nach den Ungerechtigkeiten durch: „Welche schwere Entscheidung musstest du im Amt treffen, und warum lastet sie noch auf dir?“"],
      ["Veteran {ERA1}","Klärt, wann und warum der Kandra die Knochen eines berühmten Kriegshelden nahm – aus Sentimentalität, Nützlichkeit oder Zufall. Hat Enge ihn unter Vertrag, hilft das Gesicht bei Aufträgen; bespitzelt er Enge, bringt es einen vertrauenswürdigen Ruf. In Kapitel 4 erkennt der Veteran einen NSC-Soldaten; nahm der Kandra die Knochen erst nach dem Militärdienst, frag den Spieler, woher er den NSC kennt."],
      ["Entdecker {ERA2}","Der Kandra hat sein Gedächtnis verloren, weil er seine Stachel entfernte (bei der Resolution oder anders), und hofft, über die Aufzeichnungen des Chronisten seine Geschichte wiederzufinden. Ersetze die Frage nach den Aufzeichnungen durch: „Wie hast du deine Stachel verloren und wiedererlangt?“"],
      ["Gesetzeshüter {ERA2}","Der Kandra wägt die Pflicht, die Philosophie des Beamten hochzuhalten, gegen seine Pflichten gegenüber Harmony ab. Ersetze die Frage nach dem Ethos des Beamten durch: „Wie siehst du Gesetz und Ethos des Beamten angesichts deines Dienstes für Harmony?“"],
      ["Andere","Chronist und Sträfling (Ära 1) sowie Geschichtenerzähler (Ära 2) funktionieren ohne große Änderungen auch für Kandra."]
    ]}
  ]},
  { id: "haemalurgie", t: "Hämalurgie", p: 7, ico: G + "ico-l-haemalurgie", b: [
    {t:"figur", lage:"q", img:I + "s011-hemalurgy-ravages-body-soul-01", k:"Ein großer Erfolg in beiden Ären", auf:"Hämalurgie spielt eine große Rolle, und Wissen darüber zu erlangen ist in beiden Ären ein bedeutender Erfolg. Sofern nicht anders angegeben, gelten die Regeln zu hämalurgischen Stacheln aus Kapitel 8 des Mistborn Handbook. Stachel zu nutzen und Hämalurgie zu verstehen, erfordert ein abgeschlossenes Ziel für die Spezialisten-Expertise Hemalurgist. Beachte für deinen Umgang damit den Sicherheitsleitfaden in Kapitel 13 (vor allem „Gewalt, Blut und Horror“)."},
    {t:"tbl", w:1, h:"Hämalurgische Schriften", head:["Kapitel","Fund"], rows:[
      ["1","Vadileks eigene Aufzeichnungen in einem versteckten Safe im Geheimen Schmelztiegel."],
      ["2","Die Gruppe kann mit Guiverres Aufzeichnungen entkommen."],
      ["3","Nach dem Sieg über Duvall finden die SC seine Aufzeichnungen."],
      ["5","Die erbeutete Kiste enthält die Aufzeichnungen der Ära-1-Gruppe."],
      ["6","Keine Aufzeichnungen, doch wer das anatomische Diagramm in „Einführung“ sieht, kann sein Ziel sofort voranbringen."],
      ["7","Bayrons „Mörderischer Handel“ enthält seine Aufzeichnungen."]]},
    {t:"h4", x:"Hämalurgie erforschen"},
    "In der Downtime kann ein SC sieben Tage eine hämalurgische Schrift studieren und eine Lore- oder Medicine-Probe gegen SG 15 ablegen. Bei Erfolg versteht er sie und bringt ein Ziel „Hämalurgie erforschen“ voran; bei Misserfolg nicht, erhält aber beim nächsten Studium derselben Schrift einen Vorteil.",
    {t:"dl", x:[
      ["Ära 1","Das Ziel lässt sich nur einmal je Schrift voranbringen."],
      ["Ära 2","Die SC finden die Aufzeichnungen der Ära-1-Gruppe. Nach erfolgreichem Studium markiert jeder Ära-2-SC so viele Meilensteine, wie die Ära-1-SC am Ende hatten. Hat ein Ära-1-SC das Ziel erreicht, kann ein Ära-2-SC nach sieben Tagen erfolgreichen Studiums alle übrigen Meilensteine markieren und das Ziel abschließen. Bayrons Aufzeichnungen (Kapitel 7) reichen dafür ebenfalls."],
      ["Expertise","Wer das Ziel abschließt, erhält die Spezialisten-Expertise Hemalurgist; meist geschieht das in der Downtime von Kapitel 4."]
    ]},
    {t:"haken", h:"Geheimnisse der Stachel", x:[
      ["Erster Meilenstein","Das Aufstiegsritual braucht zwei Arten von Stacheln: den Ewigkeitsstachel und ein Gitterwerk von Stacheln wie bei einem Inquisitor."],
      ["Zweiter Meilenstein","Der Ewigkeitsstachel enthält gewaltige Mengen Energie. Eine Verwendung ist das Aufstiegsritual – aber taugt er auch für etwas anderes?"],
      ["Dritter Meilenstein","Das Ritual scheint einen mathematischen Widerspruch oder Fehler zu enthalten, den Vadilek nicht lösen konnte. Vermutlich ist das Wesen im Labor deshalb kein Mensch mehr."]
    ]}
  ]},
  { id: "nebaal", t: "NeBaal leiten", p: 9, ico: G + "ico-l-nebaal", b: [
    "In Ära 1 ist NeBaal als Enge verkleidet. NeBaal soll eine fehlerhafte, aber letztlich sympathische Figur sein; dass die Gruppe die wahre Identität entdeckt, belohnt aufmerksame Spieler. Spätestens am Ende von Kapitel 4 wird sie enthüllt, doch werden die Spieler misstrauisch, kann das Geständnis früher kommen.",
    {t:"h4", x:"Hinweise streuen"},
    "NeBaal ist ein geübter Imitator mit jahrhundertelanger Vertragserfahrung, hat Enge jahrelang beobachtet und kennt durch Vadileks Auftrag sogar die Gruppe und ihre Vorgeschichten. Die Fassade hat kaum Risse – doch Enthüllungen machen mehr Spaß, wenn die Spieler rätseln:",
    {t:"dl", x:[
      ["Überraschendes Überleben","Die meisten NSC halten Enge für tot; Delina sah sie sterben. NeBaal behauptet, Delina habe Enge mit dem Ewigkeitsstachel schwer verletzt, Vadilek habe den Todesstoß verhindert, und „Enge“ sei mit ihrem typischen Manöver „Knapp vernebelt“ entkommen."],
      ["Fehlende Allomantie","Kandra können keine Allomantie nutzen. Enge meidet Aufträge, bei denen sie die Raucherin sein müsste. Darauf angesprochen, gesteht sie, ihre Metallreserven nicht zu spüren – vielleicht habe der Stachel ihre Allomantie geraubt."],
      ["Zurückgezogen","NeBaal bleibt in Kapitel 2 auf dem Kanalboot und meidet die Vergoldeten Wenigen stets. Enge hat Grund, sich bedeckt zu halten, behauptet aber auch, sich seit der Verletzung schwach und unkonzentriert zu fühlen."],
      ["Vergessene Geheimnisse","NeBaal kennt manche Geheimnisse nicht, die nur Enge kannte, und schiebt die Lücken auf die Verletzung."]
    ]},
    "Hat ein SC Grund zum Misstrauen, legt er eine Insight-Probe gegen NeBaal ab: SG 25 in Kapitel 1, 24 in Kapitel 2, 22 in Kapitel 3, 20 in Kapitel 4. Bei Misserfolg wirkt Enge ehrlich, doch der SC spürt, dass sie Trauer und Angst verbirgt. Bei Erfolg merkt er, dass sie nicht alles erzählt, und findet vielleicht einen weiteren Hinweis; bohrt er weiter, siehe „Reinen Tisch machen“.",
    {t:"h4", x:"Spuren"},
    {t:"dl", x:[
      ["Kapitel 2","Unter Enges Sachen liegen Notizen, was mit dem Ewigkeitsstachel geschehen soll, mit zwanghaft wiederholten Fragen, was „sie“ gewollt hätte. Gefragt, behauptet Enge, „sie“ sei ihre Mutter."],
      ["Kapitel 3","Enge plant das Gewölbe lange bevor die SC zu Kandor Construction gehen: In ihrem Quartier liegen Notizen zur Beschaffung von Material – sie will den Stachel allein schützen, lange bevor sie der Gruppe davon erzählt."],
      ["Kapitel 4","In der Downtime zu Beginn erstellt Enge den Großteil der Vergoldeten Karte. Man kann sie beim Treffen mit Cadme wegen der Maske beobachten oder wie sie die Einheitsmedaille bei einem vertrauten NSC bei Kandor abholt; die Gegenstände lassen sich auch in ihren Sachen finden. Nach der Planungsbesprechung sucht sie eine Mauerpassage oder trifft Vorkehrungen für die Kartenteile in Tresting. Wird NeBaal mit diesen Spuren konfrontiert, gesteht es sofort."]
    ]},
    {t:"h4", x:"Reinen Tisch machen"},
    "Akzeptieren die Spieler NeBaals Ausflüchte nicht oder werfen ihm direkt vor, „nicht Enge“ zu sein, gesteht NeBaal. Lies dafür die Szene „NeBaals Geständnis“ am Ende von Kapitel 4 und nimm, was zur bisherigen Geschichte passt. Hat NeBaal eine Bindung zu den SC, betone seine Trauer über die vermeintlich nötige Lüge und die Erleichterung, Freunden – oder Familie – gegenüber ehrlich zu sein. Sonst betone die gemeinsame Zuneigung zu Enge und das gemeinsame Ziel, die Vergoldeten Wenigen zu besiegen. Danach begleitet NeBaal die SC als Gefährte (Kapitel 8 des Handbook), meidet die Vergoldeten Wenigen aber weiter.",
    {t:"box", h:"Gebrochenes Vertrauen", b:["Wollen die SC nicht mit NeBaal zusammenarbeiten, bittet es um eine Chance, ihr Vertrauen zu verdienen, und bietet an, ihnen und ihren Zielen zu dienen. Zutiefst zerrissen, bietet es als letztes Mittel sogar einen Vertrag an."]}
  ]},
  { id: "hintergrund", t: "Hintergrund", p: 10, ico: G + "ico-l-hintergrund", b: [
    "Die Kampagne folgt zwei Heldengruppen, getrennt durch dreihundert Jahre. Beide haben mit einem mächtigen hämalurgischen Artefakt zu tun, dem Ewigkeitsstachel, und stellen sich einem adligen, suprematistischen Geheimbund entgegen, der ihn für sich nutzen will. Lies vor Kapitel 1 die Beschreibung des Ewigkeitsstachels in Anhang C und diese Übersicht und halte dann eine Session Zero mit den Verbindungsfragen aus „Charaktere erschaffen“ ab.",
    {t:"h4", x:"Vadilek und die Vergoldeten Wenigen"},
    "Im Letzten Reich war ein wenig bekannter Obligator namens Vadilek Elariel besessen von einer ketzerischen Utopie ohne Obersten Herrscher, Inquisitoren und Koloss, allein vom Adel regiert. Statt selbst zu herrschen, wollte er der „Vater“ des nächsten Herrschers Scadrials werden und bildete eine Gruppe junger Adliger rücksichtslos aus: die Vergoldeten Wenigen. Zu ihnen gehörten Delina Tekiel, Shan Elariel, Idren Seeris, Triss Urbain, Yestal Haught und Engeanthe Elariel, Vadileks Nichte.",
    "Vadilek drängte Engeanthe, den Kanton der Inquisition zu unterwandern. Sie weigerte sich und wandte sich von ihm und den Wenigen ab, also tat er es selbst und wurde schließlich Stahlinquisitor. Er erfuhr von einem geheimen Metall – Nicrosil – und theoretischen hämalurgischen Methoden und träumte vom Ewigkeitsstachel: einem so stark investierten Stachel, dass er einen seiner Schützlinge zur Gottheit erheben könnte. In Urteau richtete er ein geheimes Labor ein und schürte den Wettstreit seiner Schüler darum, wer der Göttlichkeit würdig sei.",
    "Als der Oberste Herrscher fiel, handelte Vadilek. Er erbeutete hämalurgische Schriften und begann den Stachel herzustellen. Dafür musste er gewaltige Mengen Investitur rauben: Er sperrte über tausend Skaa aus Urteau ein und folterte sie. Metallgeborene Adlige unter den Wenigen ermutigte er, sich für ermächtigte Stachel zu opfern. Zuletzt wollte er sich selbst opfern und seine Inquisitorstachel „spenden“, um das Gitterwerk für den Aufstieg seines Auserwählten zu vollenden.",
    "Vadilek spürte Ruins Einfluss und wurde zunehmend paranoid. Statt seiner Lieblingsschülerin, der begabten und skrupellosen Delina Tekiel, wollte er Engeanthe erheben, die ihn „edel“ abgewiesen hatte. Und er schloss einen Vertrag mit NeBaal, dem Kandra des Hauses Elariel: Sollte bei Enges Aufstieg etwas schiefgehen, sollte NeBaal einen würdigen Erben für den Stachel finden. Das Abenteuer beginnt am Tag des Rituals – das nicht wie geplant verläuft und den Ewigkeitsstachel bald in die Hände der Ära-1-SC bringt.",
    {t:"h4", x:"Dreihundert Jahre später"},
    "Dank der Ära-1-SC liegt der Ewigkeitsstachel in einem Gewölbe; NeBaal hat seinen Ort in einer Reihe von Artefakten verschlüsselt, der Vergoldeten Karte, und deren Teile verstreut. Drei Jahrhunderte später ist die Legende vergessen – außer bei den Vergoldeten Wenigen, die den Stachel zurückwollen, und den Wächtern, einer von den Ära-1-SC inspirierten Organisation, die ihn schützt.",
    "Die Wenigen haben ihr lückenhaftes Wissen über Hämalurgie und Vadileks Gitterwerk als „Familienstachel“ weitergegeben und neue geschaffen; sie werden geheim in ihren Adelslinien vererbt. Zu Beginn von Kapitel 5 führen drei adlige Wunderkinder die neue Generation an, das Vergoldete Trio. Sie haben die Vergoldete Karte entdeckt und stehen kurz davor, den Stachel zu finden – bis die Ära-2-SC über ihre Pläne stolpern."
  ]},
  { id: "ablauf", t: "Ablauf", p: 11, ico: G + "ico-l-ablauf", b: [
    {t:"ablauf", bg:I + "s014-ganzseitig-adventure-flowchart-01", r:R, x:[
      {era:1, i:2, k:1, s:"1", n:"Echos der Verlorenen", b:"Bei der Rettung ihrer entführten Bandenchefin Enge entdecken die SC eine versteckte Basis der Vergoldeten Wenigen in Urteau. In den Trümmern eines blutigen Umsturzes finden sie ein mächtiges, aus Gräueln geschaffenes Artefakt: den Ewigkeitsstachel."},
      {era:1, i:3, k:2, s:"2", n:"Hinter vergoldeten Masken", b:"Die SC besuchen einen geheimen Ball in Fellise. Nach Tanz und Romantik wird die Intrige tödlich: Sie müssen vom Gastgeber mehr über den Stachel erfahren und vor Delina Tekiel fliehen, der neuen Anführerin der Wenigen. Die Belagerung Luthadels beginnt."},
      {era:1, i:4, k:3, s:"3–4", n:"Die Vielen und die Wenigen", b:"Die Gruppe will den Stachel in einem verborgenen Tunnelsystem sichern. Bei Kandor Construction decken sie den Verrat eines Aufwiegler der Wenigen auf, schlichten einen Arbeitskampf und gewinnen neue Verbündete."},
      {era:1, i:5, k:4, s:"5–6", n:"Das Gewölbe der Ewigkeit", b:"Die SC sammeln Verbündete und stehlen Material für ein befestigtes Gewölbe. Delina stellt sie zum letzten Kampf, und Enge entpuppt sich als der Kandra NeBaal. Bei Tagesanbruch über der Schlacht um Luthadel bittet NeBaal um einen letzten tödlichen Auftrag, damit der Ort des Gewölbes erhalten bleibt."},
      {era:2, i:6, k:5, s:"3", n:"Motoren und Spionage", b:"Dreihundert Jahre später gerät die Ära-2-Gruppe bei einem Motorwagenrennen mit dem Vergoldeten Trio aneinander – Teil eines Raubzugs im Nationalarchiv. Die SC stehlen eine Kiste mit einem Gründerschlüssel und dem ersten Teil der Vergoldeten Karte."},
      {era:2, i:7, k:6, s:"4", n:"Gier einer hungrigen Seele", b:"Das Trio sprengt das Versteck der Gruppe. An der Universität von Elendel unterwandern die SC das Aufnahmeritual einer Elite-Verbindung, die Mitternachtsprüfungen, und decken die heutigen Vergoldeten Wenigen auf. Sie duellieren sich mit Kwylliam und befreien NeBaal."},
      {era:2, i:8, k:7, s:"5", n:"Den Amboss schlagen", b:"Für das zweite Kartenteil geht es in die Roughs. Die SC treffen einen Wächter, verhandeln mit einer Gesetzlosen und stellen Bayron."},
      {era:2, i:9, k:8, s:"6–7", n:"Tödliche Mode", b:"Zurück in Luthadel wird das letzte Kartenteil beim Elariel-Frühlingssalon versteigert. Die SC schleichen sich als Models ein, doch Lysarra stellt eine tödliche Falle. Sie bekommen das Kartenteil, aber das Trio entführt Professor Wilko und ist nun einen Schritt voraus."},
      {era:2, i:10, k:9, s:"8–9", n:"Alles endet in Luthadel", b:"Ein Wettlauf mit dem Trio nach Alt-Luthadel: durch das von den Ära-1-SC entworfene Gewölbe, um das Aufstiegsritual zu unterbrechen. In den Ruinen der Vergangenheit müssen die SC eine hämalurgische Monstrosität besiegen."}
    ]}
  ]},
  { id: "delina", t: "Delina Tekiel {ERA1}", p: 12, ico: G + "ico-l-delina", b: [
    {t:"figur", lage:"p", img:I + "s015-introduction-delina-tekiel-01", k:"Hauptgegnerin in Ära 1 · Nebelgeborene", auf:"Delina Tekiel (sie) ist eine mächtige Nebelgeborene und die Hauptgegnerin von Ära 1. Selbstbewusst und getrieben, wird sie nach Vadileks Tod die eigentliche Anführerin der Vergoldeten Wenigen.",
      f:[["Wesen","Direkt, zornig, ehrgeizig"],["Ziel","Herausfinden, was mit Enge geschah, den Ewigkeitsstachel zurückholen und der neue Oberste Herrscher werden"],["Aussprache","deh-LEE-nah TEE-kee-ehl"]],
      x:[{n:"Aussehen", b:"Eine imposante Adlige mit kühnen, ausdrucksstarken Zügen und kompaktem, muskulösem Körperbau. Eine lange Narbe auf der linken Wange stammt von einem Kampf mit Shan Elariel. Schwarze, zweckmäßig geflochtene Zöpfe, gut gearbeitete, praktische Kleidung."},
        {n:"Vorgeschichte", b:"Als jüngere Cousine ersten Grades des Oberhaupts von Haus Tekiel ist sie hochrangig, aber nicht in der Erbfolge. Sie gehörte zu Vadileks ergebensten Schülern und rang mit Shan Elariel um seine Gunst. Zu Enge, die sie nicht als Rivalin sah, hatte sie eine enge Bindung; warum Enge die Wenigen verließ, erfuhr sie nie – nur dass sie sich nicht verabschiedete. Als Haus Tekiel Luthadel verließ, fiel der Großteil ihrer Familie Attentätern des Hauses Hasting zum Opfer. Vadilek überredete sie, sich herauszuhalten, und sie fühlt sich noch immer schuldig. Nach Shans Ermordung hielt sie sich für die Trägerin des Stachels."},
        {n:"Darstellung", b:"Eine unerbittliche Frau, geprägt von Privileg und Druck. Sie trainiert diszipliniert, stellt sich Hindernissen frontal und traut sich jede Herausforderung zu. Der Verlust ihrer Familie hat ihren Ehrgeiz noch gesteigert; voller Schmerz und Wut über den verlorenen „rechtmäßigen“ Aufstieg bricht sie alle Brücken ab. Im Gespräch knapp, drohend und humorlos."},
        {n:"Der Umsturz", b:"Trotz aller Opfer übergeht Vadilek sie und wählt Enge. Rasend vor Zorn führt Delina beim Aufstiegsritual einen blutigen Umsturz an und tötet Enge, die sie für eine Überläuferin und Vadileks unwürdige Spielfigur hält. Nun will sie um jeden Preis den Stachel von der Gruppe zurück, ihr Anrecht auf Göttlichkeit einfordern und „Enges“ wahre Identität enthüllen."}]}
  ]},
  { id: "enge", t: "Engeanthe Elariel {ERA1}", p: 12, ico: G + "ico-l-enge", b: [
    {t:"figur", lage:"p", img:I + "s015-introduction-engeanthe-enge-elariel-01", k:"Bandenchefin der Ära-1-Gruppe · Raucherin", auf:"Engeanthe „Enge“ Elariel (sie) ist eine Kupfer-Nebeling (Raucherin), Chefin der Schmugglerbande der Gruppe und eine gute Freundin der Ära-1-SC. Heimlich wird sie im ersten Kapitel durch den Kandra NeBaal ersetzt.",
      f:[["Wesen","Derb, bestärkend, loyal"],["Ziel","Fern ihrer Familie erfolgreich sein"],["Aussprache","ENG-uh oder ENG-uh-anth-uh"]],
      x:[{n:"Aussehen", b:"Eine Frau mit kurzem kastanienrotem Bob, dichten Augenbrauen, hell rötlich-brauner Haut und geselligem Grinsen. Außerhalb von Aufträgen trägt sie weite, bequeme Kleider, einen warmen Mantel und feste Stiefel."},
        {n:"Vorgeschichte", b:"Früh verwaist, wurde sie Mündel ihres Onkels Vadilek. Als Raucherin machte sie sich unentbehrlich, indem sie die Taten der Wenigen mit „nützlicheren“ Kräften verbarg; ihre Geistesgegenwart rettete Delina oft das Leben. Vadilek ließ sie spüren, dass sie Nebelgeborenen unterlegen sei, und verlangte, dass sie ihre Kraft meistert und zugleich adlige Weiblichkeit verkörpert. Als er sich der Hämalurgie zuwandte und sie das Stahlministerium unterwandern sollte, legte sie ihren Titel ab und floh. Nach harten Jahren baute sie eine kleine Skaa-Schmugglerbande auf, mit einem (gestohlenen) adligen Vergnügungsboot als Schmuggelschiff."},
        {n:"Darstellung", b:"Sie hat adlige Schicklichkeit abgelegt, ist zutiefst gegen Adel und Hierarchie und genießt es, laut und derb zu sein. Ihre Bande ist ihre Familie, und sie findet für jeden einen Platz. Sie ist geschickt mit den Händen, näht der Bande Kleidung oder baut das Kanalboot um."}]}
  ]},
  { id: "nebaal-figur", t: "NeBaal", p: 13, ico: G + "ico-l-nebaal-figur", b: [
    {t:"figur", lage:"f", kl:1, img:I + "s016-introduction-nebaal-era-2-01", k:"Kandra der sechsten Generation · beide Ären", auf:"NeBaal (they) verbündet sich in beiden Ären mit den SC. Es würde alles opfern, um Vadileks Vermächtnis – den Ewigkeitsstachel – zu schützen, und bittet die SC schließlich um dieselbe Hingabe.",
      f:[["Aussprache","nee-BAHL"]],
      x:[{n:"In Ära 1", b:"NeBaal diente den Elariels über zwei Jahrhunderte, bevor Vadilek sein Hauptvertragspartner wurde, und hatte immer eine Schwäche für Enge, die Vadilek zu sehr antrieb. Vor dem Ritual musste NeBaal per Vertrag zusagen, Vadileks Willen auszuführen, falls er falle: den Stachel nehmen, schützen und an einen würdigen adligen Erben weitergeben. Schon Monate vor Kapitel 1 bespitzelte NeBaal die Gruppe. Am Ende von Kapitel 4 nehmen die Wenigen NeBaal gefangen und sperren es in eine auffällige silbrige Urne."},
        {n:"In Ära 2", b:"Die Wenigen sind inzwischen als Elite-Verbindung (Orden der Tausend Augen) an der Universität von Elendel verankert, und NeBaals jährliches Verhör gehört zum Aufnahmeritual. Mit seiner Blessing of Presence blieb es drei Jahrhunderte bei Verstand und verriet den Ort nie; nur das Trio entlockte ihm genug, um die Suche nach der Karte zu beginnen. Befreien die SC es in Kapitel 6, hat es dreihundert Jahre Geschichte verpasst. Es will die Wenigen besiegt sehen, vor allem um ohne Angst weiterzuleben."},
        {n:"Darstellung in Ära 1", b:"Engagiert, verschwiegen, hoffnungsvoll. Ziel: Vadileks Vermächtnis schützen, Gemeinschaft finden. Als Enge verkleidet braucht es die Gruppe zum Schutz des Stachels, hält die Tarnung aufrecht und gewinnt die SC langsam für sich."},
        {n:"Darstellung in Ära 2", b:"Misstrauisch, neugierig, morbide. Ziel: die Wenigen aufhalten und wieder vertrauen lernen. Es bevorzugt männliche Körper, wechselt oft, kehrt aber gern zu den Knochen zurück, die ihm die SC in Kapitel 6 brachten. Es braucht die SC für die Karte, meidet aber das Thema Gefangenschaft und die Wenigen. Hungrig erkundet es Elendel; Versprechen fürchtet es als neuen Käfig, sehnt sich aber nach Menschen, denen es trauen kann."}]}
  ]},
  { id: "bayron", t: "Bayron Conrad {ERA2}", p: 14, ico: G + "ico-l-bayron", b: [
    {t:"figur", lage:"p", img:I + "s017-introduction-bayron-conrad-01", k:"Vergoldetes Trio · Erfinder", auf:"Bayron Conrad (er) ist Unternehmer, Erfinder und einer aus dem Vergoldeten Trio, den Hauptgegnern von Ära 2. Zwei hämalurgische Stahlstachel in seinem Rumpf geben ihm Weißblech-Allomantie (Weißblecharm) und Stahl-Allomantie (Münzwerfer).",
      f:[["Wesen","Unbeholfen, entschlossen, unsicher"],["Ziel","Ansehen in der feinen Gesellschaft"],["Aussprache","BAY-ron KON-rad"]],
      x:[{n:"Aussehen", b:"Ein jungenhafter Mann Mitte zwanzig mit intensiven, weit auseinanderstehenden Augen, rehbrauner Haut und mittig gescheiteltem dunkelblondem Haar; bequemes, hochgekrempeltes Hemd und zweckmäßige Hosen."},
        {n:"Vorgeschichte", b:"Sein Vater Sterling Conrad baute in den nördlichen Roughs ein Ölimperium auf. Bayron verbrachte seine Jugend in Adelsinternaten in New Seran, wo er als unbeholfener Nicht-Metallgeborener aus geringerem Haus verspottet wurde, aber Talent zum Ingenieur zeigte. Seine erste Erfindung, eine effizientere Ölpumpe, tötete bei einem Unfall sechs Arbeiter; Sterling stoppte das Projekt. Aus Scham und dem Bruch mit dem Vater wurde die Überzeugung, dass jeder lohnende Fortschritt einen schrecklichen Preis hat. An der Universität von Elendel fand er Vadileks Schriften, entdeckte den Orden der Tausend Augen, freundete sich mit Lysarra und Kwylliam an und lernte die Hämalurgie kennen. Er brach das Studium ab und gründete Conrad Industries, heute Hersteller von Waffen, Panzerfahrzeugen und Fernmeldetechnik. Er gilt als Wunderkind, Erfinder und Vordenker Elendels."},
        {n:"Darstellung", b:"Scharfer Verstand, kurze Zündschnur, besessen von Selbstoptimierung. Seine Erfolge geben ihm ein tiefes Anspruchsdenken und Überlegenheitsgefühl. Er giert nach Respekt und Anerkennung, ist aber schnell frustriert von „unlogischen“ Menschen und Systemen und wirkt taktlos. Demütigung meidet er um jeden Preis; bedroht, stellt er sich stur und eskaliert."}]}
  ]},
  { id: "kwylliam", t: "Kwylliam Elariel {ERA2}", p: 14, ico: G + "ico-l-kwylliam", b: [
    {t:"figur", lage:"p", img:I + "s017-introduction-kwylliams-story-01", k:"Vergoldetes Trio · Twinborn", auf:"Kwylliam Elariel (er) gehört zur superreichen Adelselite Elendels und zum Vergoldeten Trio. Als Twinborn besitzt er Zink-Allomantie (Aufwiegler) und Duralumin-Feruchemie (Connector), dazu Chrom-Feruchemie (Spinner) durch einen familiären Bendalloy-Stachel.",
      f:[["Wesen","Provokant, blasiert, ausschweifend"],["Ziel","Im Mittelpunkt stehen und dafür sorgen, dass es spannend bleibt"],["Aussprache","KWIL-ee-um eh-LAIR-ee-al"]],
      x:[{n:"Aussehen", b:"Ein schlaksiger Adliger Mitte zwanzig mit markanten Wangenknochen, goldbrauner Haut und zerzaustem umbrafarbenem Haar; extravagante Mode und ein ständig belustigter Gesichtsausdruck."},
        {n:"Vorgeschichte", b:"Der Älteste von vier Geschwistern genoss erstklassige Erziehung und Bildung, die er weitgehend verschwendete. Als Erbe aufgenommen, widmete er sich an der Universität vor allem Ausschweifung, Müßiggang und kleinen Vergehen; seine Familie holte ihn jeweils heraus. Bayron und Lysarra fand er interessant, ermutigte ihre drastischen Maßnahmen, in den Orden der Tausend Augen zu kommen, und sicherte ihre Aufnahme als Lieblingsprojekt. Aus einer Laune kaufte er einen Flugblattverlag und entdeckte sein Talent für reißerischen „Journalismus“; heute führt er mehrere Blätter, allen voran „The Truth in Elendel“."},
        {n:"Darstellung", b:"Er lebt völlig ohne Rechenschaft und sagt und tut, was ihm gefällt. Er provoziert gern, auch Verbündete, und bleibt fast immer sarkastisch oder gleichgültig. Ihn reizen überdrehte, intensive Persönlichkeiten, Langeweile verabscheut er. Jede Aufmerksamkeit ist gute Aufmerksamkeit."}]}
  ]},
  { id: "lysarra", t: "Lysarra Tekiel {ERA2}", p: 15, ico: G + "ico-l-lysarra", b: [
    {t:"figur", lage:"p", img:I + "s018-introduction-professor-azmine-wilko-02", k:"Vergoldetes Trio · Ferring", auf:"Lysarra Tekiel (sie) ist eine brillante, berechnende Erbin und gehört zum Vergoldeten Trio. Sie ist Ferring mit Zink-Feruchemie (Sparker) und besitzt Messing-Allomantie (Besänftiger) durch einen familiären Bronzestachel.",
      f:[["Wesen","Gefasst, berechnend, scharfsinnig"],["Ziel","Den Rang des Hauses Tekiel wiederherstellen"],["Aussprache","lye-SAR-uh TEE-kee-ehl"]],
      x:[{n:"Aussehen", b:"Eine kantige Frau Mitte zwanzig mit durchdringendem Blick, elegant seitlich gelegten dunklen Locken und porzellanhaften, messerscharfen Zügen; zurückhaltende, exquisit geschneiderte Kleidung."},
        {n:"Vorgeschichte", b:"In Rang, aber ohne Privilegien geboren, wuchs sie in Elendel als Erbin des traditionsreichen Namens Tekiel auf, der sich auf die Ascendant Warrior zurückführt. Als ihr Onkel Augustin die Familie durch Korruption und Misswirtschaft ruinierte, übernahm sie die Zügel, um das Haus zu altem Glanz zu führen. Als Frau und mittleres Kind einer aggressiven Familie wurde sie unterschätzt und lernte früh: Macht erlangt man durch geduldige Pläne, durch Schmeicheln bei mächtigen Männern und durch verborgene Skrupellosigkeit. An der Universität erkannten Bayron und Kwylliam die Strippenzieherin hinter der Freundlichkeit. Sie knüpfte Verbindungen zur Verbrecherfamilie Morgenthax und polierte zugleich den Ruf der Familie mit der Stiftung „Young Ascendants“ (siehe „Lysarras langer Plan“, Kapitel 8)."},
        {n:"Darstellung", b:"Meist die Klügste im Raum, setzt sie ihre Ideen durch, indem andere sie für eigene halten. Nach außen großzügig, charmant und geduldig, ist sie es innerlich leid, Männer mit dicken Brieftaschen und kleinem Verstand zu umgarnen. Sie mag ihre Partnerin Captain Eliane Vorn sehr, ist letztlich aber nur sich selbst treu und tut alles für den Erfolg."}]}
  ]},
  { id: "wilko", t: "Professor Azmine Wilko {ERA2}", p: 15, ico: G + "ico-l-wilko", b: [
    {t:"figur", lage:"p", img:I + "s018-introduction-professor-azmine-wilko-01", k:"Verbündete der Ära-2-Gruppe · Wächterin", auf:"Professor Azmine Wilko (sie) lehrt an der Universität von Elendel, ist jüngeres Mitglied der geheimen Wächter und steht den SC in ganz Ära 2 treu zur Seite.",
      f:[["Wesen","Respektvoll, geschichtsbewusst, gewissenhaft"],["Ziel","Mit Wissen über die Vergangenheit die Zukunft verbessern"],["Aussprache","AZ-meen WILL-koh"]],
      x:[{n:"Aussehen", b:"Eine Koloss-blütige Frau mit blaugrauer Haut, weicher Kieferlinie und hochgesteckten Wellen; Professorinnenkleidung mit Tweedanzug und umgebauter Ledermappe."},
        {n:"Vorgeschichte", b:"Die Wilkos sind ein Koloss-blütiger Bergbauclan; ihre Kernfamilie zog aus den nördlichen Roughs nach Elendel. Als Jugendliche lebte Azmine vier prägende Jahre bei Cousins in den Roughs und stand ihrer Cousine Elanda und deren Freund Merid nahe. Elanda blieb dort und wurde „der Amboss“ (Kapitel 7) – davon weiß Wilko nichts. Sie studierte in Elendel Geschichte, gleichzeitig mit Bayron, Lysarra und Kwylliam, schloss mit Auszeichnung ab und wurde eine der wenigen Frauen und die erste Koloss-blütige Professorin dort. Mit Merids Hilfe trat sie vor Kurzem den Wächtern bei. Sie wohnt in den Clan Estates am Tekiel Tower nahe ihrer Familie, die ihre Laufbahn unterstützt, auch wenn sie über Bergbaupolitik streiten."},
        {n:"Darstellung", b:"„Man muss aus der Geschichte lernen“ – das nimmt sie wörtlich, begründet Meinungen mit historischen Beispielen und zitiert berühmte Gestalten. Sie möchte die Erlebnisse der SC für künftige Historiker festhalten, in einem riesigen farbcodierten Notizbuch, das sie scherzhaft ihren Kupfermind nennt. Als einzige Koloss-blütige Professorin wird sie oft als Kuriosität abgetan; Kleidung und Titel trägt sie wie eine Rüstung und meidet Konflikte. Trotz ihrer Mitgliedschaft im Geheimbund lügt sie miserabel."}]}
  ]},
  { id: "nebenfiguren", t: "Nebenfiguren", p: 16, ico: G + "ico-l-nebenfiguren", b: [
    "Weitere benannte Figuren in alphabetischer Reihenfolge; bei mehreren Auftritten steht das Kapitel des ersten.",
    {t:"tbl", w:1, head:["Name","Kap.","Beschreibung"], rows:[
      ["Aime (sie)","1","Flüchtling aus Urteau, von Vadilek gefangen."],
      ["Amaranta (sie)","4","Lord Ventures oberste Kräuterkundige, arbeitet heimlich gegen ihn."],
      ["Anastas Elariel (er)","2","Romantischer, poetischer Adliger, in Cadme verliebt, ringt mit den Erwartungen an ihn."],
      ["Archivist Wynn (they)","5","Wilkos Kontakt im Nationalarchiv, Mitglied der Wächter."],
      ["Ashweather Cett (er)","4","Der abstoßende, taktische Adlige aus Fadrex, der nach Elends Thron greift."],
      ["Bezryl (sie)","3","Angesehene, würdevolle Terris-Bewahrerin mit Baukenntnissen, vermittelt in Kandors Arbeitskampf."],
      ["Boots (er)","6","Barmann im Drunken Spur, kann dem Neuling ein neues Versteck verschaffen."],
      ["Cadme (sie)","2","Enges glanzvolle Freundin und Vermittlerin des Urteau-Auftrags, in Anastas verliebt, Alter Ego „Sarafine Causana“."],
      ["Captain Demoux (er)","3","Gläubiger Anhänger des Überlebenden, Elends Hauptmann der Wache, überwacht die Verhandlungen bei Kandor."],
      ["Captain Eliane Vorn (sie)","5","Unerschütterliche Ex-Konstablerin der Familie Morgenthax, arbeitet für Lysarra und ist mit ihr liiert."],
      ["Captain Junkson (sie)","6","Ehemalige Kollegin und Freundin des Gesetzeshüters."],
      ["Caridus Buvidas (er)","1","Leichtsinniges Mitglied der Wenigen, Sillas Zwillingsbruder."],
      ["Cynwise (they)","1","Die bissige, mutige jugendliche Anführerin der gefangenen Skaa aus Urteau."],
      ["Daryl Kant (er)","7","Merids eifriger Deputy, ermittelt vielleicht mit dem Beamten gegen den Amboss."],
      ["Derruk (er)","7","Abergläubischer Hausmeister der Kirche des Überlebenden in Weathering, Ex-Ironbrand."],
      ["Dindrop (er)","6","Junger Abenteurer im Silver Voyager, kann dem Entdecker ein neues Versteck verschaffen."],
      ["Duvall Haught (er)","2","Skrupelloser Amateur-Hämalurg der Wenigen, will Delinas Gunst durch Chaos unter Luthadels Arbeitern gewinnen."],
      ["Edgard „Breeze“ Ladrian (er)","3","Messing-Nebeling aus Elends engstem Kreis."],
      ["Elanda „der Amboss“ Wilko (sie)","7","Die gefürchtete Koloss-Anführerin der Ironbrands, Wilkos Cousine."],
      ["Fadwal (er)","3","Bezryls vermisster Bruder, ein Haushofmeister."],
      ["Fan (they)","6","Rätselhafte Pathianerin, Hausmeisterin der Universität."],
      ["Garisel Daring (er)","6","Buchhalter bei Call and Son and Daughters Accounting and Estate."],
      ["Granny Hilde (sie)","4","Gewiefte alte Frau, betreibt eine Mauerpassage nahe der Feste Venture."],
      ["Guiverre Seeris (er)","2","Umgänglicher Gastgeber des Balls in Fellise, Gelehrter und Intrigant; erwägt den Verrat an den Wenigen, weil sein Sohn Idren geopfert wurde."],
      ["Haltier Habren (er)","2","Versammlungsmitglied, das den Wenigen tief in der Tasche steckt."],
      ["Helina Dobs (sie)","7","Informantin von Conrad Industries."],
      ["Idren Seeris (er)","1","Opferte sich, um einen hämalurgischen Stachel zu stärken."],
      ["Ironeyes (er)","8","Harmonys Bote, ein Stahlinquisitor und die Verkörperung des Todes; manchen als Marsch bekannt."],
      ["Ismara Buvidas (sie)","8","Mitglied der Wenigen, Lady und Modeliebhaberin beim Frühlingssalon."],
      ["Jaja (sie)","7","Begabte Büchsenmacherin in der Last Round Armory."],
      ["Jedd (er)","4","Ehemaliger Kamerad des Veteranen, arbeitet nun für Lord Venture."],
      ["K. T. Quiven (sie)","6","Kecke Studentenjournalistin der University Voice, recherchiert über den Orden der Tausend Augen."],
      ["Kandor (er)","3","Inhaber von Kandor Construction, gerissener Skaa-Geschäftsmann, half beim Bau geheimer Ministeriumstunnel."],
      ["Kliss Gardre (sie)","2","Gerissene Klatschtante, bekannt auf den Bällen der Zentraldominanz."],
      ["Lady M (sie)","6","Gastgeberin im House of Wisteria, kann dem Gesetzeshüter ein neues Versteck verschaffen."],
      ["Legin (sie)","6","Inhaberin von Legin’s Lumber, kann dem Unternehmer ein neues Versteck verschaffen."],
      ["Madam Penfor (sie)","6","Hausmutter der Pashadon Hall an der Universität."],
      ["Madam Rielle (sie)","8","Stilvolle Inhaberin der Modelagentur Rielle Talent."],
      ["Marthis (er)","6","Nachfahre von Anastas, leichtgläubiger Student und Anwärter des Ordens."],
      ["Merid (er)","7","Gutmütiger Jugendfreund Wilkos, Wächter und Gesetzeshüter von Weathering."],
      ["Murn (er)","1","Feiger Hämalurg, half Vadilek beim Ewigkeitsstachel."],
      ["Olivora (sie)","6","Energische studentische Leiterin des Damen-Schießclubs der Universität."],
      ["Orlen (er)","8","Scharfsinniger Koloss-blütiger Inhaber und Chefschneider von Orlen’s Stitch."],
      ["Pella (sie)","1","Flüchtling aus Urteau, von Vadilek gefangen."],
      ["Percival Haught (er)","8","Lord der Wenigen, Gast beim Frühlingssalon."],
      ["Preece (sie)","3","Frustrierte Arbeiterin bei Kandor, kennt den Sträfling aus der Haft."],
      ["Professor Zhine (er)","6","Eintöniger Professor für Anatomie und metallgeborene Biologie."],
      ["Reshyn (they)","6","Dramaturg im Clarvonne’s Theater, kann dem Geschichtenerzähler ein neues Versteck verschaffen."],
      ["Roben (er)","1","Flüchtling aus Urteau, von Vadilek gefangen."],
      ["Rogier (er)","3","Betagter Vater eines toten Kandor-Arbeiters."],
      ["Saphee (sie)","2","Ehemalige Rekrutin des Veteranen, vergöttert ihn."],
      ["Silla Buvidas (sie)","1","Ungeduldiges Mitglied der Wenigen, Caridus’ Zwillingsschwester."],
      ["Taxus (er)","7","Gutaussehender Gitarrist im Dust and Draft Saloon."],
      ["Teddy (er)","8","Bedrohlicher kleiner Boss der Morgenthax, arbeitet für Lysarra."],
      ["Tiphiny (sie)","6","Anspruchsvolle, aber subtile Studentin und Anwärterin des Ordens."],
      ["Trellis Draam (sie)","5","Klatschsüchtige malwische Chocolatière der Elendeler Elite."],
      ["Triss Urbain (sie)","2","Mitglied der Wenigen, Freundin des verstorbenen Idren Seeris."],
      ["Trudine (sie)","6","Hilfsbereite Bibliothekarin der Universität."],
      ["Tuss (er)","1","Flüchtling aus Urteau, von Vadilek gefangen."],
      ["Uvina (sie)","8","Young-Ascendant-Assistentin von Madam Rielle."],
      ["Vadilek Elariel (er)","1","Obligator, später Inquisitor; schuf den Ewigkeitsstachel und gründete die Wenigen."],
      ["Vereta „Brickfist“ Wilko (sie)","7","Stolzes Mitglied des Koloss-Clans Wilko in Barrowcrest."],
      ["Yannen (er)","3","Reumütiger Arzt im Haught-Hospital, bittet den Beamten um Hilfe."],
      ["Yestal Haught (er)","2","Mitglied der Wenigen, Freund des verstorbenen Idren Seeris, Duvalls Bruder."],
      ["Ylvwa (sie)","6","Schikaniertes Terris-Hausmädchen im Verbindungshaus des Ordens."],
      ["Zane (er)","4","Straff Ventures bizarrer unehelicher, nebelgeborener Sohn."]
    ]}
  ]},
  { id: "aussprache", t: "Aussprache", p: 18, ico: G + "ico-l-aussprache", b: [
    "Englische Aussprache wichtiger Namen und Begriffe; die Figuren stehen bei „Nebenfiguren“ und den Hauptfiguren.",
    {t:"glos", sp:4, x:[
      ["Allomantie","AH-loh-man-see"],["Atium","AY-tee-uhm"],["Beldre","BEL-dree"],["Catacendre","kat-ah-SAWN-drah"],["Cazzi","KAZ-ee"],["Channerel","CHA-nerr-ehl"],["Cladence","KLAH-denss"],["Clarvonne","KLAR-vonn"],
      ["Cosmere","KOZ-meer"],["Dilisteni","dih-LISS-teh-nee"],["Elant Wager","EHL-end vehn-TCHUR"],["Elendel","EHL-en-dehl"],["Fadrex","FA-dreks"],["Fellise","feh-LEEZ"],["Feltrel","FEL-trell"],["Ferring","FAIR-ing"],
      ["Ferrochemie","feh-roo-KEH-mee"],["Galivan","GAL-ih-van"],["Hämalurgie","HEE-mah-lur-jee"],["Buvidas","BOO-vee-dass"],["Cett","SET"],["Conrad","CON-rad"],["Elariel","eh-LAIR-ee-al"],["Erikell","air-I-kel"],
      ["Hasting","HAY-sting"],["Haught","HOTT"],["Ladrian","LA-dree-an"],["Seeris","SEER-iss"],["Tekiel","TEE-kee-ehl"],["Kandra","KON-drah"],["Koloss","KOH-lawss"],["Krediksheim","KREH-dik SHAW"],
      ["Larsta","LAR-stuh"],["Lastrum","LAS-trum"],["Lestibournes","LEH-sti-boor-nehss"],["Luthadel","LOO-thah-dehl"],["Madion Ways","MA-dee-ehn WAYZ"],["Malwish","MAL-whish"],["Morgenthax","MOR-gen-thaks"],["Nelazan","NELL-uh-zan"],
      ["Pashadon","PASH-uh-don"],["Pathian","PATH-ee-an"],["Pledfellow","PLED-fell-oh"],["Sazed","SAY-zehd"],["Scadrial","SKA-dree-al"],["Shan Elariel","SHAN eh-LAIR-ee-al"],["Shelldry","SHEL-dreye"],["Skaa","SKAW"],
      ["Straff Venture","STRAF vehn-TCHUR"],["Survivorism","sur-VY-vur-ihz-em"],["Tarcsel","TARK-sell"],["Tathingdwen","ta-THING-dwehn"],["Terris","TAIR-iss"],["Tindwyl","TIN-dwill"],["Trelagism","TREHL-ah-jihz-em"],["Trellium","TREHL-ee-uhm"],
      ["Tresting","TRESS-ting"],["Urteau","UR-toh"],["Velstane","VEL-stayn"],["Vin","VIN"],["Yomen","YOH-men"],["Venture","vehn-TCHUR"]
    ]}
  ]}
  ]
});
})();
