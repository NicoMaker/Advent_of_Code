/* Giorno 11 — testi (it/en) */
registerDay(11, {
  t: "Il polpo Dumbo",
  d: "I polpi si illuminano uno dopo l'altro come in un gioco di luci. Le luci di una griglia si accendono e spengono insieme. Una luce accesa resta accesa con 2 o 3 vicine accese (8 direzioni); una spenta si accende con esattamente 3. <b>P1:</b> luci accese dopo 4 passi. <b>P2:</b> dopo 5 passi, con i quattro angoli sempre accesi.",
  ex: ".#.#.#\n...##.\n#....#\n..#...\n#.#..#\n####..",
  kind: "life",
  p: { s1: 4, s2: 5, ico: ["🏭", "🧸", "🪀"], tg: "🏭" },
  insp: "Dumbo Octopus",
});
DAYEN[11] = {
  t: "Dumbo Octopus",
  d: "The octopuses light up one after the other like in a game of lights. The lights of a grid switch on and off together. A lit light stays lit with 2 or 3 lit neighbours (8 directions); an unlit one lights up with exactly 3. <b>P1:</b> lights on after 4 steps. <b>P2:</b> after 5 steps, with the four corners always lit.",
};
DAYVIS[11] = {
  it: "La mappa è lo stato dopo i passi della Parte 1; la curva conta le luci accese passo dopo passo.",
  en: "The map is the state after the Part 1 steps; the curve counts lit lights step by step.",
};
DAYHELP[11] = [
  "Tocca le caselle per accendere o spegnere le luci.",
  "Tap cells to switch lights on or off.",
  "Luci accese",
  "Lights on",
  "Luci accese (angoli fissi)",
  "Lights on (fixed corners)",
];
