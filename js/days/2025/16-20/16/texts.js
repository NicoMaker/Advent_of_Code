/* Giorno 16 — testi (it/en) */
registerDay(16, {
  t: "La campana silenziosa",
  d: "La campana non suona, ma il suo meccanismo lascia una sequenza di segnali. Riconosci il ritmo per trovare il messaggio. Un segnale è una fila di lettere. <b>P1:</b> a quale posizione (contando da 1) finisce la prima serie di 3 lettere tutte diverse. <b>P2:</b> lo stesso con 7 lettere diverse.",
  ex: "mjqjpqmgbljsphdztnvjfqwrcgsmlb",
  kind: "marker",
  p: { k1: 3, k2: 7, ico: ["🧪", "⚗️", "🔬"], tg: "🧪" },
  extra: true,
});
DAYEN[16] = {
  t: "The Silent Bell",
  d: "The bell is silent, but its mechanism leaves a sequence of signals. Recognize the rhythm to uncover the message. A signal is a row of letters. <b>P1:</b> at which position (counting from 1) the first run of 3 all-different letters ends. <b>P2:</b> the same with 7 different letters.",
};
DAYVIS[16] = {
  it: "La striscia gialla è la prima finestra senza lettere ripetute (Parte 1).",
  en: "The yellow strip is the first window with no repeated letters (Part 1).",
};
DAYHELP[16] = [
  "Scrivi o incolla le lettere del segnale.",
  "Type or paste the signal letters.",
  "Fine della prima serie",
  "End of the first run",
  "Fine della seconda serie",
  "End of the second run",
];
