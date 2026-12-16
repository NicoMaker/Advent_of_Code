/* Giorno 13 — testi (it/en) */
registerDay(13, {
  t: "Le impronte nella neve",
  d: "Una fila di impronte attraversa il cortile del laboratorio. Segui la traccia sulla mappa per scoprire quale deposito è stato visitato. Una corda di nodi: la testa si muove (R destra, L sinistra, U su, D giù) e ogni nodo segue quello davanti se si allontana di più di una casella (anche in diagonale). <b>P1:</b> quante caselle diverse tocca l'ultimo nodo con una corda di 2 nodi. <b>P2:</b> con 6 nodi.",
  ex: "R 5\nU 8\nL 8\nD 3\nR 17\nD 10\nL 25\nU 20",
  kind: "rope",
  p: { k1: 2, k2: 6, ico: ["🧪", "⚗️", "🔬"], tg: "🧪" },
  extra: true,
});
DAYEN[13] = {
  t: "Snowy Footprints",
  d: "A trail of footprints crosses the workshop yard. Follow the map to find which store room was visited. A rope of knots: the head moves (R right, L left, U up, D down) and each knot follows the one ahead if it gets more than one cell away (diagonals included). <b>P1:</b> how many different cells the last knot touches with a rope of 2 knots. <b>P2:</b> with 6 knots.",
};
DAYVIS[13] = {
  it: "La linea è il cammino dell'ultimo nodo (Parte 2).",
  en: "The line is the path of the last knot (Part 2).",
};
DAYHELP[13] = [
  "Una riga per movimento: direzione e passi.",
  "One row per move: direction and steps.",
  "Caselle toccate (corda corta)",
  "Cells touched (short rope)",
  "Caselle toccate (corda lunga)",
  "Cells touched (long rope)",
];
