/* Giorno 20 — testi (it/en) */
registerDay(20, {
  t: "Lo sciame di particelle",
  d: "Le particelle dello sciame sono punti da collegare con cavi corti. Ogni riga è la posizione (x, y) di una lampadina da collegare con un cavo. Si collegano le coppie dalla più vicina alla più lontana. <b>P1:</b> dopo le prime 4 coppie considerate, moltiplica le dimensioni dei tre gruppi più grandi. <b>P2:</b> continua finché tutte le lampadine formano un gruppo solo: moltiplica le coordinate x delle due lampadine dell'ultimo cavo.",
  ex: "1 1\n2 1\n8 7\n9 8\n5 5\n20 3\n21 4",
  kind: "mst",
  p: { k: 4, ico: ["🔩", "⚙️", "🔧"], tg: "🔩" },
  insp: "Particle Swarm",
});
DAYEN[20] = {
  t: "The Particle Swarm",
  d: "The swarm's particles are points to link with short cables. Each row is the position (x, y) of a bulb to link with a cable. Pairs are linked from the closest to the farthest. <b>P1:</b> after the first 4 pairs considered, multiply the sizes of the three largest groups. <b>P2:</b> keep going until all bulbs form a single group: multiply the x coordinates of the two bulbs of the last cable.",
};
DAYVIS[20] = {
  it: "Le linee sono i cavi che servono per collegare tutto (i più corti possibile).",
  en: "Lines are the cables needed to link everything (as short as possible).",
};
DAYHELP[20] = [
  "Una riga per lampadina: coordinate x e y.",
  "One row per bulb: x and y coordinates.",
  "Prodotto dei 3 gruppi maggiori",
  "Product of the 3 largest groups",
  "Prodotto delle x dell'ultimo cavo",
  "Product of the last cable's x values",
];
