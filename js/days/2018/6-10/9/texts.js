/* Giorno 9 — testi (it/en) */
registerDay(9, {
  t: "La corsa dei marmi",
  d: "Gli elfi giocano con i marmi: a ogni turno i numeri cambiano e si dividono. Ogni sasso ha un numero. A ogni battito: 0 diventa 1; un numero con cifre pari si divide a metà (le cifre di sinistra e di destra); altrimenti il numero è moltiplicato per 2024. <b>P1:</b> quanti sassi dopo 6 battiti. <b>P2:</b> dopo 20 battiti.",
  ex: "125\n17",
  kind: "stones",
  p: { n1: 6, n2: 20, ico: ["🔨", "🪚", "🧰"], tg: "🔨" },
  insp: "Marble Mania",
});
DAYEN[9] = {
  t: "Marble Mania",
  d: "The elves play with marbles: every turn the numbers change and split. Each stone has a number. At every blink: 0 becomes 1; a number with an even count of digits splits in half (left and right digits); otherwise the number is multiplied by 2024. <b>P1:</b> how many stones after 6 blinks. <b>P2:</b> after 20 blinks.",
};
DAYVIS[9] = {
  it: "La curva è il numero di sassi dopo ogni battito.",
  en: "The curve is the number of stones after every blink.",
};
DAYHELP[9] = [
  "Un sasso per riga: scrivi il suo numero.",
  "One stone per row: type its number.",
  "Sassi dopo i battiti della Parte 1",
  "Stones after the Part 1 blinks",
  "Sassi dopo i battiti della Parte 2",
  "Stones after the Part 2 blinks",
];
