/* Giorno 9 — testi (it/en) */
registerDay(9, {
  t: "Il potenziamento dei sensori",
  d: "I sensori della nave leggono valori che salgono e scendono. Una lista di misure. <b>P1:</b> quante volte una misura supera la precedente. <b>P2:</b> quante volte la somma di 4 misure consecutive supera la somma della finestra precedente.",
  ex: "199\n200\n208\n210\n200\n207\n240\n269\n260\n263",
  kind: "window",
  p: { k: 4, ico: ["🚀", "🛰️", "🪐"], tg: "🚀" },
  insp: "Sensor Boost",
});
DAYEN[9] = {
  t: "The Sensor Boost",
  d: "The ship's sensors read values that rise and fall. A list of readings. <b>P1:</b> how many times a reading exceeds the previous one. <b>P2:</b> how many times the sum of 4 consecutive readings exceeds the previous window's sum.",
};
DAYVIS[9] = {
  it: "Linea azzurra: le misure; gialla tratteggiata: la somma mobile.",
  en: "Blue line: the readings; dashed yellow: the sliding sum.",
};
DAYHELP[9] = [
  "Una misura per riga.",
  "One reading per row.",
  "Aumenti singoli",
  "Single increases",
  "Aumenti sulle finestre",
  "Window increases",
];
