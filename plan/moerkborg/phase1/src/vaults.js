/* Vaults of Unfaith (Adventures for Mörk Borg, S. 94–95) – deutsch, für die Entwürfe.
   b = Lage des Kastens auf der Doppelseite in pt (Breite 1190,55 × 841,89), rechte Seite +595,28. kopf = gelber Balken (Klickfläche). */
var V = {
 titel: "Vaults of Unfaith", de: "Gewölbe des Unglaubens", autor: "Johan Nohr", s: 94,
 intro: "**Aus einer unterirdischen Gruft in Sarkash** terrorisierten Ketzer und Kultisten die Siedler und zwangen sie, Tiere und Familie zu opfern. Bis die Inquisition kam. Der berühmte Streiter **Sir Baldeloch, der Goldene Earn,** reiste mit Inquisitorin **Wakta von den Mauern** in dieses verfluchte Höllenloch. Doch sie sind nicht zurückgekehrt. Findet heraus, was geschehen ist. Rettet sie im schlimmsten Fall. ***Oder bringt wenigstens Sir Baldelochs goldene Rüstung zurück.***",
 seil: "Ach, und nehmt ein Seil mit.",
 notiz: "Seine Familie zahlt dafür unglaubliche **500 Silber.**",
 raeume: [
  {id:"aas", t:"Aasgrube", b:[426,44,121,131], kopf:[425.5,50.4,67.2,12], x:[
   "Schwerer Tondeckel.",
   "Großer Haufen tierischer und menschlicher Überreste in allen Stadien der Verwesung.",
   "Geopfert von den Siedlern im Tausch gegen „Schutz“ und Gebet.",
   "Stören die SC die Leichen zu sehr, kommt ein **Leichenfüßer** hervor, um sein Nest zu verteidigen."],
   kreatur:[{t:"Leichenfüßer", w:"TP 5 · Moral 9 · Chitin −W4", a:"Biss W4 + Zähigkeit SG12 oder Hirnfäule: eine Stunde lang alle Proben mit 2W10 statt W20."}]},
  {id:"spiegel", t:"Der Seelenspiegel", b:[44,174,262,92], kopf:[42.4,179.3,93,12], x:[
   "Boden übersät mit **Knochen.**",
   "**Zwei Sockel** mit Marmorbüsten grinsender Leichen in prächtigen Gewändern, einander zugewandt.",
   "**Großer Spiegel.** Die Büsten haben kein Spiegelbild.",
   "**Schau länger als eine Minute in den Spiegel,** und dein Spiegelbild beginnt zu verwelken. Du spürst nichts. Nach W6 Minuten ist es nur noch eine Staubwolke. Du stirbst."]},
  {id:"altar", t:"Altar der Unterwerfung", b:[31,506,130,81], kopf:[31.2,512,112.4,12], x:[
   "Große grünliche Statue eines knurrenden Dämons. Sie starrt auf:",
   "**Kreisrunde Grube.** Von unten Stöhnen und Schlurfen.",
   "Kampfspuren. Blut auf dem Boden verspritzt."]},
  {id:"kanal", t:"Der Karmesinkanal", b:[324,486,218,122], kopf:[324.3,491.7,113.2,12], x:[
   "Großer Bottich voll geronnenem Blut.",
   "Blut tropft aus einem rostigen Deckengitter, auf dem ein großer Leichenhaufen liegt.",
   "Eine der Leichen trägt eine **Silberkette** (50 Silber). Sie ist auch das Nest des Leichenfüßers.",
   "Über dem Bottich schwebt eine Kugel aus schwarzem Rauch: der **Miasmische Ikonoklast.**",
   "Er will die SC überreden, seine Brüder zu befreien, und verspricht ewiges Leben."]},
  {id:"schmaus", t:"Zombieschmaus", b:[23,685,169,120], kopf:[24.5,690.8,75.2,12], x:[
   "**20 Zombies** versuchen, die juwelenbesetzte goldene Rüstung von **Sir Baldeloch, dem Vergoldeten Earn,** aufzubrechen, um sich an seinen stinkenden Überresten zu laben.",
   "Ein König oder eine Königin zahlt mindestens **10 000 Silber** für die unversehrte Rüstung. **3W6 Juwelen** (je 200 Silber) lassen sich lösen, ohne sie zu beschädigen.",
   "Die Rüstung lässt sich nicht leicht abnehmen, und die stinkende Leiche ist schwer."],
   kreatur:[{t:"Hungriger Zombie", w:"TP 8 · Moral – · Lederfetzen −W2", a:"Klaue/Biss nach Hordengröße: 1–5 Zombies W2 · 6–10 Zombies W4 (SG14 zum Verteidigen) · 11–20 Zombies W4 (SG14, ignoriert Rüstung). Wer gebissen wird: Zähigkeit SG8 oder stirbt binnen zwei Tagen und erhebt sich als Zombie."}]},
  {id:"versteck", t:"Versteck der Helden", b:[910,70,206,110], kopf:[909,76.4,85,12], x:[
   "Schlafsaal, verbarrikadiert mit zerbrochenen Betten und Tischen. Stinkt nach Ausscheidungen und Verzweiflung.",
   "**Stärke SG14,** um die Türen aufzubrechen.",
   "Darin versteckt sich **Inquisitorin Wakta von den Mauern.** Sie und Sir Baldeloch zerstörten einen der sechs Tonköpfe und flohen hierher.",
   "Sir Baldeloch stürzte im Kampf mit den Kultisten in die Grube beim **Altar der Unterwerfung.** Er war sofort tot."],
   kreatur:[{t:"Inquisitorin Wakta von den Mauern", w:"TP 8/10 · Moral 6 · Kettenhemd −W4", a:"Zerbrochenes Schwert W6−1"}]},
  {id:"gefaesse", t:"Sechs Tongefäße zum Ende der Welt", b:[633,472,267,100], kopf:[631.3,478.2,205.8,12], x:[
   "**Fünf wagengroße Tonköpfe** hängen an schweren Ketten. In jedem ein Miasmischer Ikonoklast.",
   "Ein zerschmetterter sechster Kopf liegt unter einer gerissenen Kette.",
   "**Vier Skelettdiener** haben verzweifelt versucht, den Tonkopf zu flicken. Vergebens. Sie beachten die SC nicht, verteidigen sich aber.",
   "**Vier Steinsäulen.** Für jeden zerstörten Skelettdiener bricht eine Säule mit einem Schrei."],
   kreatur:[{t:"Skelettdiener", w:"TP 7 · Moral 8 · keine Rüstung", a:"Tonscherbe W4+1. Angriffe mit Stichwaffen sind SG14. Jeder Treffer mit 5 oder mehr Schaden zerstört den Diener."}]},
  {id:"kolumbarium", t:"Kolumbarium der Feigheit", b:[995,529,153,129], kopf:[993.4,533.9,155.4,12], x:[
   "Hohe, schlotförmige Kammer.",
   "Die Wände sind von Nischen mit Urnen durchlöchert. Hunderte.",
   "Sehr leicht zu erklettern (**Geschicklichkeit SG8**). Ein Fehlschlag stößt eine Urne zu Boden. Zu 50 % zerbricht sie:",
   "In jeder Urne haust ein **Geist,** der nichts mehr begehrt, als die Lebenden zu erschlagen. Er flieht, sobald er ein Leben genommen hat."],
   kreatur:[{t:"Geist in der Urne", w:"TP 14 · Moral – · keine Rüstung", a:"Grabesberührung W4, ignoriert Rüstung. Kann nur von verwundeten Kreaturen verletzt werden."}]}
 ],
 ereignisse: {t:"Zufallsereignisse", u:"Würfle alle 15 Minuten einmal. Streiche erwürfelte Ergebnisse durch.", w:"W6", b:[382,671,178,150], kopf:[382.3,677.3,85.9,12], rows:[
  ["1","Krata, Varkh und Pelze, Grabräuber und Abenteurer, treffen ein. Sie haben von Tonköpfen voller Schätze gehört. Werte wie Berserker."],
  ["2","W6 Goblins klettern die Grube hinunter."],
  ["3","Inquisitorin Wakta verlässt ihr Versteck, sofern sie es nicht schon getan hat. Sonst geschieht nichts."],
  ["4–6","Der Miasmische Ikonoklast zieht in einen zufälligen angrenzenden Raum. Nicht durchstreichen."]]},
 ikono: {t:"Das Verhängnis der Miasmischen Ikonoklasten",
  x:"Ein **Miasmischer Ikonoklast** ist ein dämonisches Wesen: eine schwarze Kugel aus verdichtetem Rauch und Staub. Er spricht durch den blutspeienden Mund einer zufälligen Kreatur in der Nähe – nur wenn man ihn anspricht, und jede Botschaft fügt dem unglücklichen Herold 1 Schaden zu. Er fliegt so schnell, wie ein Mann rennt, und sickert wie Rauch durch Ritzen.",
  vor:"Sind zwei oder mehr Ikonoklasten im selben Raum, verschmelzen sie zu einem noch stärkeren Dämon. Je mehr, desto schlimmer:",
  stufen:[["Eine einzelne Kugel","Kopfschmerzen, die Luft vibriert. Alle Proben SG +4."],["Zwei verschmolzen","Jede Kreatur im Raum: Präsenz SG10 oder Ohnmacht."],["Drei verschmolzen","Wie zwei, plus: Jede Kreatur mit 2 oder weniger TP stirbt."],["Vier verschmolzen","Wie drei, plus: Alle Leichen in der Nähe explodieren, 2W6 Schaden."],["Fünf verschmolzen","Wie vier, plus: Aller Sauerstoff im Umkreis von 10 Meilen wird zu Öl."],["Sechs verschmolzen","Alle Materie im Universum zerfällt zu Staub. Die Prophezeiung ist aufgehalten. Aber die Welt endet trotzdem."]],
  schluss:"Mit sterblichen Mitteln sind sie nicht zu zerstören. Man kann sie aber im Verlies versiegeln."}
};
function md(s){ return String(s).replace(/\*\*\*(.+?)\*\*\*/g,"<b><i>$1</i></b>").replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/\*(.+?)\*/g,"<i>$1</i>"); }
