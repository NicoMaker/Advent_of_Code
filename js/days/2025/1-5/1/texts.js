/* Giorno 1 — testi (it/en) */
registerDay(1, {
  t: "L'ingresso segreto",
  d: "Il laboratorio si apre girando un quadrante: conta le fermate e i passaggi sullo zero. Un quadrante ha i numeri da 0 a 99 in cerchio e parte da 50. Ogni riga lo gira a sinistra (<code>L</code>) o a destra (<code>R</code>) di un certo numero di scatti. <b>P1:</b> quante volte il quadrante si <i>ferma</i> su 0 dopo una rotazione. <b>P2:</b> quante volte passa da 0 in totale, anche durante le rotazioni.",
  ex: "L68\nL30\nR48\nL5\nR60\nL55\nL1\nL99\nR14\nL82",
  kind: "dial",
  p: { size: 100, start: 50, ico: ["🧪", "⚗️", "🔬"], tg: "🧪" },
  insp: "Secret Entrance",
});
DAYEN[1] = {
  t: "Secret Entrance",
  d: "The workshop opens by turning a dial: count the stops and passes through zero. A dial has the numbers 0 to 99 in a circle and starts at 50. Each row turns it left (<code>L</code>) or right (<code>R</code>) by a number of clicks. <b>P1:</b> how many times the dial <i>stops</i> on 0 after a rotation. <b>P2:</b> how many times it passes 0 in total, even during rotations.",
};
DAYVIS[1] = {
  it: "La linea è la posizione del quadrante dopo ogni rotazione.",
  en: "The line is the dial position after each rotation.",
};
DAYHELP[1] = [
  "Una riga per rotazione: scegli il verso e gli scatti.",
  "One row per rotation: choose the direction and the clicks.",
  "Fermate su 0",
  "Stops on 0",
  "Passaggi da 0",
  "Passes through 0",
];
