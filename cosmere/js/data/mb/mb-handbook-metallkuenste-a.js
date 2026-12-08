/* Mistborn Kap. 6 Metallkünste – Übersicht, Regeln. Inhalte als knappe Zusammenfassungen, Volltext über die S.-Links. */
(function(){
  var A = [ // Allomantie-Rad: a = Winkel (0 = oben, im Uhrzeigersinn), r = Radius (40 außen = extern, 26 innen = intern)
    {id:"eisen",img:"iron",n:"Eisen",a:333,r:40,w:"Zieht Metall heran"},{id:"stahl",img:"steel",n:"Stahl",a:297,r:40,w:"Stößt Metall weg"},
    {id:"zinn",img:"tin",n:"Zinn",a:341,r:24,w:"Schärft die Sinne"},{id:"weissblech",img:"pewter",n:"Weißblech",a:289,r:24,w:"Steigert den Körper"},
    {id:"zink",img:"zinc",n:"Zink",a:27,r:40,w:"Entfacht Gefühle"},{id:"messing",img:"brass",n:"Messing",a:63,r:40,w:"Dämpft Gefühle"},
    {id:"kupfer",img:"copper",n:"Kupfer",a:19,r:24,w:"Verbirgt Allomantie"},{id:"bronze",img:"bronze",n:"Bronze",a:71,r:24,w:"Spürt Allomantie auf"},
    {id:"cadmium",img:"cadmium",n:"Cadmium",a:153,r:40,w:"Blase verlangsamter Zeit"},{id:"bendalloy",img:"bendalloy",n:"Bendalloy",a:117,r:40,w:"Blase beschleunigter Zeit"},
    {id:"gold",img:"gold",n:"Gold",a:161,r:24,w:"Zeigt dein früheres Ich"},{id:"elektrum",img:"electrum",n:"Elektrum",a:109,r:24,w:"Zeigt deine Zukünfte"},
    {id:"chrom",img:"chromium",n:"Chrom",a:207,r:40,w:"Leert fremde Reserven"},{id:"nicrosil",img:"nicrosil",n:"Nicrosil",a:243,r:40,w:"Entlädt fremde Kräfte"},
    {id:"aluminium",img:"aluminum",n:"Aluminium",a:199,r:24,w:"Leert die eigene Reserve"},{id:"duralumin",img:"duralumin",n:"Duralumin",a:251,r:24,w:"Entlädt die eigenen Kräfte"},
    {id:"atium",img:"atium",n:"Atium",a:0,r:0,w:"Zeigt die Zukünfte anderer"}];
  var F = [ // Feruchemie-Rad
    {id:"eisen",img:"iron",n:"Eisen",a:18,r:40,w:"Gewicht"},{id:"stahl",img:"steel",n:"Stahl",a:342,r:40,w:"Körperliches Tempo"},
    {id:"zinn",img:"tin",n:"Zinn",a:26,r:24,w:"Sinne"},{id:"weissblech",img:"pewter",n:"Weißblech",a:334,r:24,w:"Kraft"},
    {id:"zink",img:"zinc",n:"Zink",a:72,r:40,w:"Geistiges Tempo"},{id:"messing",img:"brass",n:"Messing",a:108,r:40,w:"Wärme"},
    {id:"kupfer",img:"copper",n:"Kupfer",a:64,r:24,w:"Erinnerungen"},{id:"bronze",img:"bronze",n:"Bronze",a:116,r:24,w:"Wachheit"},
    {id:"cadmium",img:"cadmium",n:"Cadmium",a:198,r:40,w:"Atem"},{id:"bendalloy",img:"bendalloy",n:"Bendalloy",a:162,r:40,w:"Nahrung"},
    {id:"gold",img:"gold",n:"Gold",a:206,r:24,w:"Gesundheit"},{id:"elektrum",img:"electrum",n:"Elektrum",a:154,r:24,w:"Entschlossenheit"},
    {id:"chrom",img:"chromium",n:"Chrom",a:252,r:40,w:"Fortune (Glück)"},{id:"nicrosil",img:"nicrosil",n:"Nicrosil",a:288,r:40,w:"Invested-Fähigkeiten"},
    {id:"aluminium",img:"aluminum",n:"Aluminium",a:244,r:24,w:"Identity"},{id:"duralumin",img:"duralumin",n:"Duralumin",a:296,r:24,w:"Connection"},
    {id:"atium",img:"atium",n:"Atium",a:0,r:0,w:"Jugend"}];
  // Tabelle: [Wirkung, Name, Einordnung]
  var T = [
    ["eisen","iron","Eisen","Iron",["Zieht Metall in der Nähe heran","Lurcher","Physisch · extern · Pulling"],["Speichert Gewicht","Skimmer","Physisch · rein"]],
    ["stahl","steel","Stahl","Steel",["Stößt Metall in der Nähe weg","Münzwerfer","Physisch · extern · Pushing"],["Speichert körperliches Tempo","Steelrunner","Physisch · Legierung"]],
    ["zinn","tin","Zinn","Tin",["Schärft deine Sinne","Zinnauge","Physisch · intern · Pulling"],["Speichert Sinne","Windwhisperer","Physisch · rein"]],
    ["weissblech","pewter","Weißblech","Pewter",["Steigert deine körperlichen Fähigkeiten","Pewterarm/Thug","Physisch · intern · Pushing"],["Speichert Kraft","Brute","Physisch · Legierung"]],
    ["zink","zinc","Zink","Zinc",["Entfacht die Gefühle anderer","Aufwiegler","Mental · extern · Pulling"],["Speichert geistiges Tempo","Sparker","Kognitiv · rein"]],
    ["messing","brass","Messing","Brass",["Dämpft die Gefühle anderer","Besänftiger","Mental · extern · Pushing"],["Speichert Wärme","Firesoul","Kognitiv · Legierung"]],
    ["kupfer","copper","Kupfer","Copper",["Verbirgt Invested Arts in der Nähe","Raucher/Kupferwolke","Mental · intern · Pulling"],["Speichert Erinnerungen","Archivist","Kognitiv · rein"]],
    ["bronze","bronze","Bronze","Bronze",["Spürt den Einsatz von Invested Arts auf","Sucher","Mental · intern · Pushing"],["Speichert Wachheit","Sentry","Kognitiv · Legierung"]],
    ["chrom","chromium","Chrom","Chromium",["Löscht die Investitur-Reserven anderer","Leecher","Verstärkung · extern · Pulling {ERA2}"],["Speichert spirituelles Fortune","Spinner","Spirituell · rein {ERA2}"]],
    ["nicrosil","nicrosil","Nicrosil","Nicrosil",["Entlädt die Invested-Effekte anderer schlagartig","Nicroburst","Verstärkung · extern · Pushing {ERA2}"],["Speichert Invested-Fähigkeiten","Soulbearer","Spirituell · Legierung {ERA2}"]],
    ["aluminium","aluminum","Aluminium","Aluminum",["Löscht deine eigene Investitur-Reserve","Aluminum Gnat/Void","Verstärkung · intern · Pulling {ERA2}"],["Speichert spirituelle Identity","Trueself","Spirituell · rein {ERA2}"]],
    ["duralumin","duralumin","Duralumin","Duralumin",["Entlädt deine eigenen Invested-Effekte schlagartig","Duralumin Gnat","Verstärkung · intern · Pushing {ERA2}"],["Speichert spirituelle Connection","Connector","Spirituell · Legierung {ERA2}"]],
    ["cadmium","cadmium","Cadmium","Cadmium",["Erzeugt eine Blase verlangsamter Zeit","Pulser","Zeitlich · extern · Pulling {ERA2}"],["Speichert Atem","Gasper","Hybrid · rein {ERA2}"]],
    ["bendalloy","bendalloy","Bendalloy","Bendalloy",["Erzeugt eine Blase beschleunigter Zeit","Slider","Zeitlich · extern · Pushing {ERA2}"],["Speichert Nahrung","Subsumer","Hybrid · Legierung {ERA2}"]],
    ["gold","gold","Gold","Gold",["Zeigt dein früheres und alternatives Ich","Augur","Zeitlich · intern · Pulling"],["Speichert Gesundheit","Bloodmaker","Hybrid · rein"]],
    ["elektrum","electrum","Elektrum","Electrum",["Zeigt deine unmittelbar möglichen Zukünfte","Oracle","Zeitlich · intern · Pushing {ERA2}"],["Speichert Entschlossenheit","Pinnacle","Hybrid · Legierung {ERA2}"]],
    ["atium","atium","Atium","Atium",["Zeigt die unmittelbar möglichen Zukünfte anderer","Seer","Gottmetall {ERA1}"],["Speichert Jugend","Timewinder","Gottmetall {ERA1}"]]
  ].map(function(r){ return {id:r[0],img:r[1],n:r[2],en:r[3],a:r[4],f:r[5]}; });

  var R = T.map(function(t){ var p = {"eisen": "stahl", "stahl": "eisen", "zinn": "weissblech", "weissblech": "zinn", "zink": "messing", "messing": "zink", "kupfer": "bronze", "bronze": "kupfer", "chrom": "nicrosil", "nicrosil": "chrom", "aluminium": "duralumin", "duralumin": "aluminium", "cadmium": "bendalloy", "bendalloy": "cadmium", "gold": "elektrum", "elektrum": "gold"}, a = {"eisen": [332, 42], "stahl": [298, 42], "zinn": [342, 27.5], "weissblech": [288, 27.5], "zink": [28, 42], "messing": [62, 42], "kupfer": [18, 27.5], "bronze": [72, 27.5], "cadmium": [152, 42], "bendalloy": [118, 42], "gold": [162, 27.5], "elektrum": [108, 27.5], "chrom": [208, 42], "nicrosil": [242, 42], "aluminium": [198, 27.5], "duralumin": [252, 27.5]}, f = {"eisen": [18, 42], "stahl": [342, 42], "zinn": [28, 27.5], "weissblech": [332, 27.5], "zink": [72, 42], "messing": [108, 42], "kupfer": [62, 27.5], "bronze": [118, 27.5], "bendalloy": [162, 42], "cadmium": [198, 42], "elektrum": [152, 27.5], "gold": [208, 27.5], "chrom": [252, 42], "nicrosil": [288, 42], "aluminium": [242, 27.5], "duralumin": [298, 27.5]}, c = {"eisen": "#6f8fb8", "stahl": "#9cc3ea", "zinn": "#cfd8dc", "weissblech": "#8a95a3", "zink": "#b9ae98", "messing": "#d6a648", "kupfer": "#d8743c", "bronze": "#b0672e", "chrom": "#b493ff", "nicrosil": "#8f7cc0", "aluminium": "#a8c0cf", "duralumin": "#9fd0ee", "cadmium": "#4f86a6", "bendalloy": "#c9d6dc", "gold": "#f2c443", "elektrum": "#f6dc7a", "atium": "#8c86d8"};
    return {id:t.id, img:t.img, n:t.n, en:t.en, c:c[t.id], paar:p[t.id], a:a[t.id], f:f[t.id], wa:t.a[0], ma:t.a[1], wf:t.f[0], mf:t.f[1]}; });

  COS.kap("mb", {
    id: "metallkuenste", buch: "mb-handbook", en: "Metallic Arts", de: "Metallkünste", p: 161,
    abschnitte: [
      { id: "uebersicht", t: "Übersicht", voll: 1, b: [{t:"kueb", art:"kopf", h:"Die Metallkünste", x:"Zu jedem Metall gehören eine Allomantische und eine Feruchemische Kraft.", c:"226,197,138", bg:"gal/mb-handbook/full/s199-metallic-arts-allomancy-01"}, {t:"mrad", m:R}, {t:"kueb", art:"metalle", nur:["haemalurgie"]}]},
      { id: "ueber", t: "Die Metalle von Scadrial", p: 161, b: [
        {t:"glos", sp:3, x:[
          ["Allomantie","Du schluckst ein Metall und verbrennst es. Die Investitur daraus erzeugt eine Wirkung, die je nach Metall auf dich oder auf deine Umgebung zielt."],
          ["Feruchemie","Du speicherst eine Eigenschaft in einem Metalmind und schwächst dich dabei. Später zapfst du sie an und steigerst dich dafür umso stärker."],
          ["Hämalurgie","Metallstacheln rauben einem Opfer eine Eigenschaft oder Kraft, meist tödlich, und verleihen sie einem neuen Träger. SC nutzen sie nur als Belohnung (Kap. 8)."]
        ]},
        
        {t:"mtab", x:T},
        "Zu jedem Metall gehören eine Allomantische und eine Feruchemische Kraft. Die Paare aus reinem Metall und Legierung wirken entgegengesetzt: Das reine Metall *Pullt*, die Legierung *Pusht*."
      ]},
      { id: "regeln", t: "Metallkünste nutzen", p: 161, b: [
        "Eine Allomantische Kraft ist eine **Burn**-Action. Eine Feruchemische Kraft hat zwei Actions: **Store** speichert die Eigenschaft, **Tap** ruft sie ab. Talente aus dem Baum der Kraft erweitern sie, wählbar erst nach dem passenden Metalborn-Ziel. Die Regeln bilden nur ab, was die Menschen der jeweiligen Ära wissen; kreative Einsätze sind ausdrücklich erwünscht.",
        {t:"spalten", x:[[
          {t:"box", h:"Nascente Kräfte", b:["Vor dem Metalborn-Ziel gibt es nur kleine erzählerische Effekte, nach Ermessen der SL:", {t:"ul", x:["**Bewusst:** Use a Skill mit Allomantie oder Ferrochemie für eine begrenzte Wirkung.","**Instinktiv:** {OPP} für eine abgeschwächte Version.","**Versehentlich:** eine Complication als Kraft, die zur Unzeit losgeht.","**Geübt:** in der Downtime gefahrlos üben."]}, "Allomantie braucht mindestens 1 Investitur und darf nicht Depleted sein. Feruchemie braucht Berührung mit genug passendem Metall, speichert aber keine Ladungen."]}
        ],[
          {t:"h4", x:"Skalierung"},
          "Mit deinen Rängen im Invested Skill wachsen **Limit** (höchste Ausgabe für eine Wirkung), **Würfel** (Schaden, Heilung) und **Reichweite** (ohne Sichtlinie, durch Hindernisse).",
          {t:"tbl", head:["Ränge","Limit","Würfel","Reichweite"], rows:[["0","1","1 (kein Wurf)","10 Fuß"],["1","1","d4","20 Fuß"],["2","2","d6","40 Fuß"],["3","3","d8","80 Fuß"],["4","4","d10","160 Fuß"],["5","5","d12","320 Fuß"],["6+*","= Ränge","d20","640 Fuß"]]},
          "*Nur durch Hämalurgie oder Ähnliches."
        ]]},
        {t:"h", x:"Dauer, Aufrechterhalten, Beenden"},
        {t:"raster", sp:3, x:[
          {t:"karte", n:"Dauer", b:["Meist bis zum Ende deines nächsten Zugs oder für Runden = Ränge (mindestens 1). Mehrere Wirkungen dürfen gleichzeitig laufen."]},
          {t:"karte", n:"Aufrechterhalten", b:["Vor Ablauf die genannten Kosten erneut zahlen; bei variablen Kosten passt sich die Wirkung an."]},
          {t:"karte", n:"Beenden", b:["Als {FREI} in einem späteren Zug, bei Bewusstlosigkeit oder wenn die Dauer ohne Nachzahlen abläuft."]},
          {t:"karte", n:"Store-Dauer", b:["Statt zu zahlen, gewinnst du nach jeder vollen Dauer eine Ladung. Szenen-Dauern rechnet die SL meist am Szenenende ab."]},
          {t:"karte", n:"Runde außerhalb des Kampfes", b:["Gespräch und Endeavor: ein Beitrag jedes Beteiligten. Ohne Szene: etwa 10 Minuten."]},
          {t:"karte", n:"Großzügig bleiben", b:["Wer genug Vorräte hat, muss Timing und Ressourcen nicht pedantisch zählen. Über Szenen hinweg entscheidet die SL nach Erzählgewicht."]}
        ]},
        {t:"h", x:"Inerte Materialien und Aluminium"},
        {t:"spalten", x:[[
          "Gegenstände ohne Metall sind **Allomantisch inert**: Sie lassen sich weder Ironpullen noch Steelpushen. Klug gebaute Ausrüstung, etwa zweiteilige Hazekiller-Munition, kombiniert beides (Kap. 7).",
          "Kreative Einsätze jenseits der Regeln sind möglich: Die SL legt Test, DC und Kosten fest und nutzt die Skalierungstabelle für Fläche oder Würfel."
        ],[
          {t:"box", h:"Gegenstände aus Aluminium", b:[{t:"ul", x:["Allomantisch inert, von Eisen und Stahl nicht bewegbar.","Auf dem Kopf getragen: Schutz vor emotionaler Allomantie.","Steckt es im Körper, ist keine Heilung durch Invested-Fähigkeiten möglich.","Immun gegen spirit damage."]}]}
        ]]},
        {t:"h", x:"Seltene, verlorene und Gottmetalle"},
        {t:"dl", x:[
          ["Gewöhnlich","Alle physischen und mentalen Metalle, in beiden Ären leicht zu bekommen."],
          ["Selten","Verstärkungs-, Zeit- und Gottmetalle: einzeln kaufen oder als Belohnung einen festen Vorrat sichern (Kap. 5)."],
          ["Gottmetalle","Verkörperte Macht der Splitter. Ära 1: Lerasium (Bewahr) und Atium (Ruin). Ära 2: Harmonium (Harmony), dazu Trellium."],
          ["Ende von Ära 1","Aluminium, Elektrum und Gold-Nebelinge werden nach dem Sturz des Obersten Herrschers bekannt, Duralumin wird entdeckt."],
          ["Ära 2","Die Gottmetalle von Ära 1 sind verloren; Bendalloy, Cadmium, Chrom, Harmonium und Nicrosil sind entdeckt."]
        ]}
      ]}
    ]
  });
})();
