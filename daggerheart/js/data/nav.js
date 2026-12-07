/* Daggerheart – Navigation und Stammdaten der Startseite (Routenschema: siehe plan/daggerheart/DATENFORMAT.md) */
window.DH_NAV = [
 {id:"ch", t:"Charaktere", bild:"kapitel-charaktere", pos:"center 18%", unter:[["erschaffung","Erschaffung"],["klassen","Klassen"],["abstammungen","Abstammungen"],["gemeinschaften","Gemeinschaften"],["domaenen","Domänen"],["ausruestung","Ausrüstung"],["beute","Beute"],["aufstieg","Aufstieg"],["bogen","Charakterbogen"]],
  start:[["Erschaffung","erschaffung"],["Klassen","klassen"],["Abstammungen","abstammungen"],["Gemeinschaften","gemeinschaften"],["Domänen","domaenen"],["Ausrüstung","ausruestung"],["Beute","beute"],["Aufstieg","aufstieg"],["Charakterbogen","bogen"]]},
 {id:"re", t:"Regeln", bild:"kapitel-regeln", pos:"center 18%", unter:[["einfuehrung","Einführung"],["spielablauf","Spielablauf"],["wuerfe","Würfe"],["kampf","Kampf & Schaden"],["zustaende","Zustände & Countdowns"],["reichweite","Reichweite & Bewegung"],["ruhe","Ruhe, Gold & Tod"],["beispiel","Spielbeispiel"]],
  start:[["Einführung","einfuehrung"],["Spielablauf","spielablauf"],["Dualitätswürfel","wuerfe"],["Aktionswürfe","wuerfe"],["Kampf & Schaden","kampf"],["Zustände","zustaende"],["Reichweite","reichweite"],["Ruhe & Tod","ruhe"],["Spielbeispiel","beispiel"]]},
 {id:"sl", t:"Spielleitung", bild:"kapitel-spielleitung", pos:"center 30%", unter:[["grundsaetze","Grundsätze"],["zuege","Züge & Furcht"],["schwierigkeit","Schwierigkeit & Würfe"],["countdowns","Countdowns"],["nsc","NSC"],["optional","Optionale Regeln"],["sessionzero","Session Zero & Sicherheit"],["sitzung","Sitzung leiten"],["kampagne","One-Shot & Kampagne"]],
  start:[["Grundsätze","grundsaetze"],["Züge & Furcht","zuege"],["Schwierigkeit","schwierigkeit"],["Countdowns","countdowns"],["NSC","nsc"],["Session Zero","sessionzero"],["Sitzung leiten","sitzung"],["Kampagne","kampagne"]]},
 {id:"ge", t:"Gegner", bild:"kapitel-gegner", pos:"center 25%", unter:[["gegner","Gegner"],["umgebungen","Umgebungen"],["kampfleitfaden","Kampfleitfaden"],["typen","Gegnertypen"],["improvisieren","Improvisieren"]],
  start:[["Gegner","gegner"],["Umgebungen","umgebungen"],["Kampfleitfaden","kampfleitfaden"],["Gegnertypen","typen"],["Improvisieren","improvisieren"]]}
];
/* Klassen: [id, Name, en, Domäne 1, Domäne 2, Bild-Stil auf der Startseite] – Bild img/ui/klasse-<id>.webp */
window.DH_KLASSEN = [
 ["barde","Barde","Bard","grace","codex","height:250px;left:62%"],
 ["druide","Druide","Druid","sage","arcana"],
 ["hueter","Wächter","Guardian","valor","blade","height:250px;left:58%"],
 ["waldlaeufer","Waldläufer","Ranger","bone","sage"],
 ["schurke","Schurke","Rogue","midnight","grace"],
 ["seraph","Seraph","Seraph","splendor","valor"],
 ["zauberer","Zauberer","Sorcerer","arcana","midnight"],
 ["krieger","Krieger","Warrior","blade","bone","height:260px;left:42%"],
 ["magier","Magier","Wizard","codex","splendor","height:240px"]
];
/* Domänen: [id (Route), Name, en, Asset-Schlüssel (img/ui/banner-<k>.webp, ico-<k>.webp), hell?] */
window.DH_DOMAENEN = [
 ["arkana","Arkana","Arcana","arcana"],["klinge","Klinge","Blade","blade"],["knochen","Knochen","Bone","bone",1],
 ["kodex","Kodex","Codex","codex"],["anmut","Anmut","Grace","grace"],["mitternacht","Mitternacht","Midnight","midnight"],
 ["weisheit","Weisheit","Sage","sage"],["glanz","Glanz","Splendor","splendor",1],["mut","Mut","Valor","valor"]
];
/* Kampagnenrahmen: id (Route #kr/<id>), Name, en, Komplexität, Buchseite, Einzeiler (aus dem Buch), Bild img/ui/rahmen-<bild>.webp */
window.DH_RAHMEN = [
 {id:"welkwald", t:"Der Welkwald", en:"The Witherwild", k:1, p:254, bild:"witherwild", z:"Als eine einfallende Nation eine uralte Waldgottheit angreift, breitet sich ein giftiger Wildwuchs im ganzen Land aus."},
 {id:"fuenf-banner", t:"Fünf brennende Banner", en:"Five Banners Burning", k:2, p:262, bild:"fuenf-banner", z:"Lange schwelende Spannungen zwischen rivalisierenden Nationen kochen über und drohen in einen Krieg aller gegen alle umzuschlagen."},
 {id:"bestienfest", t:"Bestienfest", en:"Beast Feast", k:2, p:270, bild:"bestienfest", z:"Als das Monsterabwehrsystem eines kleinen Dorfes versagt, müssen die Helden der Gegend in die endlosen Höhlen darunter vordringen, um es zu reparieren – und den Kreaturen, die sich ihnen in den Weg stellen, kräftig einzuheizen!"},
 {id:"umbra", t:"Das Zeitalter des Umbra", en:"The Age of Umbra", k:3, p:280, bild:"umbra", z:"In einer sterbenden Welt, die in unablässige Schatten und albtraumhafte Monster getaucht ist, halten kleine Gemeinschaften am Licht fest und hoffen, dass die Überlebenden einen Weg finden, dieses zerbrochene Reich zu retten, bevor alles der Dunkelheit anheimfällt."},
 {id:"motherboard", t:"Motherboard", en:"Motherboard", k:3, p:290, bild:"motherboard", z:"In einer Welt, in der Magie die Form der Technik einer lange untergegangenen Zivilisation annimmt, erhebt sich eine neue Bedrohung: Ein bösartiges Virus verbreitet sich in den Maschinen, die durch die Ödlande wandern."},
 {id:"koloss", t:"Koloss der Dürrlande", en:"Colossus of the Drylands", k:4, p:308, bild:"koloss", z:"Eine wohlhabende Region voller Revolverhelden und Gesetzloser versinkt in Schrecken, als kolossale Kreaturen aus dem Erdreich erwachen."}
];
/* Abschnitte eines Kampagnenrahmens = Leiste unter der Kopfzeile (Route #kr/<id>/<abschnitt>) */
window.DH_RAHMEN_ABS = [["ueberblick","Überblick"],["gemeinschaften","Gemeinschaften"],["abstammungen","Abstammungen"],["klassen","Klassen"],["grundsaetze","Grundsätze"],["besonderheiten","Besonderheiten"],["ausloeser","Auslöser"],["mechanik","Mechanik"],["sessionzero","Session Zero"],["karte","Karte"]];
/* Buch (PDF lokal hochladen): Buchseite = PDF-Seite − 1 → off:1 */
window.DH_BUECHER = [{id:"dh_core", name:"Daggerheart Core Rulebook", lang:"EN", off:1}];
