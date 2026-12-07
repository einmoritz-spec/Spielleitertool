/* Cosmere – Gerüst: Bücher, Bereiche (Kopfzeilen-Reiter), Unterpunkte (Unterleiste), Teile (Kachelraster) und Abenteuer.
   Seiten = gedruckte Buchseiten; off = Versatz zur PDF-Seite (PDF = Buchseite + off).
   Unterpunkt: [id, deutscher Titel, Originaltitel, Buch, Seite, Teile?]  ·  Teil: [Titel, Original, Seite, Bild?] */
var COS_BUECHER = {
  "sl-handbook":     {name:"Stormlight Handbook",  sub:"Regeln",       off:4, set:"sl"},
  "sl-world-guide":  {name:"Stormlight World Guide", sub:"Setting",    off:4, set:"sl"},
  "sl-welcome":      {name:"Welcome to Roshar",    sub:"Einstieg",     off:0, set:"sl"},
  "sl-first-step":   {name:"The First Step",       sub:"Abenteuer",    off:0, set:"sl"},
  "sl-stonewalkers": {name:"Stonewalkers",         sub:"Kampagne",     off:3, set:"sl"},
  "sl-scenarios":    {name:"Stormlight Scenarios", sub:"Szenarien",    off:0, set:"sl"},
  "mb-handbook":     {name:"Mistborn Handbook",    sub:"Regeln",       off:3, set:"mb"},
  "mb-world-guide":  {name:"Mistborn World Guide", sub:"Setting",      off:3, set:"mb"},
  "mb-legacy":       {name:"Mistborn: Legacy",     sub:"Kampagne",     off:3, set:"mb"}
};

var COS_SET = {
  sl: {
    name:"Stormlight", welt:"Roshar",
    bereiche:[
      {id:"welt", t:"Welt", bild:"start/sl-welt", unter:[
        ["einstieg","Einstieg","Welcome to Roshar","sl-welcome",3,[
          ["Eine Welt aus Stürmen und Krieg","A World of Storms and War",4],["Ökologie","Ecology",6],["Spren","Spren",10],["Karte von Roshar","Map of Roshar",12],
          ["Nationen und Kulturen","Nations and Cultures",14],["Die vorinische Kirche","The Vorin Church",16],["Herolde des Allmächtigen","Heralds of the Almighty",17],
          ["Westliches Roshar","Western Roshar",18],["Östliches Roshar","Eastern Roshar",20],["Die Alethi","The Alethi",22],["Die Lauscher","The Listeners",24],
          ["Eine Welt im Wandel","A Changing World",26],["Beginne deine Reise","Begin Your Journey",27]]],
        ["roshar","Roshar","The World","sl-world-guide",5,[
          ["Roshars Ökosystem","Roshar’s Ecosystem",5],["Kultur auf Roshar","Culture on Roshar",5],["Großstürme und Sturmlicht","Highstorms and Stormlight",7],
          ["Flora","Flora",10],["Fauna","Fauna",13],["Spren","Spren",15],["Wogenbinden","Surgebinding",19],["Wissenschaft und Technik","Science and Technology",20]]],
        ["nationen","Nationen und Kulturen","Nations and Cultures","sl-world-guide",27,[
          ["Völker Roshars","People of Roshar",27],["Alethkar","Alethkar",28],["Azisches Reich","Azish Empire",36],["Herdaz","Herdaz",44],["Hornesser-Gipfel","Horneater Peaks",48],
          ["Iri und Rira","Iri and Rira",51],["Jah Keved","Jah Keved",54],["Kharbranth und die Frostlande","Kharbranth and the Frostlands",58],["Reinsee und Umgebung","Purelake and Environs",61],
          ["Reshi-Inseln","Reshi Isles",64],["Shinovar","Shinovar",67],["Thaylenah","Thaylenah",70],["Sänger und Lauscher","Singers and Listeners",72]]],
        ["kosmologie","Kosmologie und Religion","Cosmology and Religion","sl-world-guide",81,[
          ["Adonalsium","Adonalsium",81],["Das rosharische System","Rosharan System",82],["Andere Welten","Other Worlds",84],["Roshars drei Shards","Roshar’s Three Shards",86],
          ["Herolde","Heralds",90],["Die Unmade","The Unmade",95],["Große Religionen","Major Religions",98]]],
        ["geschichte","Geschichte","History of Roshar","sl-world-guide",105,[
          ["Umfang der Geschichte","Scope of History",105],["Vorgeschichte","Prehistory",106],["Heroldsepochen","Heraldic Epochs",108],["Falsche Verwüstung","False Desolation",110],
          ["Zeitalter der Einsamkeit","Era of Solitude",112],["Wahre Verwüstung","True Desolation",116]]],
        ["schauplaetze","Schauplätze","Points of Interest","sl-world-guide",149,[
          ["Besetztes Alethkar","Occupied Alethkar",150],["Rall Elorim","Rall Elorim",154],["Zerbrochene Ebenen","Shattered Plains",158],["Urithiru","Urithiru",161],["Kriegslager","Warcamps",164]]],
        ["shadesmar","Shadesmar","Shadesmar","sl-world-guide",169,[
          ["Geografie","Geography",169],["Spren in Shadesmar","Shadesmar Spren",173],["Reisen nach Shadesmar","Traveling to Shadesmar",175],
          ["Abenteuer in Shadesmar","Adventuring in Shadesmar",177],["Szenen in Shadesmar","Shadesmar Scenes",179]]],
        ["aussprache","Aussprache","Pronunciation Guide","sl-world-guide",268],
        ["karte","Karte","Map of Roshar","sl-welcome",12]
      ]},
      {id:"figuren", t:"Figuren", bild:"start/sl-figuren", unter:[
        ["verbuendete","Verbündete","Allies","sl-world-guide",123,[
          ["Koalition der Monarchen","Coalition of Monarchs",124],["Jasnah","Jasnah",126],["Kaladin und Brücke Vier","Kaladin and Bridge Four",128],["Shallan","Shallan",130],
          ["Szeth","Szeth",131],["Renarin","Renarin",132],["Lift","Lift",133],["Venli","Venli",134],["Navani","Navani",135]]],
        ["organisationen","Organisationen","Organizations","sl-world-guide",136,[
          ["Odiums Streitkräfte","Odium’s Forces",136],["Das Diagramm","The Diagram",139],["Ghostbloods","Ghostbloods",140],["Himmelsbrecher","Skybreakers",143],
          ["Söhne der Ehre","Sons of Honor",145],["Weltensänger","Worldsingers",146]]]
      ]},
      {id:"charaktere", t:"Charaktere", bild:"start/sl-charaktere", unter:[
        ["erschaffung","Erschaffung","Character Creation","sl-handbook",15,[
          ["Vor der Charaktererschaffung","Before Character Creation",15],["Schritte der Erschaffung","Character Creation Steps",15],["Aufstieg","Character Advancement",24]]],
        ["herkunft","Herkunft","Origins","sl-handbook",29,[
          ["Deine Herkunft","Considering Your Origins",29],["Abstammung","Ancestry",30],["Kultur","Culture",38]]],
        ["werte","Werte","Character Statistics","sl-handbook",47,[
          ["Über deine Werte","About Your Statistics",47],["Attribute","Attributes",48],["Defenses und Deflect","Defenses · Deflect",51],["Expertisen","Expertises",51],
          ["Health, Focus und Investiture","Health, Focus, and Investiture",54],["Sinne","Senses",54],["Skills","Skills",55]]],
        ["pfade","Heroische Pfade","Heroic Paths","sl-handbook",69,[
          ["Pfade und Talente","Using Paths and Talents",69],["Agent","Agent",74],["Envoy","Envoy",82],["Hunter","Hunter",90],["Leader","Leader",98],["Scholar","Scholar",106],["Warrior","Warrior",114]]],
        ["radianten","Radiantenpfade","Radiant Paths","sl-handbook",123,[
          ["Staubbringer","Dustbringer",132,"start/banner-staubbringer"],["Kantentänzer","Edgedancer",140,"start/banner-kantentaenzer"],["Elsrufer","Elsecaller",148,"start/banner-elsrufer"],
          ["Lichtweber","Lightweaver",156,"start/banner-lichtweber"],["Himmelsbrecher","Skybreaker",164,"start/banner-himmelsbrecher"],["Steinwächter","Stoneward",172,"start/banner-steinwaechter"],
          ["Wahrheitswächter","Truthwatcher",180,"start/banner-wahrheitsbeobachter"],["Willensformer","Willshaper",190,"start/banner-willensformer"],["Windläufer","Windrunner",198,"start/banner-windlaeufer"],
          ["Bindeschmiede","Bondsmith",206,"start/banner-bindeschmiede"]], "banner"],
        ["wogen","Wogen","Surges","sl-handbook",209,[
          ["Abrasion","Abrasion",212],["Adhesion","Adhesion",215],["Cohesion","Cohesion",217],["Division","Division",220],["Gravitation","Gravitation",223],
          ["Illumination","Illumination",226],["Progression","Progression",229],["Tension","Tension",231],["Transformation","Transformation",234],["Transportation","Transportation",237]]],
        ["gegenstaende","Gegenstände und Fabriale","Items","sl-handbook",241,[
          ["Sphären","Spheres",242],["Startausrüstung","Starting Kits",243],["Waffen","Weapons",243],["Rüstungen","Armor",252],["Ausrüstung","Equipment",256],
          ["Reisen","Travel",261],["Fabriale","Fabrials",262],["Handwerk","Crafting",265]]],
        ["ziele","Ziele und Belohnungen","Goals and Rewards","sl-handbook",275,[
          ["Purpose und Obstacle","Purpose and Obstacle",275],["Ziele","Goals",276],["Belohnungen","Rewards",279],["Arten von Belohnungen","Reward Categories",280]]],
        ["tiere","Tiergefährten","Animal Companions","sl-handbook",368],
        ["bogen","Charakterbogen","Character Sheet","sl-handbook",386]
      ]},
      {id:"regeln", t:"Regeln", bild:"start/sl-regeln", unter:[
        ["grundlagen","Grundlagen","Introduction","sl-handbook",1,[
          ["Das Cosmere RPG","The Cosmere RPG",1],["Was ist ein Rollenspiel?","What Is a Roleplaying Game?",5],["Die Würfel","Using Cosmere RPG Dice",7],
          ["Aktionen und Reaktionen","Actions and Reactions",10],["Spielkonventionen","Game Conventions",11],["Spielbeispiel","Example of Play",12]]],
        ["abenteuern","Abenteuern","Adventuring","sl-handbook",287,[
          ["Rollenspiel","Roleplaying",287],["Zeit","Time",288],["Szenen","Scenes",289],["Ereignisse","Events",290],["Downtime","Downtime",291],
          ["Nahrung und Wasser","Food and Water",295],["Schaden, Verletzung und Tod","Damage, Injury, and Death",295],["Rast","Resting",299]]],
        ["kampf","Kampf","Combat","sl-handbook",301,[
          ["Ablauf des Kampfs","Order of Combat",301],["Aktionen und Reaktionen","Actions and Reactions",302],["Angreifen","Attacking",305],["Ziele und Reichweite","Targeting and Range",307],
          ["Bewegung und Position","Movement and Positioning",309],["Variante: Raster","Variant: Using a Grid",311],["Opportunities und Complications","Opportunities and Complications in Combat",313],["Berittener Kampf","Mounted Combat",313]]],
        ["gespraeche","Gespräche","Conversations","sl-handbook",315,[
          ["Die Szene aufbauen","Setting the Scene",315],["Ablauf","Order of Conversations",315],["Focus in Gesprächen","Focus in Conversations",317],["Arten von Gesprächen","Conversation Types",318],["Beispiel","Example Conversation",321]]],
        ["endeavors","Endeavors","Endeavors","sl-handbook",323,[
          ["Die Szene aufbauen","Setting the Scene",323],["Ablauf","Order of Endeavors",324],["Entdeckung","Discovery Endeavors",326],["Erkundung","Exploration Endeavors",329],
          ["Mission","Mission Endeavors",330],["Verfolgung","Pursuit Endeavors",332],["Beispiel","Example Endeavor",334]]],
        ["zustaende","Zustände","Conditions","sl-handbook",293]
      ]},
      {id:"spielleitung", t:"Spielleitung", bild:"start/sl-spielleitung", unter:[
        ["spielleiten","Spielleiten","Gamemastering","sl-handbook",337,[
          ["Erste Schritte","Getting Started",337],["Proben verlangen","Calling for Skill Tests",338],["Der Plot Die","Using the Plot Die",338],["Opportunities und Complications","Using Opportunities and Complications",340],
          ["Erzählerische Vor- und Nachteile","Narrative Advantages and Disadvantages",342],["Aufbau einer Spielsitzung","Structuring a Game Session",342],["Gegner einsetzen","Using Adversaries",342],
          ["Kampfszenen bauen","Building Combat Scenes",347],["Abenteuer","Adventures",350],["Kanon und Kontinuität","Canon and Continuity",358],["Der nächste Schritt","The Next Step",366]]],
        ["gegner","Gegner und Bestiarium","Adversaries and Bestiary","sl-world-guide",183,[
          ["Gegner einsetzen","Using Adversaries",183],["Wo man Gegnern begegnet","Where to Encounter Adversaries",184],["Werteblöcke lesen","Reading Stat Blocks",185],["Ardent","Ardent",187],["Assassine","Assassin",188],["Axehound","Axehound",189],["Bandit","Bandit",190],["Brightlord","Brightlord",191],
          ["Chasmfiend","Chasmfiend",192],["Chull","Chull",194],["Bürger","Citizen",195],["Cremlingschwarm","Cremling Swarm",197],["Kriminelle","Criminal",198],["Dustbringer","Dustbringer",200],["Die Fused","The Fused",204],["Altered One","Altered One",204],["Deepest One","Deepest One",206],["Devastating One","Devastating One",208],["Flowing One","Flowing One",210],["Focused One","Focused One",212],["Heavenly One","Heavenly One",214],["Husked One","Husked One",216],["Magnified One","Magnified One",218],["Masked One","Masked One",220],["Ghostblood","Ghostblood",222],["Wache","Guard",224],["Khornak","Khornak",225],["Larkin","Larkin",226],["Midnight Essence","Midnight Essence",228],["Regal","Regal",230],["Ryshadium","Ryshadium",234],["Diener von Yelig-Nar","Servant of Yelig-Nar",236],["Spren des Shadesmar","Shadesmar Spren",238],["Shardbearer","Shardbearer",240],["Shellmite","Shellmite",243],["Singer","Singer",244],["Skybreaker","Skybreaker",246],["Sleepless","Sleepless (Aimian)",250],["Soldat","Soldier",252],["Soulcaster-Gelehrter","Soulcaster Savant",256],["Squire","Squire",258],["Thunderclast","Thunderclast",260],["Whitespine","Whitespine",262],["Yu-nerig","Yu-nerig",264]]],
        ["massenkampf","Massenkämpfe","Mass Warfare","sl-handbook",351],
        ["kampagnen","Kampagnen","Structuring a Campaign","sl-handbook",355,[
          ["Eine Kampagne aufbauen","Structuring a Campaign",355],["Aufstieg vergeben","Awarding Advancement",355],["Start auf höherer Stufe","Starting at Higher Levels",357]]],
        ["sicherheit","Sicherheit","Safety Guide","sl-handbook",360]
      ]}
    ],
    abenteuer:[
      {id:"firststep", en:"The First Step", de:"Der erste Schritt", art:"Session Zero", buch:"sl-first-step", bild:"start/sl-firststep", teile:[
        ["Einführung","Introduction",4],["Teil 1 · Alethischer Hinterhalt","Part 1: Alethi Ambush",8],["Teil 2 · Eine Nacht in der Schlucht","Part 2: A Night in the Ravine",24],
        ["Teil 3 · Der Fremde","Part 3: The Stranger",30],["Anhänge","Appendices",38],["Tracking-Bogen","Tracking Sheet",42]]},
      {id:"stonewalkers", en:"Stonewalkers", de:"Steinwanderer", art:"Kampagne · 7 Kapitel", buch:"sl-stonewalkers", bild:"start/sl-stonewalkers", teile:[
        ["Einführung","Introduction",1],["Kapitel 1 · Ehre jenseits des Sturms","Chapter 1: Honor Beyond the Storm",18],["Kapitel 2 · Der Pfad der Weinenden","Chapter 2: Weeper’s Trail",35],
        ["Kapitel 3 · Die schwelende Stadt","Chapter 3: The City That Smolders",57],["Kapitel 4 · Ins Tal","Chapter 4: Into the Valley",77],
        ["Kapitel 5 · Der Krieg der Achtzig","Chapter 5: The Eighty’s War",93],["Kapitel 6 · Am Abgrund des Wandels","Chapter 6: Precipice of Change",105],
        ["Kapitel 7 · Was war und was sein könnte","Chapter 7: What Was and What Could Be",117],["Anhang A · Gegner","Appendix A: Adversaries",132],["Anhang B · Gegenstände","Appendix B: Items",167]]},
      {id:"spark", en:"A Spark in the Supplies", de:"Ein Funke im Proviant", art:"Szenario · Tier 1", buch:"sl-scenarios", bild:"start/scen-a-spark-in-the-supplies", p:6, bis:8},
      {id:"hogheist", en:"The Great Herdazian Hog Heist", de:"Der große herdazianische Schweineraub", art:"Szenario · Tier 2", buch:"sl-scenarios", bild:"start/scen-great-herdazian-hog-heist", p:9, bis:11},
      {id:"reverent", en:"Reverent Light", de:"Ehrfürchtiges Licht", art:"Szenario · Tier 2", buch:"sl-scenarios", bild:"start/scen-reverent-light", p:12, bis:14},
      {id:"masterpiece", en:"The Stolen Masterpiece", de:"Das gestohlene Meisterwerk", art:"Szenario · Tier 2", buch:"sl-scenarios", bild:"start/scen-stolen-masterpiece", p:15, bis:17},
      {id:"dark", en:"Found in the Dark", de:"Im Dunkeln gefunden", art:"Szenario · Tier 2", buch:"sl-scenarios", bild:"start/scen-found-in-the-dark", p:18, bis:20},
      {id:"backdead", en:"Back from the Dead", de:"Zurück von den Toten", art:"Szenario · Tier 3", buch:"sl-scenarios", bild:"start/scen-back-from-the-dead", p:21, bis:23},
      {id:"redemption", en:"The Cost of Redemption", de:"Der Preis der Erlösung", art:"Szenario · Tier 3", buch:"sl-scenarios", bild:"start/scen-cost-of-redemption", p:24, bis:26}
    ]
  },
  mb: {
    name:"Mistborn", welt:"Scadrial",
    bereiche:[
      {id:"welt", t:"Welt", bild:"start/mb-welt", unter:[
        ["scadrial","Scadrial","The World","mb-world-guide",3,[
          ["Einführung","Introduction",3],["Ären Scadrials","Eras of Scadrial",7],["Völker und Nebel","Cultures and Mists",8],["Metallkünste","Metallic Arts",9],
          ["Vor dem Reich","Before the Empire",20],["Die Welt des Obersten Herrschers","The Lord Ruler’s World",20,"",1],["Harmonys Welt","Harmony’s World",27,"",2],["Wissenschaft und Technik","Science and Technology",29]]],
        ["regionen","Regionen und Kulturen","Regions and Cultures","mb-world-guide",33,[
          ["Völker Scadrials","People of Scadrial",33],["Länder in Ära 1","Lands of Scadrial in Era 1",36,"",1],["Zentrale Dominanz","Central Dominance",40,"",1],["Östliche Dominanz","Eastern Dominance",45,"",1],
          ["Nördliche Dominanz","Northern Dominance",47,"",1],["Südliche Dominanz","Southern Dominance",49,"",1],["Westliche Dominanz","Western Dominance",50,"",1],["Äußere Dominanzen","Outer Dominances",52,"",1],
          ["Terris-Dominanz","Terris Dominance",54,"",1],["Länder in Ära 2","Lands of Scadrial in Era 2",57,"",2],["Elendel-Becken","Elendel Basin",60,"",2],["Terris-Enklaven","Terris Enclaves",67,"",2],
          ["Die Roughs","The Roughs",70,"",2],["Südliches Scadrial","Southern Scadrial",74,"",2]]],
        ["kosmologie","Kosmologie und Religion","Cosmology and Religion","sl-world-guide",81,[
          ["Adonalsium","Adonalsium",81],["Das rosharische System","Rosharan System",82],["Andere Welten","Other Worlds",84],["Roshars drei Shards","Roshar’s Three Shards",86],
          ["Herolde","Heralds",90],["Die Unmade","The Unmade",95],["Große Religionen","Major Religions",98]]],
        ["geschichte","Geschichte","History of Roshar","sl-world-guide",105,[
          ["Umfang der Geschichte","Scope of History",105],["Vorgeschichte","Prehistory",106],["Heroldsepochen","Heraldic Epochs",108],["Falsche Verwüstung","False Desolation",110],
          ["Zeitalter der Einsamkeit","Era of Solitude",112],["Wahre Verwüstung","True Desolation",116]]],
        ["schauplaetze","Schauplätze","Points of Interest","sl-world-guide",149,[
          ["Besetztes Alethkar","Occupied Alethkar",150],["Rall Elorim","Rall Elorim",154],["Zerbrochene Ebenen","Shattered Plains",158],["Urithiru","Urithiru",161],["Kriegslager","Warcamps",164]]],
        ["shadesmar","Shadesmar","Shadesmar","sl-world-guide",169,[
          ["Geografie","Geography",169],["Spren in Shadesmar","Shadesmar Spren",173],["Reisen nach Shadesmar","Traveling to Shadesmar",175],
          ["Abenteuer in Shadesmar","Adventuring in Shadesmar",177],["Szenen in Shadesmar","Shadesmar Scenes",179]]],
        ["aussprache","Aussprache","Pronunciation Guide","sl-world-guide",268],
        ["karte","Karte","Map of Roshar","sl-welcome",12]
      ]},
      {id:"figuren", t:"Figuren", bild:"start/sl-figuren", unter:[
        ["verbuendete","Verbündete","Allies","sl-world-guide",123,[
          ["Koalition der Monarchen","Coalition of Monarchs",124],["Jasnah","Jasnah",126],["Kaladin und Brücke Vier","Kaladin and Bridge Four",128],["Shallan","Shallan",130],
          ["Szeth","Szeth",131],["Renarin","Renarin",132],["Lift","Lift",133],["Venli","Venli",134],["Navani","Navani",135]]],
        ["organisationen","Organisationen","Organizations","sl-world-guide",136,[
          ["Odiums Streitkräfte","Odium’s Forces",136],["Das Diagramm","The Diagram",139],["Ghostbloods","Ghostbloods",140],["Himmelsbrecher","Skybreakers",143],
          ["Söhne der Ehre","Sons of Honor",145],["Weltensänger","Worldsingers",146]]]
      ]},
      {id:"charaktere", t:"Charaktere", bild:"start/sl-charaktere", unter:[
        ["erschaffung","Erschaffung","Character Creation","sl-handbook",15,[
          ["Vor der Charaktererschaffung","Before Character Creation",15],["Schritte der Erschaffung","Character Creation Steps",15],["Aufstieg","Character Advancement",24]]],
        ["herkunft","Herkunft","Origins","sl-handbook",29,[
          ["Deine Herkunft","Considering Your Origins",29],["Abstammung","Ancestry",30],["Kultur","Culture",38]]],
        ["werte","Werte","Character Statistics","sl-handbook",47,[
          ["Über deine Werte","About Your Statistics",47],["Attribute","Attributes",48],["Defenses und Deflect","Defenses · Deflect",51],["Expertisen","Expertises",51],
          ["Health, Focus und Investiture","Health, Focus, and Investiture",54],["Sinne","Senses",54],["Skills","Skills",55]]],
        ["pfade","Heroische Pfade","Heroic Paths","sl-handbook",69,[
          ["Pfade und Talente","Using Paths and Talents",69],["Agent","Agent",74],["Envoy","Envoy",82],["Hunter","Hunter",90],["Leader","Leader",98],["Scholar","Scholar",106],["Warrior","Warrior",114]]],
        ["radianten","Radiantenpfade","Radiant Paths","sl-handbook",123,[
          ["Staubbringer","Dustbringer",132,"start/banner-staubbringer"],["Kantentänzer","Edgedancer",140,"start/banner-kantentaenzer"],["Elsrufer","Elsecaller",148,"start/banner-elsrufer"],
          ["Lichtweber","Lightweaver",156,"start/banner-lichtweber"],["Himmelsbrecher","Skybreaker",164,"start/banner-himmelsbrecher"],["Steinwächter","Stoneward",172,"start/banner-steinwaechter"],
          ["Wahrheitswächter","Truthwatcher",180,"start/banner-wahrheitsbeobachter"],["Willensformer","Willshaper",190,"start/banner-willensformer"],["Windläufer","Windrunner",198,"start/banner-windlaeufer"],
          ["Bindeschmiede","Bondsmith",206,"start/banner-bindeschmiede"]], "banner"],
        ["wogen","Wogen","Surges","sl-handbook",209,[
          ["Abrasion","Abrasion",212],["Adhesion","Adhesion",215],["Cohesion","Cohesion",217],["Division","Division",220],["Gravitation","Gravitation",223],
          ["Illumination","Illumination",226],["Progression","Progression",229],["Tension","Tension",231],["Transformation","Transformation",234],["Transportation","Transportation",237]]],
        ["gegenstaende","Gegenstände und Fabriale","Items","sl-handbook",241,[
          ["Sphären","Spheres",242],["Startausrüstung","Starting Kits",243],["Waffen","Weapons",243],["Rüstungen","Armor",252],["Ausrüstung","Equipment",256],
          ["Reisen","Travel",261],["Fabriale","Fabrials",262],["Handwerk","Crafting",265]]],
        ["ziele","Ziele und Belohnungen","Goals and Rewards","sl-handbook",275,[
          ["Purpose und Obstacle","Purpose and Obstacle",275],["Ziele","Goals",276],["Belohnungen","Rewards",279],["Arten von Belohnungen","Reward Categories",280]]],
        ["tiere","Tiergefährten","Animal Companions","sl-handbook",368],
        ["bogen","Charakterbogen","Character Sheet","sl-handbook",386]
      ]},
      {id:"regeln", t:"Regeln", bild:"start/sl-regeln", unter:[
        ["grundlagen","Grundlagen","Introduction","sl-handbook",1,[
          ["Das Cosmere RPG","The Cosmere RPG",1],["Was ist ein Rollenspiel?","What Is a Roleplaying Game?",5],["Die Würfel","Using Cosmere RPG Dice",7],
          ["Aktionen und Reaktionen","Actions and Reactions",10],["Spielkonventionen","Game Conventions",11],["Spielbeispiel","Example of Play",12]]],
        ["abenteuern","Abenteuern","Adventuring","sl-handbook",287,[
          ["Rollenspiel","Roleplaying",287],["Zeit","Time",288],["Szenen","Scenes",289],["Ereignisse","Events",290],["Downtime","Downtime",291],
          ["Nahrung und Wasser","Food and Water",295],["Schaden, Verletzung und Tod","Damage, Injury, and Death",295],["Rast","Resting",299]]],
        ["kampf","Kampf","Combat","sl-handbook",301,[
          ["Ablauf des Kampfs","Order of Combat",301],["Aktionen und Reaktionen","Actions and Reactions",302],["Angreifen","Attacking",305],["Ziele und Reichweite","Targeting and Range",307],
          ["Bewegung und Position","Movement and Positioning",309],["Variante: Raster","Variant: Using a Grid",311],["Opportunities und Complications","Opportunities and Complications in Combat",313],["Berittener Kampf","Mounted Combat",313]]],
        ["gespraeche","Gespräche","Conversations","sl-handbook",315,[
          ["Die Szene aufbauen","Setting the Scene",315],["Ablauf","Order of Conversations",315],["Focus in Gesprächen","Focus in Conversations",317],["Arten von Gesprächen","Conversation Types",318],["Beispiel","Example Conversation",321]]],
        ["endeavors","Endeavors","Endeavors","sl-handbook",323,[
          ["Die Szene aufbauen","Setting the Scene",323],["Ablauf","Order of Endeavors",324],["Entdeckung","Discovery Endeavors",326],["Erkundung","Exploration Endeavors",329],
          ["Mission","Mission Endeavors",330],["Verfolgung","Pursuit Endeavors",332],["Beispiel","Example Endeavor",334]]],
        ["zustaende","Zustände","Conditions","sl-handbook",293]
      ]},
      {id:"spielleitung", t:"Spielleitung", bild:"start/sl-spielleitung", unter:[
        ["spielleiten","Spielleiten","Gamemastering","sl-handbook",337,[
          ["Erste Schritte","Getting Started",337],["Proben verlangen","Calling for Skill Tests",338],["Der Plot Die","Using the Plot Die",338],["Opportunities und Complications","Using Opportunities and Complications",340],
          ["Erzählerische Vor- und Nachteile","Narrative Advantages and Disadvantages",342],["Aufbau einer Spielsitzung","Structuring a Game Session",342],["Gegner einsetzen","Using Adversaries",342],
          ["Kampfszenen bauen","Building Combat Scenes",347],["Abenteuer","Adventures",350],["Kanon und Kontinuität","Canon and Continuity",358],["Der nächste Schritt","The Next Step",366]]],
        ["gegner","Gegner und Bestiarium","Adversaries and Bestiary","sl-world-guide",183,[
          ["Gegner einsetzen","Using Adversaries",183],["Wo man Gegnern begegnet","Where to Encounter Adversaries",184],["Werteblöcke lesen","Reading Stat Blocks",185],["Ardent","Ardent",187],["Assassine","Assassin",188],["Axehound","Axehound",189],["Bandit","Bandit",190],["Brightlord","Brightlord",191],
          ["Chasmfiend","Chasmfiend",192],["Chull","Chull",194],["Bürger","Citizen",195],["Cremlingschwarm","Cremling Swarm",197],["Kriminelle","Criminal",198],["Dustbringer","Dustbringer",200],["Die Fused","The Fused",204],["Altered One","Altered One",204],["Deepest One","Deepest One",206],["Devastating One","Devastating One",208],["Flowing One","Flowing One",210],["Focused One","Focused One",212],["Heavenly One","Heavenly One",214],["Husked One","Husked One",216],["Magnified One","Magnified One",218],["Masked One","Masked One",220],["Ghostblood","Ghostblood",222],["Wache","Guard",224],["Khornak","Khornak",225],["Larkin","Larkin",226],["Midnight Essence","Midnight Essence",228],["Regal","Regal",230],["Ryshadium","Ryshadium",234],["Diener von Yelig-Nar","Servant of Yelig-Nar",236],["Spren des Shadesmar","Shadesmar Spren",238],["Shardbearer","Shardbearer",240],["Shellmite","Shellmite",243],["Singer","Singer",244],["Skybreaker","Skybreaker",246],["Sleepless","Sleepless (Aimian)",250],["Soldat","Soldier",252],["Soulcaster-Gelehrter","Soulcaster Savant",256],["Squire","Squire",258],["Thunderclast","Thunderclast",260],["Whitespine","Whitespine",262],["Yu-nerig","Yu-nerig",264]]],
        ["massenkampf","Massenkämpfe","Mass Warfare","sl-handbook",351],
        ["kampagnen","Kampagnen","Structuring a Campaign","sl-handbook",355,[
          ["Eine Kampagne aufbauen","Structuring a Campaign",355],["Aufstieg vergeben","Awarding Advancement",355],["Start auf höherer Stufe","Starting at Higher Levels",357]]],
        ["sicherheit","Sicherheit","Safety Guide","sl-handbook",360]
      ]}
    ],
    abenteuer:[
      {id:"firststep", en:"The First Step", de:"Der erste Schritt", art:"Session Zero", buch:"sl-first-step", bild:"start/sl-firststep", teile:[
        ["Einführung","Introduction",4],["Teil 1 · Alethischer Hinterhalt","Part 1: Alethi Ambush",8],["Teil 2 · Eine Nacht in der Schlucht","Part 2: A Night in the Ravine",24],
        ["Teil 3 · Der Fremde","Part 3: The Stranger",30],["Anhänge","Appendices",38],["Tracking-Bogen","Tracking Sheet",42]]},
      {id:"stonewalkers", en:"Stonewalkers", de:"Steinwanderer", art:"Kampagne · 7 Kapitel", buch:"sl-stonewalkers", bild:"start/sl-stonewalkers", teile:[
        ["Einführung","Introduction",1],["Kapitel 1 · Ehre jenseits des Sturms","Chapter 1: Honor Beyond the Storm",18],["Kapitel 2 · Der Pfad der Weinenden","Chapter 2: Weeper’s Trail",35],
        ["Kapitel 3 · Die schwelende Stadt","Chapter 3: The City That Smolders",57],["Kapitel 4 · Ins Tal","Chapter 4: Into the Valley",77],
        ["Kapitel 5 · Der Krieg der Achtzig","Chapter 5: The Eighty’s War",93],["Kapitel 6 · Am Abgrund des Wandels","Chapter 6: Precipice of Change",105],
        ["Kapitel 7 · Was war und was sein könnte","Chapter 7: What Was and What Could Be",117],["Anhang A · Gegner","Appendix A: Adversaries",132],["Anhang B · Gegenstände","Appendix B: Items",167]]},
      {id:"spark", en:"A Spark in the Supplies", de:"Ein Funke im Proviant", art:"Szenario · Tier 1", buch:"sl-scenarios", bild:"start/scen-a-spark-in-the-supplies", p:6, bis:8},
      {id:"hogheist", en:"The Great Herdazian Hog Heist", de:"Der große herdazianische Schweineraub", art:"Szenario · Tier 2", buch:"sl-scenarios", bild:"start/scen-great-herdazian-hog-heist", p:9, bis:11},
      {id:"reverent", en:"Reverent Light", de:"Ehrfürchtiges Licht", art:"Szenario · Tier 2", buch:"sl-scenarios", bild:"start/scen-reverent-light", p:12, bis:14},
      {id:"masterpiece", en:"The Stolen Masterpiece", de:"Das gestohlene Meisterwerk", art:"Szenario · Tier 2", buch:"sl-scenarios", bild:"start/scen-stolen-masterpiece", p:15, bis:17},
      {id:"dark", en:"Found in the Dark", de:"Im Dunkeln gefunden", art:"Szenario · Tier 2", buch:"sl-scenarios", bild:"start/scen-found-in-the-dark", p:18, bis:20},
      {id:"backdead", en:"Back from the Dead", de:"Zurück von den Toten", art:"Szenario · Tier 3", buch:"sl-scenarios", bild:"start/scen-back-from-the-dead", p:21, bis:23},
      {id:"redemption", en:"The Cost of Redemption", de:"Der Preis der Erlösung", art:"Szenario · Tier 3", buch:"sl-scenarios", bild:"start/scen-cost-of-redemption", p:24, bis:26}
    ]
  },
  mb: {
    name:"Mistborn", welt:"Scadrial",
    bereiche:[
      {id:"welt", t:"Welt", bild:"start/mb-welt", unter:[
        ["scadrial","Scadrial","The World","mb-world-guide",3,[
          ["Einführung","Introduction",3],["Ären Scadrials","Eras of Scadrial",7],["Völker und Nebel","Cultures and Mists",8],["Metallkünste","Metallic Arts",9],
          ["Vor dem Reich","Before the Empire",20],["Die Welt des Obersten Herrschers","The Lord Ruler’s World",20,"",1],["Harmonys Welt","Harmony’s World",27,"",2],["Wissenschaft und Technik","Science and Technology",29]]],
        ["regionen","Regionen und Kulturen","Regions and Cultures","mb-world-guide",33,[
          ["Völker Scadrials","People of Scadrial",33],["Länder in Ära 1","Lands of Scadrial in Era 1",36,"",1],["Zentrale Dominanz","Central Dominance",40,"",1],["Östliche Dominanz","Eastern Dominance",45,"",1],
          ["Nördliche Dominanz","Northern Dominance",47,"",1],["Südliche Dominanz","Southern Dominance",49,"",1],["Westliche Dominanz","Western Dominance",50,"",1],["Äußere Dominanzen","Outer Dominances",52,"",1],
          ["Terris-Dominanz","Terris Dominance",54,"",1],["Länder in Ära 2","Lands of Scadrial in Era 2",57,"",2],["Elendel-Becken","Elendel Basin",60,"",2],["Terris-Enklaven","Terris Enclaves",67,"",2],
          ["Die Roughs","The Roughs",70,"",2],["Südliches Scadrial","Southern Scadrial",74,"",2]]],
        ["kosmologie","Kosmologie und Religion","Cosmology and Religion","mb-world-guide",77,[
          ["Adonalsium","Adonalsium",77],["Das scadrianische System","Scadrian System",78],["Andere Welten","Other Worlds",80],["Scadrials Splitter","Scadrial’s Shards",82],
          ["Der Oberste Herrscher","The Lord Ruler",88,"",1],["Stahlinquisitoren","Steel Inquisitors",90,"",1],["Große Religionen","Major Religions",92]]],
        ["geschichte","Geschichte","History of Scadrial","mb-world-guide",99,[
          ["Falsche Geschichte","False History",99],["Klassisches Scadrial","Classical Scadrial",99],["Ära 1: Die Welt der Asche","Era 1: The World of Ash",102,"",1],["Ära 2: Nach der Katakendre","Era 2: After the Catacendre",109,"",2]]],
        ["schauplaetze1","Schauplätze Ära 1","Points of Interest in Era 1","mb-world-guide",155,[
          ["Halbmond-Ödland","Crescent Wastelands",158,"",1],["Luthadel","Luthadel",162,"",1],["Gruben von Hathsin","Pits of Hathsin",170,"",1],["Terris-Dominanz","Terris Dominance",174,"",1]]],
        ["schauplaetze2","Schauplätze Ära 2","Points of Interest in Era 2","mb-world-guide",181,[
          ["Bilming","Bilming",184,"",2],["Conrad-Delta","Conrad Delta",189,"",2],["Elendel","Elendel",192,"",2],["Neu-Seran","New Seran",201,"",2],["Die nördlichen Roughs","The Northern Roughs",207,"",2]]],
        ["karte","Karte","Maps","mb-world-guide",36]
      ]},
      {id:"figuren", t:"Figuren", bild:"start/mb-figuren", unter:[
        ["aera1","Ära 1","Allies and Organizations · Era 1","mb-world-guide",115,[
          ["Elend Venture","Elend Venture",116],["Haus Cett","House Cett: Ashweather and Allrianne",118],["Haus Venture","House Venture: Straff and Zane",120],["Kelsier und seine Bande","Kelsier and His Crew",122],
          ["Die Kandra","The Kandra",125],["Marsh","Marsh",126],["Quellion","Quellion",127],["Sazed","Sazed",128],["Stahlministerium","Steel Ministry",129],["Tindwyl","Tindwyl",132],["Vin","Vin",133],["Yomen","Yomen",135]]],
        ["aera2","Ära 2","Allies and Organizations · Era 2","mb-world-guide",136,[
          ["Elendel-Konstablerei","Elendel Constabulary",136],["Ghostbloods","Ghostbloods",138],["Die Malwish","The Malwish",140],["Marasi Colms","Marasi Colms",141],["MeLaan","MeLaan",143],
          ["Ranette","Ranette",144],["ReLuur","ReLuur",145],["Das Set","The Set",146],["Steris Ladrian","Steris Ladrian",149],["Waxillium Ladrian","Waxillium Ladrian",151],["Wayne","Wayne",152]]]
      ]},
      {id:"charaktere", t:"Charaktere", bild:"start/mb-charaktere", unter:[
        ["erschaffung","Erschaffung","Character Creation","mb-handbook",17,[
          ["Schritte der Erschaffung","Character Creation Steps",17],["Aufstieg","Character Advancement",27]]],
        ["herkunft","Herkunft","Origins","mb-handbook",31,[
          ["Deine Herkunft","Considering Your Origins",31],["Abstammung","Ancestry",32],["Kultur","Culture",40]]],
        ["werte","Werte","Character Statistics","mb-handbook",49,[
          ["Über deine Werte","About Your Statistics",49],["Attribute","Attributes",50],["Defenses und Deflect","Defenses · Deflect",53],["Expertisen","Expertises",54],
          ["Health, Focus und Investiture","Health, Focus, and Investiture",56],["Sinne","Senses",57],["Skills","Skills",59]]],
        ["pfade","Heroische Pfade","Heroic Paths","mb-handbook",73,[
          ["Pfade und Talente","Using Paths and Talents",73],["Agent","Agent",78],["Envoy","Envoy",86],["Hunter","Hunter",94],["Leader","Leader",102],["Scholar","Scholar",110],["Warrior","Warrior",118]]],
        ["metallgeborene","Metallgeborene","Metalborn Paths","mb-handbook",127,[
          ["Metallgeborenen-Pfade","Using Metalborn Paths",127],["Misting","Misting",134],["Nebelgeborene","Mistborn",138],["Feruchemist","Feruchemist",144],["Ferring","Ferring",148],["Twinborn","Twinborn",152]]],
        ["metallkuenste","Metallkünste","Metallic Arts","mb-handbook",161,[
          ["Aluminium","Aluminum",172,"start/metall-aluminum"],["Atium","Atium",173,"start/metall-atium"],["Bendalloy","Bendalloy",176,"start/metall-bendalloy"],["Messing","Brass",179,"start/metall-brass"],
          ["Bronze","Bronze",182,"start/metall-bronze"],["Cadmium","Cadmium",185,"start/metall-cadmium"],["Chrom","Chromium",188,"start/metall-chromium"],["Kupfer","Copper",190,"start/metall-copper"],
          ["Duralumin","Duralumin",192,"start/metall-duralumin"],["Elektrum","Electrum",194,"start/metall-electrum"],["Gold","Gold",196,"start/metall-gold"],["Eisen","Iron",198,"start/metall-iron"],
          ["Nicrosil","Nicrosil",201,"start/metall-nicrosil"],["Weißblech","Pewter",203,"start/metall-pewter"],["Stahl","Steel",205,"start/metall-steel"],["Zinn","Tin",208,"start/metall-tin"],
          ["Zink","Zinc",210,"start/metall-zinc"],["Hämalurgie","Hemalurgy",251,"start/haemalurgie"]], "metall"],
        ["gegenstaende","Gegenstände","Items","mb-handbook",253,[
          ["Währung","Currency",254],["Startausrüstung","Starting Kits",254],["Waffen","Weapons",255],["Rüstungen","Armor",264],["Metallphiolen","Metal Vials",267],
          ["Ausrüstung","Equipment",267],["Reisen","Travel",272],["Handwerk","Crafting",273]]],
        ["ziele","Ziele und Belohnungen","Goals and Rewards","mb-handbook",281,[
          ["Purpose und Obstacle","Purpose and Obstacle",281],["Ziele","Goals",283],["Belohnungen","Rewards",285],["Gefährten","Companions",286],["Hämalurgische Stacheln","Hemalurgic Spikes",288],
          ["Seltene Schöpfungen","Rare Creations",292],["Seltene Metalle","Rare Metals",295],["Gönner","Patrons",296],["Organisationen","Organizations",297],["Verstecke","Hideouts",300]]],
        ["tiere","Tiergefährten","Animal Companions","mb-handbook",384,[
          ["Tiergefährten nutzen","Using Animal Companions",384],["Gefährten der Tiers 1 und 2","Animal Companion Stat Blocks",384],["Stat Blocks anpassen","Customizing Stat Blocks",387]]],
        ["bogen","Charakterbögen","Character Sheets","mb-handbook",402]
      ]},
      {id:"regeln", t:"Regeln", bild:"start/mb-regeln", unter:[
        ["grundlagen","Grundlagen","Introduction","mb-handbook",3,[
          ["Willkommen auf Scadrial","Welcome to Scadrial",5],["Was ist ein Rollenspiel?","What Is a Roleplaying Game?",7],["Die Würfel","Using Cosmere RPG Dice",9],
          ["Spielkonventionen","Game Conventions",13],["Spielbeispiel","Example of Play",14]]],
        ["abenteuern","Abenteuern","Adventuring","mb-handbook",303,[
          ["Rollenspiel","Roleplaying",303],["Zeit","Time",304],["Szenen","Scenes",305],["Ereignisse","Events",305],["Rast","Resting",306],["Downtime","Downtime",307],
          ["Nahrung und Wasser","Food and Water",312],["Schaden, Verletzung und Tod","Damage, Injury, and Death",312]]],
        ["kampf","Kampf","Combat","mb-handbook",317,[
          ["Ablauf des Kampfs","Order of Combat",317],["Aktionen und Reaktionen","Actions and Reactions",318],["Angreifen","Attacking",321],["Ziele und Reichweite","Targeting and Range",323],
          ["Bewegung und Position","Movement and Positioning",325],["Variante: Raster","Variant: Using a Grid",327],["Berittener Kampf","Mounted Combat",329]]],
        ["gespraeche","Gespräche","Conversations","mb-handbook",331,[
          ["Die Szene aufbauen","Setting the Scene",331],["Ablauf","Order of Conversations",331],["Focus in Gesprächen","Focus in Conversations",333],["Arten von Gesprächen","Conversation Types",335],["Beispiel","Example Conversation",337]]],
        ["endeavors","Endeavors","Endeavors","mb-handbook",339,[
          ["Die Szene aufbauen","Setting the Scene",339],["Ablauf","Order of Endeavors",340],["Entdeckung","Discovery Endeavors",342],["Erkundung","Exploration Endeavors",345],
          ["Mission","Mission Endeavors",346],["Verfolgung","Pursuit Endeavors",348],["Beispiel","Example Endeavor",350]]],
        ["zustaende","Zustände","Conditions","mb-handbook",310]
      ]},
      {id:"spielleitung", t:"Spielleitung", bild:"start/mb-spielleitung", unter:[
        ["spielleiten","Spielleiten","Gamemastering","mb-handbook",353,[
          ["Erste Schritte","Getting Started",353],["Proben verlangen","Calling for Skill Tests",354],["Der Plot Die","Using the Plot Die",355],["Opportunities und Complications","Using Opportunities and Complications",357],
          ["Aufbau einer Spielsitzung","Structuring a Game Session",358],["Gegner einsetzen","Using Adversaries",359],["Kampfszenen bauen","Building Combat Scenes",363],["Abwechslung im Kampf","Adding Variety to Combat Scenes",366],
          ["Abenteuer","Adventures",367],["Kanon und Kontinuität","Canon and Continuity",375],["Stil der Spielleitung","A Note on GM Style",377],["Ein weiteres Geheimnis","Another Secret",382]]],
        ["aeren","Die Ären nutzen","Using the Eras","mb-handbook",371,[
          ["Eine Ära wählen","Choosing an Era",371],["Era 1: Die Welt der Asche","Era 1: The World of Ash",372],["Era 2: Wandel und Revolution","Era 2: Change and Revolution",372],["Zwischen und jenseits der Ären","Between Eras",372],["Inhalte anderer Settings","Using Content From Other Settings",374]]],
        ["gegner","Gegner und Module","Adversaries","mb-world-guide",213],
        ["kampagnen","Kampagnen","Structuring a Campaign","mb-handbook",367,[
          ["Eine Kampagne aufbauen","Structuring a Campaign",367],["Aufstieg vergeben","Awarding Advancement",368],["Start auf höherer Stufe","Starting at Higher Levels",369]]],
        ["sicherheit","Sicherheit","Safety Guide","mb-handbook",377,[
          ["Session Zero","Session Zero",377],["Sicherheitswerkzeuge nutzen","Using Safety Tools",378],["Zu bedenkende Themen","Topics to Consider",379],["Ausgrenzung verantwortungsvoll einbinden","Including Marginalization Responsibly",381]]]
      ]}
    ],
    abenteuer:[
      {id:"legacy", en:"Mistborn: Legacy", de:"Vermächtnis", art:"Kampagne · 9 Kapitel", buch:"mb-legacy", bild:"start/mb-legacy-medaillon", teile:[
        ["Einführung","Introduction",2],["Charaktere erschaffen","Creating Characters",19],
        ["Kapitel 1 · Echos der Verlorenen","Chapter 1: Echoes of the Lost",26,"start/mb-legacy-k1",1],["Kapitel 2 · Hinter vergoldeten Masken","Chapter 2: Behind Gilded Masks",42,"start/mb-legacy-k2",1],
        ["Kapitel 3 · Die Vielen und die Wenigen","Chapter 3: The Many and the Few",58,"start/mb-legacy-k3",1],["Kapitel 4 · Das Gewölbe der Ewigkeit","Chapter 4: Eternity’s Vault",74,"start/mb-legacy-k4",1],
        ["Kapitel 5 · Motoren und Spionage","Chapter 5: Engines and Espionage",92,"start/mb-legacy-k5",2],["Kapitel 6 · Gier einer hungrigen Seele","Chapter 6: Desire of a Hungry Soul",111,"start/mb-legacy-k6",2],
        ["Kapitel 7 · Den Amboss schlagen","Chapter 7: Striking the Anvil",133,"start/mb-legacy-k7",2],["Kapitel 8 · Tödliche Mode","Chapter 8: Fatal Fashion",153,"start/mb-legacy-k8",2],
        ["Kapitel 9 · Alles endet in Luthadel","Chapter 9: All Ends in Luthadel",172,"start/mb-legacy-k9",2],
        ["Anhang A · Gegner","Appendix A: Adversaries",189],["Anhang B · Gegenstände","Appendix B: Items",240],["Anhang C · Ewigkeitsstachel","Appendix C: Eternity Spike",242],
        ["Anhang D · Handouts","Appendix D: Handouts",243],["Anhang E · Downtime","Appendix E: Downtime",256],["Anhang F · Die Wächter","Appendix F: The Guardians",262]]}
    ]
  }
};

/* Cosmere-weite Themen (klein unten auf der Cosmere-Startseite) */
var COS_THEMEN = [
  {id:"cosmere", t:"Der Cosmere", quellen:[["sl-world-guide",2,"About the Cosmere"],["mb-world-guide",5,"About the Cosmere"]]},
  {id:"ghostbloods", t:"Ghostbloods", quellen:[["sl-world-guide",140,"Ghostbloods"],["mb-world-guide",138,"Ghostbloods"]]},
  {id:"zwischen", t:"Zwischen den Welten", quellen:[["mb-handbook",374,"Using Content From Other Settings"]]}
];
