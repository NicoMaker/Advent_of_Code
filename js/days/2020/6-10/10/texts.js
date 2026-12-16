/* Giorno 10 — testi (it/en) */
registerDay(10, {
  t: "La serie di adattatori",
  d: "Gli adattatori vanno collegati in ordine: conta gli aumenti tra i valori. Una lista di misure. <b>P1:</b> quante volte una misura supera la precedente. <b>P2:</b> quante volte la somma di 2 misure consecutive supera la somma della finestra precedente.",
  ex: "5\n7\n6\n9\n12\n11\n15",
  kind: "window",
  p: { k: 2, ico: ["🚚", "🗃️", "📦"], tg: "🚚" },
  insp: "Adapter Array",
});
DAYEN[10] = {
  t: "Adapter Array",
  d: "Adapters must be plugged in order: count the increases between values. A list of readings. <b>P1:</b> how many times a reading exceeds the previous one. <b>P2:</b> how many times the sum of 2 consecutive readings exceeds the previous window's sum.",
};
DAYVIS[10] = {
  it: "Linea azzurra: le misure; gialla tratteggiata: la somma mobile.",
  en: "Blue line: the readings; dashed yellow: the sliding sum.",
};
DAYHELP[10] = [
  "Una misura per riga.",
  "One reading per row.",
  "Aumenti singoli",
  "Single increases",
  "Aumenti sulle finestre",
  "Window increases",
];
