/* Mistborn Kap. 7 Gegenstände – Einführung, Währung, Startausrüstung. Knappe Zusammenfassung, Volltext über die S.-Links. */
COS.kap("mb", {
  id: "gegenstaende", buch: "mb-handbook", en: "Items", de: "Gegenstände", p: 253,
  abschnitte: [
    { id: "ueber", t: "Gegenstände nutzen", p: 253, ico: "gal/mb-handbook/full/s257-items-currency-01", b: [
      "Auf Scadrial braucht eine Gruppe Ausrüstung, um zu überleben: Waffen, Rüstungen, Werkzeug und Boxings. Für weite Reisen gibt es Preise für Unterkunft, Reittiere und Fahrzeuge, und wer eigene Stücke will, kann sie herstellen. Vier Grundregeln gelten für fast alle Gegenstände:",
      {t:"glos", sp:2, x:[
        ["Expert Traits", "Jeder darf die Gegenstände dieses Kapitels ohne Vorkenntnisse benutzen. Manche Waffen und Rüstungen haben aber Expert Traits, die nur wirken, wenn du die passende Expertise besitzt."],
        ["Ladungen", "Manche Gegenstände, etwa Metalminds, haben Ladungen. Bei Feruchemie bestimmen deine Ränge das Maximum, bei ungeschlüsselten Metalminds und Medaillons der Zeitpunkt ihrer Herstellung. Eine Ladung auszugeben löst den Effekt ohne Action aus (wenn nichts anderes dasteht); danach ist sie weg, bis du sie auf die genannte Weise wieder auflädst. Ohne Angabe lässt sie sich nicht erneuern."],
        ["Invested", "Gegenstände, die dauerhaft mit Investiture erfüllt sind (Hämalurgische Stacheln, Metalminds mit mindestens 1 Ladung und alles mit Investiture) gelten als Invested. Allomantie und ähnliche Effekte beeinflussen oder erkennen sie schwerer; die Einzelheiten stehen beim jeweiligen Effekt."],
        ["Gegenstände mit Werten", "Im Buch stehen Gegenstandsnamen mit Werten in Fett-Kursiv. Findet die Gruppe in einem Abenteuer einen „Dietrich“, ist das also kein reiner Erzähl-Gegenstand: Die Regeln dazu stehen in diesem Kapitel."]
      ]}
    ]},
    { id: "waehrung", t: "Währung", p: 254, ico: "gal/mb-handbook/full/s257-items-currency-02", b: [
      "In beiden Ären zahlt man hauptsächlich mit Münzen. Das Buch rechnet nur in **Boxings** (bx). Bekommst du Geld in anderer Stückelung, nennt dir die SL den Wert in Boxings. Üblich sind drei Sorten:",
      {t:"muenzen", img:"gal/mb-handbook/full/s257-items-currency-01", x:[
        {n:"Clip", w:"0,01", t:"Kleine Münzen aus gewöhnlichen Metallen wie Eisen, Zinn oder Bronze.", s:["5er","10er","20er","50er"]},
        {n:"Boxing", w:"1", t:"Kaiserliche Münzen, etwa doppelt so groß wie Clips und meist aus Edelmetall wie Gold. Vor der Catacendre gab es 2er- und 5er-Boxings, in Ära 2 weitere Stückelungen.", s:["1 bx"]},
        {n:"Note", w:"10", t:"Papiergeld in beiden Ären, in Ära 1 aber fast nur in Adelshand.", s:["1er","5er","10er","20er","50er"]}
      ]},
      "Das Münzbild hängt von der Ära ab: In Ära 1 zeigen die Münzen den Obersten Herrscher und seinen Palast Kredik Shaw, in Ära 2 Helden des Letzten Reichs wie die Ascendant Warrior, den Helden der Zeitalter und den Lord Mistborn, dazu Wahrzeichen wie Elendel. Die Preise im Buch gelten in beiden Ären, sofern nichts anderes dasteht."
    ]},
    { id: "startausruestung", t: "Startausrüstung", p: 254, ico: "gal/mb-handbook/full/s273-items-pouch-01", b: [
      "In Schritt 6 der Charaktererschaffung wählst du eine Startausrüstung. Sie nennt Waffen, Rüstung, Ausrüstung und Startgeld: Würfle die angegebenen Würfel für deine Boxings. In Ära 2 ist das Ergebnis jeweils mit 10 zu multiplizieren.",
      {t:"kits", x:[
        {n:"Artisan Kit", w:"Ein Hammer oder eine leichte Waffe (deine Wahl)", r:"Leder", a:"Truhe mit einfacher Kleidung, chirurgisches Zubehör, 5 Dosen schwaches Antiseptikum, Schreibfeder, Tintenflasche, 5 Blatt Pergament, 5 Kerzen, Feuerstein und Stahl, 3 leere Glasflaschen, Stimmgabel, Instrument deiner Wahl, Waage", c:["4d8","10 × 4d8"]},
        {n:"Keeper Kit", w:"Keine", r:"Keine", a:"Feine Kleidung (Roben)", h:["Metalmind", "Du erfuhrst früh von deinen Feruchemischen Fähigkeiten, ob du nun selbst ein Keeper bist oder in ihrer Tradition lebst, und hast schon dein erstes Metalmind. Erhältst du das Key Talent eines Metallgeborenen-Pfads mit Feruchemie (Ferring, Feruchemist, Twinborn), egal ob bei der Erschaffung oder später, schließt du dessen Anfangsziel „Construct Your Metalmind(s)“ sofort ab."]},
        {n:"Mercenary Kit", w:"Eine Waffe ohne Sondereigenschaft", r:"Uniform und Brustpanzer", a:"Rucksack mit einfacher Kleidung, Wasserschlauch, Vergrößerungsglas, Brecheisen, Handschellen, 10 Tage Proviant", c:["2d6","10 × 2d6"]},
        {n:"Noble Kit", w:"Ein Duellstock und eine leichte Waffe", r:"Keine", a:"Alkohol (Flasche feiner Wein oder Whiskey), feine Kleidung", c:["4d20","10 × 4d20"], h:["Verbindung", "Ein Patron deines Adelshauses unterstützt dich (siehe „Patrons“ in Kapitel 8) und sichert dir Unterkunft und einen gewissen Lebensstandard."]},
        {n:"Researcher Kit", w:"Ein Messer (Ära 1) oder eine Stiefelpistole (Ära 2)", r:"Uniform", a:"Rucksack mit einfacher Kleidung, Schreibfeder, Tintenflasche, 20 Blatt Papier, Öllampe, Ölflasche, Fachbuch zu einem Thema deiner Wahl (mit SL-Zustimmung), Schloss mit Schlüssel", c:["3d12","10 × 3d12"], h:["Zusätzliche Expertise", "Du erhältst die Utility-Expertise Literature. Hast du sie schon, nimmst du stattdessen eine Cultural- oder Utility-Expertise deiner Wahl. Sie zählt nicht zu den Expertises der Erschaffung."]},
        {n:"Runaway Kit", w:"Keine", r:"Keine", a:"Zerlumpte Kleidung", h:["Snap", "Du bist lange vor den meisten Snapped und hast deine verborgenen Allomantischen Kräfte schon erprobt. Erhältst du das Key Talent eines Metallgeborenen-Pfads mit Allomantie (Mistborn, Misting, Twinborn), egal ob bei der Erschaffung oder später, schließt du dessen Anfangsziel „Train Your Power(s)“ sofort ab."]},
        {n:"Underworld Kit", w:"Zwei leichte Waffen", r:"Leder", a:"Rucksack mit einfacher Kleidung, Flasche Whiskey, Knochenwürfel, Brecheisen, Dietrich, 50 Fuß Seil, Feuerstein und Stahl, Öllampe, Ölflasche, Straßenessen für 5 Tage", c:["1d20","10 × 1d20"]}
      ]}
    ]}
  ]
});
