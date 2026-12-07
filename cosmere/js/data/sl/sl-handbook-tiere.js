COS.kap("sl", { id: "tiere", buch: "sl-handbook", en: "Animal Companions", de: "Tiergefährten", p: 368, abschnitte: [
  { id: "uebersicht", t: "Übersicht", voll: 1, b: [{t:"kueb", art:"tiere", h:"Tiergefährten"}]},
  { id: "nutzung", t: "Tiergefährten nutzen", p: 368, b: [
    "Auf deinen Abenteuern durch Roshar kann dein Spielercharakter vielen Arten von Fauna begegnen, von winzigen Cremlings bis zu Megafauna wie den Greatshells (darunter der berüchtigte Chasmfiend). Vielleicht freundest du dich sogar mit einigen von ihnen an.",
    "Schließt du ein Ziel ab, kann dich die SL mit einem Tiergefährten belohnen; diese Belohnung erlaubt dir, ein bestimmtes Tier zu befreunden und abzurichten. Ein solcher Tiergefährte erfüllt zugleich die Voraussetzungen für das Talent Animal Bond des Hunter-Pfades.",
    "Dieser Anhang stellt Stat Blocks für einige der häufigsten Tiere Roshars vor, nach Tier geordnet. Danach folgen Hinweise, wie du sie für andere Tiere abwandelst. Zum Schluss steht ein besonderes Profil für ein einzigartiges Geschöpf: den Larkin.",
    {t:"dinge", sp:3, x:[
      {n:"Stat Block lesen", b:"Tiergefährten folgen den Regeln aus „Gegner einsetzen“ in Kapitel 13 dieses Buches. Wie andere Stat Blocks kann dein Gefährte auch die Aktionen, freien Aktionen und Reaktionen aus Kapitel 10 nutzen; zum Bewegen verwendet er etwa die Aktion Move. Die Stat Blocks im Stormlight World Guide sind mit Erlaubnis deiner SL ebenfalls als Gefährten möglich; siehe „Stat Blocks anpassen“."},
      {n:"Verhalten", b:"Wie andere NSC wird ein Tiergefährte von der SL gesteuert, es sei denn, ein Effekt (wie das Talent Animal Bond des Hunters) gibt dir die Möglichkeit, seine Handlungen zu bestimmen. Dein Gefährte handelt aber grundsätzlich in deinem Interesse und wie dein Charakter es verlangt, wird jedoch nie gegen seine eigenen Instinkte handeln."},
      {n:"Bei 0 Health", b:"Fällt dein Tiergefährte auf 0 Health, wird er Unconscious, ähnlich einem SC. Anders als ein SC kann er jedoch nicht freiwillig wieder zu Bewusstsein kommen. Er lässt sich nur wiederbeleben, indem er aus anderer Quelle mindestens 1 Health zurückgewinnt oder bei einer kurzen Rast einen Erholungswürfel wirft. Fällt dein Gefährte an einem Ort Unconscious, an dem er nicht sicher geborgen werden kann, entscheidet die SL, was mit ihm geschieht; je nach Umständen könnte er dauerhaft verloren sein."}
    ]}
  ]},
  { id: "tier1", t: "Gefährten für Tier 1", p: 368, b: [
    "Die folgenden Stat Blocks gibt es als Belohnung für Tiergefährten. Die empfohlenen Gefährten für Charaktere der Tier 1:",
    {t:"statg", x:[
      {t:"stat", n:"Axehound", tier:1, rolle:"Minion", typ:"Small Animal",
        att:{str:2, spd:2, int:0, wil:0, awa:3, pre:0}, def:{phy:14, cog:10, spi:13},
        hp:"12 (9–15)", focus:"2", inv:"0", move:"40 ft.", senses:"40 ft. (smell)",
        skills:["**Physical Skills:** Agility +4, Athletics +4, Stealth +3","**Spiritual Skills:** Perception +5, Survival +4"], lang:"keine",
        features:[
          ["Enhanced Senses","Der Axehound erhält Advantage auf Proben ohne Angriff, die auf Geruch beruhen."],
          ["Minion","Die Angriffe des Axehounds können keine kritischen Treffer erzielen, und er ist sofort besiegt, wenn er eine Verletzung erleidet."]
        ],
        actions:[
          ["Strike: Bite","A1","Attack +4, Reichweite 5 ft., ein Ziel. Graze: 2 (1W4) Keen-Schaden. Hit: 6 (1W4 + 4) Keen-Schaden; ist das Ziel Medium oder kleiner, kann der Axehound 1 Focus ausgeben, um es Prone zu werfen und sich dann bis zu 10 Fuß zu bewegen, während er das Ziel hinter sich herzieht."],
          ["Pack Instincts","FREI","Befindet sich der Axehound im Umkreis von 5 Fuß um einen Verbündeten, kann er die Aktion Gain Advantage als {FREI} nutzen."],
          ["On the Hunt","REAKT","Fällt ein Feind im Umkreis von 30 Fuß um den Axehound Prone, bewegt sich der Axehound bis zu 15 Fuß auf ihn zu."]
        ]},
      {t:"stat", n:"Chull", tier:1, rolle:"Rival", typ:"Large Animal", img:"regeln/tier-chull",
        att:{str:4, spd:0, int:0, wil:1, awa:3, pre:0}, def:{phy:14, cog:11, spi:13},
        hp:"30 (23–37)", focus:"3", inv:"0", deflect:"2 (Panzer)", move:"10 ft.", senses:"20 ft. (sight)",
        skills:["**Physical Skills:** Athletics +6","**Spiritual Skills:** Perception +5"], lang:"keine",
        features:[
          ["Beast of Burden","Die Tragkraft des Chulls beträgt 1.500 lb."],
          ["Plodding Pace","Der Chull kann die Aktion Move nur einmal pro Zug nutzen."]
        ],
        actions:[
          ["Strike: Pincer","A1","Attack +4, Reichweite 10 ft., ein Ziel. Graze: 3 (1W6) Keen-Schaden. Hit: 9 (1W6 + 6) Keen-Schaden."],
          ["Defense Curl","A2","Der Chull zieht Kopf und Beine ein, um sich bis zum Beginn seines nächsten Zuges zu verteidigen. Eingezogen steigt sein Deflect-Wert auf 6, und er kann die Aktion Brace nutzen, als stünde er in Deckung; er kann aber weder angreifen noch sich bewegen. Zu Beginn seines Zuges kann der Chull 1 Focus ausgeben, um diesen Effekt eine weitere Runde aufrechtzuerhalten."]
        ]},
      {t:"stat", n:"Mink", tier:1, rolle:"Rival", typ:"Small Animal",
        att:{str:1, spd:3, int:1, wil:0, awa:3, pre:1}, def:{phy:14, cog:11, spi:14},
        hp:"10 (8–12)", focus:"2", inv:"0", move:"30 ft.", senses:"40 ft. (smell)",
        skills:["**Physical Skills:** Agility +4, Stealth +5, Thievery +5","**Spiritual Skills:** Perception +5, Survival +4"], lang:"keine",
        features:[
          ["Enhanced Senses","Der Mink erhält Advantage auf Proben ohne Angriff, die auf Geruch beruhen."],
          ["Furtive","Schleichen macht den Mink nicht Slowed."],
          ["Nimble","Der Mink kann sich durch Felder von Feinden bewegen und seinen Zug im selben Feld wie ein williger Charakter beenden. Solange er dasselbe Feld wie ein anderer Charakter belegt, kann er nicht gegrazt werden, und Angriffe gegen ihn erhalten Disadvantage."]
        ],
        actions:[
          ["Strike: Bite","A1","Attack +4, Reichweite 5 ft., ein Ziel. Graze: 2 (1W4) Keen-Schaden. Hit: 6 (1W4 + 4) Keen-Schaden."],
          ["Pickpocket","A1","Der Mink legt eine Thievery-Probe gegen die Physical Defense eines Charakters im Umkreis von 5 Fuß ab. Bei Erfolg entwendet er dem Charakter heimlich einen Gegenstand unter 5 Pfund, den dieser weder trägt noch hält. Bei Misserfolg nimmt der Mink nichts, und das Ziel bemerkt den Diebstahlsversuch, es sei denn, der Mink gibt eine Opportunity oder 1 Focus aus, um unbemerkt zu bleiben."]
        ]}
    ]}
  ]},
  { id: "tier2", t: "Gefährten für Tier 2", p: 370, b: [
    "Die folgenden Gefährten empfehlen sich für Charaktere der Tier 2:",
    {t:"statg", x:[
      {t:"stat", n:"Skyeel", tier:1, rolle:"Minion", typ:"Medium Animal", img:"regeln/tier-skyeel",
        att:{str:2, spd:3, int:0, wil:1, awa:3, pre:0}, def:{phy:15, cog:11, spi:13},
        hp:"12 (9–15)", focus:"3", inv:"0", move:"10 ft., fly 30 ft., swim 40 ft.", senses:"20 ft. (sight)",
        skills:["**Physical Skills:** Agility +4, Stealth +4","**Spiritual Skills:** Perception +5, Survival +4"], lang:"keine",
        features:[
          ["Enhanced Senses","Der Skyeel erhält Advantage auf Proben ohne Angriff, die auf Sicht beruhen."],
          ["Minion","Die Angriffe des Skyeels können keine kritischen Treffer erzielen, und er ist sofort besiegt, wenn er eine Verletzung erleidet."],
          ["Slippery","Der Skyeel löst beim Schwimmen keine Reactive Strikes aus."]
        ],
        actions:[
          ["Bite","A1","Attack +4, Reichweite 5 ft., ein Ziel. Graze: 2 (1W4) Keen-Schaden. Hit: 6 (1W4 + 4) Keen-Schaden; ist das Ziel Medium oder kleiner, kann der Skyeel 1 Focus ausgeben, um seinen Körper um das Ziel zu schlingen. Tut er das, wird das Ziel Restrained, der Skyeel haftet am Ziel, und er kann seinen Bite nicht gegen ein anderes Ziel einsetzen, bis er das aktuelle losgelassen hat. Als {A1} kann das Restrained-Ziel oder ein Charakter im Umkreis von 5 Fuß eine Athletics-Probe gegen DC 12 ablegen; bei Erfolg muss der Skyeel das Ziel loslassen."],
          ["Dive Bomb","A2","Der Skyeel fliegt bis zu 60 Fuß auf ein Ziel am Boden zu, das er wahrnehmen kann, und nutzt dann seinen Bite gegen das Ziel. Dieser Angriff erhält Advantage. Nach dieser Aktion kann der Skyeel bis zum Ende der Szene nicht mehr fliegen."]
        ]},
      {t:"stat", n:"Horse", tier:2, rolle:"Rival", typ:"Small Animal",
        att:{str:3, spd:4, int:0, wil:1, awa:3, pre:1}, def:{phy:17, cog:11, spi:14},
        hp:"25 (19–31)", focus:"3", inv:"0", move:"40 ft.", senses:"20 ft. (sight)",
        skills:["**Physical Skills:** Agility +7, Athletics +6","**Spiritual Skills:** Perception +5"], lang:"keine",
        features:[
          ["Beast of Burden","Die Tragkraft des Pferdes beträgt 500 lb."]
        ],
        actions:[
          ["Strike: Hooves","A1","Attack +6, Reichweite 5 ft., ein Ziel. Graze: 3 (1W6) Impact-Schaden. Hit: 9 (1W6 + 6) Impact-Schaden."],
          ["Kick","A2","Attack +6, Reichweite 10 ft., ein Ziel. Graze: 4 (1W8) Impact-Schaden. Hit: 10 (1W8 + 6) Impact-Schaden; ist das Ziel Medium oder kleiner, wird es 10 Fuß zurückgestoßen."],
          ["Charge (Kosten: 1 Focus)","A2","Das Pferd bewegt sich bis zu seiner Bewegungsrate in gerader Linie, ohne Reactive Strikes auszulösen. Während dieser Bewegung kann es durch die Felder von Medium und kleineren Feinden ziehen und sie niedertrampeln. Jeder Medium oder kleinere Feind, dessen Feld das Pferd betritt, muss eine Athletics-Probe gegen DC 15 bestehen, sonst wird er Prone geworfen und erleidet 7 (2W6) Impact-Schaden."]
        ]}
    ]}
  ]},
  { id: "anpassen", t: "Stat Blocks anpassen", p: 371, b: [
    "Die Tierprofile aus den vorigen Abschnitten und dem World Guide sind nur eine kleine Auswahl der ikonischen Geschöpfe aus Roshars reicher Ökologie. Willst du andere Tiere in deinen Abenteuern darstellen, kannst du mit Erlaubnis deiner SL einen bestehenden Stat Block aus diesem Kapitel oder einen Gegner-Stat-Block aus dem Stormlight World Guide abwandeln.",
    "Benenne dazu den Stat Block in das gewünschte Tier um und erarbeite mit deiner SL, entweder neue Fertigkeiten, Features und Fähigkeiten hinzuzufügen oder bestehende zu ersetzen, sodass Werte entstehen, die gut zu diesem Tier passen. Entferne unbedingt Features, die nicht zum gewünschten Tier passen. Als Faustregel gilt: Für jede Fertigkeit, jedes vorteilhafte Feature oder jede eigene Aktion, die du dem Stat Block deines Gefährten hinzufügst, solltest du eine bestehende entfernen oder abschwächen. Sofern die SL nichts anderes sagt, soll der abgewandelte Stat Block nach den Änderungen etwa so mächtig sein wie zuvor. Nutzt dein Tiergefährte einen Gegner-Stat-Block aus dem Stormlight World Guide, entferne zudem den Abschnitt Opportunities und Complications, da er für Gefährten nicht gilt.",
    {t:"h4", x:"Beispiel-Features"},
    "Die folgenden Features helfen, verschiedene Fauna Roshars darzustellen. Manche bieten mehrere Optionen zur Wahl; solche Features kannst du mehrfach wählen und jedes Mal einen anderen Effekt nehmen. Du könntest etwa Aquatic und Climber wählen, was deinen Gefährten sowohl beim Schwimmen als auch beim Klettern betrifft. Sie sind als Anregung gedacht und nicht abschließend, also erarbeite mit deiner SL gern neue.",
    {t:"dinge", sp:3, x:[
      {n:"Aquatic / Climber / Furtive / Spry", hl:"eines wählen", b:"Schwimmen, Klettern, Schleichen oder schwieriges Gelände (eines wählen) macht das Tier nicht Slowed."},
      {n:"Carapace / Shell", b:"Erhöhe den Deflect-Wert des Tieres um +2."},
      {n:"Enhanced Senses", b:"Das Tier erhält Advantage auf Proben ohne Angriff, die auf seinem Primärsinn beruhen."},
      {n:"Evasive / Skyborn / Slippery", hl:"eines wählen", b:"Das Tier löst beim Bewegen, Fliegen oder Schwimmen (eines wählen) keine Reactive Strikes aus."},
      {n:"Fleet", b:"Erhöhe eine oder mehrere Bewegungsraten des Tieres um 10 Fuß."},
      {n:"Flight", b:"Gib dem Tier eine Flugrate von 30 Fuß."},
      {n:"Hearty", b:"Erhöhe die Health des Tieres um 10."},
      {n:"Jumper", b:"Das Tier kann ohne Probe doppelt so weit springen wie üblich."},
      {n:"Nimble", b:"Das Tier kann sich durch Felder von Feinden bewegen und seinen Zug im selben Feld wie ein williger Charakter beenden. Solange es dasselbe Feld wie ein anderer Charakter belegt, kann es nicht gegrazt werden, und Angriffe gegen es erhalten Disadvantage."},
      {n:"Skilled", b:"Das Tier erhält einen zusätzlichen Fertigkeitsrang in einer Fertigkeit deiner Wahl. Das steigt auf zwei zusätzliche Ränge, wenn du Tier 2 erreichst, und auf drei bei Tier 3."},
      {n:"Sleek", b:"Das Tier zählt beim Hindurchzwängen durch engere Räume als eine Größe kleiner."}
    ]},
    {t:"h4", x:"Beispiel-Aktionen"},
    "Willst du die Aktionen eines Stat Blocks besser an ein anderes Tier anpassen, kann das so einfach sein, wie die Aktion umzubenennen oder die Schadensart zu ändern. Für größere Änderungen bieten sich diese Ideen an:",
    {t:"dinge", sp:2, x:[
      {n:"Powerful Attack", b:"Erhöhe die Größe der Schadenswürfel eines Angriffs (zum Beispiel von W4 auf W6)."},
      {n:"Venomous Attack", b:"Füge einem Angriff diesen Effekt hinzu: Bei einem Hit kann das Tier 1 Focus ausgeben, damit das Ziel Afflicted [1W4 vital] wird, bis es mindestens 1 Health zurückgewinnt."}
    ]},
    {t:"h4", x:"Beispiele für abgewandelte Stat Blocks"},
    "Als Anregung für eigene Abwandlungen zeigt dieser Abschnitt Beispiele, wie du die bisherigen Stat Blocks zu einem neuen Tiergefährten umbaust. Alle hinzugefügten Features stehen unter „Beispiel-Features“.",
    {t:"dinge", sp:2, x:[
      {n:"Axehind", hl:"aus dem Horse", b:[{t:"ul", x:["Carapace hinzufügen (+2 Deflect).","Das Feature Jumper hinzufügen (verdoppelt die Sprungweite des Pferdes).","Die Aktion Kick entfernen.","Die Bewegungsrate um 10 Fuß senken (auf 30 Fuß)."]}]},
      {n:"Hunting Chicken (Hawk)", hl:"aus dem Skyeel", b:[{t:"ul", x:["Größe auf Small ändern.","Das Feature Fleet hinzufügen (Flugrate um 10 Fuß höher).","Das Feature Skyborn hinzufügen (keine Reactive Strikes beim Fliegen).","Den Bite stärker machen: Schadenswürfel von 1W4 auf 1W6 (siehe „Beispiel-Aktionen“).","Die Möglichkeit entfernen, beim Bite Focus für einen Zusatzeffekt auszugeben.","Die Schwimmrate entfernen.","Das Feature Slippery entfernen.","Die Aktion Dive Bomb ändern, sodass das Hunting Chicken 1 Focus ausgeben kann, um weiterzufliegen."]}]},
      {n:"Poison Cremling", hl:"aus dem Mink", b:[{t:"ul", x:["Carapace hinzufügen (+2 Deflect).","Den Bite giftig machen (siehe „Beispiel-Aktionen“).","Das Feature Enhanced Senses entfernen.","Das Feature Furtive entfernen."]}]},
      {n:"Sarpenth", hl:"aus dem Mink", b:[{t:"ul", x:["Das Feature Aquatic hinzufügen (Schwimmen ohne Slowed).","Das Feature Skilled hinzufügen (Fertigkeit: Intimidation).","Das Feature Sleek hinzufügen (Hindurchzwängen durch engere Räume).","Die Agility-Fertigkeitsränge entfernen.","Das Feature Enhanced Senses entfernen.","Das Feature Furtive entfernen."]}]}
    ]}
  ]},
  { id: "larkin", t: "Sondergefährte: Larkin", p: 372, b: [
    "Larkin sind stark gefährdete Geschöpfe, die vor der Era of Solitude mit den Knights Radiant verbunden waren. Diese geschmeidigen Krustentiere haben schmale Gesichter, Augen aus reinem Silber und Flügel, die sich aus ihrem Rücken entfalten. Ihr prägendstes Merkmal aber ist die Fähigkeit, sich von Investiture zu ernähren: Ein Larkin kann Light aus Edelsteinen, Fabrialen und sogar Lebewesen (wie Radiants und Fused) saugen. Man vermutet, dass sie auch andere Formen von Investiture verzehren können. Larkin können eine Weile von gewöhnlicher Nahrung leben, werden aber schwach und kränklich, wenn sie über längere Zeit kein Light zu sich nehmen.",
    "Heutige Larkin sind winzig, meist zwischen der Länge einer erwachsenen Hand und eines Unterarms. Hat ein Larkin jedoch in seinem Leben genug Investiture verzehrt, kann er in die Heimat seiner Vorfahren zurückgebracht werden, um die nächste Wachstumsstufe zu erreichen. So kann er größer und stärker werden; Gelehrte glauben, dass ein Larkin das mehrmals tun kann, bewiesen ist es aber nicht.",
    {t:"dinge", sp:2, x:[
      {n:"Einen Larkin erhalten", b:"Ein Larkin kann Charakteren jedes Tiers als Belohnung gegeben werden. Wegen seiner extremen Seltenheit ist es jedoch höchst unwahrscheinlich, dass mehr als ein Charakter einer Kampagne einen Larkin als Gefährten erhält."},
      {n:"Deinen Larkin wachsen lassen", b:"Bist du Tier 3 oder höher und hast einen Larkin als Gefährten, kann dir die SL das Ziel „Deinen Larkin wachsen lassen“ anbieten. Um es abzuschließen, musst du mit deinem Larkin die gefährliche Reise zu den Ruinen von Aimia wagen, ihn eine Bindung mit einer besonderen Art von Luckspren eingehen lassen und lebend zurückkehren. Die Tier-3-Belohnung dafür ist, dass dein Larkin sich zu einem Greater Larkin häutet."}
    ]},
    {t:"statg", x:[
      {t:"stat", n:"Larkin", rolle:"Special Companion", typ:"Small Animal", img:"regeln/tier-larkin",
        att:{str:1, spd:3, int:1, wil:2, awa:3, pre:1}, def:{phy:14, cog:13, spi:14},
        hp:"14 (12–16)", focus:"4", inv:"5", deflect:"2 (Carapace)", move:"30 ft., fly 20 ft.", senses:"20 ft. (sight)",
        skills:["**Physical Skills:** Agility +5","**Spiritual Skills:** Insight +4, Perception +5, Survival +4"], lang:"versteht jede Sprache Roshars, kann aber nicht sprechen",
        features:[["Weak Wings","Der Larkin kann in einem Zug nicht weiter fliegen als seine Flugrate, auch wenn er die Aktion Move erneut nutzt."]],
        actions:[
          ["Bite","A1","Attack +5, Reichweite 5 ft., ein Ziel. Graze: 2 (1W4) Keen-Schaden. Hit: 7 (1W4 + 5) Keen-Schaden, und der Larkin kann 2 Focus ausgeben, um sein Drain Light (ohne Aktion) auf dieses Ziel oder einen es erfüllenden Effekt anzuwenden. Die Agility-Probe dafür gelingt ihm automatisch."],
          ["Drain Light","A2","Ist der Larkin nicht bei voller Investiture, wählt er eines der folgenden Ziele im Umkreis von 5 Fuß und entzieht ihm Kraft:\\n◆ **Gegenstand mit Charges.** Ein Fabrial oder anderer Gegenstand mit Charges verliert 2 (1W4) Charges.\\n◆ **Gruppe von Spheres.** Bis zu 2 (1W4) infundierte Marks oder Broams in Reichweite verlieren das in ihnen infundierte Stormlight oder anderes Light.\\n◆ **Infundierter Gegenstand oder Charakter.** Das Ziel (oder der es erfüllende Effekt) verliert 2 (1W4) Investiture.\\nIst das Ziel ein Charakter oder ein von einem Charakter getragener oder gehaltener Gegenstand, muss der Larkin eine Agility-Probe gegen die Spiritual Defense des Charakters bestehen, sonst wird das Ziel nicht entzogen. Der Larkin gewinnt so viel Investiture zurück, wie er dem Ziel entzogen hat. Ein Charakter in Invested Shardplate kann auf diese Weise keine Investiture verlieren, doch die Shardplate selbst kann Charges verlieren."],
          ["Invested Healing","FREI","Der Larkin kann 1 Investiture ausgeben, um 5 (1W6 + 2) Health zurückzugewinnen."]
        ]},
      {t:"stat", n:"Greater Larkin", rolle:"Special Companion", typ:"Small Animal",
        att:{str:2, spd:5, int:2, wil:3, awa:4, pre:2}, def:{phy:17, cog:15, spi:16},
        hp:"42 (36–48)", focus:"5", inv:"6", deflect:"2 (Carapace)", move:"40 ft., fly 40 ft.", senses:"20 ft. (sight)",
        skills:["**Physical Skills:** Agility +8","**Cognitive Skills:** Discipline +5","**Spiritual Skills:** Insight +6, Perception +7, Persuasion +4, Survival +6"], lang:"versteht jede Sprache Roshars und kann kurze, einfache Sätze sprechen",
        features:[["Skyborn","Der Larkin löst beim Fliegen keine Reactive Strikes aus."]],
        actions:[
          ["Bite","A1","Attack +8, Reichweite 5 ft., ein Ziel. Graze: 7 (2W6) Keen-Schaden. Hit: 18 (2W6 + 11) Keen-Schaden, und der Larkin kann 1 Focus ausgeben, um sein Drain Light (ohne Aktion) auf dieses Ziel oder einen es erfüllenden Effekt anzuwenden. Die Agility-Probe dafür gelingt ihm automatisch."],
          ["Invested Enhancement (Kosten: 1 Investiture)","A1","Der Larkin wird bis zum Ende seines nächsten Zuges Enhanced [Strength +1] und Enhanced [Speed +1]. Das erhöht vorübergehend jede seiner Physical Skills um 1, auch Angriffs- und Schadenswürfe seines Bite. Am Ende jedes Zuges kann der Larkin 1 Investiture ausgeben, um den Effekt eine weitere Runde zu halten."],
          ["Drain Light","A2","Ist der Larkin nicht bei voller Investiture, wählt er eines der folgenden Ziele im Umkreis von 10 Fuß und entzieht ihm Kraft:\\n◆ **Gegenstand mit Charges.** Ein Fabrial oder anderer Gegenstand mit Charges verliert 3 (1W6) Charges.\\n◆ **Gruppe von Spheres.** Bis zu 3 (1W6) infundierte Marks oder Broams in Reichweite verlieren das in ihnen infundierte Stormlight oder anderes Light.\\n◆ **Infundierter Gegenstand oder Charakter.** Das Ziel (oder der es erfüllende Effekt) verliert 3 (1W6) Investiture.\\nIst das Ziel ein Charakter oder ein von einem Charakter getragener oder gehaltener Gegenstand, muss der Larkin eine Agility-Probe gegen die Spiritual Defense des Charakters bestehen, sonst wird das Ziel nicht entzogen. Der Larkin gewinnt so viel Investiture zurück, wie er dem Ziel entzogen hat. Ein Charakter in Invested Shardplate kann auf diese Weise keine Investiture verlieren, doch die Shardplate selbst kann Charges verlieren."],
          ["Invested Healing","FREI","Der Larkin kann 1 Investiture ausgeben, um 7 (1W6 + 4) Health zurückzugewinnen."]
        ]}
    ]}
  ]}
]});
