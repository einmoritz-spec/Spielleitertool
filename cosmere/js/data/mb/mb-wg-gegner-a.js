(function(){
var I = "gal/mb-world-guide/full/", G = "gal/mb-world-guide/";
COS.kap("mb", { id: "gegner", buch: "mb-world-guide", en: "Adversaries", de: "Gegner und Module", p: 213, abschnitte: [
  { id: "uebersicht", t: "Übersicht", voll:1, b: [{t:"bestiarium", h:"Gegner Scadrials", en:"Adversaries"}]},
  { id: "einsetzen", t: "Gegner einsetzen", p: 213, ico: G + "ico-g8-einsetzen", b: [
    {t:"figur", lage:"q", img:I + "s215-ganzseitig-01", k:"Kapitel 8 · Gegner", auf:"Scadrial ist eine Bühne für Helden, die sich gegen die Reichen und Mächtigen erheben und Institutionen niederreißen, um etwas Besseres zu schaffen – während die Welt um sie zerfällt. Dieses Kapitel gibt der SL Werkzeuge, um Scadrials streitende Kräfte zu bevölkern: Schurken, die die Welt in den Ruin treiben wollen, aber auch Helden, die um ihr Leben und ihre Lieben kämpfen. Die Archetypen reichen von Dieben und Detektiven auf der Straße bis zu Nebelgeborenen und Hämalurgen mit außergewöhnlichen Investierten Künsten."},
    {t:"leute", x:[
      {n:"Gegner einsetzen", r:"Profil und Werteblock", b:"Jeder Gegner steht für einen Figurentyp, den du in Abenteuer einbauen kannst. Das Profil beschreibt zuerst, wer oder was er ist, um Ideen zu wecken und ihn in die Handlung einzufügen; am Ende steht sein Werteblock. Die optionalen Gegner-Module am Ende des Kapitels passen jeden Werteblock an und verleihen Fähigkeiten aus Abstammung oder Metallkünsten. Die vollständigen Gegnerregeln stehen in Kapitel 13, die Kampfregeln in Kapitel 10 des Mistborn Handbook."},
      {n:"Werteblöcke wählen", r:"Für Abenteuer und eigene Szenen", b:"Ein fertiges Abenteuer nennt die passenden Gegner meist fett gedruckt – „zwei Gesetzlose nähern sich“ heißt: zweimal der Werteblock Gesetzloser. Für eigene Szenen hilft „Building Combat Scenes“ in Kapitel 13 des Handbook. Anhang B listet alle Werteblöcke alphabetisch; weitere Gegner finden sich in veröffentlichten Abenteuern, als Tiergefährten im Anhang des Handbook und in den Weltenbüchern anderer Welten."},
      {n:"Verbündete oder Gegner?", r:"Nicht immer feindlich", b:"Trotz des Wortes „Gegner“ müssen diese NSC nicht feindlich auftreten. SC messen vielleicht ihren Verstand mit Freunden, üben mit Mentoren oder kämpfen Seite an Seite mit Verbündeten. Doch Scadrial ist geprägt von Intrigen, knappen Mitteln und autoritären Mächten: Zwischen vorsichtigen Bündnissen, schockierendem Verrat und geheimen Identitäten kann der treue Verbündete einer Sitzung in der nächsten zum Todfeind werden."}
    ]}
  ]},
  { id: "begegnen", t: "Wo man Gegnern begegnet", p: 214, ico: G + "ico-g8-begegnen", b: [
    "Viele Profile schlagen vor, wo und wann man den Gegnern begegnet; die Kapitel 6 und 7 bieten Szenenideen für jeden Schauplatz. Die folgenden Tabellen liefern weitere Ideen für Stadt und Land in beiden Ären.",
    {t:"w6", h:"Szenen in Dominanz-Städten · Ära 1", x:[
      "Die SC sehen, wie ein nebelgeborener Höfling einen Rivalen tötet; nun verfolgt er die Gruppe, um lose Enden zu beseitigen.",
      "Ein Trupp Hazekiller hält die SC für Beschützer eines flüchtigen Nebelinge und verlangt, dass sie alle Metalle abgeben.",
      "Die Menge teilt sich, als ein Stahlinquisitor seine Beute sucht. Sein Blick fällt auf die SC.",
      "Ein Drahtzieher hat von den Fähigkeiten der Gruppe gehört und stellt sie vor die Wahl: mitmachen oder Kollateralschaden werden.",
      "Ein adliger Gesellschaftslöwe und sein Leibwächter bitten die SC um eine wichtige Information.",
      "Ein verschleierter nebelgeborener Assassine greift an und weigert sich zu verraten, wer ihn geschickt hat."
    ]},
    {t:"w6", h:"Szenen auf dem Land des Reichs · Ära 1", x:[
      "Die SC kreuzen den Weg einer Koloss-Patrouille, wütend und kampfbereit.",
      "Ein entlaufener Skaa ruft um Hilfe – ein Nebelgespenst sei hinter ihm her.",
      "Die SC überraschen Rebellen beim Waffenschmuggel; diese verlangen Schweigen.",
      "Ein Trupp Garnisonssoldaten will die SC wegen Gerüchten über Skaa-Deserteure befragen.",
      "Ein Terris-Haushofmeister – heimlich Ferochemiker – bittet um Geleit zurück in die Stadt.",
      "Ein einsamer Adliger sucht Informationen – in Wahrheit ein Kandra-Spion auf dem Weg zu einem neuen Vertrag."
    ]},
    {t:"w6", h:"Szenen in Städten des Beckens · Ära 2", x:[
      "Ein Agent des Sets hat von der Gruppe gehört und versucht, einen SC zu entführen.",
      "Eine entflohene hämalurgische Chimäre stürmt blutgierig in den Raum.",
      "Ein Detektiv der Konstablerei hält die SC an, um sie zu einer laufenden Ermittlung zu befragen.",
      "Ein Geisterblüter nimmt Kontakt auf und bietet einen Informationstausch an.",
      "Ein Hochstapler versucht, die SC um ihr Vermögen zu bringen.",
      "Ein Gesellschaftslöwe bietet eine Einladung zu einem Fest der feinen Gesellschaft – wenn es sich für ihn lohnt."
    ]},
    {t:"w6", h:"Szenen in den Roughs · Ära 2", x:[
      "Ein rennender Gesetzeshüter fragt, in welche Richtung sein Verdächtiger geflohen ist.",
      "Ein verirrter malwischer Pilot sucht diskrete Hilfe.",
      "Ein Bandenchef will die SC um ihre Boxings erleichtern.",
      "Ein koloss-blütiger Offizier bittet, den umgekippten Wagen seines Kommandanten aufzurichten.",
      "Ein Schläger und Gesetzlose umzingeln die SC und behaupten, ihr Revier zu verteidigen.",
      "Ein hartnäckiger Händler will den SC die neueste Ware aus der Stadt verkaufen."
    ]}
  ]},
  { id: "werteblock", t: "Werteblöcke lesen", p: 215, ico: G + "ico-g8-werte", b: [
    "Hier steht das Wichtigste zu Gegner-Werteblöcken; die vollständigen Regeln stehen unter „Using Adversaries“ in Kapitel 13 des Mistborn Handbook. Jeder Werteblock enthält einige oder alle dieser Angaben:",
    {t:"leute", x:[
      {n:"Titel, Tier, Rolle", b:"Der Titel nennt Volk, Funktion oder andere Merkmale. Das Tier hilft bei der Auswahl passender Gegner. Rollen sind Minion, Rival und Boss; Minion und Boss haben ein gleichnamiges Merkmal im Werteblock, Rival folgt keinen Zusatzregeln."},
      {n:"Größe und Typ", b:"Die Größe gibt wie bei SC den kontrollierten Raum an: klein (2,5 Fuß), mittelgroß (5), groß (10), riesig (15) und gigantisch (20 oder mehr, nach Ermessen der SL). Der Typ hat keine Regeln, beschreibt aber das Wesen, etwa Humanoid oder Tier."},
      {n:"Grundwerte", b:"Wie bei SC: die sechs Attribute, drei Verteidigungen, Gesundheit, Focus und manchmal Investitur. Der Deflect-Wert senkt allen eingehenden Wucht-, Keen- und Energie-Schaden; fehlt er, ist er 0."},
      {n:"Bewegung, Sinne, Immunitäten", b:"Mit einer besonderen Bewegungsart (etwa Schwimmen) ist der Gegner nicht Slowed. Die Sinnesreichweite begrenzt die Wahrnehmung, wenn der Hauptsinn behindert ist; der vorgeschlagene Hauptsinn darf angepasst werden. Immunitäten gegen bestimmte Effekte gelten, wenn es der Geschichte dient."},
      {n:"Fertigkeiten und Metallkünste", b:"Gegner können jede Fertigkeit aus Kapitel 3 des Handbook nutzen; aufgeführt sind nur die mit Rängen. Bei Allomantie oder Ferochemie stehen Modifikator, Ränge und die beherrschten Kräfte dabei."},
      {n:"Merkmale und Aktionen", b:"Merkmale sind Sonderregeln ohne eigene Aktion. Gegner nutzen alle Aktionen, freien Aktionen und Reaktionen aus Kapitel 10 des Handbook und die ihres Werteblocks, jede höchstens einmal pro Zug."}
    ]},
    {t:"leute", h:"Opportunities und Complications der Gegner", auf:"Einige Werteblöcke nennen eigene Effekte. Gegner würfeln keinen Plot-Würfel, erzielen aber gelegentlich eine Opportunity oder Complication mit dem W20.", x:[
      {n:"Opportunity", r:"Nutze ein passendes Merkmal oder einen Effekt wie:", b:"Der Gegner oder ein Verbündeter erhält einen Vorteil auf die nächste Probe. · Er erhält 1 Focus bis zum Maximum. · Seine nächste Aktion kostet weder Focus noch Investitur. · Er verhängt bis zum Beginn seines nächsten Zuges einen Zustand. · Die Lage kippt leicht zu seinen Gunsten."},
      {n:"Complication", r:"Die Spielenden schlagen vor, wie es geschieht:", b:"Der Gegner oder ein Verbündeter erhält einen Nachteil auf die nächste Probe. · Er verliert 1 Focus. · Er erleidet bis zum Ende seines nächsten Zuges einen Zustand. · Die Lage kippt leicht zugunsten der Gruppe."}
    ]},
    {t:"leute", h:"Regeln im Einsatz", x:[
      {n:"Ären", b:"Manche Gegner gibt es nur in Ära 1 oder Ära 2, andere in beiden, mit Aktionen, die an eine Ära gebunden sind – etwa Kurzbogen in Ära 1, Schusswaffe in Ära 2. Mit {ERA1} oder {ERA2} markierte Fähigkeiten gelten nur in dieser Ära."},
      {n:"Aktionen", b:"Neben ihren eigenen Aktionen können und sollten Gegner Move, Gain Advantage und Reactive Strike nutzen. Scadrianische Gegner mit Investitur-Vorrat können Drink Vial aus Kapitel 5 des Handbook verwenden. Keine Aktion gleichen Namens mehr als einmal pro Zug."},
      {n:"Angriffe und Waffen", b:"Angriffe nennen Modifikator, Reichweite oder Distanz und Wirkung eines Treffers und richten sich, wenn nicht anders angegeben, gegen die Physical-Verteidigung. Waffenmerkmale wie Pierce, Loaded und Blast stehen hinter dem Treffer. Aluminiumwaffen und -munition sind gegen Investierte Fähigkeiten immun."},
      {n:"Schaden und Graze", b:"Angegeben sind Würfel, Modifikator und Schadensart; bei 1W4 + 6 Keen-Schaden würfelst du 1W4 und addierst 6. Bei einem Fehlschlag kann der Gegner für 1 Focus je Ziel wie üblich einen Graze erzielen und richtet die Würfelsumme als Schaden an."},
      {n:"Reactive Strike und Kosten", b:"Für 1 Focus greift der Gegner an, wenn ein Feind freiwillig seine Reichweite verlässt – mit jedem Angriff, der 1 kostet und eine Reichweite (nicht nur Distanz) hat. Focus- oder Investitur-Kosten stehen in Klammern hinter dem Namen oder, wenn sie von Umständen abhängen, im Text."},
      {n:"Besiegte Gegner", b:"Bei 0 Gesundheit ist ein Gegner besiegt und gilt im Kampf meist als tot; wichtige NSC kann die SL stattdessen bewusstlos werden und Verletzungen würfeln lassen. Wollen die SC nicht töten, darf der SC mit dem letzten Treffer die Figur bewusstlos mit einer Verletzung zurücklassen. Sie erwacht erst, wenn sie mindestens 1 Gesundheit von außen erhält."}
    ]}
  ]},
  { id: "berater", t: "Berater", p: 217, ico: G + "ico-g8-berater", b: [
    {t:"figur", img:I + "s220-adversaries-advisor-tactics-01", k:"Tier 2 · Minion · beide Ären", auf:"Kluger Rat wird in jedem Teil der Gesellschaft gebraucht, ob Religion und Industrie oder Verbrechen und Politik. Ob ein Neuling den Hinweis eines Älteren braucht oder die alte Ordnung frischen Blick – ein gewiefter Berater kann den Unterschied zwischen überwältigendem Erfolg und vernichtendem Scheitern machen. Berater bieten Erfahrung auf jedem Gebiet, von Kampfformen bis zur Strategie; manche sind heimlich die wahre Macht hinter einem Aushängeschild – oder wollen es werden."},
    {t:"gegner", id:"berater", n:"Berater", tier:2, rolle:"Minion", typ:"Mittelgroßer Humanoid",
      att:{str:1,spd:2,int:4,wil:2,awa:3,pre:2}, def:{phy:13,cog:16,spi:15}, hp:"20 (16–24)", focus:5, inv:0, move:"25 Fuß", senses:"20 Fuß (Sicht)",
      fk:{k:"Stealth +5", g:"Deduction +7, Lore +7", s:"Insight +6, Persuasion +5"},
      merk:[["Minion","Die Angriffe des Beraters können nicht kritisch treffen, und er ist sofort besiegt, wenn er eine Verletzung erleidet."]],
      akt:[["Strike: Duellstock","A1","Angriff +2, Reichweite 5 Fuß, 1W8 + 2 Wucht-Schaden."],
        ["Zu Diensten (Kostet 1 Focus)","A1","Der Berater wählt eine Figur in 5 Fuß, die er wahrnehmen kann. Sie erhält in ihrem nächsten Zug {A1}, nutzbar nur für Brace, Drink Vial, Gain Advantage oder Interact."],
        ["Rechtzeitiger Rat","REAKT","Bevor eine Figur, die der Berater beeinflussen kann, Focus ausgibt, um einen Graze zu erzielen oder Einfluss zu widerstehen, kann der Berater den Focus für sie ausgeben."]]},
    {t:"leute", x:[
      {n:"Im Wandel der Zeit", b:"Im Letzten Reich dienen Berater oft dem Adel, schulen junge Adlige in politischer Täuschung oder feiner Etikette; Terris-Haushofmeister sind besonders geschätzt. Jahrhunderte nach der Catacendre ist der Bedarf nicht kleiner: Ein Berater kann politischer Referent, Redenschreiber oder gewiefter Anwalt sein."},
      {n:"Taktik", b:"Statt selbst einzugreifen, unterstützt der Berater seine Auftraggeber. Rechtzeitiger Rat macht ihn im Gespräch wertvoll, Zu Diensten nimmt im Kampf ihre Bedürfnisse vorweg – besonders mit metallgeborenen Klienten, die so bei Drink Vial Aktionen sparen. Den übrigen Focus gibt er für Rechtzeitigen Rat aus und nutzt dann Recover."}
    ]}
  ]},
  { id: "setagent", t: "Agent des Sets {ERA2}", p: 218, ico: G + "ico-g8-setagent", b: [
    {t:"figur", img:I + "s221-adversaries-hierarchy-01", k:"Tier 3 · Rival · Ära 2", auf:"Aus dem Verborgenen will das Set zuerst die Regierung des Elendel-Beckens destabilisieren und stürzen, dann selbst herrschen. Letztes Ziel ist, dem Splitter Autonomy zu beweisen, dass Leben auf Scadrial bestehen kann, ohne ihren Zielen in die Quere zu kommen. Die Pläne reichen von der Kontrolle ganzer Städte bis zum Bau einer Trellium-Harmonium-Bombe und reifen vielleicht erst in einem Jahrhundert. Die Agenten sind gut bewaffnet, gut versorgt, fanatisch ergeben und gefährlich.",
      v:[["mb/figuren/aera2/set","Das Set"],["mb/welt/schauplaetze2/bilming","Bilming"]]},
    {t:"gegner", id:"setagent", n:"Agent des Sets", tier:3, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:2,spd:5,int:2,wil:4,awa:6,pre:2}, def:{phy:17,cog:16,spi:16}, hp:"58 (46–70)", focus:6, inv:8, deflect:"1 (Leder)", move:"40 Fuß", senses:"50 Fuß (Sicht)",
      fk:{k:"Agility +9, Light Weaponry +9, Stealth +8", g:"Discipline +8, Intimidation +7", s:"Deception +6, Insight +10, Perception +10", m:"Allomantie +8 (4 Ränge; Eisen), Ferrochemie +6 (4 Ränge; Gold)"},
      merk:[["Goldgeist (speichert Gesundheit)","Der Agent hat einen Goldgeist mit 6 Ladungen."],
        ["Erbeutbarer Stachel","Dem Agenten ist ein goldener Hämalurgie-Stachel eingesetzt, der Gold-Ferochemie verleiht. Ist er besiegt, wirf einen Plot-Würfel: Bei {OPP} wird ein Stachel entdeckt, den ein SC mit der Expertise Hemalurgist einsetzen kann. (Wussten die SC davon, entdecken sie ihn ohne Wurf.)"],
        ["Selbstvertrauen","Trifft der Agent unter halber Gesundheit, erhält er einen Schadensbonus in Höhe der Feinde in 30 Fuß."]],
      akt:[["Strike: Langes Messer","A1","Angriff +9, Reichweite 5 Fuß, 1W4 + 12 Keen-Schaden. Bei einem Treffer ist das Ziel außerdem Afflicted [1W8 Keen], bis es mindestens 1 Gesundheit zurückgewinnt."],
        ["Strike: Revolver","A1","Angriff +9, Distanz 20/80 Fuß, 1W6 + 12 Keen-Schaden. Pierce: Dieser Schaden wird nicht durch Deflect gesenkt. Loaded [6]: Nachladen als {A1}."],
        ["Granate (2 Anwendungen)","A2","Angriff +9, Distanz 20/60 Fuß, 2W4 + 9 Wucht-Schaden. Blast [5]: Bei einem Treffer erleidet jede andere Figur in 5 Fuß um das Ziel einen Graze; für 2 Focus trifft er stattdessen jede von ihnen."],
        ["Tap Health (Kostet 1 Goldgeist-Ladung)","A1","Der Agent beendet die Wirkung einer Krankheit, Droge oder eines Gifts auf sich. Außerdem erhält er jetzt und zu Beginn jedes seiner Züge bis Szenenende 1W10 Gesundheit zurück."],
        ["Burn Iron","A1","Bis Szenenende spürt der Agent alle Metallquellen außer Aluminium in 160 Fuß."],
        ["Ironpull (Kostet 1–4 Investitur)","A1","Der Agent wählt ein mit Burn Iron gespürtes Metallobjekt und zieht sich oder das Objekt geradlinig zum anderen, bis zu 20 Fuß je Investitur. Kleinere Objekte bewegen sich zum Agenten, er selbst bewegt sich zu gleich großen oder größeren; Befestigtes zählt zur Größe.\nKreativer Einsatz ist möglich, etwa Entwaffnen oder einen Feind in der Flugbahn treffen. Gegen eine unwillige Figur braucht der Agent eine Allomantie-Probe gegen ihre Physical-Verteidigung; richtet es Schaden an, einen Allomantie-Angriff mit 1W10 + 8 Wucht-Schaden."],
        ["Geschoss umlenken (Kostet 1 Investitur)","REAKT","Bevor ein Verbündeter in 160 Fuß mit einem Metallgeschoss angegriffen wird, das der Agent mit Burn Iron spürt, wird der Agent zum Ziel des Angriffs."],
        ["Reflexhaftes Bluten","REAKT","Bevor der Agent auf 0 Gesundheit fällt oder eine Verletzung erleidet, kann er Tap Health als {REAKT} nutzen. Dann fällt er nur auf 1 Gesundheit und/oder erleidet keine Verletzung und erhält die Wirkung von Tap Health. (Zapft er schon, erhält er nur die übliche Heilung pro Zug.)"]]},
    {t:"leute", x:[
      {n:"Rangordnung", b:"Das Set hat sechs Führungsränge: Zyklus, Reihe, Anzug, Sequenz, Serie und der Schlüssel (siehe „Das Set“ in Kapitel 5). Der Werteblock passt zu ranghöheren Agenten; die Module am Ende des Kapitels sorgen für Abwechslung. Für niedere Ränge eignen sich Werteblöcke mit gewöhnlichen Fähigkeiten wie Geisterblüter oder Gesellschaftslöwe, für angeheuerte Muskeln Schläger und Leibwächter."},
      {n:"Taktik", b:"Getrieben, Autonomy zu beeindrucken, ist der Agent kühn und furchtlos. Er fängt mit Geschoss umlenken Treffer für Verbündete ab und sinkt gern unter halbe Gesundheit, um Selbstvertrauen zu nutzen – Tap Health hält ihn am Leben. Mit Ironpull beherrscht er das Feld und wählt je nach Position Messer oder Revolver; stehen Feinde günstig beisammen, räumt eine Granate auf."}
    ]}
  ]},
  { id: "avatar", t: "Avatar Trells {ERA2}", p: 220, ico: G + "ico-g8-avatar", b: [
    {t:"figur", img:I + "s223-adversaries-01", k:"Tier 4 · Boss · Ära 2", auf:"Der Avatar Trells ist ein Mensch, den Autonomy als ihren Avatar auf Scadrial erwählt und damit investiert hat. Ein Avatar muss außergewöhnliches Potenzial zeigen – und Autonomy misst ihn an höchsten Maßstäben.",
      v:[["mb/figuren/aera2/set","Das Set"],["mb/welt/kosmologie/splitter","Autonomy"]]},
    {t:"gegner", id:"avatar", n:"Avatar Trells", tier:4, rolle:"Boss", typ:"Mittelgroßer Humanoid",
      att:{str:4,spd:4,int:6,wil:6,awa:6,pre:6}, def:{phy:18,cog:22,spi:16}, hp:"210 (168–252)", focus:10, inv:10, move:"30 Fuß", senses:"50 Fuß (Sicht)",
      fk:{k:"Light Weaponry +9, Stealth +9", g:"Deduction +11, Discipline +11, Intimidation +11", s:"Deception +11, Insight +11, Leadership +11, Persuasion +11", m:"Allomantie +11 (5 Ränge; Chrom, Stahl)"},
      merk:[["Boss","Der Avatar hat in jeder Runde einen schnellen und einen langsamen Zug. Nach dem Zug eines Feindes kann er 1 Focus ausgeben, um sofort ein zusätzliches {A1} oder {FREI} zu nutzen. Außerdem kann er in seinem Zug 1 Focus ausgeben, um einen Zustand von sich zu entfernen."],
        ["Begünstigt von Trell","Fällt der Avatar auf 0 Gesundheit, kann er beliebig viel Investitur ausgeben und erhält das Zehnfache als Gesundheit zurück."],
        ["Erbeutbare Stachel","Dem Avatar sind drei Hämalurgie-Stachel eingesetzt: ein Zinn-Stachel für geschärfte Sinne, ein Stahl-Stachel für Stahl-Allomantie und ein Elektrum-Stachel für Chrom-Allomantie. Ist er besiegt, wirf einen Plot-Würfel: Bei {OPP} wird ein Stachel entdeckt, den ein SC mit der Expertise Hemalurgist einsetzen kann. (Bekannte Stachel werden ohne Wurf entdeckt; gewürfelt wird nur für unbekannte.)"],
        ["Selbstgenügsamkeit","Trifft der Avatar unter halber Gesundheit, erhält er einen Schadensbonus in Höhe seiner Willpower."]],
      akt:[["Strike: Aluminiummesser","A1","Angriff +9, Reichweite 5 Fuß oder Distanz 20/60 Fuß, 1W4 + 9 Keen-Schaden."],
        ["Strike: Revolver","A1","Angriff +9, Distanz 20/80 Fuß, 1W6 + 9 Keen-Schaden. Bei einem Treffer kann der Avatar 1 Investitur für zusätzlich 10 Keen-Schaden ausgeben. Pierce: Dieser Schaden wird nicht durch Deflect gesenkt. Loaded [6]: Nachladen als {A1}."],
        ["Münzschuss (Kostet 1–5 Investitur)","A1","Angriff +11, Distanz 20 Fuß je Investitur, 1W12 + 11 Wucht-Schaden."],
        ["Allomantische Granate (2 Anwendungen)","A2","Angriff +11, Distanz 20/60 Fuß, 1W12 + 11 Wucht-Schaden. Ob Treffer oder nicht: Jede Figur in 10 Fuß um das Ziel, die nicht-investiertes Metall außer Aluminium trägt oder bei sich hat, wird 10 Fuß zum Ziel gezogen. Blast [10]: Bei einem Treffer erleidet jede andere Figur in 10 Fuß um das Ziel einen Graze; für 2 Focus trifft er stattdessen jede von ihnen."],
        ["Burn Chromium (Kostet 1 Investitur)","A1","Der Avatar wählt eine investierte Figur oder ein investiertes Objekt in seiner Reichweite. **Erfüllte Figur oder erfülltes Objekt:** Das Ziel (oder der darin erfüllte Effekt) verliert 1W12 Investitur. **Objekt mit Ladungen:** Es verliert 1W6 Ladungen; ein ferochemischer Metallgeist ist nur betroffen, wenn eine Figur mit 0 Investitur gerade darin speichert oder daraus zapft.\nGegen eine unwillige Figur oder ein von ihr getragenes oder gehaltenes Objekt braucht der Avatar zuerst eine erfolgreiche Allomantie-Probe gegen ihre Physical-Verteidigung. Bei Misserfolg geschieht nichts, und er gibt keine Investitur aus."],
        ["Burn Steel","A1","Bis zum Beginn seines nächsten Zuges spürt der Avatar alle Quellen nicht-investierten Metalls außer Aluminium in 320 Fuß."],
        ["Eigenständige Strategie","A1","Der Avatar legt eine Deduction-Probe gegen die Cognitive-Verteidigung eines Ziels ab, das er beeinflussen kann. Bei Erfolg verliert das Ziel 1W4 Focus."],
        ["Steelpush (Kostet 1–5 Investitur)","A1","Der Avatar wählt ein mit Burn Steel gespürtes Metallobjekt und stößt sich oder das Objekt geradlinig vom anderen weg, bis zu 20 Fuß je Investitur. Kleinere Objekte bewegen sich weg, er selbst bewegt sich von gleich großen oder größeren weg; Befestigtes zählt zur Größe.\nKreativer Einsatz ist möglich, etwa Entwaffnen oder kurzes „Fliegen“. Gegen eine unwillige Figur braucht er eine Allomantie-Probe gegen ihre Physical-Verteidigung."]],
      oc:["Ein Feind kann {OPP} ausgeben, damit der Avatar bis zum Ende des nächsten Zuges dieses Feindes nicht von Begünstigt von Trell und Selbstgenügsamkeit profitiert.","Die SL kann {KOMP} aus der Probe eines Feindes ausgeben, damit der Avatar Eigenständige Strategie als {REAKT} nutzt."]},
    {t:"leute", x:[
      {n:"Ideale", b:"Autonomy drängt Menschen, die „beste Version ihrer selbst“ zu werden und sich gegen Widrigkeiten oder die Gesellschaft zu beweisen. Sie schätzt Individualismus und das Überleben des Stärkeren: Jeder müsse sich sein Daseinsrecht verdienen. Ihre Anhänger suchen Wege zur Selbstverwirklichung und geraten oft ins Extreme – bis zum Bau von Kriegswaffen. Avatar Trells zu sein heißt, seinen eigenen Weg zu gehen, koste es, was es wolle, ohne gesellschaftliche Schranken."},
      {n:"In einer Kampagne", b:"Der Konflikt zwischen Autonomy und Scadrial spielt auf globaler Bühne, mit Folgen für den ganzen Cosmere; ihr Avatar verkörpert ihre Ideale wie niemand sonst. Wahrscheinlich gehört er zum Set und will das Becken stürzen und Scadrial beherrschen. Er muss nicht alles bekämpfen, was die SC tun – doch wer ihm im Weg steht, gegen den setzt er jedes Mittel ein."},
      {n:"Taktik", b:"Autonomys Macht macht ihn noch stärker: Begünstigt von Trell hält ihn lange im Kampf. Burn Chromium und Eigenständige Strategie schwächen angreifende Feinde, Revolver und Münzschuss bringen hohen Schaden. Läuft es schlecht, beherrscht er das Feld mit Steelpush oder stiftet mit der Allomantischen Granate Chaos."}
    ]}
  ]},
  { id: "leibwaechter", t: "Leibwächter", p: 222, ico: G + "ico-g8-leibwaechter", b: [
    {t:"figur", img:I + "s225-bodyguard-tactics-01", k:"Tier 1 · Rival · beide Ären", auf:"Leibwächter dienen Adelshäusern, Amtsträgern und anderen wichtigen Personen; auch Verbrecher, Geheimbünde und reiche Privatleute beschäftigen sie. Diszipliniert, geschickt und nahkampferfahren, sind sie die letzte und wichtigste Verteidigung zwischen Attentäter und Ziel. Wohlhabende halten ganze Trupps, die Anwesen bestreifen, Eingänge bewachen und Schutzbefohlene begleiten. In Zeiten des Aufruhrs halten sie die Stellung und bringen Ordnung ins Chaos."},
    {t:"gegner", id:"leibwaechter", n:"Leibwächter", tier:1, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:3,spd:2,int:1,wil:3,awa:2,pre:1}, def:{phy:15,cog:14,spi:13}, hp:"24 (19–29)", focus:5, inv:0, deflect:"1 (Leder)", move:"25 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Athletics +5, Heavy Weaponry +5, Light Weaponry +4", g:"Discipline +4, Intimidation +5", s:"Insight +3, Perception +4"},
      merk:[["Die Stellung halten","Der Leibwächter erhält einen Vorteil auf Proben gegen Prone. Wird er unfreiwillig bewegt, verringert er die Bewegung um 5 Fuß."]],
      akt:[["Strike: Seitschwert","A1","Angriff +5, Reichweite 5 Fuß, 1W6 + 5 Keen-Schaden. Bei einem Treffer erleidet das Ziel zusätzlich 1W6 Keen-Schaden, wenn der Leibwächter in 5 Fuß eines Verbündeten steht."],
        ["Strike: Stiefelpistole","A1","{ERA2} Angriff +4, Distanz 20/40 Fuß, 1W4 + 4 Keen-Schaden. Bei einem Treffer zusätzlich 1W4 Keen-Schaden, wenn der Leibwächter in 5 Fuß eines Verbündeten steht. Pierce: Dieser Schaden wird nicht durch Deflect gesenkt. Loaded [1]: Nachladen als {A1}."],
        ["Überwältigen","A2","Der Leibwächter wirft eine große oder kleinere Figur in 5 Fuß Prone und legt dann eine Athletics-Probe gegen ihre Physical-Verteidigung ab. Bei Erfolg ist das Ziel bis zum Ende seines nächsten Zuges zusätzlich Restrained."],
        ["Abstand schließen","FREI","Ist er in 30 Fuß eines Verbündeten, kann der Leibwächter einmal pro Zug Move als {FREI} nutzen."],
        ["Schutzpflicht (Kostet 1 Focus)","REAKT","Bevor ein Verbündeter in 5 Fuß angegriffen wird, wird der Leibwächter zum Ziel, als stünde er auf dessen Feld."]]},
    {t:"leute", x:[{n:"Taktik", b:"Ein Leibwächter muss entschlossen und schnell sein. Er schließt mit Abstand schließen so rasch wie möglich auf und schützt seine Schützlinge mit Schutzpflicht. In Ära 2 schießt er auf dem Weg mit der Stiefelpistole und wechselt dann zum Seitschwert. Überwältigen gibt dem Schützling Gelegenheit zur Flucht, und Die Stellung halten macht ihn schwer zu verdrängen."}]}
  ]},
  { id: "gemeiner", t: "Gemeiner", p: 223, ico: G + "ico-g8-gemeiner", b: [
    {t:"figur", lage:"q", img:I + "s226-actions-01", k:"Tier 1 · Minion · beide Ären", auf:"Nach langer kultureller Erstarrung hat Scadrials Volk eine Welt aus Not, Revolution und Wandel ertragen – gezwungen zu leiden, sich anzupassen und nach jedem Umsturz neu aufzubauen. Gemeine sind die typischen Bewohner jeder Stadt: Skaa in Ära 1, Bürger in Ära 2. Die meisten wollen einfach leben, meiden Gewalt, schützen ihre Lieben und streben nach etwas Wohlstand. Bauer, Bäcker, Weber, Historiker – jeder Mensch mit einfachem Leben kann ein Gemeiner sein."},
    {t:"gegner", id:"gemeiner", n:"Gemeiner", tier:1, rolle:"Minion", typ:"Mittelgroßer Humanoid",
      att:{str:0,spd:1,int:1,wil:0,awa:1,pre:0}, def:{phy:11,cog:12,spi:11}, hp:"10 (8–12)", focus:2, inv:0, move:"25 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Athletics +1", g:"Crafting +2", s:"Insight +2, Perception +2"},
      merk:[["Minion","Die Angriffe des Gemeinen können nicht kritisch treffen, und er ist sofort besiegt, wenn er eine Verletzung erleidet."],["Fähig","Der Gemeine hat eine praktische Expertise in einem Beruf und erhält einen Vorteil auf Proben, die damit zu tun haben."]],
      akt:[["Strike: Behelfswaffe","A1","Angriff +1, Reichweite 5 Fuß, 1W4 + 1 Wucht-Schaden."],
        ["Ablenken (Kostet 1 Focus)","REAKT","Legt ein Verbündeter eine Probe gegen einen Feind in Reichweite des Gemeinen ab, gewährt der Gemeine ihm einen Vorteil darauf."]]},
    {t:"leute", x:[{n:"Taktik", b:"Im Kampf flieht ein Gemeiner meist und sucht Sicherheit, es sei denn, seine Lieben sind in unmittelbarer Gefahr. Muss er kämpfen, greift er zu einer Behelfswaffe oder unterstützt mit Ablenken einen fähigeren Verbündeten. Im Gespräch gibt er meist denen nach, die er für kompetenter hält."}]}
  ]},
  { id: "hochstapler", t: "Hochstapler", p: 224, ico: G + "ico-g8-hochstapler", b: [
    {t:"figur", lage:"f", img:I + "s227-con-artist-tactics-01", k:"Tier 1 · Rival · beide Ären", auf:"Meister der Manipulation, sind Hochstapler unschätzbare Mitglieder von Einbruchsbanden und Gangs, viele arbeiten aber allein. Ihre Maschen sollen anderen die prallen Börsen erleichtern, ohne Verdacht zu wecken; läuft alles nach Plan, sind sie mit der Beute verschwunden, bevor jemand den Betrug bemerkt. Das reicht vom einfachen „Spiel“ an der Straßenecke bis zu monatelangen Plänen, die den Hochstapler für immer versorgen sollen."},
    {t:"gegner", id:"hochstapler", n:"Hochstapler", tier:1, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:1,spd:3,int:2,wil:1,awa:2,pre:3}, def:{phy:14,cog:13,spi:15}, hp:"20 (16–24)", focus:3, inv:0, move:"30 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Light Weaponry +5, Thievery +5", g:"Discipline +3", s:"Deception +5, Insight +3, Perception +4, Persuasion +5"},
      merk:[["Undurchschaubare Miene","Gegen Proben, ob er lügt, erhält der Hochstapler einen Bonus auf seine Spiritual-Verteidigung in Höhe seines Deception-Modifikators."]],
      akt:[["Strike: Messer","A1","Angriff +5, Reichweite 5 Fuß oder Distanz 20/60 Fuß, 1W4 + 5 Keen-Schaden. Bei einem Treffer kann er außerdem Disengage als {FREI} nutzen."],
        ["Strike: Stupsnasenpistole","A1","{ERA2} Angriff +5, Distanz 20/60 Fuß, 1W4 + 5 Keen-Schaden. Pierce: Dieser Schaden wird nicht durch Deflect gesenkt. Loaded [6]: Nachladen als {A1}."],
        ["Irreführen (Kostet 1 Focus)","A2","Deception-Probe gegen die Spiritual-Verteidigung eines beeinflussbaren Ziels in 5 Fuß. Bei Erfolg sticht er zu: 1W4 + 10 Keen-Schaden. Bei Misserfolg verliert das Ziel 1 Focus."],
        ["Unlautere Geschäfte","A2","Er wählt bis zu fünf beeinflussbare Ziele in 30 Fuß und legt eine Persuasion-Probe gegen ihre Spiritual-Verteidigung ab. Bei Erfolg verliert das Ziel 2 Focus."],
        ["Ablenkung schaffen (Kostet 1 Focus)","REAKT","Beendet ein beeinflussbarer Feind seinen Zug in 5 Fuß des Hochstaplers oder eines beeinflussbaren Verbündeten, legt er eine Persuasion-Probe gegen dessen Spiritual-Verteidigung ab. Bei Erfolg kann er oder der Verbündete (je nachdem, zu wem der Feind ging) sich bis zu seiner Bewegungsrate bewegen, ohne Aktion und ohne Reactive Strike auszulösen."]]},
    {t:"leute", x:[
      {n:"Rolle in der Bande", b:"Jeder Plan mit Schauspiel oder Täuschung braucht einen Hochstapler – als Maulwurf, Ablenkung oder Darsteller. Sie studieren ihre Ziele lange für eine nahtlose Manipulation: erfahrene Lügner, charmante Scharlatane, manchmal auch Köder. Nur ein kluger Feind durchschaut die Fassade."},
      {n:"Taktik", b:"Im Gespräch kontrolliert er mit Undurchschaubarer Miene den Verlauf, Unlautere Geschäfte schwächt Feinde im Gespräch wie im Kampf. Im Kampf hindert er mit Irreführen und bringt Verbündete mit Ablenkung schaffen in Sicherheit. Wird es tödlich, löst er sich mit dem Messer und flieht."}
    ]}
  ]},
  { id: "detektiv", t: "Detektiv", p: 225, ico: G + "ico-g8-detektiv", b: [
    {t:"figur", lage:"f", img:I + "s228-adversaries-detective-tactics-02", k:"Tier 2 · Rival · beide Ären", auf:"Unnatürlich aufmerksam und gewissenhaft, widmen sich Detektive der beharrlichen Suche nach der Wahrheit – und nach denen, die sie verbergen. Sie sind clevere Kämpfer, die die zwielichtigen Orte ihrer Ermittlungen überstehen, aber ebenso nützlich als Verbündete außerhalb des Kampfes. Vielleicht verfolgen sie die SC oder warten im Hintergrund, um im passenden Moment aufzutauchen – zu helfen oder zu hindern.",
      v:[["mb/figuren/aera2/konstablerei","Konstablerei"],["mb/figuren/aera2/marasi","Marasi Colms"]]},
    {t:"gegner", id:"detektiv", n:"Detektiv", tier:2, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:2,spd:3,int:5,wil:3,awa:3,pre:2}, def:{phy:15,cog:18,spi:15}, hp:"50 (40–60)", focus:5, inv:0, deflect:"1 (Leder)", move:"30 Fuß", senses:"20 Fuß (Sicht)",
      fk:{k:"Agility +4, Heavy Weaponry +5, Light Weaponry +6", g:"Deduction +8, Discipline +6", s:"Insight +6, Perception +6"},
      merk:[["Beharrliche Verfolgung","Würfelt eine vom Detektiv verfolgte Figur eine Complication, kann die SL {KOMP} ausgeben, damit der Detektiv in die Szene kommt."],["Auge des Gesetzes","Scheitert eine Figur mit einer Deception-Probe gegen den Detektiv, verliert sie 1 Focus."]],
      akt:[["Strike: Duellstock","A1","Angriff +6, Reichweite 5 Fuß, 1W8 + 6 Wucht-Schaden. Bei einem Treffer gegen ein großes oder kleineres Ziel kann er 1 Focus ausgeben, um es Prone zu werfen."],
        ["Strike: Messer","A1","{ERA1} Angriff +6, Reichweite 5 Fuß oder Distanz 20/60 Fuß, 1W4 + 6 Keen-Schaden. Bei einem Fernangriff kann er 1 Focus ausgeben, um das Ziel Slowed zu machen."],
        ["Strike: Stupsnasenpistole","A1","{ERA2} Angriff +6, Distanz 20/60 Fuß, 1W4 + 6 Keen-Schaden. Pierce: Dieser Schaden wird nicht durch Deflect gesenkt. Loaded [6]: Nachladen als {A1}."],
        ["Schwachstelle erkennen","A2","Insight-Probe gegen die Physical-Verteidigung eines wahrnehmbaren Ziels in 60 Fuß. Bei Erfolg ist dessen Deflect bis zum Ende seines nächsten Zuges 0, der nächste Strike des Detektivs gegen es richtet zusätzlich 2W6 Schaden an, und der Detektiv kann Disengage als {FREI} nutzen."],
        ["Helfen oder schaden (Kostet 1 Focus)","REAKT","Bevor eine beeinflussbare Figur eine Probe ablegt, gibt ihr der Detektiv einen Vorteil oder Nachteil darauf."]]},
    {t:"leute", x:[{n:"Taktik", b:"Im Kampf schwächt der Detektiv einen Gegner mit Schwachstelle erkennen und schlägt dann mit Messer oder Pistole zu. Dieselbe Aktion hilft ihm im Notfall aus der Gefahr, und die Prone- und Slowed-Effekte von Duellstock und Messer verschaffen Luft. Einen Kampf bis zum Tod meidet er – lieber lebt er, um weiterzuermitteln."}]}
  ]},
  { id: "schlaeger", t: "Schläger", p: 226, ico: G + "ico-g8-schlaeger", b: [
    {t:"figur", lage:"f", img:I + "s229-enforcer-tactics-01", k:"Tier 2 · Rival · beide Ären", auf:"Manchmal braucht eine Bande keinen Anführer, Meisterdieb oder Wortführer, sondern jemanden mit Talent fürs Grobe: angeheuerte Muskeln, die Köpfe zusammenschlagen und Räume verwüsten. Schläger sind ihren Anführern meist treu und tun, was man ihnen sagt. Im Einsatz schützen sie die schwächeren Gefährten und sorgen dafür, dass die Wendigen, Redegewandten und Verstohlenen lebend herauskommen – und improvisieren dabei hervorragend, mit Menschen als Schild, zerbrochenen Gegenständen oder allem, was greifbar ist."},
    {t:"gegner", id:"schlaeger", n:"Schläger", tier:2, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:5,spd:3,int:1,wil:3,awa:3,pre:3}, def:{phy:18,cog:14,spi:16}, hp:"45 (36–54)", focus:5, inv:0, move:"40 Fuß", senses:"20 Fuß (Sicht)",
      fk:{k:"Athletics +7, Heavy Weaponry +6", g:"Intimidation +6", s:"Perception +6, Survival +5"},
      merk:[["Sturmangriff","Der Schläger kann sich durch von Feinden besetzte Felder bewegen und ist in schwierigem Gelände aus mittelgroßen oder kleineren Objekten nicht Slowed."]],
      akt:[["Strike: Waffenlos","A1","Angriff +7, Reichweite 5 Fuß, 1W8 + 7 Wucht-Schaden. Bei einem Treffer gegen ein mittelgroßes oder kleineres Ziel kann er es Restrained machen, greift dann aber kein anderes Ziel an, bis der Zustand endet. Als {A2} kann das Ziel eine Agility- oder Athletics-Probe gegen SG 15 ablegen und sich bei Erfolg befreien."],
        ["Strike: Schrotflinte","A1","{ERA2} Angriff +6, Distanz 20/60 Fuß, 1W10 + 6 Keen-Schaden. Bei einem Treffer erleidet außerdem jede Figur in 5 Fuß um das Ziel einen Graze. Pierce: Dieser Schaden wird nicht durch Deflect gesenkt. Loaded [2]: Nachladen als {A1}."],
        ["Knochenbrecher","A2","Athletics-Probe gegen die Physical-Verteidigung eines Ziels, das er festhält. Bei Erfolg erhält es bis zum Ende des nächsten Zuges des Schlägers einen Zustand: Disoriented, Exhausted [−1] oder Slowed. Für 3 Focus verursacht er stattdessen eine Verletzung."],
        ["Improvisieren","A2","Er schleudert einen festgehaltenen Feind auf einen anderen Feind in 20 Fuß und legt einen Nahkampf-Athletics-Angriff gegen die Physical-Verteidigung beider ab: 3W8 + 7 Wucht-Schaden. Ob Treffer oder nicht, der geworfene Feind landet Prone auf dem nächsten freien Feld neben dem anderen."],
        ["Niederwerfen (Kostet 1 Focus)","REAKT","Trifft ihn ein großer oder kleinerer Feind in 5 Fuß im Nahkampf, wirft der Schläger ihn danach Prone."]]},
    {t:"leute", x:[{n:"Taktik", b:"Schnell, rücksichtslos und wirksam – ein Schläger flieht nie. Mit Sturmangriff eilt er über das Feld zu den Schwächeren seiner Bande. Auf Distanz nutzt er in Ära 2 die Schrotflinte, doch sein Ziel ist der Nahkampf, um mit dem waffenlosen Strike einen Feind festzuhalten. Dann zerschmettert er ein Ziel mit Knochenbrecher oder verwüstet mit Improvisieren mehrere zugleich. Gelingt das Festhalten nicht, bereitet Niederwerfen den nächsten Versuch vor."}]}
  ]},
  { id: "fanatiker", t: "Fanatiker", p: 227, ico: G + "ico-g8-fanatiker", b: [
    {t:"figur", lage:"f", img:I + "s230-adversaries-fanatic-tactics-01", k:"Tier 2 · Minion · beide Ären", auf:"Scadrials Geschichte ist voller Bewegungen und Persönlichkeiten, die so prägend waren, dass sie Glauben stifteten – mal machten sie Anhänger zu Fanatikern, mal schürten sie Spannungen zwischen großen Gruppen. Im Letzten Reich entstand die Kirche des Überlebenden um Kelsier, Spook und Vin; nach der Catacendre wurde sie zum Survivorismus und die Verehrung des Obersten Herrschers zum Sliverismus. Der Pfad folgt Harmonys Lehren, ohne ihn anzubeten, der Trellismus Autonomy unter dem Namen Trell; in Südscadrial verehren viele die Jaggenmire (siehe Kapitel 3). In jeder Tradition gibt es einige, die ihren Glauben ins Extrem treiben – meist dort, wo religiöse Spannungen gären oder Religion mit Regierungsmacht verflochten ist. In Ära 1 kann der Fanatiker Anhänger des Obersten Herrschers darstellen, die nicht im Stahlministerium arbeiten."},
    {t:"gegner", id:"fanatiker", n:"Fanatiker", tier:2, rolle:"Minion", typ:"Mittelgroßer Humanoid",
      att:{str:1,spd:1,int:1,wil:3,awa:2,pre:2}, def:{phy:14,cog:14,spi:14}, hp:"21 (17–25)", focus:5, inv:0, deflect:"0, außer durch Fanatischen Glauben", move:"25 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Agility +4, Light Weaponry +4", g:"Discipline +6", s:"Perception +5"},
      merk:[["Fanatischer Glaube","Ist der Fanatiker in 120 Fuß von etwas, das seine Hingabe weckt, steigt sein Deflect um 1."],["Minion","Die Angriffe des Fanatikers können nicht kritisch treffen, und er ist sofort besiegt, wenn er eine Verletzung erleidet."]],
      akt:[["Strike: Messer","A1","Angriff +4, Reichweite 5 Fuß oder Distanz 20/60 Fuß, 1W4 + 4 Keen-Schaden."],
        ["Rasende Hingabe (Kostet 3 Focus)","A2","Der Fanatiker peitscht sich und Verbündete gegen einen Feind in 5 Fuß in Raserei. Jeder andere Fanatiker in 5 Fuß um das Ziel kann sich mit {REAKT} anschließen. Das Ziel erleidet 1W6 Keen-Schaden je rasendem Fanatiker."],
        ["Entfachte Leidenschaft","A2","Der Fanatiker nutzt Gain Advantage, ohne Aktion. Gelingt die Probe, erhält jeder andere Fanatiker in 5 Fuß ebenfalls einen Vorteil auf seine nächste Probe gegen dieses Ziel."]]},
    {t:"leute", x:[
      {n:"Taktik", b:"Fanatiker blühen in Gruppen auf, die ihren Eifer gegenseitig nähren. Mit Rasender Hingabe überrennt eine Gruppe ihre Feinde, und Fanatischer Glaube macht sie in Gegenwart des Verehrten schwerer zu verletzen. Bei wenig Focus greifen sie zum Messer und stützen Verbündete mit Entfachter Leidenschaft."},
      {n:"Alte Religionen", b:"In einer Kampagne im Klassischen Scadrial lassen sich die Glauben der Astalsi, Bennet, Cazzi oder HaDah ausbauen oder Dadradah, Jaismus, Larstaismus, Trelagismus und Valla erkunden – der Fanatiker steht dann für Mitglieder dieser Traditionen."}
    ]}
  ]}
]});
})();
