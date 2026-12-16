/* Giorno 15 — testi (it/en) */
registerDay(15, {
  t: "I generatori in duello",
  d: "Due generatori producono bit e il giudice confronta le colonne. Ogni riga è un numero binario. <b>P1:</b> in ogni colonna il bit più comune forma <i>gamma</i>, il meno comune <i>epsilon</i>: moltiplicali. <b>P2:</b> filtra le righe colonna per colonna tenendo il bit più comune (parità = 1) per <i>ossigeno</i> e il meno comune (parità = 0) per <i>CO₂</i>: moltiplicali.",
  ex: "101\n110\n011\n111\n100",
  kind: "bits",
  p: { ico: ["⚙️", "🔧", "🔩"], tg: "⚙️" },
  insp: "Dueling Generators",
});
DAYEN[15] = {
  t: "The Dueling Generators",
  d: "Two generators produce bits and the judge compares the columns. Each row is a binary number. <b>P1:</b> in each column the most common bit builds <i>gamma</i>, the least common <i>epsilon</i>: multiply them. <b>P2:</b> filter rows column by column keeping the most common bit (tie = 1) for <i>oxygen</i> and the least common (tie = 0) for <i>CO₂</i>: multiply them.",
};
DAYVIS[15] = {
  it: "Ogni colonna mostra quanti bit 1 ci sono: sopra metà delle righe vince l'1 per gamma.",
  en: "Each column shows how many 1 bits there are: above half of the rows, 1 wins for gamma.",
};
DAYHELP[15] = [
  "Una riga per numero: scrivi solo 0 e 1.",
  "One row per number: type only 0 and 1.",
  "Gamma × epsilon",
  "Gamma × epsilon",
  "Ossigeno × CO₂",
  "Oxygen × CO₂",
];
