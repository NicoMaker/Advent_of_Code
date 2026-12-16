/* Giorno 24 — testi (it/en) */
registerDay(24, {
  t: "Le luci del laboratorio",
  d: "Le luci del laboratorio si accendono a gruppi. Ricostruisci i collegamenti per illuminare ogni postazione. Ogni riga è la posizione (x, y) di una lampadina da collegare con un cavo. Si collegano le coppie dalla più vicina alla più lontana. <b>P1:</b> dopo le prime 3 coppie considerate, moltiplica le dimensioni dei tre gruppi più grandi. <b>P2:</b> continua finché tutte le lampadine formano un gruppo solo: moltiplica le coordinate x delle due lampadine dell'ultimo cavo.",
  ex: "0 0\n3 0\n0 4\n10 10",
  kind: "mst",
  p: { k: 3, ico: ["🔬", "🧪", "⚗️"], tg: "🔬" },
  extra: true,
});
DAYEN[24] = {
  t: "Workshop Lights",
  d: "The workshop lights switch on in groups. Rebuild their connections to illuminate every station. Each row is the position (x, y) of a bulb to link with a cable. Pairs are linked from the closest to the farthest. <b>P1:</b> after the first 3 pairs considered, multiply the sizes of the three largest groups. <b>P2:</b> keep going until all bulbs form a single group: multiply the x coordinates of the two bulbs of the last cable.",
};
DAYVIS[24] = {
  it: "Le linee sono i cavi che servono per collegare tutto (i più corti possibile).",
  en: "Lines are the cables needed to link everything (as short as possible).",
};
DAYHELP[24] = [
  "Una riga per lampadina: coordinate x e y.",
  "One row per bulb: x and y coordinates.",
  "Prodotto dei 3 gruppi maggiori",
  "Product of the 3 largest groups",
  "Prodotto delle x dell'ultimo cavo",
  "Product of the last cable's x values",
];
