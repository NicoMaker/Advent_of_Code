/* Giorno 21 — testi (it/en) */
registerDay(21, {
  t: "La matematica delle scimmie",
  d: "Ogni scimmia grida una formula con + e ×: calcolane il risultato. Ogni riga ha un risultato e dei numeri: <code>risultato: a b c</code>. Si possono mettere tra i numeri operatori <code>+</code> e <code>×</code>, valutati da sinistra a destra (senza priorità). <b>P1:</b> somma i risultati delle righe realizzabili. <b>P2:</b> aggiungi l'operatore di concatenazione (12 e 3 → 123).",
  ex: "190: 10 19\n3267: 81 40 27\n83: 17 5\n156: 15 6\n7290: 6 8 6 15",
  kind: "equations",
  p: { ico: ["❄️", "🧭", "⛺"], tg: "❄️" },
  insp: "Monkey Math",
});
DAYEN[21] = {
  t: "Monkey Math",
  d: "Every monkey shouts a formula with + and ×: work out the result. Each row has a result and some numbers: <code>result: a b c</code>. Between the numbers you can put <code>+</code> and <code>×</code> operators, evaluated left to right (no precedence). <b>P1:</b> add up the results of the rows that can be made. <b>P2:</b> also allow the concatenation operator (12 and 3 → 123).",
};
DAYVIS[21] = {
  it: "Verde: realizzabile con + e ×; giallo: serve la concatenazione; rosso: impossibile.",
  en: "Green: possible with + and ×; yellow: needs concatenation; red: impossible.",
};
DAYHELP[21] = [
  "Una riga per equazione: risultato e numeri.",
  "One row per equation: result and numbers.",
  "Somma con + e ×",
  "Sum with + and ×",
  "Somma con la concatenazione",
  "Sum with concatenation",
];
