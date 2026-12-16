/* Giorno 25 — testi (it/en) */
registerDay(25, {
  t: "Pieno d'aria calda",
  d: "Il codice dell'ultimo pallone è una fila di cifre in cerchio. <b>P1:</b> somma le cifre uguali alla cifra successiva (la lista è circolare). <b>P2:</b> somma le cifre uguali a quella dall'altra parte del cerchio.",
  ex: "91212129",
  kind: "digits",
  p: { ico: ["🧭", "⛺", "❄️"], tg: "🧭" },
  insp: "Full of Hot Air",
});
DAYEN[25] = {
  t: "Full of Hot Air",
  d: "The last balloon's code is a row of digits in a circle. <b>P1:</b> add up the digits equal to the next digit (the list is circular). <b>P2:</b> add up the digits equal to the one halfway around the circle.",
};
DAYVIS[25] = {
  it: "Le caselle gialle sono uguali alla cifra successiva; sotto vedi quante volte compare ogni cifra.",
  en: "Yellow cells equal the next digit; below you see how often each digit appears.",
};
DAYHELP[25] = [
  "Scrivi la sequenza di cifre senza spazi (es. 1122).",
  "Type the digits with no spaces (e.g. 1122).",
  "Somma con la cifra successiva",
  "Sum with the next digit",
  "Somma con la cifra opposta",
  "Sum with the opposite digit",
];
