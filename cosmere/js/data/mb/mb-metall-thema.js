/* Gestaltung der Metall-Detailseiten: Buntglas (Allomantie), Metallplatte (Feruchemie), Farben */
window.MTHEMA = (function(){
  var G = "img/gal/mb-handbook/full/";
  function t(en, a, f, c, c2){ return {en:en, a:G + a + ".webp", f:G + f + ".webp", c:c, c2:c2}; }
  return {
    aluminium: t("Aluminum", "s175-metallic-arts-allomancy-01", "s216-metallic-arts-aluminum-01", "196,184,226", "168,190,206"),
    atium:     t("Atium", "s176-allomancy-01", "s218-metallic-arts-atium-01", "206,214,228", "160,146,212"),
    bendalloy: t("Bendalloy", "s179-metallic-arts-allomancy-01", "s220-metallic-arts-bendalloy-01", "118,202,212", "188,198,192"),
    messing:   t("Brass", "s182-metallic-arts-brass-01", "s222-metallic-arts-brass-01", "236,192,92", "206,152,72"),
    bronze:    t("Bronze", "s185-metallic-arts-allomancy-01", "s225-metallic-arts-bronze-01", "238,152,72", "196,124,74"),
    cadmium:   t("Cadmium", "s188-metallic-arts-allomancy-01", "s227-metallic-arts-cadmium-01", "124,174,214", "112,154,176"),
    chrom:     t("Chromium", "s191-metallic-arts-allomancy-01", "s229-metallic-arts-chromium-01", "168,124,236", "150,172,232"),
    kupfer:    t("Copper", "s193-metallic-arts-allomancy-01", "s232-metallic-arts-copper-01", "238,142,66", "205,128,86"),
    duralumin: t("Duralumin", "s195-allomancy-01", "s235-metallic-arts-duralumin-01", "206,214,230", "170,206,232"),
    elektrum:  t("Electrum", "s197-metallic-arts-allomancy-01", "s237-metallic-arts-electrum-01", "236,194,104", "222,182,84"),
    gold:      t("Gold", "s199-metallic-arts-allomancy-01", "s239-metallic-arts-gold-01", "242,202,112", "216,176,92"),
    eisen:     t("Iron", "s201-metallic-arts-allomancy-01", "s241-metallic-arts-iron-01", "92,176,236", "150,172,190"),
    nicrosil:  t("Nicrosil", "s204-metallic-arts-allomancy-01", "s243-metallic-arts-nicrosil-01", "164,104,236", "150,148,170"),
    weissblech:t("Pewter", "s206-metallic-arts-allomancy-01", "s244-metallic-arts-pewter-01", "226,78,86", "164,168,174"),
    stahl:     t("Steel", "s208-metallic-arts-allomancy-01", "s246-metallic-arts-steel-01", "112,172,242", "142,172,212"),
    zinn:      t("Tin", "s211-metallic-arts-allomancy-01", "s249-metallic-arts-tin-01", "232,84,114", "192,196,202"),
    haemalurgie: t("Hämalurgie", "s292-kar-steel-01", "s254-hemalurgic-spike-01", "214,48,62", "150,62,74"),
    zink:      t("Zinc", "s213-metallic-arts-allomancy-01", "s252-metallic-arts-zinc-01", "236,196,104", "176,162,140")
  };
})();
