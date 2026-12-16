/* Giorno 21 — testi (it/en) */
registerDay(21, {
  t: "L'arte frattale",
  d: "Le luci di un quadro luminoso si accendono seguendo regole che si ripetono. Le luci di una griglia si accendono e spengono insieme. Una luce accesa resta accesa con 2 o 3 vicine accese (8 direzioni); una spenta si accende con esattamente 3. <b>P1:</b> luci accese dopo 3 passi. <b>P2:</b> dopo 6 passi, con i quattro angoli sempre accesi.",
  ex: ".#.#.#\n...##.\n#....#\n..#...\n#.#..#\n####..",
  kind: "life",
  p: { s1: 3, s2: 6, ico: ["⚙️", "🔧", "🔩"], tg: "⚙️" },
  insp: "Fractal Art",
});
DAYEN[21] = {
  t: "The Fractal Art",
  d: "The lights of a glowing picture switch on following repeating rules. The lights of a grid switch on and off together. A lit light stays lit with 2 or 3 lit neighbours (8 directions); an unlit one lights up with exactly 3. <b>P1:</b> lights on after 3 steps. <b>P2:</b> after 6 steps, with the four corners always lit.",
};
DAYVIS[21] = {
  it: "La mappa è lo stato dopo i passi della Parte 1; la curva conta le luci accese passo dopo passo.",
  en: "The map is the state after the Part 1 steps; the curve counts lit lights step by step.",
};
DAYHELP[21] = [
  "Tocca le caselle per accendere o spegnere le luci.",
  "Tap cells to switch lights on or off.",
  "Luci accese",
  "Lights on",
  "Luci accese (angoli fissi)",
  "Lights on (fixed corners)",
];
