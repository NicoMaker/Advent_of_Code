/* Giorno 17 — testi (it/en) */
registerDay(17, {
  t: "I cubi di Conway",
  d: "Una griglia di cubi si accende e si spegne come un gioco della vita. Le luci di una griglia si accendono e spengono insieme. Una luce accesa resta accesa con 2 o 3 vicine accese (8 direzioni); una spenta si accende con esattamente 3. <b>P1:</b> luci accese dopo 3 passi. <b>P2:</b> dopo 6 passi, con i quattro angoli sempre accesi.",
  ex: ".#.#.#\n...##.\n#....#\n..#...\n#.#..#\n####..",
  kind: "life",
  p: { s1: 3, s2: 6, ico: ["🗃️", "📦", "🚚"], tg: "🗃️" },
  insp: "Conway Cubes",
});
DAYEN[17] = {
  t: "Conway Cubes",
  d: "A grid of cubes switches on and off like a game of life. The lights of a grid switch on and off together. A lit light stays lit with 2 or 3 lit neighbours (8 directions); an unlit one lights up with exactly 3. <b>P1:</b> lights on after 3 steps. <b>P2:</b> after 6 steps, with the four corners always lit.",
};
DAYVIS[17] = {
  it: "La mappa è lo stato dopo i passi della Parte 1; la curva conta le luci accese passo dopo passo.",
  en: "The map is the state after the Part 1 steps; the curve counts lit lights step by step.",
};
DAYHELP[17] = [
  "Tocca le caselle per accendere o spegnere le luci.",
  "Tap cells to switch lights on or off.",
  "Luci accese",
  "Lights on",
  "Luci accese (angoli fissi)",
  "Lights on (fixed corners)",
];
