/* Mörk Borg – Bibliothek (Startseite). status: "bereit" (deutsch im Tool, route) | "pdf" (nur Original, Bookviewer-Id buch). */
MB_BUECHER.push(
 {grp:"Abenteuer", items:[{id:"mb_tco", name:"Tragic Castle Obsession", lang:"EN", off:0},{id:"mb_adv", name:"Adventures", lang:"EN", off:-82},{id:"mb_ddg", name:"NiG Demon Dog", lang:"EN", off:0}]},
 {grp:"Zusatz", items:[{id:"mb_z1", name:"Cult Heretic", lang:"EN", off:2},{id:"mb_z2", name:"Cult Feretory", lang:"EN", off:2},{id:"mb_z3", name:"Solitary Depths", lang:"EN", off:0},{id:"mb_z4", name:"Vast Grimm", lang:"EN", off:0},{id:"mb_z5", name:"Porkin the Void", lang:"EN", off:0},{id:"mb_z6", name:"Gutter PVNKS", lang:"EN", off:0},{id:"mb_z7", name:"Innistrad x Mörk Borg", lang:"EN", off:0},{id:"mb_z10", name:"Book of Misery", lang:"EN", off:0},{id:"mb_z11", name:"Box of Shadows", lang:"EN", off:0}]},
 {grp:"Material", items:[{id:"mb_m2", name:"Cy Map", lang:"EN", off:0}]},
 {grp:"Hacks", items:[{id:"mb_h1", name:"Ronin", lang:"EN", off:0},{id:"mb_h2", name:"Bork Borg", lang:"EN", off:0},{id:"mb_h3", name:"Dukk Borg", lang:"EN", off:0},{id:"mb_h4", name:"Orc Borg", lang:"EN", off:0},{id:"mb_h5", name:"Fisk Borg", lang:"EN", off:0},{id:"mb_h6", name:"Star Borg", lang:"EN", off:0},{id:"mb_h7", name:"Blood Borg", lang:"EN", off:0},{id:"mb_h8", name:"Cy_Borg", lang:"EN", off:0}]}
);
var MB_BIB = {
 abenteuer:[
  {id:"rotblack", t:"Rotblack Sludge", de:"Grundregelwerk", bild:"abenteuer/rotblack-karte", f:"50% 40%", c:"#111", s:"frak", status:"bereit", route:"abenteuer/rotblack", g:[1,4,1]},
  {id:"murder", t:"Murder Dungeon", de:"Ein gutes, altmodisches Mordverlies", bild:"abt/plakat-murder", f:"50% 18%", c:"#c4332b", s:"frak", status:"bereit", route:"abenteuer/murder", g:[5,3,1]},
  {id:"bridge", t:"Black Bvrn Bridge", de:"Die schwarze Brandbrücke", bild:"abt/plakat-bridge", f:"20% 8%", c:"#e0218a", s:"dirt", status:"bereit", route:"abenteuer/bridge", g:[8,5,1]},
  {id:"vaults", t:"Vaults of Unfaith", de:"Gewölbe des Unglaubens", bild:"abt/plakat-vaults", f:"50% 40%", c:"#111", s:"frak", status:"bereit", route:"abenteuer/vaults", g:[1,5,4]},
  {id:"flails", t:"Flails Akimbo", de:"Flegel beidhändig", bild:"abt/plakat-flails", f:"30% 10%", c:"#111", s:"dirt", status:"bereit", route:"abenteuer/flails", g:[6,3,4]},
  {id:"church", t:"The Church of the Forbidden Gate", de:"Die Kirche am Verbotenen Tor", bild:"abt/plakat-church", f:"30% 10%", c:"#111", s:"frak", status:"bereit", route:"abenteuer/church", g:[9,4,4]},
  {id:"cleaving", t:"The Cleaving in Buskstätt", de:"Die Spaltung von Buskstätt", bild:"abt/plakat-cleaving", f:"50% 4%", c:"#111", s:"mono", status:"bereit", route:"abenteuer/cleaving", g:[1,3,7]},
  {id:"tco", t:"Tragic Castle Obsession", de:"Besessen von der Tragischen Burg", bild:"abt/plakat-tco_cover", f:"50% 30%", c:"#111", s:"frak", status:"bereit", route:"abenteuer/tco", buch:"mb_tco", p:1, g:[4,3,7]},
  {id:"nurse", t:"Nurse the Rot", de:"Pflegerin der Fäulnis", bild:"abt/plakat-nurse", f:"50% 30%", c:"#111", s:"dirt", status:"bereit", route:"abenteuer/nurse", g:[1,3,10]},
  {id:"bloat", t:"Bloat", de:"Ein Völlerei-Verlies", bild:"abt/plakat-bloat", f:"50% 30%", c:"#111", s:"dirt", status:"bereit", route:"abenteuer/bloat", g:[4,3,10]},
  {id:"graves", t:"Graves Left Wanting", de:"Gräber, die zu wünschen übrig lassen", bild:"abt/plakat-graves", f:"50% 30%", c:"#111", s:"frak", status:"bereit", route:"abenteuer/graves", g:[7,3,10]},
  {id:"hexe", t:"Sepulchre of the Swamp Witch", de:"Die Grabstätte der Sumpfhexe", bild:"abt/plakat-hexe", f:"50% 40%", c:"#111", s:"frak", status:"bereit", route:"abenteuer/hexe", g:[10,3,10]},
  {id:"zigg", t:"The Death Ziggurat", de:"Die Todeszikkurat", bild:"abt/plakat-zigg", f:"50% 50%", c:"#111", s:"frak", status:"bereit", route:"abenteuer/zigg", g:[1,6,13]},
  {id:"goblin", t:"The Goblin Grinder", de:"Die Goblinmühle", bild:"abt/plakat-goblin", f:"50% 20%", c:"#ff3fa4", s:"dirt", status:"bereit", route:"abenteuer/goblin", g:[7,6,13]},
  {id:"haus", t:"The Putrid House", de:"Das faulige Haus", bild:"mis/haus-karte", f:"50% 40%", c:"#ff3fa4", s:"dirt", status:"bereit", route:"abenteuer/haus", g:[1,3,16]},
  {id:"dungeon", t:"A dungeon most pointless", de:"Ein höchst sinnloser Dungeon", bild:"mis/hoehle-karte", f:"50% 40%", c:"#111", s:"frak", status:"bereit", route:"abenteuer/dungeon", g:[4,3,16]},
  {id:"hoehlen", t:"Howling Caverns", de:"Die Heulenden Höhlen", bild:"mis/hoehle-maul", f:"50% 30%", c:"#111", s:"frak", status:"bereit", route:"abenteuer/hoehlen", g:[7,3,16]},
  {id:"gran", t:"Gran’s Tea Hut", de:"Grans Teehütte", bild:"mis/tee-neg", f:"50% 40%", c:"#ff3fa4", s:"dirt", status:"bereit", route:"abenteuer/gran", g:[10,3,16]},
  {id:"dog", t:"Demon Dog", de:"Dämonenhund", bild:"abt/plakat-demondog", f:"50% 30%", c:"#ff3b3b", s:"dirt", status:"bereit", route:"../demondog/", g:[7,3,7]},
  {id:"box", t:"Box of Shadows", de:"Die Schattenkiste", bild:"abt/plakat-boxofshadows", f:"50% 30%", c:"#111", s:"frak", status:"bereit", route:"abenteuer/box", g:[10,3,7]}
 ],
 zusatz:[
  {t:"Book of Misery", f:"y", g:"big", buch:"mb_z10"},{t:"Cult Heretic", f:"k", buch:"mb_z1"},{t:"Cult Feretory", f:"w", buch:"mb_z2"},{t:"Box of Shadows", f:"p", g:"wide", buch:"mb_z11"},
  {t:"Vast Grimm", f:"y", buch:"mb_z4", status:"bereit", route:"../vast/"},
  {t:"Porkin the Void", f:"p", buch:"mb_z5", status:"bereit", route:"../pork/"},{t:"Sölitary Depths", f:"k", g:"wide", buch:"mb_z3", status:"bereit", route:"../depths/"},{t:"Innistrad × Mörk Borg", f:"w", g:"wide", sub:"Ausrüstung", buch:"mb_z7"},{t:"Gutter PVNKS", f:"y", sub:"Cy_Borg", buch:"mb_z6", status:"bereit", route:"../cyborg/"}
 ],
 hacks:[
  {t:"Cy_Borg", c:"h1", buch:"mb_h8", status:"bereit", route:"../cyborg/"},{t:"Ronin", c:"h2", buch:"mb_h1", status:"bereit", route:"../ronin/"},{t:"Bork Borg", c:"h3", buch:"mb_h2", status:"bereit", route:"../bork/"},{t:"Orc Borg", c:"h4", buch:"mb_h4", status:"bereit", route:"../orc/"},
  {t:"Fisk Borg", c:"h5", buch:"mb_h5", status:"bereit", route:"../fisk/"},{t:"Star Borg", c:"h6", buch:"mb_h6", status:"bereit", route:"../star/"},{t:"Blood Borg", c:"h7", buch:"mb_h7", status:"bereit", route:"../blood/"},{t:"Dukk Borg", c:"h8", buch:"mb_h3", status:"bereit", route:"../dukk/"}
 ],
 material:[{t:"Charakterbogen", buch:"mb_m1", route:"bogen"},{t:"Cy-Karte", buch:"mb_m2"}]
};
