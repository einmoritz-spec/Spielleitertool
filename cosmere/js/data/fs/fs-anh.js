/* Der erste Schritt – Anhänge A–C (S. 38–41). */
(function(){
var NK = "Nahkampf";
function wr(L){ return L.map(function(x){ return [x[0], x[1], x[2] || NK]; }); }
FS.reg("anh", {b:[
  {t:"h4", x:"Anhang A: Ausrüstung"},
  {t:"bild", src:"fs/anh-bogenschuetze", r:"r", x:""},
  {t:"h4", x:"Verfügbare Ressourcen"}, FS.EQ.res,
  {t:"h4", x:"Gewöhnliche Gegenstände"}, FS.EQ.gew,
  {t:"h4", x:"Ungewöhnliche Gegenstände"}, FS.EQ.unge,
  {t:"h4", x:"Seltene Gegenstände"}, FS.EQ.sel,
  {t:"bild", src:"fs/anh-ruestung", r:"r", x:""},
  {t:"h4", x:"Rüstung"},
  {t:"tbl", head:["Art","Deflect-Wert"], rows:[["Uniform","0"],["Leder","1"],["Brustpanzer","2"]]},
  {t:"h4", x:"Waffen"},
  {t:"tbl", w:1, head:["Art","Fertigkeit","Schaden","Reichweite"], rows:[
    ["Wurfspeer","Light Weaponry","1W6 Schneiden","Nahkampf"],["Messer","Light Weaponry","1W4 Schneiden","Nahkampf"],["Streitkolben","Light Weaponry","1W6 Wucht","Nahkampf"],["Rapier","Light Weaponry","1W6 Schneiden","Nahkampf"],["Kurzspeer","Light Weaponry","1W8 Schneiden","Nahkampf"],["Seitenschwert","Light Weaponry","1W6 Schneiden","Nahkampf"],["Stab","Light Weaponry","1W6 Wucht","Nahkampf"],["Kurzbogen","Light Weaponry","1W6 Schneiden","Fernkampf [80/320]"],["Schleuder","Light Weaponry","1W4 Wucht","Fernkampf [30/120]"],
    ["Axt","Heavy Weaponry","1W6 Schneiden","Nahkampf"],["Großschwert","Heavy Weaponry","1W10 Schneiden","Nahkampf"],["Hammer","Heavy Weaponry","1W10 Wucht","Nahkampf"],["Langspeer","Heavy Weaponry","1W8 Schneiden","Nahkampf [+5]"],["Langschwert","Heavy Weaponry","1W8 Schneiden","Nahkampf"],["Stangenaxt","Heavy Weaponry","1W10 Schneiden","Nahkampf"],["Armbrust","Heavy Weaponry","1W8 Schneiden","Fernkampf [100/400]"],["Langbogen","Heavy Weaponry","1W6 Schneiden","Fernkampf [150/600]"],
    ["Improvisierte Waffe","Wie ähnliche Waffe","Wie ähnliche Waffe","Nahkampf"],["Unbewaffneter Angriff","Athletics","Einzigartig","Nahkampf"]]},
  {t:"h4", x:"Improvisierte Waffen"},
  "Greifst du mit einer improvisierten Waffe an, entscheidet der SL, welcher nicht besonderen leichten oder schweren Waffe sie am ähnlichsten ist. Führe den Angriff aus, als wäre es diese Waffe, und füge diese Eigenschaft hinzu:",
  "**Zerbrechlich.** Greifst du mit dieser Waffe an, kann der SL eine Complication ausgeben, damit sie nach Auflösung des Angriffs zerbricht.",
  {t:"h4", x:"Unbewaffnete Angriffe"},
  "Unbewaffnete Angriffe haben diese einzigartigen Eigenschaften:",
  "**Immer verfügbar.** Unbewaffnete Angriffe zählen nicht als Waffenangriffe, sondern sind Nahkampfangriffe, die jedem Charakter eigen sind. Du musst keine Waffe halten, um unbewaffnet anzugreifen, und man kann dich unbewaffneter Angriffe nicht entwaffnen. Du kannst unbewaffnet angreifen, selbst wenn jede deiner Hände etwas hält; ist dein zweiter Strike in einem Zug aber ein unbewaffneter Angriff, folgt er den Regeln für Angriffe mit der Nebenhand.",
  "**Krafttraining.** Greifst du unbewaffnet an, richtet sich dein Schadenswürfel nach deinem Strength-Wert, wie die Tabelle „Unbewaffneter Schaden“ zeigt.",
  {t:"tbl", head:["Strength","Unbewaffneter Schaden"], rows:[["0–2","1 Wucht (kein Würfelwurf)"],["3–4","1W4 Wucht"]]},

  {t:"h4", x:"Anhang B: Pfade und Ideale"},
  {t:"h4", x:"Heroische Pfade auf einen Blick"},
  {t:"tbl", head:["Pfad","Thema","Spezialisierungen","Startfertigkeit","Schlüsseltalent"], rows:[
    ["Agent","Ein talentierter Operative, der Probleme mit scharfem Verstand oder geschickter Hand löst.","Ermittler, Spion, Dieb","Insight","Opportunist: Wirf den Plot-Würfel einmal pro Runde neu."],
    ["Envoy","Ein einfühlsamer Unterhändler, der andere geschickt beeinflusst.","Diplomat, Gläubiger, Mentor","Discipline","Rousing Presence: Mache einen Verbündeten Determined."],
    ["Hunter","Ein geschickter Scharfschütze und Naturkundiger, der Probleme aufspürt und beseitigt.","Bogenschütze, Assassine, Fährtenleser","Perception","Seek Quarry: Wähle einen Charakter zur Verfolgung und erhalte einen Advantage gegen ihn."],
    ["Leader","Ein besonnener Kommandant, der andere anleitet, ihr Bestes zu geben.","Champion, Offizier, Politiker","Leadership","Decisive Command: Addiere einen W4 „Befehlswürfel“ zu den Proben eines Verbündeten."],
    ["Scholar","Ein gewandter Denker, der beim Planen und Bauen glänzt.","Artifabrian, Stratege, Chirurg","Lore","Erudition: Erhalte Bonus-Fertigkeitsränge, die du neu verteilen kannst."],
    ["Warrior","Ein Kämpfer, der sich auf Können, rohe Kraft oder unbeugsamen Willen verlässt.","Duellant, Shardbearer, Soldat","Athletics","Vigilant Stance: Erhalte eine Kampfhaltung, die dich im Kampf reaktionsschneller und flexibler macht."]
  ]},
  {t:"h4", x:"Radiant-Werte und Philosophien"},
  {t:"tbl", head:["Ideal","Orden","Surges","Spren","Philosophie"], rows:[
    ["Freiheit","Willshapers","Cohesion und Transportation","Lightspren","Suche Freiheit und Wahlfreiheit für alle Völker."],
    ["Gerechtigkeit","Skybreakers","Division und Gravitation","Highspren","Setze das Gesetz durch und strebe nach Gerechtigkeit."],
    ["Potenzial","Elsecallers","Transformation und Transportation","Inkspren","Strebe danach, dein wahres Potenzial zu erreichen."],
    ["Schutz","Windrunners","Adhesion und Gravitation","Honorspren","Schütze die Unschuldigen und Wehrlosen."],
    ["Erinnerung","Edgedancers","Abrasion und Progression","Cultivationspren","Erinnere dich an jene, die andere vergessen, und diene ihnen."],
    ["Geheimhaltung","Lightweavers","Illumination und Transformation","Liespren","Trenne Wahrheit von Lügen."],
    ["Selbstbeherrschung","Dustbringers","Abrasion und Division","Ashspren","Große Macht verlangt strenge Disziplin."],
    ["Beharrlichkeit","Stonewards","Cohesion und Tension","Peakspren","Sei die Stütze, auf die sich andere verlassen können."],
    ["Wahrheit","Truthwatchers","Illumination und Progression","Mistspren","Suche nach grundlegender Wahrheit und teile sie."],
    ["Einheit*","Bondsmiths*","Adhesion und Tension","Einzigartiges Spren*","Vereine, bevor du teilst, und strebe nach Frieden, bevor du in den Krieg ziehst."]
  ]},
  "*Für SC nicht verfügbar.",

  {t:"h4", x:"Anhang C: Expertises"},
  {t:"h4", x:"Kulturelle Expertises"},
  {t:"tbl", head:["Kultur","Beschreibung"], rows:[
    ["Alethi","Ein militaristisches Königreich, das Eroberung, Hierarchie und Wettstreit verherrlicht."],
    ["Azish","Ein ausgedehntes Reich, bekannt für Bürokratie, Logistik und verschlungene Rechtskodizes."],
    ["Herdazian","Eine Küstennation fleißiger Landwirte, die Familie und Gemeinschaft schätzen."],
    ["Iriali","Ein Volk, das glaubt, seine Vorfahren seien Reisende aus anderen Welten gewesen."],
    ["Kharbranthian","Ein behüteter Stadtstaat mit der größten Bibliothek und den größten Heilhäusern der Welt."],
    ["Listener","Stammesfamilien von Singern, deren Vorfahren den Krieg zwischen Honor und Odium ablehnten."],
    ["Natan","Die Überreste einer einst mächtigen Zivilisation, deren Leben von Hochstürmen geprägt ist."],
    ["Reshi","Ein Archipel von Inselnationen mit einer bunten Vielfalt an Kulturen."],
    ["Shin","Eine abgeschiedene Enklave von Menschen, die ein Erbe der Gewalt aufgegeben haben und einer schamanistischen Religion folgen."],
    ["Thaylen","Ein Seekönigreich, bekannt für Händler, Seeleute und technische Neuerungen."],
    ["Unkalaki","Clans, die nahe abgelegenen alpinen heißen Quellen leben und Spren verehren."],
    ["Veden","Ein Königreich, in dem Tradition und Religion die moderne politische Intrige prägen."],
    ["Wayfarer","Ein ewiger Reisender, der die Gefahren und Arten der Fernreise kennt."]
  ]},
  {t:"h4", x:"Weitere Beispiele für Expertises"},
  {t:"tbl", w:1, head:["Expertise","Expertise","Expertise"], rows:[
    ["Tierpflege (Nutzen)","Kochkunst (Nutzen)","Militärstrategie (Nutzen)"],
    ["Rüstungsbau (Nutzen)","Ingenieurwesen (Nutzen)","Religion (Nutzen)"],
    ["Brustpanzer (Rüstung)","Ausrüstungsbau (Nutzen)","Reiten (Nutzen)"],
    ["Hohe Gesellschaft (kulturell)","Geschichte (Nutzen)","Kurzbogen (Waffe)"],
    ["Improvisierte Waffen (Waffe)","Messer (Waffe)","Kurzspeer (Waffe)"],
    ["Lederrüstung (Rüstung)","Seitenschwert (Waffe)","Unbewaffnete Angriffe (Waffe)"],
    ["Unterwelt (kulturell)","Waffenbau (Nutzen)","Bildende Kunst (Nutzen)"]
  ]}
]});
})();
