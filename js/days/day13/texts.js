/* Giorno 13 — testi (it/en): titolo, descrizione, esempio, aiuto, guida al grafico */
registerDay(13, {
  t: "La cena di Natale",
  d: "Ogni riga è <code>Anna Bruno 54</code>: se Anna siede accanto a Bruno guadagna quella felicità (se è negativa, la perde). Il tavolo è rotondo (massimo 9 persone). <b>P1:</b> la felicità totale massima. <b>P2:</b> la stessa dopo aver aggiunto te stesso, che non cambi la felicità di nessuno.",
  ex: "Anna Bruno 54\nAnna Carla -79\nAnna Dino -2\nBruno Anna 83\nBruno Carla -7\nBruno Dino -63\nCarla Anna -62\nCarla Bruno 60\nCarla Dino 55\nDino Anna 46\nDino Bruno -7\nDino Carla 41",
  exen: "Alice Bob 54\nAlice Carol -79\nAlice David -2\nBob Alice 83\nBob Carol -7\nBob David -63\nCarol Alice -62\nCarol Bob 60\nCarol David 55\nDavid Alice 46\nDavid Bob -7\nDavid Carol 41",
  extra: true,
});

/* titolo e descrizione in inglese */
DAYEN[13] = {
  t: "The Christmas dinner",
  d: "Each line is <code>Alice Bob 54</code>: if Alice sits next to Bob she gains that happiness (if negative, she loses it). The table is round (max 9 people). <b>P1:</b> the maximum total happiness. <b>P2:</b> the same after adding yourself, who changes nobody’s happiness.",
};

/* guida alla lettura del grafico */
DAYVIS[13] = {
  it: "Le persone siedono attorno al tavolo nell’ordine migliore: ogni lato mostra la felicità della coppia vicina (rosso se negativa).",
  en: "People sit around the table in the best order: each side shows the neighbouring pair’s happiness (red if negative).",
};

/* aiuto sotto i campi: [consiglio IT, EN, etichetta P1 IT, EN, etichetta P2 IT, EN] */
DAYHELP[13] = [
  "Una riga per ogni preferenza: chi siede, accanto a chi e quanta felicità guadagna (negativa se non gli piace).",
  "One row per preference: who sits, next to whom and how much happiness they gain (negative if they dislike it).",
  "Felicità massima",
  "Maximum happiness",
  "Felicità con te al tavolo",
  "Happiness with you at the table",
];

/* testi del grafico e dei risultati di questo giorno */
addUI({
  it: {
    v13a: "Felicità massima",
    v13b: "Con te al tavolo",
    v13me: "Tu",
    l13: "Felicità accumulata posto dopo posto",
    axSeat: "posto",
  },
  en: {
    v13a: "Maximum happiness",
    v13b: "With you at the table",
    v13me: "You",
    l13: "Happiness added seat by seat",
    axSeat: "seat",
  },
});
