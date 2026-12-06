COS.abs("mb", "scadrial", [
  { id: "metallkuenste", t: "Metallkünste", p: 9, ico: "gal/mb-world-guide/ico-vin", b: [
    "Auf Scadrial wird Investitur mit drei Metallkünsten gelenkt: Allomantie, Ferochemie und Hämalurgie. Allomantie und Ferochemie werden vererbt und prägen viele Klassen- und Kulturgrenzen; wer eine dieser Gaben hat, gilt als Metallgeborener. Hämalurgie dagegen kann jeder ausüben, der Wissen und Material hat – doch nur wenige verstehen diese verbotene Kunst. Alle drei wirken mit sechzehn reinen Metallen und Legierungen sowie mit den seltenen Gottmetallen.",
    "Im Letzten Reich kennt man vier physische (Eisen, Stahl, Zinn, Weißblech) und vier mentale Metalle (Zink, Messing, Kupfer, Bronze). Zwei zeitliche (Gold, Elektrum) und zwei verstärkende Metalle (Aluminium, Duralumin) sind kaum bekannt; Metallurgen und Allomanten außerhalb des Stahlministeriums paaren Gold deshalb fälschlich mit dem Gottmetall Atium als „höhere Metalle“. Erst nach der Catacendre werden Cadmium, Bendalloy, Chrom und Nicrosil allgemein bekannt. Regeln zu Metallen und Metallkünsten stehen in Kapitel 6 des Mistborn Handbook.",
    {t:"h4", x:"Allomantie"},
    {t:"bild", src:"gal/mb-world-guide/full/s012-pursuer-01", r:"r k"},
    "Allomantie ist die Metallkunst Preservations. Meist verbrennt ein Allomant ein geschlucktes Metall und entfaltet die zugehörige Kraft; mit dem Segen Preservations oder Harmonys kann er auch direkt aus den Nebeln schöpfen. Im Letzten Reich entdecken Menschen mit adligem Erbe ihre Gabe oft erst nach schwerem Schmerz oder Trauma – dem *Zerbrechen* (Snapping). Nach der Catacendre zeigt sie sich um die Pubertät, ganz ohne Trauma.",
    {t:"dinge", sp:2, x:[
      {n:"Verbreitung", b:"Im Klassischen Scadrial ist Allomantie kaum bekannt. Gegen Ruins wachsenden Einfluss lässt Preservation über die Nebel neue Nebelinge zerbrechen – damals noch traumatischer als später –, und die Menschen halten das für bösartige Angriffe. Im Letzten Reich ist Allomantie unter Adligen weit häufiger; jeder Skaa-Allomant hat einen Adligen unter den nahen Vorfahren. Der Kanton der Inquisition jagt und tötet bekannte Skaa-Allomanten, sodass sie zu Gestalten aus Skaa-Märchen werden; echte Nebelgeborene sind unter Skaa fast unbekannt."},
      {n:"Einteilung", b:["**Kategorie:** physisch, mental, verstärkend oder zeitlich – dazu die rätselhaften Gottmetalle. Die Kategorie zeigt grob die Art der Wirkung.","**Extern oder intern:** Ein internes Metall wirkt auf den Allomanten selbst, ein externes auf die Welt um ihn. Die Legierung teilt meist die Einordnung ihres reinen Metalls.","**Ziehen oder Stoßen:** Reine Metalle gelten als *ziehend*, ihre Legierungen als *stoßend* – ursprünglich Begriffe für Eisen und Stahl, inzwischen für alle Metalle."]}
    ]},
    "Die Nebelgeborenen der Ära 1 nutzen alle ihnen verfügbaren Metalle, Nebelinge beider Ären nur eines. Die Tafel zeigt die sechzehn Metalle mit dem Namen ihrer Nebelinge:",
    {t:"metalle", x:[
      {h:"Physisch", m:[
        {img:"iron", n:"Eisen", k:"Lurcher (Eisenzieher)", tg:["extern","ziehend"], b:"Zieht nahes Metall zum Allomanten hin."},
        {img:"steel", n:"Stahl", k:"Coinshot (Münzwerfer)", tg:["extern","stoßend"], b:"Stößt nahes Metall vom Allomanten weg."},
        {img:"tin", n:"Zinn", k:"Tineye (Zinnauge)", tg:["intern","ziehend"], b:"Schärft die Sinne des Allomanten."},
        {img:"pewter", n:"Weißblech", k:"Pewterarm oder Thug (Schläger)", tg:["intern","stoßend"], b:"Steigert Kraft, Geschick und Ausdauer."}]},
      {h:"Mental", m:[
        {img:"zinc", n:"Zink", k:"Rioter (Aufwiegler)", tg:["extern","ziehend"], b:"Entfacht die Gefühle anderer."},
        {img:"brass", n:"Messing", k:"Soother (Besänftiger)", tg:["extern","stoßend"], b:"Dämpft die Gefühle anderer."},
        {img:"copper", n:"Kupfer", k:"Smoker oder Coppercloud (Raucher)", tg:["intern","ziehend"], b:"Verbirgt Allomantie in einem Umkreis und schützt vor Zink und Messing."},
        {img:"bronze", n:"Bronze", k:"Seeker (Sucher)", tg:["intern","stoßend"], b:"Spürt den Einsatz von Allomantie auf, mit Übung sogar die Art des Metalls."}]},
      {h:"Zeitlich", m:[
        {img:"cadmium", n:"Cadmium", k:"Pulser", tg:["extern","ziehend"], era:2, b:"Schafft eine Blase verlangsamter Zeit um den Allomanten."},
        {img:"bendalloy", n:"Bendalloy", k:"Slider", tg:["extern","stoßend"], era:2, b:"Schafft eine Blase beschleunigter Zeit um den Allomanten."},
        {img:"gold", n:"Gold", k:"Augur", tg:["intern","ziehend"], b:"Zeigt Schatten dessen, wer der Allomant mit anderen Entscheidungen hätte sein können. Das Stahlministerium verschweigt Goldnebelinge fast die ganze Ära 1."},
        {img:"electrum", n:"Elektrum", k:"Oracle", tg:["intern","stoßend"], b:"Zeigt Schatten dessen, was der Allomant gleich tun könnte. Lange vom Ministerium unterdrückt."}]},
      {h:"Verstär\u00adkend", m:[
        {img:"chromium", n:"Chrom", k:"Leecher", tg:["extern","ziehend"], era:2, b:"Leert die allomantischen Reserven eines berührten Ziels."},
        {img:"nicrosil", n:"Nicrosil", k:"Nicroburst", tg:["extern","stoßend"], era:2, b:"Entlädt die Reserven eines berührten Ziels in einem explosiven Ausbruch."},
        {img:"aluminum", n:"Aluminium", k:"Aluminum Gnat", tg:["intern","ziehend"], b:"Leert alle eigenen allomantischen Reserven. Lange vom Ministerium unterdrückt."},
        {img:"duralumin", n:"Duralumin", k:"Duralumin Gnat", tg:["intern","stoßend"], b:"Entlädt die eigenen Reserven in einem explosiven Ausbruch. Fast die ganze Ära 1 unbekannt."}]}
    ]},
    {t:"h4", x:"Gottmetalle"},
    "Gottmetalle passen in keine Einteilung: Jedes ist die Investitur eines Shards in fester Form – manchmal sein *Körper* genannt – oder eine Legierung daraus.",
    {t:"dinge", art:"mas", x:[
      {n:"Atium", hl:"Ruin", b:"Im Letzten Reich das wichtigste Metall überhaupt: Wer es brennt, sieht die Schatten der unmittelbaren Zukunft anderer und reagiert intuitiv darauf – nur ein anderer Atium-Brenner kann ihn besiegen. Nebelinge heißen Seers. Die meisten halten es für ein gewöhnliches, mächtiges Metall, das der Oberste Herrscher an die Häuser verkauft; die Macht eines Hauses misst man an seinen Nebelgeborenen und Atiumvorräten. In Ära 2 wird keines mehr gewonnen."},
      {n:"Lerasium", hl:"Preservation", b:"Überaus selten. Mit der nötigen Vorbereitung kann jeder Mensch im Cosmere Lerasium brennen und wird dadurch zum Nebelgeborenen."},
      {n:"Malatium", hl:"Atium + Gold", b:"Zeigt Schatten dessen, wer ein anderer mit anderen Entscheidungen hätte sein können. Nebelinge heißen Diviners; in den letzten Tagen des Reichs ist es als „Elftes Metall“ bekannt. In Ära 2 nicht mehr hergestellt."},
      {n:"Harmonium / Ettmetall", hl:"Harmony", b:"Das Gottmetall Harmonys, im Süden Ettmetall genannt. Reagiert gefährlich mit Wasser; seine allomantische Nutzung ist unbekannt (siehe „Wissenschaft und Technik“)."}
    ]},
    {t:"h4", x:"Ferochemie"},
    {t:"bild", src:"gal/mb-world-guide/full/s017-sazeds-metalminds-01", r:"r s"},
    "Ferochemie ist eine Kunst des Gleichgewichts und gehört Preservation wie Ruin. Ferochemisten können keine Kraft erschaffen oder vernichten; sie speichern eigene Reserven in **Metallgeistern** und rufen sie später ab. Jedes Metall trägt ihre Fähigkeiten durch die Zeit: Heute einzahlen, an einem anderen Tag abheben. Im Klassischen Scadrial und im Letzten Reich gibt es Ferochemie nur bei den Terris. Der Oberste Herrscher versucht jahrhundertelang, sie durch Unterwerfung und streng gelenkte Fortpflanzung auszulöschen, doch die geheimen Bewahrer erhalten das Erbe.",
    "**Twinborn** {ERA2}: Sehr seltene Menschen gemischten Erbes haben eine allomantische und eine ferochemische Kraft – 256 mögliche Kombinationen. Nutzen beide dasselbe Metall, heißen sie Compounder: Ihre Allomantie befeuert die Ferochemie zu nahezu unbegrenzten Reserven.",
    "Die vollen Ferochemisten der Ära 1 haben Zugriff auf alle sechzehn Metalle; in Ära 2 treten Ferrings an ihre Stelle, die nur eines nutzen. Die Metalle teilen sich in physisch, kognitiv, spirituell und hybrid:",
    {t:"metalle", x:[
      {h:"Physisch", m:[
        {img:"iron", n:"Eisen", k:"Skimmer", b:"Speichert Gewicht."},
        {img:"steel", n:"Stahl", k:"Steelrunner", b:"Speichert körperliches Tempo."},
        {img:"tin", n:"Zinn", k:"Windwhisperer", b:"Speichert Sinne, je Zinngeist nur einen."},
        {img:"pewter", n:"Weißblech", k:"Brute", b:"Speichert Kraft."}]},
      {h:"Kognitiv", m:[
        {img:"zinc", n:"Zink", k:"Sparker", b:"Speichert geistiges Tempo."},
        {img:"brass", n:"Messing", k:"Firesoul", b:"Speichert Wärme."},
        {img:"copper", n:"Kupfer", k:"Archivist", b:"Speichert Erinnerungen."},
        {img:"bronze", n:"Bronze", k:"Sentry", b:"Speichert Wachheit."}]},
      {h:"Hybrid", m:[
        {img:"cadmium", n:"Cadmium", k:"Gasper", era:2, b:"Speichert Atem."},
        {img:"bendalloy", n:"Bendalloy", k:"Subsumer", era:2, b:"Speichert Nahrung."},
        {img:"gold", n:"Gold", k:"Bloodmaker", b:"Speichert Gesundheit."},
        {img:"electrum", n:"Elektrum", k:"Pinnacle", b:"Speichert Entschlossenheit."}]},
      {h:"Spirituell", m:[
        {img:"chromium", n:"Chrom", k:"Spinner", era:2, b:"Speichert Glück (Fortune)."},
        {img:"nicrosil", n:"Nicrosil", k:"Soulbearer", era:2, b:"Speichert Investitur."},
        {img:"aluminum", n:"Aluminium", k:"Trueself", b:"Speichert Identität."},
        {img:"duralumin", n:"Duralumin", k:"Connector", b:"Speichert Verbindung; fast die ganze Ära 1 unbekannt."}]}
    ]},
    "**Atium** speichert in der Ferochemie Jugend; nach Ära 1 wird es nicht mehr gewonnen.",
    {t:"box", h:"Weitere Geheimnisse der Metalle", b:["Atium, wie man es im Letzten Reich kennt, ist nicht das reine Gottmetall: In den Gruben von Hathsin verunreinigt ein natürlicher Vorgang es mit Elektrum, und erst diese Legierung zeigt Atiumschatten und speichert Jugend. Auch die Tafel der sechzehn Metalle bleibt ein unvollkommenes Werkzeug der Gelehrten – doch Preservation nutzte die Zahl Sechzehn vor der Catacendre als Botschaft an die Menschen."]},
    {t:"h4", x:"Hämalurgie"},
    "Die am wenigsten bekannte Metallkunst gehört Ruin. Sie ist eine Kunst der Zerstörung, des Schmerzes und der Grausamkeit und verlangt fast immer großes Opfer und Leid. Ein Hämalurg treibt einen Metalldorn präzise ins Fleisch eines Opfers und entzieht ihm ein Stück Macht (wobei meist etwas verloren geht); in einen anderen Körper getrieben, verleiht der Dorn diese Macht. So lassen sich allomantische oder ferochemische Kräfte erschließen – oder der Träger wird verwandelt.",
    {t:"dinge", art:"mas", x:[
      {n:"Hämalurgische Geschöpfe", b:"Durch genau gesetzte Dornen formt ein Hämalurg Geschöpfe in neue Gestalten um."},
      {n:"Kontrolle", b:"Geschöpfe mit mehr als einem Dorn können Ruin, Harmony oder ein ausreichend mächtiger Besänftiger oder Aufwiegler direkt steuern. Ruin und Harmony können sogar Menschen mit vier oder mehr Dornen lenken."},
      {n:"Kraftraub", b:"Ein Dorn durch das Herz eines Allomanten oder Ferochemisten überträgt eine seiner Kräfte auf den späteren Träger. Wie viel verloren geht, hängt von der Reinheit des Metalls und davon ab, wie lange der Dorn außerhalb eines Körpers bleibt."},
      {n:"Stimmen der Götter", b:"Ruin und Harmony können zu jedem sprechen, der von mindestens einem Dorn durchbohrt ist."},
      {n:"Geistgeflecht", b:"Jeder Mensch im Cosmere hat ein Geistgeflecht aus Verbindungen und Investitur, das seine Seele bildet. Ein investierter Dorn beschädigt es und fügt neue Investitur hinzu. Stahlinquisitoren tragen die beiden typischen Augendornen, den verborgenen Schlussdorn aus Stahl, der die tödlichen Folgen von vier und mehr Dornen verhindert, und fünf oder mehr weitere Dornen."},
      {n:"Praktizierende", b:"Unter Ruins Einfluss begreift der Oberste Herrscher bei seiner Himmelfahrt die Theorie der Hämalurgie; seine Versuche bringen Kandra, Koloss und Stahlinquisitoren hervor, und das Wissen bleibt allein den Inquisitoren anvertraut. In Ära 2 lebt es beim Set weiter, das damit seinen Mitgliedern Kräfte verleiht und Scheusale erschafft."}
    ]},
    "Was ein Dorn raubt, hängt vom Metall ab. Die Tafel der Hämalurgie zeigt die bekannten Wirkungen; es gibt Hunderte Bindungspunkte am menschlichen Körper.",
    {t:"metalle", x:[
      {h:"Physisch", m:[
        {img:"iron", n:"Eisen", b:"Raubt Kraft."},{img:"steel", n:"Stahl", b:"Raubt physische allomantische Kräfte."},
        {img:"tin", n:"Zinn", b:"Raubt Sinne."},{img:"pewter", n:"Weißblech", b:"Raubt physische ferochemische Kräfte."}]},
      {h:"Mental", m:[
        {img:"zinc", n:"Zink", b:"Raubt emotionale Widerstandskraft."},{img:"brass", n:"Messing", b:"Raubt kognitive ferochemische Kräfte."},
        {img:"copper", n:"Kupfer", b:"Raubt geistige Widerstandskraft, Gedächtnis und Intelligenz."},{img:"bronze", n:"Bronze", b:"Raubt mentale allomantische Kräfte."}]},
      {h:"Zeitlich", m:[
        {img:"cadmium", n:"Cadmium", b:"Raubt zeitliche allomantische Kräfte."},{img:"bendalloy", n:"Bendalloy", b:"Raubt spirituelle ferochemische Kräfte."},
        {img:"gold", n:"Gold", b:"Raubt hybride ferochemische Kräfte."},{img:"electrum", n:"Elektrum", b:"Raubt verstärkende allomantische Kräfte."}]},
      {h:"Spirituell", m:[
        {img:"chromium", n:"Chrom", b:"Raubt womöglich das Schicksal."},{img:"nicrosil", n:"Nicrosil", b:"Raubt Investitur."},
        {img:"aluminum", n:"Aluminium", b:"Entfernt alle Kräfte."},{img:"duralumin", n:"Duralumin", b:"Raubt Verbindung und Identität."}]},
      {h:"Gott\u00admetall", m:[
        {img:"atium", n:"Atium", b:"Raubt jede Kraft; muss dafür veredelt sein."}]}
    ]},
    "**Lerasium** raubt alle Fähigkeiten zugleich."
  ]}
]);
