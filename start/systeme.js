/* Übersichtsseite: alle Systeme mit Bild, Logo, Akzentfarbe und Untersettings.
   f = Format der Kachel: p = Hochformat (Mist Engine), y = breit (Year Zero Engine), w = doppelt breit, leer = normal
   mode = Wert für localStorage "gm_tool_mode_v1" (damit die App beim nächsten Start dort weitermacht) */
window.HUB_GRUPPEN = [
  { name: "Mist Engine", f: "p", sys: [
    { id: "cityofmist", name: "City of Mist", tag: "Noir · Legenden · Nebel", href: "cityofmist/#start", logo: "assets/logos/city-of-mist.webp", lh: 64, acc: "#b48cff",
      subs: [["Grundregelwerk", "cityofmist/#rw"], ["Shadows & Showdowns", "cityofmist/#ss"], ["Local Legends", "locallegends/", "locallegends"], ["Nights of Paynetown", "nights/", "paynetown"]] },
    { id: "wake", name: "Legend in the Mist", tag: "Wake of the Oldways · The Dales", href: "", logo: "assets/logos/legend-in-the-mist.webp", lh: 92, acc: "#d8b46a" },
    { id: "otherscape", name: "Otherscape", tag: "Mythischer Cyberpunk · Tokyo", href: "otherscape/", logo: "otherscape/img/logo.webp", lh: 40, acc: "#ff3fa4" }
  ]},
  { name: "Year Zero Engine", f: "y", sys: [
    { id: "vaesen", name: "Vaesen", tag: "Mythisches Skandinavien", href: "vaesen/#start", logo: "assets/logos/vaesen.webp", lh: 40, acc: "#c8453a",
      subs: [["Mythischer Norden", "vaesen/#start"], ["Mythic Britain & Ireland", "vaesen/#mbi"], ["Mythic Carpathia", "vaesen/#car"]] },
    { id: "tftl", name: "Tales from the Loop", tag: "Stålenhag · 80er", href: "tftl/#hub", logo: "assets/logos/tales-from-the-loop.webp", lh: 30, acc: "#f08a1c",
      subs: [["Things from the Flood", "tftl/#flood"], ["The Electric State", "tftl/#es"]] }
  ]},
  { name: "Weitere Systeme", f: "", sys: [
    { id: "cosmere", name: "Cosmere", tag: "Stormlight · Mistborn", href: "cosmere/#start", logo: "assets/systeme/cosmere/img/logo/cosmere.webp", lh: 54, acc: "#8fb4ff", f: "w",
      subs: [["Stormlight", "cosmere/#sl"], ["Mistborn", "cosmere/#mb"]] },
    { id: "etr", name: "Eat the Reich", tag: "Vampir-Kommandos", href: "etr/", logo: "assets/logos/eat-the-reich.webp", lh: 62, acc: "#ff4f6d", orig: 1 },
    { id: "wildsea", name: "The Wildsea", tag: "Schiffe im Blätterwald", href: "wildsea/", logo: "assets/logos/the-wildsea.webp", lh: 48, acc: "#9fd16a" },
    { id: "moerkborg", name: "Mörk Borg", tag: "Doom-Metal-Fantasy", href: "moerkborg/", logo: "assets/logos/moerk-borg.webp", lh: 80, acc: "#ffe900", f: "w",
      subs: [["Demon Dog", "demondog/", "demondog"], ["Bork Borg", "bork/", "bork"], ["Dukk Börg", "dukk/", "dukk"], ["Orc Borg", "orc/", "orc"], ["Star Borg", "star/", "star"], ["Fisk Borg", "fisk/", "fisk"], ["Cy_Borg", "cyborg/", "cyborg"], ["Blood Borg", "blood/", "bloodborg"], ["Rōnin", "ronin/", "ronin"], ["Vast Grimm", "vast/", "vastgrimm"], ["Sölitary Depths", "depths/", "depths"], ["Porkin’ the Void", "pork/", "porkinthevoid"]] },
    { id: "triangle", name: "Triangle Agency", tag: "Büro-Horror", href: "triangle/", logo: "assets/logos/triangle-agency.webp", lh: 46, acc: "#ff2b2b" },
    { id: "compass", name: "Broken Compass", tag: "Pulp-Abenteuer", href: "compass/", logo: "assets/logos/broken-compass.webp", lh: 52, acc: "#e3b45c" },
    { id: "dragonbane", name: "Dragonbane", tag: "Fantasy · Free League", href: "dragonbane/", logo: "assets/logos/dragonbane.webp", lh: 36, acc: "#8fdc5a", f: "w",
      subs: [["Arkand", "dragonbane/#arkand"]] },
    { id: "heart", name: "Heart", tag: "The City Beneath", href: "heart/", logo: "assets/logos/heart.webp", lh: 52, acc: "#ff4433",
      subs: [["Dagger in the Heart", "heart/#dagger"], ["Vermissian Black Ops", "heart/#blackops"], ["Doors to Elsewhere", "heart/#doors"]] },
    { id: "savageworlds", name: "Savage Worlds", tag: "Universalsystem", href: "savageworlds/", logo: "assets/logos/savage-worlds.webp", lh: 56, acc: "#ff6a3d", orig: 1 },
    { id: "household", name: "Household", tag: "Tierische Abenteuer", href: "household/", logo: "assets/logos/household.webp", lh: 64, acc: "#e7b97a", f: "w",
      subs: [["Der Garten", "household/#g"]] },
    { id: "slugblaster", name: "Slugblaster", tag: "Hoverboards · Dimensionen", href: "slugblaster/", logo: "assets/logos/slugblaster.webp", lh: 58, acc: "#ff5fd2",
      subs: [["Oolroob", "slugblaster/#oolroob"]] },
    { id: "spire", name: "The Spire", tag: "Dunkelelfen-Revolte", href: "spire/", logo: "assets/logos/the-spire.webp", lh: 58, acc: "#56d6a8" },
    { id: "slayers", name: "Slayers", tag: "Monsterjagd in der Stadt", href: "slayers/", logo: "assets/logos/slayers.webp", lh: 40, acc: "#7c9bff" },
    { id: "daggerheart", name: "Daggerheart", tag: "Hochfantasy", href: "daggerheart/", logo: "assets/logos/daggerheart.webp", lh: 36, acc: "#f2b54a", f: "w" },
    { id: "pico", name: "Pico", tag: "Minimalsystem", href: "pico/", logo: "assets/logos/pico.webp", lh: 52, acc: "#ff7a3d" },
    { id: "intotheodd", name: "Into the Odd", tag: "Erforscher von Bastion", href: "intotheodd/", logo: "assets/logos/into-the-odd.webp", lh: 72, acc: "#ff6fb0" },
    { id: "cairn", name: "Cairn", tag: "Wald-Rollenspiel", href: "cairn/", logo: "assets/logos/cairn.webp", lh: 54, acc: "#f0a07a" },
    { id: "mausritter", name: "Mausritter", tag: "Schwert und Schnurrhaare", href: "mausritter/", logo: "assets/logos/mausritter.webp", lh: 28, acc: "#e6c56c" },
    { id: "discworld", name: "Discworld", tag: "Abenteuer in Ankh-Morpork", href: "discworld/", logo: "assets/logos/discworld.webp", lh: 30, acc: "#7fd0e8" }
  ]}
];
/* Bilder für den großen Wechsel oben (Datei, System-ID) */
window.HUB_HERO = [
  ["h-tftl", "tftl"], ["h-cosmere", "cosmere"], ["h-wake", "wake"], ["h-vaesen", "vaesen"], ["h-com", "cityofmist"],
  ["h-compass", "compass"], ["h-household", "household"], ["h-spire", "spire"], ["h-cairn", "cairn"], ["h-etr", "etr"]
];
