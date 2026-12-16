/* Giorno 6 — testi (it/en) */
registerDay(6, {
  t: "Il compattatore",
  d: "Le colonne del compattatore hanno minimo e massimo da calcolare. <b>P1:</b> per ogni riga calcola massimo − minimo e somma le righe. <b>P2:</b> per ogni riga trova i due numeri uno divisibile per l'altro e somma i quozienti.",
  ex: "12 3 7\n40 8 5 20\n6 9",
  kind: "spread",
  p: { ico: ["🔬", "🧪", "⚗️"], tg: "🔬" },
  insp: "Trash Compactor",
});
DAYEN[6] = {
  t: "The Trash Compactor",
  d: "The compactor's columns have a minimum and maximum to compute. <b>P1:</b> for each row take max − min and add the rows up. <b>P2:</b> in each row find the two numbers where one divides the other and add up the quotients.",
};
DAYVIS[6] = {
  it: "Ogni barra è lo scarto massimo − minimo di una riga; la linea mostra il totale progressivo.",
  en: "Each bar is the max − min spread of a row; the line shows the running total.",
};
DAYHELP[6] = [
  "Una riga per ogni gruppo: scrivi i numeri separati da spazio.",
  "One row per group: type the numbers separated by spaces.",
  "Somma degli scarti",
  "Sum of the spreads",
  "Somma dei quozienti",
  "Sum of the quotients",
];
