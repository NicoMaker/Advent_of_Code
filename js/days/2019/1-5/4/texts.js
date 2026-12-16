/* Giorno 4 — testi (it/en) */
registerDay(4, {
  t: "Il contenitore sicuro",
  d: "La password del contenitore è una fila di cifre con regole di ripetizione. <b>P1:</b> somma le cifre uguali alla cifra successiva (la lista è circolare). <b>P2:</b> somma le cifre uguali a quella dall'altra parte del cerchio.",
  ex: "12131415",
  kind: "digits",
  p: { ico: ["🛰️", "🪐", "🚀"], tg: "🛰️" },
  insp: "Secure Container",
});
DAYEN[4] = {
  t: "The Secure Container",
  d: "The container's password is a row of digits with repetition rules. <b>P1:</b> add up the digits equal to the next digit (the list is circular). <b>P2:</b> add up the digits equal to the one halfway around the circle.",
};
DAYVIS[4] = {
  it: "Le caselle gialle sono uguali alla cifra successiva; sotto vedi quante volte compare ogni cifra.",
  en: "Yellow cells equal the next digit; below you see how often each digit appears.",
};
DAYHELP[4] = [
  "Scrivi la sequenza di cifre senza spazi (es. 1122).",
  "Type the digits with no spaces (e.g. 1122).",
  "Somma con la cifra successiva",
  "Sum with the next digit",
  "Somma con la cifra opposta",
  "Sum with the opposite digit",
];
