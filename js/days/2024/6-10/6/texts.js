/* Giorno 6 — testi (it/en) */
registerDay(6, {
  t: "Il giro del guardiano",
  d: "Il guardiano della posta gira a destra davanti agli ostacoli. Il guardiano parte da <code>^</code> verso l'alto: se davanti c'è un ostacolo <code>#</code> gira a destra, altrimenti avanza, finché esce dalla mappa. <b>P1:</b> quante caselle distinte visita. <b>P2:</b> in quante di quelle caselle (esclusa la partenza) un nuovo ostacolo lo farebbe girare in tondo per sempre.",
  ex: "....#.....\n.........#\n..........\n..#.......\n.......#..\n..........\n.#..^.....\n........#.\n#.........\n......#...",
  kind: "guard",
  p: { ico: ["✉️", "📮", "🦌"], tg: "✉️" },
  insp: "Guard Gallivant",
});
DAYEN[6] = {
  t: "Guard Gallivant",
  d: "The mailroom guard turns right in front of obstacles. The guard starts at <code>^</code> facing up: if an obstacle <code>#</code> is ahead they turn right, otherwise they step forward, until leaving the map. <b>P1:</b> how many distinct cells they visit. <b>P2:</b> in how many of those cells (excluding the start) a new obstacle would make them walk in circles forever.",
};
DAYVIS[6] = {
  it: "Le caselle luminose sono quelle visitate dal guardiano.",
  en: "Glowing cells are the ones the guard visits.",
};
DAYHELP[6] = [
  "Disegna la mappa: # ostacolo, ^ guardiano, . vuoto.",
  "Draw the map: # obstacle, ^ guard, . empty.",
  "Caselle visitate",
  "Cells visited",
  "Ostacoli che creano un giro",
  "Obstacles that create a loop",
];
