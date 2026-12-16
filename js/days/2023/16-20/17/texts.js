/* Giorno 17 — testi (it/en) */
registerDay(17, {
  t: "Il crogiolo goffo",
  d: "Il crogiolo sposta lava tra punti bassi e bacini. Mappa di altezze (0–9). Un <i>punto basso</i> è più basso di tutti i vicini (su, giù, sinistra, destra). <b>P1:</b> somma (altezza + 1) di tutti i punti bassi. <b>P2:</b> un <i>bacino</i> è un gruppo di caselle collegate senza i 9: moltiplica le dimensioni dei tre bacini più grandi.",
  ex: "1234\n2993\n1239",
  kind: "basins",
  p: { ico: ["🕯️", "💡", "🏘️"], tg: "🕯️" },
  insp: "Clumsy Crucible",
});
DAYEN[17] = {
  t: "Clumsy Crucible",
  d: "The crucible moves lava between low points and basins. A map of heights (0–9). A <i>low point</i> is lower than all its neighbours (up, down, left, right). <b>P1:</b> add (height + 1) for every low point. <b>P2:</b> a <i>basin</i> is a group of connected cells without the 9s: multiply the sizes of the three largest basins.",
};
DAYVIS[17] = {
  it: "I riquadri evidenziati sono i punti bassi; l'istogramma mostra le dimensioni dei bacini.",
  en: "Highlighted cells are low points; the histogram shows basin sizes.",
};
DAYHELP[17] = [
  "Scrivi una cifra (0–9) in ogni casella della mappa.",
  "Type a digit (0–9) in each map cell.",
  "Rischio totale dei punti bassi",
  "Total risk of low points",
  "Prodotto dei 3 bacini maggiori",
  "Product of the 3 largest basins",
];
