/* Giorno 1 — testi (it/en) */
registerDay(1, {
  t: "Le calorie della spedizione",
  d: "Ogni zaino della spedizione contiene razioni: confronta la più grande e la più piccola. <b>P1:</b> per ogni riga calcola massimo − minimo e somma le righe. <b>P2:</b> per ogni riga trova i due numeri uno divisibile per l'altro e somma i quozienti.",
  ex: "5 1 9 5\n7 5 3\n2 4 6 8",
  kind: "spread",
  p: { ico: ["🧭", "⛺", "❄️"], tg: "🧭" },
  insp: "Calorie Counting",
});
DAYEN[1] = {
  t: "Expedition Calories",
  d: "Every expedition backpack holds rations: compare the biggest and the smallest. <b>P1:</b> for each row take max − min and add the rows up. <b>P2:</b> in each row find the two numbers where one divides the other and add up the quotients.",
};
DAYVIS[1] = {
  it: "Ogni barra è lo scarto massimo − minimo di una riga; la linea mostra il totale progressivo.",
  en: "Each bar is the max − min spread of a row; the line shows the running total.",
};
DAYHELP[1] = [
  "Una riga per ogni gruppo: scrivi i numeri separati da spazio.",
  "One row per group: type the numbers separated by spaces.",
  "Somma degli scarti",
  "Sum of the spreads",
  "Somma dei quozienti",
  "Sum of the quotients",
];
