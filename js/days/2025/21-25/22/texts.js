/* Giorno 22 — testi (it/en) */
registerDay(22, {
  t: "La chiave a orologeria",
  d: "Una piccola cassaforte protegge l'ultimo registro. Gli ingranaggi rivelano la combinazione quando vengono allineati. Un quadrante ha i numeri da 0 a 23 in cerchio e parte da 6. Ogni riga lo gira a sinistra (<code>L</code>) o a destra (<code>R</code>) di un certo numero di scatti. <b>P1:</b> quante volte il quadrante si <i>ferma</i> su 0 dopo una rotazione. <b>P2:</b> quante volte passa da 0 in totale, anche durante le rotazioni.",
  ex: "R10\nL60\nR50\nL100",
  kind: "dial",
  p: { size: 24, start: 6, ico: ["🧪", "⚗️", "🔬"], tg: "🧪" },
  extra: true,
});
DAYEN[22] = {
  t: "The Clockwork Key",
  d: "A small safe protects the last logbook. The gears reveal its combination when aligned. A dial has the numbers 0 to 23 in a circle and starts at 6. Each row turns it left (<code>L</code>) or right (<code>R</code>) by a number of clicks. <b>P1:</b> how many times the dial <i>stops</i> on 0 after a rotation. <b>P2:</b> how many times it passes 0 in total, even during rotations.",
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
