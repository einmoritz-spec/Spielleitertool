/* Slayers – Klasse: Taktiker (Grundbuch S. 26–27) */
window.SL = window.SL || {};
SL.klassen = SL.klassen || {};

SL.klassen.taktiker = {
  name: "Taktiker", en: "Tactician", s: 26,
  intro: "Taktiker lesen ein Schlachtfeld wie ein Gelehrter ein Buch. Sie nutzen ihr Fachwissen in Taktik und Führung, um die Anstrengungen der Slayer zu koordinieren. Ohne sie sind Slayer bloß chaotische Mörder – davon sind zumindest die Taktiker überzeugt. Auch wenn ihre Kampftage hinter ihnen liegen mögen (oder nie wirklich begonnen haben), sorgt der Taktiker dafür, dass seine Verbündeten sich strategisch bewegen, während ihre Feinde ins Wanken geraten.",
  start: { lp: "8", tempo: "W4" },
  startExtra: "",
  aktionen: [
    { art: "BEREIT-AKTION", name: "Kräfte bereitmachen", en: "Ready Forces", s: 26,
      html: "<p>Nimm so viele Würfel, wie dein Fertigkeitswürfel in <b class='fw'>Taktik</b> Seiten hat, und würfle sie (ein Vorrat von 6 bei W6, ein Vorrat von 8 bei W8 und so weiter). Das ist dein Strategie-Vorrat.</p>" },
    { art: "TAKTIKER-SPEZIAL", name: "Plan ausführen", en: "Execute Plan", s: 26,
      html: "<p>Während des Kampfes kannst du ein beliebiges einzelnes Ergebnis, das ein Verbündeter oder ein Feind gewürfelt hat, während dessen Zug durch ein beliebiges Ergebnis aus deinem Strategie-Vorrat ersetzen. Ein verwendetes Ergebnis wird für den Rest des Kampfes abgelegt. Plan ausführen zählt nicht als Aktion, sondern geschieht während der Züge anderer Charaktere.</p>" },
    { art: "ANGRIFFSAKTION", name: "Hieb oder Schuss", en: "Slash or Shoot", s: 26,
      html: "<p>Würfle 1W6, um ein Ziel in Nahkampf- oder Nah-Reichweite anzugreifen. Bei einem Treffer verursachst du 1 Schaden.</p>" },
    { art: "SCHNELLAKTION", name: "Befehle erteilen", en: "Issue Orders", s: 27,
      html: "<p>Wähle einen anderen Slayer in Nah-Reichweite. Dieser Slayer darf sofort kostenlos eine Bewegungs- oder Schnellaktion ausführen.</p>" }
  ],
  zusatz: [],
  extra: [],
  basis: [
    { name: "Vorbereitung", en: "Prep", text: "Füge deinem Strategie-Vorrat 1W6 hinzu. [Kann 3-mal gewählt werden]" },
    { name: "Schwächen", en: "Weaken", text: "Du darfst in deinem Strategie-Vorrat beliebig viele W6 durch W4 ersetzen und diese würfeln." },
    { name: "Stärken", en: "Empower", text: "Du darfst in deinem Strategie-Vorrat beliebig viele W6 durch W8 ersetzen und diese würfeln." },
    { name: "Verschieben", en: "Shift", text: "Du darfst einen Würfel aus dem Strategie-Vorrat zu einem Wurf addieren oder davon abziehen, statt einen Würfel zu ersetzen." },
    { name: "Sammeln", en: "Rally", text: "Wird ein Monster getötet, würfle 1W6 und füge ihn dem Vorrat hinzu." },
    { name: "Hinterhalt", en: "Ambush", text: "Du und deine Verbündeten würfelt Tempo mit Vorteil." }
  ],
  experte: [
    { name: "Kein Pardon", en: "No Quarter", text: "Wenn du Befehle erteilen einsetzt, dürfen verbündete Slayer eine Angriffsaktion ausführen." },
    { name: "Tödliches Blei", en: "Dead Lead", text: "Verbündete Revolverhelden laden 3 Kugeln statt 2 nach." },
    { name: "Wandernder Sand", en: "Shifting Sands", text: "Verbündete Klingen führen ihren nächsten Angriff nach einem Haltungswechsel mit Vorteil aus." },
    { name: "Bei Verstand bleiben", en: "Keep Your Mind", text: "Verbündete Arkanisten treffen bei Verderbnis austreiben mit 3+." }
  ]
};
