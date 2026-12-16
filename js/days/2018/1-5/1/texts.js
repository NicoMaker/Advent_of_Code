/* Giorno 1 — testi (it/en) */
registerDay(1, {
  t: "La calibrazione del tempo",
  d: "Il cronometro dell'officina segna variazioni di tempo da sommare e confrontare. Una lista di misure. <b>P1:</b> quante volte una misura supera la precedente. <b>P2:</b> quante volte la somma di 2 misure consecutive supera la somma della finestra precedente.",
  ex: "199\n200\n208\n210\n200\n207\n240\n269\n260\n263",
  kind: "window",
  p: { k: 2, ico: ["🪚", "🧰", "🔨"], tg: "🪚" },
  insp: "Chronal Calibration",
});
DAYEN[1] = {
  t: "Time Calibration",
  d: "The workshop stopwatch reports time changes to add up and compare. A list of readings. <b>P1:</b> how many times a reading exceeds the previous one. <b>P2:</b> how many times the sum of 2 consecutive readings exceeds the previous window's sum.",
};
DAYVIS[1] = {
  it: "Linea azzurra: le misure; gialla tratteggiata: la somma mobile.",
  en: "Blue line: the readings; dashed yellow: the sliding sum.",
};
DAYHELP[1] = [
  "Una misura per riga.",
  "One reading per row.",
  "Aumenti singoli",
  "Single increases",
  "Aumenti sulle finestre",
  "Window increases",
];
