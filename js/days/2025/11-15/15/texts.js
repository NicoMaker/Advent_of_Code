/* Giorno 15 — testi (it/en) */
registerDay(15, {
  t: "Inventario di mezzanotte",
  d: "Confronta la lista delle scorte con ciò che resta sugli scaffali e individua quanti pacchi sono stati preparati. Ogni riga è uno zaino: la prima metà è lo scomparto sinistro, la seconda il destro. Priorità: a–z valgono 1–26, A–Z valgono 27–52. <b>P1:</b> in ogni zaino trova la lettera presente in entrambi gli scomparti e somma le priorità. <b>P2:</b> ogni tre zaini trova la lettera comune a tutti e tre e somma le priorità.",
  ex: "vJrwpWtwJgWrhcsFMMfFFhFp\njqHRNqRjqzjGDLGLrsFMfFZSrLrFZsSL\nPmmdzqPrVvPwwTWBwg\nwMqvLMZHhHMvwLHjbvcjnnSBnvTQFn\nttgJtRGJQctTZtZT\nCrZsJsPPZsGzwwsLwLmpwMDw",
  kind: "rucksack",
  p: { ico: ["🔬", "🧪", "⚗️"], tg: "🔬" },
  extra: true,
});
DAYEN[15] = {
  t: "Midnight Inventory",
  d: "Compare the supply list with what's left on the shelves and work out how many parcels were prepared. Each row is a rucksack: the first half is the left compartment, the second the right one. Priorities: a–z are worth 1–26, A–Z are worth 27–52. <b>P1:</b> in each rucksack find the letter in both compartments and add the priorities. <b>P2:</b> every three rucksacks find the letter common to all three and add the priorities.",
};
DAYVIS[15] = {
  it: "Ogni barra è la priorità della lettera in comune in uno zaino (Parte 1).",
  en: "Each bar is the priority of the shared letter in a rucksack (Part 1).",
};
DAYHELP[15] = [
  "Una riga per zaino: scrivi le lettere senza spazi.",
  "One row per rucksack: type the letters with no spaces.",
  "Somma priorità (due scomparti)",
  "Priority sum (two compartments)",
  "Somma priorità (gruppi di tre)",
  "Priority sum (groups of three)",
];
