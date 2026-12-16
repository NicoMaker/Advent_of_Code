/* Giorno 5 — testi (it/en) */
registerDay(5, {
  t: "L'imbarco binario",
  d: "I posti sull'aereo sono numeri binari: leggi le colonne di bit. Ogni riga è un numero binario. <b>P1:</b> in ogni colonna il bit più comune forma <i>gamma</i>, il meno comune <i>epsilon</i>: moltiplicali. <b>P2:</b> filtra le righe colonna per colonna tenendo il bit più comune (parità = 1) per <i>ossigeno</i> e il meno comune (parità = 0) per <i>CO₂</i>: moltiplicali.",
  ex: "00100\n11110\n10110\n10111\n10101\n01111\n00111\n11100\n10000\n11001\n00010\n01010",
  kind: "bits",
  p: { ico: ["🗃️", "📦", "🚚"], tg: "🗃️" },
  insp: "Binary Boarding",
});
DAYEN[5] = {
  t: "Binary Boarding",
  d: "The seats on the plane are binary numbers: read the columns of bits. Each row is a binary number. <b>P1:</b> in each column the most common bit builds <i>gamma</i>, the least common <i>epsilon</i>: multiply them. <b>P2:</b> filter rows column by column keeping the most common bit (tie = 1) for <i>oxygen</i> and the least common (tie = 0) for <i>CO₂</i>: multiply them.",
};
DAYVIS[5] = {
  it: "Ogni colonna mostra quanti bit 1 ci sono: sopra metà delle righe vince l'1 per gamma.",
  en: "Each column shows how many 1 bits there are: above half of the rows, 1 wins for gamma.",
};
DAYHELP[5] = [
  "Una riga per numero: scrivi solo 0 e 1.",
  "One row per number: type only 0 and 1.",
  "Gamma × epsilon",
  "Gamma × epsilon",
  "Ossigeno × CO₂",
  "Oxygen × CO₂",
];
