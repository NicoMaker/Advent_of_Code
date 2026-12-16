/* Giorno 16 — testi (it/en) */
registerDay(16, {
  t: "La trasmissione di frequenze difettosa",
  d: "Le frequenze ricevute vanno ricostruite prevedendo i valori successivi. Ogni riga è una sequenza di misure. Calcola le differenze tra numeri vicini, ripeti fino a ottenere tutti zeri, poi risali. <b>P1:</b> somma dei valori successivi previsti. <b>P2:</b> somma dei valori precedenti previsti.",
  ex: "0 3 6 9 12 15\n1 3 6 10 15 21\n10 13 16 21 30 45",
  kind: "extrap",
  p: { ico: ["🛰️", "🪐", "🚀"], tg: "🛰️" },
  insp: "Flawed Frequency Transmission",
});
DAYEN[16] = {
  t: "The Flawed Frequency Transmission",
  d: "The received frequencies must be rebuilt by predicting the next values. Each row is a sequence of readings. Take differences of neighbours, repeat until all zeros, then climb back. <b>P1:</b> sum of the predicted next values. <b>P2:</b> sum of the predicted previous values.",
};
DAYVIS[16] = {
  it: "Ogni colonna è il valore successivo previsto per una riga.",
  en: "Each column is the predicted next value of a row.",
};
DAYHELP[16] = [
  "Una riga per sequenza: numeri separati da spazio.",
  "One row per sequence: numbers separated by spaces.",
  "Somma dei valori successivi",
  "Sum of next values",
  "Somma dei valori precedenti",
  "Sum of previous values",
];
