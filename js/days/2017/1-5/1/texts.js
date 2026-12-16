/* Giorno 1 — testi (it/en) */
registerDay(1, {
  t: "Il codice a cerchio",
  d: "Il lucchetto della macchina mostra una fila di cifre disposte in cerchio. <b>P1:</b> somma le cifre uguali alla cifra successiva (la lista è circolare). <b>P2:</b> somma le cifre uguali a quella dall'altra parte del cerchio.",
  ex: "1122",
  kind: "digits",
  p: { ico: ["🔧", "🔩", "⚙️"], tg: "🔧" },
  insp: "Inverse Captcha",
});
DAYEN[1] = {
  t: "The Circular Code",
  d: "The machine's lock shows a row of digits arranged in a circle. <b>P1:</b> add up the digits equal to the next digit (the list is circular). <b>P2:</b> add up the digits equal to the one halfway around the circle.",
};
DAYVIS[1] = {
  it: "Le caselle gialle sono uguali alla cifra successiva; sotto vedi quante volte compare ogni cifra.",
  en: "Yellow cells equal the next digit; below you see how often each digit appears.",
};
DAYHELP[1] = [
  "Scrivi la sequenza di cifre senza spazi (es. 1122).",
  "Type the digits with no spaces (e.g. 1122).",
  "Somma con la cifra successiva",
  "Sum with the next digit",
  "Somma con la cifra opposta",
  "Sum with the opposite digit",
];
