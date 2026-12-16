/* Giorno 9 — testi (it/en) */
registerDay(9, {
  t: "Il ponte di corda",
  d: "Le corde del ponte seguono la testa che si muove. Una corda di nodi: la testa si muove (R destra, L sinistra, U su, D giù) e ogni nodo segue quello davanti se si allontana di più di una casella (anche in diagonale). <b>P1:</b> quante caselle diverse tocca l'ultimo nodo con una corda di 2 nodi. <b>P2:</b> con 10 nodi.",
  ex: "R 4\nU 4\nL 3\nD 1\nR 4\nD 1\nL 5\nR 2",
  kind: "rope",
  p: { k1: 2, k2: 10, ico: ["❄️", "🧭", "⛺"], tg: "❄️" },
  insp: "Rope Bridge",
});
DAYEN[9] = {
  t: "Rope Bridge",
  d: "The bridge's ropes follow the moving head. A rope of knots: the head moves (R right, L left, U up, D down) and each knot follows the one ahead if it gets more than one cell away (diagonals included). <b>P1:</b> how many different cells the last knot touches with a rope of 2 knots. <b>P2:</b> with 10 knots.",
};
DAYVIS[9] = {
  it: "La linea è il cammino dell'ultimo nodo (Parte 2).",
  en: "The line is the path of the last knot (Part 2).",
};
DAYHELP[9] = [
  "Una riga per movimento: direzione e passi.",
  "One row per move: direction and steps.",
  "Caselle toccate (corda corta)",
  "Cells touched (short rope)",
  "Caselle toccate (corda lunga)",
  "Cells touched (long rope)",
];
