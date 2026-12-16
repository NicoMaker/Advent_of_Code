/* Giorno 14 — testi (it/en) */
registerDay(14, {
  t: "L'ingranaggio fuori posto",
  d: "Gli ingranaggi sono finiti nei contenitori sbagliati. Classificali per numero di denti e trova quello che riavvia la macchina dei regali. Ogni slitta deve fermarsi sulla stessa posizione. <b>P1:</b> ogni passo costa 1: carburante minimo totale. <b>P2:</b> il passo n costa n (1, 2, 3…): carburante minimo totale.",
  ex: "3\n9\n4\n12\n6",
  kind: "fuel",
  p: { ico: ["⚗️", "🔬", "🧪"], tg: "⚗️" },
  extra: true,
});
DAYEN[14] = {
  t: "The Misplaced Gear",
  d: "The gears are in the wrong bins. Sort them by tooth count and find the one that restarts the gift machine. Every sleigh must stop at the same position. <b>P1:</b> each step costs 1: minimum total fuel. <b>P2:</b> the n-th step costs n (1, 2, 3…): minimum total fuel.",
};
DAYVIS[14] = {
  it: "Ogni punto è il costo totale se tutte si fermano lì; il minimo è la risposta.",
  en: "Each point is the total cost if everyone stops there; the minimum is the answer.",
};
DAYHELP[14] = [
  "Una posizione per riga.",
  "One position per row.",
  "Carburante minimo",
  "Minimum fuel",
  "Carburante minimo (costo crescente)",
  "Minimum fuel (growing cost)",
];
