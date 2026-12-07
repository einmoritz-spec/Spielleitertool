/* Gestaltung der Heroischen Pfade (beide Systeme): Farben, bei Stormlight die Buchbilder */
window.HTHEMA = (function(){
  var G = "gal/sl-handbook/full/";
  var C = {agent:"110,200,184", envoy:"232,176,92", hunter:"220,96,76", leader:"104,154,232", scholar:"112,200,142", warrior:"204,164,112"};
  var SL = {agent:["s080-heroic-paths-opportunist-agent-key-01","s080-ganzseitig-heroic-paths-opportunist-agent-key-01"],
    envoy:["s088-heroic-paths-rousing-presence-envoy-key-01","s088-089-doppelseite-heroic-paths-rousing-presence-envoy-key-01"],
    hunter:["s096-heroic-paths-seek-quarry-01","s096-097-doppelseite-heroic-paths-seek-quarry-01"],
    leader:["s104-heroic-paths-decisive-command-leader-key-01","s104-105-doppelseite-heroic-paths-decisive-command-leader-key-01"],
    scholar:["s114-heroic-paths-erudition-scholar-key-01","s114-115-doppelseite-heroic-paths-erudition-scholar-key-01"],
    warrior:["s120-heroic-paths-vigilant-stance-warrior-key-01","s120-121-doppelseite-heroic-paths-vigilant-stance-warrior-key-01"]};
  var r = {mb:{}, sl:{}};
  Object.keys(C).forEach(function(k){ r.mb[k] = {c:C[k]}; r.sl[k] = {c:C[k], img:G + SL[k][0], bg:G + SL[k][1]}; });
  return r;
})();
