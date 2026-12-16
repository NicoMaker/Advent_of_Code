/* Giorno 18 — testi (it/en) */
registerDay(18, {
  t: "Il pesce lumaca",
  d: "I numeri del pesce lumaca si sommano riga dopo riga. Ogni riga è una sequenza di misure. Calcola le differenze tra numeri vicini, ripeti fino a ottenere tutti zeri, poi risali. <b>P1:</b> somma dei valori successivi previsti. <b>P2:</b> somma dei valori precedenti previsti.",
  ex: "0 3 6 9 12 15\n1 3 6 10 15 21\n10 13 16 21 30 45",
  kind: "extrap",
  p: { ico: ["🧸", "🪀", "🏭"], tg: "🧸" },
  insp: "Snailfish",
});
DAYEN[18] = {
  t: "Snailfish",
  d: "The snailfish numbers are added up row after row. Each row is a sequence of readings. Take differences of neighbours, repeat until all zeros, then climb back. <b>P1:</b> sum of the predicted next values. <b>P2:</b> sum of the predicted previous values.",
};
DAYVIS[18] = {
  it: "Ogni colonna è il valore successivo previsto per una riga.",
  en: "Each column is the predicted next value of a row.",
};
DAYHELP[18] = [
  "Una riga per sequenza: numeri separati da spazio.",
  "One row per sequence: numbers separated by spaces.",
  "Somma dei valori successivi",
  "Sum of next values",
  "Somma dei valori precedenti",
  "Sum of previous values",
];
