/* Giorno 1 — testi (it/en) */
registerDay(1, {
  t: "L'equazione del razzo",
  d: "Ogni modulo del razzo ha bisogno di carburante: trova il punto che costa meno. Ogni slitta deve fermarsi sulla stessa posizione. <b>P1:</b> ogni passo costa 1: carburante minimo totale. <b>P2:</b> il passo n costa n (1, 2, 3…): carburante minimo totale.",
  ex: "16\n1\n2\n0\n4\n2\n7\n1\n2\n14",
  kind: "fuel",
  p: { ico: ["🛰️", "🪐", "🚀"], tg: "🛰️" },
  insp: "The Tyranny of the Rocket Equation",
});
DAYEN[1] = {
  t: "The Rocket Equation",
  d: "Every rocket module needs fuel: find the spot that costs the least. Every sleigh must stop at the same position. <b>P1:</b> each step costs 1: minimum total fuel. <b>P2:</b> the n-th step costs n (1, 2, 3…): minimum total fuel.",
};
DAYVIS[1] = {
  it: "Ogni punto è il costo totale se tutte si fermano lì; il minimo è la risposta.",
  en: "Each point is the total cost if everyone stops there; the minimum is the answer.",
};
DAYHELP[1] = [
  "Una posizione per riga.",
  "One position per row.",
  "Carburante minimo",
  "Minimum fuel",
  "Carburante minimo (costo crescente)",
  "Minimum fuel (growing cost)",
];
