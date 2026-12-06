/* Mistborn Kap. 7 – Rüstungen (S. 264–266), Metallphiolen (S. 267). */
(function(){
  function num(s){ return parseFloat(String(s).replace(/\./g, "").replace(",", ".")) || 0; }
  function R(n, en, d, tr, ex, w, p, o){ var r = {n:n, en:en, m:[String(d)], tr:tr, ex:ex, w:w, p:p, wn:num(w), pn:/bx/.test(p) ? num(p) : 1e9}; for(var k in (o || {})) r[k] = o[k]; if(r.img) r.img = "s" + r.img; return r; }
  var items = [
    R("Uniform", "Uniform", 0, ["Presentable"], [], "5 lb.", "20 bx", {img:"268-items-ceramic-01"}),
    R("Mistcloak", "Mistcloak", 0, ["Unique"], ["Unique"], "5 lb.", "Belohnung", {img:"268-items-breastplate-03", nur:true, b:"Flowing Tassels (siehe unten). Specialist-Expertise."}),
    R("Lederrüstung", "Leather", 1, [], ["Presentable"], "10 lb.", "30 bx", {img:"268-items-leather-01"}),
    R("Mistcoat", "Mistcoat", 1, ["Presentable"], ["Unique"], "10 lb.", "Belohnung", {era:2, img:"268-items-mistcoat-01", nur:true, b:"Flowing Tassels nur mit Expertise (siehe unten)."}),
    R("Brustpanzer", "Breastplate", 2, ["Cumbersome [3]"], ["Presentable"], "30 lb.", "50 bx", {img:"268-items-breastplate-01"}),
    R("Keramik-Brustpanzer", "Ceramic Breastplate", 2, ["Cumbersome [3]","Fragile"], ["Unique: Cumbersome [2] statt Cumbersome [3]"], "20 lb.", "250 bx", {img:"268-items-breastplate-02"}),
    R("Halbplatte", "Half-Plate", 3, ["Cumbersome [4]"], ["Unique: Cumbersome [3] statt Cumbersome [4]"], "40 lb.", "200 bx"),
    R("Holz-Halbplatte", "Wooden Half-Plate", 3, ["Cumbersome [5]","Fragile"], ["Unique: verliert Fragile"], "30 lb.", "1.000 bx", {img:"268-items-wooden-01"})
  ];
  COS.abs("mb", "gegenstaende", [
    { id: "ruestungen", t: "Rüstungen", p: 264, ico: "gal/mb-handbook/full/s268-items-breastplate-01", b: [
      "Rüstung ist in beiden Ären unter den Bürgern selten und in feiner Gesellschaft verpönt. Wer sie trägt, fällt auf: Ohne passende (oder gefälschte) Papiere wirst du an manchen Orten abgewiesen oder hast Nachteil auf Tests, Zivilisten bei Banketten, auf Märkten oder in Kirchen zu beeinflussen. Du profitierst immer nur von einer Rüstung, und im Kampf oder in beengter Lage kannst du sie weder an- noch ablegen.",
      {t:"igrid", id:"ruestungen", art:"r", items:items},
      {t:"glos", sp:2, x:[
        ["Deflect", "Senkt jeden eingehenden impact-, keen- und energy-Schaden um den Deflect-Wert der getragenen Rüstung (siehe „Deflect“ in Kapitel 3)."],
        ["Expert Traits", "Gelten nur mit Expertise in dieser Rüstung. Manche entfernen stattdessen eine unerwünschte Eigenschaft: Mit der Expertise Wooden Half-Plate verliert diese Rüstung für dich Fragile."]
      ]},
      {t:"h", x:"Rüstungseigenschaften"},
      {t:"glos", sp:2, x:[
        ["Cumbersome [X]", "Deine Strength muss mindestens X betragen. Liegt sie darunter, bist du in dieser Rüstung Slowed und hast Nachteil auf alle Tests mit deinem Speed-Attribut."],
        ["Fragile", "Wirst du von einem Angriff getroffen, kann die SL {OPP} ausgeben: Die Rüstung bricht, nachdem der Angriff aufgelöst ist."],
        ["Presentable", "Unauffällige Rüstung, die du in der Öffentlichkeit ohne Kampfzusammenhang tragen kannst: kein Aufsehen und kein Nachteil auf Gesprächstests."],
        ["Unique", "Besondere Regeln, direkt hinter „Unique“ in der Tabelle."]
      ]},
      {t:"spalten", x:[[
        {t:"karte", n:"Mistcloak", k:"nur als Belohnung", b:["Umhänge der seltenen, mächtigen Mistborn (Allomancer, die alle Allomantischen Metalle brennen können), häufiger in Ära 1 als in Ära 2: dunkel, meist mit Kapuze, aus schmalen, leichten Stoffstreifen, die an den Schultern an der Kapuze hängen. Die wehenden Fransen ahmen die Wirbel des Nebels nach und machen den Träger im Dunst schwer erkennbar. Jeder wird für seinen Träger angefertigt.", "**Flowing Tassels:** Trägst du die Rüstung in einem Gebiet mit eingeschränkter Sicht (Dunkelheit, Nebel), hast du Vorteil auf Stealth-Tests gegen Charaktere, deren Hauptsinn dort eingeschränkt ist, und diese haben Nachteil auf Perception-Tests gegen dich.", "**Mistborn Gravitas** (mit Expertise Mistcloak): Du hast Vorteil auf Intimidation-Tests gegen Nicht-Mistborn, die dich wahrnehmen und keinen Grund haben, dich nicht für einen Mistborn zu halten."]}
      ],[
        {t:"karte", n:"Mistcoat {ERA2}", k:"nur als Belohnung", b:["Eine Hommage an die Mistcloaks des Letzten Reichs: knöchellange Mäntel, die oberhalb der Hüfte in Fransenstreifen auslaufen. Jeder wird für seinen Träger angefertigt, schützt und ist zugleich modisch; ein gut getragener Mistcoat kann sogar einige Wirkungen der legendären Mistcloaks nachahmen.", "**Flowing Tassels** (nur mit Expertise Mistcoat): wie beim Mistcloak, Vorteil auf Stealth gegen Charaktere, deren Hauptsinn im verhüllten Gebiet eingeschränkt ist, und deren Nachteil auf Perception gegen dich."]}
      ]]},
      {t:"box", h:"SL-Tipp: Gegenstände als Belohnung", b:["Manche Dinge sind auf Scadrial so kostbar und mächtig, dass man sie nicht kaufen kann: Koloss-Klingen, Mistcloaks und Mistcoats. Spielercharaktere bekommen sie nur als Belohnung (siehe Kapitel 8), für ein abgeschlossenes Ziel oder durch die Erzählung."]}
    ]},
    { id: "metallphiolen", t: "Metallphiolen", p: 267, ico: "gal/mb-handbook/full/s274-items-vial-01", b: [
      {t:"bild", src:"gal/mb-handbook/full/s270-items-allomantic-metals-01", r:"r"},
      "Wegen der weit verbreiteten Allomantie floriert der Metallhandel in beiden Ären. Metall für Allomantie muss eigens zum Verzehr gereinigt sein; wer unreines schluckt, riskiert Verletzungen. Die acht gewöhnlichen Metalle (siehe „Metals of Scadrial“ in Kapitel 6) sind billig: Allomancer bekommen Phiolen mit jeder Mischung davon meist kostenlos (siehe „Managing Metals“ in Kapitel 5). Die übrigen Metalle sind selten und teuer, wie die Tabelle zeigt, und werden einzeln gekauft; wer sie braucht, sucht meist einen verlässlichen, regelmäßigen Nachschub (siehe „Rare Metals“ in Kapitel 8).",
      "Jede Phiole enthält Späne und Perlen des Metalls, in Alkohol oder Öl gelöst, damit man sie leicht schluckt. In einer Short oder Long Rest kannst du Phiolen mischen oder trennen und jede Kombination seltener Metalle herstellen. Eine Phiole mit seltenen Metallen enthält schon jedes gewöhnliche Metall, das du willst (ohne Action), außer die Geschichte verlangt knappere Vorräte.",
      {t:"tbl", h:"Rare Metal Vials", w:1, head:["Metall","Ära 1","Ära 2"], rows:[
        ["Aluminium","25 bx / Phiole","50 bx / Phiole"],["Atium","150 bx / Perle","nicht erhältlich"],["Bendalloy","nicht erhältlich","500 bx / Phiole"],["Cadmium","nicht erhältlich","50 bx / Phiole"],
        ["Chrom","nicht erhältlich","10 bx / Phiole"],["Duralumin","25 bx / Phiole","50 bx / Phiole"],["Elektrum","10 bx / Phiole","50 bx / Phiole"],["Gold","5 bx / Phiole","25 bx / Phiole"],["Nicrosil","nicht erhältlich","50 bx / Phiole"]]}
    ]}
  ]);
})();
