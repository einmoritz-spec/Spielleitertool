/* Book of Misery Vol. 1 – Abenteuer (Leitstand-Ansichten über js/abt-ls.js). Seiten = PDF-Seiten. */
(function(){
 var B = "mb_z10", MB_LS = window.MB_LS = window.MB_LS || {};
 function mk(pts, c){ return pts.map(function(p){ return {k:p[0], n:p[0], t:"", x:Math.round((p[1] - c[0]) / c[2] * 1000) / 10, y:Math.round((p[2] - c[1]) / c[3] * 1000) / 10}; }); }
 function R(k, t, x, p){ return {k:k, n:k, t:t, nav:t, p:p, x:[x]}; }

 /* Das faulige Haus */
 var hr = [["1","Raum 1","Wand glitschig von schwarzer Tinte. Ein Stuhl in der Ecke. Kerzen brennen kopfüber. 4 schwarzhaarige Männer mit langen Messern bewachen den Eingang."],
  ["2","Raum 2","Regale mit verrottendem Essen. Ein blutgetränktes Skelett erwacht. (Werte im Grundbuch)"],
  ["3","Raum 3","Tröge mit Schimmel und Pilzen. Morsche Bretter mit rostigen Nägeln. Die Pilze versuchen dich zu verzehren, wenn du zu lange bleibst. Stärke SG12, um nicht verzehrt zu werden."],
  ["4","Raum 4","Ein plötzlicher Schrei. Fischhaken hängen auf Augenhöhe. Geschicklichkeit SG12, sonst bleibst du an einem hängen."],
  ["5","Raum 5","Federhaufen. Überreste eines hundegroßen Käfers, der von Wahnsinnigen gefressen wird, die hier leben (2W4)."],
  ["6","Raum 6","Unverständliche Schriftrolle. Truhe mit explosiven Runen markiert. 6W6 Schaden, wenn sie geöffnet wird."],
  ["7","Raum 7","Fast unmöglich zu atmen. Schwarzer Krypten-Pilz wächst an den Wänden (heilt alle TP und erhöht alle Fähigkeiten für eine Stunde um +1)."],
  ["8","Raum 8","Gottlose und doch exquisite Kronleuchter. 47 Silberstücke in einem Sack."],
  ["8a","Raum 8a","Ein Stuhl. Und eine Schlinge. Ein verzweifelter Dochtkopf haust hier und beschützt zwei unreine Schriftrollen."],
  ["8b","Raum 8b","Tausend Strichmarken in jede Fläche geritzt. Eine Handvoll Krähenfüße auf den Boden geworfen."],
  ["9","Raum 9","Hier haust die Rindenhexe. Sie und ihre Kinder."],
  ["10","Raum 10","Präsenz SG14, um die Geheimtür zu spüren, der einzige bekannte Ausgang."]];
 var he = hr.map(function(r){ return R(r[0], r[1], r[2], 49); });
 he.unshift({k:"einl", n:"", t:"Einleitung", nav:"Einleitung", p:49, st:"Du weißt nicht, warum du hier bist. Du bist einfach hier aufgewacht, gefangen und voller Angst.", x:["Die Rindenhexe lebt hier, vielleicht hat sie dich geholt?"]});
 he[1].kr = [{t:"SCHWARZHAARIGE MÄNNER", d:"**TP** 4 **Moral** 8 **Rüstung** −W2 **Messer** W4"}];
 he[5].kr = [{t:"WAHNSINNIGER", d:"**TP** 2 **Moral** 9 **Lumpen** −W2 **Kralle und Schlag** W4"}];
 he[11].kr = [{t:"RINDENHEXE", d:"**TP** 20 **Moral** – **Rüstung** −W4 **Nekro-Kugel** W8"}, {t:"WURZELKINDER", d:"**TP** 4 (je Kopf) **Moral** – **Rüstung** −W2 **Säure rülpsen** W4"}];
 MB_LS.haus = {id:"haus", t:"The Putrid House", de:"Das faulige Haus", kurz:"Das faulige Haus", von:"", q:"m", buch:B, s:48, s2:49, karte:"mis/haus-karte", ratio:0.566,
  marken:mk([["1",.526,.203],["2",.598,.248],["3",.474,.303],["4",.646,.322],["5",.348,.527],["6",.579,.608],["7",.551,.516],["8a",.721,.582],["8b",.732,.641],["8",.725,.757],["9",.446,.725],["10",.268,.717]], [.2,.13,.57,.71]), eintraege:he};
 MB_VERL.push({id:"haus", t:"The Putrid House", de:"Das faulige Haus", kurz:"Das faulige Haus", q:"m", buch:B, s:48, s2:49, ansicht:function(a){ return lsAnsicht(MB_LS.haus, a); }});

 /* Ein höchst sinnloser Dungeon */
 var dr = [["1","Der Eingangssaal hat einen abgestandenen, aschigen Geruch. Ein langer schmaler Raum, vollgestopft mit alten Holztischen und -stühlen, die vom Holzwurm zerfressen werden."],
  ["2","Der Raum ist an Wänden und Decke mit metallischem Rückstand überzogen. Die zähe Flüssigkeit tropft langsam aus der Luft, und der Geruch ist leicht schwefelig."],
  ["3","Dieser Nebenraum wird von einer verklemmten Tür versperrt, die eine Stärkeprobe SG12 zum Öffnen erfordert. Einmal geöffnet, scheinen die Wände lebendig zu sein oder sich zu bewegen. Betritt man den Raum, wird klar, dass es statt Wänden in Wahrheit hunderttausende Spinnen sind. Gestört, offenbaren sie eine große Spinnenmutter (TP 12, Biss W4)."],
  ["4","Dies ist die Haupthalle, die Luft ist dick und suppenartig. Es ist schwer zu atmen. Mitten auf dem großen abgewetzten roten Teppich sitzt ein kleiner alter Mann. Er murmelt Worte in einer toten Sprache und blickt ins prasselnde Feuer. Trotz des Feuers ist der Raum eiskalt."],
  ["5","Der Raum ist voller verschiedener Pilze und Pflanzen. Er blüht vor Leben, mit Vogelgezwitscher, Insekten und Rascheln. Er enthält nichts Bemerkenswertes, aber das Essen irgendeines Pilzes führt zu einem langen Trip."],
  ["6","Dieser Nebenraum ist halb so groß wie der Pflanzenraum. Er ist voller verfluchter Schätze; wer einen nimmt, ist auf ewig verflucht."],
  ["7","Dieser Raum wird von einer Rätseltür versperrt. Das Lösen des Rätsels führt zu einem ausgehauenen Loch. Die Tür schließt sich hinter der Gruppe und verschwindet. Sie ist nun gefangen und muss sich den Weg hinausgraben."],
  ["8","Dieser Geheimraum ist nur von außen zugänglich. Der große Turm ist eine Bibliothek, an der Spitze sitzt ein wahnsinniger Magier, der lebenden Kreaturen die Gehirne fressen will, um klüger zu werden. (Werte des Lichs)"],
  ["9","Der letzte Raum enthält das Skelett einer toten Riesenechse. Sie ist seit Hunderten von Jahren tot. Es gibt keine Belohnungen."]];
 var de = dr.map(function(r){ return R(r[0], "Raum " + r[0], r[1], 47); });
 de.unshift({k:"begegnung", n:"", t:"Zufallsbegegnungen", nav:"Zufallsbegegnungen", p:46, tab:[{t:"Zufallsbegegnungen", w:"W4", l:MB_CT.mis.begegnung.r}]});
 MB_LS.dungeon = {id:"dungeon", t:"A dungeon most pointless", de:"Ein höchst sinnloser Dungeon", kurz:"Sinnloser Dungeon", von:"", q:"m", buch:B, s:44, s2:47, karte:"mis/hoehle-karte", ratio:0.465,
  marken:mk([["1",.303,.079],["2",.30,.211],["3",.494,.221],["4",.30,.361],["5",.499,.364],["6",.478,.483],["7",.297,.572],["8",.128,.219],["9",.469,.735]], [0,0,.58,.88]), eintraege:de};
 MB_VERL.push({id:"dungeon", t:"A dungeon most pointless", de:"Ein höchst sinnloser Dungeon", kurz:"Sinnloser Dungeon", q:"m", buch:B, s:44, s2:47, ansicht:function(a){ return lsAnsicht(MB_LS.dungeon, a); }});

 /* Die Heulenden Höhlen */
 var hh = [["A","Der Fall","Pechschwarz mit heulendem Wind. Hineinzufallen bedeutet einen 30 m tiefen freien Fall in einen Pfuhl aus dickem Schlamm und Abfall; der Gestank ist stechend und brennt in der Nase. Schwimmen ist unglaublich schwierig, du bewegst dich sehr langsam und spürst gelegentlich etwas an deinem Bein. Ein kleiner geschwärzter Fels sitzt wie ein Leuchtfeuer der Hoffnung, zusammen mit einer schwarzen glatten Tür. Die Tür ist offen.", ["Platziere die Fallgrube irgendwo in deinem Spiel; lass die SC eine Geschicklichkeitsprobe würfeln, um dem Loch auszuweichen.","Stürzen sie hinein, fallen sie über 30 m in einen Pfuhl aus Abwasserkot und Schlamm. Der einzige Ort zum Schwimmen ist ein kleiner geschwärzter Fels, groß genug für 3 Personen."]],
  ["B","Der Altar","Das Geräusch fließender Flüssigkeit ist zu hören, während du dich durch eine Spalte zwängst, in einen gigantischen Raum, der in ein Gefälle abfällt. Ein Blutpfuhl bedeckt den Großteil des Raums und fließt von einem Steinsockel. Darauf liegt ein gefesselter Mensch, weinend und verängstigt, über ihr ein Mann in langer Robe mit einem groben Dolch. Er singt. (Töten die SC den Mann, zeigt sich, dass er ein Priester ist, der ebenfalls in das Loch fiel und hier ist, um die Bestie zu bezwingen; die Frau Lilith ist hier, um die Bestie im Blut zu erwecken. Sie schlitzt sich die Kehle auf und lächelt, als die Bestie erwacht.)",null],
  ["C","Der Lagerraum","Der gewundene Pfad ist eng und verlangt, dass du dich hindurchzwängst; der Raum ist mit alten Kisten und Kästen gefüllt, darin Kleidung, Krimskrams und allgemeine Gegenstände aus der Bevölkerung (3W4 × 10 s wert). In der Ecke sind 4 ausgezehrte Menschen. Sie sind verwirrt und wahnsinnig, mit ihnen ist nicht zu reden, und sie kämpfen bis zum Tod. (TP 2, Schlag 1 Schaden)",null],
  ["D","Die Käfige","Ein weiterer enger Spalt, ein gewundener Höhlentunnel, der immer kürzer und kürzer wird, bis du einen großen offenen Raum erreichst, gefüllt mit behelfsmäßigen Käfigen; darin sind Menschen, die meist tot oder sterbend sind, nur ein paar wirken relativ wohlauf, doch sind sie meist katatonisch und antworten nur mit Gefasel über Schatten mit Zähnen.",null],
  ["E","Der Obsidian","Ein gewundener Korridor aus altem Mauerwerk und Kalksteinwänden windet sich, wird enger und enger, er ist nur breit genug für eine Person und erfordert manchmal, sich seitwärts hindurchzuschieben. Schließlich führt er in einen weiten offenen Raum; in der Mitte steht ein kleiner Steinsockel mit einem Klumpen schwarzem Obsidian darauf. Er ist grauenhaft wertvoll (2000 s). Ihn zu entfernen erfordert eine Stärkeprobe SG14 und führt zu einem lauten, kehligen Heulen.",null],
  ["F","Der Ausgang","Dieser Raum enthält nichts außer einem Schatten; im hinteren Teil des Raums liegt ein Leuchtfeuer aus Licht in einem Torbogen. Hindurchzugehen führt schließlich nach draußen. In den Schatten (wenn die SC den Obsidianstein entfernt haben) lauern W4+1 Wolfsdämonen (TP 10, Fell W4, Klauen W6).",null]];
 var he2 = hh.map(function(r){ var e = R(r[0], r[1], r[2], 43); if(r[3]) e.x = r[3].concat([r[2]]); return e; });
 he2[1].kr = [{t:"DIE BESTIE", d:"**TP** 60 **Dicke Haut** W6 **Klauen** W8 **Biss** W10", w:["**Besonderes:** Die Kreatur erleidet doppelten Schaden durch Silbergegenstände."]}];
 he2[5].kr = [{t:"WOLFSDÄMONEN", d:"**TP** 10 **Fell** W4 **Klauen** W6"}];
 MB_LS.hoehlen = {id:"hoehlen", t:"Howling Caverns", de:"Die Heulenden Höhlen", kurz:"Heulende Höhlen", von:"", q:"m", buch:B, s:42, s2:43, karte:"mis/hoehle-maul", ratio:0.77, marken:[], eintraege:he2};
 MB_VERL.push({id:"hoehlen", t:"Howling Caverns", de:"Die Heulenden Höhlen", kurz:"Heulende Höhlen", q:"m", buch:B, s:42, s2:43, ansicht:function(a){ return lsAnsicht(MB_LS.hoehlen, a); }});

 /* Grans Teehütte */
 var T = MB_CT.mis.tee;
 MB_LS.gran = {id:"gran", t:"Grans Tea Hut", de:"Grans Teehütte", kurz:"Grans Teehütte", von:"", q:"m", buch:B, s:36, s2:39, karte:"mis/tee-neg", ratio:1.238, marken:[], eintraege:[
  {k:"huette", n:"", t:"Die Hütte", nav:"Die Hütte", p:36, text:["Irgendwo im Wald steht eine malerische kleine Holzhütte mit einem Steinkamin, aus dem Rauch aufsteigt. Eine charmante Abwechslung zu den deprimierend kalten Mooren und der Wildnis, an die deine SC gewöhnt sind. Drinnen sitzt Gran, eine kleine ältere Dame, in einem überaus bequemen Sessel vor einem warmen Feuer. Betreten die SC ihr Haus oder klopfen sie an, ist sie nichts als herzlich und höflich, als wäre sie die Oma der SC. Sie lädt sie in ihr Heim ein und bietet ihre hausgemachten Tees an. Für einen Preis.","Wie sich deine Spieler verhalten, bestimmt, was Gran ihnen verkauft. Sind sie vertrauensvoll und höflich, verkauft sie ihnen das gute Zeug. Sind sie unhöflich und fies, das schlechte. Du sagst den Spielern nicht, was sie wirkungsmäßig bekommen, beschreibst die Tees aber stets angenehm."]},
  {k:"heligas", n:"", t:"Heligas", nav:"Heligas", p:37, text:["Versuchen die Spieler, Gran anzugreifen, endet das als großer Fehler. Denn im hinteren Teil ihres Hauses sitzt **Heligas,** ihre Enkelin, die als ihre Wächterin fungiert; sie bleibt versteckt, außer die SC werden gewalttätig oder bedrohlich.","**Heligas** ist eine mächtige Frau, 2,10 m groß, mit kurzem Haar, kampfvernarbt, einen Zweihänder führend."], kr:[{t:"HELIGAS", d:"**TP** 30 **Plattenpanzer** −W6 **Claymore** W10"}]},
  {k:"schlecht", n:"", t:"Schlechte Tees", nav:"Schlechte Tees", p:38, tab:[{t:T.neg.h, l:T.neg.r}]},
  {k:"gut", n:"", t:"Gute Tees", nav:"Gute Tees", p:39, tab:[{t:T.pos.h, l:T.pos.r}]}]};
 MB_VERL.push({id:"gran", t:"Gran’s Tea Hut", de:"Grans Teehütte", kurz:"Grans Teehütte", q:"m", buch:B, s:36, s2:39, ansicht:function(a){ return lsAnsicht(MB_LS.gran, a); }});
})();
