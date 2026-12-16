/* Giorno 22 — testi (it/en) */
registerDay(22, {
  t: "La mescolata veloce",
  d: "Un mazzo di carte viene mescolato girando un quadrante di posizioni. Un quadrante ha i numeri da 0 a 9 in cerchio e parte da 0. Ogni riga lo gira a sinistra (<code>L</code>) o a destra (<code>R</code>) di un certo numero di scatti. <b>P1:</b> quante volte il quadrante si <i>ferma</i> su 0 dopo una rotazione. <b>P2:</b> quante volte passa da 0 in totale, anche durante le rotazioni.",
  ex: "R10\nL60\nR50\nL100",
  kind: "dial",
  p: { size: 10, start: 0, ico: ["🛰️", "🪐", "🚀"], tg: "🛰️" },
  insp: "Slam Shuffle",
});
DAYEN[22] = {
  t: "The Slam Shuffle",
  d: "A deck of cards is shuffled by turning a dial of positions. A dial has the numbers 0 to 9 in a circle and starts at 0. Each row turns it left (<code>L</code>) or right (<code>R</code>) by a number of clicks. <b>P1:</b> how many times the dial <i>stops</i> on 0 after a rotation. <b>P2:</b> how many times it passes 0 in total, even during rotations.",
};
DAYVIS[22] = {
  it: "La linea è la posizione del quadrante dopo ogni rotazione.",
  en: "The line is the dial position after each rotation.",
};
DAYHELP[22] = [
  "Una riga per rotazione: scegli il verso e gli scatti.",
  "One row per rotation: choose the direction and the clicks.",
  "Fermate su 0",
  "Stops on 0",
  "Passaggi da 0",
  "Passes through 0",
];
