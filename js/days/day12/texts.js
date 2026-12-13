/* Giorno 12 — testi (it/en): titolo, descrizione, esempio, aiuto, guida al grafico */
registerDay(12, {
  t: "Il giro di Babbo Natale",
  d: "Ogni riga è una tappa: <code>Roma a Milano = 464</code> (km). Babbo Natale parte da una città qualsiasi e le visita tutte una sola volta (massimo 9 città). <b>P1:</b> lunghezza del percorso più corto. <b>P2:</b> lunghezza del più lungo.",
  ex: "Roma a Milano = 464\nRoma a Napoli = 518\nMilano a Napoli = 141",
  exen: "Rome to Milan = 464\nRome to Naples = 518\nMilan to Naples = 141",
});

/* titolo e descrizione in inglese */
DAYEN[12] = {
  t: "Santa’s route",
  d: "Each line is a leg: <code>Rome to Milan = 464</code> (km). Santa starts in any city and visits all of them exactly once (max 9 cities). <b>P1:</b> length of the shortest route. <b>P2:</b> length of the longest.",
};

/* guida alla lettura del grafico */
DAYVIS[12] = {
  it: "Ogni barra è un tratto del percorso, nell’ordine di viaggio: verde per il più corto, rosso per il più lungo.",
  en: "Each bar is one leg of the route, in travel order: green for the shortest, red for the longest.",
};

/* aiuto sotto i campi: [consiglio IT, EN, etichetta P1 IT, EN, etichetta P2 IT, EN] */
DAYHELP[12] = [
  "Scrivi una riga per ogni collegamento: da quale città, a quale città e quanti km.",
  "Write one row per connection: from which city, to which city and how many km.",
  "Percorso più corto (km)",
  "Shortest route (km)",
  "Percorso più lungo (km)",
  "Longest route (km)",
];

/* testi del grafico e dei risultati di questo giorno */
addUI({
  it: {
    v12s: "Percorso più corto",
    v12l: "Percorso più lungo",
    l12: "Chilometri accumulati tappa dopo tappa",
    axLeg: "tappa",
  },
  en: {
    v12s: "Shortest route",
    v12l: "Longest route",
    l12: "Kilometres added leg by leg",
    axLeg: "leg",
  },
});
