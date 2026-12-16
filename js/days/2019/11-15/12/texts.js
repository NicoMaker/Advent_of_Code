/* Giorno 12 — testi (it/en) */
registerDay(12, {
  t: "Il problema degli N corpi",
  d: "Quattro lune si muovono e si trasformano a ogni passo. Ogni sasso ha un numero. A ogni battito: 0 diventa 1; un numero con cifre pari si divide a metà (le cifre di sinistra e di destra); altrimenti il numero è moltiplicato per 2024. <b>P1:</b> quanti sassi dopo 5 battiti. <b>P2:</b> dopo 15 battiti.",
  ex: "125\n17",
  kind: "stones",
  p: { n1: 5, n2: 15, ico: ["🚀", "🛰️", "🪐"], tg: "🚀" },
  insp: "The N-Body Problem",
});
DAYEN[12] = {
  t: "The N-Body Problem",
  d: "Four moons move and change at every step. Each stone has a number. At every blink: 0 becomes 1; a number with an even count of digits splits in half (left and right digits); otherwise the number is multiplied by 2024. <b>P1:</b> how many stones after 5 blinks. <b>P2:</b> after 15 blinks.",
};
DAYVIS[12] = {
  it: "La curva è il numero di sassi dopo ogni battito.",
  en: "The curve is the number of stones after every blink.",
};
DAYHELP[12] = [
  "Un sasso per riga: scrivi il suo numero.",
  "One stone per row: type its number.",
  "Sassi dopo i battiti della Parte 1",
  "Stones after the Part 1 blinks",
  "Sassi dopo i battiti della Parte 2",
  "Stones after the Part 2 blinks",
];
