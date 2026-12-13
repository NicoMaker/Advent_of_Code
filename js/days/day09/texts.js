/* Giorno 9 — testi (it/en): titolo, descrizione, esempio, aiuto, guida al grafico */
registerDay(9, {
  t: "Colline di regali",
  d: "Mappa altezze (0-9). Un <i>punto basso</i> è più basso dei 4 vicini. <b>P1:</b> quanti sono. <b>P2:</b> somma di (altezza+1).",
  ex: "2199943210\n3987894921\n9856789892\n8767896789\n9899965678",
});

/* titolo e descrizione in inglese */
DAYEN[9] = {
  t: "Gift hills",
  d: "Height map (0-9). A <i>low point</i> is lower than its 4 neighbours. <b>P1:</b> how many there are. <b>P2:</b> sum of (height+1).",
};

/* guida alla lettura del grafico */
DAYVIS[9] = {
  it: "La mappa colora le altezze e cerchia i punti bassi; il grafico mostra quante celle ci sono per ogni altezza.",
  en: "The map colors the heights and highlights low points; the chart counts cells at each height.",
};

/* aiuto sotto i campi: [consiglio IT, EN, etichetta P1 IT, EN, etichetta P2 IT, EN] */
DAYHELP[9] = [
  "Scrivi le altezze (0–9) casella per casella, oppure scrivi/incolla la mappa intera nel campo sotto la griglia. Usa + riga / + colonna per allargarla.",
  "Type heights (0–9) cell by cell, or type/paste the whole map in the box below the grid. Use + row / + column to resize it.",
  "Punti bassi",
  "Low points",
  "Somma (altezza + 1)",
  "Sum (height + 1)",
];

/* testi del grafico e dei risultati di questo giorno */
addUI({
  it: {
    hHist: "📊 Quante colline per ogni altezza",
    l9: "Altezze riga per riga",
    l9max: "Massima",
    l9min: "Minima",
  },
  en: {
    hHist: "📊 Hills per height",
    l9: "Heights row by row",
    l9max: "Highest",
    l9min: "Lowest",
  },
});
