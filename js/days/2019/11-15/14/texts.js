/* Giorno 14 — testi (it/en) */
registerDay(14, {
  t: "La stechiometria spaziale",
  d: "Ogni reazione chimica ha ingredienti: confronta il massimo e il minimo. <b>P1:</b> per ogni riga calcola massimo − minimo e somma le righe. <b>P2:</b> per ogni riga trova i due numeri uno divisibile per l'altro e somma i quozienti.",
  ex: "5 1 9 5\n7 5 3\n2 4 6 8",
  kind: "spread",
  p: { ico: ["🪐", "🚀", "🛰️"], tg: "🪐" },
  insp: "Space Stoichiometry",
});
DAYEN[14] = {
  t: "Space Stoichiometry",
  d: "Every chemical reaction has ingredients: compare the maximum and the minimum. <b>P1:</b> for each row take max − min and add the rows up. <b>P2:</b> in each row find the two numbers where one divides the other and add up the quotients.",
};
DAYVIS[14] = {
  it: "Ogni barra è lo scarto massimo − minimo di una riga; la linea mostra il totale progressivo.",
  en: "Each bar is the max − min spread of a row; the line shows the running total.",
};
DAYHELP[14] = [
  "Una riga per ogni gruppo: scrivi i numeri separati da spazio.",
  "One row per group: type the numbers separated by spaces.",
  "Somma degli scarti",
  "Sum of the spreads",
  "Somma dei quozienti",
  "Sum of the quotients",
];
