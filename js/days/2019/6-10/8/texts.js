/* Giorno 8 — testi (it/en) */
registerDay(8, {
  t: "Il formato dell'immagine spaziale",
  d: "L'immagine arriva a strati di bit: conta quali pixel sono accesi. Ogni riga è un numero binario. <b>P1:</b> in ogni colonna il bit più comune forma <i>gamma</i>, il meno comune <i>epsilon</i>: moltiplicali. <b>P2:</b> filtra le righe colonna per colonna tenendo il bit più comune (parità = 1) per <i>ossigeno</i> e il meno comune (parità = 0) per <i>CO₂</i>: moltiplicali.",
  ex: "101\n110\n011\n111\n100",
  kind: "bits",
  p: { ico: ["🪐", "🚀", "🛰️"], tg: "🪐" },
  insp: "Space Image Format",
});
DAYEN[8] = {
  t: "The Space Image Format",
  d: "The image arrives in layers of bits: count which pixels are lit. Each row is a binary number. <b>P1:</b> in each column the most common bit builds <i>gamma</i>, the least common <i>epsilon</i>: multiply them. <b>P2:</b> filter rows column by column keeping the most common bit (tie = 1) for <i>oxygen</i> and the least common (tie = 0) for <i>CO₂</i>: multiply them.",
};
DAYVIS[8] = {
  it: "Ogni colonna mostra quanti bit 1 ci sono: sopra metà delle righe vince l'1 per gamma.",
  en: "Each column shows how many 1 bits there are: above half of the rows, 1 wins for gamma.",
};
DAYHELP[8] = [
  "Una riga per numero: scrivi solo 0 e 1.",
  "One row per number: type only 0 and 1.",
  "Gamma × epsilon",
  "Gamma × epsilon",
  "Ossigeno × CO₂",
  "Oxygen × CO₂",
];
