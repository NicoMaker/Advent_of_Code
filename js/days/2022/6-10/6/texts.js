/* Giorno 6 — testi (it/en) */
registerDay(6, {
  t: "Problemi di sintonia",
  d: "Il segnale radio è una fila di lettere: trova il primo marcatore valido. Un segnale è una fila di lettere. <b>P1:</b> a quale posizione (contando da 1) finisce la prima serie di 4 lettere tutte diverse. <b>P2:</b> lo stesso con 14 lettere diverse.",
  ex: "mjqjpqmgbljsphdztnvjfqwrcgsmlb",
  kind: "marker",
  p: { k1: 4, k2: 14, ico: ["❄️", "🧭", "⛺"], tg: "❄️" },
  insp: "Tuning Trouble",
});
DAYEN[6] = {
  t: "Tuning Trouble",
  d: "The radio signal is a row of letters: find the first valid marker. A signal is a row of letters. <b>P1:</b> at which position (counting from 1) the first run of 4 all-different letters ends. <b>P2:</b> the same with 14 different letters.",
};
DAYVIS[6] = {
  it: "La striscia gialla è la prima finestra senza lettere ripetute (Parte 1).",
  en: "The yellow strip is the first window with no repeated letters (Part 1).",
};
DAYHELP[6] = [
  "Scrivi o incolla le lettere del segnale.",
  "Type or paste the signal letters.",
  "Fine della prima serie",
  "End of the first run",
  "Fine della seconda serie",
  "End of the second run",
];
