/* Giorno 21 — testi (it/en) */
registerDay(21, {
  t: "L'avventura dello Springdroid",
  d: "Il droide salta sulle molle: conta le volte che passa dal punto zero. Un quadrante ha i numeri da 0 a 19 in cerchio e parte da 5. Ogni riga lo gira a sinistra (<code>L</code>) o a destra (<code>R</code>) di un certo numero di scatti. <b>P1:</b> quante volte il quadrante si <i>ferma</i> su 0 dopo una rotazione. <b>P2:</b> quante volte passa da 0 in totale, anche durante le rotazioni.",
  ex: "L68\nL30\nR48\nL5\nR60\nL55\nL1\nL99\nR14\nL82",
  kind: "dial",
  p: { size: 20, start: 5, ico: ["🚀", "🛰️", "🪐"], tg: "🚀" },
  insp: "Springdroid Adventure",
});
DAYEN[21] = {
  t: "The Springdroid Adventure",
  d: "The droid hops on springs: count the times it passes the zero point. A dial has the numbers 0 to 19 in a circle and starts at 5. Each row turns it left (<code>L</code>) or right (<code>R</code>) by a number of clicks. <b>P1:</b> how many times the dial <i>stops</i> on 0 after a rotation. <b>P2:</b> how many times it passes 0 in total, even during rotations.",
};
DAYVIS[21] = {
  it: "La linea è la posizione del quadrante dopo ogni rotazione.",
  en: "The line is the dial position after each rotation.",
};
DAYHELP[21] = [
  "Una riga per rotazione: scegli il verso e gli scatti.",
  "One row per rotation: choose the direction and the clicks.",
  "Fermate su 0",
  "Stops on 0",
  "Passaggi da 0",
  "Passes through 0",
];
