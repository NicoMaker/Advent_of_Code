/* Giorno 21 — testi (it/en) */
registerDay(21, {
  t: "La conversione cronale",
  d: "Un registro di conversione mostra i valori minimo e massimo di ogni riga. <b>P1:</b> per ogni riga calcola massimo − minimo e somma le righe. <b>P2:</b> per ogni riga trova i due numeri uno divisibile per l'altro e somma i quozienti.",
  ex: "5 9 2 8\n9 4 7 3\n3 8 6 5",
  kind: "spread",
  p: { ico: ["🔨", "🪚", "🧰"], tg: "🔨" },
  insp: "Chronal Conversion",
});
DAYEN[21] = {
  t: "Time Conversion",
  d: "A conversion log shows the minimum and maximum values of every row. <b>P1:</b> for each row take max − min and add the rows up. <b>P2:</b> in each row find the two numbers where one divides the other and add up the quotients.",
};
DAYVIS[21] = {
  it: "Ogni barra è lo scarto massimo − minimo di una riga; la linea mostra il totale progressivo.",
  en: "Each bar is the max − min spread of a row; the line shows the running total.",
};
DAYHELP[21] = [
  "Una riga per ogni gruppo: scrivi i numeri separati da spazio.",
  "One row per group: type the numbers separated by spaces.",
  "Somma degli scarti",
  "Sum of the spreads",
  "Somma dei quozienti",
  "Sum of the quotients",
];
