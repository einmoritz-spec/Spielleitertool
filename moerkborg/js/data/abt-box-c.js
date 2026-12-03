/* The Box of Shadows – Teil C: Bezirk der Handwerker (PDF S. 23–32) */
window.MB_BOX = window.MB_BOX || {id:"box", buch:"mb_z11", orte:[]};
MB_BOX.orte.push(
{k:"handwerker", t:"Die Handwerker von Grift", nav:"Handwerker", p:24, kick:"Grift · Bezirk der Handwerker",
 st:"Der Geruch von Esse und frisch geschnittenem Holz treibt endlos umher. Das Geräusch von Hammer und Säge hallt durch euch hindurch.",
 x:["Verstreute Gebäude mit Vordächern und doppeltürigen Werkstätten bilden den Bezirk.","Rauch quillt aus vielen der Bauten. Schilder an den Fassaden zeigen die Art des Handwerks oder die Spezialität an.","**Die SC sehen:** ein Schild für Rüstungen und Zubehör, ein Schild für aufgearbeitete Relikte und zwei Schilder für Waffen."],
 box:[{c:"pink",t:"Fluch", x:"Männliche SC, die Valdís’ Laden betreten und nichts kaufen oder unhöflich sind, werden von ihr verflucht und erhalten eine Infektion."}],
 raeume:[
  {t:"Die Handwerker", p:24, grid:1, fig:[
   {img:"ingimarr", t:"Ingimárr Voll", w:"**TP** 3 **Moral** 2 **Leder** −W2 **Speer** W6", d:"Bekannt für seine feinen Rüstungen und erfinderischen Apparate; Ingimárr besitzt eine der größten Werkstätten in Grift. Da der Markt verlassen ist, hat er einen Vorrat an Arbeit angehäuft."},
   {img:"ulfr", t:"Úlfr Eklund", w:"**TP** 1 **Moral** 4 **Keine Rüstung**", d:"Mehr Händler als Handwerker. Úlfr arbeitet magische Gegenstände und nutzlose Relikte auf, ohne viel Ahnung, wie oder warum sie funktionieren. Schick sehen sie trotzdem aus."},
   {img:"agnar", t:"Agnar Agnarsson", w:"**TP** 5 **Moral** 2 **Keine Rüstung** **Schwert** W4", d:"Agnar steht mit fast jedem in Grift auf Kriegsfuß. Grob und grausam; er hat viele nur für einen schmutzigen Blick getötet. Seine mächtigen Waffen sind allerdings nicht zu leugnen. Als Waffenlieferant der Wachen eingezogen, hat er eine starke Stellung inne und stellt sie zur Schau."},
   {img:"valdis", t:"Valdís Thorn", w:"**TP** 4 **Moral** 4 **Schuppen** −W4 **Schwert** W6", d:"Obwohl der Bezirk „Bezirk der Handwerker“ heißt, trotzt Valdís den Morddrohungen und Verleumdungen und führt ihren Laden weiter. Agnar mag feinen Stahl haben, aber Valdís versucht sich an Magick, um ihren Waren einzigartige Fähigkeiten zu verleihen."}]},
  {t:"Ingimárr Volls Waffenkammer & Zubehör", p:25, waren:[
   {t:"Gathromil-Rüstung", w:"−W4 Schaden · Stufe 2", img:"gathromil", preis:"500 S", x:"Aus den Klippen von Múr abgebaut. Gathromil ist kein seltener Rohstoff, aber nur wenige wissen, wie man ihn verarbeitet. Frisch gewonnen ist er eine trockene, tonartige Substanz und wird erst nach einem Veredelungsprozess als Rüstung brauchbar. Das mühsame Aufbereiten und Schmelzen zu Rüstungsplatten kennt nur die Familie Voll. Die fertige Rüstung ist leicht, extrem dicht und hart. Ihre einzigartigste Eigenschaft ist die Reaktion auf durchbohrende Schläge: Wird sie von einem spitzen Gegenstand getroffen, schwingt sie mit einem Ton, der Metallgegenstände im Umkreis von 60 cm zerspringen lässt. (**Stärke SG 8**, um Waffen und Rüstungen beim Treffer zu zerschmettern.)"},
   {t:"Gathromil-Bombe", w:"Zeitzünder", img:"bombe", preis:"200 S", x:"Eigentlich keine Bombe, sondern ein Zeitzünder. Durch Drehen der Hälften wird die Zeit eingestellt, nach der das Gathromil von Hunderten kleiner spitzer Stifte getroffen wird. Der ausgesandte Ton umfasst einen Radius von 1,2 m und zerschmettert W4 Metallgegenstände im Umkreis von 60 cm. Schaltet mehrere Gegner gleichzeitig aus. (**SG 13**, um Metallwaffen und Rüstungen zu zerschmettern.)"},
   {t:"Reißzahnhelm", w:"−W6 Schaden · Stufe 3", img:"helm", preis:"300 S", x:"Dieser dicke, geschmiedete Stahlhelm ist mit einem federbelasteten Visier ausgestattet, das dem Träger erlaubt, Gesicht und Zähne im Handumdrehen zu entblößen. Das verhindert jede Gelegenheitsattacke und Schläge gegen den Kopf, wenn der Träger zur Kehle geht. Beim Beißen erhalten angegriffene Gegner keinen freien Angriff."},
   {t:"Lothar-Blutborkenschild", w:"−W6 Schaden · Stufe 3 · SG 12, ob der Block gelingt", img:"schild", preis:"275 S", x:"Aus der Rinde der Lothar-Bäume geschnitzt; dieser 15 cm dicke Schild wird niemals brechen. Er wächst ständig und muss W4-mal pro Tag gestutzt werden, sonst wird er unhandlich groß. Wird er nicht gepflegt, schlägt er Wurzeln in seinem Besitzer, richtet vor dem Kampf W4 Schaden an und lässt sich nicht mehr ablegen."}],
   liste:{t:"Grundzeug", s:"Vorrätig", z:[
    ["Pelzrüstung · Gepolsterte Stoffrüstung · Lederrüstung","−W2 Schaden · Stufe 1","20 S"],
    ["Schuppenpanzer · Kettenhemd","−W4 Schaden · Stufe 2","100 S"],
    ["Schienenpanzer · Plattenrüstung","−W6 Schaden · Stufe 3","200 S"],
    ["Decke","Juckt","4 S"],["Schwere Kette","4,5 m","10 S"],["Metallfeile","","10 S"],["Scharfe Nadel","","3 S"],["Peitsche","W2","5 S"]]}},
  {t:"Eklunds aufgearbeitete Waren", p:27, waren:[
   {t:"Thrush-Kornpuppe", w:"Dämonenbesessenes Seelengefängnis", img:"poppet", preis:"10 S", x:"Dieses dämonenbesessene Seelengefängnis wurde mit nachahmender Magie verzaubert. (Nutze eine deiner täglichen Kräfte, um den Namen von jemandem zu flüstern, den du siehst.) Nach W4 Tagen dieses Rituals kannst du ihn 1 Stunde lang kontrollieren. Ist er mit deinen Befehlen fertig, tötet er sich selbst.", z:"„Das perfekte Spielzeug für kleine Mädchen oder Jungen! Seht, wie sauber ich es gemacht habe! Wie neu!“ – Úlfr Eklund"},
   {t:"Inquisitoren-Saturno", w:"Hut", img:"saturno", preis:"40 S", x:"Wird nur von Inquisitoren des zweiköpfigen Basilisken getragen. Dieser Hut könnte sich als Verkleidung nützlich machen. Menschliche NSC müssen **(SG 5)** bestehen oder sich vor euch fürchten.", z:"„Könnt ihr glauben, dass jemand diesen reizenden Hut zurückgelassen hat?“ – Úlfr Eklund"},
   {t:"Spuck-bis-es-reicht-Wahrsageschale", w:"Wahrsagen", img:"schale", preis:"100 S", x:"Beiße dir auf die Zunge und spucke in diese Schale, um 2 Schaden zu nehmen und Zwiesprache mit den Toten zu halten. Der Nutzer darf eine Ja-oder-Nein-Frage über den Ort stellen, an dem er sich befindet. Sie kann auch als normaler Schild benutzt werden.", z:"„Pures Silber! Seht, wie es glänzt!“ – Úlfr Eklund"},
   {t:"Öllampen-Zeitschaltuhr", w:"Lampe", img:"lampe", preis:"30 S", x:"Die einzigartige Bronzelampe hat einen Trick. Ihr Nutzer kann oben drehen, um den Timer zu stellen. Rechtsdrehen stellt den Timer auf Ausschalten. Linksdrehen stellt ihn auf Einschalten. Nach jeder Benutzung ist neues Öl nötig.", z:"„So nützlich in Zeiten wie diesen!“ – Úlfr Eklund"}],
   liste:{t:"Grundzeug", s:"Vorrätig", z:[
    ["Rucksack","Fasst 7 normal große Gegenstände","6 S"],
    ["Bärenfalle","Präsenz SG 14 zum Entdecken, W8 Schaden","20 S"],
    ["Kreide","","1 S"],
    ["Kautabak","","1 S"],
    ["Kruzifix, Silber","","60 S"],
    ["Kruzifix, Holz","","8 S"],
    ["Erlesenes Parfüm","","25 S"],
    ["Laternenöl","Präsenz + 6 Stunden","5 S"],
    ["Spiegel","","15 S"],
    ["Medizinkasten","Stoppt Blutung/Infektion und +W6 TP · Präsenz + 4 Anwendungen","15 S"]]}},
  {t:"Agnars feiner Stahl", p:29, st:"Geprüfte Qualität.", z:"„Ich verkaufe nur das Beste an die Besten. Wenn es euch nicht passt, raus!“ – Agnar Agnarsson", waren:[
   {t:"Blutgetränkter Stahldolch", w:"W6", img:"dolch", preis:"30 S"},
   {t:"Blutgetränktes Kurzschwert", w:"W6", img:"kurzschwert", preis:"40 S"},
   {t:"Bronzegriff-Stahlkurzschwert", w:"W8", img:"bronzeschwert", preis:"50 S"},
   {t:"Feiner Stahl-Kampfhammer", w:"W8", img:"hammer", preis:"50 S"},
   {t:"Krüppelklinge-Zweihänder", w:"W12", img:"zweihaender", preis:"200 S", x:"(**Stärke SG 10**) Der getroffene, verletzte Gegner verliert eine Gliedmaße."}]},
  {t:"Thorns Waffen und mehr", p:31, z:"„Agnar mag feinen Stahl haben. Aber ich habe starke Magicks!“ – Valdís Thorn", waren:[
   {t:"Dämmerklinge des Welkens", w:"W4", img:"klinge", preis:"70 S", x:"(**SG 8**) Bei Erfolg und wenn es Nacht ist, richtet die Dämmerklinge des Welkens W6 Stunden lang oder bis zum Tag doppelten Schaden an. Die Klinge wurde mit einem mächtigen Zauber markiert, als wäre sie eine Schriftrolle."},
   {t:"Zystenherr-Dadao des Unheiligen", w:"W6", img:"dadao", preis:"200 S", x:"Nutze diese Klinge normal, bis sie in Blut getränkt wurde (jedes Blut genügt). Ist sie benetzt, kann die Klinge wie eine Schriftrolle gewirkt werden und verbraucht eine tägliche Kraft. (Das Ziel würfelt **SG 10**) oder wird wütend und kämpft gegen euch, egal wie es gesinnt ist. Benutzt das Ziel eine Waffe, wirft es sie weg und kämpft W4 Minuten mit bloßen Fäusten."},
   {t:"Maarif-Helm des Berserkers", w:"−W4 Schaden · Stufe 2", img:"maarif", preis:"100 S", x:"Richtet W6 Schaden an, wenn man unbewaffnet ist und ihn trägt."},
   {t:"Grimalkin-Zungenhandschuh", w:"−W6 Schaden · Stufe 3 · W8", img:"handschuh", preis:"300 S", x:"Angelegt kannst du mit Katzen sprechen. Leider haben sie meist wenig Nützliches zu sagen. Nimm W4 Schaden pro Runde, wenn du im Wasser bist."},
   {t:"Schädelbrei-Talisman des Transfers", w:"Talisman", img:"talisman", preis:"500 S", x:"Nutze diesen Talisman wie eine Schriftrolle, wofür 2 tägliche Kräfte nötig sind. Aktiviert erlaubt er seinem Besitzer, bis zu 30 Gegenstände beliebigen Gewichts in seinem Gedächtnis zu verstauen oder herauszunehmen. Der Schädel ist jedoch vergesslich und gewährt Zugriff auf deine Gegenstände nur, wenn er sich an sie erinnert. (**Präsenz SG 12**)"}]}
 ]}
);
