/* Giorno 9 — testi (it/en) */
registerDay(9, {
  t: "Il cinema",
  d: "Le piastrelle rosse del cinema formano tappeti rettangolari. Ogni riga è una piastrella rossa (x, y) sul pavimento. Un tappeto rettangolare ha due piastrelle rosse come angoli opposti e copre anche le caselle di bordo. <b>P1:</b> area massima di un tappeto. <b>P2:</b> area massima di un tappeto che non ha altre piastrelle rosse strettamente al suo interno.",
  ex: "7 1\n11 1\n11 7\n9 7\n9 5\n2 5\n2 3\n7 3",
  kind: "rect",
  p: { ico: ["🔬", "🧪", "⚗️"], tg: "🔬" },
  insp: "Movie Theater",
});
DAYEN[9] = {
  t: "The Movie Theater",
  d: "The cinema's red tiles form rectangular rugs. Each row is a red tile (x, y) on the floor. A rectangular rug has two red tiles as opposite corners and also covers the edge cells. <b>P1:</b> largest rug area. <b>P2:</b> largest rug area with no other red tile strictly inside it.",
};
DAYVIS[9] = {
  it: "Il rettangolo azzurro è il tappeto più grande; quello giallo tratteggiato è il migliore della Parte 2.",
  en: "The blue rectangle is the largest rug; the dashed yellow one is the best of Part 2.",
};
DAYHELP[9] = [
  "Una riga per piastrella: coordinate x e y.",
  "One row per tile: x and y coordinates.",
  "Area massima",
  "Largest area",
  "Area massima senza piastrelle dentro",
  "Largest area with no tiles inside",
];
