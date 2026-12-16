/* Giorno 15 — testi (it/en) */
registerDay(15, {
  t: "La recitazione turbolenta",
  d: "Gli elfi recitano numeri e ogni giro ne genera di nuovi. Ogni sasso ha un numero. A ogni battito: 0 diventa 1; un numero con cifre pari si divide a metà (le cifre di sinistra e di destra); altrimenti il numero è moltiplicato per 2024. <b>P1:</b> quanti sassi dopo 7 battiti. <b>P2:</b> dopo 18 battiti.",
  ex: "125\n17",
  kind: "stones",
  p: { n1: 7, n2: 18, ico: ["📦", "🚚", "🗃️"], tg: "📦" },
  insp: "Rambunctious Recitation",
});
DAYEN[15] = {
  t: "Rambunctious Recitation",
  d: "The elves recite numbers and every round generates new ones. Each stone has a number. At every blink: 0 becomes 1; a number with an even count of digits splits in half (left and right digits); otherwise the number is multiplied by 2024. <b>P1:</b> how many stones after 7 blinks. <b>P2:</b> after 18 blinks.",
};
DAYVIS[15] = {
  it: "La curva è il numero di sassi dopo ogni battito.",
  en: "The curve is the number of stones after every blink.",
};
DAYHELP[15] = [
  "Un sasso per riga: scrivi il suo numero.",
  "One stone per row: type its number.",
  "Sassi dopo i battiti della Parte 1",
  "Stones after the Part 1 blinks",
  "Sassi dopo i battiti della Parte 2",
  "Stones after the Part 2 blinks",
];
