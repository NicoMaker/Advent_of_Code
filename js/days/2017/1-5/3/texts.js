/* Giorno 3 — testi (it/en) */
registerDay(3, {
  t: "La memoria a spirale",
  d: "I nastri della macchina sono avvolti a spirale attorno a un perno centrale. I numeri vengono scritti a spirale quadrata, dal centro (1) verso l'esterno. <b>P1:</b> distanza di Manhattan del numero dal centro. <b>P2:</b> riscrivi la spirale sommando i vicini già scritti: primo valore maggiore del numero.",
  ex: "1024",
  kind: "spiral",
  p: { ico: ["⚙️", "🔧", "🔩"], tg: "⚙️" },
  insp: "Spiral Memory",
});
DAYEN[3] = {
  t: "Spiral Memory",
  d: "The machine's tapes are wound in a spiral around a central pin. Numbers are written on a square spiral, from the center (1) outwards. <b>P1:</b> Manhattan distance of the number from the center. <b>P2:</b> rewrite the spiral summing the neighbours already written: first value larger than the number.",
};
DAYVIS[3] = {
  it: "La linea è la spirale: il punto verde è il centro, il rosso la posizione del numero.",
  en: "The line is the spiral: the green dot is the center, the red one is the number's position.",
};
DAYHELP[3] = [
  "Scrivi un solo numero (da 1 in su).",
  "Type a single number (1 or more).",
  "Distanza dal centro",
  "Distance from the center",
  "Primo valore più grande",
  "First larger value",
];
