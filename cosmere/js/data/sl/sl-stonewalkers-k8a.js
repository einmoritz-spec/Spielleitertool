/* Stonewalkers – Anhang A: Gegner, Teil 1 (S. 132–153) */
(function(){
var I = "gal/sl-stonewalkers/full/", G = "gal/sl-stonewalkers/ico-s-";
COS.kap("sl", {
  id: "stonewalkers-8", buch: "sl-stonewalkers", en: "Appendix A: Adversaries", de: "Anhang A: Gegner", p: 132,
  abschnitte: [
  { id: "bogenschuetze", t: "Bogenschütze", p: 132, ico: G + "k8-bogenschuetze", b: [
    "Bogenschützen findet man überall auf Roschar, in den Reihen militärischer Konflikte ebenso wie in kleineren Söldnertrupps.",
    {t:"gegner", img:I + "s135-adversaries-archer-tactics-01", id:"bogenschuetze", n:"Bogenschütze", tier:1, rolle:"Minion", typ:"Mittelgroßer Humanoid",
      att:{str:2,spd:1,int:2,wil:1,awa:2,pre:1}, def:{phy:13,cog:13,spi:13},
      hp:"12 (9–15)", focus:3, inv:0, deflect:"1 (Leder)", move:"25 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Agility +3, Heavy Weaponry +4, Light Weaponry +3", g:"Discipline +3", s:"Perception +4, Survival +3"}, lang:"je nach Kultur",
      merk:[["Minion","Die Angriffe des Bogenschützen können nicht kritisch treffen, und er ist sofort besiegt, wenn er eine Verletzung erleidet."]],
      akt:[
        ["Strike: Messer","A1","Angriff +3, Reichweite 5 Fuß, ein Ziel. **Graze:** 2 (1W4) Keen-Schaden. **Hit:** 5 (1W4 + 3) Keen-Schaden."],
        ["Strike: Langbogen","A1","Angriff +4, Distanz 150/600 Fuß, ein Ziel. **Graze:** 3 (1W6) Keen-Schaden. **Hit:** 7 (1W6 + 4) Keen-Schaden."],
        ["Zielen","FREI","Im ersten Zug jeder Szene kann der Bogenschütze, wenn er nicht Surprised ist, die Aktion Gain Advantage als ▷ nutzen."],
        ["Lähmender Schuss (Kostet 1 Focus)","REAKT","Bewegt sich ein Feind, den der Bogenschütze wahrnimmt, während dieser sich im Umkreis von 150 Fuß befindet, macht der Bogenschütze einen Langbogen-Angriff gegen ihn. Bei einem Hit ist das Ziel außerdem bis zum Ende des nächsten Zuges des Bogenschützen Immobilized."]
      ]},
    {t:"box", h:"Taktik: Bogenschütze", b:["Soldaten sind darauf gedrillt, auf dem Schlachtfeld in ihrer Spezialrolle wirksam zu sein. Ein Bogenschütze kämpft auf Distanz. Er nutzt den Lähmenden Schuss, um sofort die Oberhand zu gewinnen, und setzt dann mit dem Langbogen nach."]}
  ]},
  { id: "axehound", t: "Axthund", p: 133, ico: G + "k8-axehound", b: [
    "Axthunde sind eine bunte Art domestizierter Raubtiere, heimisch auf Roschar. Die größten reichen einem durchschnittlichen Menschen oder Sänger bis zur Hüfte. Sie haben sechs Beine, fischartige Schwänze, gefiederte Fühler und eine Haut aus glatten, ineinandergreifenden Segmenten. Kiefer und Mandibeln erlauben ihnen das „Trumpen“, einen Ruf, der wie zwei überlappende, hallende Stimmen klingt. Zufrieden brummt das Trumpen wie ein Summen, bei Schmerz oder Wut sinkt es zu einem Brüllen.",
    {t:"gegner", img:I + "s136-actions-01", id:"axehound", n:"Axthund", tier:1, rolle:"Rival", typ:"Kleines Tier",
      att:{str:2,spd:2,int:0,wil:0,awa:3,pre:0}, def:{phy:14,cog:10,spi:13},
      hp:"12 (9–15)", focus:2, inv:0, move:"40 Fuß", senses:"40 Fuß (Geruch)",
      fk:{k:"Agility +4, Athletics +4, Stealth +3", s:"Perception +5, Survival +4"}, lang:"keine",
      merk:[["Geschärfte Sinne","Der Axthund erhält einen Vorteil auf Proben ohne Angriff, die auf Geruch beruhen."],["Minion","Die Angriffe des Axthunde können nicht kritisch treffen, und er ist sofort besiegt, wenn er eine Verletzung erleidet."]],
      akt:[
        ["Strike: Biss","A1","Angriff +4, Reichweite 5 Fuß, ein Ziel. **Graze:** 2 (1W4) Keen-Schaden. **Hit:** 6 (1W4 + 4) Keen-Schaden; ist das Ziel Mittelgroß oder kleiner, kann der Axthund 1 Focus ausgeben, um es Prone zu werfen und sich dann bis zu 10 Fuß zu bewegen, während er es hinter sich herzieht."],
        ["Rudelinstinkt","FREI","Steht der Axthund im Umkreis von 5 Fuß um einen Verbündeten, kann er die Aktion Gain Advantage als FREI nutzen."],
        ["Auf der Jagd","REAKT","Nachdem ein Feind im Umkreis von 30 Fuß um den Axthund Prone wird, bewegt sich der Axthund bis zu 15 Fuß auf ihn zu."]
      ]},
    {t:"box", h:"Taktik: Axthund", b:["Ein Axthund begegnet einem selten allein, denn sie jagen am besten im Rudel. Ihr erstes Ziel ist, einen Feind mit dem Biss Prone zu werfen (nach Möglichkeit mit Vorteil durch Rudelinstinkt), damit andere Axthunde mit Auf der Jagd zum Todesstoß ansetzen. Meist fallen sie über ein einzelnes Opfer her, statt sich auf die Gruppe zu verteilen, und zerren ahnungslose Feinde oft von ihren Verbündeten fort, um sie leichter zu erledigen."]}
  ]},
  { id: "axies", t: "Axies", p: 134, ico: G + "k8-axies", b: [
    "Axies der Sammler ist ein Siah Aimian, ein geheimnisvolles humanoides Volk, das einst die Inselnation Aimia bewohnte. Axies kann seine Gestalt auf subtile Weise verändern und sich so Forschungsnotizen auf den eigenen Körper „tätowieren“. Er altert nicht und ist durch körperliche Mittel kaum zu töten. Mehr zu Axies steht unter „Bedeutende Figuren“ in der Einführung dieses Buchs.",
    {t:"gegner", img:I + "s137-adversaries-axies-01", id:"axies", n:"Axies", tier:3, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:3,spd:4,int:6,wil:4,awa:6,pre:3}, def:{phy:17,cog:20,spi:19},
      hp:"60 (40–72)", focus:6, inv:0, move:"30 Fuß", senses:"50 Fuß (Sicht)", immun:"Afflicted, Exhausted, Stunned, Unconscious",
      fk:{k:"Agility +6, Stealth +8, Thievery +8", g:"Deduction +8, Discipline +5, Lore +10", s:"Deception +5, Insight +10, Perception +10"}, lang:"alle",
      merk:[["Unsterblich","Axies kann nicht an Altersschwäche, natürlichen Ursachen oder körperlichen Verletzungen sterben. Fällt er auf 0 Gesundheit, erleidet er keine Verletzungen und erhält zu Beginn seines nächsten Zuges 20 (5W8) Gesundheit zurück."],["Fluch der Güte","Axies muss bei riskanten oder schwierigen Fertigkeitsproben den Einsatz erhöhen und erhält Nachteil auf alle Plot-Würfelwürfe."]],
      akt:[
        ["Strike: Waffenlos","A1","Angriff +3, Reichweite 5 Fuß, ein Ziel. **Graze:** 2 (1W4) Wucht-Schaden. **Hit:** 5 (1W4 + 3) Wucht-Schaden."],
        ["Wissenswertes (Kostet 1 Focus)","A1","Axies wählt einen Verbündeten, den er beeinflussen kann, im Umkreis von 20 Fuß, macht eine Lore-Probe gegen SG 15 und erhöht den Einsatz. Bei Erfolg erhält der gewählte Verbündete 2 Focus. Ob die Probe gelingt oder scheitert: Bei {OPP} erhält die nächste Probe des Verbündeten einen Vorteil, bei {KOMP} einen Nachteil."],
        ["Gestalt wandeln (Kostet 1 Focus)","A2","Axies wandelt seine Züge, um seine Identität zu verbergen. Proben, die verkleidete Gestalt zu durchschauen, erhalten Nachteil. Die Verkleidung endet, wenn Axies es will oder auf 0 Focus fällt."]
      ]},
    {t:"box", h:"Taktik: Axies", b:["Trotz seiner Unsterblichkeit ist Axies ein Gelehrter, der jede Art körperlichen Konflikts meidet. Gerät er mitten in einen Kampf, ist er meist keine Hilfe. Er teilt mit Wissenswertes gern geheimes Wissen über Sprengsel, doch sein Fluch der Güte sorgt dafür, dass seine Worte seine Verbündeten wohl eher ablenken."]}
  ]},
  { id: "bandit", t: "Bandit", p: 135, ico: G + "k8-bandit", b: [
    "Banditen sind eine ständige Plage in den Unclaimed Hills und überfallen meist Handelskarawanen auf dem Weg zu den alethischen Kriegslagern. Seit Ylt die Banditenkönigin in Rathalas gestürzt hat, sind ihre Überfälle brutaler geworden.",
    {t:"gegner", img:I + "s138-adversaries-adversaries-135-01", id:"bandit", n:"Bandit", tier:1, rolle:"Minion", typ:"Mittelgroßer Humanoid",
      att:{str:1,spd:1,int:1,wil:0,awa:2,pre:1}, def:{phy:12,cog:11,spi:13},
      hp:"11 (8–14)", focus:2, inv:0, deflect:"1 (Leder)", move:"25 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Agility +3, Athletics +3, Light Weaponry +2", g:"Discipline +1, Intimidation +3", s:"Perception +3, Survival +3"}, lang:"je nach Kultur",
      merk:[["Minion","Die Angriffe des Banditen können nicht kritisch treffen, und er ist sofort besiegt, wenn er eine Verletzung erleidet."],["Schwung","Bewegt sich der Bandit mindestens 10 Fuß in gerader Linie auf ein Ziel zu und greift es im selben Zug mit dem Streitkolben an, erhält er einen Vorteil auf diesen Angriff."]],
      akt:[
        ["Strike: Streitkolben","A1","Angriff +2, Reichweite 5 Fuß, ein Ziel. **Graze:** 3 (1W6) Wucht-Schaden. **Hit:** 5 (1W6 + 2) Wucht-Schaden."],
        ["Strike: Kurzbogen","A1","Angriff +2, Distanz 80/320 Fuß, ein Ziel. **Graze:** 3 (1W6) Keen-Schaden. **Hit:** 5 (1W6 + 2) Keen-Schaden."],
        ["Beinstellen (Kostet 1 Focus)","A1","Der Bandit macht eine Athletics-Probe gegen ein Ziel im Umkreis von 5 Fuß, im Wettstreit mit dem Athletics oder Agility des Ziels (nach dessen Wahl). Gelingt sie dem Banditen, wird das Ziel Prone geworfen."]
      ]},
    {t:"box", h:"Taktik: Bandit", b:["Ein Bandit ist ein schlichter, aber effizienter Angreifer. Er beschießt mit dem Kurzbogen aus der Ferne, höhlt die Gesundheit eines ahnungslosen Karawanenreisenden aus und rückt dabei vor. In Reichweite stürmt er auf sein Ziel zu, um Schwung zu gewinnen, und setzt es dann gnadenlos mit dem Streitkolben außer Gefecht. Hat er die Zivilisten überwältigt (und meist getötet), macht er sich mit seiner Beute davon."]}
  ]},
  { id: "gemeiner", t: "Gemeiner", p: 137, ico: G + "k8-gemeiner", b: [
    "Gemeine sind die typischen Bürger jeder Nation Roschars. Ein Bauer, Bäcker, Weber, Schreiber oder jeder andere Mensch mit einfachem Leben kann ein Gemeiner sein.",
    {t:"gegner", id:"gemeiner", n:"Gemeiner", tier:1, rolle:"Minion", typ:"Mittelgroßer Humanoid",
      att:{str:0,spd:1,int:1,wil:0,awa:1,pre:0}, def:{phy:11,cog:12,spi:11},
      hp:"10 (8–12)", focus:2, inv:0, move:"25 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Athletics +1", g:"Crafting +2", s:"Insight +2, Perception +2"}, lang:"je nach Kultur",
      merk:[["Minion","Die Angriffe des Gemeinen können nicht kritisch treffen, und er ist sofort besiegt, wenn er eine Verletzung erleidet."],["Fähig","Der Gemeine hat eine Utility-Expertise in einem Beruf und erhält einen Vorteil auf Fertigkeitsproben dazu."]],
      akt:[
        ["Strike: Behelfswaffe","A1","Angriff +1, Reichweite 5 Fuß, ein Ziel. Bei einer Complication wird die Behelfswaffe zerstört. **Graze:** 2 (1W4) Wucht-Schaden. **Hit:** 3 (1W4 + 1) Wucht-Schaden."],
        ["Ablenken (Kostet 1 Focus)","REAKT","Macht ein Verbündeter eine Probe gegen einen Feind in Reichweite des Gemeinen, gewährt der Gemeine ihm einen Vorteil auf diese Probe."]
      ]},
    {t:"box", h:"Taktik: Gemeiner", b:["Im Kampf flieht ein Gemeiner meist und sucht Sicherheit, außer wenn seine Lieben in unmittelbarer Gefahr sind. Muss er kämpfen, greift er vielleicht zu einer Behelfswaffe oder lenkt ab, um einem fähigeren Verbündeten zu helfen. In Gesprächen gibt er in der Regel denen nach, die er für kompetenter hält."]}
  ]},
  { id: "chull", t: "Chull", p: 137, ico: G + "k8-chull", b: [
    "Chulle, auf ganz Roschar zu finden, sind riesige Krustentiere, die oft als Lasttiere dienen. Diese friedlichen Geschöpfe haben große, poröse, steinartige Panzer, in die sie Kopf und dicke Beine zurückziehen können. Sie haben peitschenartige Fühler und zwei große Scheren.",
    {t:"gegner", img:I + "s139-01", id:"chull", n:"Chull", tier:1, rolle:"Rival", typ:"Großes oder riesiges Tier",
      att:{str:4,spd:0,int:0,wil:1,awa:3,pre:0}, def:{phy:14,cog:11,spi:13},
      hp:"30 (23–37)", focus:3, inv:0, deflect:"2 (Panzer)", move:"10 Fuß", senses:"20 Fuß (Sicht)",
      fk:{k:"Athletics +6", s:"Perception +5"}, lang:"keine",
      merk:[["Lasttier","Die Tragkraft des Chulle beträgt 1.500 Pfund."],["Gemächliches Tempo","Der Chull kann die Aktion Move nur einmal pro Zug nutzen."]],
      akt:[
        ["Strike: Schere","A1","Angriff +6, Reichweite 10 Fuß, ein Ziel. **Graze:** 3 (1W6) Keen-Schaden. **Hit:** 9 (1W6 + 6) Keen-Schaden."],
        ["Verteidigungsrolle","A2","Der Chull zieht Kopf und Beine ein, um sich bis zum Beginn seines nächsten Zuges zu verteidigen. Eingezogen steigt sein Deflect-Wert auf 6, und er kann die Aktion Brace nutzen, als wäre er in Deckung. Zu Beginn jedes seiner Züge kann er 1 Focus ausgeben, um den Effekt eine weitere Runde aufrechtzuerhalten."]
      ]},
    {t:"box", h:"Taktik: Chull", b:["Ein überaus friedlicher Chull zieht sich im Kampf fast immer mit seiner Verteidigungsrolle in den Panzer zurück. Wird er aber an den Rand gedrängt, verteidigt er sich mit den großen Scheren; ein Kniff eines Chulle tut weh."]}
  ]},
  { id: "deepest", t: "Deepest One", p: 138, ico: G + "k8-deepest", b: [
    "Die Deepest Ones – auf Dawnchant makay-im genannt – sind Verschmolzene, die den Woge der Kohäsion nutzen. Ihre Kräfte erlauben ihnen, durch Stein zu gleiten. Ein Deepest One hat glatte Haut und gar keine Haarsträhnen. Sein spärlicher Panzer bedeckt nur Genitalien und Kopf. Er hat einen geschmeidigen Körperbau mit langen Gliedern, ist aber nicht ungewöhnlich groß, und seine unheimlichen weißen Augen glühen von hinten rot.",
    {t:"gegner", id:"deepest", n:"Deepest One", tier:2, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:3,spd:5,int:1,wil:6,awa:4,pre:2}, def:{phy:18,cog:17,spi:16},
      hp:"45 (39–51)", focus:8, inv:6, move:"40 Fuß", senses:"20 Fuß (Sicht, und unter Wasser Gehör)",
      fk:{k:"Agility +7, Light Weaponry +8, Stealth +7", g:"Discipline +9", s:"Insight +6, Perception +7, Survival +6", w:"Kohäsion +9 (3 Ränge)"}, lang:"Dawnchant",
      merk:[
        ["Reine Töne","Der Deepest One ignoriert die Condition Disoriented, solange er auf festem Stein steht oder darin eingetaucht ist."],
        ["Durch Stein schwimmen","Der Deepest One kann sich durch feste Oberflächen bewegen, als bewege er sich am Boden, und ignoriert Difficult Terrain. Ist er vollständig eingetaucht, muss er jedes Mal 1 Focus ausgeben, wenn er eine andere Aktion als Move oder seine freie Aktion Regenerate nutzt. Dieses Merkmal funktioniert nicht auf Oberflächen aus Holz."],
        ["Verschmelzende Gestalt (Kostet 1 Focus)","Bevor der Deepest One Wucht- oder Keen-Schaden aus einer nicht hölzernen Quelle erleidet, kann er seinen Deflect-Wert gegen diesen Schaden auf 6 erhöhen (keine Aktion nötig)."]],
      akt:[
        ["Strike: Panzernägel","A1","Angriff +8, Reichweite 5 Fuß, ein Ziel. **Graze:** 7 (2W6) Keen-Schaden. **Hit:** 15 (2W6 + 8) Keen-Schaden."],
        ["Strike: Stolperangriff","A1","Angriff +8, Reichweite 5 Fuß, ein Ziel. **Graze:** 3 (1W6) Wucht-Schaden. **Hit:** 11 (1W6 + 8) Wucht-Schaden, und der Deepest One kann das Ziel Prone werfen."],
        ["Greifende Hände","A2","Der Deepest One würgt ein Ziel, das er im Umkreis von 5 Fuß wahrnimmt. Das Ziel muss eine Agility-Probe gegen SG 17 bestehen, sonst wird es Restrained, solange der Deepest One im Umkreis von 5 Fuß bleibt. Ist das Restrained Ziel auch Prone, erstickt es und ist Afflicted [2W10 Vital], bis es Restrained oder Prone beendet.\nAls A2 kann das Restrained Ziel eine Agility-Probe gegen SG 17 machen und bei Erfolg Restrained beenden. Erleidet der Deepest One in einem Zug mindestens 20 Schaden, entkommt das Ziel und ist nicht mehr Restrained."],
        ["Woge of Kohäsion (Kostet 1 Investitur)","A1","Der Deepest One wählt einen großen (10 Fuß) oder kleineren Bereich oder Gegenstand aus Stein oder Erde im Umkreis von 30 Fuß, der nicht getragen oder gehalten wird. Dieser verändert seine Form nach seinem Willen, aber nicht so heftig, dass er Schaden verursacht.\nJe nach Art der Umformung kann das etwa Deckung oder Difficult Terrain erzeugen oder beseitigen oder Charaktere im Bereich Restrained machen. Würde der Effekt eine Condition verhängen, kann ein Charakter ihr mit einer erfolgreichen Agility- oder Athletics-Probe gegen SG 15 entgehen."],
        ["Regenerate (Kostet 1 Investitur)","FREI","Der Deepest One erhält 5 (1W6 + 2) Gesundheit zurück. Diese freie Aktion geht auch bewusstlos oder wenn er sonst keine Aktionen nutzen kann."],
        ["Verstricken","REAKT","Löst ein Feind eine Reactive Strike des Deepest One aus, während dieser eingetaucht ist, kann der Deepest One stattdessen seine Greifenden Hände als REAKT nutzen und Focus ausgeben, als hätte er eine Reactive Strike gemacht."]
      ],
      oc:["Ein Feind kann {OPP} ausgeben, damit der Deepest One bis zum Ende seines nächsten Zuges weder Woge of Kohäsion noch Regenerate nutzen kann. Ist der Deepest One eingetaucht, taucht er außerdem sofort aus der Oberfläche auf.","Der SL kann {KOMP} aus der Probe eines Feindes ausgeben, damit der Deepest One seine Fähigkeiten effizienter nutzt. Bis zum Ende seines nächsten Zuges ist er Focused und muss für Merkmale und Aktionen keine Investitur ausgeben."]},
    {t:"box", h:"Taktik: Deepest One", b:["Ein Deepest One ist ein unheimlicher, gnadenloser Gegner. Er bewegt sich frei in festen Oberflächen und schlägt mit Panzernägeln oder Stolperangriff zu, ohne seinen Schutz aufzugeben. Mit Woge of Kohäsion formt er das Schlachtfeld um, behindert Feinde mit Verstricken oder zieht einen einzelnen Gegner mit den Greifenden Händen hinab, um ihn zu ersticken – besonders einen, den er zuvor mit dem Stolperangriff Prone geworfen hat."]}
  ]},
  { id: "direform", t: "Direform Regal", p: 139, ico: G + "k8-direform", b: [
    "Sänger, die Calloussprengsel binden, werden zu Direform Regals und überragen oft sieben Fuß. Sie tragen einen rüstungsartigen Panzer, fast so zäh wie Splitterrüstung, der den Kopf bedeckt und nur das Gesicht freilässt. Indem sie mit Leerlicht Kraft und Schnelligkeit steigern, sind Direforms einige der gefürchtetsten Schergen Odiums.",
    {t:"gegner", img:I + "s142-adversaries-direform-regal-tactics-01", id:"direform", n:"Direform Regal", tier:2, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:5,spd:3,int:1,wil:3,awa:3,pre:1}, def:{phy:18,cog:14,spi:14},
      hp:"42 (33–51)", focus:5, inv:5, deflect:"4 (Panzer)", move:"30 Fuß", senses:"20 Fuß (Sicht)",
      fk:{k:"Agility +5, Athletics +8, Heavy Weaponry +8, Light Weaponry +6", g:"Discipline +6, Intimidation +6", s:"Perception +5"}, lang:"je nach Kultur",
      merk:[
        ["Kampferfahrung","Der Direform kann seine Aktion Strike in seinem Zug zweimal nutzen."],
        ["Hartnäckige Wache","Es kostet den Direform 1 Focus weniger, der Beeinflussung eines Feindes zu widerstehen."],
        ["Stachelpanzer","Der Direform kann seinen Panzer wie einen Schild nutzen und so die Aktion Brace einsetzen. Profitiert er von Brace, nimmt ein Feind, der den Direform in einem Zug zum ersten Mal mit einem Nahkampfangriff trifft oder streift oder ihn erfolgreich Grapples oder Shoves, 3 (1W6) Keen-Schaden."]],
      akt:[
        ["Strike: Hammer","A1","Angriff +8, Reichweite 5 Fuß, ein Ziel. Der Direform erhält einen Vorteil auf diesen Angriff, wenn er sich in diesem Zug mindestens 10 Fuß in gerader Linie auf das Ziel zu bewegt hat. **Graze:** 5 (1W10) Wucht-Schaden. **Hit:** 13 (1W10 + 8) Wucht-Schaden."],
        ["Strike: Langbogen","A1","Angriff +8, Distanz 150/600 Fuß, ein Ziel. **Graze:** 3 (1W6) Keen-Schaden. **Hit:** 11 (1W6 + 8) Keen-Schaden."],
        ["Investierte Steigerung (Kostet 1 Investitur)","A1","Der Direform wird bis zum Ende seines nächsten Zuges Enhanced [Strength +1] und Enhanced [Speed +1]. Das erhöht vorübergehend jede seiner Physical-Fertigkeiten um 1, auch die Angriffs- und Schadenswürfe von Hammer und Langbogen. Am Ende jedes seiner Züge kann er 1 Investitur ausgeben, um den Effekt eine weitere Runde aufrechtzuerhalten."],
        ["Standhalten (Kostet 1 Focus)","REAKT","Bevor der Direform unfreiwillig bewegt oder Prone geworfen wird, ignoriert er diesen Effekt."],
        ["Niederringen","REAKT","Löst ein Feind eine Reactive Strike des Direform aus, kann der Direform stattdessen versuchen, den Feind als REAKT zu Grapplen, und gibt Focus aus, als hätte er eine Reactive Strike gemacht. Gelingt das Grapple, nimmt der Feind außerdem 3 (1W6) Keen-Schaden von den Panzerstacheln."]
      ]},
    {t:"box", h:"Taktik: Direform Regal", b:["Ein Direform Regal ist ein brutaler Gegner, der im Handgemenge dominieren will. Bis ein Feind nah genug für einen Sturmangriff mit dem Hammer ist, spickt der Direform ihn mit dem Langbogen. Nähert sich ein Gegner, schließt der Direform auf, nutzt Investierte Steigerung und hämmert los; dazwischen streut er die Aktion Brace ein, um seinen Stachelpanzer auszunutzen. Versucht ein angeschlagener Feind zu fliehen, schneidet ihm der Direform mit Niederringen den Weg ab."]}
  ]},
  { id: "duellant", t: "Splitterträger-Duellant", p: 140, ico: G + "k8-duellant", b: [
    "Splitterklinge-Duellanten haben eine Splitterklinge gebunden und sind in ihrem Gebrauch geschult. Sie können die Blade in nur zehn Herzschlägen beschwören, auf dem Schlachtfeld ebenso nützlich wie abseits davon.",
    {t:"gegner", img:I + "s143-adversaries-duelist-shardbearer-tactics-01", id:"duellant", n:"Splitterträger-Duellant", tier:2, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:3,spd:4,int:2,wil:3,awa:2,pre:4}, def:{phy:17,cog:15,spi:16},
      hp:"40 (31–49)", focus:5, inv:0, move:"30 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Agility +6, Heavy Weaponry +6, Light Weaponry +7", g:"Discipline +4, Intimidation +5", s:"Insight +4, Leadership +6, Persuasion +6"}, lang:"je nach Kultur",
      merk:[["Inspirierende Führung","Nutzt der Duellant die Aktion Gain Advantage erfolgreich, kann er einen Verbündeten wählen, den er beeinflussen kann. Dieser erhält ebenfalls einen Vorteil auf die nächste Probe gegen das Ziel des Duellanten."]],
      akt:[
        ["Strike: Splitterklinge","A1","Angriff +6, Reichweite 5 Fuß, ein Ziel. **Graze:** 9 (2W8) Geist-Schaden. **Hit:** 22 (2W8 + 6) Geist-Schaden."],
        ["Haltung wechseln (Kostet 1 Focus)","A1","Der Duellant wechselt in eine der folgenden Haltungen, verliert die Effekte einer vorherigen Haltung und erhält die der neuen:\n**Flamestance.** Steht nur ein Feind im Umkreis von 5 Fuß um den Duellanten und kein Verbündeter im Umkreis von 5 Fuß um ihn oder diesen Feind, kann der Duellant mit FREI ein A1 erhalten, das er nur für die Aktion Gain Advantage oder eine Aktion mit Angriffsprobe ausgeben kann.\n**Windstance.** Stehen zwei oder mehr Feinde im Umkreis von 5 Fuß um den Duellanten, kann er mit FREI ein A1 erhalten, das er nur für die Aktion Disengage oder eine Aktion mit Angriffsprobe ausgeben kann."],
        ["Finte (Kostet 1 Focus)","A1","Der Duellant testet Heavy Weaponry gegen die kognitive Verteidigung eines Ziels im Umkreis von 5 Fuß. Gelingt es, verliert das Ziel REAKT und 1W4 Focus. Misslingt es, verliert das Ziel 1 Focus. Der Duellant kann {OPP} aus dieser Probe ausgeben, um Haltung wechseln als FREI ohne Focus-Kosten zu nutzen."],
        ["Durchdringender Einblick","A1","Der Duellant liest seinen Feind mit geübter Leichtigkeit und macht eine Insight-Probe im Wettstreit mit dem Discipline des Ziels. Gelingt sie, verliert das Ziel zu Beginn seines nächsten Zuges ein A1; in einem Gespräch erhält es stattdessen Nachteil auf seinen nächsten Beitrag."],
        ["Neu positionieren (Kostet 1 Focus)","REAKT","Bevor der Duellant unfreiwillig bewegt wird, ignoriert er diesen Effekt und nutzt Disengage als FREI."]
      ]},
    {t:"box", h:"Taktik: Splitterträger-Duellant", b:["Splitterträger sind unglaubliche Krieger, die das Schlachtfeld beherrschen. Ein Duellant stört seine Gegner mit Finte und nutzt seine außergewöhnliche Beweglichkeit, um sich für Flamestance oder Windstance zu positionieren. Mit Durchdringendem Einblick ist er eine Gefahr für die Pläne seines Gegners, im Kampf wie außerhalb."]}
  ]},
  { id: "dustbringer", t: "Staubbringer des Zweiten Ideals", p: 141, ico: G + "k8-dustbringer", b: [
    "Staubbringer sind ein Orden der Strahlenden Ritter, gebunden an Aschesprengsel, mit Zugang zu den Wogen der Division und Abrasion.",
    {t:"gegner", img:I + "s144-dustbringer-tactics-01", id:"dustbringer", n:"Staubbringer des Zweiten Ideals", tier:2, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:2,spd:3,int:3,wil:2,awa:3,pre:1}, def:{phy:15,cog:15,spi:14},
      hp:"40 (30–50)", focus:4, inv:5, deflect:"2 (Abrasion)", move:"40 Fuß (30 Fuß bei Investitur 0)", senses:"20 Fuß (Sicht)",
      fk:{k:"Agility +6, Light Weaponry +6, Stealth +6", g:"Discipline +4, Intimidation +4", s:"Leadership +3, Perception +5", w:"Abrasion +5 (2 Ränge), Division +6 (3 Ränge)"}, lang:"je nach Kultur",
      akt:[
        ["Strike: Seitschwert","A1","Angriff +6, Reichweite 5 Fuß, ein Ziel. **Graze:** 3 (1W6) Keen-Schaden. **Hit:** 9 (1W6 + 6) Keen-Schaden, und der Staubbringer kann 1 Focus ausgeben, um die Aktion Disengage als ▷ zu nutzen."],
        ["Strike: Kurzbogen","A1","Angriff +6, Distanz 80/320 Fuß, ein Ziel. **Graze:** 3 (1W6) Keen-Schaden. **Hit:** 9 (1W6 + 6) Keen-Schaden."],
        ["Zerfallende Berührung (Kostet 1 Investitur)","A1","Angriff +6, Reichweite 5 Fuß, ein Ziel. **Graze:** 13 (3W8) Geist-Schaden. **Hit:** 19 (3W8 + 6) Geist-Schaden, und das Ziel muss eine Agility-Probe gegen SG 14 bestehen, sonst rostet und zerfällt seine Rüstung und ihr Deflect-Wert sinkt dauerhaft um 1. So beschädigte Rüstung lässt sich mit passenden Materialien als Downtime-Aktivität reparieren."],
        ["Flammenstoß (Kostet 2 Investitur)","A3","Der Staubbringer entfesselt einen Feuerstoß, der jedem Charakter im Umkreis von 10 Fuß 4 (1W8) Energie-Schaden zufügt und unbeaufsichtigte Gegenstände dort in Brand setzt. Zusätzlich kann er 1 Focus oder mehr ausgeben, um Funken auf ebenso viele Feinde im Umkreis von 30 Fuß regnen zu lassen; jedes Ziel muss eine Agility-Probe gegen SG 14 bestehen, sonst verliert es in seinem nächsten Zug ein A1."],
        ["Erodierende Flucht (Kostet 1 Investitur)","A1","Der Staubbringer zielt auf sich selbst oder einen Verbündeten in Reichweite und beendet eine Condition, die Immobilized oder Restrained verhängt, oder einen Nachteil auf eine körperliche Probe."],
        ["Regenerate (Kostet 1 Investitur)","FREI","Der Staubbringer erhält 5 (1W6 + 2) Gesundheit zurück. Diese freie Aktion geht auch bewusstlos oder wenn er sonst keine Aktionen nutzen kann."],
        ["Gleiten (Kostet 1 Investitur)","FREI","Der Staubbringer bewegt sich bis zu seiner Bewegungsrate in gerader Linie."]
      ]},
    {t:"box", h:"Taktik: Staubbringer des Zweiten Ideals", b:["Ein Staubbringer des Zweiten Ideals zieht eine zerstörerische Schneise in und aus der Nahkampfreichweite seiner Feinde. Er nutzt Gleiten, um die Lücke zu schließen, greift dann mit dem Seitschwert an und löst sich wieder. Der Flammenstoß ist seine Haupttaktik gegen Feindgruppen, und die Zerfallende Berührung schwächt wuchtigere Gegner. Letztlich verwüstet der Staubbringer ein Gebiet und ist schwer zu fassen – wofür seine Erodierende Flucht sorgt."]}
  ]},
  { id: "experte", t: "Experte", p: 142, ico: G + "k8-experte", b: [
    "Experten sind Menschen, die durch einzigartige Kompetenz oder Überzeugung aus der Masse herausragen. Experten können örtliche Anführer, hitzköpfige Jugendliche oder gewiefte Händler sein.",
    {t:"gegner", id:"experte", n:"Experte", tier:1, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:1,spd:1,int:1,wil:2,awa:2,pre:1}, def:{phy:12,cog:13,spi:13},
      hp:"18 (15–21)", focus:4, inv:0, move:"25 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Agility +2, Athletics +2, Light Weaponry +2", g:"Crafting +2, Deduction +2", s:"Deception +2, Insight +4, Perception +4, Persuasion +3"}, lang:"je nach Kultur",
      merk:[["Fähig","Der Experte hat eine Utility-Expertise in einem Beruf und erhält einen Vorteil auf Fertigkeitsproben dazu."],["Strenge Miene","Nachdem der Experte Focus ausgegeben hat, um der Beeinflussung eines Charakters zu widerstehen, verliert dieser Charakter 1 Focus."]],
      akt:[
        ["Strike: Behelfswaffe","A1","Angriff +2, Reichweite 5 Fuß, ein Ziel. Bei einer Complication wird die Behelfswaffe zerstört. **Graze:** 2 (1W4) Wucht-Schaden. **Hit:** 3 (1W4 + 2) Wucht-Schaden."],
        ["Gegenargument","A1","In einem Gespräch macht der Experte eine Persuasion-Probe gegen die spirituelle Verteidigung eines Charakters. Bei Erfolg verliert das Ziel 3 Focus."]
      ]},
    {t:"box", h:"Taktik: Experte", b:["Ein Experte kämpft meist vorsichtig mit seiner Behelfswaffe, doch anders als die meisten Gemeinen rennt er vielleicht geradewegs in die Gefahr, wenn er an eine Sache glaubt oder eine Chance auf Ruhm wittert. In Gesprächen hält er eher stand als Gemeine. Stellt ein SC die Überzeugungen eines Experten in Frage, gibt dieser eher Focus aus, um der Beeinflussung zu widerstehen. Ist er genug provoziert, macht er seinem Gegner mit Gegenargument und Strenger Miene das Leben schwer."]}
  ]},
  { id: "agent", t: "Eyes-of-Pala-Agent", p: 142, ico: G + "k8-agent", b: [
    "Eyes-of-Pala-Agenten sind listig und methodisch. Im Dienst der Herold des Wissens verfolgen sie die grundlegenden Wahrheiten des Universums und sorgen dafür, dass die Mächtigen die Wahrheit mit ihrem Volk teilen. Mit Vernunft und durchdringender Einsicht bringen diese Agenten scharfen Scharfsinn ins Spiel, wenn sie andere im Kampf stellen.",
    {t:"gegner", img:I + "s146-adversaries-eyes-pala-01", id:"agent", n:"Eyes-of-Pala-Agent", tier:1, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:2,spd:2,int:1,wil:2,awa:3,pre:2}, def:{phy:14,cog:13,spi:15},
      hp:"25 (20–30)", focus:4, inv:0, move:"25 Fuß", senses:"20 Fuß (Sicht)",
      fk:{k:"Athletics +4, Light Weaponry +4, Stealth +4", g:"Discipline +4", s:"Insight +5, Perception +5"}, lang:"je nach Kultur",
      akt:[
        ["Strike: Seitschwert","A1","Angriff +4, Reichweite 5 Fuß, ein Ziel. **Graze:** 3 (1W6) Keen-Schaden. **Hit:** 7 (1W6 + 4) Keen-Schaden, und ist das Ziel Prone, verliert es 1 Focus."],
        ["Strike: Kurzbogen","A1","Angriff +4, Distanz 80/320 Fuß, ein Ziel. **Graze:** 3 (1W6) Keen-Schaden. **Hit:** 7 (1W6 + 4) Keen-Schaden, und der Agent kann 1 Focus ausgeben, um das Ziel Prone zu werfen."],
        ["Einsichtige Verteidigung","FREI","Der Agent macht eine Insight-Probe gegen die spirituelle Verteidigung eines Charakters, den er im Umkreis von 60 Fuß wahrnimmt. Bei Erfolg kann das Ziel 1 Minute lang keinen Vorteil auf Angriffe gegen den Agenten erhalten, oder bis der Agent die Aktion auf ein anderes Ziel anwendet."],
        ["Lücke nutzen","REAKT","Nachdem ein Feind im Umkreis von 5 Fuß den Agenten mit einem Angriff gestreift hat, macht der Agent gegen diesen Feind eine Reactive Strike (keine Aktion nötig), als hätte dieser freiwillig die Reichweite des Agenten verlassen."],
        ["Schneller Rückzug","REAKT","Nachdem ein Verbündeter im Umkreis von 5 Fuß um den Agenten ein Ziel mit einem Nahkampfangriff trifft, bewegt sich der Agent bis zur Hälfte seiner Bewegungsrate, ohne Reactive Strikes auszulösen."]
      ]},
    {t:"box", h:"Taktik: Eyes-of-Pala-Agent", b:["Ein Eyes-of-Pala-Agent nutzt seine geschulte Intuition, um sich auf dem Schlachtfeld zurechtzufinden. Er erkennt die größte Bedrohung und wendet auf sie Einsichtige Verteidigung an, um tödlichen Angriffen besser auszuweichen. Gemeinsam können Agenten mit Kurzbogen und mit Seitschwert Gegner zu Boden werfen und deren Focus aufzehren. Bei Bedarf stimmen sich Agenten mit Verbündeten ab und ziehen sich mit Schnellem Rückzug zurück, wenn ein Kamerad ihnen eine Lücke verschafft."]}
  ]},
  { id: "watcher", t: "Eyes-of-Pala-Watcher", p: 143, ico: G + "k8-watcher", b: [
    "Eyes-of-Pala-Watcher sind gewandte, hochvertraute Agenten, die beharrlich die Ziele der Herold Pailiah verfolgen. Jeder Watcher trägt eine zeremonielle grüne Augenbinde, die seinen Rang anzeigt und bedeutet, dass seine scharfe Einsicht das Sehen überflüssig macht. Wahrheit, Wissen und weise Führung sind ihre Berufung, und sie setzen geschulte Intuition und Kampfkraft ein, um Ergebnisse zu erzielen.",
    {t:"gegner", img:I + "s146-adversaries-adversaries-143-01", id:"watcher", n:"Eyes-of-Pala-Watcher", tier:2, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:2,spd:3,int:2,wil:3,awa:4,pre:2}, def:{phy:15,cog:15,spi:16},
      hp:"42 (34–50)", focus:5, inv:0, move:"30 Fuß", senses:"20 Fuß (Gehör)",
      fk:{k:"Athletics +4, Heavy Weaponry +5, Light Weaponry +5, Stealth +6", g:"Discipline +6, Intimidation +5", s:"Insight +7, Perception +7"}, lang:"je nach Kultur",
      akt:[
        ["Strike: Langschwert","A1","Angriff +5, Reichweite 5 Fuß, ein Ziel. **Graze:** 4 (1W8) Keen-Schaden. **Hit:** 11 (1W8 + 7) Keen-Schaden, und das Ziel ist bis zum Ende des nächsten Zuges des Watchers Slowed."],
        ["Klingenfächer (Kostet 2 Focus)","A2","Angriff +5, Reichweite 5 Fuß, ein oder mehrere Ziele nach Wahl des Watchers. **Graze:** 4 (1W8) Keen-Schaden. **Hit:** 9 (1W8 + 5) Keen-Schaden, und das Ziel ist Afflicted [1W8 Vital], bis es mindestens 1 Gesundheit zurückerhält."],
        ["Einsichtige Verteidigung","FREI","Der Watcher macht eine Insight-Probe gegen die spirituelle Verteidigung eines Charakters, den er im Umkreis von 60 Fuß wahrnimmt. Bei Erfolg kann das Ziel 1 Minute lang keinen Vorteil auf Angriffe gegen den Watcher erhalten, oder bis der Watcher die Aktion auf ein anderes Ziel anwendet."],
        ["Ausnutzender Rückzug","REAKT","Nachdem ein Feind im Umkreis von 5 Fuß den Watcher mit einem Angriff gestreift hat, schlägt der Watcher den Angreifer (keine Aktion nötig) und bewegt sich dann bis zur Hälfte seiner Bewegungsrate, ohne Reactive Strikes auszulösen."]
      ]},
    {t:"box", h:"Taktik: Eyes-of-Pala-Watcher", b:["Ein Eyes-of-Pala-Watcher nutzt Einsichtige Verteidigung entweder zu Kampfbeginn oder mitten im Kampf, um gegen einen Gegner die Oberhand zu gewinnen. Mit Ausnutzendem Rückzug löst er sich nach einem Fehltritt des Feindes, dann bezieht er eine günstige Position, um mit dem Klingenfächer mehrere Gegner zu treffen."]}
  ]},
  { id: "wache", t: "Wache", p: 144, ico: G + "k8-wache", b: [
    "Wachen bilden das Rückgrat der Verteidigung in Zentren der Zivilisation und für Mächtige auf ganz Roschar. In einer Stadt kann eine disziplinierte, gut ausgebildete Wache den Unterschied zwischen Ordnung und Anarchie machen. Für die Person, die sie schützt, kann sie den Unterschied zwischen Leben und Tod machen.",
    {t:"gegner", img:I + "s147-adversaries-guard-tactics-01", id:"wache", n:"Wache", tier:1, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:3,spd:1,int:1,wil:2,awa:3,pre:1}, def:{phy:14,cog:13,spi:14},
      hp:"24 (19–29)", focus:4, inv:0, deflect:"2 (Kettenhemd)", move:"25 Fuß", senses:"20 Fuß (Sicht)",
      fk:{k:"Athletics +5, Heavy Weaponry +5", g:"Discipline +4, Intimidation +4", s:"Insight +4, Perception +5"}, lang:"je nach Kultur",
      merk:[["Alarm schlagen!","Nachdem ein Feind, den die Wache im Umkreis von 60 Fuß wahrnimmt, eine Stealth-Probe verfehlt oder die Wache eine Probe besteht, um ihn zu bemerken, erhalten diese Wache und jede verbündete Wache, die den Feind wahrnimmt, bis zum Ende der Szene die Condition Focused."]],
      akt:[
        ["Strike: Langspeer","A1","Angriff +5, Reichweite 5 Fuß, ein Ziel. **Graze:** 4 (1W8) Keen-Schaden. **Hit:** 9 (1W8 + 5) Keen-Schaden, und die Wache kann 1 Focus ausgeben, um das Ziel Prone zu werfen."],
        ["Schwächen (Kostet 2 Focus)","A2","Angriff +5, Reichweite 5 Fuß, ein Prone Ziel. **Graze:** 9 (2W8) Wucht-Schaden. **Hit:** 14 (2W8 + 5) Wucht-Schaden."],
        ["Als Einheit arbeiten (Kostet 1 Focus)","FREI","Nachdem die Wache mit einem Angriff getroffen hat, wählt sie einen Verbündeten, den sie beeinflussen kann, und drängt ihn vorzurücken. Dieser kann sofort Disengage nutzen (keine Aktion nötig)."]
      ]},
    {t:"box", h:"Taktik: Wache", b:["Eine Wache setzt ihre Ziele rasch außer Gefecht, besonders solche, die bei einem Verbrechen ertappt werden. Sie versucht, einen Gegner mit dem Langspeer Prone zu werfen, und nutzt dann Schwächen, um erheblichen Schaden zuzufügen. In Begleitung anderer Wachen oder Verbündeter nutzt sie Als Einheit arbeiten, um sich schnell und effizient abzustimmen und Gegner zu überwältigen."]}
  ]},
  { id: "whitespine", t: "Junger Whitespine", p: 145, ico: G + "k8-whitespine", b: [
    "Diese jungen Whitespines, vom thaylenischen Händler Ryvlk in den Kriegslagern gehalten, sind vielleicht klein, aber dennoch gefährlich. Die menschengroßen Raubtiere sind nach der Reihe von Stacheln benannt, die über ihren Rückenpanzer verläuft. Sie bewegen sich auf zwei Beinen und haben zwei Paar Arme mit langen, bösartigen Klauen.",
    {t:"gegner", img:I + "s148-adversaries-adversaries-145-01", id:"whitespine", n:"Junger Whitespine", tier:1, rolle:"Rival", typ:"Mittelgroßes Tier",
      att:{str:2,spd:3,int:0,wil:2,awa:3,pre:0}, def:{phy:15,cog:12,spi:13},
      hp:"23 (19–27)", focus:4, inv:0, deflect:"1 (Panzer)", move:"40 Fuß", senses:"20 Fuß (Geruch)",
      fk:{k:"Agility +6, Athletics +5, Stealth +6", g:"Intimidation +4", s:"Perception +5, Survival +5"}, lang:"keine",
      merk:[["Geschärfte Sinne","Der Whitespine erhält einen Vorteil auf Proben ohne Angriff, die auf Geruch beruhen."],["Stachelpanzer","Nachdem ein Feind im Umkreis von 5 Fuß den Whitespine mit einem Waffenangriff gestreift hat, nimmt dieser Feind 3 (1W6) Keen-Schaden."]],
      akt:[
        ["Strike: Klauen","A1","Angriff +5, Reichweite 5 Fuß, ein Ziel. **Graze:** 3 (1W6) Keen-Schaden. **Hit:** 8 (1W6 + 5) Keen-Schaden, und der Whitespine kann 1 Focus ausgeben, um das Ziel Afflicted [1W4 Vital] zu machen, bis es mindestens 1 Gesundheit zurückerhält."],
        ["Aufspießende Hauer","A1","Angriff +5, Reichweite 5 Fuß, ein Ziel. **Graze:** 4 (1W8) Wucht-Schaden. **Hit:** 9 (1W8 + 5) Wucht-Schaden. Trifft der Whitespine mit diesem Angriff unmittelbar nach einer Bewegung von mindestens 15 Fuß, nimmt das Ziel zusätzlich 4 (1W8) Wucht-Schaden und muss eine Athletics-Probe gegen SG 12 bestehen, sonst wird es Prone geworfen."],
        ["Pheromonausstoß (Kostet 1 Focus)","A2","Der Whitespine stößt übelriechende Pheromone aus. Jeder Charakter, der kein Whitespine ist, im Umkreis von 10 Fuß muss eine Discipline-Probe gegen SG 13 bestehen, sonst ist er bis zum Ende des nächsten Zuges des Whitespines Stunned."]
      ]},
    {t:"box", h:"Taktik: Whitespine", b:["Wütend über die Gefangenschaft schlägt ein junger Whitespine nach jedem, den er erreicht. Am liebsten stürmt er auf ferne, schwache Gegner zu, um mit den Aufspießenden Hauern zusätzlichen Schaden zu machen, und setzt dann mit den Klauen nach, sodass die Beute verblutet. Er verlässt rasch die Reichweite eines Feindes, um den nächsten mit den Aufspießenden Hauern für weiteren Zusatzschaden anzustürmen. Läuft ein Kampf schlecht, nutzt er den Pheromonausstoß und betäubt die Gegner, damit er fliehen oder sie überwältigen kann."]}
  ]},
  { id: "kaiana", t: "Kaiana", p: 146, ico: G + "k8-kaiana", b: [
    "Kaiana ist eine Reschi-Menschenfrau und Wahrheitswächter, gebunden an den Dunstsprengsel Horizons-Ever-Drifting. Sie ist Ylts Schülerin und hat sich mit Pailiah verbündet. Wer sich ihre Loyalität verdient, findet in ihr eine hilfreiche Verbündete. Mehr zu Kaiana steht unter „Bedeutende Figuren“ in der Einführung dieses Buchs.",
    {t:"gegner", img:I + "s149-adversaries-kaiana-01", id:"kaiana", n:"Kaiana", tier:1, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:1,spd:3,int:1,wil:2,awa:3,pre:3}, def:{phy:14,cog:13,spi:16},
      hp:"34 (28–40)", focus:4, inv:5, move:"30 Fuß", senses:"20 Fuß (Sicht)",
      fk:{k:"Agility +5, Light Weaponry +5", g:"Discipline +4, Medicine +3", s:"Insight +5, Leadership +4, Perception +5", w:"Illumination +4 (1 Rang), Progression +5 (2 Ränge)"}, lang:"Alethi, Reschi",
      merk:[
        ["Leidenschaftliche Verbündete (Kostet 1 Focus)","Nutzt Kaiana die Aktion Gain Advantage erfolgreich, kann sie einen Verbündeten wählen, den sie im Umkreis von 60 Fuß beeinflussen kann. Dieser erhält ebenfalls einen Vorteil auf die nächste Probe gegen Kaianas Ziel."],
        ["Schneller Rückzug","Einmal pro Szene kann Kaiana ihren Desorientierenden Blitz als FREI nutzen. Danach erhält sie sofort ein A2, das sie nur für die Aktionen Interact, Disengage und Move ausgeben kann."]],
      akt:[
        ["Strike: Messer","A1","Angriff +5, Reichweite 5 Fuß oder Distanz 20/60 Fuß, ein Ziel. **Graze:** 2 (1W4) Keen-Schaden. **Hit:** 7 (1W4 + 5) Keen-Schaden, und Kaiana kann 1 Focus ausgeben, um das Ziel bis zum Ende seines nächsten Zuges Slowed zu machen."],
        ["Ablenkende Illusion (Kostet 1 Investitur)","A1","Kaiana erschafft ein illusorisches Duplikat ihrer selbst oder eines Verbündeten, den sie im Umkreis von 30 Fuß wahrnimmt. Die Illusion erscheint im Feld dieses Charakters und bewegt sich mit ihm. Angriffe gegen diesen Charakter erhalten Nachteil und können nicht streifen. Die Illusion endet, nachdem ein Angriff diesen Charakter verfehlt hat, oder am Ende der Szene."],
        ["Desorientierender Blitz (Kostet 1 Investitur)","A2","Kaiana projiziert Licht und macht eine Illumination-Probe gegen die kognitive Verteidigung jedes Charakters im Umkreis von 5 Fuß. Jeder Charakter, gegen den sie Erfolg hat, ist bis zum Ende seines nächsten Zuges Disoriented."],
        ["Nachwachsen (Kostet 1 Investitur)","A2","Kaiana stellt sich selbst oder einem anderen Charakter, den sie berühren kann, 8 (1W6 + 5) Gesundheit wieder her."],
        ["Regenerate (Kostet 1 Investitur)","FREI","Kaiana erhält 4 (1W6 + 1) Gesundheit zurück. Diese freie Aktion geht auch bewusstlos oder wenn sie sonst keine Aktionen nutzen kann."],
        ["Reflexartiges Wachstum (Kostet 1 Investitur)","REAKT","Bevor Kaiana oder ein Verbündeter im Umkreis von 20 Fuß, den sie wahrnimmt, von einem Nahkampfangriff getroffen wird, wirft sie ein Samenkorn aus ihrem Beutel und macht eine Progression-Probe gegen die körperliche Verteidigung des Angreifers. Bei Erfolg wächst blitzschnell eine Pflanze um den Angreifer; er ist Restrained (was seiner Probe einen Nachteil hinzufügt und den Hit womöglich zum Fehlschlag macht) und kann bis zum Ende seines nächsten Zuges keine Reactive Strikes machen."]
      ]},
    {t:"h4", x:"Aktionen mit dem Raysium-Messer"},
    "Führt Kaiana in Kapitel 4 das Raysium-Messer, erhält sie folgende Aktion:",
    {t:"dl", x:[["Strike: Raysium-Messer (A1)","Kaiana macht einen Messer-Angriff (keine Aktion nötig). Bei einem Hit verliert das Ziel außerdem 1 Investitur."]]},
    {t:"box", h:"Taktik: Kaiana", b:["Kaiana ist besonders gut in Progression und nutzt es, um ihre Verbündeten zu unterstützen: Ihr Reflexartiges Wachstum schreckt Angreifer ab, und bei Bedarf heilt sie Verbündete mit Nachwachsen. Ihre Ablenkende Illusion kann schwächere oder verletzte Verbündete schützen. Wird sie nicht zum Reagieren und Beschützen gebraucht (oder geht ihr die Investitur aus), gibt sie Verbündeten mit Leidenschaftlicher Verbündeter eine Gelegenheit und behindert Feinde mit dem Messer."]}
  ]},
  { id: "khornak", t: "Khornak", p: 147, ico: G + "k8-khornak", b: [
    "Die Khornak lauern im Flachwasser von Küstengebieten und sind brutale Jäger, die im Rudel gedeihen – doch schon ein einzelner ist furchterregend. Am gefährlichsten sind sie im Nahbereich, wo sie ihre Hauptwaffe entfalten: einen gewaltigen Kiefer mit vielen Reihen gezackter Zähne, gemacht, um Beute aufzureißen, sich in die Haut zu verbeißen und Opfer ins Wasser zu zerren. Khornaks haben Schwimmfüße, die von Panzer geschützt sind, acht Knopfaugen und gezackte Schwänze. Ihre Bindung an Sprengsel lässt ihre schweren Körper mühelos durchs Wasser gleiten.",
    {t:"gegner", img:I + "s150-adversaries-khornak-01", id:"khornak", n:"Khornak", tier:1, rolle:"Rival", typ:"Mittelgroßes Tier",
      att:{str:3,spd:2,int:0,wil:2,awa:2,pre:0}, def:{phy:15,cog:12,spi:12},
      hp:"26 (20–32)", focus:4, inv:0, deflect:"2 (Panzer)", move:"25 Fuß, Schwimmen 30 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Athletics +5, Stealth +4", s:"Perception +3, Survival +4"}, lang:"keine",
      merk:[
        ["Schreckender Hinterhalt","Zu Beginn jeder Szene muss jeder Feind, der den Khornak wahrnimmt, eine Discipline-Probe gegen SG 14 machen (keine Aktion nötig). Bei einem Fehlschlag kann dieser Feind in dieser Runde keinen schnellen Zug nehmen, es sei denn, er gibt 2 Focus aus."],
        ["Gnadenloser Räuber","Greift der Khornak einen Feind an, der in dieser Runde noch nicht am Zug war, und trifft, verursacht der Angriff 1W8 zusätzlichen Schaden."]],
      akt:[
        ["Strike: Zermalmender Kiefer","A1","Angriff +5, Reichweite 5 Fuß, ein Ziel. **Graze:** 4 (1W8) Wucht-Schaden. **Hit:** 9 (1W8 + 5) Wucht-Schaden, und das Ziel ist vom Kiefer des Khornaks Restrained, solange der Khornak im Umkreis von 5 Fuß bleibt. Der Khornak kann 1 Focus ausgeben, um das Ziel außerdem Afflicted [1W4 Vital] zu machen, bis es mindestens 1 Gesundheit zurückerhält.\nAls A2 kann das Ziel oder ein Charakter, der es erreichen kann, eine Agility- oder Athletics-Probe gegen SG 16 machen und bei Erfolg Restrained beenden.\nSolange der Khornak dieses Ziel festhält, kann er keinen weiteren Zermalmenden Kiefer einsetzen."],
        ["Strike: Schwanzfeger","A1","Angriff +5, Reichweite 5 Fuß, ein Ziel. Der Khornak kann bis zu 2 Focus ausgeben, um ebenso viele weitere Ziele mit demselben Angriff anzugreifen. **Graze:** 3 (1W6) Wucht-Schaden. **Hit:** 8 (1W6 + 5) Wucht-Schaden, und das Ziel muss eine Athletics-Probe gegen SG 15 bestehen, sonst wird es Prone geworfen."],
        ["Zerren","A1","Der Khornak bewegt sich bis zu 15 Fuß in beliebiger Richtung und zieht dabei einen Feind, den er Restrained hat, hinter sich her."]
      ]},
    {t:"box", h:"Taktik: Khornak", b:["Ein gefährlicher, tödlicher Gegner: Der Khornak packt seine Beute zuerst und reißt sie mit dem Zermalmenden Kiefer auf, verstärkt durch seinen Schreckenden Hinterhalt. Hält er einen Feind im Kiefer fest, wehrt er andere Gegner mit dem Schwanzfeger ab und Zerrt seine Beute weg, um sie zu fressen. Entkommt ihm seine Mahlzeit, jagt er die Feinde mit Gnadenlosem Räuber nieder."]}
  ]},
  { id: "lilinum", t: "Lilinum, die Devastating One", p: 148, ico: G + "k8-lilinum", b: [
    "Lilinum ist eine Splitterklinge führende Devastating One und eine der beiden Verschmolzene-Vollstreckerinnen, die Rall Elorim unterwerfen sollen. Ihr Panzer ist chaotisch weiß und rot gestreift, und ihr Kampfstil spiegelt ihre Vorliebe für Chaos. Als Devastating One beherrscht Lilinum den Woge der Division. Sie genießt es, mühelos Gegenstände und Bauwerke in Schutt zu verwandeln, und ihre Gestalt zieht stets eine Wolke aus Staubfäden hinter sich her.",
    {t:"gegner", img:I + "s152-ganzseitig-01", id:"lilinum", n:"Lilinum", tier:2, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:2,spd:4,int:6,wil:3,awa:4,pre:1}, def:{phy:16,cog:19,spi:15},
      hp:"41 (34–48)", focus:5, inv:6, deflect:"2 (Panzer)", move:"30 Fuß", senses:"20 Fuß (Sicht)",
      fk:{k:"Agility +7, Athletics +5, Light Weaponry +7", g:"Discipline +7, Intimidation +7", s:"Perception +6, Survival +6", w:"Division +9 (3 Ränge)"}, lang:"Alethi, Dawnchant, Iriali",
      merk:[
        ["Instinktive Aggression","Lilinum kostet die Reaktion Reactive Strike keinen Focus."],
        ["Staubschleier","Macht ein Feind aus mindestens 25 Fuß Entfernung einen Fernkampfangriff oder eine andere Probe gegen Lilinum, die auf Sicht oder Geruch beruht, erhält sie Nachteil."]],
      akt:[
        ["Strike: Klauen","A1","Angriff +7, Reichweite 5 Fuß, ein Ziel. **Graze:** 2 (1W4) Keen-Schaden und 3 (1W6) Geist-Schaden. **Hit:** 9 (1W4 + 7) Keen-Schaden und 3 (1W6) Geist-Schaden."],
        ["Strike: Splitterklinge","A1","Angriff +7, Reichweite 5 Fuß, ein Ziel. **Graze:** 8 (2W8) Geist-Schaden. **Hit:** 15 (2W8 + 7) Geist-Schaden."],
        ["Verheerende Berührung","A2","Angriff +9, Reichweite 5 Fuß, ein Ziel. **Graze:** 10 (3W6) Geist-Schaden. **Hit:** 19 (3W6 + 9) Geist-Schaden."],
        ["Woge of Division (Kostet 2 Investitur)","A2","Lilinum wählt einen großen (10 Fuß) Gegenstand im Umkreis von 30 Fuß, der nicht getragen oder gehalten wird, oder einen Teil davon und zerstört ihn nach ihrem Willen.\nJe nach Art der Zerstörung kann das etwa das Gebiet in Staub hüllen, einen Durchgang in eine Wand öffnen, einen Steinschlag auslösen, der Schaden verursacht oder Restrained verhängt, oder das Gebiet mit einem Stoß aus Licht und Hitze elektrisieren, der Disoriented verhängt. Jeder von dieser Zerstörung möglicherweise betroffene Charakter muss eine Agility- oder Athletics-Probe gegen SG 15 machen. Bei einem Fehlschlag nimmt er 13 (3W8) Schaden einer passenden Art oder erleidet einen zur Zerstörung passenden Effekt. Bei Erfolg nimmt er keinen Schaden und erleidet keinen Effekt."],
        ["Regenerate (Kostet 1 Investitur)","FREI","Lilinum erhält 5 (1W6 + 2) Gesundheit zurück. Diese freie Aktion geht auch bewusstlos oder wenn sie sonst keine Aktionen nutzen kann."],
        ["Waffe zerstören","REAKT","Nachdem Lilinum von einer nicht investierten Waffe getroffen oder gestreift wurde, kann sie diese Waffe zu Staub zerfallen lassen."]
      ],
      oc:["Ein Feind kann {OPP} ausgeben, um Lilinums Merkmal Staubschleier zu deaktivieren und sie bis zum Ende ihres nächsten Zuges an Woge of Division und Regenerate zu hindern.","Der SL kann {KOMP} aus der Probe eines Feindes ausgeben, damit Lilinum ihre Aktion Klauen oder Splitterklinge als REAKT nutzt. Dabei erhält sie einen Vorteil auf diese Angriffsprobe."]},
    {t:"box", h:"Taktik: Lilinum", b:["Lilinum kämpft mit verspielter Rücksichtslosigkeit und stellt sich Feinden für maximale Zerstörung und Chaos, ohne auf ihre eigene Sicherheit oder die ihrer Verbündeten zu achten. Im Kampf bevorzugt sie ihre Splitterklinge und folgt mit Verheerender Berührung oder Klauen. Befindet sich eine Gruppe von Charakteren in einem Bauwerk, lässt sie es mit Woge of Division über ihnen einstürzen."]}
  ]},
  { id: "nimbleform", t: "Nimbleform-Sänger", p: 150, ico: G + "k8-nimbleform", b: [
    "Nimbleform ist eine Sänger-Form, die sich für Aufgaben eignet, die Konzentration, Schnelligkeit und Geschick verlangen. Sänger in dieser Form sind schlank, haben keinen Panzer und längere Haarsträhnen.",
    {t:"gegner", img:I + "s153-adversaries-nimbleform-singer-tactics-01", id:"nimbleform", n:"Nimbleform-Sänger", tier:1, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:1,spd:3,int:3,wil:2,awa:3,pre:2}, def:{phy:14,cog:15,spi:15},
      hp:"20 (15–25)", focus:4, inv:0, move:"30 Fuß", senses:"20 Fuß (Sicht)",
      fk:{k:"Agility +5, Light Weaponry +5, Stealth +4", g:"Crafting +4, Deduction +5, Lore +4", s:"Perception +5, Survival +5"}, lang:"je nach Kultur",
      merk:[["Tödliche Schnelligkeit","Zu Beginn jeder Szene kann der Nimbleform-Sänger, wenn er nicht Surprised ist, vor allen anderen Charakteren einen schnellen Zug nehmen (das zählt nicht als sein Zug in dieser Runde)."],["Scharfe Sinne","Der Nimbleform-Sänger kann 1 Focus ausgeben, um einen Vorteil auf eine Perception-Probe zu erhalten (keine Aktion nötig)."]],
      akt:[
        ["Strike: Streitkolben","A1","Angriff +5, Reichweite 5 Fuß, ein Ziel. **Graze:** 3 (1W6) Wucht-Schaden. **Hit:** 8 (1W6 + 5) Wucht-Schaden."],
        ["Strike: Kurzbogen","A1","Angriff +5, Distanz 80/320 Fuß, ein Ziel. **Graze:** 3 (1W6) Keen-Schaden. **Hit:** 8 (1W6 + 5) Keen-Schaden."],
        ["Erwähltes Ziel (Kostet 2 Focus)","A2","Der Nimbleform-Sänger wählt einen Feind, den er im Umkreis von 120 Fuß wahrnimmt. 1 Stunde lang verursacht er zusätzlich 3 (1W6) Schaden, wenn er den gewählten Feind mit einem Waffenangriff trifft. Außerdem erhält er einen Vorteil auf Survival-Proben, diesen Feind aufzuspüren."]
      ]},
    {t:"box", h:"Taktik: Nimbleform-Sänger", b:["Nimbleform-Sänger kämpfen selten, sind aber Experten im Aufspüren von Geschöpfen und im Erkunden eines Gebiets und können mit Erwähltes Ziel die Schwäche eines Feindes mühelos ausnutzen."]}
  ]},
  { id: "zelot", t: "Shadowform-Zelot", p: 151, ico: G + "k8-zelot", b: [
    "Zwischen Physical und kognitive Reich gefangen, waren die Shadowform-Regals das Ergebnis eines Plans von Ba-Ado-Mischram, mächtige Attentäter zu erschaffen. Jeder band einen Shadowsprengsel an sein Edelsteinherz, was ihren Körper körperlos machte – doch unerwartet blieben ihre Edelsteinherzen fest. Seither sind die Shadowform-Sänger zwischen zwei Reichen zerrissen und haben Jahrtausende der Qual erlitten. Als der Ewigsturm diese Edelsteinherzen mit Leerlicht neu entzündete, erkannten Ylts Zeloten das Potenzial der Shadowform als Waffe. Shadowform-Zeloten entstehen, wenn ein Mensch sich das Herz mit einem geschärften Shadowform-Edelstein durchbohrt und seinen Körper verzehren lässt. Die entstehenden Wesen werden von den zersplitterten Erinnerungen und Leidenschaften der uralten Sänger getrieben. Gemeinsam summen sie einen verdammenden Klagegesang, während sie Menschen töten wollen, besonders Strahlende Ritter.",
    {t:"gegner", img:I + "s154-adversaries-adversaries-151-01", id:"zelot", n:"Shadowform-Zelot", tier:1, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:1,spd:4,int:1,wil:3,awa:2,pre:2}, def:{phy:15,cog:14,spi:14},
      hp:"22 (17–27)", focus:5, inv:4, move:"30 Fuß", senses:"10 Fuß (Sicht); 40 Fuß in Dunkelheit",
      fk:{k:"Agility +5, Light Weaponry +6, Stealth +7", g:"Intimidation +5", s:"Perception +4, Survival +4"}, lang:"Dawnchant, Iriali",
      merk:[["Körperlos","Alle Angriffe gegen die körperliche Verteidigung des Shadowform-Zeloten erhalten Nachteil. Außerdem ignoriert der Zelot Difficult Terrain und kann sich durch jede Lücke mit einem Durchmesser von mindestens 6 Zoll bewegen."]],
      akt:[
        ["Strike: Schattenklauen","A1","Angriff +6, Reichweite 5 Fuß, ein Ziel. Der Zelot kann diese Aktion nur in einem verdunkelten Bereich nutzen oder wenn er in diesem Zug seine freie Aktion Manifestieren genutzt hat. **Graze:** 4 (1W8) Geist-Schaden. **Hit:** 10 (1W8 + 6) Geist-Schaden."],
        ["Durch Schatten zerren (Kostet 1 Investitur)","A1","Der Zelot versetzt sich in einen verdunkelten Bereich, den er im Umkreis von 30 Fuß wahrnimmt. Diese Bewegung löst keine Reactive Strikes aus.\nNutzt der Zelot diese Aktion, kann er außerdem einen Charakter im Umkreis von 5 Fuß mitversetzen. Ist das Ziel unwillig, muss der Zelot zuerst eine Agility-Probe gegen die körperliche Verteidigung des Ziels bestehen. Das versetzte Ziel erscheint in einem freien Feld nach Wahl des Zeloten im Umkreis von 5 Fuß um dessen Zielort."],
        ["Klagegesang (Kostet 2 Investitur)","A1","Der Zelot macht eine Intimidation-Probe gegen die spirituelle Verteidigung eines Ziels, das er im Umkreis von 30 Fuß beeinflussen kann. Bei Erfolg wird das Ziel Exhausted [−1]."],
        ["Manifestieren","FREI","Der Zelot verdichtet sich kurz zu einer festeren Gestalt. Bis zum Beginn seines nächsten Zuges kann er sein Merkmal Körperlos nicht nutzen, aber die Aktion Strike auch in hell erleuchteten Bereichen einsetzen."]
      ]},
    {t:"box", h:"Taktik: Shadowform-Zelot", b:["Ein Shadowform-Zelot ist ein glitschiger Gegner, der taktische Positionierung ausnutzt. Er versetzt Gegner mit Durch Schatten zerren in Schattenbereiche, versammelt sich dann um sie und schlägt mit den Schattenklauen zu. Bedeutende Gefahren zermürbt er mit dem Klagegesang, und müssen sie sich positionieren oder entkommen, verlassen sich Shadowform-Zeloten auf Körperlos und Durch Schatten zerren."]}
  ]},
  { id: "shellmite", t: "Shellmite", p: 152, ico: G + "k8-shellmite", b: [
    "Shellmites sind Krustentiere, die in großen Nestern leben und gemeinsam eine einzelne Kolonie unterhalten. Sie ähneln tellergroßen Krabben mit felsigen Panzern, doch wenn sie die Glieder einziehen, sind sie fast perfekt als Steine getarnt. Verschiedene Shellmites erfüllen spezialisierte Rollen für ihr Nest, von leichter gepanzerten Arbeitern bis zu scharfpanzrigen Soldaten. Ein einzelner Shellmite stellt kaum eine Gefahr dar, und ihre Panzer enthalten saftiges Fleisch. Doch eine Gruppe Shellmites kann eine Todesfalle sein, und Jäger markieren vermutete Nester mit leuchtend roter Farbe als Warnung.",
    {t:"gegner", img:I + "s155-adversaries-01", id:"shellmite", n:"Shellmite", tier:1, rolle:"Minion", typ:"Kleines Tier",
      att:{str:2,spd:1,int:0,wil:1,awa:2,pre:0}, def:{phy:13,cog:11,spi:12},
      hp:"9 (7–11)", focus:3, inv:0, move:"25 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Stealth +3", s:"Perception +4"}, lang:"keine",
      merk:[["Minion","Die Angriffe des Shellmites können nicht kritisch treffen, und er ist sofort besiegt, wenn er eine Verletzung erleidet."],["Raue Tarnung","Ein unentdeckter Shellmite erhält einen Vorteil auf Angriffsproben. Regungslos ist er von einem gewöhnlichen Stein kaum zu unterscheiden; ihn zu erkennen erfordert eine erfolgreiche Survival-Probe gegen SG 14. Diese Probe erhält Nachteil, wenn der Shellmite in Deckung ist oder in einem Bereich, in dem der Hauptsinn des anderen Charakters behindert ist."]],
      akt:[
        ["Strike: Zange","A2","Angriff +2, Reichweite 5 Fuß, ein Ziel. **Graze:** 2 (1W4) Keen-Schaden. **Hit:** 4 (1W4 + 2) Keen-Schaden."],
        ["Fressrausch (Kostet 2 Focus)","A2","Der Shellmite stachelt einen Rausch gegen einen Feind im Umkreis von 5 Fuß an. Jeder Shellmite im Umkreis von 5 Fuß um das Ziel kann mit REAKT dem Rausch beitreten. Das Ziel nimmt pro tobendem Shellmite 2 (1W4) Keen-Schaden."]
      ]},
    {t:"box", h:"Taktik: Shellmite", b:["Ein Shellmite versteckt sich dank Rauer Tarnung zwischen gewöhnlichen Steinen. Laufen unglückliche Reisende in ein Nest, schlagen die Krustentiere rasch mit der Zange zu und erhalten auf ihren ersten Angriff einen Vorteil. Dann überwältigen sie die Eindringlinge mit dem Fressrausch, reißen mit den kräftigen Scheren an Kleidung und Rüstung und halten zusammen, um ihre Überzahl auszunutzen. Da Shellmites auf Überraschung angewiesen sind, verstecke mehrere davon über ein Gebiet verteilt, um die SC auf Trab zu halten."]}
  ]},
  { id: "skybreaker", t: "Himmelsbrecher des Zweiten Ideals", p: 153, ico: G + "k8-skybreaker", b: [
    "Weithin als Fanatiker gesehen, glauben Mitglieder des Himmelsbrecher-Ordens der Strahlenden Ritter an einen strengen Moralkodex und stellen das Gesetz über fast alles andere. Die Himmelsbrecher waren der einzige Strahlenden-Orden, der seine Eide bei der Wiedererschaffung nicht aufgab, sondern jahrtausendelang im Geheimen unter der Führung von Nale, dem Herold der Gerechtigkeit, wirkte. Nach dem Ewigsturm haben Nale und die meisten anderen Himmelsbrecher beschlossen, den Sängern zu folgen, da sie glauben, die Sänger hätten als ursprüngliche Eigentümer ein Recht auf Roschar.",
    {t:"h4", x:"Wogenbinden"},
    "Himmelsbrecher nutzen die Wogen der Gravitation und Division, die sie durch die Bindung an Großsprengsel erhalten. Mit dem Woge der Gravitation können Himmelsbrecher Richtung und Stärke der Gravitationsanziehung eines Gegenstands ändern; sie können damit fliegen und Wände hinauflaufen oder andere Menschen und Gegenstände durch die Luft schleudern. Mit dem Woge der Division können Himmelsbrecher einen Gegenstand berühren und ihn (oder einen Teil davon) brennen, zu Staub zerfallen oder verrotten lassen, etwa um ein Muster in ein Stück Holz zu brennen.",
    {t:"gegner", id:"skybreaker", n:"Himmelsbrecher des Zweiten Ideals", tier:2, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:2,spd:3,int:2,wil:3,awa:4,pre:1}, def:{phy:15,cog:15,spi:15},
      hp:"40 (30–50)", focus:5, inv:6, move:"30 Fuß", senses:"20 Fuß (Sicht)",
      fk:{k:"Agility +6, Heavy Weaponry +5, Light Weaponry +6", g:"Deduction +5, Discipline +6, Intimidation +6, Lore +4", s:"Insight +7, Perception +6", w:"Gravitation +6 (2 Ränge)"}, lang:"je nach Kultur",
      merk:[["Wahrheitssucher","Der Himmelsbrecher erhält einen Vorteil auf Deduction- und Insight-Proben, um die Wahrheit zu ermitteln."]],
      akt:[
        ["Strike: Seitschwert","A1","Angriff +6, Reichweite 5 Fuß, ein Ziel. **Graze:** 3 (1W6) Keen-Schaden. **Hit:** 9 (1W6 + 6) Keen-Schaden."],
        ["Peitschender Schuss (Kostet 1 Investitur)","A1","Angriff +6, Distanz 30 Fuß, ein Ziel. Der Himmelsbrecher berührt einen mittelgroßen oder kleineren unbeaufsichtigten Gegenstand und schleudert ihn auf das Ziel. **Graze:** 9 (2W8) Wucht- oder Keen-Schaden. **Hit:** 15 (2W8 + 6) Wucht- oder Keen-Schaden."],
        ["Offensive Gravitation (Kostet 1 Investitur)","A1","Der Himmelsbrecher macht eine Gravitation-Probe gegen die körperliche Verteidigung eines Ziels in Reichweite. Bei Erfolg bewegt er das Ziel bis zu 25 Fuß in eine Richtung seiner Wahl, und das Ziel ist bis zum Beginn des nächsten Zuges des Himmelsbrechers Restrained. Trifft das Ziel auf einen Gegenstand oder eine Oberfläche, nimmt es 9 (2W8) Wucht-Schaden. Kommt das Ziel in Reichweite eines Gegenstands, den es nicht treffen wird, kann es eine Agility-Probe gegen SG 16 machen und bei Erfolg den Gegenstand greifen und diese erzwungene Bewegung beenden."],
        ["Gravitationsstütze (Kostet 1 Investitur)","A1","Der Himmelsbrecher erhält bis zum Beginn seines nächsten Zuges eine Flugrate von 25 Fuß. Zu Beginn jedes seiner Züge kann er 1 Investitur ausgeben, um den Effekt eine weitere Runde aufrechtzuerhalten. Alternativ kann er einen Verbündeten mit einer Flugbewegung von 25 Fuß bis zum Ende von dessen nächstem Zug erfüllen. Dabei kann er zusätzliche Investitur ausgeben, um den Effekt um ebenso viele Runden zu verlängern."],
        ["Regenerate (Kostet 1 Investitur)","FREI","Der Himmelsbrecher erhält 5 (1W6 + 2) Gesundheit zurück. Diese freie Aktion geht auch bewusstlos oder wenn er sonst keine Aktionen nutzen kann."],
        ["Bedrohen","REAKT","Nachdem der Himmelsbrecher von einem Angriff getroffen wurde, macht er eine Intimidation-Probe gegen die kognitive Verteidigung des Angreifers. Bei Erfolg verliert der Angreifer 1 Focus."]
      ]},
    {t:"box", h:"Taktik: Himmelsbrecher des Zweiten Ideals", b:["Ein Himmelsbrecher des Zweiten Ideals ist ein Luftkämpfer, der Gravitation und Division mit verheerender Wirkung einsetzt. Er beginnt den Kampf mit Gravitationsstütze, um sich taktische Vorteile zu verschaffen, nutzt dann Offensive Gravitation und Peitschenden Schuss gegen nahe wie ferne Feinde und Bedroht Kämpfer nach Belieben.","Himmelsbrecher widmen sich dem Streben nach Gerechtigkeit. Deshalb nehmen sie vorrangig Feinde ins Visier, die sie für Kriminelle halten, und ignorieren zunächst andere, die sie nicht festnehmen und bestrafen müssen."]}
  ]},
  { id: "skyeel", t: "Himmelsaal", p: 154, ico: G + "k8-skyeel", b: [
    "Himmelsaale sind Amphibien, die in der Luft ebenso zu Hause sind wie im Wasser. Sie sind lang und schlank, mit einer Rückenflosse über die ganze Körperlänge und flügelartigen Flossen an beiden Seiten. Außerhalb des Wassers hält sich ein Himmelsaal mit aufblasbaren Gasbeuteln unter den Seitenflossen in der Luft. Die meisten ausgewachsenen Himmelsaale werden 4 bis 5 Fuß lang, doch die seltenen Großen Himmelsaale können 7 bis 8 Fuß erreichen. Himmelsaale sind Fleischfresser, ernähren sich aber hauptsächlich von kleinen Landsäugern und Fischen und greifen selten Menschen an. Sie reisen allein oder in Schwärmen und jagen aus der Luft, indem sie ihre Gassäcke entleeren und auf die Beute herabstoßen. Danach müssen Himmelsaale Zeit zum Verdauen und Auffüllen ihrer Säcke verbringen, ehe sie wieder abheben können. Oft werden sie von weißen, pfeilspitzenförmigen Glückssprengsel begleitet, die in Schwärmen um sie schwimmen.",
    {t:"gegner", img:I + "s157-adversaries-skyeel-tactics-01", id:"skyeel", n:"Himmelsaal", tier:1, rolle:"Minion", typ:"Mittelgroßes Tier",
      att:{str:2,spd:3,int:0,wil:1,awa:3,pre:0}, def:{phy:15,cog:11,spi:13},
      hp:"12 (9–15)", focus:3, inv:0, move:"10 Fuß, Fliegen 30 Fuß, Schwimmen 40 Fuß", senses:"20 Fuß (Sicht)",
      fk:{k:"Agility +4, Stealth +4", s:"Perception +5, Survival +4"}, lang:"keine",
      merk:[["Geschärfte Sinne","Der Himmelsaal erhält einen Vorteil auf Proben ohne Angriff, die auf Sicht beruhen."],["Minion","Die Angriffe des Himmelsaale können nicht kritisch treffen, und er ist sofort besiegt, wenn er eine Verletzung erleidet."],["Glitschig","Der Himmelsaal löst beim Schwimmen keine Reactive Strikes aus."]],
      akt:[
        ["Biss","A1","Angriff +4, Reichweite 5 Fuß, ein Ziel. **Graze:** 2 (1W4) Keen-Schaden. **Hit:** 6 (1W4 + 4) Keen-Schaden; ist das Ziel Mittelgroß oder kleiner, kann der Himmelsaal 1 Focus ausgeben, um sich um das Ziel zu wickeln. Dann ist das Ziel Restrained, der Himmelsaal haftet am Ziel, und er kann seinen Biss nicht gegen ein anderes Ziel einsetzen, bis er das aktuelle loslässt. Als A1 kann das Restrained Ziel oder ein Charakter im Umkreis von 5 Fuß eine Athletics-Probe gegen SG 12 machen und bei Erfolg den Himmelsaal zwingen, das Ziel loszulassen."],
        ["Sturzflug","A2","Der Himmelsaal fliegt bis zu 60 Fuß auf ein Ziel am Boden zu, das er wahrnimmt, und nutzt dann seinen Biss gegen das Ziel. Dieser Angriff erhält einen Vorteil. Nach dieser Aktion kann der Himmelsaal bis zum Ende der Szene nicht mehr fliegen."]
      ]},
    {t:"box", h:"Taktik: Himmelsaal", b:["Ein Himmelsaal bleibt in der Luft und verborgen, bis er ein Ziel wählt, und beißt und fesselt seine Beute dann mit Sturzflug. Greift ausnahmsweise ein Großer Himmelsaal ein größeres Ziel an, nutzt er Sturzflug und dann Umschlingen an der Restrained Beute und hofft auf eine leichte Mahlzeit."]}
  ]},
  { id: "skyeelgross", t: "Großer Himmelsaal", p: 155, ico: G + "k8-skyeelgross", b: [
    {t:"gegner", img:I + "s158-adversaries-never-attack-humans-01", id:"skyeelgross", n:"Großer Himmelsaal", tier:1, rolle:"Rival", typ:"Mittelgroßes Tier",
      att:{str:3,spd:3,int:0,wil:1,awa:3,pre:0}, def:{phy:16,cog:11,spi:13},
      hp:"24 (19–29)", focus:3, inv:0, move:"10 Fuß, Fliegen 30 Fuß, Schwimmen 40 Fuß", senses:"20 Fuß (Sicht)",
      fk:{k:"Agility +5, Athletics +3, Stealth +4", s:"Perception +5, Survival +4"}, lang:"keine",
      merk:[["Geschärfte Sinne","Der Große Himmelsaal erhält einen Vorteil auf Proben ohne Angriff, die auf Sicht beruhen."],["Glitschig","Der Große Himmelsaal löst beim Schwimmen keine Reactive Strikes aus."]],
      akt:[
        ["Biss","A1","Angriff +5, Reichweite 5 Fuß, ein Ziel. **Graze:** 3 (1W6) Keen-Schaden. **Hit:** 9 (1W8 + 5) Keen-Schaden; ist das Ziel Mittelgroß oder kleiner, kann der Große Himmelsaal 1 Focus ausgeben, um sich um das Ziel zu wickeln. Dann ist das Ziel Restrained, der Himmelsaal haftet am Ziel, und er kann seinen Biss nicht gegen ein anderes Ziel einsetzen, bis er das aktuelle loslässt. Als A1 kann das Restrained Ziel oder ein Charakter im Umkreis von 5 Fuß eine Athletics-Probe gegen SG 14 machen und bei Erfolg den Himmelsaal zwingen, das Ziel loszulassen."],
        ["Sturzflug","A2","Der Große Himmelsaal fliegt, ohne Reactive Strikes auszulösen, bis zu 60 Fuß auf ein Ziel am Boden zu, das er wahrnimmt, und nutzt dann seinen Biss gegen das Ziel. Dieser Angriff erhält einen Vorteil. Nach dieser Aktion kann der Himmelsaal bis zum Ende der Szene nicht mehr fliegen."],
        ["Umschlingen","A3","Der Große Himmelsaal drückt einen Feind zusammen, den er Restrained hat, und verursacht 15 (3W6 + 5) Wucht-Schaden."]
      ]},
    {t:"box", h:"Hinweis", b:["Unter normalen Umständen greifen Himmelsaale nie Menschen an."]}
  ]}
  ]
});
})();
