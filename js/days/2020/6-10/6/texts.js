/* Giorno 6 — testi (it/en) */
registerDay(6, {
  t: "La dogana su misura",
  d: "Ogni gruppo di viaggiatori ha risposto a domande: cerca le lettere in comune. Ogni riga è uno zaino: la prima metà è lo scomparto sinistro, la seconda il destro. Priorità: a–z valgono 1–26, A–Z valgono 27–52. <b>P1:</b> in ogni zaino trova la lettera presente in entrambi gli scomparti e somma le priorità. <b>P2:</b> ogni tre zaini trova la lettera comune a tutti e tre e somma le priorità.",
  ex: "vJrwpWtwJgWrhcsFMMfFFhFp\njqHRNqRjqzjGDLGLrsFMfFZSrLrFZsSL\nPmmdzqPrVvPwwTWBwg\nwMqvLMZHhHMvwLHjbvcjnnSBnvTQFn\nttgJtRGJQctTZtZT\nCrZsJsPPZsGzwwsLwLmpwMDw",
  kind: "rucksack",
  p: { ico: ["📦", "🚚", "🗃️"], tg: "📦" },
  insp: "Custom Customs",
});
DAYEN[6] = {
  t: "Custom Customs",
  d: "Each group of travellers answered questions: look for the common letters. Each row is a rucksack: the first half is the left compartment, the second the right one. Priorities: a–z are worth 1–26, A–Z are worth 27–52. <b>P1:</b> in each rucksack find the letter in both compartments and add the priorities. <b>P2:</b> every three rucksacks find the letter common to all three and add the priorities.",
};
DAYVIS[6] = {
  it: "Ogni barra è la priorità della lettera in comune in uno zaino (Parte 1).",
  en: "Each bar is the priority of the shared letter in a rucksack (Part 1).",
};
DAYHELP[6] = [
  "Una riga per zaino: scrivi le lettere senza spazi.",
  "One row per rucksack: type the letters with no spaces.",
  "Somma priorità (due scomparti)",
  "Priority sum (two compartments)",
  "Somma priorità (gruppi di tre)",
  "Priority sum (groups of three)",
];
