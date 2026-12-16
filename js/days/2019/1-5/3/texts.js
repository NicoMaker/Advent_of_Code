/* Giorno 3 — testi (it/en) */
registerDay(3, {
  t: "I fili incrociati",
  d: "Due fili partono dallo stesso punto: segui il percorso e conta le caselle toccate. Una corda di nodi: la testa si muove (R destra, L sinistra, U su, D giù) e ogni nodo segue quello davanti se si allontana di più di una casella (anche in diagonale). <b>P1:</b> quante caselle diverse tocca l'ultimo nodo con una corda di 2 nodi. <b>P2:</b> con 4 nodi.",
  ex: "R 4\nU 4\nL 3\nD 1\nR 4\nD 1\nL 5\nR 2",
  kind: "rope",
  p: { k1: 2, k2: 4, ico: ["🚀", "🛰️", "🪐"], tg: "🚀" },
  insp: "Crossed Wires",
});
DAYEN[3] = {
  t: "Crossed Wires",
  d: "Two wires leave the same point: follow the path and count the cells touched. A rope of knots: the head moves (R right, L left, U up, D down) and each knot follows the one ahead if it gets more than one cell away (diagonals included). <b>P1:</b> how many different cells the last knot touches with a rope of 2 knots. <b>P2:</b> with 4 knots.",
};
DAYVIS[3] = {
  it: "La linea è il cammino dell'ultimo nodo (Parte 2).",
  en: "The line is the path of the last knot (Part 2).",
};
DAYHELP[3] = [
  "Una riga per movimento: direzione e passi.",
  "One row per move: direction and steps.",
  "Caselle toccate (corda corta)",
  "Cells touched (short rope)",
  "Caselle toccate (corda lunga)",
  "Cells touched (long rope)",
];
