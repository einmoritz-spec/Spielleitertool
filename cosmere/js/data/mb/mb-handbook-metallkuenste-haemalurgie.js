COS.abs("mb", "metallkuenste", [
  { id: "haemalurgie", t: "Hämalurgie", p: 251, ico: "start/haemalurgie", b: [
    {t:"mkopf", ico:"gal/mb-handbook/full/s291-goals-rewards-copper-iron-01", k:["Die Kunst","Der Preis"], a:["Überträgt Kräfte über Metallstacheln","Allomantisch · Feruchemisch · tödlich für den Spender"], f:["Reißt das Spiritweb auf","Splitter wie Ruin oder Harmony können sprechen und lenken"]},
    {t:"spalten", x:[[
      "Hämalurgie überträgt Kräfte über Metallstacheln von einem Menschen auf einen anderen, auch Allomantische und Feruchemische. Um einen Stachel aufzuladen, muss er den Träger der Kraft durchbohren, und alle bekannten Verfahren töten ihn dabei.",
      "Wer den Stachel trägt, erhält die geraubte Kraft, doch sein Spiritweb wird aufgerissen. Darüber kann ein Splitter wie Ruin oder Harmony zu ihm sprechen und ihn lenken. Zu viele Stacheln ohne Ausgleich zerstören das Spiritweb, im schlimmsten Fall tödlich.",
      {t:"box", h:"Eine verbotene Kunst", b:["Wer Stacheln herstellt, muss genau wissen, was er tut, und die Bindungspunkte des Körpers kennen. Nur sehr wenige beherrschen das, noch weniger können Werkzeuge wie die Linchpins der Stahlinquisitoren fertigen.","Deshalb gibt es keinen Hämalurgen-Pfad. SC können fertige Stacheln als Belohnung erhalten (Kap. 8, Hämalurgische Stacheln). Als Hämalurgen gilt umgangssprachlich jeder, der Stacheln trägt."]}
    ],[
      {t:"bild", src:"gal/mb-handbook/full/s254-hemalurgic-spike-01", r:"v", x:"Inquisitoren schleppen ein Opfer zur Herstellung eines Hämalurgischen Stachels."}
    ]]},
    {t:"stacheln", ziel:"mb/charaktere/ziele/staecheln", h:"Die bekannten Stacheln", x:"Wirkungen aus Ära 1 und 2 und ab welchem Tier ein SC sie als Belohnung erhalten kann (Kap. 8).", reihen:[
      {t:"Tier 2", u:"Ein Attribut +1", x:[
        ["kupfer","copper","Kupfer","Intellect +1","Geistige Stärke"],
        ["eisen","iron","Eisen","Strength +1","Kraft"],
        ["zinn","tin","Zinn","Awareness +1","Geschärfte Sinne"],
        ["zink","zinc","Zink","Willpower +1","Emotionale Stärke"]]},
      {t:"Tier 3", u:"Eine Allomantische oder Feruchemische Kraft nach Wahl", x:[
        ["stahl","steel","Stahl","Allomantie · körperlich","Eisen, Weißblech, Stahl, Zinn"],
        ["bronze","bronze","Bronze","Allomantie · mental","Messing, Bronze, Kupfer, Zink"],
        ["cadmium","cadmium","Cadmium","Allomantie · zeitlich","Bendalloy, Cadmium, Elektrum, Gold"],
        ["elektrum","electrum","Elektrum","Allomantie · verstärkend","Aluminium, Chrom, Duralumin, Nicrosil"],
        ["weissblech","pewter","Weißblech","Feruchemie · körperlich","Eisen, Weißblech, Stahl, Zinn"],
        ["messing","brass","Messing","Feruchemie · kognitiv","Messing, Bronze, Kupfer, Zink"],
        ["gold","gold","Gold","Feruchemie · hybrid","Bendalloy, Cadmium, Elektrum, Gold"],
        ["bendalloy","bendalloy","Bendalloy","Feruchemie · spirituell","Aluminium, Chrom, Duralumin, Nicrosil"]]}
    ], regeln:[
      ["Höchstens 3","Stacheln gleichzeitig; ab dem vierten erliegt die Figur einem Splitter"],
      ["−2 / −5","Spiritual-Defense: erster Stachel je Metall / jeder weitere desselben Metalls"],
      ["9 oder weniger","Spiritual-Defense zu Szenenbeginn: Disoriented bis Szenenende"]]},
  ]}
]);
