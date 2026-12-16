/* Giorno 7 — testi (it/en) */
registerDay(7, {
  t: "La somma delle sue parti",
  d: "Le fasi di montaggio dipendono l'una dall'altra: quanti percorsi portano alla fine? Una mappa di luoghi collegati (<code>a-b</code>, si va nei due sensi) con un <code>start</code> e un <code>end</code>. I luoghi in minuscolo si possono visitare una volta sola, quelli in MAIUSCOLO quante volte vuoi. <b>P1:</b> quanti percorsi diversi vanno da start a end. <b>P2:</b> come prima, ma un solo luogo in minuscolo (non start/end) può essere visitato due volte.",
  ex: "start-A\nstart-b\nA-c\nA-b\nb-d\nA-end\nb-end",
  kind: "paths",
  p: { ico: ["🪚", "🧰", "🔨"], tg: "🪚" },
  insp: "The Sum of Its Parts",
});
DAYEN[7] = {
  t: "The Sum of Its Parts",
  d: "Assembly steps depend on one another: how many routes lead to the end? A map of linked places (<code>a-b</code>, travel works both ways) with a <code>start</code> and an <code>end</code>. Lowercase places can be visited only once, UPPERCASE ones as often as you like. <b>P1:</b> how many different paths go from start to end. <b>P2:</b> as before, but a single lowercase place (not start/end) may be visited twice.",
};
DAYVIS[7] = {
  it: "Ogni barra è il numero di collegamenti di un luogo.",
  en: "Each bar is the number of links of a place.",
};
DAYHELP[7] = [
  "Una riga per strada: i nomi dei due luoghi collegati.",
  "One row per road: the names of the two linked places.",
  "Percorsi diversi",
  "Different paths",
  "Percorsi con una visita doppia",
  "Paths with one double visit",
];
