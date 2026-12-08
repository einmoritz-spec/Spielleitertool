/* Mistborn Kap. 7 – Ausrüstung (S. 267–271). Tabelle vollständig, Beschreibungen knapp zusammengefasst. */
(function(){
  function num(s){ return parseFloat(String(s).replace(/\./g, "").replace(",", ".").replace(/[^\d.]/g, "")) || 0; }
  // Kategorie, Name, Original, Gewicht, Preis, Wirkung (leer = nur Ausschmückung), nur Ausschmückung
  var D = [
    ["e","Alkohol (1 Portion)","Alcohol","0,2 lb.","0,1–50 bx","Von dünnem Bier bis zu feinstem Whiskey und Wein."],
    ["e","Alkohol (Flasche)","Alcohol","2–4 lb.","0,5–300 bx","Der Preis liegt in der Spanne nach SL-Wahl; Hochwertiges kann Nebenvorteile bringen, etwa niedrigere DC bei einem Kenner."],
    ["m","Betäubungsmittel (5 Dosen)","Anesthetic","1,5 lb.","30 bx","Meist mit Äther. Eine Dosis auf eine Injury nach einer Short oder Long Rest verkürzt deren Restheilzeit um 1d4 Tage; jede Injury nur einmal pro Tag."],
    ["m","Antiseptikum, stark (5 Dosen)","Antiseptic (potent)","1 lb.","25 bx","Etwa Jod aus Algenasche. Eine Dosis nach einer Short Rest stellt 2d6 Health wieder her."],
    ["m","Antiseptikum, schwach (5 Dosen)","Antiseptic (weak)","1 lb.","10 bx","Etwa mit Quecksilber. Eine Dosis nach einer Short Rest stellt 1d6 Health wieder her."],
    ["h","Rucksack","Backpack","5 lb.","4 bx",""],["h","Fass","Barrel","70 lb.","10 bx",""],["h","Decke","Blanket","2 lb.","0,5 bx",""],
    ["g","Fachbuch","Book (reference)","1–5 lb.","5–250 bx","Informationen zu einem Thema (Epoche, Technik, Biologie, Architektur). Hast du Zeit zum Nachschlagen, giltst du bei einem verwandten Intellect-Test als Experte dafür."],
    ["h","Keramikflasche","Bottle (ceramic)","3 lb.","4 bx",""],["h","Glasflasche","Bottle (glass)","2 lb.","8 bx",""],["h","Eimer","Bucket","2 lb.","0,5 bx",""],
    ["l","Kerze","Candle","0,2 lb.","0,1 bx","Leuchtet in 15 Fuß Radius und brennt bis zu 6 Stunden."],
    ["g","Ledertasche","Case (leather)","1 lb.","2 bx","Verschließbarer Zylinder für bis zu zehn Blatt Papier oder Pergament, schützt vor Wetter."],
    ["w","Kette, dick (10 Fuß)","Chain (thick)","10 lb.","10 bx","Zum Sichern von Fracht oder Fesseln. Bricht bei Athletics DC 30 oder 15 Schaden."],
    ["w","Kette, dünn (1 Fuß)","Chain (thin)","0,5 lb.","10 bx","Meist Schmuck aus Edelmetall. Bricht bei Athletics DC 20 oder 5 Schaden."],
    ["h","Truhe","Chest","25 lb.","30 bx",""],
    ["k","Kleidung, Breakaway","Clothing (breakaway)","5 lb.","120 bx","Wirkt wie feine Kleidung, wird über Rüstung und Waffen getragen und reißt mit {A1} an Sollnähten ab. Getragen: Rüstung gilt als Presentable, Waffen als Discreet; du hast aber Nachteil auf Angriffe, und Angriffe gegen dich haben Vorteil."],
    ["k","Kleidung, einfach","Clothing (common)","3 lb.","1 bx","Ungefärbte Arbeiterkleidung: Vorteil auf Spiritual-Tests, andere zu überzeugen, dass du zum einfachen Volk gehörst."],
    ["k","Kleidung, fein","Clothing (fine)","6 lb.","25–100 bx","Seide und teure Farben: Vorteil auf Spiritual-Tests, andere zu überzeugen, dass du zur Oberschicht gehörst, etwa bei Adelsbanketten."],
    ["k","Kleidung, zerlumpt","Clothing (ragged)","1,5 lb.","0,2 bx","Einst einfach oder fein, nun kaum noch zusammenhaltend: Vorteil auf Spiritual-Tests, andere zu überzeugen, dass du mittellos bist."],
    ["w","Brecheisen","Crowbar","3 lb.","5 bx","Vorteil auf Athletics-Tests, bei denen die Hebelwirkung hilft."],
    ["g","Hörrohr","Ear trumpet","1 lb.","25 bx","Entfernte Geräusche nimmst du wie aus der halben Entfernung wahr; stärkere gegen Aufpreis."],
    ["h","Flasche oder Humpen","Flask or tankard","1 lb.","0,5 bx",""],
    ["l","Feuerstein und Stahl","Flint and steel","1,5 lb.","2 bx","Mit {A1} zündest du reichlich Brennstoff in Reichweite an; unter schwierigeren Bedingungen dauert es 1 Minute oder länger."],
    ["e","Verpflegung, Ration (1 Tag)","Food (ration)","0,5 lb.","0,1 bx","Reiseproviant wie Dörrfleisch und Hartbrot: fade, aber trocken gelagert unbegrenzt haltbar."],
    ["e","Verpflegung, Straße (1 Tag)","Food (street)","1,5 lb.","0,5 bx","In jeder Dominance (Ära 1) und den Städten von Ära 2: Brotlaibe, Wurzelgemüse-Hash, Farlet-Suppe."],
    ["e","Verpflegung, fein (1 Tag)","Food (fine)","0,5 lb.","10 bx","Aus Restaurants der Oberschicht und von Adelsfesten."],
    ["w","Freechair {ERA2}","Freechair","12 lb.","gratis oder 500 bx","Nach dem Vorbild der Luftschifftechnik: schwebt und bewegt sich mit einem Eisenmedaillon und einem Steelpush-Primer-Würfel. Bewegungsrate wie andere Charaktere, keine Action zum Aktivieren. Käuflich, behinderte Charaktere bekommen einen kostenlos. In Ära 1 gibt es Rollstühle mit gleicher Bewegungsrate."],
    ["w","Enterhaken","Grappling hook","4 lb.","5 bx","Sicher verankert: Vorteil auf Agility- und Athletics-Tests beim Klettern am Seil. Mit Interact befestigst du ihn ohne Test an einem Anker in Reichweite; geworfen auf einen Anker bis 20 Fuß mit einem Agility- oder Athletics-Test (DC nach SL)."],
    ["h","Handhammer","Hammer (handheld)","3 lb.","2 bx",""],["h","Tinte (Flasche, 1 Unze)","Ink","0,2 lb.","20 bx",""],["h","Schreibfeder","Ink pen","0,1 lb.","0,05 bx",""],["h","Krug oder Kanne","Jug or pitcher","4 lb.","1 bx",""],
    ["c","Knucklebones","Knucklebones","0,5 lb.","5–10 bx","Straßenschläger lieben sie. Messing ist üblich, gegen Allomancer lohnt das teurere Holz. Du trägst sie statt einer Waffe an der Hand; bei einem unbewaffneten Angriff mit dieser Hand steigt jeder Schadenswürfel um eine Größe (1 wird 1d4, 1d8 wird 1d10 usw.)."],
    ["h","Leiter (10 Fuß)","Ladder","20 lb.","10 bx",""],
    ["l","Öllampe","Lantern (oil)","2 lb.","10 bx","Leuchtet in 30 Fuß Radius und brennt bis zu 6 Stunden je Pint Öl."],
    ["w","Schloss mit Schlüssel","Lock and key","1 lb.","25 bx","Öffnet mit Schlüssel oder per Thievery DC 20; Schlösser mit höherer DC sind teurer."],
    ["w","Dietrich","Lockpick","0,5 lb.","2 bx","Vorteil auf Thievery-Tests beim Schlösserknacken. Danach kann die SL {KOMP} ausgeben, damit er bricht."],
    ["g","Vergrößerungsglas","Magnifying lens","0,2 lb.","200 bx","Vorteil auf jeden Skill-Test, kleine oder fein gearbeitete Gegenstände zu schätzen oder zu untersuchen."],
    ["c","Handschellen","Manacles","6 lb.","5 bx","Mit Schlüssel, für Handgelenke oder Knöchel eines Large oder kleineren Charakters. Entkommen: Agility DC 25. Aufbrechen: Athletics DC 25 oder 15 Schaden. Knacken: Thievery DC 20."],
    ["c","Metallsand (Beutel)","Metal sand","0,3 lb.","5 bx","Verwirrt Charaktere, die Metall spüren (Iron-, Steel-Allomancer). Mit {A1} wirfst du den Beutel auf einen Space bis 30 Fuß; die Wolke (10-Fuß-Quadrat) hält bis Ende deines nächsten Zugs, verdeckt Sicht und Metallspüren, und Allomantie-Tests für Iron- oder Steel-Allomantie in ihrer Line of Effect haben Nachteil."],
    ["h","Handspiegel","Mirror (handheld)","2 lb.","15 bx",""],
    ["g","Musikinstrument","Musical instrument","0,5–20 lb.","5–100 bx","Zum Vergnügen, Zeitvertreib oder Straßenmusizieren. Die Qualität bestimmst du per Test mit passendem Skill (Agility Saiten, Athletics Trommeln, Discipline Tasteninstrumente); mit Expertise im Instrument hast du Vorteil."],
    ["c","Netz, Jagd","Net (hunting)","5 lb.","2 bx","Aus dickem Seil. Mit {A1} Athletics-Test gegen die Physical-Defense eines Large oder kleineren Charakters bis 15 Fuß: Bei Erfolg ist er Restrained und Prone. Befreiung durch ihn oder einen Charakter in Reichweite per Interact mit Athletics DC 15; mehrere Netze einzeln."],
    ["w","Netz, Fischfang","Net (fishing)","15 lb.","5 bx","Feines Netz: Vorteil auf körperliche Tests beim Fischen."],
    ["l","Öl (1 Flasche)","Oil","1 lb.","0,5 bx","1-Pint-Keramikflasche. Brennt, speist Öllampen, macht Gelände gefährlich oder dient als improvisierte Waffe (Schleuder): Bei Treffer oder Streifer ist das Ziel zusätzlich mit Öl benetzt; die Flasche zerbricht, übriges Öl ist verloren."],
    ["h","Papier oder Pergament (1 Blatt)","Paper or parchment","0,1 lb.","0,2 bx",""],["h","Parfüm (1 Phiole)","Perfume","0,5 lb.","10 bx",""],["h","Spitzhacke","Pick (mining)","10 lb.","10 bx",""],
    ["c","Gift, schwach (1 Dosis)","Poison (weak)","0,2 lb.","10 bx","Aus Gurwraith oder Rinde von Kletterpflanzen wie Birchbane, in Glasphiolen. Mit {A1} in Essen, Flüssigkeit oder Behälter gießen oder auf Nahkampfwaffe oder Munition auftragen (die SL kann Stealth verlangen). Schwach: Athletics DC 12 oder 1d6 vital."],
    ["c","Gift, wirksam (1 Dosis)","Poison (effectual)","0,2 lb.","25 bx","Wie schwach, Dosis nach Einnahme oder Treffer verbraucht. Wirksam: Athletics DC 14 oder 2d8 vital und 1 Stunde Stunned."],
    ["c","Gift, stark (1 Dosis)","Poison (potent)","0,2 lb.","60 bx","Wie schwach, Dosis nach Einnahme oder Treffer verbraucht. Stark: Athletics DC 16 oder 3d10 vital und 1 Stunde Stunned, dabei zusätzlich Immobilized."],
    ["h","Eisentopf","Pot (iron)","10 lb.","4 bx",""],["h","Beutel","Pouch","1 lb.","0,5 bx",""],
    ["w","Flaschenzug","Pulley system","12 lb.","50 bx","Vier Rollen, 30 Fuß Seil und ein Haken. Mit Zeit zum Aufbauen zählt ein gehobenes Objekt als ein Viertel seines Gewichts."],
    ["w","Seil (50 Fuß)","Rope","5 lb.","15 bx","Meist Hanf, in 50-Fuß-Längen, kürzbar und knüpfbar. Durchtrennt mit 2 direktem Schaden oder zerrissen mit Athletics DC 20."],
    ["h","Sack","Sack","0,5 lb.","0,1 bx",""],
    ["g","Waage","Scale","3 lb.","10 bx","Von Gelehrten, Schätzern und Edelsteinschleifern genutzt: wiegt das genaue Gewicht eines Objekts bis 2 lb."],
    ["h","Schaufel","Shovel","5 lb.","8 bx",""],["h","Seife","Soap","0,1 lb.","0,5 bx",""],
    ["g","Fernrohr","Spyglass","1 lb.","250 bx","Entfernte Objekte nimmst du wie aus der halben Entfernung wahr; stärkere gegen Aufpreis."],
    ["m","Chirurgisches Zubehör","Surgical supplies","3 lb.","20 bx","Verbände, Salben, Schienen für 10 Einsätze. Bei einem Medicine-Test zur Behandlung gibst du einen Einsatz aus und hast Vorteil."],
    ["h","Zelt (zwei Personen)","Tent","20 lb.","5 bx",""],
    ["m","Tonikum (1 Dosis)","Tonic","0,2 lb.","2 bx","Streng geheime Tinktur: In Ära 1 nehmen viele Adlige täglich einen Löffel Pewterheart Tonic, in Ära 2 schwören Kunden auf Sparkle Tonic (andere nennen es Placebo). Nach einer Short Rest stellt eine Dosis 1d4 Health und 1 Focus wieder her."],
    ["m","Behandlung, medizinisch (1 Dosis)","Treatment (medical)","0,2 lb.","5 bx","Heilmittel aus Knoblauch, Petersilie, Weide, Zypresse. In einer Short Rest heilt eine Dosis einen Zustand: Disoriented, Exhausted (Malus um 1 gesenkt) oder Stunned, sofern er nicht von einer permanenten Injury stammt."],
    ["h","Stimmgabel","Tuning fork","0,5 lb.","25 bx",""],["h","Glasphiole","Vial (glass)","0,2 lb.","2 bx",""],["h","Wasserschlauch","Waterskin","1 lb. (leer)","0,5 bx",""],["h","Wachs (1 Block)","Wax","0,5 lb.","1 bx",""],["h","Wetzstein","Whetstone","1 lb.","0,1 bx",""]
  ];
  var items = D.map(function(d){ var era = /\{ERA/.test(d[1]); return {cat:d[0], n:d[1], en:d[2], w:d[3], p:d[4], b:d[5], nur:d[5] === ""}; });
  COS.abs("mb", "gegenstaende", [
    { id: "ausruestung", t: "Ausrüstung", p: 267, ico: "gal/mb-handbook/full/s270-items-alcoholic-spirits-01", b: [
      "Alltägliche Werkzeuge und Vorräte, die in Abenteuern oft gebraucht werden. Manche Einträge haben eine Preisspanne, weil es viele Sorten gibt: Die SL legt den Preis innerhalb der Spanne fest. Gegenstände ohne eigene Regeln (im Buch mit * markiert) stehen nur der Ausschmückung wegen da; du findest sie unter „Hausrat“.",
      {t:"igrid", id:"ausruestung", art:"a", cats:[["m","Medizin"],["l","Licht und Feuer"],["k","Kleidung"],["e","Essen und Trinken"],["w","Werkzeug"],["g","Wissen und Sinne"],["c","Kampf und Gift"],["h","Hausrat (ohne Regeln)"]], items:items},
      {t:"box", h:"Persönliche Gegenstände", b:["Dieses Kapitel nennt nur Dinge, die mit den Regeln zusammenspielen, nicht alles, was es auf Scadrial gibt. Trage gern weitere Gegenstände, die deiner Figur etwas bedeuten, deine Aktionen färben oder die Erzählung vertiefen, aber sie geben dir keine mechanischen Vorteile: Du kannst nicht plötzlich ein Atium-Kügelchen in der Tasche haben, das es vorher nicht gab. Beispiel: Du naschst ständig Süßes und holst in einer ernsten Audienz beim Adel ein Bonbon aus dem Strumpf und zerbeißt es hörbar. Du musst nicht klären, woher es kommt oder was es gekostet hat. Mit solchen Erzähl-Bonbons kannst du aber keine Wachen bestechen, dich nicht verpflegen, wenn die Rationen ausgehen, und nichts auf der Ausrüstungsliste eintauschen: All das hätte mechanische Folgen."]}
    ]}
  ]);
})();
