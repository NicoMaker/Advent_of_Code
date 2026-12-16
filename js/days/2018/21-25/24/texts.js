/* Giorno 24 — testi (it/en) */
registerDay(24, {
  t: "Il simulatore del sistema immunitario",
  d: "Due eserciti confrontano i loro numeri: contano le corrispondenze. Ogni carta ha numeri vincenti e numeri tuoi. <b>P1:</b> la carta vale 1 punto per la prima corrispondenza e raddoppia a ogni altra: somma i punti. <b>P2:</b> ogni corrispondenza vince una copia delle carte successive: quante carte hai alla fine.",
  ex: "41 48 83 86 17 | 83 86 6 31 17 9 48 53\n13 32 20 16 61 | 61 30 68 82 17 32 24 19\n1 21 53 59 44 | 69 82 63 72 16 21 14 1\n41 92 73 84 69 | 59 84 76 51 58 5 54 83",
  kind: "scratch",
  p: { ico: ["🔨", "🪚", "🧰"], tg: "🔨" },
  insp: "Immune System Simulator 20XX",
});
DAYEN[24] = {
  t: "The Immune System Simulator",
  d: "Two armies compare their numbers: they count the matches. Each card has winning numbers and your numbers. <b>P1:</b> a card is worth 1 point for the first match and doubles for each further match: add up the points. <b>P2:</b> each match wins a copy of the following cards: how many cards do you end up with.",
};
DAYVIS[24] = {
  it: "Ogni colonna è il numero di corrispondenze di una carta.",
  en: "Each column is the number of matches of a card.",
};
DAYHELP[24] = [
  "Una riga per carta: numeri vincenti, poi i tuoi.",
  "One row per card: winning numbers, then yours.",
  "Punti totali",
  "Total points",
  "Carte totali",
  "Total cards",
];
