/* Giorno 25 — testi (it/en) */
registerDay(25, {
  t: "Il rompi-combinazione",
  d: "La cassaforte si apre girando una ghiera: conta i passaggi sullo zero. Un quadrante ha i numeri da 0 a 39 in cerchio e parte da 7. Ogni riga lo gira a sinistra (<code>L</code>) o a destra (<code>R</code>) di un certo numero di scatti. <b>P1:</b> quante volte il quadrante si <i>ferma</i> su 0 dopo una rotazione. <b>P2:</b> quante volte passa da 0 in totale, anche durante le rotazioni.",
  ex: "R10\nL60\nR50\nL100",
  kind: "dial",
  p: { size: 40, start: 7, ico: ["🚚", "🗃️", "📦"], tg: "🚚" },
  insp: "Combo Breaker",
});
DAYEN[25] = {
  t: "The Combo Breaker",
  d: "The safe opens by turning a ring: count the passes through zero. A dial has the numbers 0 to 39 in a circle and starts at 7. Each row turns it left (<code>L</code>) or right (<code>R</code>) by a number of clicks. <b>P1:</b> how many times the dial <i>stops</i> on 0 after a rotation. <b>P2:</b> how many times it passes 0 in total, even during rotations.",
};
DAYVIS[25] = {
  it: "La linea è la posizione del quadrante dopo ogni rotazione.",
  en: "The line is the dial position after each rotation.",
};
DAYHELP[25] = [
  "Una riga per rotazione: scegli il verso e gli scatti.",
  "One row per rotation: choose the direction and the clicks.",
  "Fermate su 0",
  "Stops on 0",
  "Passaggi da 0",
  "Passes through 0",
];
