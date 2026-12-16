/* Giorno 17 — testi (it/en) */
registerDay(17, {
  t: "Il blocco che gira",
  d: "Il blocco gira e ogni giro inserisce nuovi numeri nel buffer. Ogni sasso ha un numero. A ogni battito: 0 diventa 1; un numero con cifre pari si divide a metà (le cifre di sinistra e di destra); altrimenti il numero è moltiplicato per 2024. <b>P1:</b> quanti sassi dopo 4 battiti. <b>P2:</b> dopo 12 battiti.",
  ex: "0\n1\n10\n99\n999",
  kind: "stones",
  p: { n1: 4, n2: 12, ico: ["🔩", "⚙️", "🔧"], tg: "🔩" },
  insp: "Spinlock",
});
DAYEN[17] = {
  t: "The Spinlock",
  d: "The lock turns and every turn inserts new numbers into the buffer. Each stone has a number. At every blink: 0 becomes 1; a number with an even count of digits splits in half (left and right digits); otherwise the number is multiplied by 2024. <b>P1:</b> how many stones after 4 blinks. <b>P2:</b> after 12 blinks.",
};
DAYVIS[17] = {
  it: "La curva è il numero di sassi dopo ogni battito.",
  en: "The curve is the number of stones after every blink.",
};
DAYHELP[17] = [
  "Un sasso per riga: scrivi il suo numero.",
  "One stone per row: type its number.",
  "Sassi dopo i battiti della Parte 1",
  "Stones after the Part 1 blinks",
  "Sassi dopo i battiti della Parte 2",
  "Stones after the Part 2 blinks",
];
