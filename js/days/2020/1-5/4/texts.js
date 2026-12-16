/* Giorno 4 — testi (it/en) */
registerDay(4, {
  t: "L'elaborazione dei passaporti",
  d: "I passaporti hanno campi richiesti e campi trovati: conta le corrispondenze. Ogni carta ha numeri vincenti e numeri tuoi. <b>P1:</b> la carta vale 1 punto per la prima corrispondenza e raddoppia a ogni altra: somma i punti. <b>P2:</b> ogni corrispondenza vince una copia delle carte successive: quante carte hai alla fine.",
  ex: "1 2 3 | 3 4 5\n9 8 | 1 2",
  kind: "scratch",
  p: { ico: ["🚚", "🗃️", "📦"], tg: "🚚" },
  insp: "Passport Processing",
});
DAYEN[4] = {
  t: "Passport Processing",
  d: "Passports have required fields and found fields: count the matches. Each card has winning numbers and your numbers. <b>P1:</b> a card is worth 1 point for the first match and doubles for each further match: add up the points. <b>P2:</b> each match wins a copy of the following cards: how many cards do you end up with.",
};
DAYVIS[4] = {
  it: "Ogni colonna è il numero di corrispondenze di una carta.",
  en: "Each column is the number of matches of a card.",
};
DAYHELP[4] = [
  "Una riga per carta: numeri vincenti, poi i tuoi.",
  "One row per card: winning numbers, then yours.",
  "Punti totali",
  "Total points",
  "Carte totali",
  "Total cards",
];
