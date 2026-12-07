(function(){
var I = "gal/mb-world-guide/full/", G = "gal/mb-world-guide/";
var PIERCE = "Pierce: Dieser Schaden wird nicht durch Deflect gesenkt.";
var ATIUM = function(r, n){ return "Für die nächsten " + r + " Runden wird bei Proben, mit denen " + n + " körperlich auf eine andere Figur einwirkt (auch gegen Physical-Verteidigung), nicht gewürfelt: Alle W20 samt Vor- und Nachteilen zeigen 15. Wirkt ein Feind körperlich auf " + n + " ein, zeigen dessen W20 5."; };
var PULL = function(inv, dmg){ return "Wählt ein mit Burn Iron/Steel gespürtes Metallobjekt und bewegt sich oder das Objekt geradlinig zum anderen hin oder von ihm weg, bis zu 20 Fuß je Investiture. Kleinere Objekte bewegen sich, bei gleich großen oder größeren bewegt sich die Figur selbst; Befestigtes zählt zur Größe.\nKreativer Einsatz ist möglich, etwa Entwaffnen oder einen Feind in der Flugbahn treffen. Gegen eine unwillige Figur ist eine Allomancy-Probe gegen ihre Physical-Verteidigung nötig; richtet es Schaden an, ein Allomancy-Angriff mit " + dmg + " Wucht-Schaden."; };
var BRONZE = "Bis Szenenende bemerkt die Figur in 320 Fuß jede Ausgabe von Investiture und jeden andauernden, von Investiture gespeisten Effekt wie die Burn-Aktionen von Allomanten, auch wenn die Investiture vor dieser Aktion ausgegeben wurde. Sie spürt die ungefähre Richtung der Quellen und kann so viele Effekte genau nach Ort und Quelle verfolgen, wie sie Investiture ausgegeben hat. Mit einer Allomancy-Probe gegen SG 15 als {A1} erkennt sie, welche Kraft einen verfolgten Effekt erzeugt.";
COS.abs("mb", "gegner", [
  { id: "nebelgeboren", t: "Nebelgeborene {ERA1}", p: 251, ico: G + "ico-g8-nebelgeboren", b: [
    {t:"figur", lage:"f", img:I + "s254-it-was-said-that-mistborn-01", k:"Tier 3 · Boss und Rival · Ära 1", auf:"Allomantie, eine der Metallkünste Scadrials, lässt ihren Anwender geschluckte Metalle verbrennen und dafür je eine Fähigkeit nutzen. Als rohe, mächtige Kunst zieht sie entschlossene, kühne Menschen an – allen voran die Nebelgeborenen. Sie können alle sechzehn Metalle verbrennen und arbeiten meist für eines der Großen Häuser.",
      v:[["mb/figuren/aera1/vin","Vin"],["mb/figuren/aera1/kelsier","Kelsier"],["mb/figuren/aera1/venture","Zane"]]},
    {t:"gegner", id:"nebelgeboren-assassine", n:"Nebelgeborener Assassine", tier:3, rolle:"Boss", typ:"Mittelgroßer Humanoid",
      att:{str:3,spd:5,int:3,wil:4,awa:3,pre:4}, def:{phy:18,cog:17,spi:17}, hp:"190 (152–228)", focus:8, inv:8, move:"40 Fuß", senses:"20 Fuß (Sicht)",
      fk:{k:"Agility +9, Light Weaponry +9", g:"Discipline +8, Intimidation +8", s:"Insight +7, Leadership +8, Perception +7, Survival +7", m:"Allomancy +8 (4 Ränge; alle)"},
      merk:[["Boss","Der Nebelgeborene hat in jeder Runde einen schnellen und einen langsamen Zug. Nach dem Zug eines Feindes kann er 1 Focus ausgeben, um sofort ein zusätzliches {A1} oder {FREI} zu nutzen. Außerdem kann er in seinem Zug 1 Focus ausgeben, um einen Zustand von sich zu entfernen."],
        ["Nebelmantel","Vorteil auf Intimidation-Proben gegen Nicht-Nebelgeborene. In einem Bereich, der die Sicht behindert, erhält er Vorteil auf Stealth-Proben gegen Figuren, deren Hauptsinn dort behindert ist; diese erhalten Nachteil auf Perception-Proben gegen ihn."]],
      akt:[["Strike: Obsidianmesser","A1","Angriff +9, Reichweite 5 Fuß oder Distanz 20/60 Fuß, 1W4 + 9 Keen-Schaden. Bei einem Treffer kann er 1 Focus für zusätzlich 2W8 Schaden ausgeben."],
        ["Münzschuss (Kostet 1–4 Investiture)","A1","Angriff +8, Distanz 20 Fuß je Investiture, 1W10 + 8 Wucht-Schaden."],
        ["Tanz des Assassinen","A2","Er bewegt sich bis zu seiner Bewegungsrate und führt einen Strike aus. Bei einem Treffer ist das Ziel bis zum Ende seines nächsten Zuges Disoriented."],
        ["Burn Iron/Steel","A1","Bis Szenenende spürt er alle Quellen nicht-investierten Metalls außer Aluminium in 160 Fuß."],
        ["Burn Tin (Kostet 1–4 Investiture)","A1","Er schärft seine Sinne bis Szenenende oder bis er es in einem späteren Zug als {FREI} beendet: Er ist Enhanced [Awareness], Bonus = halbe ausgegebene Investiture (aufgerundet). · Alle seine Sinne sind übernatürlich: Beim ersten verstärkten Reiz je Runde braucht er eine Discipline-Probe (SG 12 + Wert von Enhanced [Awareness]), sonst ist er bis zum Ende seines nächsten Zuges Disoriented.\nGelingt ihm Gain Advantage mit Deduction oder einer Awareness-Fertigkeit, richtet sein nächster Angriff gegen dieses Ziel zusätzlich 1W10 Schaden an."],
        ["Ironpull/Steelpush (Kostet 1–4 Investiture)","A1", PULL(4, "1W10 + 8")],
        ["Burn Atium (1 Anwendung)","A2", ATIUM(4, "der Nebelgeborene") + " Bevor die Wirkung endet, kann er sie als {FREI} aufrechterhalten, indem er eine weitere Anwendung von Burn Atium ausgibt (die er durch eine Complication erhalten kann, siehe unten)."],
        ["Geschoss umlenken (Kostet 1 Investiture)","REAKT","Bevor ein Verbündeter in 160 Fuß mit einem Metallgeschoss angegriffen wird, das er mit Burn Iron/Steel spürt, wird er selbst zum Ziel des Angriffs."]],
      oc:["Ein Feind kann {OPP} ausgeben, um Burn Atium, Burn Tin und Burn Iron/Steel zu beenden.","Die SL kann {KOMP} aus der Probe eines Feindes ausgeben, damit er Drink Vial als {REAKT} nutzt oder eine zusätzliche Anwendung von Burn Atium erhält."]},
    {t:"bildreihe", x:[I + "s256-actions-01", I + "s254-mistborn-tactics-01"]},
    {t:"gegner", id:"nebelgeboren-hoefling", n:"Nebelgeborener Höfling", tier:3, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:3,spd:5,int:3,wil:4,awa:3,pre:4}, def:{phy:18,cog:17,spi:17}, hp:"70 (56–84)", focus:8, inv:8, move:"40 Fuß", senses:"20 Fuß (Sicht)",
      fk:{k:"Agility +9, Light Weaponry +9", g:"Discipline +8, Intimidation +8", s:"Insight +7, Leadership +8, Perception +7, Survival +7", m:"Allomancy +8 (4 Ränge; alle)"},
      merk:[["Einflussreiche Haltung","Würde er in einer Szene zum ersten Mal Focus ausgeben, um Einfluss zu widerstehen, kostet es nichts, und jeder Feind in der Szene verliert 1W4 Focus."],
        ["Kriegsbereit","Zu Szenenbeginn kann die SL das negative Ereignis „Die Verhandlung scheitert“ mit 3 Feldern starten. Ist es mit Complications gefüllt, erhält der Höfling alle Gesundheit zurück und wird zum Nebelgeborenen Assassinen; er nutzt dessen Werteblock, behält aber seinen aktuellen Focus und seine Investiture."]],
      akt:[["Strike: Obsidianmesser","A1","Angriff +9, Reichweite 5 Fuß oder Distanz 20/60 Fuß, 1W4 + 9 Keen-Schaden. Bei einem Treffer kann er 1 Focus für zusätzlich 2W8 Schaden ausgeben."],
        ["Burn Copper (Kostet 1 Investiture)","A1","Er erzeugt eine Kupferwolke um sich mit bis zu 30 Fuß Radius: Investierte Kräfte und Sinne erkennen weder die Wolke noch Figuren oder Investiture-Nutzung darin. · Sein Geist und seine Gefühle sind gegen investierte Effekte geschützt. · Beides gilt nicht gegen investierte Effekte, die mindestens 6 Investiture kosten. Die Wolke bewegt sich mit ihm und hält bis Szenenende oder bis er sie in einem späteren Zug als {FREI} beendet."],
        ["Burn Brass/Zinc (Kostet 1–4 Investiture)","A2","Er wählt ein Gefühl und ein oder mehrere Ziele in einem großen Bereich (10 Fuß) in 160 Fuß und legt gegen jedes eine Allomancy-Probe gegen die Spiritual-Verteidigung ab. Bei Erfolg wird das Gefühl besänftigt oder aufgewiegelt und beeinflusst das Ziel bis zum Ende seines nächsten Zuges. Bevor die Wirkung endet, kann er sie für alle Ziele im Bereich mit 1 oder mehr Investiture als {FREI} aufrechterhalten. Ein Ziel kann als {FREI} widerstehen, indem es so viel Focus ausgibt, wie er Investiture ausgegeben hat; dann ignoriert es die Gefühle bis zum Beginn seines nächsten Zuges."],
        ["Überwältigendes Gefühl (Kostet 2 Investiture)","FREI","Er wählt eine von Burn Brass/Zinc betroffene Figur mit 0 Focus. Solange die Wirkung anhält, ist sie Stunned."]]},
    {t:"leute", x:[
      {n:"In einer Kampagne", b:"Nebelgeborene sind viel seltener als Mistings, die nur ein Metall verbrennen. Tauchen sie auf, sorgt das oft für eine packende Wendung – besonders, wenn die SC den Feind für einen bloßen Misting hielten und er seine ganze Macht offenbart. Meist schützen sie die Großen Häuser und das Reich und sind eher Feinde als Verbündete; als Verbündete mit Vorsicht einsetzen, denn ein Nebelgeborener überstrahlt eine Gruppe mit wenig oder keiner Allomantie leicht."},
      {n:"Metallkünste", b:"Höfling und Assassine stützen verschiedene Momente einer Geschichte und können dieselbe Figur zu unterschiedlichen Zeiten darstellen. Jeder Werteblock nennt nur einige Metallkünste; weitere Allomantie-Module lassen sich ergänzen."},
      {n:"Taktik", b:"Der Assassine ist beweglich, flexibel und schwer zu stellen: Burn Tin und Burn Iron/Steel machen ihn kaum überraschbar, Ironpull/Steelpush schnell, Burn Atium überwältigend. Der Höfling beherrscht soziale Begegnungen mit seiner Einflussreichen Haltung, beeinflusst Mengen mit Burn Brass/Zinc und lähmt Feinde mit Überwältigendem Gefühl. Beide nutzen ihr volles Können, fliehen aber, wenn es schlecht steht; scheitern Verhandlungen, wird die Szene vielleicht zum gefährlichen Kampf oder zur Verfolgungsjagd."}
    ]}
  ]},
  { id: "nebelgespenst", t: "Nebelgespenst", p: 254, ico: G + "ico-g8-nebelgespenst", b: [
    {t:"figur", lage:"f", img:I + "s257-adversaries-mistwraith-tactics-01", k:"Tier 2 · Minion · beide Ären", auf:"Nachts kriechen Nebelgespenster schlurfend durch die Nebel und fressen Leichen, um ihren aufgeblähten, zusammengewürfelten Körpern Muskeln, Köpfe und Glieder hinzuzufügen – das Durcheinander bleibt durch ihre durchscheinende Haut sichtbar. Meist sind sie etwa zehn Fuß hoch und zwanzig lang. Die vernunftlosen Wesen handeln aus Instinkt, fressen und vermehren sich. Trotz ihres grausigen Aussehens sind sie harmlose Aasfresser – doch das weiß kaum jemand, und manche zweifeln sogar, dass es sie gibt. Im Volksglauben, besonders bei den Skaa, ranken sich viele Legenden um sie; nach der Catacendre stellen manche Nebelgespenst-Statuen auf Friedhöfe, um „revierbewusste“ Artgenossen fernzuhalten – wohl reiner Aberglaube."},
    {t:"gegner", id:"nebelgespenst", n:"Nebelgespenst", tier:2, rolle:"Minion", typ:"Riesige Entität",
      att:{str:2,spd:0,int:1,wil:2,awa:5,pre:3}, def:{phy:12,cog:13,spi:18}, hp:"26 (21–31)", focus:4, inv:0, move:"20 Fuß", senses:"50 Fuß (Geruch)",
      fk:{k:"Athletics +4", s:"Perception +8, Survival +8"},
      merk:[["Umgehen","In jedem seiner Züge muss es seine Aktionen nutzen, um sich so nah wie möglich an die nächste wahrnehmbare Leiche zu bewegen; in 5 Fuß muss es sie sobald wie möglich verschlingen. Nimmt es keine Leiche wahr, folgt es lebenden Figuren."],
        ["Verstörender Anblick","Eine Figur mit 0 Focus, die das Nebelgespenst wahrnimmt, kann sich nicht freiwillig darauf zubewegen."],
        ["Unheimliche Aura","Beginnt eine Figur ihren Zug in 30 Fuß von einem oder mehreren wahrnehmbaren Nebelgespenstern, muss sie Einfluss widerstehen oder ist Exhausted [−1]."],
        ["Harmlos","Wer eine Lore-Probe gegen SG 18 besteht oder {OPP} ausgibt, erkennt die Harmlosigkeit und ignoriert Verstörender Anblick und Unheimliche Aura."],
        ["Leichenfresser","Beendet eine Figur ihren Zug mit Berührung des Nebelgespensts, erleidet sie 1W6 Vital-Schaden."]],
      akt:[["Leiche verschlingen","A2","Es verschlingt eine Leiche in 5 Fuß und erhält 10 Gesundheit zurück."],
        ["Aasfresser","REAKT","Fällt eine wahrnehmbare Figur auf 0 Gesundheit oder erleidet eine Verletzung, bewegt es sich bis zu seiner Bewegungsrate auf sie zu."]]},
    {t:"leute", x:[{n:"Taktik", b:"Im Kampf ist ein Nebelgespenst eher Umweltgefahr als echter Feind. Solange es keine Leiche sieht, folgt es nur Lebenden, wie Umgehen beschreibt. Es ist passiv und reagiert meist nicht auf Angriffe, doch Unheimliche Aura und Verstörender Anblick halten die meisten auf Abstand."}]}
  ]},
  { id: "obligator", t: "Obligator {ERA1}", p: 255, ico: G + "ico-g8-obligator", b: [
    {t:"figur", lage:"f", img:I + "s258-adversaries-obligator-tactics-01", k:"Tier 2 · Rival · Ära 1", auf:"Das Stahlministerium ist die religiöse Bürokratie des Letzten Reichs. Seine Mitglieder, die Obligatoren, sind die geistlichen Führer im Dienst des Obersten Herrschers und leiten die Kantone (siehe „Stahlministerium“ in Kapitel 5). Ihre Autorität ist beträchtlich und reicht an die des Adels heran oder übertrifft sie.",
      v:[["mb/figuren/aera1/ministerium","Stahlministerium"],["mb/figuren/aera1/yomen","Aradan Yomen"]]},
    {t:"gegner", id:"obligator", n:"Obligator", tier:2, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:2,spd:2,int:3,wil:3,awa:2,pre:4}, def:{phy:14,cog:16,spi:16}, hp:"38 (30–46)", focus:5, inv:0, move:"25 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Light Weaponry +4", g:"Deduction +6, Discipline +6, Lore +6", s:"Insight +5, Leadership +5, Perception +4"},
      merk:[["Geschulte Empfindsamkeit","Der Obligator weiß immer, wenn emotionale Allomantie auf ihn zielt oder wirkt."],
        ["Zeuge","Gibt er in einer Szene zum ersten Mal Focus aus, um Einfluss zu widerstehen, verliert jede nicht verbündete Figur im Gespräch 1 Focus."],
        ["Wandelbares Gesetz","Die SL kann die Complication eines SC ausgeben, damit der Obligator Informationen oder einen Gegenstand besitzt, die diesen SC belasten (oder zu belasten scheinen). Er nutzt das als Druckmittel oder zur Erpressung, auch wenn er sonst nicht feindlich ist."]],
      akt:[["Strike: Messer","A1","Angriff +4, Reichweite 5 Fuß oder Distanz 20/60 Fuß, 1W4 + 4 Keen-Schaden. Beim ersten Einsatz in einer Szene erhält er einen Vorteil."],
        ["Gewicht des Gesetzes (Kostet 1 Focus)","A1","Leadership-Probe gegen die Cognitive-Verteidigung einer beeinflussbaren Figur in 60 Fuß. Bei Erfolg kann das Ziel bis zum Ende seines nächsten Zuges keinen Focus ausgeben."],
        ["Inspirierender Glaube","A2","Er selbst oder ein Verbündeter in 30 Fuß ist bis zum Ende seines nächsten Zuges Focused und erhält 1W6 + 4 Gesundheit zurück."]]},
    {t:"leute", x:[
      {n:"Öffentliche Gewalt", b:"Obligatoren überwachen alles, was einen Vertrag braucht – Handelsgeschäfte, Hochzeiten, Scheidungen, Landkäufe, Erbschaften – und leiten öffentliche Werke wie Abwasser und Bauwesen. Der gefürchtete Kanton der Inquisition überwacht die Terris und verfolgt aufrührerischen Gebrauch von Allomantie. Obligatoren sind die Augen des Obersten Herrschers: Was das Ministerium nicht bezeugt, ist praktisch nicht geschehen."},
      {n:"Nach der Catacendre", b:"Das Ministerium löst sich weitgehend auf, doch viele Glaubenssätze und Bräuche überdauern dank Überlebender wie „dem letzten Obligator“ Aradan Yomen. Daraus samt der Verehrung des Obersten Herrschers entsteht der Sliverismus."},
      {n:"Taktik", b:"Viele Bürger sind in seiner Nähe vorsichtig. Geschulte Empfindsamkeit kontert emotionale Allomantie, Zeuge stärkt ihn gegen andere Beeinflussung, Wandelbares Gesetz verschafft ihm im Gespräch rasch die Oberhand. Kommt es zum Kampf, schwächt Gewicht des Gesetzes seine Feinde."}
    ]}
  ]},
  { id: "gesetz", t: "Hüter des Gesetzes {ERA2}", p: 256, ico: G + "ico-g8-gesetz", b: [
    {t:"figur", lage:"f", img:I + "s260-adversaries-claude-01", k:"Tier 1 · Minion und Rival · Ära 2", auf:"Gesetzeshüter und Konstabler sorgen im Elendel-Becken, in den Roughs und darüber hinaus für Ordnung und bringen Verbrecher vor Gericht. An Gesetz und Vorschrift gebunden, stellen und überwältigen sie Verdächtige – vom Taschendiebstahl bis zum Massenmord.",
      v:[["mb/figuren/aera2/konstablerei","Konstablerei"],["mb/figuren/aera2/waxillium","Waxillium Ladrian"],["mb/welt/schauplaetze2/roughs","Roughs"]]},
    {t:"gegner", id:"konstabler", n:"Konstabler", tier:1, rolle:"Minion", typ:"Mittelgroßer Humanoid",
      att:{str:2,spd:2,int:0,wil:1,awa:2,pre:1}, def:{phy:14,cog:11,spi:13}, hp:"17 (14–20)", focus:4, inv:0, move:"25 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Agility +4, Athletics +4, Light Weaponry +4", g:"Discipline +2, Intimidation +2", s:"Insight +4, Perception +4"},
      merk:[["Minion","Die Angriffe des Konstablers können nicht kritisch treffen, und er ist sofort besiegt, wenn er eine Verletzung erleidet."],
        ["Draufstürzen","Vorteil auf Athletics-Proben für Grapple oder Shove gegen eine Figur in 5 Fuß eines anderen Konstablers."]],
      akt:[["Strike: Schlagstock","A1","Angriff +4, Reichweite 5 Fuß, 1W6 + 4 Wucht-Schaden."],
        ["Strike: Revolver","A1","Angriff +4, Distanz 20/80 Fuß, 1W6 + 4 Keen-Schaden. " + PIERCE + " Loaded [6]: Nachladen als {A1}."],
        ["Abführen (Kostet 1 Focus)","A2","Er bewegt sich bis zu seiner Bewegungsrate und schleift ein von ihm Restrained-Ziel mit. Dadurch ausgelöste Reactive Strikes erhalten eine Complication, mit der die SL das Ziel Schaden wie durch einen Graze dieses Angriffs nehmen lassen kann."]]},
    {t:"bildreihe", x:[I + "s259-constable-tactics-01"]},
    {t:"gegner", id:"gesetzeshueter", n:"Gesetzeshüter", tier:1, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:3,spd:2,int:2,wil:2,awa:3,pre:1}, def:{phy:15,cog:14,spi:14}, hp:"22 (18–26)", focus:4, inv:0, move:"25 Fuß", senses:"20 Fuß (Sicht)",
      fk:{k:"Athletics +4, Heavy Weaponry +5, Light Weaponry +4", g:"Deduction +3, Discipline +3, Intimidation +3", s:"Insight +4, Perception +4, Persuasion +3"},
      merk:[["Auge des Gesetzes","Scheitert eine Figur mit einer Deception-Probe gegen den Gesetzeshüter, verliert sie 1 Focus."]],
      akt:[["Strike: Messer","A1","Angriff +4, Reichweite 5 Fuß, 1W4 + 4 Keen-Schaden."],
        ["Strike: Karabiner","A1","Angriff +5, Distanz 80/320 Fuß, 1W8 + 5 Keen-Schaden. Bei einem Treffer kann er 1 Focus ausgeben, um das Ziel Prone zu werfen. " + PIERCE + " Loaded [8]: Nachladen als {A1}."],
        ["Verhaften","A2","Athletics-Probe gegen die Physical-Verteidigung eines Prone-Ziels; bei Erfolg legt er ihm Handschellen an. Sie brechen mit einer Athletics-Probe gegen SG 30 oder 15 Schaden direkt an ihnen und lassen sich mit Thievery gegen SG 18 öffnen. Er trägt zwei Paar bei sich."],
        ["Auf der Fährte (Kostet 1 Focus)","REAKT","Fällt ein Feind in 30 Fuß Prone, bewegt sich der Gesetzeshüter bis zu seiner Bewegungsrate."]]},
    {t:"leute", x:[
      {n:"Zuständigkeit und Autorität", b:"In Elendel ist die Konstablerei in Oktanten gegliedert, jeder unter einem Generalkonstabler, der direkt dem Gouverneur berichtet. Ihre Zuständigkeit reicht über das Becken bis in die Roughs, was Spannungen mit den Konstablereien anderer Städte schafft; wo man einen Gesetzeshüter nicht will, wiegt seine Autorität weniger. Doch angesichts der politischen und wirtschaftlichen Macht der Städte erkennt man auch in den Roughs seine Stellung meist ein Stück weit an."},
      {n:"Einzelgänger und Teamspieler", b:"Städtische Konstablereien setzen auf Teamarbeit – ob bei der Razzia in einem geheimen Betrieb oder beim Absperren eines Tatorts lernen Konstabler, ihre Kräfte zu bündeln und die Menge im Blick zu behalten. Fern der Städte, besonders in den Roughs, arbeiten Gesetzeshüter oft allein, und viele dehnen die Grenzen ihrer Befugnis."},
      {n:"Taktik", b:"Bei Festnahmen nutzen Konstabler ihre Überzahl: Revolverschüsse aus der Ferne öffnen den Kollegen den Weg, aus der Nähe hilft Draufstürzen beim Packen. Haben sie das Ziel im Griff, schleifen sie es mit Abführen hinter die Linien und halten Verdächtige getrennt. Gesetzeshüter werfen Feinde mit dem Karabiner um, andere umzingeln sie mit Auf der Fährte, und im nächsten Zug folgt Verhaften. Beim Verhör setzt Auge des Gesetzes jeden unter Druck, der lügt."}
    ]}
  ]},
  { id: "gesetzlose", t: "Gesetzlose", p: 258, ico: G + "ico-g8-gesetzlose", b: [
    {t:"figur", lage:"f", img:I + "s261-outlaws-01", k:"Tier 1 · Minion und Boss · beide Ären", auf:"Im Letzten Reich sind Gesetzlose vielleicht Mitglieder der Skaa-Rebellion, Deserteure aus den Heeren des Obersten Herrschers, die an der Straße lauern, oder verzweifelte Grenzleute, die jeden überfallen, der ihnen begegnet. In Ära 2 hassen viele in den Roughs Elendel und wie es mit allen außerhalb des Beckens umgeht; die feinen Herrschaften der Stadt täten wenig für die Armen der Roughs. Solche Gesetzlose sehen sich vielleicht als Helden, die korrupte Adlige bestrafen und ihrem eigenen Volk Macht verschaffen."},
    {t:"bildreihe", x:[{src:I + "s261-outlaws-02", f:1}, I + "s261-actions-01"]},
    {t:"gegner", id:"gesetzloser", n:"Gesetzloser", tier:1, rolle:"Minion", typ:"Mittelgroßer Humanoid",
      att:{str:0,spd:2,int:0,wil:1,awa:2,pre:1}, def:{phy:12,cog:11,spi:13}, hp:"11 (9–13)", focus:3, inv:0, move:"25 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Agility +4, Light Weaponry +3, Stealth +3, Thievery +4", g:"Discipline +2, Intimidation +2", s:"Perception +3, Survival +3"},
      merk:[["Hinterhalt","Ist er zu Szenenbeginn nicht Surprised, legt er eine Stealth-Probe gegen den wahrnehmbaren Feind mit der höchsten Spiritual-Verteidigung ab. Bei Erfolg nutzt er {A1} vor der ersten Runde; bei Misserfolg oder ohne wahrnehmbaren Feind kann er im ersten Zug Gain Advantage als {FREI} nutzen."],
        ["Minion","Die Angriffe des Gesetzlosen können nicht kritisch treffen, und er ist sofort besiegt, wenn er eine Verletzung erleidet."]],
      akt:[["Strike: Messer","A1","Angriff +3, Reichweite 5 Fuß oder Distanz 20/60 Fuß, 1W4 + 3 Keen-Schaden."],
        ["Strike: Kurzbogen","A1","{ERA1} Angriff +3, Distanz 80/320 Fuß, 1W6 + 3 Keen-Schaden."],
        ["Strike: Stupsnasenpistole","A1","{ERA2} Angriff +3, Distanz 20/60 Fuß, 1W4 + 3 Keen-Schaden. " + PIERCE + " Loaded [6]: Nachladen als {A1}."],
        ["Grobheiten (Kostet 2 Focus)","A1","Intimidation-Probe gegen die Physical-Verteidigung eines Ziels in 5 Fuß. Bei Erfolg verliert es 1 Focus und ist bis zum Ende des nächsten Zuges des Gesetzlosen Disoriented."]]},
    {t:"gegner", id:"bandenchef", n:"Bandenchef", tier:1, rolle:"Boss", typ:"Mittelgroßer Humanoid",
      att:{str:3,spd:2,int:2,wil:4,awa:4,pre:3}, def:{phy:15,cog:16,spi:17}, hp:"55 (44–66)", focus:6, inv:0, deflect:"1 (Leder)", move:"25 Fuß", senses:"20 Fuß (Sicht)",
      fk:{k:"Athletics +5, Heavy Weaponry +5, Light Weaponry +4", g:"Discipline +6, Intimidation +6", s:"Leadership +5, Survival +6"},
      merk:[["Hinterhalt","Ist er zu Szenenbeginn nicht Surprised, legt er eine Stealth-Probe gegen den wahrnehmbaren Feind mit der höchsten Spiritual-Verteidigung ab. Bei Erfolg nutzt er {A1} vor der ersten Runde; bei Misserfolg oder ohne wahrnehmbaren Feind kann er im ersten Zug Gain Advantage als {FREI} nutzen."],
        ["Boss","Der Bandenchef hat in jeder Runde einen schnellen und einen langsamen Zug. Nach dem Zug eines Feindes kann er 1 Focus ausgeben, um sofort ein zusätzliches {A1} oder {FREI} zu nutzen. Außerdem kann er in seinem Zug 1 Focus ausgeben, um einen Zustand von sich zu entfernen."]],
      akt:[["Strike: Messer","A1","Angriff +4, Reichweite 5 Fuß oder Distanz 20/60 Fuß, 1W4 + 4 Keen-Schaden. Bei einem Treffer kann er 1 Focus ausgeben, damit das Ziel Afflicted [1W8] ist, bis es mindestens 1 Gesundheit zurückgewinnt."],
        ["Strike: Langbogen","A1","{ERA1} Angriff +5, Distanz 150/600 Fuß, 1W6 + 5 Keen-Schaden. Bei einem Treffer kann er 1 Focus ausgeben, damit das Ziel bis zum Ende seines nächsten Zuges Slowed ist."],
        ["Strike: Karabiner","A1","{ERA2} Angriff +5, Distanz 80/320 Fuß, 1W8 + 5 Keen-Schaden. Hatte er mindestens einen Vorteil, kann er das Ziel bei einem Treffer Prone werfen. " + PIERCE + " Loaded [4]: Nachladen als {A1}."],
        ["Rücksichtslose Gefahr","A1","Er greift mit Nachteil an und verbraucht bei einer Loaded-Waffe 1 Munition mehr. Bei Treffer oder Graze erleidet jede Figur (außer ihm) in 5 Fuß um das Ziel Schaden wie durch einen Graze."],
        ["Aufstacheln","A2","Intimidation-Probe gegen die Cognitive-Verteidigung eines beeinflussbaren Ziels. Bei Erfolg erhalten alle Verbündeten in 60 Fuß 1W4 Focus zurück."],
        ["Schnappt sie euch! (Kostet 2 Focus)","A2","Jeder beeinflussbare Verbündete in 30 Fuß greift mit {REAKT} einen Feind im Nahkampf an, wenn er kann."],
        ["Enttäusch mich nicht (Kostet 1 Focus)","REAKT","Verfehlt ein beeinflussbarer Verbündeter, darf er den W20 neu würfeln und muss das neue Ergebnis nehmen; ob er einen Graze erzielt, entscheidet er danach."]],
      oc:["Ein Feind kann {OPP} ausgeben, damit der Bandenchef bis zum Ende seines nächsten Zuges weder Aufstacheln noch Enttäusch mich nicht nutzen kann.","Die SL kann {KOMP} aus der Probe eines Feindes ausgeben, damit er Schnappt sie euch! als {REAKT} nutzt."]},
    {t:"leute", x:[
      {n:"Bandenchef", b:"Für einen Bandenchef ist der Ruf alles. Er schart gleichgesinnte Banditen um sich und macht Jagd auf Ahnungslose – als Mörder, Entführer, Dieb und Schmuggler, oft gejagt, selten getötet und daher ein begehrtes Kopfgeld. In Ära 1 behaupten viele Banden moralische Überlegenheit über die Untertanen des Reichs, nutzen aber meist nur die Gelegenheiten in den Äußeren Dominanzen, um Macht zu gewinnen. In den Roughs der Ära 2 spielen mächtige Bandenchefs lange Katz-und-Maus-Spiele mit Gesetzeshütern, die dabei oft selbst zu korrupten Mitteln greifen."},
      {n:"Taktik", b:"Gesetzlose kämpfen selten fair: Sie lauern auf und sind in Überzahl, Hinterhalt verschafft ihnen sofort die Oberhand, im Nahkampf verwirren sie mit Grobheiten. Wer einen Kampf beginnt, kämpft oft bis zum Tod; wer überrascht wird, flieht, um später zuzuschlagen. Der Bandenchef koordiniert seine Leute mit Schnappt sie euch!, schießt ohne Rücksicht auf seine Leute mit Rücksichtsloser Gefahr ins Getümmel und hilft später mit Aufstacheln, genug Focus für Graze oder Grobheiten zurückzugewinnen."}
    ]}
  ]},
  { id: "rebell", t: "Rebell", p: 260, ico: G + "ico-g8-rebell", b: [
    {t:"figur", lage:"f", img:I + "s263-adversaries-01", k:"Tier 1 · Rival · beide Ären", auf:"Wenn das System versagt, erheben sich Rebellen, um echten, dauerhaften Wandel zu erzwingen. Sie sind geschickt störend, ihrer Sache treu und vor allem in Gruppen gefährlich. Selbst mit fadenscheiniger Rüstung und primitivsten Waffen haben sie Willenskraft und Überzahl – und können ungerechte Herrscher stürzen, selbst solche, die sich für ewig hielten."},
    {t:"gegner", id:"rebell", n:"Rebell", tier:1, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:2,spd:2,int:1,wil:3,awa:3,pre:2}, def:{phy:14,cog:14,spi:15}, hp:"20 (15–25)", focus:5, inv:0, move:"25 Fuß", senses:"20 Fuß (Sicht)",
      fk:{k:"Athletics +4, Light Weaponry +4", g:"Discipline +5, Intimidation +5", s:"Leadership +4, Persuasion +4, Survival +5"},
      merk:[["Für die Sache","Wird der Rebell besiegt, erhält jeder Verbündete in 30 Fuß, der ihn wahrnimmt, 1 Focus zurück."]],
      akt:[["Strike: Seitschwert","A1","Angriff +4, Reichweite 5 Fuß, 1W6 + 4 Keen-Schaden. Bei einem Treffer kann er 2 Focus ausgeben, damit der nächste Angriff eines Verbündeten in 5 Fuß von ihm einen Vorteil erhält."],
        ["Strike: Behelfswaffe","A1","Angriff +4, Reichweite 5 Fuß oder Distanz 15/30 Fuß, 1W4 + 4 Wucht-Schaden. Trifft der Angriff auch die Cognitive-Verteidigung, ist das Ziel bis zum Ende seines nächsten Zuges Disoriented."],
        ["Strike: Stupsnasenpistole","A1","{ERA2} Angriff +4, Distanz 20/60 Fuß, 1W4 + 4 Keen-Schaden. " + PIERCE + " Loaded [6]: Nachladen als {A1}."],
        ["Zu Asche","A2","Er wählt ein großes Feld (10 Fuß) in 10 Fuß und setzt Boden und unbeaufsichtigte Gegenstände dort in Brand. Solange es brennt, ist es gefährliches Gelände mit 1W8 Energie-Schaden. Mit {A1} löscht eine Figur einen 5-Fuß-Bereich."],
        ["Gemeinsam stärker (Kostet 1 Focus)","REAKT","Erzielt ein Verbündeter in 5 Fuß einen Graze, macht der Rebell daraus einen Treffer, und der Verbündete kann sofort Disengage nutzen (ohne Aktion)."]]},
    {t:"leute", x:[
      {n:"Störtaktiken", b:"Rebellengruppen setzen der Gegenseite auf viele Arten zu: Diebstähle und Überfälle, Entführungen kleiner Adliger, Verstecken von Entlaufenen. Heimlich schmuggeln und verteilen sie Waffen und Vorräte und schulen alle, die sich anschließen, im Kämpfen und Überleben."},
      {n:"Taktik", b:"Rebellen halten im Kampf zusammen und spornen einander mit Gemeinsam stärker und dem Seitschwert an. In der Not verwirren sie Feinde mit Behelfswaffen – eine Gelegenheit für feuriges Chaos mit Zu Asche. Selbst wenn einer fällt, ist sein Opfer nie umsonst: Für die Sache stärkt seine Verbündeten bis zum bitteren Ende."}
    ]}
  ]},
  { id: "gesellschaftsloewe", t: "Gesellschaftslöwe", p: 261, ico: G + "ico-g8-gesellschaftsloewe", b: [
    {t:"figur", lage:"f", img:I + "s264-adversaries-socialite-02", k:"Tier 2 · Rival · beide Ären", auf:"Ob durch hohe Geburt oder glückliche Umstände: Gesellschaftslöwen verströmen überall Reichtum und Einfluss. Meist aus einem bedeutenden – oder zumindest leidlich bekannten – Adelshaus, führen sie Worte und politische Feinheiten so geschickt wie die schärfsten Waffen. Ein direkter Kampf ist längst nicht der einzige Weg, Feinde zu vernichten, und ein gut vernetzter Gesellschaftslöwe ist ein gefährlicher Feind. Viele ihrer Spiele mögen belanglos sein, doch nicht alle: Etikette und Politik der Häuser klug zu meistern, kann über ein Leben in Behaglichkeit oder völligen Ruin entscheiden."},
    {t:"gegner", id:"gesellschaftsloewe", n:"Gesellschaftslöwe", tier:2, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:2,spd:2,int:3,wil:3,awa:2,pre:5}, def:{phy:14,cog:16,spi:17}, hp:"38 (30–46)", focus:5, inv:0, move:"25 Fuß", senses:"10 Fuß (Sicht)",
      fk:{k:"Light Weaponry +5", g:"Deduction +4, Discipline +4", s:"Deception +8, Insight +5, Perception +8, Persuasion +8"},
      merk:[["Charmante Persönlichkeit","Einmal pro Gespräch, nachdem er Focus ausgegeben hat, um Einfluss zu widerstehen, wählt er eine Figur im Gespräch, die 2 Focus verliert."]],
      akt:[["Strike: Messer","A1","Angriff +5, Reichweite 5 Fuß oder Distanz 20/60 Fuß, 1W4 + 5 Keen-Schaden. Beim ersten Einsatz in einer Szene erhält er einen Vorteil."],
        ["Ablenkende Miene (Kostet 1 Focus)","A1","Er wählt einen Feind in 15 Fuß, der ihn wahrnimmt. Dessen Deflect ist bis zum Ende des nächsten Zuges des Gesellschaftslöwen 0."],
        ["Betörender Einfluss","A2","Persuasion-Probe gegen die Spiritual-Verteidigung eines Feindes in 30 Fuß, der ihn wahrnimmt. Bei Erfolg verliert das Ziel 2 Focus."],
        ["Flurfunk","REAKT","Würfelt eine Figur im Gespräch eine Complication, enthüllt er, dass er ein kompromittierendes Geheimnis über eine beteiligte Figur kennt."]]},
    {t:"leute", x:[{n:"Taktik", b:"Im Gespräch glänzt er: Charmante Persönlichkeit lässt ihn gefasst bleiben und zermürbt Gegner, Flurfunk verschafft weiteren Einfluss. Kämpfen tut er nur gezwungen und flieht dann bevorzugt in Sicherheit. In die Enge getrieben, schwächt er Feinde mit Betörendem Einfluss und Ablenkender Miene – in der Hoffnung, dass stärkere Verbündete den Rest erledigen – und greift erst zuletzt zum Messer."}]}
  ]},
  { id: "inquisitor", t: "Stahlinquisitor {ERA1}", p: 262, ico: G + "ico-g8-inquisitor", b: [
    {t:"figur", lage:"f", img:I + "s265-steel-inquisitor-tactics-01", k:"Tier 3 · Rival · Ära 1", auf:"Stahlinquisitoren sind Obligatoren, denen mehrere Hämalurgie-Stachel allomantische Kräfte verleihen – darunter ein Paar, wo einst ihre Augen waren. Gefürchtet, leiten sie den Kanton der Inquisition als Polizei und Ermittler mit Blick auf Allomantie und tragen Berichte über Adelshäuser, Skaa-Rebellen und Luthadel zum Obersten Herrscher. Einen Inquisitor im Kampf zu stellen, gilt allen als Torheit außer den fähigsten (oder leichtsinnigsten) Metallgeborenen. Doch jeder hat eine geheime Schwäche: einen hämalurgischen Schlussstachel, der das Netz seiner Stachel zusammenhält. Wird er entfernt, stirbt der Inquisitor.",
      v:[["mb/figuren/aera1/ministerium","Stahlministerium"],["mb/figuren/aera1/marsh","Marsh"]]},
    {t:"gegner", id:"inquisitor", n:"Stahlinquisitor", tier:3, rolle:"Rival", typ:"Mittelgroßer Humanoid",
      att:{str:5,spd:4,int:3,wil:5,awa:3,pre:5}, def:{phy:19,cog:18,spi:18}, hp:"75 (60–90)", focus:7, inv:7, deflect:"2 (Stahlinquisitor)", move:"30 Fuß", senses:"20 Fuß (Allomantie)",
      fk:{k:"Athletics +9, Heavy Weaponry +9", g:"Deduction +7, Discipline +9, Intimidation +9", s:"Insight +6, Perception +7", m:"Allomancy +9 (4 Ränge; Atium, Bronze, Eisen, Weißblech, Stahl)"},
      merk:[["Einschüchternde Gegenwart","Widersteht er Einfluss, kostet es ihn den halben üblichen Focus, und wer ihn beeinflussen will, verliert 1W4 Focus."],
        ["Hämalurgischer Schlussstachel","Fällt er unter halbe Gesundheit und kennen die SC den Schlussstachel, starte das positive Ereignis „Den Schlussstachel ziehen“ mit 5 Feldern. Ist es voll, zeigt er eine Blöße, und eine Figur in Reichweite kann mit {A1} eine Athletics-Probe gegen seine Physical-Verteidigung ablegen. Bei Erfolg zieht sie den Stachel und besiegt ihn; bei Misserfolg fällt das Ereignis auf 0 Opportunities zurück."]],
      akt:[["Strike: Obsidianäxte","A1","Angriff +9, Reichweite 5 Fuß, 1W6 + 9 Keen-Schaden. Bei einem Treffer kann er 1 Focus für zusätzlich 2W6 Keen-Schaden ausgeben."],
        ["Münzschuss (Kostet 1–4 Investiture)","A1","Angriff +9, Distanz 20 Fuß je Investiture, 1W10 + 9 Wucht-Schaden."],
        ["Burn Bronze (Kostet 1–6 Investiture)","A1", BRONZE],
        ["Burn Iron/Steel","A1","Bis Szenenende spürt er alle Quellen nicht-investierten Metalls außer Aluminium in 160 Fuß."],
        ["Ironpull/Steelpush (Kostet 1–4 Investiture)","A1", PULL(4, "1W10 + 9")],
        ["Burn Atium (2 Anwendungen)","A2", ATIUM(4, "der Inquisitor") + " Bevor die Wirkung endet, kann er sie mit einer Anwendung als {FREI} aufrechterhalten."],
        ["Regenerieren (Kostet 1 Investiture)","FREI","Er verbrennt Weißblech und erhält 1W6 + 3 Gesundheit zurück."]]},
    {t:"leute", x:[
      {n:"Nach der Catacendre", b:"Nur ein Stahlinquisitor überlebt in die neue Welt: Marsh, besser bekannt als der sagenhafte Ironeyes. Das geheime Wissen um die hämalurgischen Techniken ihrer Erschaffung überdauert jedoch in den Aufzeichnungen des Lord Mistborn."},
      {n:"Metallkünste", b:"Inquisitoren erhalten oft eine Reihe von Metallkünsten, die mit Nebelgeborenen und Ferochemikern mithalten oder sie übertreffen; nach dem Tod des Obersten Herrschers gewannen manche ferochemische Kräfte, die der Terris-Synode geraubt wurden. Der Werteblock nennt nur einige; du kannst andere oder weitere Stachel darstellen und beliebige Allomantie-Module ergänzen."},
      {n:"Taktik", b:"Mit Regenerieren und Burn Atium ist ein Inquisitor kaum zu besiegen. Mit den Obsidianäxten überwältigt er Feinde, mit Ironpull/Steelpush reagiert er schnell und behält das Feld unter Kontrolle. Burn Bronze und Burn Iron/Steel spüren Mistings und Nebelgeborene erstaunlich genau auf; mit 6 Investiture für Burn Bronze erkennt und durchdringt er sogar Kupferwolken."}
    ]}
  ]}
]);
})();
