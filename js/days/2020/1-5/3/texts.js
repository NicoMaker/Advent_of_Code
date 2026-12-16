/* Giorno 3 — testi (it/en) */
registerDay(3, {
  t: "La traiettoria del toboga",
  d: "Il toboga scende tra gli alberi: quali sono visibili dall'esterno? Mappa di altezze (0–9). Un albero è <i>visibile</i> se, da almeno un lato, tutti gli alberi fino al bordo sono più bassi. <b>P1:</b> quanti alberi sono visibili. <b>P2:</b> il <i>punteggio panoramico</i> di un albero è il prodotto dei suoi quattro campi visivi (si ferma al primo albero uguale o più alto): trova il massimo.",
  ex: "30373\n25512\n65332\n33549\n35390",
  kind: "trees",
  p: { ico: ["📦", "🚚", "🗃️"], tg: "📦" },
  insp: "Toboggan Trajectory",
});
DAYEN[3] = {
  t: "Toboggan Trajectory",
  d: "The toboggan slides between the trees: which are visible from outside? A map of heights (0–9). A tree is <i>visible</i> if, from at least one side, every tree up to the edge is shorter. <b>P1:</b> how many trees are visible. <b>P2:</b> a tree's <i>scenic score</i> is the product of its four viewing distances (stopping at the first tree of equal or greater height): find the maximum.",
};
DAYVIS[3] = {
  it: "Le caselle luminose sono alberi visibili dall'esterno.",
  en: "Glowing cells are trees visible from outside.",
};
DAYHELP[3] = [
  "Scrivi l'altezza (0–9) di ogni albero.",
  "Type the height (0–9) of each tree.",
  "Alberi visibili",
  "Visible trees",
  "Miglior punteggio panoramico",
  "Best scenic score",
];
