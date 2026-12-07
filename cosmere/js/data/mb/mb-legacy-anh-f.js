/* Mistborn: Legacy – Anhang F: Die Wächter (S. 262–263) */
(function(){
var G = "gal/mb-legacy/ico-l-f-";
COS.kap("mb", {
  id: "legacy-16", buch: "mb-legacy", en: "Appendix F: The Guardians", de: "Die Wächter", p: 262,
  abschnitte: [
  { id: "organisation", t: "Die Organisation", p: 262, ico: G + "organisation", b: [
    "Dieser Anhang liefert Informationen zur Organisation der Wächter aus dem Abenteuer (siehe „Organisationen“ in Kapitel 8 des Mistborn Handbook). Die Wächter sind eine Geheimgesellschaft, die den Ewigkeitsstachel schützen und sich den Vergoldeten Wenigen widersetzen will – ein Auftrag, der sich über Jahrhunderte erstreckt.",
    {t:"h4", x:"Vorrangiges Ziel der Organisation"},
    "Die Wächter bildeten sich nach den Arbeitsverhandlungen bei Kandor Construction im Jahr 1024 NR, als die vertrauten NSC der Ära-1-Gruppe begannen, sich den Vergoldeten Wenigen zu widersetzen. Der Hauptzweck der Wächter ist stets, die Gewölbekarte über die Ären hinweg zu schützen und zu bewahren – und mit ihr den Ewigkeitsstachel.",
    "Die Grundphilosophie und die Werte der Wächter werden jedoch von den Entscheidungen der Ära-1-SC in Kapitel 3 bestimmt. Jeder mögliche Leiter von Kandor Construction (Kandor, Bezryl oder Cynwise) prägt den künftigen Weg und die Prioritäten der Organisation dauerhaft. Als Projektleiter des Gewölbes und (meist) erster Beschützer der Gewölbekarte wird dieser NSC zu einem einflussreichen Anführer der Wächter. Auch Ära-1-SC, die die Schlacht um Luthadel überlebten, können für die Gründung der Wächter grundlegend werden; die Spieler können das von Merid (oder Wynn) erfahren, wenn die Ära-2-SC in die Wächter aufgenommen werden.",
    "Der volle Name der Organisation spiegelt die Prioritäten ihrer Gründer: entweder Wächter der Industrie, Wächter der Weisheit oder Wächter der Arbeit. Jede bietet andere Mitgliedsvorteile, und alle Organisationsziele, die die Wächter den Ära-2-SC stellen, sollten zu dieser Priorität passen.",
    {t:"h4", x:"Größe der Organisation"},
    "Die Organisation der Wächter beginnt mit Größe 1. Die Größe verändert sich dann durch die Taten der SC im Abenteuer. Diese Ereignisse wirken sich auf die Größe der Wächter aus:",
    {t:"ul", x:[
      "Haben die SC „Rote Morgendämmerung in Luthadel“ in Kapitel 4 erfolgreich abgeschlossen, steigt die Größe um 1.",
      "Haben die SC die Einheitsmedaille gesichert (und Bayrons Angebot nicht angenommen) in Kapitel 7, steigt die Größe um 1.",
      "Ist Merid gestorben, sinkt die Größe um 1 (mindestens 1)."
    ]},
    "Damit ist die Größe der Organisation bestimmt (mögliche Werte 1–3); sie kann sich im Lauf des Abenteuers ändern."
  ]},
  { id: "ausrichtungen", t: "Die drei Ausrichtungen", p: 262, ico: G + "ausrichtungen", b: [
    {t:"h4", x:"Wächter der Industrie"},
    "Wählte die Gruppe Kandor, räumen die Wächter in den kommenden Jahren Händler-Skaa Vorrang ein. Sie hassen den Adel, sind aber hierarchisch und pragmatisch und übersehen die Not der weniger Glücklichen.",
    {t:"dl", x:[["Rendite","Als Organisation von Händlern können die Wächter der Gruppe zinsfreie Darlehen geben. Ein Darlehen aufzunehmen erfordert einen Tag Downtime, das Geld ist üblicherweise innerhalb eines Monats zurückzuzahlen, und es kann nur ein Darlehen auf einmal bestehen. Außerdem kann ein SC, der drei Tage Downtime in einer größeren Stadt aufwendet, einen den Wächtern angeschlossenen Händler für eine bestimmte Warenart (Schusswaffen, Musikinstrumente, Metallurgenbedarf usw.) finden, der den SC einen Rabatt gewährt."]]},
    {t:"tbl", w:1, h:"Vorteile der Wächter der Industrie", head:["Größe","Darlehen","Rabatt im Laden"], rows:[
      ["1","bis 500 Boxings","5 %"],["2","bis 1.000 Boxings","10 %"],["3","bis 2.000 Boxings","20 %"],["4+","bis 4.000 Boxings","30 %"]]},
    {t:"h4", x:"Wächter der Weisheit"},
    "Wählte die Gruppe Bezryl, räumen die Wächter Informationen, historischem Zusammenhang und dem Aufbau von Bündnissen Vorrang ein. Sie sind besonnen und kenntnisreich, aber bürokratisch und langsam im Handeln.",
    {t:"dl", x:[["Wir finden es heraus","Die Organisation kann die Antwort auf jede Frage finden, sofern sie je irgendwann in Scadrials Geschichte aufgezeichnet wurde. Die SL bestimmt, wie lange die Beschaffung dauert; obskure Informationen brauchen in der Regel Tage, esoterische Wochen."]]},
    {t:"tbl", w:1, h:"Vorteile der Wächter der Weisheit", head:["Größe","Dunkelheit des Wissens","Zusätzliche Wirkung"], rows:[
      ["1","Spezialisiert, dicht oder akademisch.","—"],
      ["2","Verborgenes oder verlorenes Wissen (geringe Bedeutung oder versehentlich verloren).","Das Wissen genügt, um ein zugehöriges Ziel eines SC um 1 voranzubringen."],
      ["3","Verborgenes Wissen (hohe Bedeutung oder von Mächtigen verborgen).","Das Wissen genügt, um ein zugehöriges Ziel eines SC um 2 voranzubringen."],
      ["4+","Wissen, das in der gesamten Geschichte nur ein einziges Mal aufgezeichnet wurde.","Die Organisation kann 2 Fragen gleichzeitig erforschen."]]},
    {t:"h4", x:"Wächter der Arbeit"},
    "Wählte die Gruppe Cynwise und die Arbeiter, verfolgen die Wächter einen kollektiven, dezentralen Ansatz. Beweglich und anpassungsfähig, bevorzugen sie Vergeltung, Störung und Anonymität.",
    {t:"dl", x:[["Gemeinsame Sache","Die Wächter haben Agenten unter Arbeitern, Dienstleistern und Söldnern. In der Downtime können die SC die Wächter bitten, Agenten zu benennen, die sich in die Reihen einer feindlichen Organisation (etwa der Vergoldeten Wenigen) eingeschleust haben. In einer folgenden Szene mit dieser Organisation ergeben sich oder ziehen sich die genannte Zahl von NSC zurück, statt sich der Gruppe entgegenzustellen."]]},
    {t:"tbl", w:1, h:"Vorteile der Wächter der Arbeit", head:["Größe","Wirkung"], rows:[
      ["1","Ein Minion"],["2","Zwei Minions oder ein Rival"],["3","Vier Minions oder zwei Rivals"],["4+","Bis zu sechs Minions oder drei Rivals"]]}
  ]}
  ]
});
})();
