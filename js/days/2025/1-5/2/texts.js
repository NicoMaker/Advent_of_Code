/* Giorno 2 — testi (it/en) */
registerDay(2, {
  t: "Il negozio dei regali",
  d: "I codici dei regali sono cifre in cerchio: cerca quelle uguali alla successiva. <b>P1:</b> somma le cifre uguali alla cifra successiva (la lista è circolare). <b>P2:</b> somma le cifre uguali a quella dall'altra parte del cerchio.",
  ex: "12131415",
  kind: "digits",
  p: { ico: ["⚗️", "🔬", "🧪"], tg: "⚗️" },
  insp: "Gift Shop",
});
DAYEN[2] = {
  t: "Gift Shop",
  d: "The gift codes are digits in a circle: look for the ones equal to the next. <b>P1:</b> add up the digits equal to the next digit (the list is circular). <b>P2:</b> add up the digits equal to the one halfway around the circle.",
};
DAYVIS[2] = {
  it: "Le caselle gialle sono uguali alla cifra successiva; sotto vedi quante volte compare ogni cifra.",
  en: "Yellow cells equal the next digit; below you see how often each digit appears.",
};
DAYHELP[2] = [
  "Scrivi la sequenza di cifre senza spazi (es. 1122).",
  "Type the digits with no spaces (e.g. 1122).",
  "Somma con la cifra successiva",
  "Sum with the next digit",
  "Somma con la cifra opposta",
  "Sum with the opposite digit",
];
