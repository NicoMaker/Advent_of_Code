/* Giorno 13 — testi (it/en) */
registerDay(13, {
  t: "Gli scanner sincronizzati",
  d: "Gli scanner girano su un quadrante: servono gli istanti in cui tutti guardano lo zero. Un quadrante ha i numeri da 0 a 11 in cerchio e parte da 3. Ogni riga lo gira a sinistra (<code>L</code>) o a destra (<code>R</code>) di un certo numero di scatti. <b>P1:</b> quante volte il quadrante si <i>ferma</i> su 0 dopo una rotazione. <b>P2:</b> quante volte passa da 0 in totale, anche durante le rotazioni.",
  ex: "R10\nL60\nR50\nL100",
  kind: "dial",
  p: { size: 12, start: 3, ico: ["🔧", "🔩", "⚙️"], tg: "🔧" },
  insp: "Packet Scanners",
});
DAYEN[13] = {
  t: "The Synced Scanners",
  d: "The scanners spin around a dial: you need the moments when everyone looks at zero. A dial has the numbers 0 to 11 in a circle and starts at 3. Each row turns it left (<code>L</code>) or right (<code>R</code>) by a number of clicks. <b>P1:</b> how many times the dial <i>stops</i> on 0 after a rotation. <b>P2:</b> how many times it passes 0 in total, even during rotations.",
};
DAYVIS[13] = {
  it: "La linea è la posizione del quadrante dopo ogni rotazione.",
  en: "The line is the dial position after each rotation.",
};
DAYHELP[13] = [
  "Una riga per rotazione: scegli il verso e gli scatti.",
  "One row per rotation: choose the direction and the clicks.",
  "Fermate su 0",
  "Stops on 0",
  "Passaggi da 0",
  "Passes through 0",
];
