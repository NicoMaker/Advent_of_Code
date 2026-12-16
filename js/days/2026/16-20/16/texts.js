/* Giorno 16 — testi (it/en): titolo, descrizione, esempio, aiuto, guida al grafico */
registerDay(16, {
  t: "Il labirinto della slitta",
  d: "La mappa ha la partenza <code>S</code>, l'arrivo <code>E</code>, strade libere <code>.</code> e muri di neve <code>#</code>. Ogni passo (su, giù, sinistra, destra) costa 1. <b>P1:</b> passi minimi da S a E senza attraversare i muri. <b>P2:</b> passi minimi se la slitta può sfondare <i>un solo</i> muro di neve durante il viaggio.",
  ex: "S.#....\n.##.##.\n...#...\n.#...#E\n.#.###.\n...#...",
  extra: true,
});

/* titolo e descrizione in inglese */
DAYEN[16] = {
  t: "The sleigh maze",
  d: "The map has the start <code>S</code>, the end <code>E</code>, free roads <code>.</code> and snow walls <code>#</code>. Each step (up, down, left, right) costs 1. <b>P1:</b> fewest steps from S to E without crossing walls. <b>P2:</b> fewest steps if the sleigh may smash <i>a single</i> snow wall during the trip.",
};

/* guida alla lettura del grafico */
DAYVIS[16] = {
  it: "Ogni casella libera mostra i passi minimi da S; le caselle luminose sono il percorso più breve della Parte 1.",
  en: "Each free cell shows the fewest steps from S; glowing cells are the shortest route of Part 1.",
};

/* aiuto sotto i campi: [consiglio IT, EN, etichetta P1 IT, EN, etichetta P2 IT, EN] */
DAYHELP[16] = [
  "Tocca le caselle per disegnare la mappa: S partenza, E arrivo, # muro, . strada.",
  "Tap cells to draw the map: S start, E end, # wall, . road.",
  "Passi minimi senza sfondare muri",
  "Fewest steps without smashing walls",
  "Passi minimi sfondando un muro",
  "Fewest steps smashing one wall",
];

/* testi del grafico di questo giorno */
addUI({
  it: {
    v16: "🟡 percorso più breve (Parte 1) · numeri = passi da S",
    l16: "Passi minimi fino a ogni casella",
  },
  en: {
    v16: "🟡 shortest route (Part 1) · numbers = steps from S",
    l16: "Fewest steps to each cell",
  },
});
