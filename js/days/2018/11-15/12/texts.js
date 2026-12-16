/* Giorno 12 — testi (it/en) */
registerDay(12, {
  t: "La sostenibilità sotterranea",
  d: "Le piante sotterranee crescono o muoiono secondo i vicini. Le luci di una griglia si accendono e spengono insieme. Una luce accesa resta accesa con 2 o 3 vicine accese (8 direzioni); una spenta si accende con esattamente 3. <b>P1:</b> luci accese dopo 5 passi. <b>P2:</b> dopo 8 passi, con i quattro angoli sempre accesi.",
  ex: ".#.#.#\n...##.\n#....#\n..#...\n#.#..#\n####..",
  kind: "life",
  p: { s1: 5, s2: 8, ico: ["🔨", "🪚", "🧰"], tg: "🔨" },
  insp: "Subterranean Sustainability",
});
DAYEN[12] = {
  t: "Underground Sustainability",
  d: "The underground plants grow or die depending on their neighbours. The lights of a grid switch on and off together. A lit light stays lit with 2 or 3 lit neighbours (8 directions); an unlit one lights up with exactly 3. <b>P1:</b> lights on after 5 steps. <b>P2:</b> after 8 steps, with the four corners always lit.",
};
DAYVIS[12] = {
  it: "La mappa è lo stato dopo i passi della Parte 1; la curva conta le luci accese passo dopo passo.",
  en: "The map is the state after the Part 1 steps; the curve counts lit lights step by step.",
};
DAYHELP[12] = [
  "Tocca le caselle per accendere o spegnere le luci.",
  "Tap cells to switch lights on or off.",
  "Luci accese",
  "Lights on",
  "Luci accese (angoli fissi)",
  "Lights on (fixed corners)",
];
