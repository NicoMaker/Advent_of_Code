/* Giorno 2 — testi (it/en): titolo, descrizione, esempio, aiuto, guida al grafico */
registerDay(2, {
  t: "La slitta sbanda",
  d: "Istruzioni tipo <code>R5</code> (R/E, L/W, U/N, D/S). <b>P1:</b> distanza di Manhattan finale. <b>P2:</b> distanza del primo punto visitato due volte.",
  ex: "R5\nU3\nL3\nD6",
});

/* titolo e descrizione in inglese */
DAYEN[2] = {
  t: "The sleigh skids",
  d: "Instructions like <code>R5</code> (R/E, L/W, U/N, D/S). <b>P1:</b> final Manhattan distance. <b>P2:</b> distance of the first point visited twice.",
};

/* guida alla lettura del grafico */
DAYVIS[2] = {
  it: "Il percorso parte dal punto verde e termina in rosso; il cerchio bianco indica il primo punto visitato di nuovo.",
  en: "The route starts at the green point and ends in red; the white circle marks the first revisited point.",
};

/* aiuto sotto i campi: [consiglio IT, EN, etichetta P1 IT, EN, etichetta P2 IT, EN] */
DAYHELP[2] = [
  "Una riga per ogni movimento: scegli la direzione e quanti passi fa la slitta.",
  "One row per move: choose the direction and how many steps the sleigh takes.",
  "Distanza dalla partenza",
  "Distance from the start",
  "Distanza del primo punto ripassato",
  "Distance of the first revisited point",
];

/* testi del grafico e dei risultati di questo giorno */
addUI({
  it: {
    v2: "🟢 partenza · 🔴 arrivo · ⭕ primo punto ripassato",
    l2: "Distanza dalla partenza, passo dopo passo",
    l2dist: "Distanza",
  },
  en: {
    v2: "🟢 start · 🔴 end · ⭕ first point revisited",
    l2: "Distance from the start, step by step",
    l2dist: "Distance",
  },
});
