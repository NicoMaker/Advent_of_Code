/* Giorno 2 — testi (it/en) */
registerDay(2, {
  t: "Il registro dei contatori",
  d: "Ogni riga del registro elenca le letture di un contatore a ingranaggi. <b>P1:</b> per ogni riga calcola massimo − minimo e somma le righe. <b>P2:</b> per ogni riga trova i due numeri uno divisibile per l'altro e somma i quozienti.",
  ex: "5 1 9 5\n7 5 3\n2 4 6 8",
  kind: "spread",
  p: { ico: ["🔩", "⚙️", "🔧"], tg: "🔩" },
  insp: "Corruption Checksum",
});
DAYEN[2] = {
  t: "The Counter Ledger",
  d: "Each ledger row lists the readings of a gear counter. <b>P1:</b> for each row take max − min and add the rows up. <b>P2:</b> in each row find the two numbers where one divides the other and add up the quotients.",
};
DAYVIS[2] = {
  it: "Ogni barra è lo scarto massimo − minimo di una riga; la linea mostra il totale progressivo.",
  en: "Each bar is the max − min spread of a row; the line shows the running total.",
};
DAYHELP[2] = [
  "Una riga per ogni gruppo: scrivi i numeri separati da spazio.",
  "One row per group: type the numbers separated by spaces.",
  "Somma degli scarti",
  "Sum of the spreads",
  "Somma dei quozienti",
  "Sum of the quotients",
];
