(function(){
var I = "gal/mb-world-guide/full/", G = "gal/mb-world-guide/";

COS.abs("mb", "gegner", [
  { id: "ferochemiker", t: "Ferochemiker {ERA1}", p: 228, ico: G + "ico-g8-ferochemiker", b: [
    {t:"figur", lage:"f", img:I + "s231-adversaries-feruchemists-campaign-02", k:"Tier 3 · Rival · Ära 1", auf:"Ferochemie, eine der Metallkünste Scadrials, wandelt Eigenschaften wie Kraft, Gedächtnis oder Gesundheit in Investitur um und speichert sie in Metallstücken. Später ruft der Ferochemiker sie wieder ab und passt Körper und Geist nach Belieben an. So erstaunlich die Ergebnisse sind, die Kunst ist anspruchsvoll und nimmt ebenso viel, wie sie gibt – ihre Anwender sind meist bedacht, maßvoll und klug.",
      v:[["mb/figuren/aera1/sazed","Sazed"],["mb/figuren/aera1/tindwyl","Tindwyl"],["mb/welt/schauplaetze1/terris","Terris-Dominanz"]]},
    {t:"gegner", id:"ferochemiker", n:"Ferochemiker", tier:3, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:3,spd:4,int:4,wil:5,awa:4,pre:4}, def:{phy:17,cog:19,spi:18}, hp:"58 (46–70)", focus:7, inv:0, move:"30 Fuß", senses:"20 Fuß (Sicht)",
      fk:{k:"Agility +8, Light Weaponry +7", g:"Crafting +7, Deduction +8, Discipline +7, Lore +8", s:"Insight +7, Perception +7", m:"Ferrochemie +8 (4 Ränge; alle)"},
      merk:[["Schnelle Reflexe","Einmal pro Runde kann der Ferochemiker 1 Stahlgeist-Ladung ausgeben (ohne Aktion) und erhält {REAKT}, nur für Dodge oder Reactive Strike."],
        ["Metallgeister","Er hat folgende Metallgeister mit je 6 Ladungen: Kupfergeist (Erinnerung), Bronzegeist (Wachheit), Goldgeist (Gesundheit), Stahlgeist (Schnelligkeit) und Zinngeist (Sinne)."]],
      akt:[["Strike: Obsidianmesser","A1","Angriff +7, Reichweite 5 Fuß oder Distanz 20/60 Fuß, 1W4 + 7 Keen-Schaden. Bei einem Treffer kann er 1 Focus ausgeben, um sich bis zu seiner Bewegungsrate zu bewegen, ohne Aktion und ohne Reactive Strike auszulösen."],
        ["Tap Health (Kostet 1 Goldgeist-Ladung)","A1","Er beendet die Wirkung einer Krankheit, Droge oder eines Gifts auf sich. Außerdem erhält er jetzt und zu Beginn jedes seiner Züge bis Szenenende 1W10 Gesundheit zurück."],
        ["Tap Memory (Kostet 1 Kupfergeist-Ladung)","A1","Er wählt eine Expertise, die er bis Szenenende hat, und erhält einen Vorteil auf Proben dazu."],
        ["Tap Sense (Kostet 1 Zinngeist-Ladung)","A1","Er zapft einen Sinn an. Bis Szenenende gilt: Er ist Enhanced [Awareness +2]. · Er erhält einen Vorteil auf Nicht-Angriffsproben mit diesem Sinn. · Der Sinn ist übernatürlich: Beim ersten verstärkten Reiz je Runde braucht er eine Discipline-Probe gegen SG 14, sonst ist er bis zum Ende seines nächsten Zuges Disoriented."],
        ["Tap Speed (Kostet 1 Stahlgeist-Ladung)","A1","Bis Szenenende gilt: Er ist Enhanced [Speed +2]. · Er kann Move einmal pro Zug als {FREI} nutzen. · Für 1 Stahlgeist-Ladung in seinem Zug erhält er {A2}, nur für Brace, Disengage, Interact, Move oder eine Aktion mit körperlicher Probe. In einem Gespräch oder Vorhaben kann er stattdessen beide {A2} für einen zusätzlichen Beitrag nutzen."],
        ["Tap Wakefulness (Kostet 1 Bronzegeist-Ladung)","A1","Er erhält 1W10 Gesundheit, Focus oder eine Mischung zurück."],
        ["Wach und aufmerksam (Kostet 1 Bronzegeist-Ladung)","A1","Bis Szenenende ist er Enhanced [Intellect +1] und Enhanced [Awareness +1]."],
        ["Nützliche Erinnerung (Kostet 1 Kupfergeist-Ladung)","REAKT","Würfelt ein Verbündeter {OPP}, ruft er aus dem Kupfergeist eine Erinnerung ab, die zum aktuellen Auftrag oder zu persönlichen Zielen der Verbündeten passt."],
        ["Reflexhaftes Bluten","REAKT","Bevor er auf 0 Gesundheit fällt oder eine Verletzung erleidet, kann er Tap Health als {REAKT} nutzen. Dann fällt er nur auf 1 Gesundheit und/oder erleidet keine Verletzung und erhält die Wirkung von Tap Health. (Zapft er schon, erhält er nur die übliche Heilung pro Zug.)"]]},
    {t:"leute", x:[
      {n:"Geschichte", b:"Ferochemie ist Bewahr und Ruin gleichermaßen verbunden und steht für das Gleichgewicht der Splitter. Sie ist bei den Terris erblich; deren geachteter Gelehrtenorden, die Weltenbringer, lehrte und bewahrte das Wissen der Welt. Der Oberste Herrscher glaubte, alle Ferochemiker beseitigt zu haben, doch rezessive Gene brachten neue hervor. Er versuchte, sie wegzuzüchten, während der Terris-Widerstand das Ministerium täuschte. Die Terris gründeten die Bewahrer, die Wissen aus der Zeit vor dem Obersten Herrscher suchten. Nach seinem Sturz lehrten sie, so viele sie konnten – bis Stahlinquisitoren die Bewahrer und ein Viertel aller Terris abschlachteten. Vollständige Ferochemiker verschwanden; nur Ferrings mit einer einzigen Kraft trugen die Kunst weiter."},
      {n:"In einer Kampagne", b:"Ferochemiker stehen ganz wörtlich für Wissen und Geschichte als Formen von Macht und Widerstand: Lehren und Aufbegehren, Bewahren und Ausharren, das Unterlaufen tyrannischer Kontrolle. In Ära 1 ist ihr bloßes Dasein Rebellion gegen das Reich. Sie können verlorene Geschichte tragen, Verbrechen an ihrem Volk enthüllen und mächtige Verbündete aller sein, die sich dem Letzten Reich widersetzen."},
      {n:"Metallkünste", b:"Der Werteblock enthält nur die Kräfte, die zu Szenen mit friedlichen Terris passen. Weitere Ferochemie-Module vom Ende des Kapitels lassen sich ergänzen; für einen kampfstärkeren Ferochemiker eignen sich die Module Weißblech- und Messing-Ferochemie."},
      {n:"Taktik", b:"Gut vorbereitet betritt er die Szene mit vollen Metallgeistern und zapft Schnelligkeit, Sinne, Gesundheit und Wachheit nach Bedarf. In Rollenspielszenen glänzt er als Bewahrer mit Tap Memory und Nützlicher Erinnerung, Tap Speed und Tap Sense helfen im Gespräch. Kampfvorteile verschafft er sich, kämpft aber nicht bis zum Tod und flieht lieber, statt sich in lange Kämpfe zu verstricken."}
    ]}
  ]},
  { id: "garnisonssoldat", t: "Garnisonssoldat", p: 230, ico: G + "ico-g8-garnisonssoldat", b: [
    {t:"figur", lage:"f", img:I + "s233-adversaries-01", k:"Tier 1 · Minion · beide Ären", auf:"Garnisonssoldaten sind geschickte, vielseitige Kämpfer, am tödlichsten in Gruppen und auf Distanz. Ob gegen einen korrupten Despoten oder zum Schutz eines Gouverneurs – sie sind geschult, in großen, schlagkräftigen Verbänden zu kämpfen, Personen und Schlüsselorte zu schützen oder in überwältigenden Reihen feindliche Linien zu durchbrechen. Angeheuert werden sie von Mächtigen und Reichen, die ganze Trupps stellen können. Sie gehören zu den wenigen, die im Kampf Metall tragen – ihre Zahl ist meist groß genug, um jeden Allomanten zu überwältigen, der sich leichtsinnig einem Heer stellt."},
    {t:"gegner", id:"garnisonssoldat", n:"Garnisonssoldat", tier:1, rolle:"Minion", typ:"Mittelgroßer Humanoid",
      att:{str:2,spd:2,int:2,wil:1,awa:2,pre:1}, def:{phy:14,cog:13,spi:13}, hp:"12 (9–15)", focus:3, inv:0, deflect:"2 (Brustplatte)", move:"25 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Athletics +3, Heavy Weaponry +4, Light Weaponry +4", g:"Discipline +3, Intimidation +2", s:"Perception +4"},
      merk:[["Minion","Die Angriffe des Garnisonssoldaten können nicht kritisch treffen, und er ist sofort besiegt, wenn er eine Verletzung erleidet."]],
      akt:[["Strike: Seitschwert","A1","Angriff +4, Reichweite 5 Fuß, 1W6 + 4 Keen-Schaden. Bei einem Treffer kann er außerdem Disengage als {FREI} nutzen."],
        ["Strike: Langbogen","A1","{ERA1} Angriff +4, Distanz 150/600 Fuß, 1W6 + 4 Keen-Schaden. Hatte er mindestens einen Vorteil, kann er bei einem Treffer 1 Focus für zusätzlich 1W6 Schaden ausgeben."],
        ["Strike: Repetiergewehr","A1","{ERA2} Angriff +4, Distanz 150/600 Fuß, 1W10 + 4 Keen-Schaden. Pierce: Dieser Schaden wird nicht durch Deflect gesenkt. Loaded [1]: Nachladen als {A1}."],
        ["Salve (Kostet 2 Focus)","REAKT","Trifft ein verbündeter Garnisonssoldat in 10 Fuß ein Ziel mit einem Fernangriff, kann dieser Soldat sofort einen Fernangriff gegen ein anderes Ziel in 5 Fuß um das erste ablegen."]]},
    {t:"leute", x:[{n:"Taktik", b:"Entschlossen und effizient: Garnisonssoldaten bündeln ihr Feuer auf einen starken Feind oder verteilen mit Salve den Schaden auf mehrere schwächere. Das Seitschwert erlaubt Stellungswechsel und Halten der Linie. Sie arbeiten im Verbund, lassen niemanden zurück und suchen gemeinsamen Sieg statt persönlichen Ruhm."}]}
  ]},
  { id: "ghostblood", t: "Geisterblüter {ERA2}", p: 231, ico: G + "ico-g8-ghostblood", b: [
    {t:"figur", lage:"f", img:I + "s234-adversaries-ghostblood-tactics-01", k:"Tier 3 · Rival · Ära 2", auf:"Die Geisterblüter, im ganzen Cosmere zu finden, sind eine geheime scadrianische Organisation zum Schutz Scadrials (siehe „Geisterblüter“ in Kapitel 5). Ihre Mitglieder bringen eine erstaunliche Vielfalt an Fähigkeiten mit und dienen als Spione, Sprachkundige, Erfinder, Chemiker, Kämpfer und mehr.",
      v:[["mb/figuren/aera2/ghostbloods","Geisterblüter"],["mb/figuren/aera1/kelsier","Kelsier"]]},
    {t:"gegner", id:"ghostblood", n:"Geisterblüter", tier:3, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:3,spd:5,int:2,wil:4,awa:3,pre:4}, def:{phy:18,cog:16,spi:17}, hp:"60 (48–72)", focus:6, inv:0, move:"40 Fuß", senses:"20 Fuß (Sicht)",
      fk:{k:"Agility +9, Light Weaponry +9, Stealth +8", g:"Deduction +6, Discipline +7, Intimidation +8", s:"Deception +8, Insight +7, Leadership +7, Perception +7"},
      merk:[["Gegen Gift gefeit","Vorteil auf Proben, Giftwirkungen zu widerstehen; eingehender Vital-Schaden sinkt um 2."],
        ["Spezialisierte Fähigkeiten","Vorteil auf Proben zu Infiltration und rosharanischen Fabrialen."],
        ["Einen Schritt voraus","Ist der Geisterblüter zu Szenenbeginn nicht Surprised, legt er eine Agility-Probe gegen die Spiritual-Verteidigung des wahrnehmbaren Feindes mit der höchsten ab. Bei Erfolg nutzt er {A2} vor der ersten Runde; bei Misserfolg oder ohne wahrnehmbaren Feind bewegt er sich vor der ersten Runde bis zu seiner Bewegungsrate (ohne Aktion)."]],
      akt:[["Strike: Aluminiummesser","A1","Angriff +9, Reichweite 5 Fuß oder Distanz 20/60 Fuß, 1W4 + 9 Keen-Schaden. Bei einem Treffer kann er 1 Focus ausgeben, damit das Ziel Afflicted [1W4 Vital] ist, bis es mindestens 1 Gesundheit zurückgewinnt."],
        ["Strike: Revolver (Aluminiumkugeln)","A1","Angriff +9, Distanz 20/80 Fuß, 1W6 + 9 Keen-Schaden. Pierce: Dieser Schaden wird nicht durch Deflect gesenkt. Loaded [6]: Nachladen als {A1}."],
        ["Schwäche ausnutzen","A3","Er nutzt einen seiner Strikes gegen ein Afflicted-Ziel mit Vorteil. Bei einem Treffer erleidet das Ziel zusätzlich 4W10 Vital-Schaden."],
        ["Furchteinflößende Gegenwart (Kostet 1 Focus)","REAKT","Bevor ein beeinflussbarer Feind in 30 Fuß Focus ausgibt, erhöht der Geisterblüter diese Kosten um 1."]]},
    {t:"leute", x:[
      {n:"In einer Kampagne", b:"Um die Bandbreite der Mitglieder darzustellen, lassen sich Merkmale und Aktionen anpassen – die Spezialisierung auf rosharanische Fabriale etwa durch Kultur oder Technik einer anderen Welt ersetzen. Manche scadrianischen Geisterblüter beherrschen eine Metallkunst (siehe Gegner-Module), Geisterblüter anderer Welten nutzen vielleicht Module aus anderen Weltenbüchern des Cosmere RPG."},
      {n:"Taktik", b:"Ein Geisterblüter schmiedet kluge Pläne, die in dramatische Aktionen münden; seine Furchteinflößende Gegenwart macht ihn in jeder Szene gefährlich. Im Kampf ergreift er mit Einen Schritt voraus die Initiative, vergiftet mit dem Aluminiummesser und richtet dann mit Schwäche ausnutzen großen Schaden an."}
    ]}
  ]},
  { id: "hazekiller", t: "Hazekiller", p: 232, ico: G + "ico-g8-hazekiller", b: [
    {t:"figur", lage:"f", img:I + "s236-adversaries-hazekiller-elite-01", k:"Tier 1 und 2 · Rival · beide Ären", auf:"Hazekiller sind Kämpfer, die darauf geschult sind, Allomanten zu jagen und zu töten. Sie tragen kein Metall, sondern Waffen, Rüstung und Strategien, die sie gegen Anwender der Metallkünste besonders tödlich machen. Vor der Catacendre beschäftigten reiche Adelshäuser sie neben ihren Wachen, gegen Allomanten wie gegen gewöhnliche Skaa-Rebellen; danach werden Mordtrupps als Söldner angeheuert oder schützen bedeutende Auftraggeber. Ausgerüstet werden sie, wie es ihre Gönner bezahlen können – Reiche wie das Set geben ihnen teure Aluminiumwaffen und -kugeln."},
    {t:"gegner", id:"hazekiller", n:"Hazekiller", tier:1, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:2,spd:3,int:1,wil:2,awa:3,pre:1}, def:{phy:15,cog:13,spi:14}, hp:"26 (21–31)", focus:4, inv:0, move:"30 Fuß", senses:"20 Fuß (Sicht)",
      fk:{k:"Agility +4, Athletics +5, Light Weaponry +5", g:"Deduction +3, Discipline +3", s:"Insight +4, Perception +4, Survival +4"},
      merk:[["Defensive Taktik","Der Hazekiller trägt einen Holzschild und kann Brace nutzen."],["Mordtrupp","Bonus auf Angriffs- und Schadenswürfe in Höhe der verbündeten Hazekiller in 20 Fuß (höchstens +5)."]],
      akt:[["Strike: Duellstock","A1","Angriff +5, Reichweite 5 Fuß, 1W8 + 5 Wucht-Schaden. Hatte er mindestens einen Vorteil, kann er bei einem Treffer 1 Focus für zusätzlich 1W8 Wucht-Schaden ausgeben."],
        ["Strike: Revolver (Aluminiumkugeln)","A1","{ERA2} Angriff +5, Distanz 20/80 Fuß, 1W6 + 5 Keen-Schaden. Pierce: Dieser Schaden wird nicht durch Deflect gesenkt. Loaded [6]: Nachladen als {A1}."],
        ["Schildstoß","A1","Athletics-Probe gegen die Physical-Verteidigung einer mittelgroßen oder kleineren Figur in 5 Fuß; bei Erfolg ist sie Prone."],
        ["Geist brechen (Kostet 1 Focus)","A2","Angriff gegen eine Prone-Figur. Bei einem Treffer verliert das Ziel statt des üblichen Schadens 1W4 Focus."],
        ["Allomanten stellen (Kostet 2 Focus)","REAKT","Nutzt eine wahrnehmbare Figur Drink Vial oder eine Aktion, die Investitur kostet, und bemerkt der Hazekiller es, bewegt er sich bis zur halben Bewegungsrate auf sie zu."]]},
    {t:"gegner", id:"hazekiller-elite", n:"Hazekiller-Elite", tier:2, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:3,spd:4,int:3,wil:3,awa:3,pre:2}, def:{phy:17,cog:16,spi:15}, hp:"47 (38–56)", focus:5, inv:0, move:"30 Fuß", senses:"20 Fuß (Sicht)",
      fk:{k:"Agility +5, Athletics +5, Light Weaponry +6", g:"Deduction +5, Discipline +6", s:"Insight +5, Perception +6, Survival +5"},
      merk:[["Defensive Taktik","Die Elite trägt einen Holzschild und kann Brace nutzen."],
        ["Geschärfte Sinne","Vorteil auf Proben, Allomantie zu bemerken oder jemanden als Allomanten zu erkennen. Weiß die Elite, dass emotionale Allomantie auf sie wirkt, kann sie die Wirkung für 1 Focus als {FREI} beenden."],
        ["Mordtrupp","Bonus auf Angriffs- und Schadenswürfe in Höhe der verbündeten Hazekiller in 20 Fuß (höchstens +5)."]],
      akt:[["Strike: Duellstock","A1","Angriff +6, Reichweite 5 Fuß, 1W8 + 6 Wucht-Schaden. Hatte sie mindestens einen Vorteil, kann sie bei einem Treffer 1 Focus für zusätzlich 2W8 Wucht-Schaden ausgeben."],
        ["Strike: Revolver (Aluminiumkugeln)","A1","{ERA2} Angriff +6, Distanz 20/80 Fuß, 1W6 + 6 Keen-Schaden. Pierce: Dieser Schaden wird nicht durch Deflect gesenkt. Loaded [6]: Nachladen als {A1}."],
        ["Schildstoß","A1","Athletics-Probe gegen die Physical-Verteidigung einer mittelgroßen oder kleineren Figur in 5 Fuß; bei Erfolg ist sie Prone."],
        ["Entkräftende Finte (Kostet 1 Focus)","A2","Ein Strike, der einen Allomanten ablenkt. Bei einem Treffer kann das Ziel statt Schaden zu nehmen bis zum Ende seines nächsten Zuges keine Investitur zurückgewinnen."],
        ["Geschliffene Instinkte","FREI","Vorteil auf den nächsten Angriff gegen eine Figur, von der sie weiß, dass sie Allomant ist."],
        ["Abwehren (Kostet 1 Focus)","REAKT","Bevor die Elite von einem Fernwaffenangriff eines wahrnehmbaren Feindes in 60 Fuß getroffen wird, hebt sie den Schild, und der Treffer wird zum Fehlschlag."]]},
    {t:"leute", x:[
      {n:"Technik", b:"Die Fähigkeiten lassen sich als die vielen spannenden Wege beschreiben, Allomantie zu vereiteln: Eine Kugel, die einen SC trifft, entpuppt sich dramatisch als Hazekiller-Geschoss. Eine gelungene Entkräftende Finte kann ein Gerät gegen einen bestimmten Allomanten sein, etwa eine Blendgranate, die die Sinne eines Zinnauge verwirrt."},
      {n:"Taktik", b:"Hazekiller kämpfen in sorgfältig abgestimmten Teams, oft unter einer Elite. Mit Allomanten stellen stürmen sie gemeinsam auf Allomanten zu und bleiben beisammen, um Mordtrupp zu nutzen; wirft einer einen Feind mit Schildstoß um, folgen die anderen mit Geist brechen. Die Elite erkennt dank Geschärfter Sinne Allomantie und widersteht ihr, verweigert mit Entkräftender Finte Investitur, wirft das Ziel mit Schildstoß um und richtet mit dem Duellstock zusätzlichen Schaden an."}
    ]}
  ]},
  { id: "chimaere", t: "Hämalurgische Chimäre {ERA2}", p: 234, ico: G + "ico-g8-chimaere", b: [
    {t:"figur", lage:"f", img:I + "s238-adversaries-adversaries-235-01", k:"Tier 3 · Minion und Rival · Ära 2", auf:"Einst Menschen, wurden hämalurgische Chimären durch Trellium-Stachel zu schrecklichen hämalurgischen Konstrukten. Die ersten schuf Bleeder, eine Kandra, die Hämalurgie aus langen Jahren im Dienst des Obersten Herrschers und durch ihre Verbindung zu Autonomy beherrschte. Sie gab das Wissen an das Set weiter, das die Wesen als Wächter seiner sensibelsten Anlagen einsetzt.",
      v:[["mb/figuren/aera2/set","Das Set"]]},
    {t:"gegner", id:"chimaere", n:"Hämalurgische Chimäre", tier:3, rolle:"Minion", typ:"Mittelgroßer Humanoid",
      att:{str:3,spd:3,int:1,wil:3,awa:3,pre:1}, def:{phy:16,cog:14,spi:14}, hp:"32 (26–38)", focus:5, inv:0, deflect:"3 (zähe Haut)", move:"30 Fuß", senses:"20 Fuß (Sicht)",
      fk:{k:"Agility +7, Athletics +7", g:"Intimidation +7", s:"Perception +7, Survival +7"},
      merk:[["Minion","Die Angriffe der Chimäre können nicht kritisch treffen, und sie ist sofort besiegt, wenn sie eine Verletzung erleidet."]],
      akt:[["Strike: Zahn und Klaue","A1","Angriff +7, Reichweite 5 Fuß, 1W6 + 7 Keen-Schaden. Bei einem Treffer zusätzlich 1W6 Keen-Schaden, wenn das Ziel Prone ist."],
        ["Grauenhafter Schrei (Kostet 2 Focus)","A2","Intimidation-Probe gegen die Cognitive-Verteidigung einer beeinflussbaren Figur in 5 Fuß. Bei Erfolg ist das Ziel Prone und verliert 1 Focus je hämalurgischer Chimäre in 5 Fuß um es."],
        ["Rudelinstinkt","FREI","In 5 Fuß einer verbündeten Chimäre kann sie Gain Advantage als {FREI} nutzen."],
        ["Schmerzhafte Raserei","FREI","Sie kann 5 Gesundheit verlieren, um ein zusätzliches {A1} zu erhalten."]]},
    {t:"gegner", id:"chimaere-leit", n:"Leittier der Chimären", tier:3, rolle:"Rival", typ:"Großer Humanoid",
      att:{str:5,spd:5,int:1,wil:4,awa:4,pre:2}, def:{phy:20,cog:15,spi:16}, hp:"60 (48–72)", focus:6, inv:0, deflect:"3 (zähe Haut; siehe Verdickter Schädel)", move:"40 Fuß", senses:"20 Fuß (Sicht)",
      fk:{k:"Agility +9, Athletics +9", g:"Intimidation +8", s:"Perception +8, Survival +8"},
      merk:[["Raserei","Unter halber Gesundheit rast die Chimäre: Einmal pro Runde kann sie in ihrem Zug 1 Focus für ein zusätzliches {A1} ausgeben."],
        ["Verdickter Schädel","Ihr Deflect gilt auch gegen Waffen mit Pierce, außer der Angriff erzielt eine Opportunity."],
        ["Unbeirrbare Jägerin","Einmal pro Szene kann die Chimäre (oder ein Führer, der sie befehligt) eine Figur als Beute bestimmen. Sie erhält Vorteil auf Proben, diese zu verfolgen oder anzugreifen. Sie hat immer nur eine Beute."]],
      akt:[["Strike: Krallen","A1","Angriff +9, Reichweite 5 Fuß, 2W8 + 9 Keen-Schaden. Bei einem Treffer gegen ein großes oder kleineres Ziel kann sie 1 Focus ausgeben, um es Prone zu werfen."],
        ["Zähne","A2","Angriff +9, Reichweite 5 Fuß, 2W6 + 9 Keen-Schaden. Bei einem Treffer zusätzlich 1W10 Keen-Schaden, wenn das Ziel Prone ist."],
        ["Grauenvolles Wesen","A2","Intimidation-Probe gegen die Cognitive-Verteidigung einer beeinflussbaren Figur in 30 Fuß. Bei Erfolg verliert das Ziel 1W4 Focus."],
        ["Rudelinstinkt","FREI","In 5 Fuß einer verbündeten Chimäre kann sie Gain Advantage als {FREI} nutzen."],
        ["Auf der Jagd","REAKT","Fällt ein Feind in 60 Fuß Prone, bewegt sich die Chimäre bis zu ihrer Bewegungsrate auf ihn zu."]]},
    {t:"leute", x:[
      {n:"Körper und Fähigkeiten", b:"Wie genau Chimären entstehen, ist kaum bekannt; man weiß nur, dass ihnen Trellium-Stachel mit einer unbekannten Eigenschaft eingesetzt werden. Das verdreht ihre Gestalt: lange, verrenkte Glieder, dicke Knochen, pechschwarze Augen und hundeartige Köpfe. Sie bewegen sich schnell auf allen vieren, beißen und kratzen mit scharfen Zähnen und Nägeln; die des Sets verfolgen Spuren wie Spürhunde. Wie viel Verstand und Bewusstsein bleibt, ist unterschiedlich."},
      {n:"In einer Kampagne", b:"Chimären sind tragische, grausige Opfer – Menschen, gegen ihren Willen der Hämalurgie unterworfen, damit das Set sie beherrscht. Ihr Anblick erschüttert gerade wegen dessen, wer sie waren und was sie verloren haben. Doch sie sind nicht von Natur aus böse: Die Verantwortung tragen jene, die ihnen das antun und sie kontrollieren."},
      {n:"Taktik", b:"Mit Rudelinstinkt und Grauenhaftem Schrei sind Chimären in Gruppen am gefährlichsten, ohne Leittier aber hektisch und ungeordnet. Der Schmerz treibt sie zu rasender Schnelligkeit; sie nutzen Schmerzhafte Raserei so oft wie möglich für Shove, Grapple oder gemeinsames Schreien. Das Leittier spürt Beute mit Unbeirrbare Jägerin auf, wirft sie mit den Krallen um und zerfetzt sie mit den Zähnen. Treffer stören es nicht – verwundet macht Raserei es stärker, und die Zusatzaktion bringt weitere Feinde zu Boden."}
    ]}
  ]},
  { id: "informant", t: "Informant", p: 236, ico: G + "ico-g8-informant", b: [
    {t:"figur", lage:"f", img:I + "s240-informant-peddles-01", k:"Tier 1 · Rival · beide Ären", auf:"Informanten haben selten hohe Ämter; ihre Macht sind Verbindungen, Wissen und Druckmittel. Berechnend und listig, entlocken sie Menschen genau die richtige Information – mal, um ihnen still zu helfen, mal, um sie zu vernichten. Vorsichtig und schlau, sind sie zu nützlich, um sie zu töten, und zu gut informiert, um sie einzuschüchtern."},
    {t:"gegner", id:"informant", n:"Informant", tier:1, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:0,spd:1,int:2,wil:2,awa:2,pre:1}, def:{phy:11,cog:14,spi:13}, hp:"22 (17–26)", focus:4, inv:0, move:"25 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Light Weaponry +2, Stealth +2", g:"Deduction +4, Lore +4", s:"Deception +2, Insight +4, Perception +4, Persuasion +3"},
      merk:[["Gut informiert","Wirf vor jeder Szene den Plot-Würfel. Bei {OPP} kennt der Informant eine für die SC nützliche Information, bei {KOMP} eine kompromittierende über einen der SC."],
        ["Gut vernetzt","Vorteil auf Proben zu Ort und Kreisen, aus denen er seine Informationen bezieht, etwa feine Gesellschaft oder Unterwelt."]],
      akt:[["Strike: Messer","A1","Angriff +2, Reichweite 5 Fuß oder Distanz 20/60 Fuß, 1W4 + 2 Keen-Schaden. Bei einem Treffer kann er 1 Focus für zusätzlich 2W4 Keen-Schaden ausgeben."],
        ["Feilschen","A1","Im Gespräch legt er eine Persuasion-Probe gegen die beeinflussbare Figur mit der höchsten Spiritual-Verteidigung ab. Bei Erfolg verliert jede Figur seiner Wahl im Gespräch 1 Focus."]]},
    {t:"tbl", h:"Begegnung mit einem Informanten: Opportunities und Complications", w:1, head:["","Beispiel"], rows:[
      ["{OPP}","Der Informant gibt zusätzliche Informationen umsonst. In der ersten Runde des nächsten Gesprächs oder Vorhabens erhalten zwei SC einen Vorteil auf ihre Proben."],
      ["{OPP}","Der Informant verrät versehentlich seine Zugehörigkeit zu einer Organisation oder die Identität einer seiner Quellen."],
      ["{OPP}","Starte das positive Ereignis „Dicke Freunde“ mit drei Feldern. Füllen die SC es mit Opportunities, treiben sie sofort ein Ziel zu diesem Informanten voran."],
      ["{KOMP}","Der Informant ist bis Szenenende Focused."],
      ["{KOMP}","Der Informant kann Gut informiert in dieser Szene ein zweites Mal nutzen: Bei {OPP} erhält er 1W4 Focus zurück, bei {KOMP} kommt ihm ein Schläger zu Hilfe."],
      ["{KOMP}","Starte das negative Ereignis „Harte Verhandlung“ mit drei Feldern. Füllt die SL es mit Complications, gibt der Informant den SC nur gegen Wucherpreise oder eine bedeutende Aufgabe, was sie wollen."]]},
    {t:"leute", x:[
      {n:"Handel mit Wissen", b:"Jeder Informant muss gut vernetzt und informiert sein. Er teilt sein Wissen für die Ziele seiner Organisation, für den Lebensunterhalt oder aus persönlichen Gründen – und seine Informationen sind immer gut, bis sie es absichtlich nicht mehr sind. Mancher belügt die SC gezielt, baut erst Vertrauen mit wichtigen Hinweisen auf und zieht ihnen im richtigen Moment den Teppich weg. Andere bleiben neutral und dienen nur sich selbst und ihrem Geldbeutel; mit Geld, Schutz oder verdienter Loyalität können sie mit der Zeit zur Gruppe halten."},
      {n:"Taktik", b:"Ein Informant nutzt Wissen, um Gewalt zu vermeiden. Im Gespräch hat er fast immer die Oberhand, denn Gut informiert gibt ihm stets ein Druckmittel. Er tauscht Wissen gegen gleichwertiges Wissen oder genug Geld, lässt sich kaum mehr entlocken, als er will, und versucht, weniger zu geben, als er bekommt – notfalls mit Feilschen. Im Kampf sucht er vor allem Sicherheit und verteidigt sich nur, wenn nötig, mit dem Messer."}
    ]}
  ]}
]);
})();
