/* Giorno 11 — testi (it/en): titolo, descrizione, esempio, aiuto, guida al grafico */
registerDay(11, {
  t: "La corsa delle renne",
  d: "Prima riga: durata in secondi. Poi <code>Nome velocità corsa riposo</code>. <b>P1:</b> distanza della vincitrice. <b>P2:</b> punti del vincitore se ogni secondo la renna in testa prende 1 punto.",
  ex: "1000\nRudolph 14 10 127\nDasher 16 11 162",
});

/* titolo e descrizione in inglese */
DAYEN[11] = {
  t: "The reindeer race",
  d: "First line: duration in seconds. Then <code>Name speed run rest</code>. <b>P1:</b> distance of the winner. <b>P2:</b> winner’s points if the leader gets 1 point every second.",
};

/* guida alla lettura del grafico */
DAYVIS[11] = {
  it: "Le linee mostrano i chilometri percorsi nel tempo; le barre confrontano la distanza finale delle renne.",
  en: "The lines show distance over time; the bars compare the reindeers' final distances.",
};

/* aiuto sotto i campi: [consiglio IT, EN, etichetta P1 IT, EN, etichetta P2 IT, EN] */
DAYHELP[11] = [
  "Scrivi la durata della gara, poi una riga per ogni renna con nome e velocità.",
  "Enter the race duration, then one row per reindeer with name and speed.",
  "Km della vincitrice",
  "Winner’s km",
  "Punti del vincitore",
  "Winner’s points",
];

/* testi del grafico e dei risultati di questo giorno */
addUI({
  it: {
    axSec: "secondi",
    v11: "km percorsi dopo {0} s",
    l11: "Punti in classifica nel tempo (Parte 2)",
  },
  en: {
    axSec: "seconds",
    v11: "km covered after {0} s",
    l11: "Points over time (Part 2)",
  },
});
