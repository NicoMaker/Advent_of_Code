/* Giorno 5 — testi (it/en): titolo, descrizione, esempio, aiuto, guida al grafico */
registerDay(5, {
  t: "Slalom tra gli abeti",
  d: "Mappa infinita a destra: <code>#</code> è un abete. <b>P1:</b> abeti incontrati con pendenza (3,1). <b>P2:</b> prodotto dei conteggi per (1,1) (3,1) (5,1) (7,1) (1,2).",
  ex: "..##.......\n#...#...#..\n.#....#..#.\n..#.#...#.#\n.#...##..#.\n..#.##.....\n.#.#.#....#\n.#........#\n#.##...#...\n#...##....#\n.#..#...#.#",
});

/* titolo e descrizione in inglese */
DAYEN[5] = {
  t: "Slalom through the firs",
  d: "Map repeating endlessly to the right: <code>#</code> is a fir. <b>P1:</b> firs hit with slope (3,1). <b>P2:</b> product of the counts for (1,1) (3,1) (5,1) (7,1) (1,2).",
};

/* guida alla lettura del grafico */
DAYVIS[5] = {
  it: "La mappa mostra il percorso della slitta e gli abeti incontrati; le barre confrontano gli abeti per pendenza.",
  en: "The map shows the sleigh's route and hit trees; the bars compare tree counts by slope.",
};

/* aiuto sotto i campi: [consiglio IT, EN, etichetta P1 IT, EN, etichetta P2 IT, EN] */
DAYHELP[5] = [
  "Disegna la mappa: tocca le caselle per mettere o togliere gli abeti.",
  "Draw the map: tap the cells to add or remove firs.",
  "Abeti colpiti (3,1)",
  "Firs hit (3,1)",
  "Prodotto di 5 pendenze",
  "Product of 5 slopes",
];

/* testi del grafico e dei risultati di questo giorno */
addUI({
  it: {
    v5: "Percorso (3,1): ⛷ libero · 💥 abete colpito",
    l5: "Abeti colpiti riga dopo riga, per pendenza",
  },
  en: {
    v5: "Path (3,1): ⛷ free · 💥 fir hit",
    l5: "Trees hit row by row, per slope",
  },
});
