(function(){
var I = "gal/mb-world-guide/full/", G = "gal/mb-world-guide/";
var KR = ["Kandra-Widerstände","Beim Keen-Schaden ignoriert der Kandra das Waffenmerkmal Pierce. Emotionale Allomantie wirkt nur, wenn der Allomant 6 oder mehr Investiture für Burn Brass oder Burn Zinc ausgibt; dann kann der Kandra die Wirkung nicht selbst beenden."];
var KW = ["Formbarer Wille","Emotionale Allomantie wirkt auf den Koloss nur, wenn der Allomant 6 oder mehr Investiture für Burn Brass oder Burn Zinc ausgibt; dann kann der Koloss die Wirkung nicht selbst beenden."];
var KU = ["Unnachgiebig","Vorteil auf Proben gegen Verschieben und Prone."];
var KD = ["Demoralisieren","A1","Intimidation-Probe gegen die Cognitive-Verteidigung einer beeinflussbaren Figur in 30 Fuß. Bei Erfolg verliert das Ziel 1 Focus, und sein Deflect ist bis zum Ende seines nächsten Zuges 0."];
var KZ = ["Verzehrende Wut","FREI","Der Koloss erhält einen Vorteil auf seinen nächsten Angriff, aber auch der nächste Angriff gegen ihn erhält einen Vorteil."];
COS.abs("mb", "gegner", [
  { id: "ironeyes", t: "Ironeyes", p: 238, ico: G + "ico-g8-ironeyes", b: [
    {t:"figur", lage:"f", img:I + "s241-ironeyes-campaign-01", k:"Tier 4 · Boss · beide Ären", auf:"Einst Anführer der Skaa-Rebellion, dann gefürchteter Stahlinquisitor, wuchs Marshs Legende nach der Catacendre weiter. Sein Beiname Ironeyes begleitet ihn, als er zur mythischen Gestalt und zur Verkörperung des Todes wird. Oft arbeitet er als Agent Harmonys – wenn auch einer, der seinen eigenen Weg geht.",
      v:[["mb/figuren/aera1/marsh","Marsh"],["mb/figuren/aera1/ministerium","Stahlministerium"]]},
    {t:"gegner", id:"ironeyes", n:"Ironeyes", tier:4, rolle:"Boss", typ:"Mittelgroßer Humanoid",
      att:{str:6,spd:5,int:5,wil:6,awa:5,pre:6}, def:{phy:21,cog:21,spi:21}, hp:"250 (200–300)", focus:10, inv:10, deflect:"4 (Stahlinquisitor)", move:"40 Fuß", senses:"50 Fuß (Sicht)",
      fk:{k:"Athletics +11, Heavy Weaponry +11", g:"Deduction +10, Discipline +11, Intimidation +11", s:"Deception +11, Insight +10, Perception +10, Persuasion +10", m:"Allomancy +11 (5 Ränge; alle aus Ära 1), Feruchemy +10 (5 Ränge; Gold, Weißblech, Stahl)"},
      merk:[["Boss","Ironeyes hat in jeder Runde einen schnellen und einen langsamen Zug. Nach dem Zug eines Feindes kann er 1 Focus ausgeben, um sofort ein zusätzliches {A1} oder {FREI} zu nutzen. Außerdem kann er in seinem Zug 1 Focus ausgeben, um einen Zustand von sich zu entfernen."],
        ["Der Tod ist unter uns","Gegen Proben, ihn wahrzunehmen, erhält er einen Bonus auf seine Spiritual-Verteidigung in Höhe seines Insight-Modifikators."],
        ["Es ist eine Tatsache","Jede Figur seiner Wahl in 120 Fuß erhält −10 auf Verletzungswürfe."],
        ["Unerschütterlich","Er kann Einfluss widerstehen, ohne Focus auszugeben."]],
      akt:[["Strike: Obsidianäxte","A1","Angriff +11, Reichweite 5 Fuß, 2W6 + 11 Keen-Schaden. Bei einem Treffer kann er 1 Focus für zusätzlich 2W6 Keen-Schaden ausgeben."],
        ["Würgen","A1","Angriff +11, Reichweite 5 Fuß, 1W8 + 11 Wucht-Schaden; mit Vorteil, wenn er in diesem Zug Ironpull/Steelpush erfolgreich gegen das Ziel eingesetzt hat. Bei einem Treffer muss das Ziel eine Discipline-Probe gegen SG 19 bestehen, sonst ist es bis zum Ende seines nächsten Zuges Stunned."],
        ["Münzschuss (Kostet 1–5 Investiture)","A1","Angriff +11, Distanz 20 Fuß je Investiture, 1W12 + 11 Wucht-Schaden."],
        ["Burn Bronze (Kostet 1–6 Investiture)","A1","Bis Szenenende bemerkt Ironeyes in 320 Fuß jede Ausgabe von Investiture und jeden andauernden, von Investiture gespeisten Effekt wie die Burn-Aktionen von Allomanten, auch wenn die Investiture vor dieser Aktion ausgegeben wurde. Er spürt die ungefähre Richtung der Quellen und kann so viele Effekte genau nach Ort und Quelle verfolgen, wie er Investiture ausgegeben hat. Mit einer Allomancy-Probe gegen SG 15 als {A1} erkennt er, welche Kraft einen verfolgten Effekt erzeugt."],
        ["Burn Iron/Steel","A1","Bis Szenenende spürt er alle Quellen nicht-investierten Metalls außer Aluminium in 320 Fuß."],
        ["Ironpull/Steelpush (Kostet 1–5 Investiture)","A1","Er wählt ein mit Burn Iron/Steel gespürtes Metall und bewegt sich oder das Objekt geradlinig zum anderen hin oder von ihm weg, bis zu 20 Fuß je Investiture. Kleinere Objekte bewegen sich, er selbst bewegt sich bei gleich großen oder größeren; Befestigtes zählt zur Größe.\nKreativer Einsatz ist möglich. Gegen eine unwillige Figur braucht er eine Allomancy-Probe gegen ihre Physical-Verteidigung; richtet es Schaden an, einen Allomancy-Angriff mit 1W12 + 11 Wucht-Schaden."],
        ["Unentrinnbare Verfolgung","A1","Er wählt einen investierten Effekt, dessen Ort er dank Burn Bronze kennt, und bewegt sich bis zu seiner Bewegungsrate darauf zu. Gehört der Effekt zu einer Figur, legt er eine Allomancy-Probe gegen ihre Spiritual-Verteidigung ab. Bei Erfolg erhält er Vorteil auf Proben gegen sie und kann ihren Effekt bis zu eine Stunde ohne weitere Investiture für Burn Bronze verfolgen."],
        ["Burn Atium","A2","Für die nächsten 5 Runden wird bei Proben, mit denen Ironeyes körperlich auf eine andere Figur einwirkt (auch gegen Physical-Verteidigung), nicht gewürfelt: Alle W20 samt Vor- und Nachteilen zeigen 15. Wirkt ein Feind körperlich auf Ironeyes ein, zeigen dessen W20 5. Bevor die Wirkung endet, kann er sie als {FREI} aufrechterhalten."]],
      oc:["Ein Feind kann {OPP} ausgeben, um Burn Atium, Burn Bronze und Burn Iron/Steel zu beenden.","Die SL kann {KOMP} aus der Probe eines Feindes ausgeben, damit Ironeyes Ironpull/Steelpush als {REAKT} nutzt."]},
    {t:"leute", x:[
      {n:"In einer Kampagne", b:"Als einer der wenigen Überlebenden aus der Zeit des Obersten Herrschers kann Ironeyes Scadrials Geschichte erzählen und vor Autonomys Plänen warnen. Einst von Ruin beherrscht, kennt er die Gefahr der Shards vielleicht besser als jeder andere. Weil seine Stärke von seinen Atium-Vorräten abhängt, lässt er sich leicht in die passive Rolle eines Informanten schieben – so überstrahlt die Legende nie die Helden."},
      {n:"Metallkünste", b:"Der Werteblock nennt nur einige Metallkünste, genug für eine gelungene Begegnung. Du kannst ihm alle Allomantie-Module für Nebelgeborene der Ära 1 und Ferochemie mit Gold, Weißblech und Stahl geben (siehe Gegner-Module)."},
      {n:"Taktik", b:"Ironeyes ist schwer zu besiegen; Burn Bronze und Unentrinnbare Verfolgung machen ihn kaum überraschbar – mit 6 Investiture für Burn Bronze erkennt und durchdringt er sogar Kupferwolken. Im Nahkampf beherrscht er Feinde mit Würgen und Obsidianäxten, reagiert mit Ironpull/Steelpush auf das Geschehen und nutzt in der Not Burn Atium. Wie oft er das kann, begrenzt der Werteblock nicht; die SL kann es je nach Vorrat beschränken."}
    ]}
  ]},
  { id: "kandra", t: "Kandra", p: 240, ico: G + "ico-g8-kandra", b: [
    {t:"figur", lage:"f", img:I + "s244-adversaries-jordan-kerbow-gal-or-01", k:"Tier 2 und 3 · Rival · beide Ären", auf:"Die Kandra, vom Obersten Herrscher erschaffen, sind ein gestaltwandelndes Volk Scadrials (siehe „Kandra“ in Kapitel 2). Sie ahmen fast jede Art vollkommen nach, indem sie deren Körper verzehren und das Skelett tragen. Jeder Kandra besitzt zwei Hämalurgie-Stachel, die Segen, die Verstand verleihen und ihre Fähigkeiten steigern. Spion und Verteidiger sind nur zwei von unzähligen Formen; die Werteblöcke gehen davon aus, dass der Kandra seine Gestalt schon angenommen hat. Gestaltwandeln oder neue Kandra-Gegner baust du mit den Abstammungs-Modulen am Ende des Kapitels.",
      v:[["mb/figuren/aera1/kandra","Die Kandra"],["mb/figuren/aera2/melaan","MeLaan"],["mb/welt/schauplaetze1/gruben","Kandra-Heimat"]]},
    {t:"gegner", id:"kandra-verteidiger", n:"Kandra-Verteidiger", tier:2, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:4,spd:0,int:2,wil:4,awa:2,pre:2}, def:{phy:16,cog:16,spi:14}, hp:"52 (42–62)", focus:6, inv:0, deflect:"5 nur gegen Keen (Kandra-Abstammung)", move:"20 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Athletics +7, Heavy Weaponry +7", g:"Discipline +7, Intimidation +7", s:"Insight +5, Perception +5"},
      merk:[KR,["Wahrer Körper des Verteidigers","Der Kandra hat einen Wahren Körper aus Stein, mit dem er lange geübt hat. In diesen Knochen kann er Brace auch ohne nahe Deckung nutzen."],
        ["Versperren (Kostet 1 Focus)","Löst eine Figur einen Reactive Strike des Kandra aus und trifft er, kann er sich bis zu seiner Bewegungsrate auf ein freies Feld in 5 Fuß neben ihr Zielfeld bewegen."]],
      akt:[["Strike: Hammer","A1","Angriff +7, Reichweite 5 Fuß, 1W10 + 7 Wucht-Schaden. Bei einem Treffer ist das Ziel bis zum Ende des nächsten Zuges des Kandra Slowed."],
        ["Säureflasche (2 Anwendungen)","A2","Angriff +7, Distanz 20/60 Fuß, 2W4 + 7 Vital-Schaden. Bei einem Treffer ist das Ziel Afflicted [1W4 Vital], bis es mindestens 1 Gesundheit zurückgewinnt. Blast [5]: Bei einem Treffer erleidet jede andere Figur in 5 Fuß um das Ziel einen Graze; für 2 Focus trifft er stattdessen jede von ihnen."],
        ["Knochenbrechender Schlag (Kostet 2 Focus)","A3","Der Kandra bewegt sich bis zu seiner Bewegungsrate und nutzt Hammer gegen eine Slowed-Figur. Bei einem Treffer erleidet sie zusätzlich 2W10 Wucht-Schaden und eine Verletzung; ein Verletzungswurf von 0 oder weniger zählt als 1."]]},
    {t:"gegner", id:"kandra-spion", n:"Kandra-Spion", tier:3, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:2,spd:5,int:3,wil:3,awa:4,pre:6}, def:{phy:17,cog:16,spi:20}, hp:"58 (46–70)", focus:5, inv:0, deflect:"5 nur gegen Keen (Kandra-Abstammung)", move:"40 Fuß", senses:"20 Fuß (Sicht)",
      fk:{k:"Agility +7, Light Weaponry +8, Stealth +8", g:"Deduction +6, Discipline +6, Lore +5", s:"Deception +9, Insight +7, Perception +7, Persuasion +9"},
      merk:[["Undurchschaubare Miene","Gegen Proben, ob er lügt, erhält der Kandra einen Bonus auf seine Spiritual-Verteidigung in Höhe seines Deception-Modifikators."],KR,
        ["Geheime Identität","Werden die SC misstrauisch, dass ein Kandra unter ihnen ist, starte das positive Ereignis „Den Kandra entlarven“ mit 3 Feldern. Bis es mit Opportunities gefüllt ist, kann niemandem getraut werden, und Fähigkeiten, die Focus kosten, kosten 1 Focus mehr. Ist es voll, enthüllen die Figuren die Identität des Kandra, finden einen wichtigen Hinweis oder stellen fest, dass niemand ein Kandra ist."]],
      akt:[["Strike: Messer","A1","Angriff +8, Reichweite 5 Fuß oder Distanz 20/60 Fuß, 1W4 + 8 Keen-Schaden. Hatte er mindestens einen Vorteil, richtet er bei einem Treffer zusätzlich 3W8 Schaden an."],
        ["Strike: Revolver","A1","{ERA2} Angriff +8, Distanz 20/80 Fuß, 1W6 + 8 Keen-Schaden. Pierce: Dieser Schaden wird nicht durch Deflect gesenkt. Loaded [6]: Nachladen als {A1}."],
        ["Verstörende Gestalt","A1","Er verändert sein Aussehen, um zu erschrecken: Deception-Probe gegen die Cognitive-Verteidigung einer Figur in 30 Fuß, die ihn wahrnimmt. Bei Erfolg verliert das Ziel 2 Focus."],
        ["Wunde schließen (Kostet 1 Focus)","A2","Er wandelt sein verwundetes Fleisch und erhält 2W8 Gesundheit zurück."],
        ["Überraschungsmoment","REAKT","Einmal pro Szene, wenn eine Figur die Identität des verkleideten Kandra aufdeckt, kann er sich sofort bis zu seiner Bewegungsrate bewegen und Shove, Grapple oder Strike nutzen (ohne Aktion)."]]},
    {t:"leute", x:[
      {n:"Verträge und Spionage", b:"Im Letzten Reich bindet der Erste Vertrag die Kandra an den Dienst des Obersten Herrschers; wer die Heimat verlässt, muss Verträge mit Menschen schließen und ihnen als Spion dienen. Nach der Catacendre sind sie nicht mehr gebunden, doch viele dienen Harmony als Agenten."},
      {n:"Die Heimat", b:"Ohne Vertrag kehren die Kandra des Letzten Reichs in ihre verborgene Heimat zurück und tragen dort statt Knochen Wahre Körper aus Holz, Stein, Metall oder Kristall. Kandra-Verteidiger bewachen die Heimat und verwahren gefangene Kandra; sie tragen oft Waffen und Werkzeuge, die gegen ihr eigenes Volk wirken."},
      {n:"Taktik", b:"Der Verteidiger schließt so schnell wie möglich auf, bleibt mit Versperren dran, schlägt mit dem Hammer zu und folgt im nächsten Zug mit dem Knochenbrechenden Schlag; die Säureflasche hilft gegen Fernkämpfer oder abtrünnige Kandra. Der Spion glänzt mit Undurchschaubarer Miene in der Spionage. Die meisten Kandra sind friedfertig und fliehen enttarnt mit Überraschungsmoment – aggressivere schlagen stattdessen zu. Verstörende Gestalt verunsichert Feinde, und in der Not schließt Wunde schließen die Verletzungen."}
    ]}
  ]},
  { id: "koloss", t: "Koloss", p: 242, ico: G + "ico-g8-koloss", b: [
    {t:"figur", lage:"f", img:I + "s246-adversaries-those-figures-were-deep-blue-01", k:"Tier 2 bis 4 · Rival · beide Ären", auf:"Die Koloss sind ein Volk Scadrials, vom Obersten Herrscher als Heer erschaffen. Ein Hämalurg setzt einem Menschen vier Hämalurgie-Stachel ein, für jeden wird ein anderer Mensch getötet. Die Stachel enthalten Stücke der Seelennetze der Opfer und verleihen ungeheure Körperkraft: Koloss werden groß und mächtig, manche bis zu zwölf Fuß, mit der typischen blauen Haut und den roten Augen. Im Cognitive Realm erscheint jeder Koloss nach dem Tod jedoch als der Mensch, der er war.",
      v:[["mb/welt/schauplaetze1/halbmond","Halbmond-Ödland"],["mb/welt/schauplaetze2/roughs","Roughs"]]},
    {t:"bildreihe", x:[I + "s245-adversaries-01", I + "s245-adversaries-koloss-across-eras-01"]},
    {t:"gegner", id:"koloss-neuling", n:"Koloss-Neuling", tier:2, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:6,spd:3,int:1,wil:3,awa:1,pre:3}, def:{phy:19,cog:14,spi:14}, hp:"50 (40–60)", focus:5, inv:0, deflect:"2 (Koloss-Abstammung)", move:"30 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Athletics +8, Heavy Weaponry +8", g:"Intimidation +6", s:"Perception +4"},
      merk:[KW, KU],
      akt:[["Strike: Koloss-Klinge","A1","Angriff +8, Reichweite 10 Fuß, 1W12 + 8 Wucht-Schaden; kein Graze möglich. Bei einem Treffer gegen ein großes oder kleineres Ziel kann er 1 Focus ausgeben, um es Prone zu werfen."],
        ["Zermalmen","A2","Angriff +8, Reichweite 5 Fuß, 2W8 + 8 Wucht-Schaden, gegen ein Prone-Ziel zusätzlich 1W8. Bei einem Treffer erleidet jede Figur in 5 Fuß um das Ziel, deren Physical-Verteidigung das Angriffsergebnis nicht übersteigt, einen Graze."], KD]},
    {t:"gegner", id:"koloss-veteran", n:"Koloss-Veteran", tier:3, rolle:"Rival", typ:"Großer Humanoid",
      att:{str:7,spd:4,int:2,wil:4,awa:2,pre:4}, def:{phy:21,cog:16,spi:16}, hp:"72 (58–86)", focus:6, inv:0, deflect:"2 (Koloss-Abstammung)", move:"30 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Athletics +10, Heavy Weaponry +10", g:"Intimidation +8", s:"Perception +6"},
      merk:[KW, KU],
      akt:[["Strike: Koloss-Klinge","A1","Angriff +10, Reichweite 10 Fuß, 1W20 + 10 Wucht-Schaden; kein Graze möglich. Bei einem Treffer gegen ein riesiges oder kleineres Ziel kann er 1 Focus ausgeben, um es Prone zu werfen."],
        ["Zermalmen","A2","Angriff +10, Reichweite 5 Fuß, 2W10 + 10 Wucht-Schaden, gegen ein Prone-Ziel zusätzlich 1W10. Bei einem Treffer erleidet jede Figur in 5 Fuß um das Ziel, deren Physical-Verteidigung das Angriffsergebnis nicht übersteigt, einen Graze."], KD,
        ["Dezimieren","A3","Er schwingt die Klinge wild. Jede Figur in 10 Fuß legt eine Agility-Probe gegen SG 18 ab: bei Misserfolg 4W10 Wucht-Schaden und bis zum Ende ihres nächsten Zuges Disoriented, bei Erfolg 2W10 Wucht-Schaden."], KZ]},
    {t:"gegner", id:"koloss-uralt", n:"Uralter Koloss", tier:4, rolle:"Rival", typ:"Großer Humanoid",
      att:{str:8,spd:5,int:3,wil:5,awa:3,pre:5}, def:{phy:23,cog:18,spi:18}, hp:"94 (75–113)", focus:7, inv:0, deflect:"3 (Koloss-Abstammung)", move:"40 Fuß", senses:"20 Fuß (Sicht)",
      fk:{k:"Athletics +12, Heavy Weaponry +12", g:"Intimidation +10", s:"Perception +8"},
      merk:[KW, KU],
      akt:[["Strike: Koloss-Klinge","A1","Angriff +12, Reichweite 15 Fuß, 1W20 + 12 Wucht-Schaden; kein Graze möglich. Bei einem Treffer gegen ein riesiges oder kleineres Ziel kann er 1 Focus ausgeben, um es Prone zu werfen."],
        ["Zermalmen","A2","Angriff +12, Reichweite 10 Fuß, 2W12 + 12 Wucht-Schaden, gegen ein Prone-Ziel zusätzlich 1W12. Bei einem Treffer erleidet jede Figur in 5 Fuß um das Ziel, deren Physical-Verteidigung das Angriffsergebnis nicht übersteigt, einen Graze."], KD,
        ["Dezimieren","A3","Jede Figur in 15 Fuß legt eine Agility-Probe gegen SG 20 ab: bei Misserfolg 4W12 Wucht-Schaden, Prone und bis zum Ende ihres nächsten Zuges Disoriented, bei Erfolg 2W12 Wucht-Schaden."], KZ,
        ["Rasender Ansturm","REAKT","Wird er von einem Angriff getroffen oder gestreift, kann er bis zu 50 Fuß auf den Angreifer zustürmen und einen Strike gegen ihn ausführen."]]},
    {t:"tbl", h:"Begegnung mit Koloss: Opportunities und Complications", w:1, head:["","Beispiel"], rows:[
      ["{OPP}","Die lose Haut eines Koloss verhakt sich und reißt. Trifft ihn das nächste Mal ein SC, richtet der Angriff Höchstschaden an, und der Koloss ist Afflicted [1W4 Vital je SC-Tier]."],
      ["{OPP}","Bis Szenenende richten Angriffe gegen einen Koloss unter Verzehrender Wut zusätzlich 1W8 Schaden an."],
      ["{OPP}","Starte das positive Ereignis „Das Blatt wenden“ mit drei Feldern. Füllen die SC es mit Opportunities, wechseln ein Koloss-Veteran oder vier Koloss-Neulinge die Seite und kämpfen bis Szenenende mit den SC."],
      ["{KOMP}","Starte das negative Ereignis „Heulende Verstärkung“ mit drei Feldern. Füllt die SL es mit Complications, treffen zwei weitere Koloss-Neulinge ein."],
      ["{KOMP}","Ein Koloss bewegt sich bis zur doppelten Bewegungsrate auf einen SC zu und führt einen Strike gegen ihn aus."],
      ["{KOMP}","Ein Koloss erhält 1W4 Focus zurück und bewegt sich bis zu seiner Bewegungsrate auf einen SC zu."]]},
    {t:"leute", x:[
      {n:"Im Wandel der Ären", b:"Unter dem Obersten Herrscher sind die Koloss sein Zwangsheer – so begegnen die SC ihnen am ehesten. Mit seinem Tod und dem Aufstieg Harmonys werden sie frei, leben in Clans in den Roughs, und ihre koloss-blütigen Nachkommen sind im Elendel-Becken immer häufiger."},
      {n:"Taktik", b:"Koloss sind auf jedem Tier tödlich. Schon ein Neuling wirft mit der Klinge ein Opfer um und zermalmt es dann – am besten eines unter Demoralisieren. Ein Veteran dezimiert, wenn er umzingelt ist, und sichert seine Treffer mit Verzehrender Wut. Ein uralter Koloss beherrscht das Feld noch mehr und wirft sich mit Rasendem Ansturm mit verheerender Wucht auf neue Gegner."}
    ]}
  ]},
  { id: "kolossbluetig", t: "Koloss-blütiger Offizier {ERA2}", p: 246, ico: G + "ico-g8-kolossbluetig", b: [
    {t:"figur", lage:"f", img:I + "s249-koloss-blooded-officer-tactics-01", k:"Tier 1 · Rival · Ära 2", auf:"Nach der Catacendre können sich Koloss fortpflanzen; ihre Nachkommen heißen koloss-blütig. Sie ähneln Menschen, behalten aber blaue oder graue Hauttöne. Körperlich unterscheiden sie sich sonst nicht, gelten aber als stärker und ausdauernder – viele trainieren zu Höchstleistungen und arbeiten als Schläger oder Leibwächter, doch man findet sie in jedem Beruf im Becken. Dieser Offizier führt Truppen: ein Sergeant im Heer, ein Bootsmann auf einem Pewternaut oder ein Polizeichef. Weitere koloss-blütige Gegner baust du mit den Abstammungs-Modulen."},
    {t:"gegner", id:"kolossbluetig", n:"Koloss-blütiger Offizier", tier:1, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:3,spd:2,int:1,wil:2,awa:2,pre:1}, def:{phy:15,cog:13,spi:13}, hp:"22 (18–26)", focus:4, inv:0, move:"25 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Athletics +5, Heavy Weaponry +5", g:"Intimidation +4", s:"Leadership +3, Perception +3, Survival +3"},
      merk:[KU],
      akt:[["Strike: Hammer","A1","Angriff +5, Reichweite 5 Fuß, 1W10 + 5 Wucht-Schaden. Bei einem Treffer ist das Ziel bis zum Ende seines nächsten Zuges Slowed."],
        ["Strike: Schrotflinte","A1","Angriff +5, Distanz 20/60 Fuß, 1W10 + 5 Keen-Schaden. Bei einem Treffer erleidet jede andere Figur (außer dem Offizier) in 5 Fuß um das Ziel einen Graze. Pierce: Dieser Schaden wird nicht durch Deflect gesenkt. Loaded [2]: Nachladen als {A1}."],
        ["Koloss-Erholung","A1","Einmal pro Szene erhält er 2W6 Gesundheit zurück."],
        ["Rein da!","A2","Athletics-Probe gegen die Physical-Verteidigung einer großen oder kleineren Figur in 5 Fuß. Bei Erfolg stößt er sie bis zu 10 Fuß weg, dann kann sich ein Verbündeter in 10 Fuß sofort bis zu 10 Fuß bewegen, ohne Reactive Strikes auszulösen."],
        ["Nimm das für mich (Kostet 1 Focus)","REAKT","Bevor er angegriffen wird, legt er eine Athletics-Probe gegen die Physical-Verteidigung eines anderen großen oder kleineren Feindes in 5 Fuß ab. Bei Erfolg tauschen sie die Plätze, und der Feind wird zum Ziel des Angriffs."]]},
    {t:"leute", x:[{n:"Taktik", b:"Ohne die rohe Kraft seiner stacheltragenden Verwandten beherrscht der Offizier dennoch das Feld. Mit Rein da! schiebt er Feinde herum und öffnet Lücken für Verbündete; Koloss-Erholung und Nimm das für mich lassen ihn furchtlos von vorn führen. Wenn nötig, kämpft er auf Distanz mit der Schrotflinte."}]}
  ]},
  { id: "pilot", t: "Malwischer Pilot {ERA2}", p: 247, ico: G + "ico-g8-pilot", b: [
    {t:"figur", lage:"f", img:I + "s250-malwish-pilot-tactics-01", k:"Tier 1 · Rival · Ära 2", auf:"Malwische Piloten fliegen meist kleine, allomantisch angetriebene Luftschiffe. Ihre kleinen, fähigen Besatzungen tragen eiserne „Medaillons“ – ungesiegelte Metallgeister –, mit denen sie sich für den Flug leichter machen. Das junge Verhältnis zwischen Südscadrial und dem Becken ist angespannt, auch wegen umstrittener Ansprüche auf die Bänder der Trauer: Eine Figur aus dem Becken trifft vielleicht freundliche Piloten unter harmlosen Umständen – oder eine angriffslustige Besatzung auf politischer oder militärischer Mission.",
      v:[["mb/figuren/aera2/malwish","Die Malwish"]]},
    {t:"gegner", id:"pilot", n:"Malwischer Pilot", tier:1, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:1,spd:2,int:3,wil:2,awa:3,pre:1}, def:{phy:14,cog:15,spi:14}, hp:"30 (24–36)", focus:4, inv:0, move:"25 Fuß", senses:"20 Fuß (Sicht)",
      fk:{k:"Agility +4, Light Weaponry +4", g:"Deduction +5, Discipline +4, Lore +4", s:"Insight +4, Perception +5, Survival +5"},
      merk:[["Geübt am Steuer","Vorteil auf Proben zu Luftfahrzeugen und Navigation."]],
      akt:[["Strike: Seitschwert","A1","Angriff +4, Reichweite 5 Fuß, 1W6 + 4 Keen-Schaden. Bei einem Treffer gegen ein mittelgroßes oder kleineres Ziel kann sie 1 Focus ausgeben, um es 5 Fuß wegzustoßen."],
        ["Stahlgeladene Zündladung (2 Anwendungen)","A2","Angriff +4, Distanz 20/60 Fuß, 1W6 + 2 Wucht-Schaden. Ob Treffer oder nicht: Jede Figur in 10 Fuß um das Ziel, die nicht-investiertes Metall außer Aluminium trägt oder bei sich hat, wird 10 Fuß vom Ziel weggestoßen. Blast [10]: Bei einem Treffer erleidet jede andere Figur in 10 Fuß um das Ziel einen Graze; für 2 Focus trifft sie stattdessen jede von ihnen."],
        ["Gewicht im Medaillon speichern","A1","Sie aktiviert ihr Eisenmedaillon. Bis sie es als {FREI} abschaltet, gilt: Sie zählt für alle Effekte außer dem Raum, den sie einnimmt, als eine Größe kleiner. · Sie erleidet keinen Fallschaden. · Nahkampfangriffe gegen sie erhalten einen Vorteil. · Unfreiwillige Bewegung durch körperliche Kraft verdoppelt sich."],
        ["Federleichte Fliegerin","REAKT","Bevor sie unter Gewicht speichern Wucht- oder Keen-Schaden erleidet, senkt sie ihn um 4 und bewegt sich bis zu 10 Fuß von der Quelle weg, ohne Reactive Strikes auszulösen. Außerdem erhält sie einen Vorteil auf ihre nächste Probe bis zum Ende ihres nächsten Zuges."]]},
    {t:"leute", x:[{n:"Taktik", b:"Piloten treten mit ihrer Besatzung auf – meist Gemeine, Händler oder Gesellschaftslöwen, alle bewaffnet und mit Eisenmedaillon (also mit Gewicht im Medaillon speichern). Die Pilotin eröffnet mit der Stahlgeladenen Zündladung aus der Ferne, um Feinde aus dem Gleichgewicht zu bringen, und stürzt sich dann mit dem Seitschwert auf sie. Die Medaillons sind für den Flug gedacht, helfen aber, aus gefährlichen Lagen zu entwischen."}]}
  ]},
  { id: "drahtzieher", t: "Drahtzieher", p: 248, ico: G + "ico-g8-drahtzieher", b: [
    {t:"figur", lage:"f", img:I + "s251-mastermind-tactics-01", k:"Tier 2 · Boss · beide Ären", auf:"Von Einbruchsbanden und Gangs bis zu politischen Bewegungen und Rebellengruppen braucht jede Organisation ihre Drahtzieher. Diese analytischen Anführer sehen das große Ganze, bedenken alle Eventualitäten, reagieren flexibel und haben stets ein Ass im Ärmel. Selbst unter hochspezialisierten Fachleuten sorgt ihre Gegenwart dafür, dass alle möglichst wirksam zusammenarbeiten. Sie schmieden den Plan, achten auf seine Ausführung und improvisieren, wenn etwas schiefgeht. Es braucht einen klugen Gegner, um einen Drahtzieher in die Enge zu treiben – und einen noch klügeren, um vorherzusehen, was er dann tut."},
    {t:"gegner", id:"drahtzieher", n:"Drahtzieher", tier:2, rolle:"Boss", typ:"Mittelgroßer Humanoid",
      att:{str:1,spd:4,int:4,wil:3,awa:2,pre:3}, def:{phy:15,cog:17,spi:15}, hp:"102 (82–122)", focus:7, inv:0, move:"30 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Agility +6, Light Weaponry +7, Thievery +7", g:"Deduction +7, Discipline +6, Lore +6", s:"Insight +4, Leadership +6, Perception +5, Persuasion +5"},
      merk:[["Boss","Der Drahtzieher hat in jeder Runde einen schnellen und einen langsamen Zug. Nach dem Zug eines Feindes kann er 1 Focus ausgeben, um sofort ein zusätzliches {A1} oder {FREI} zu nutzen. Außerdem kann er in seinem Zug 1 Focus ausgeben, um einen Zustand von sich zu entfernen."],
        ["Mühelose Absicherung","Er kann einen Graze erzielen, ohne Focus auszugeben."],
        ["Flexible Strategie","Gelingt ihm Gain Advantage, kann er den Vorteil einem Verbündeten in 30 Fuß geben."]],
      akt:[["Strike: Seitschwert","A1","Angriff +7, Reichweite 5 Fuß, 1W6 + 7 Keen-Schaden. Hat das Ziel in seinem letzten Zug einen Verbündeten des Drahtziehers angegriffen, richtet der Treffer zusätzlich 2W6 Schaden an."],
        ["Strike: Kurzbogen","A1","{ERA1} Angriff +7, Distanz 80/320 Fuß, 1W6 + 7 Keen-Schaden. Trifft der Angriff auch die Cognitive-Verteidigung des Ziels, ist es bis zum Ende seines nächsten Zuges Slowed."],
        ["Strike: Revolver","A1","{ERA2} Angriff +7, Distanz 20/80 Fuß, 1W6 + 7 Keen-Schaden. Pierce: Dieser Schaden wird nicht durch Deflect gesenkt. Loaded [6]: Nachladen als {A1}."],
        ["Folgt mir","A1","Er weist einen beeinflussbaren Verbündeten in 60 Fuß an. Dieser kann sich mit {REAKT} bis zu seiner Bewegungsrate bewegen, ohne Reactive Strikes auszulösen, und dann nach Wahl des Drahtziehers einen Strike ausführen oder bis zum Ende seines nächsten Zuges Focused sein. Der Strike richtet bei Treffer oder Graze zusätzlich 1W8 Schaden an."],
        ["Vorausdenken (Kostet 1 Focus)","A2","Er zieht ein Ass aus dem Ärmel: **Versteckte Falle** – er löst in einem 10-Fuß-Quadrat in 60 Fuß eine Falle aus und legt einen Thievery-Fernangriff gegen jedes Ziel darin ab, 2W8 Keen-, Energie- oder Wucht-Schaden; das Feld wird zu schwierigem oder gefährlichem Gelände [1W8 Schaden derselben Art]. **Geheimes Lager** – er nutzt sofort Recover, falls verfügbar (ohne Aktion), und zieht einen passenden Gegenstand hervor, etwa eine Aluminiumwaffe, ein Hazekiller-Geschoss oder eine allomantische Granate; er erhält {A1} nur für eine Aktion damit. **Verstärkung** – ein Minion von Tier 1 kommt in die Szene und kann in dieser Runde einen schnellen oder langsamen Zug machen."]],
      oc:["Ein Feind kann {OPP} ausgeben, um die Abstimmung seiner Verbündeten zu stören: Bis zum Ende des nächsten Zuges dieses Feindes kann er Folgt mir nicht nutzen.","Die SL kann {KOMP} aus der Probe eines Feindes ausgeben, damit er Vorausdenken als {REAKT} nutzt."]},
    {t:"leute", x:[{n:"Taktik", b:"Ein Drahtzieher lenkt lieber aus dem Hintergrund und kämpft fast nie ohne Verbündete – doch mit Flexibler Strategie und Vorausdenken ist er auf dem Schlachtfeld gefährlich. Mit Folgt mir setzt er seine Leute wie Schachfiguren und formt den Kampf zu seinen Gunsten. Er greift lieber mit Kurzbogen oder Revolver aus der Ferne an, wartet aber stets auf die perfekte Gelegenheit, mit dem Seitschwert in den Rücken zu fallen."}]}
  ]},
  { id: "haendler", t: "Händler", p: 250, ico: G + "ico-g8-haendler", b: [
    {t:"figur", lage:"f", img:I + "s253-adversaries-01", k:"Tier 1 · Rival · beide Ären", auf:"Ob aus Gewinnstreben, Leidenschaft oder Gier: Händler beschaffen, was sonst kaum zu haben ist. Unehrliche füllen nur ihre Taschen, verknappen Waren, um Preise zu treiben, oder liefern Güter und Geld wissentlich an die Falschen. Für Helden ist Handel oft unverzichtbar – ein guter, verlässlicher Händler kann alles ändern."},
    {t:"gegner", id:"haendler", n:"Händler", tier:1, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:1,spd:1,int:1,wil:2,awa:2,pre:2}, def:{phy:12,cog:13,spi:14}, hp:"18 (15–21)", focus:4, inv:0, move:"25 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Light Weaponry +2", g:"Crafting +3, Deduction +2", s:"Insight +4, Perception +3, Persuasion +4"},
      merk:[["Geschäftssinn","Widersteht er im Gespräch zum ersten Mal Einfluss, kostet es ihn keinen Focus."],
        ["Spezialsortiment","Vorteil auf Proben zu seinem Warenschwerpunkt, etwa Schusswaffen, Metalle oder Schmuck."],
        ["Unerwartete Ware","Einmal pro Szene, wenn ein SC im Gespräch mit ihm {OPP} würfelt, hat er etwas Seltenes oder von den SC Benötigtes auf Lager."]],
      akt:[["Strike: Behelfswaffe","A1","Angriff +2, Reichweite 5 Fuß, 1W4 + 2 Wucht-Schaden."],
        ["Strike: Stupsnasenpistole","A1","{ERA2} Angriff +2, Distanz 20/60 Fuß, 1W4 + 2 Keen-Schaden. Pierce: Dieser Schaden wird nicht durch Deflect gesenkt. Loaded [6]: Nachladen als {A1}."],
        ["Gegenargument","A2","Persuasion-Probe gegen die Spiritual-Verteidigung einer Figur. Bei Erfolg verliert das Ziel 2 Focus."]]},
    {t:"leute", x:[
      {n:"Beschaffen und Erfinden", b:"Händler liefern, was andere nicht können – Metalle, Waffen, Juwelen oder Spezialwaren. Vertrauenswürdige werden verlässliche Partner mit einzigartigen Neuheiten für jene, die zahlen können: seltene Metalle und neue Legierungen in Ära 1, neue Schusswaffentechnik in Ära 2. So kann ein Händler den SC einen entscheidenden Vorteil verschaffen; für besonders erfinderische Händler bieten die Regeln zu Handwerk und Erfindungen in Kapitel 7 des Handbook Anregungen."},
      {n:"Taktik", b:"Ein Händler will aus jedem Gespräch mit einem guten Geschäft gehen. Mit Geschäftssinn behält er unter Druck die Oberhand und zermürbt die Figuren mit Gegenargument. Doch er will keine Feinde: Läuft es schlecht, macht er lieber Zugeständnisse, als einen Kontakt zu verlieren. Für Kämpfe ist er kaum gerüstet und versucht sofort zu fliehen, gedeckt von Angriffen."}
    ]}
  ]}
]);
})();
