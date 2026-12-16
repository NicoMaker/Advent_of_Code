/* Giorno 14 — testi (it/en) */
registerDay(14, {
  t: "Il disco parabolico",
  d: "Il disco riflettente ha altezze diverse: quali punti sono esposti? Mappa di altezze (0–9). Un albero è <i>visibile</i> se, da almeno un lato, tutti gli alberi fino al bordo sono più bassi. <b>P1:</b> quanti alberi sono visibili. <b>P2:</b> il <i>punteggio panoramico</i> di un albero è il prodotto dei suoi quattro campi visivi (si ferma al primo albero uguale o più alto): trova il massimo.",
  ex: "1231\n3042\n2112",
  kind: "trees",
  p: { ico: ["🕯️", "💡", "🏘️"], tg: "🕯️" },
  insp: "Parabolic Reflector Dish",
});
DAYEN[14] = {
  t: "Parabolic Reflector Dish",
  d: "The reflector dish has different heights: which points are exposed? A map of heights (0–9). A tree is <i>visible</i> if, from at least one side, every tree up to the edge is shorter. <b>P1:</b> how many trees are visible. <b>P2:</b> a tree's <i>scenic score</i> is the product of its four viewing distances (stopping at the first tree of equal or greater height): find the maximum.",
};
DAYVIS[14] = {
  it: "Le caselle luminose sono alberi visibili dall'esterno.",
  en: "Glowing cells are trees visible from outside.",
};
DAYHELP[14] = [
  "Scrivi l'altezza (0–9) di ogni albero.",
  "Type the height (0–9) of each tree.",
  "Alberi visibili",
  "Visible trees",
  "Miglior punteggio panoramico",
  "Best scenic score",
];
