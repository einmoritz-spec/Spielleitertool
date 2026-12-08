COS.abs("sl", "wogen", [
  { id: "gravitation", ico: "wogen/gravitation", t: "Gravitation", p: 223, b: [
    "Die Woge Gravitation kann Richtung und Stärke der Schwerkraftanziehung eines Objekts verändern. Gravitation-Infusionen ziehen ein Objekt vorübergehend zu einem anderen Punkt statt zum Schwerpunkt des Planeten. Das nennt man ein Basic Lashing.",
    {t:"talent", ico:"wogen/gravitation", n:"Gravitation-Woge", akt:"A1", vor:"Attribut: Awareness · Strahlende Orden: {O:skybreakers} Himmelsbrecher, {O:windrunners} Windläufer", b:[
      "Für ein Basic Lashing gibst du 1 oder mehr Investitur aus, um einen Charakter oder ein Objekt in deiner Reichweite zu infundieren; du brauchst eine freie Hand und musst das Ziel berühren. Dein Ziel darf die Woge-Größe für deine Ränge in Gravitation nicht übersteigen (siehe die Tabelle „Woge-Skalierung“ zu Beginn dieses Kapitels).",
      "Die Infusion verbraucht jede Runde 1 Investitur, und für die Dauer ändert die Schwerkraft des Ziels ihre Richtung (wie unten unter „Einen Charakter zum Ziel nehmen“ und „Ein Objekt zum Ziel nehmen“ beschrieben). Diese Änderung nutzt deine Gravitationsrate, die bei 25 Fuß beginnt.",
      "Dein Ziel bewegt sich nicht schnell genug, um beim Aufprall Schaden zu verursachen. Ist ein Ziel jedoch in der Luft, wenn die Woge endet, fällt es und erleidet den üblichen Sturzschaden (siehe „Bewegung und Position“ in Kapitel 10).",
      "**Einen Charakter zum Ziel nehmen.** Du kannst einen willigen Charakter zum Ziel nehmen und ihm für die Dauer eine Flugrate in Höhe deiner Gravitationsrate geben. (Regeln zum Fliegen siehe „Bewegung und Position“ in Kapitel 10.) Alternativ kannst du dich unabhängig von deiner Größe selbst mit Gravitation infundieren, erhältst dieselbe Flugrate und gibst jede Runde 1 Investitur aus, um die Woge aufrechtzuerhalten. Zum Ziel nehmen eines unwilligen Charakters siehe „Gravitation auf andere“.",
      "**Ein Objekt zum Ziel nehmen.** Du kannst ein Objekt zum Ziel nehmen und eine neue Richtung für seine Schwerkraft festlegen. Zu Beginn jedes deiner Züge, nachdem die Infusion eine weitere Investitur verbraucht hat, bewegst du das Objekt in gerader Linie bis zu deiner Gravitationsrate weit.",
      "Du kannst diese Woge nicht auf Invested Objekte (wie Splitterrüstung) anwenden und nicht auf Objekte, die mit Sturmlicht infundiert sind (wie infundierte Sphären oder Objekte unter dem Effekt von Wogen)."
    ]},
    {t:"h", x:"Gravitation nutzen"},
    {t:"h4", x:"Gravitation auf andere"},
    "Ein Basic Lashing auf einen unwilligen Charakter ist schwierig. Mache dazu einen Gravitation-Test gegen die Physical-Verteidigung des Ziels. Bei Erfolg gibst du 1 Investitur aus, um das Ziel bis zu deiner Gravitationsrate weit in eine Richtung deiner Wahl zu bewegen.",
    "Bewegst du ein unwilliges Ziel so, wird es bis zum Beginn deines nächsten Zugs Restrained. Kommt das Ziel während dieser Bewegung in Reichweite eines Objekts oder einer Oberfläche, die mindestens eine Größe größer ist als es selbst, kann es versuchen, sich daran festzuhalten, indem es mit der Reaktion Avoid Danger einen Agility-Test gegen deine Gravitation macht (seine Condition Restrained gibt diesem Test keinen Nachteil). Gelingt ihm das, hält es an; solange es sich festhält, kannst du es mit dieser Infusion nicht weiterbewegen.",
    {t:"h4", x:"Knifflige Manöver"},
    "Wenn du fliegst oder etwas mit einem Basic Lashing bewegst, musst du normalerweise keinen Test machen. Versuchst du aber etwas besonders Gefährliches oder Kniffliges – etwa durch einen Großsturm zu fliegen oder ein Objekt durch eine schmale Lücke zu fädeln –, musst du für das Lashing einen Gravitation-Test bestehen (SG nach Ermessen der SL).",
    {t:"h", x:"Gravitation-Talente"},
    "Die folgenden Talente, hier in alphabetischer Reihenfolge, gehören zum Talentbaum Gravitation der Pfade Himmelsbrecher und Windläufer.",
    {t:"talent", n:"Aerial Squadron", akt:"PASSIV", vor:"Voraussetzung: Gravitation 3+; Talent Group Flight", fl:"Du hast deine Verbündeten für Luftkämpfe ausgebildet, sodass sie jederzeit gemeinsam fliegen können.", b:[
      "Du kannst Group Flight im Kampf nutzen."
    ]},
    {t:"talent", n:"Flying Ace", akt:"A1", vor:"Voraussetzung: Speak the First Ideal", fl:"Du bist ein Meister der Lüfte und führst deine Waffe geschickt im Flug.", b:[
      "Solange du ein Basic Lashing auf dir aufrechterhältst, fliegst du eine Strecke bis zu deiner Gravitationsrate. Einmal während dieser Bewegung kannst du 1 Focus ausgeben, um als Teil derselben Aktion einen Nahkampfwaffen-Angriff zu machen. Danach kannst du deine Bewegung fortsetzen.",
      "Außerdem steigt deine Gravitationsrate auf 40 Fuß, wenn du dieses Talent erwirbst."
    ]},
    {t:"talent", n:"Gravitational Slam", akt:"PASSIV", vor:"Voraussetzung: Speak the First Ideal", fl:"Deine Basic Lashings werden wuchtiger und beim Aufprall womöglich gefährlich.", b:[
      "Wenn du mit einem Basic Lashing eine unwillige Kreatur oder ein Objekt gegen eine feste Oberfläche bewegst, stoppt der Zusammenprall die Bewegung vorzeitig, und du kannst entscheiden, dass das gelashte Ziel für je 10 Fuß, die es in diesem Zug mit dem Lashing bewegt wurde, 1W4 Impact-Schaden erleidet. Hast du es zum Beispiel 25 Fuß bewegt, bevor es gegen eine Wand prallt, erleidet es 2W4 Impact-Schaden.",
      "Dein Ziel kann mit der Reaktion Avoid Danger einen Agility-Test gegen deine Gravitation machen und erleidet bei Erfolg nur halben Schaden.",
      "Die Größe dieser Schadenswürfel steigt mit deinen Rängen in Gravitation; bei 2 Rängen würfelst du 1W6 (statt 1W4) und so weiter."
    ]},
    {t:"talent", n:"Group Flight", akt:"PASSIV", vor:"Voraussetzung: Talent Stable Flight", fl:"Du kannst mehrere Verbündete zugleich mit Gravitation infundieren.", b:[
      "Wenn du außerhalb des Kampfs 1 oder mehr Investitur ausgibst, um dich oder einen willigen Charakter mit einem Basic Lashing zu infundieren, kannst du zusätzlich so viele weitere willige Charaktere infundieren, wie du Ränge in Gravitation hast. Jedes Ziel muss in deiner Reichweite sein. Diese Infusionen halten so lange wie die ursprüngliche Infusion und brauchen keine zusätzliche Investitur zum Erschaffen oder Aufrechterhalten."
    ]},
    {t:"talent", n:"Lashing Shot", akt:"A2", vor:"Voraussetzung: Talent Gravitational Slam", fl:"Du belegst ein Objekt mit mehreren Basic Lashings und schleuderst es mit vielfacher Schwerkraft.", b:[
      "Du berührst ein unbeaufsichtigtes Objekt einer Größe, die du mit deinen Rängen in Gravitation beeinflussen kannst, und schleuderst es auf ein Ziel in deiner Line of Effect. Dabei gibst du Investitur in Höhe der Entfernung zum Ziel geteilt durch deine Gravitationsrate (aufgerundet) aus.",
      "Mache einen Fern-Gravitation-Angriff gegen die Physical-Verteidigung des Ziels und würfle 2W4 Impact-Schaden. Die Größe dieser Schadenswürfel steigt mit deinen Rängen in Gravitation; bei 2 Rängen würfelst du 2W6 (statt 2W4) und so weiter."
    ]},
    {t:"talent", n:"Master of the Skies", akt:"PASSIV", vor:"Voraussetzung: Talent Group Flight oder Lashing Shot", fl:"Du infundierst dich so effizient mit Gravitation, dass es unbewusst geschieht und du endlos fliegen kannst.", b:[
      "Solange du 1 oder mehr Investitur hast, erhältst du die Vorteile einer Infusion mit Gravitation, ohne Investitur auszugeben."
    ]},
    {t:"talent", n:"Multiple Lashings", akt:"SPEZ", vor:"Voraussetzung: Talent Gravitational Slam", fl:"Du kannst einen Feind mit mehreren Basic Lashings belegen.", b:[
      "Nachdem dir ein Gravitation-Test gelungen ist, um einen unwilligen Charakter zu bewegen, kannst du ihn mit so viel Investitur infundieren, wie du Ränge in Gravitation hast (statt nur 1 Investitur). Dann hält der Effekt an, bis die Infusion endet (statt bis zum Beginn deines nächsten Zugs)."
    ]},
    {t:"talent", n:"Stable Flight", akt:"PASSIV", vor:"Voraussetzung: Talent Flying Ace", fl:"Du bist geübt darin, mitten im Flug Angriffe aus der Ferne zu starten.", b:[
      "Solange du ein Basic Lashing auf dir aufrechterhältst, erhalten deine Fernangriffe keinen Nachteil durch Fliegen oder andere Ursachen für instabilen Stand."
    ]},
    {t:"baum", n:"{W:gravitation} Talentbaum Gravitation", x:[
      ["A1","Flying Ace","Voraussetzung: Speak the First Ideal","Fliege bis zu deiner Gravitationsrate, die dauerhaft auf 40 Fuß steigt; für 1 Focus ein Nahkampfwaffen-Angriff während des Flugs."],
      ["PASSIV","Gravitational Slam","Voraussetzung: Speak the First Ideal","Lass ein Ziel mit einem Basic Lashing gegen eine feste Oberfläche prallen: 1W4 Impact-Schaden pro 10 Fuß; Avoid Danger halbiert."],
      ["PASSIV","Stable Flight","Voraussetzung: Flying Ace","Mit Basic Lashing auf dir erhalten deine Fernangriffe keinen Nachteil durch Fliegen oder instabilen Stand."],
      ["SPEZ","Multiple Lashings","Voraussetzung: Gravitational Slam","Bewegst du einen unwilligen Charakter, infundiere bis zu deinen Rängen in Gravitation Investitur, um den Effekt zu verlängern."],
      ["PASSIV","Group Flight","Voraussetzung: Stable Flight","Außerhalb des Kampfs infundierst du mit einem Basic Lashing zusätzliche Charaktere bis zu deinen Rängen in Gravitation ohne weitere Investitur."],
      ["A2","Lashing Shot","Voraussetzung: Gravitational Slam","Schleudere ein Objekt; Investitur = Entfernung ÷ Gravitationsrate. Fern-Gravitation-Angriff gegen Physical, 2W4 Impact-Schaden."],
      ["PASSIV","Aerial Squadron","Voraussetzung: Gravitation 3+; Group Flight","Du kannst Group Flight im Kampf nutzen."],
      ["PASSIV","Master of the Skies","Voraussetzung: Group Flight oder Lashing Shot","Solange du Investitur hast, bist du immer mit Gravitation infundiert."]
    ]}
  ]},
  { id: "illumination", ico: "wogen/illumination", t: "Illumination", p: 226, b: [
    "Die Woge Illumination kann überzeugende Illusionen erschaffen, sichtbare wie hörbare. Diese Fähigkeit ist gemeinhin als Lightweaving bekannt, obwohl sowohl Lichtweber als auch Wahrheitswächter diese Woge nutzen können.",
    {t:"talent", ico:"wogen/illumination", n:"Illumination-Woge", akt:"A1", vor:"Attribut: Presence · Strahlende Orden: {O:lightweavers} Lichtweber, {O:truthwatchers} Wahrheitswächter", b:[
      "Um eine Illusion zu weben (Lightweave), gibst du 1 oder mehr Investitur aus und infundierst sie in die leere Luft an einem Ort innerhalb deiner Sprengsel-Bindungs-Reichweite. Die Illusion darf die Woge-Größe für deine Ränge in Illumination nicht übersteigen (siehe die Tabelle „Woge-Skalierung“ zu Beginn dieses Kapitels).",
      "Lightweavings sind typischerweise dreidimensionale Hologramme, die einen Charakter, ein Objekt oder ein Phänomen darstellen, das du kennst. Die Illusion besteht aus Licht, samt Bewegung und begleitenden Geräuschen, die durch die Schwingungen deines gebundenen Sprengsel entstehen.",
      "**Einfache und komplexe Illusionen.** Zeigt die Illusion ein einfaches Objekt ohne Geräusche oder Bewegung, verbraucht die Infusion alle 10 Minuten 1 Investitur. Zeigt sie einen Charakter oder ein komplexeres Objekt, verbraucht sie stattdessen jede Runde 1 Investitur. Für die Dauer bleibt die Illusion bestehen, auch wenn du dich außer Reichweite bewegst. Eine komplexe Illusion kannst du bewegen und steuern, wie unter „Illusionen steuern“ beschrieben.",
      "**Dich selbst verkleiden.** Alternativ kannst du, solange du 1 oder mehr Investitur hast, mit Illumination eine illusorische Verkleidung auf dir erschaffen, ohne Investitur auszugeben. Diese Verkleidung hält, bis du sie als {FREI} beendest oder dir die Investitur ausgeht.",
      "**Charaktere täuschen.** Ist deine Illusion ein einfaches Objekt oder eine Verkleidung auf dir, überzeugt sie Charaktere automatisch, sofern sie keinen Grund zum Misstrauen haben. Erschaffst du eine komplexere Illusion (etwa die Verkleidung eines anderen Charakters), kann die SL einen Illumination-Test gegen die Cognitive-Verteidigung jedes Charakters verlangen, der die Illusion beiläufig beobachtet; bei Erfolg ist deine Illusion für ihn überzeugend.",
      "Ein Charakter kann sich entscheiden, mit Use a Skill deine Illusion genau zu prüfen, besonders wenn dir der obige Illumination-Test misslingt oder du oder deine Verbündeten bei einem zugehörigen Test eine Complication würfeln. Dann machst du einen Illumination-Test gegen seinen Perception-Test. Übertrifft sein Ergebnis deines, bemerkt er die Illusion (Effekte siehe „Illusionen entdecken“).",
      "Diese Tests zum Täuschen kannst du auch machen, wenn die Illusion gerade außerhalb deiner Sprengsel-Bindungs-Reichweite ist."
    ]},
    {t:"h", x:"Illumination nutzen"},
    {t:"h4", x:"Illusionen ersinnen"},
    "Lightweaving fällt am leichtesten, wenn du etwas nachbildest, das du gut kennst. Hast du ein ausgezeichnetes Gedächtnis oder greifst du auf eigenes Material zurück (etwa eine Skizze, ein Gemälde oder einen geschriebenen Text), kannst du vielleicht etwas weben, das dir nur wenige Male begegnet ist – deine Illumination-Tests zum Täuschen von Beobachtern erhalten dann aber wahrscheinlich einen Nachteil.",
    "Sehr schwierig ist es, etwas zu weben, das du nur auf Zeichnungen gesehen oder dir selbst ausgedacht hast. Wie schwierig, entscheidet deine SL; mögliche Hürden sind eine geringere Woge-Größe, zusätzliche Investitur-Kosten, Focus-Kosten, ein höherer SG oder ein Nachteil auf deinen W20-Wurf.",
    {t:"h4", x:"Illusionen steuern"},
    "Du kannst alle deine komplexen Illusionen innerhalb deiner Sprengsel-Bindungs-Reichweite steuern. Jede Illusion kann so tun, als interagiere sie mit ihrer Umgebung; du kannst zum Beispiel einen illusorischen Baum im Wind biegen oder ein illusorisches Kind versuchen lassen, einen Ball zu fangen (und ihn absichtlich verfehlen). Deine Illusion hat aber keine eigenen Sinne, also kannst du ihr keine Aufgaben geben, die Sinne oder Wissen erfordern, die du nicht hast.",
    "Eine Illusion kann sich in deinem Zug bis zu deiner Bewegungsrate auf eine für sie plausible Weise bewegen. Mit {FREI} kannst du eine oder mehrere Illusionen einfache, gedankenlose Aufgaben ausführen lassen, etwa über die Straße gehen oder einen Satz rufen. Mit {A1} kannst du einer Illusion eine Aufgabe geben, die deine volle Aufmerksamkeit verlangt, etwa ein überzeugendes Gespräch mit jemandem.",
    "Bewegst du dich außer Reichweite, können deine Illusionen nur noch die einfache, gedankenlose Aufgabe ausführen, die du ihnen zuletzt gegeben hast, etwa nachdenklich auf ein Bücherregal blicken.",
    {t:"h4", x:"Illusionen aufrechterhalten"},
    "Geht deinen Illusionen das Sturmlicht aus, kannst du sie nahtlos aufrechterhalten, indem du Investitur aus deinem eigenen Vorrat nachspeist. Mit {FREI} infundierst du 1 oder mehr Investitur in beliebige deiner Illusionen innerhalb deiner Sprengsel-Bindungs-Reichweite (für jede Illusion gesondert).",
    {t:"h4", x:"Illusionen entdecken"},
    "Ein misslungener Illumination-Test oder eine unglückliche Complication kann ein Ziel erkennen lassen, dass eine Illusion künstlich ist. Die Illusion selbst bleibt dann aber bestehen und kann unter den richtigen Umständen sogar weiterhin etwas verbergen. Webst du zum Beispiel einen Felsbrocken um dich herum, verrät ein gelungener Perception-Test einem Feind vielleicht, dass etwas nicht stimmt, aber er kann trotzdem nicht in den Felsbrocken hineinsehen. (Allerdings kannst auch du nicht durch deinen illusorischen Felsbrocken hinaussehen!)",
    "Tests sind nicht der einzige Weg, eine Illusion zu entdecken (oder Verdacht zu schöpfen). Entdeckt ein Charakter eine Illusion, kann er seine Verbündeten warnen, dass sie nicht echt ist. Und durchdringt ein physisches Objekt eine Illusion, erscheint an der Schnittstelle ein weißer Schleier, den ein mit Lightweaving vertrauter Charakter als verräterisches Zeichen erkennen kann. Solche Ereignisse können Lightweaving verraten, und jeder Charakter, der Grenzen oder Quelle einer Illusion ermitteln will, kann einen Deduction- oder Perception-Test gegen deine Illumination machen.",
    {t:"h", x:"Illumination-Talente"},
    "Die folgenden Talente, hier in alphabetischer Reihenfolge, gehören zum Talentbaum Illumination der Pfade Lichtweber und Wahrheitswächter.",
    {t:"talent", n:"Disorienting Flash", akt:"A2", vor:"Voraussetzung: Talent Distracting Illusion", fl:"Du erzeugst einen kurzen Ausbruch aus Licht und Klang, der die Sinne von Zielen in deiner Nähe angreift.", b:[
      "Gib 1 Investitur aus, um einen Lichtausbruch in einen Bereich in deiner Reichweite zu werfen, bis zu der Größe, die du mit deinen Rängen in Illumination erschaffen kannst. Mache einen Illumination-Test und vergleiche das Ergebnis mit der Cognitive-Verteidigung jedes Charakters in dem Bereich. Bist du gegen ein Ziel erfolgreich, wird es bis zum Ende seines nächsten Zugs Disoriented."
    ]},
    {t:"talent", n:"Distracting Illusion", akt:"A1", vor:"Voraussetzung: Speak the First Ideal", fl:"Du erschaffst eine bewegliche, illusorische Kopie von jemandem, um deine Feinde abzulenken.", b:[
      "Gib 1 Investitur aus, um ein illusorisches Duplikat zu weben – von dir oder einem Verbündeten, den du innerhalb deiner Sprengsel-Bindungs-Reichweite wahrnimmst. Die Illusion erscheint im Raum dieses Charakters und bewegt sich mit ihm. Angriffe gegen diesen Charakter erhalten einen Nachteil und können nicht streifen. Die Illusion endet, nachdem ein Angriff diesen Charakter verfehlt hat, oder am Ende der Szene."
    ]},
    {t:"talent", n:"Endless Illusions", akt:"PASSIV", vor:"Voraussetzung: Talent Multiplicative Lightweaving oder Spiritual Illumination", fl:"Du speist deine Illusionen so effizient, dass du sie unbegrenzt aufrechterhalten kannst.", b:[
      "Solange du 1 oder mehr Investitur hast, verbraucht keine deiner Illumination-Infusionen innerhalb deiner Sprengsel-Bindungs-Reichweite zu Beginn deines Zugs infundierte Investitur."
    ]},
    {t:"talent", n:"Lingering Lightweaving", akt:"SPEZ", vor:"Voraussetzung: Speak the First Ideal", fl:"Du infundierst Sphären mit deiner Illumination und erschaffst Illusionen, die bleiben, lange nachdem du fort bist.", b:[
      "Wenn du eine Illusion webst, kannst du ihre Investitur statt in die leere Luft in eine Sphäre oder einen ungefassten Edelstein innerhalb von 5 Fuß um die Illusion infundieren. Für die Dauer bewegt sich die Illusion mit dem Edelstein; ein Verbündeter könnte diesen Edelstein zum Beispiel bei sich tragen, um die Dauer einer illusorischen Verkleidung zu verlängern, die du für ihn erschaffen hast.",
      "Statt 1 Investitur pro Runde verbraucht die Infusion 1 Investitur pro so vielen Runden, wie du Ränge in Illumination hast; mit 3 Rängen in Illumination verbrauchen deine Infusionen in Sphären also nur alle 3 Runden Investitur."
    ]},
    {t:"talent", n:"Multiplicative Lightweaving", akt:"PASSIV", vor:"Voraussetzung: Talent Sturmlicht Reclamation", fl:"Du webst mühelos mehrere Illusionen zugleich.", b:[
      "Wenn du eine Illusion webst, kannst du zusätzlich so viele weitere Illusionen erschaffen, wie du Ränge in Illumination hast. Diese Infusionen halten so lange wie die ursprüngliche Infusion und brauchen keine zusätzliche Investitur zum Erschaffen oder Aufrechterhalten."
    ]},
    {t:"talent", n:"Painful Truth", akt:"A1", vor:"Voraussetzung: Talent Spiritual Illumination", fl:"Du erschaffst ein quälendes Bild dessen, wer ein Feind hätte sein können, wenn er einen besseren Weg gewählt hätte.", b:[
      "Gib 2 Investitur aus und mache einen Illumination-Test gegen die Spiritual-Verteidigung eines Ziels, das du innerhalb deiner Sprengsel-Bindungs-Reichweite wahrnimmst. Bei Erfolg taumelt es erschüttert und wird bis zum Ende seines nächsten Zugs Slowed.",
      "Zu Beginn seines nächsten Zugs muss das Ziel entweder Focus in Höhe deiner Ränge in Illumination ausgeben, um diesen Effekt als {FREI} zu beenden, oder sofort die Aktion Move nutzen, um sich so weit wie möglich von dir zu entfernen."
    ]},
    {t:"talent", n:"Spiritual Illumination", akt:"A1", vor:"Voraussetzung: Talent Disorienting Flash", fl:"Mit Lightweaving zeigst du deinen Verbündeten ermutigende Möglichkeiten dessen, wer sie werden könnten.", b:[
      "Gib 2 Investitur aus, um kurz eine Illusion nahe einem Verbündeten zu weben, den du innerhalb deiner Sprengsel-Bindungs-Reichweite wahrnimmst. Dieser Verbündete wird bis zum Ende seines nächsten Zugs Determined und Focused."
    ]},
    {t:"talent", n:"Sturmlicht Reclamation", akt:"FREI", vor:"Voraussetzung: Talent Distracting Illusion", fl:"Du kannst Sturmlicht aus aktiven Illusionen zurückgewinnen.", b:[
      "Nachdem deine Infusionen zu Beginn deines Zugs ihre infundierte Investitur verbraucht haben, kannst du beliebig viele dieser Infusionen in deiner Reichweite beenden und alle verbleibende Investitur zurückgewinnen, mit der sie infundiert waren."
    ]},
    {t:"baum", n:"{W:illumination} Talentbaum Illumination", x:[
      ["A1","Distracting Illusion","Voraussetzung: Speak the First Ideal","Gib 1 Investitur aus für eine Illusion von dir oder einem Verbündeten; bis ein Angriff verfehlt, erhalten Angriffe gegen das Ziel einen Nachteil und können nicht streifen."],
      ["SPEZ","Lingering Lightweaving","Voraussetzung: Speak the First Ideal","Infundiere eine Illusion in eine Sphäre; sie bewegt sich mit ihr und verbraucht 1 Investitur pro so vielen Runden, wie du Ränge in Illumination hast."],
      ["A2","Disorienting Flash","Voraussetzung: Distracting Illusion","Gib 1 Investitur aus für einen Lichtausbruch; teste Illumination gegen Cognitive jedes Charakters im Bereich, um ihn Disoriented zu machen."],
      ["FREI","Sturmlicht Reclamation","Voraussetzung: Distracting Illusion","Beende Illumination-Infusionen in Sprengsel-Bindungs-Reichweite und gewinne ihre restliche Investitur zurück."],
      ["A1","Spiritual Illumination","Voraussetzung: Disorienting Flash","Gib 2 Investitur aus, um einen Verbündeten Determined und Focused zu machen."],
      ["PASSIV","Multiplicative Lightweaving","Voraussetzung: Sturmlicht Reclamation","Webe zusätzliche Illusionen bis zu deinen Rängen in Illumination ohne weitere Investitur."],
      ["A1","Painful Truth","Voraussetzung: Spiritual Illumination","Gib 2 Investitur aus und teste Illumination gegen Spiritual; bei Erfolg ist das Ziel Slowed und muss im nächsten Zug fliehen oder Focus ausgeben."],
      ["PASSIV","Endless Illusions","Voraussetzung: Multiplicative Lightweaving oder Spiritual Illumination","Solange du Investitur hast, verbrauchen Illumination-Infusionen in Sprengsel-Bindungs-Reichweite keine Investitur."]
    ]}
  ]}
]);
