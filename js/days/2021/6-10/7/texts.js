/* Giorno 7 — testi (it/en) */
registerDay(7, {
  t: "Il tradimento delle balene",
  d: "Le sonde si allineano sulla stessa posizione e consumano carburante. Ogni slitta deve fermarsi sulla stessa posizione. <b>P1:</b> ogni passo costa 1: carburante minimo totale. <b>P2:</b> il passo n costa n (1, 2, 3…): carburante minimo totale.",
  ex: "16\n1\n2\n0\n4\n2\n7\n1\n2\n14",
  kind: "fuel",
  p: { ico: ["🪀", "🏭", "🧸"], tg: "🪀" },
  insp: "The Treachery of Whales",
});
DAYEN[7] = {
  t: "The Treachery of Whales",
  d: "The probes line up on the same position and burn fuel. Every sleigh must stop at the same position. <b>P1:</b> each step costs 1: minimum total fuel. <b>P2:</b> the n-th step costs n (1, 2, 3…): minimum total fuel.",
};
DAYVIS[7] = {
  it: "Ogni punto è il costo totale se tutte si fermano lì; il minimo è la risposta.",
  en: "Each point is the total cost if everyone stops there; the minimum is the answer.",
};
DAYHELP[7] = [
  "Una posizione per riga.",
  "One position per row.",
  "Carburante minimo",
  "Minimum fuel",
  "Carburante minimo (costo crescente)",
  "Minimum fuel (growing cost)",
];
