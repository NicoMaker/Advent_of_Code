/* Giorno 5 — testi (it/en) */
registerDay(5, {
  t: "La riduzione alchemica",
  d: "Una catena di lettere va scorsa finché compare la prima serie di segni distinti. Un segnale è una fila di lettere. <b>P1:</b> a quale posizione (contando da 1) finisce la prima serie di 4 lettere tutte diverse. <b>P2:</b> lo stesso con 8 lettere diverse.",
  ex: "bvwbjplbgvbhsrlpgdmjqwftvncz",
  kind: "marker",
  p: { k1: 4, k2: 8, ico: ["🧰", "🔨", "🪚"], tg: "🧰" },
  insp: "Alchemical Reduction",
});
DAYEN[5] = {
  t: "Alchemical Reduction",
  d: "A chain of letters must be scanned until the first run of distinct signs appears. A signal is a row of letters. <b>P1:</b> at which position (counting from 1) the first run of 4 all-different letters ends. <b>P2:</b> the same with 8 different letters.",
};
DAYVIS[5] = {
  it: "La striscia gialla è la prima finestra senza lettere ripetute (Parte 1).",
  en: "The yellow strip is the first window with no repeated letters (Part 1).",
};
DAYHELP[5] = [
  "Scrivi o incolla le lettere del segnale.",
  "Type or paste the signal letters.",
  "Fine della prima serie",
  "End of the first run",
  "Fine della seconda serie",
  "End of the second run",
];
