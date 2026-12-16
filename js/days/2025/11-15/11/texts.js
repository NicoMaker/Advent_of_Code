/* Giorno 11 — testi (it/en) */
registerDay(11, {
  t: "Il reattore",
  d: "Il reattore ha tubi collegati: conta i percorsi. Una mappa di luoghi collegati (<code>a-b</code>, si va nei due sensi) con un <code>start</code> e un <code>end</code>. I luoghi in minuscolo si possono visitare una volta sola, quelli in MAIUSCOLO quante volte vuoi. <b>P1:</b> quanti percorsi diversi vanno da start a end. <b>P2:</b> come prima, ma un solo luogo in minuscolo (non start/end) può essere visitato due volte.",
  ex: "start-x\nx-end\nstart-Y\nY-end",
  kind: "paths",
  p: { ico: ["⚗️", "🔬", "🧪"], tg: "⚗️" },
  insp: "Reactor",
});
DAYEN[11] = {
  t: "The Reactor",
  d: "The reactor has linked pipes: count the paths. A map of linked places (<code>a-b</code>, travel works both ways) with a <code>start</code> and an <code>end</code>. Lowercase places can be visited only once, UPPERCASE ones as often as you like. <b>P1:</b> how many different paths go from start to end. <b>P2:</b> as before, but a single lowercase place (not start/end) may be visited twice.",
};
DAYVIS[11] = {
  it: "Ogni barra è il numero di collegamenti di un luogo.",
  en: "Each bar is the number of links of a place.",
};
DAYHELP[11] = [
  "Una riga per strada: i nomi dei due luoghi collegati.",
  "One row per road: the names of the two linked places.",
  "Percorsi diversi",
  "Different paths",
  "Percorsi con una visita doppia",
  "Paths with one double visit",
];
