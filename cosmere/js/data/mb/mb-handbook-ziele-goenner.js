/* Mistborn Kap. 8 – Gönner, Organisationen, Verstecke (S. 296–301). Werte exakt, Regeltexte knapp zusammengefasst. */
COS.abs("mb", "ziele", [
  { id: "goenner", t: "Gönner", p: 296, ico: "gal/mb-handbook/full/s288-goals-rewards-elends-01", b: [
    "Ein Patron ist eine mächtige oder einflussreiche Person oder Gruppe, die dich unterstützt, solange du ihre Erwartungen erfüllst: Aufträge, Loyalität, Dienste oder ein bestimmtes Verhalten. Er kann ein Adelshaus, ein Gildenmeister, ein Hazekiller-Boss oder eine Kirche sein. Als Gegenleistung erhältst du einen bestimmten Vorteil sowie Annehmlichkeiten, die zum Tier passen.",
    {t:"tbl", h:"Patron Amenities by Tier", w:1, head:["PC Tier","Annehmlichkeiten"], rows:[
      ["1","Komfortable Unterkunft und Reisen"],["2","Wohlhabende Unterkunft und Reisen"],["3","Aristokratische Unterkunft und Reisen"],["4+","Aristokratische Unterkunft und Reisen sowie eine persönliche Unterbringung nach Wahl"]]},
    {t:"karte", n:"Beispiel-Patron: Scadrianisches Adelshaus", b:["**Pinnacles of Power:** Ein Adelshaus knüpft für dich Kontakte zu Bedeutenden.", {t:"tbl", head:["PC Tier","Noble Connections"], rows:[["1","2"],["2","3"],["3","4"],["4+","5"]]}, "Du hast so viele Verbindungen zu einflussreichen Personen, wie die Tabelle erlaubt; ihre Natur wählst du mit der SL. Niedrige Tiers: ein Lord, der dir einen Gefallen schuldet, oder ein Hausverwalter mit Zugang zu Räumen und Archiven. Ab Tier 3 kann das Haus für beliebig viele Personen bürgen oder verfügt über Mittel nach Ermessen: bis zu 250 bx {ERA1} bzw. 1.250 bx {ERA2}."]}
  ]},
  { id: "organisationen", t: "Organisationen", p: 297, ico: "gal/mb-handbook/full/s301-goals-rewards-organization-benefits-01", b: [
    {t:"bild", src:"gal/mb-handbook/full/s301-goals-rewards-organization-benefits-01", r:"r k"},
    "Manche Belohnungen sind Organisationen, denen du beitrittst oder die du gründest: eine Handelsgesellschaft, ein Verbrecherring, eine Widerstandszelle. Du beginnst als Mitglied mit den Vorteilen der Organisation. Mit der Zeit kannst du sie führen und mit Zielen ausbauen. Ihr Wachstum zeigt der Scale, der vom Tier des Anführers abhängt.",
    {t:"tbl", h:"Organization Scale", w:1, head:["Tier des Anführers","Scale","Maximal gleichzeitige Ziele"], rows:[["1","1","1"],["2","2","2"],["3","3","3"],["4","4","4"],["5","5","5"]]},
    {t:"tbl", h:"Organization Upgrades", w:1, head:["Upgrade","Wirkung"], rows:[
      ["Advanced Equipment","Die Mitglieder haben Zugriff auf besonders gute Ausrüstung."],["Expanded Contact Network","Mehr Kontakte und Informanten."],["Folk Heroes","Die Organisation genießt bei der Bevölkerung Ruhm."],["Hideout","Ein Versteck (siehe unten)."],["Recruitment","+1 Scale; höchstens 4-mal."],["Transport Network","Verbessert Reisen und Lieferwege."]]},
    {t:"h", x:"Beispielorganisationen"},
    {t:"spalten", x:[[
      {t:"karte", n:"Handelsunternehmen", b:["**Profit Margin:** Pro Monat Gewinn in bx.", {t:"tbl", head:["Scale","Ära 1","Ära 2"], rows:[["1","50","100"],["2","125","250"],["3","250","500"],["4+","500","1.000"]]}]},
      {t:"karte", n:"Verbrecherring", b:["**Criminal Connections:** Du wählst eine: Borrowed Muscle (Handlanger), Clean Getaway (sichere Flucht) oder „Courier“ Service (Botendienst), jeweils nach Scale."]},
      {t:"karte", n:"Politisches Gremium", b:["**Political Favors:** Je Scale verschaffst du dir Zugang zu einer Important Person, einem Secure Location oder einem Closed Event; höhere Scale bedeuten größere Gefallen."]}
    ],[
      {t:"karte", n:"Widerstandszelle", b:["**For the Cause {A2}** (einmal pro Szene): Du und deine Mitstreiter schöpfen Kraft aus der Sache.", {t:"tbl", head:["Scale","Wirkung"], rows:[["1","1d4 Health oder 1 Focus"],["2","1d8 Health oder 1d4 Focus"],["3","2d10 Health und 1d4 Focus, dazu Determined"],["4+","3d12 Health und 1d6 Focus, dazu Determined oder Focused"]]}]},
      {t:"karte", n:"Gesellschaftsclub", b:["**Swirling Whispers:** Ein Gerücht senkt die Cognitive- und Spiritual-Defense des Ziels um 1/2/3/4 (je Scale) und gibt dir einen Vorteil."]}
    ]]}
  ]},
  { id: "verstecke", t: "Verstecke", p: 300, ico: "gal/mb-handbook/ico-versteck", b: [
    {t:"bild", src:"gal/mb-handbook/full/s300-clubs-woodshop-01", r:"r k"},
    "Ein Versteck ist ein Ort, den du als Belohnung erhältst: ein sicherer Rückzug zwischen Abenteuern. Ein einfaches Versteck bietet bescheidene Unterkunft. Du kannst es mit Upgrades ausbauen oder, wenn es kompromittiert ist, mit Hilfe der SL verlegen.",
    {t:"tbl", h:"Hideout Upgrades", w:1, head:["Upgrade","Wirkung"], rows:[
      ["Armory","Munition auffüllen oder eine Waffe bzw. Rüstung bis 25 bx {ERA1} / 150 bx {ERA2} erhalten."],
      ["Fine Furnishings","Bis zu 3-mal: Unterkunft wird komfortabel, wohlhabend, dann aristokratisch."],
      ["Metal Stores","Eine Metallphiole bis 50 bx {ERA1} / 250 bx {ERA2}."],
      ["Mobility","Das Versteck lässt sich verlegen oder ist leicht zu verlassen."],
      ["Pantry","Ein Tag Straßenessen."],
      ["Storeroom","Ein Nicht-Waffen-Gegenstand bis 10 bx {ERA1} / 50 bx {ERA2}."],
      ["Workbench","Vorteil auf Crafting-Tests."]]}
  ]}
]);
