/* Giorno 8 — testi (it/en): titolo, descrizione, esempio, aiuto, guida al grafico */
registerDay(8, {
  t: "Neve che sale",
  d: "Profondità della neve ogni ora. <b>P1:</b> quante volte supera la misura precedente. <b>P2:</b> lo stesso su somme mobili di 3.",
  ex: "199\n200\n208\n210\n200\n207\n240\n269\n260\n263",
});

/* titolo e descrizione in inglese */
DAYEN[8] = {
  t: "Rising snow",
  d: "Snow depth every hour. <b>P1:</b> how many times it exceeds the previous reading. <b>P2:</b> the same on sliding sums of 3 readings.",
};

/* guida alla lettura del grafico */
DAYVIS[8] = {
  it: "L'asse orizzontale è il numero dell'ora e quello verticale la profondità; la linea tratteggiata è la media mobile di tre letture.",
  en: "The horizontal axis is the hour and the vertical axis is depth; the dashed line is the moving average of three readings.",
};

/* aiuto sotto i campi: [consiglio IT, EN, etichetta P1 IT, EN, etichetta P2 IT, EN] */
DAYHELP[8] = [
  "Una riga per ora: scrivi quanta neve misuri.",
  "One row per hour: type the snow depth you measure.",
  "Volte che la neve sale",
  "Times the snow rises",
  "Volte (somme di 3)",
  "Times (sums of 3)",
];

/* testi del grafico e dei risultati di questo giorno */
addUI({
  it: {
    cRead: "Misura",
    cAvg3: "Media mobile di 3",
    axH: "ora",
    axSnow: "neve",
    v8: "❄ andamento della neve",
  },
  en: {
    cRead: "Reading",
    cAvg3: "3-reading moving average",
    axH: "hour",
    axSnow: "snow",
    v8: "❄ snow depth trend",
  },
});
