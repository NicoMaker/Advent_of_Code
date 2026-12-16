/* Giorno 22 — testi (it/en) */
registerDay(22, {
  t: "Il labirinto dei modi",
  d: "Le caverne hanno profondità diverse: trova i punti bassi e i bacini. Mappa di altezze (0–9). Un <i>punto basso</i> è più basso di tutti i vicini (su, giù, sinistra, destra). <b>P1:</b> somma (altezza + 1) di tutti i punti bassi. <b>P2:</b> un <i>bacino</i> è un gruppo di caselle collegate senza i 9: moltiplica le dimensioni dei tre bacini più grandi.",
  ex: "2199943210\n3987894921\n9856789892\n8767896789\n9899965678",
  kind: "basins",
  p: { ico: ["🪚", "🧰", "🔨"], tg: "🪚" },
  insp: "Mode Maze",
});
DAYEN[22] = {
  t: "The Maze of Modes",
  d: "The caves have different depths: find the low points and basins. A map of heights (0–9). A <i>low point</i> is lower than all its neighbours (up, down, left, right). <b>P1:</b> add (height + 1) for every low point. <b>P2:</b> a <i>basin</i> is a group of connected cells without the 9s: multiply the sizes of the three largest basins.",
};
DAYVIS[22] = {
  it: "I riquadri evidenziati sono i punti bassi; l'istogramma mostra le dimensioni dei bacini.",
  en: "Highlighted cells are low points; the histogram shows basin sizes.",
};
DAYHELP[22] = [
  "Scrivi una cifra (0–9) in ogni casella della mappa.",
  "Type a digit (0–9) in each map cell.",
  "Rischio totale dei punti bassi",
  "Total risk of low points",
  "Prodotto dei 3 bacini maggiori",
  "Product of the 3 largest basins",
];
