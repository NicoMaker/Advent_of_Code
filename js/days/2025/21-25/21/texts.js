/* Giorno 21 — testi (it/en) */
registerDay(21, {
  t: "La cioccolata perfetta",
  d: "La macchina della cioccolata deve raggiungere la temperatura giusta senza sprecare ingredienti. Interpreta le letture e calibra il riscaldatore. Una lista di misure. <b>P1:</b> quante volte una misura supera la precedente. <b>P2:</b> quante volte la somma di 3 misure consecutive supera la somma della finestra precedente.",
  ex: "5\n7\n6\n9\n12\n11\n15",
  kind: "window",
  p: { k: 3, ico: ["🔬", "🧪", "⚗️"], tg: "🔬" },
  extra: true,
});
DAYEN[21] = {
  t: "Cocoa Calibration",
  d: "The cocoa machine must reach the right temperature without wasting ingredients. Read the gauges and calibrate the heater. A list of readings. <b>P1:</b> how many times a reading exceeds the previous one. <b>P2:</b> how many times the sum of 3 consecutive readings exceeds the previous window's sum.",
};
DAYVIS[21] = {
  it: "Linea azzurra: le misure; gialla tratteggiata: la somma mobile.",
  en: "Blue line: the readings; dashed yellow: the sliding sum.",
};
DAYHELP[21] = [
  "Una misura per riga.",
  "One reading per row.",
  "Aumenti singoli",
  "Single increases",
  "Aumenti sulle finestre",
  "Window increases",
];
