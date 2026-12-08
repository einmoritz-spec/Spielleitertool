/* Stonewalkers – Anhang A: Gegner, Teil 2 (S. 156–166) */
(function(){
var I = "gal/sl-stonewalkers/full/", G = "gal/sl-stonewalkers/ico-s-";
COS.abs("sl", "stonewalkers-8", [
  { id: "speermeister", t: "Speermeister", p: 156, ico: G + "k8-speermeister", b: [
    "In den vorinischen Nationen, in denen gewöhnlichen Soldaten Schwerter verboten sind, ist die Meisterschaft im Umgang mit dem Speer zur Kunst geworden.",
    {t:"gegner", id:"speermeister", n:"Speermeister", tier:2, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:3,spd:2,int:1,wil:3,awa:2,pre:1}, def:{phy:15,cog:14,spi:13},
      hp:"38 (30–46)", focus:5, inv:0, deflect:"1 (Leder)", move:"25 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Agility +5, Athletics +4, Heavy Weaponry +6, Light Weaponry +4", g:"Discipline +4, Intimidation +4", s:"Perception +5, Survival +3"}, lang:"je nach Kultur",
      merk:[["Defensiver Schwung","Der Speermeister kann seinen Langspeer defensiv führen und so die Aktion Brace nutzen, als hätte er einen Schild."],["Gnadenlos","Der Speermeister erhält einen zusätzlichen Vorteil auf Angriffe gegen Prone Ziele."]],
      akt:[
        ["Strike: Langspeer","A1","Angriff +6, Reichweite 10 Fuß, ein Ziel. **Graze:** 4 (1W8) Keen-Schaden. **Hit:** 10 (1W8 + 6) Keen-Schaden, und der Speermeister kann 1 Focus ausgeben, um das Ziel Prone zu werfen."],
        ["Tritt","A1","Angriff +4, Reichweite 5 Fuß, ein Ziel. **Graze:** 2 (1W4) Wucht-Schaden. **Hit:** 6 (1W4 + 4) Wucht-Schaden, und ist das Ziel Mittelgroß oder kleiner, kann der Speermeister 1 Focus ausgeben, um es 5 Fuß wegzustoßen."],
        ["Durchbohren (Kostet 1 Focus)","A2","Angriff +6, Reichweite 10 Fuß, bis zu zwei Ziele im Umkreis von 5 Fuß umeinander. **Graze:** 4 (1W8) Keen-Schaden. **Hit:** 10 (1W8 + 6) Keen-Schaden."]
      ]},
    {t:"box", h:"Taktik: Speermeister", b:["Ein Speermeister ist ein geschickter, vorsichtiger Kämpfer, der langsame Züge nimmt, um mehrfach anzugreifen. Er gibt Focus aus, um Ziele mit dem Langspeer Prone zu werfen, und greift dann vorrangig Prone Ziele an, um Gnadenlos auszunutzen. Kommt ein Feind zu nah, versucht der Speermeister, ihn mit dem Tritt wegzustoßen und einen Durchbohren-Angriff vorzubereiten. Hat er eine zusätzliche Aktion, nutzt er sie für Gain Advantage oder Brace, je nachdem, ob er sich in der Offensive oder Defensive findet."]}
  ]},
  { id: "speerinfanterie", t: "Speerinfanterie", p: 156, ico: G + "k8-speerinfanterie", b: [
    "Speerinfanterie sind einfache Frontkämpfer, die in unzähligen Heeren dienen, von den Alethi, die um die Zerbrochene Ebene ringen, bis zu den emulischen Truppen im Krieg der Achtzig.",
    {t:"gegner", img:I + "s159-adversaries-spearmaster-01", id:"speerinfanterie", n:"Speerinfanterie", tier:1, rolle:"Minion", typ:"Mittelgroßer Humanoid",
      att:{str:2,spd:2,int:1,wil:1,awa:2,pre:1}, def:{phy:14,cog:12,spi:13},
      hp:"14 (11–17)", focus:3, inv:0, deflect:"2 (Kette)", move:"25 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Athletics +4, Heavy Weaponry +4, Light Weaponry +3", g:"Discipline +2, Intimidation +3", s:"Perception +4"}, lang:"je nach Kultur",
      merk:[
        ["Minion","Die Angriffe der Speerinfanterie können nicht kritisch treffen, und sie ist sofort besiegt, wenn sie eine Verletzung erleidet."],
        ["Militärdrill","Zu Beginn jeder Szene erhält die Speerinfanterie, wenn sie ihren Schild hat und nicht Surprised ist, bis zum Beginn ihres ersten Zuges die Vorteile der Aktion Brace."],
        ["Militärtaktik","Einmal pro Runde kann die Speerinfanterie 1 zusätzlichen Focus ausgeben, um die Reaktion Aid oder Reactive Strike zu nutzen, ohne ihr {REAKT} zu verbrauchen."]],
      akt:[
        ["Strike: Kurzspeer","A1","Angriff +3, Reichweite 5 Fuß, ein Ziel. **Graze:** 4 (1W8) Keen-Schaden. **Hit:** 7 (1W8 + 3) Keen-Schaden, und ist das Ziel Prone, nimmt es zusätzlich 4 (1W8) Keen-Schaden."],
        ["Strike: Kurzbogen","A1","Angriff +3, Distanz 80/320 Fuß, ein Ziel. **Graze:** 3 (1W6) Keen-Schaden. **Hit:** 6 (1W6 + 3) Keen-Schaden."],
        ["Schildstoß","A1","Die Speerinfanterie macht eine Athletics-Probe gegen die körperliche Verteidigung des Ziels und wirft es bei Erfolg Prone."]
      ]},
    {t:"box", h:"Taktik: Speerinfanterie", b:["Speerinfanterie wirft Feinde mit dem Schildstoß um und sticht dann mit dem Kurzspeer zu. Ihre Militärtaktik kann dazu dienen, fliehende Ziele festzunageln oder Kameraden zu stärken, je nachdem, wie die Schlacht läuft."]}
  ]},
  { id: "stormform", t: "Stormform Regal", p: 158, ico: G + "k8-stormform", b: [
    "Ein Sänger kann Stormform, eine Regal-Form der Macht, erreichen, indem er einen Sturmsprengsel bindet. Stormform Regals haben einen unauffälligen Panzer und stachelbewehrte Rüstung. Die Luft um Stormform-Sänger ist oft von Blitzen roten Lichts elektrisiert.",
    "Stormform ist bemerkenswert anfällig gegen Wasser. Der Kontakt mit einer kleinen Menge schwächt nur ihre Kontrolle über ihre Blitzkräfte, doch wird ein Stormform-Sänger durchnässt, kann er keine Blitze beschwören, bis er getrocknet ist.",
    {t:"gegner", img:I + "s161-adversaries-stormform-regal-01", id:"stormform", n:"Stormform Regal", tier:2, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:2,spd:4,int:2,wil:4,awa:1,pre:3}, def:{phy:16,cog:16,spi:14},
      hp:"40 (30–50)", focus:6, inv:5, deflect:"1 (Panzer)", move:"30 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Agility +7, Athletics +5, Light Weaponry +6", g:"Discipline +6, Intimidation +7", s:"Perception +4"}, lang:"je nach Kultur",
      merk:[
        ["Wasserschwäche","Solange der Stormform von Wasser durchnässt ist, kann er weder Blitzschlag noch Elektrische Ladung nutzen."],
        ["Stachelpanzer","Solange der Stormform durch die Aktion Grapple oder einen ähnlichen Effekt Restrained ist, ist der Charakter, der ihn festhält, Afflicted [1W8 Keen]."]],
      akt:[
        ["Strike: Kurzspeer","A1","Angriff +6, Reichweite 5 Fuß oder Distanz 20 Fuß, ein Ziel. **Graze:** 4 (1W8) Keen-Schaden. **Hit:** 10 (1W8 + 6) Keen-Schaden."],
        ["Blitzschlag (Kostet 1 Investitur)","A2","Angriff +7, Distanz 60 Fuß, ein Ziel. Dieser Angriff erhält Nachteil, es sei denn, der Regal gibt 1 Focus aus, um ihn zu ignorieren. **Graze:** 8 (2W8) Energie-Schaden. **Hit:** 15 (2W8 + 7) Energie-Schaden."],
        ["Sturmsprung (Kostet 1 Investitur)","A1","Der Regal springt bis zu 60 Fuß. Landet er im Umkreis von 5 Fuß um einen Feind, kann er die Aktion Gain Advantage als ▷ nutzen."],
        ["Elektrische Ladung","FREI","Nachdem der Regal die Aktion Move genutzt hat, ist er bis zum Beginn seines nächsten Zuges elektrisch geladen. Geladen ist er immun gegen Energie-Schaden, und wann immer der geladene Regal von einem Angriff eines Feindes im Umkreis von 5 Fuß getroffen wird, nimmt der Angreifer 4 (1W8) Energie-Schaden."]
      ]},
    {t:"box", h:"Taktik: Stormform Regal", b:["Ein Stormform Regal ist ein listiger Gegner, spezialisiert darauf, Distanzen zu überbrücken und sich zu verteidigen. Er springt mit Sturmsprung zu einem schwach wirkenden Feind, in der Hoffnung, ihn zu Angriffen zu verleiten, die ihm durch die Elektrische Ladung selbst Schaden zufügen. Währenddessen wechselt der Regal zwischen Kurzspeer und Blitzschlag, um verletzte Feinde niederzustrecken."]}
  ]},
  { id: "taszo", t: "Taszo-son-Clutio", p: 159, ico: G + "k8-taszo", b: [
    "Taszo ist ein ernster, wissbegieriger Schin-Mensch. Als Stone Shaman ist Taszo im Kampf und in der Selbstverteidigung geübt. Er verließ Schinovar mit einem Konvoi auf einer entscheidenden Mission, Talns Ehrenklinge zurückzuholen. Nach einem tödlichen Angriff auf seinen Konvoi blieb Taszo als einziger Überlebender seiner ursprünglichen Gruppe.",
    {t:"gegner", img:I + "s162-features-01", id:"taszo", n:"Taszo", tier:1, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:0,spd:3,int:1,wil:2,awa:2,pre:1}, def:{phy:13,cog:13,spi:13},
      hp:"17 (14–20)", focus:4, inv:0, move:"30 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Agility +3, Light Weaponry +3", g:"Lore +2, Deduction +2, Discipline +4", s:"Insight +4, Perception +4, Persuasion +3"}, lang:"Alethi, Schin",
      merk:[["Entschlossen","Nachdem Taszo Focus ausgegeben hat, um der Beeinflussung eines Charakters zu widerstehen, verliert dieser Charakter 1 Focus."],["Gebrochener Arm","Taszo kann nur eine Hand benutzen."]],
      akt:[
        ["Strike: Seitschwert","A1","Angriff +3, Reichweite 5 Fuß, ein Ziel. **Graze:** 3 (1W6) Keen-Schaden. **Hit:** 8 (1W6 + 3) Keen-Schaden."],
        ["Ein Freund in der Not (Kostet 1 Focus)","REAKT","Scheitert ein Verbündeter im Umkreis von 5 Fuß um Taszo bei einer Probe, fügt Taszo dem Probenergebnis eine Opportunity hinzu."]
      ]},
    {t:"box", h:"Taktik: Taszo", b:["Taszo will hilfreich sein, ist aber das Kämpfen mit gebrochenem Arm nicht gewohnt. Er unterstützt, wer am meisten bedroht ist, und gibt seinen Focus für Ein Freund in der Not aus, um Verbündeten in schwierigen Lagen zu helfen."]}
  ]},
  { id: "dieb", t: "Dieb", p: 160, ico: G + "k8-dieb", b: [
    "Im Schatten der städtischen Zentren Roschars lauern viele gewöhnliche Kriminelle, darunter Diebe und Taschendiebe.",
    {t:"gegner", img:I + "s163-adversaries-thief-01", id:"dieb", n:"Dieb", tier:1, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:1,spd:3,int:2,wil:1,awa:2,pre:1}, def:{phy:14,cog:13,spi:13},
      hp:"20 (16–24)", focus:3, inv:0, deflect:"1 (Leder)", move:"30 Fuß", senses:"20 Fuß (Sicht)",
      fk:{k:"Agility +5, Light Weaponry +5, Stealth +5, Thievery +5", s:"Deception +3, Perception +4, Persuasion +3"}, lang:"je nach Kultur",
      merk:[
        ["Flinke Finger","Löst ein Charakter eine Reactive Strike des Diebes aus, kann der Dieb stattdessen seinen Taschendiebstahl als REAKT nutzen (ohne Focus für eine Reactive Strike auszugeben)."],
        ["Verschwindetrick","Am Ende des Zuges des Diebes kann er, wenn er in Deckung oder in einem Bereich ist, in dem der Hauptsinn seiner Feinde behindert ist, eine Stealth-Probe mit Vorteil (keine Aktion nötig) gegen die spirituelle Verteidigung jedes Feindes machen, der ihn wahrnimmt. Jeder Feind, gegen den er Erfolg hat, verliert ihn aus den Augen und kann ihn nicht mehr wahrnehmen, bis der Dieb angreift oder eine andere Aktion nutzt, die ihn verraten würde."]],
      akt:[
        ["Strike: Dolch","A1","Angriff +5, Reichweite 5 Fuß oder Distanz 20/60 Fuß, ein Ziel. **Graze:** 2 (1W4) Keen-Schaden. **Hit:** 7 (1W4 + 5) Keen-Schaden.\nBei einem Hit oder Graze nimmt ein Disoriented Ziel zusätzlich 2 (1W4) Keen-Schaden."],
        ["Desorientierende Ablenkung (Kostet 1 Focus)","A1","Der Dieb wirft Sand, Mehl oder Ähnliches, um Feinde abzulenken und zu verwirren. Jeder Feind im Umkreis von 10 Fuß muss eine Agility-Probe gegen SG 13 bestehen, sonst ist er bis zum Ende des nächsten Zuges des Diebes Disoriented."],
        ["Taschendiebstahl (Kostet 2 Focus)","A2","Der Dieb versucht, die Habseligkeiten eines Humanoiden im Umkreis von 5 Fuß zu durchwühlen, und macht eine Thievery-Probe im Wettstreit mit der Perception des Ziels. Ist das Ziel Disoriented, erhält es Nachteil auf seine Probe. Gelingt dem Dieb die Probe, kann er bis zu 50 Marks oder einen Gegenstand stehlen, den das Ziel weder führt noch trägt."],
        ["Glitschig","REAKT","Nachdem ein Feind eine Aktion Move im Umkreis von 5 Fuß um den Dieb beendet hat, kann der Dieb die Aktion Disengage als REAKT nutzen. Beendet der Dieb diese Bewegung in Deckung oder in einem Bereich, in dem der Hauptsinn eines Feindes behindert ist, erhalten die von dieser Deckung oder den behinderten Sinnen betroffenen Feinde bis zum Ende des nächsten Zuges des Diebes Nachteil auf Angriffe gegen ihn."]
      ]},
    {t:"box", h:"Taktik: Dieb", b:["Ein Dieb beginnt mit der Desorientierenden Ablenkung und – will er einem Kampf aus dem Weg gehen – schließt sofort den Taschendiebstahl an, um seine Beute zu stehlen. Im Kampf ist die Desorientierende Ablenkung ebenso nützlich, um seine Dolchstiche tödlicher zu machen. Wird er festgenagelt, flieht er mit Glitschig."]}
  ]},
  { id: "berserker", t: "Mitreißungs-Berserker", p: 161, ico: G + "k8-berserker", b: [
    "Die Mitreißung ist ein Phänomen, beschrieben als verzehrendes Verlangen, zu wetteifern und zu siegen. Am häufigsten wird er von alethischen Soldaten gesucht und erlebt. Wer sich in der Hitze der Schlacht der Mitreißung hingibt, ist ein Mitreißungs-Berserker.",
    {t:"gegner", img:I + "s164-adversaries-thrill-berserker-tactics-01", id:"berserker", n:"Mitreißungs-Berserker", tier:1, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:2,spd:2,int:1,wil:3,awa:2,pre:2}, def:{phy:14,cog:14,spi:14},
      hp:"22 (18–26)", focus:5, inv:0, deflect:"2 (Brustpanzer)", move:"25 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Athletics +4, Heavy Weaponry +4, Light Weaponry +3", g:"Intimidation +5", s:"Leadership +3, Perception +4"}, lang:"je nach Kultur",
      merk:[["Ansteckender Mitreißung","Würfelt ein Feind bei einer Angriffsprobe gegen den Berserker eine {KOMP}, erhält der Feind einen Bonus von +3 auf diesen W20-Wurf. Ob der Angriff trifft oder verfehlt: Befinden sich andere Charaktere im Umkreis von 5 Fuß um den Berserker, muss der Feind einen davon wählen. Der Angriff des Feindes streift auch den gewählten Charakter (ohne Focus auszugeben)."]],
      akt:[
        ["Strike: Langschwert","A1","Angriff +4, Reichweite 5 Fuß, ein Ziel. **Graze:** 4 (1W8) Keen-Schaden. **Hit:** 8 (1W8 + 4) Keen-Schaden, und ist das Ziel Prone, nimmt es zusätzlich 4 (1W8) Schaden."],
        ["Strike: Dolch","A1","Angriff +3, Distanz 20/60 Fuß, ein Ziel. **Graze:** 2 (1W4) Keen-Schaden. **Hit:** 5 (1W4 + 3) Keen-Schaden."],
        ["Schildstoß (Kostet 1 Focus)","A1","Der Berserker macht eine Athletics-Probe gegen die körperliche Verteidigung eines großen oder kleineren Charakters im Umkreis von 5 Fuß und wirft ihn bei Erfolg Prone."],
        ["Berserkerwut (Kostet 2 Focus)","FREI","Die Mitreißung wallt im Berserker auf. Sein nächster Strike zielt auf jeden Charakter im Umkreis von 5 Fuß und verursacht bei einem Hit zusätzlich 3 (1W6) Schaden."],
        ["Ausfall (Kostet 1 Focus)","REAKT","Nachdem der Berserker von einem Feind im Umkreis von 5 Fuß angegriffen wurde, verursacht der Berserker dem Angreifer 4 (1W8) Keen-Schaden."]
      ]},
    {t:"box", h:"Taktik: Mitreißungs-Berserker", b:["Ein Mitreißungs-Berserker stürzt sich in die Schlacht, unbeirrt von gewaltigen Feinden und sorgfältigen Befestigungen. Er kämpft mit beängstigender Wildheit und bahnt sich mit Berserkerwut und Schildstoß seinen Weg, gleich ob Freund oder Feind im Weg steht."]}
  ]},
  { id: "veth", t: "Veth", p: 162, ico: G + "k8-veth", b: [
    "Veth ist ein alethischer Mensch, der Ylts Aufstieg unter Pailiahs Jüngern miterlebte und schwor, bei der Beschaffung der Ehrenklinge zu helfen. Er glaubt unerschütterlich an Ylts Vision für die Zukunft der Eyes of Pala. Veth hat Jahre damit verbracht, einen Kampfstil zu verfeinern, der seine blitzschnellen Reflexe und seine Fähigkeit, Gegner zu lesen, nutzt, und macht ihn selbst in Unterzahl zu einem tödlichen Feind.",
    {t:"gegner", img:I + "s165-adversaries-01", id:"veth", n:"Veth", tier:1, rolle:"Boss", typ:"Mittelgroßer Humanoid",
      att:{str:2,spd:2,int:1,wil:1,awa:3,pre:2}, def:{phy:14,cog:12,spi:15},
      hp:"40 (32–48)", focus:3, inv:0, move:"25 Fuß", senses:"20 Fuß (Sicht)",
      fk:{k:"Athletics +3, Light Weaponry +3, Stealth +4", g:"Discipline +3", s:"Insight +5, Perception +5"}, lang:"Alethi, Iriali",
      merk:[
        ["Boss","Veth kann in jeder Runde sowohl einen schnellen als auch einen langsamen Zug nehmen. Nachdem ein Feind einen Zug beendet hat, kann Veth 1 Focus ausgeben, um sofort ein zusätzliches A1 oder FREI zu nutzen. Außerdem kann er in seinem Zug 1 Focus ausgeben, um eine Condition von sich zu entfernen."],
        ["Gezielte Hiebe","Solange Veth einen Vorteil auf einen Angriff hat, ignoriert er beim Schaden Deflect."]],
      akt:[
        ["Strike: Seitschwert","A1","Angriff +3, Reichweite 5 Fuß, ein Ziel. **Graze:** 3 (1W6) Keen-Schaden. **Hit:** 6 (1W6 + 3) Keen-Schaden."],
        ["Vorteil ausnutzen","A1","Veth bewegt sich bis zu seiner Bewegungsrate. Bewegt er sich mindestens 10 Fuß und beendet diese Bewegung im Umkreis von 5 Fuß um einen Feind, den er in dieser Runde noch nicht angegriffen hat, löst diese Bewegung keine Reactive Strikes aus, und er macht eine Perception-Probe gegen die spirituelle Verteidigung des Ziels. Bei Erfolg erhält Veth einen Vorteil auf seinen nächsten Angriff gegen das Ziel."],
        ["Einsichtige Verteidigung","FREI","Veth macht eine Insight-Probe gegen die spirituelle Verteidigung eines Ziels, das er im Umkreis von 60 Fuß wahrnimmt. Bei Erfolg kann das Ziel 1 Minute lang keinen Vorteil auf Angriffe gegen Veth erhalten, oder bis Veth diese freie Aktion auf ein anderes Ziel anwendet."],
        ["Intuitive Umlenkung (Kostet 1 Focus)","REAKT","Bevor ein Angriff Veth verfehlt, kann er bewirken, dass der Angriff stattdessen ein Ziel im Umkreis von 5 Fuß um ihn trifft. Dieses Ziel darf nicht der Charakter sein, der ihn angegriffen hat."]
      ]},
    {t:"box", h:"Taktik: Veth", b:["Veth nutzt Einsichtige Verteidigung gegen die offensichtlichste Kampfbedrohung und stellt sie dann im Nahkampf. Er gibt rasch Focus aus, um zusätzliche Züge zu gewinnen, und wechselt mit Vorteil ausnutzen zu zweitrangigen Zielen. Um von seinen Gezielten Hieben zu profitieren, bevorzugt er Ziele, gegen die er einen Vorteil hat, etwa Prone Ziele. Wird er mit Fernangriffen bedrängt, nutzt er die Intuitive Umlenkung, damit jeder verfehlte Angriff seine Feinde trifft."]}
  ]},
  { id: "warform", t: "Warform-Sänger", p: 163, ico: G + "k8-warform", b: [
    "In den brutalen Zusammenstößen auf den Zerbrochene Ebene haben die meisten Sänger Warform angenommen, eine Sänger-Form, die der Brutalität des Kampfes angepasst ist. Warform-Sänger haben dicke Panzerrüstung, und ihre Kraft und Ausdauer sind größer als die von Sängern anderer Formen.",
    {t:"gegner", img:I + "s166-adversaries-movement-25-ft-01", id:"warform", n:"Warform-Sänger", tier:1, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:3,spd:1,int:1,wil:2,awa:2,pre:2}, def:{phy:14,cog:13,spi:14},
      hp:"24 (20–28)", focus:4, inv:0, deflect:"2 (Panzer)", move:"25 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Athletics +5, Heavy Weaponry +4, Light Weaponry +3", g:"Discipline +5, Intimidation +4", s:"Leadership +4, Perception +4"}, lang:"je nach Kultur",
      merk:[["Äußerer Panzer","Der Warform kann seinen Panzer wie einen Schild nutzen und so die Aktion Brace einsetzen."],["Kampferfahrung","Der Warform kann seine Aktion Strike in seinem Zug zweimal nutzen."]],
      akt:[
        ["Strike: Axt","A1","Angriff +4, Reichweite 5 Fuß, ein Ziel. Der Warform kann vor oder nach diesem Angriff bis zu 10 Fuß springen. **Graze:** 3 (1W6) Keen-Schaden. **Hit:** 7 (1W6 + 4) Keen-Schaden."],
        ["Strike: Kurzbogen","A1","Angriff +3, Distanz 100 Fuß, ein Ziel. **Graze:** 3 (1W6) Keen-Schaden. **Hit:** 6 (1W6 + 3) Keen-Schaden."],
        ["Warpair-Abstimmung (Kostet 1 Focus)","REAKT","Nachdem ein anderer Warform im Umkreis von 5 Fuß um diesen Warform die Aktion Move genutzt hat, bewegt sich dieser Warform bis zu seiner Bewegungsrate und beendet seine Bewegung im Umkreis von 5 Fuß um den anderen Warform."]
      ]},
    {t:"box", h:"Taktik: Warform-Sänger", b:["Ein Warform-Sänger ist ein brutal effizienter Kämpfer, besonders im Verbund mit seinem Warpair – einem anderen Warform-Sänger. Warpairs fallen mit ihrer Warpair-Abstimmung gemeinsam über ein Ziel her und fällen es mit mehreren Axtangriffen dank ihrer Kampferfahrung. In einer Klemme verlässt sich der Warform-Sänger auf seinen Äußeren Panzer, um dem Ansturm standzuhalten, während sein Warpair weiterkämpft."]}
  ]},
  { id: "ylt", t: "Ylt", p: 164, ico: G + "k8-ylt", b: [
    "Ylt ist ein arroganter iralischer Wahrheitswächter, gebunden an den Enlightened-Dunstsprengsel Tyche. Als einflussreicher Anführer der Eyes of Pala arbeitet er eng mit Pailiah zusammen, um Talns Ehrenklinge zu sichern – doch seine Zukunftssicht hat weit ehrgeizigere Pläne geweckt, und er wagt nun davon zu träumen, einen Herold zu verdrängen. Mehr zu Ylt steht unter „Bedeutende Figuren“ in der Einführung dieses Buchs.",
    {t:"gegner", img:I + "s167-adversaries-ylts-tactics-01", id:"ylt", n:"Ylt", tier:1, rolle:"Boss", typ:"Mittelgroßer Humanoid",
      att:{str:2,spd:3,int:3,wil:3,awa:3,pre:4}, def:{phy:15,cog:16,spi:17},
      hp:"80 (66–94)", focus:5, inv:6, move:"30 Fuß", senses:"20 Fuß (Sicht)",
      fk:{k:"Light Weaponry +5", g:"Deduction +6, Discipline +6", s:"Insight +5, Leadership +6, Perception +5", w:"Kohäsion +6 (3 Ränge), Illumination +6 (2 Ränge), Progression +5 (2 Ränge), Tension +5 (3 Ränge)"}, lang:"Alethi, Iriali",
      merk:[
        ["Boss","Ylt kann in jeder Runde sowohl einen schnellen als auch einen langsamen Zug nehmen. Nachdem ein Feind einen Zug beendet hat, kann Ylt 1 Focus ausgeben, um sofort ein zusätzliches A1 oder FREI zu nutzen. Außerdem kann er in seinem Zug 1 Focus ausgeben, um eine Condition von sich zu entfernen."],
        ["Fließende Erde","Nachdem Ylt den Woge der Kohäsion genutzt hat, kann er sofort Springender Stein auf sich selbst anwenden (keine Aktion oder Investitur nötig), doch das gewährt keinen Vorteil auf seinen nächsten Angriff."],
        ["Talns Ehrenklinge","Ylt ist an die Ehrenklinge des Herolds Taln gebunden. Verliert er die Waffe, kann er sie als A1 beschwören, und sie erscheint zu Beginn seines nächsten schnellen Zuges wieder in seiner Hand. Solange er sie nicht führt, kann er die Wogen der Kohäsion und Tension nicht nutzen (auch nicht Springender Stein, Steinspeer und Spannungsparade)."]],
      akt:[
        ["Strike: Ehrenklinge","A1","Angriff +5, Reichweite 5 Fuß, ein Ziel. **Graze:** 11 (2W10) Geist-Schaden. **Hit:** 16 (2W10 + 5) Geist-Schaden."],
        ["Steinspeer (Kostet 1 Investitur)","A2","Kohäsion-Angriff +6, Distanz 60 Fuß, ein Ziel. **Graze:** 9 (2W8) Wucht-Schaden. **Hit:** 15 (2W8 + 6) Wucht-Schaden, und Ylt kann eine Opportunity ausgeben, um das Ziel Prone zu werfen."],
        ["Illusorisches Aufflammen (Kostet 1 Investitur)","A1","Ylt zielt auf einen Feind, den er seit dem Ende seines letzten Zuges mit einem Nahkampfangriff getroffen hat, und macht eine Illumination-Probe gegen dessen spirituelle Verteidigung. Bei Erfolg ist das Ziel bis zum Ende seines nächsten Zuges Disoriented."],
        ["Odiöse Vision (Kostet 1 Investitur)","A1","Ylt hüllt sich in eine Vision, in der er in goldener Illumination glüht. An sein grenzenloses Potenzial erinnert, erhält er 1W4 Focus zurück."],
        ["Springender Stein (Kostet 1 Investitur)","A1","Ylt erschafft mit Kohäsion eine Steinsäule, die ihn oder einen willigen Charakter im Umkreis von 15 Fuß in die Luft schleudert. Dieser Charakter landet in einem Feld bis zu 15 Fuß entfernt, ohne Reactive Strikes auszulösen, und ist seine nächste Aktion in diesem Zug ein Nahkampfangriff, erhält dieser einen Vorteil."],
        ["Nachwachsen (Kostet 1 Investitur)","A2","Ylt stellt sich selbst oder einem anderen Charakter, den er berühren kann, 1W6 + 5 Gesundheit wieder her."],
        ["Regenerate (Kostet 1 Investitur)","FREI","Ylt erhält 4 (1W6 + 1) Gesundheit zurück. Diese freie Aktion geht auch bewusstlos oder wenn er sonst keine Aktionen nutzen kann."],
        ["Spannungsparade (Kostet 1 Investitur)","REAKT","Bevor Ylt von einem Angriff gegen die körperliche Verteidigung getroffen oder gestreift wird, kann er Tension in seine Kleidung leiten und seine körperliche Verteidigung bis zum Beginn seines nächsten Zuges um 2 erhöhen, auch gegen den auslösenden Angriff. Hat der Angriff getroffen, kann diese Erhöhung ihn zum Fehlschlag machen; hat er gestreift, ignoriert Ylt dessen Effekte."]
      ],
      oc:["Ein Feind kann {OPP} ausgeben, damit Ylt zu schnell durch sein Sturmlicht brennt. Bis zum Ende von Ylts nächstem Zug verdoppeln sich die Investitur-Kosten jeder Tension- und Kohäsion-Fähigkeit, die er nutzt.","Würfelt ein Angreifer bei einem Nahkampfangriff gegen Ylt mit einer nicht besonderen Waffe eine Complication, kann der SL {KOMP} ausgeben, um diese Waffe mit Ylts Ehrenklinge zu zerstören."]},
    {t:"h4", x:"Aktionen des Dritten Ideals"},
    "Schwört Ylt in Kapitel 7 das Dritte Ideal, erhält er die Condition Empowered, die ihm einen Vorteil auf alle Proben gibt und zu Beginn seiner schnellen Züge seine Investitur auf das Maximum auffüllt. Außerdem erhält er folgende Aktion:",
    {t:"dl", x:[["Offhand Strike (Kostet 1 Focus) (A1)","Angriff +5, Reichweite 5 Fuß, ein Ziel. **Graze:** 11 (2W10) Geist-Schaden. **Hit:** 16 (2W10 + 5) Geist-Schaden."]]},
    {t:"box", h:"Taktik: Ylt", b:["Vor dem Endkampf in Kapitel 7 nutzt Ylt Illusorisches Aufflammen, Springenden Stein und Spannungsparade, um sich aus der Gefahrenzone zu halten. Mit Springendem Stein kann er nah an schwächere Ziele heranspringen oder mit dem Steinspeer aus der Ferne zuschlagen. Im Nahkampf greift er mit der Ehrenklinge an, desorientiert Gegner mit Illusorischem Aufflammen und zieht sich dann auf sichere Distanz zurück. Wendet sich das Blatt, heilt er sich mit Nachwachsen – gewährt diese Hilfe aber seinen Verbündeten nicht."]}
  ]},
  { id: "zelotbandit", t: "Zelot", p: 166, ico: G + "k8-zelotbandit", b: [
    "Als Ylt die Banditenkönigin stürzte, forderte er von jedem Banditen in Rathalas einen Treueeid. Manche schworen widerwillig, andere folgten ihm mit fanatischem Eifer. Diese Zeloten flüstern, er sei von den Herolden selbst gesegnet und sie könnten durch Gehorsam gegenüber seinen Befehlen unglaubliche Kräfte wie seine erlangen. In grünen Roben und mit Schwertern, die gewöhnlichen Bürgern Alethkars normalerweise verboten sind, verehren Zeloten Ylt und befolgen seine Befehle ohne Frage.",
    {t:"gegner", img:I + "s169-adversaries-01", id:"zelotbandit", n:"Zelot", tier:1, rolle:"Minion", typ:"Mittelgroßer Humanoid",
      att:{str:3,spd:1,int:1,wil:2,awa:1,pre:2}, def:{phy:14,cog:13,spi:13},
      hp:"12 (9–14)", focus:4, inv:0, move:"25 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Agility +3, Heavy Weaponry +4", g:"Intimidation +3", s:"Perception +3, Survival +3"}, lang:"je nach Kultur",
      merk:[
        ["Minion","Die Angriffe des Zeloten können nicht kritisch treffen, und er ist sofort besiegt, wenn er eine Verletzung erleidet."],
        ["Fanatisch","Intimidation- und Persuasion-Proben gegen den Zeloten erhalten Nachteil."],
        ["Rasend","Solange der Zelot höchstens die Hälfte seiner Gesundheit hat, kann er die Aktion Brace nicht nutzen, doch seine Bewegungsrate steigt um 10 Fuß, und seine Schadenswürfe erhalten einen Vorteil."]],
      akt:[
        ["Strike: Langschwert","A1","Angriff +4, Reichweite 5 Fuß, ein Ziel. **Graze:** 4 (1W8) Keen-Schaden. **Hit:** 8 (1W8 + 4) Keen-Schaden."],
        ["Brace","A1","Der Zelot hebt seinen Schild, und Angriffe gegen ihn erhalten bis zum Beginn seines nächsten Zuges Nachteil."],
        ["Eifer entfachen (Kostet 1 Focus)","A1","Der Zelot spornt einen Verbündeten an, den er im Umkreis von 20 Fuß beeinflussen kann. Dieser kann sofort die Aktion Strike als REAKT nutzen."]
      ]},
    {t:"box", h:"Taktik: Zelot", b:["Ein Zelot kämpft mit Fanatismus. Er und seine Mit-Zeloten drängen sich um Feinde und greifen rücksichtslos mit dem Langschwert an. Wird eine Schlacht gewalttätiger und werden seine Kameraden Frenzied, nutzt ein Zelot Eifer entfachen, um Mut und Brutalität angesichts des Todes zu stärken."]}
  ]}
]);
})();
