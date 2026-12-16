/* Giorno 25 — testi (it/en) */
registerDay(25, {
  t: "L'avventura a quattro dimensioni",
  d: "Punti nello spazio si raccolgono in rettangoli di costellazioni. Ogni riga è una piastrella rossa (x, y) sul pavimento. Un tappeto rettangolare ha due piastrelle rosse come angoli opposti e copre anche le caselle di bordo. <b>P1:</b> area massima di un tappeto. <b>P2:</b> area massima di un tappeto che non ha altre piastrelle rosse strettamente al suo interno.",
  ex: "1 1\n5 1\n5 4\n1 4\n3 2",
  kind: "rect",
  p: { ico: ["🪚", "🧰", "🔨"], tg: "🪚" },
  insp: "Four-Dimensional Adventure",
});
DAYEN[25] = {
  t: "The Four-Dimensional Adventure",
  d: "Points in space gather into rectangles of constellations. Each row is a red tile (x, y) on the floor. A rectangular rug has two red tiles as opposite corners and also covers the edge cells. <b>P1:</b> largest rug area. <b>P2:</b> largest rug area with no other red tile strictly inside it.",
};
DAYVIS[25] = {
  it: "Il rettangolo azzurro è il tappeto più grande; quello giallo tratteggiato è il migliore della Parte 2.",
  en: "The blue rectangle is the largest rug; the dashed yellow one is the best of Part 2.",
};
DAYHELP[25] = [
  "Una riga per piastrella: coordinate x e y.",
  "One row per tile: x and y coordinates.",
  "Area massima",
  "Largest area",
  "Area massima senza piastrelle dentro",
  "Largest area with no tiles inside",
];
