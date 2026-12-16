/* Giorno 10 — testi (it/en) */
registerDay(10, {
  t: "Le stelle si allineano",
  d: "Le stelle mobili si ritrovano allineate quando il costo di spostarle è minimo. Ogni slitta deve fermarsi sulla stessa posizione. <b>P1:</b> ogni passo costa 1: carburante minimo totale. <b>P2:</b> il passo n costa n (1, 2, 3…): carburante minimo totale.",
  ex: "3\n9\n4\n12\n6",
  kind: "fuel",
  p: { ico: ["🪚", "🧰", "🔨"], tg: "🪚" },
  insp: "The Stars Align",
});
DAYEN[10] = {
  t: "The Stars Align",
  d: "The moving stars line up when the cost of moving them is minimal. Every sleigh must stop at the same position. <b>P1:</b> each step costs 1: minimum total fuel. <b>P2:</b> the n-th step costs n (1, 2, 3…): minimum total fuel.",
};
DAYVIS[10] = {
  it: "Ogni punto è il costo totale se tutte si fermano lì; il minimo è la risposta.",
  en: "Each point is the total cost if everyone stops there; the minimum is the answer.",
};
DAYHELP[10] = [
  "Una posizione per riga.",
  "One position per row.",
  "Carburante minimo",
  "Minimum fuel",
  "Carburante minimo (costo crescente)",
  "Minimum fuel (growing cost)",
];
