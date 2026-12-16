/* Giorno 8 — testi (it/en) */
registerDay(8, {
  t: "La ricerca a sette segmenti",
  d: "Un display a sette segmenti mostra lettere: trova la prima finestra senza ripetizioni. Un segnale è una fila di lettere. <b>P1:</b> a quale posizione (contando da 1) finisce la prima serie di 5 lettere tutte diverse. <b>P2:</b> lo stesso con 9 lettere diverse.",
  ex: "mjqjpqmgbljsphdztnvjfqwrcgsmlb",
  kind: "marker",
  p: { k1: 5, k2: 9, ico: ["🏭", "🧸", "🪀"], tg: "🏭" },
  insp: "Seven Segment Search",
});
DAYEN[8] = {
  t: "Seven Segment Search",
  d: "A seven-segment display shows letters: find the first window with no repeats. A signal is a row of letters. <b>P1:</b> at which position (counting from 1) the first run of 5 all-different letters ends. <b>P2:</b> the same with 9 different letters.",
};
DAYVIS[8] = {
  it: "La striscia gialla è la prima finestra senza lettere ripetute (Parte 1).",
  en: "The yellow strip is the first window with no repeated letters (Part 1).",
};
DAYHELP[8] = [
  "Scrivi o incolla le lettere del segnale.",
  "Type or paste the signal letters.",
  "Fine della prima serie",
  "End of the first run",
  "Fine della seconda serie",
  "End of the second run",
];
