/* Giorno 19 — testi (it/en) */
registerDay(19, {
  t: "La sequenza degli addobbi",
  d: "Una fila di decorazioni è rimasta incompleta. Scopri la regola della sequenza e scegli gli addobbi mancanti. Ogni riga è una sequenza di misure. Calcola le differenze tra numeri vicini, ripeti fino a ottenere tutti zeri, poi risali. <b>P1:</b> somma dei valori successivi previsti. <b>P2:</b> somma dei valori precedenti previsti.",
  ex: "2 4 6 8\n5 5 5 5",
  kind: "extrap",
  p: { ico: ["🧪", "⚗️", "🔬"], tg: "🧪" },
  extra: true,
});
DAYEN[19] = {
  t: "Ornament Workshop",
  d: "A row of decorations is unfinished. Find the sequence rule and choose the missing ornaments. Each row is a sequence of readings. Take differences of neighbours, repeat until all zeros, then climb back. <b>P1:</b> sum of the predicted next values. <b>P2:</b> sum of the predicted previous values.",
};
DAYVIS[19] = {
  it: "Ogni colonna è il valore successivo previsto per una riga.",
  en: "Each column is the predicted next value of a row.",
};
DAYHELP[19] = [
  "Una riga per sequenza: numeri separati da spazio.",
  "One row per sequence: numbers separated by spaces.",
  "Somma dei valori successivi",
  "Sum of next values",
  "Somma dei valori precedenti",
  "Sum of previous values",
];
