/* Giorno 10 — testi (it/en) */
registerDay(10, {
  t: "La fabbrica",
  d: "Le macchine della fabbrica combinano numeri con + e ×. Ogni riga ha un risultato e dei numeri: <code>risultato: a b c</code>. Si possono mettere tra i numeri operatori <code>+</code> e <code>×</code>, valutati da sinistra a destra (senza priorità). <b>P1:</b> somma i risultati delle righe realizzabili. <b>P2:</b> aggiungi l'operatore di concatenazione (12 e 3 → 123).",
  ex: "20: 4 5\n21: 3 7\n48: 4 8",
  kind: "equations",
  p: { ico: ["🧪", "⚗️", "🔬"], tg: "🧪" },
  insp: "Factory",
});
DAYEN[10] = {
  t: "The Factory",
  d: "The factory machines combine numbers with + and ×. Each row has a result and some numbers: <code>result: a b c</code>. Between the numbers you can put <code>+</code> and <code>×</code> operators, evaluated left to right (no precedence). <b>P1:</b> add up the results of the rows that can be made. <b>P2:</b> also allow the concatenation operator (12 and 3 → 123).",
};
DAYVIS[10] = {
  it: "Verde: realizzabile con + e ×; giallo: serve la concatenazione; rosso: impossibile.",
  en: "Green: possible with + and ×; yellow: needs concatenation; red: impossible.",
};
DAYHELP[10] = [
  "Una riga per equazione: risultato e numeri.",
  "One row per equation: result and numbers.",
  "Somma con + e ×",
  "Sum with + and ×",
  "Somma con la concatenazione",
  "Sum with concatenation",
];
