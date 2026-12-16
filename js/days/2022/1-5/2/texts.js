/* Giorno 2 — testi (it/en) */
registerDay(2, {
  t: "Sasso, carta, forbici nella neve",
  d: "Gli elfi si sfidano nella neve: calcola il punteggio di ogni round. Ogni round: la mossa dell'avversario (A sasso, B carta, C forbice) e la tua risposta X/Y/Z. Punti: 1/2/3 per sasso/carta/forbice + 0 sconfitta, 3 pareggio, 6 vittoria. <b>P1:</b> X, Y, Z sono le tue mosse (sasso, carta, forbice). <b>P2:</b> X, Y, Z sono l'esito voluto (perdere, pareggiare, vincere).",
  ex: "A Y\nB X\nC Z",
  kind: "rps",
  p: { ico: ["⛺", "❄️", "🧭"], tg: "⛺" },
  insp: "Rock Paper Scissors",
});
DAYEN[2] = {
  t: "Rock Paper Scissors in the Snow",
  d: "The elves challenge each other in the snow: work out each round's score. Each round: the opponent's move (A rock, B paper, C scissors) and your reply X/Y/Z. Points: 1/2/3 for rock/paper/scissors + 0 loss, 3 draw, 6 win. <b>P1:</b> X, Y, Z are your moves (rock, paper, scissors). <b>P2:</b> X, Y, Z are the wanted outcome (lose, draw, win).",
};
DAYVIS[2] = {
  it: "Le barre sono i punti di ogni round con le due letture.",
  en: "Bars are the points of each round under the two readings.",
};
DAYHELP[2] = [
  "Una riga per round: mossa dell'avversario e tua risposta.",
  "One row per round: opponent's move and your reply.",
  "Punteggio con le mosse",
  "Score reading moves",
  "Punteggio con gli esiti",
  "Score reading outcomes",
];
