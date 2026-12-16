/* Giorno 18 — testi (it/en) */
registerDay(18, {
  t: "Rocce bollenti",
  d: "Le rocce formano gruppi di lava: conta le regioni. Una mappa con caselle piene (<code>#</code>) e vuote. <b>P1:</b> quante caselle sono piene. <b>P2:</b> quante <i>regioni</i> ci sono, cioè gruppi di caselle piene collegate in su, giù, sinistra o destra.",
  ex: "#.#\n###\n...",
  kind: "regions",
  p: { ico: ["❄️", "🧭", "⛺"], tg: "❄️" },
  insp: "Boiling Boulders",
});
DAYEN[18] = {
  t: "Boiling Boulders",
  d: "The rocks form clusters of lava: count the regions. A map with filled (<code>#</code>) and empty cells. <b>P1:</b> how many cells are filled. <b>P2:</b> how many <i>regions</i> there are, meaning groups of filled cells connected up, down, left or right.",
};
DAYVIS[18] = {
  it: "Ogni regione ha un colore diverso; le barre sono le dimensioni delle regioni.",
  en: "Each region has a different colour; bars are region sizes.",
};
DAYHELP[18] = [
  "Tocca le caselle per riempirle o svuotarle.",
  "Tap cells to fill or empty them.",
  "Caselle piene",
  "Filled cells",
  "Regioni",
  "Regions",
];
