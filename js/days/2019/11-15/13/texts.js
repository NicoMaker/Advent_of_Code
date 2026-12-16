/* Giorno 13 — testi (it/en) */
registerDay(13, {
  t: "Il pacco di aiuti",
  d: "I pacchi dell'astronave contengono cubi rossi, verdi e blu. Ogni riga è una partita: il massimo di cubi rossi, verdi e blu visti. <b>P1:</b> somma i numeri delle partite possibili con un sacco da 12 rossi, 13 verdi e 14 blu. <b>P2:</b> per ogni partita moltiplica i tre massimi (la «potenza») e somma.",
  ex: "5 5 5\n13 2 3\n2 14 1",
  kind: "cubes",
  p: { r: 12, g: 13, b: 14, ico: ["🛰️", "🪐", "🚀"], tg: "🛰️" },
  insp: "Care Package",
});
DAYEN[13] = {
  t: "The Care Package",
  d: 'The spaceship\'s parcels hold red, green and blue cubes. Each row is a game: the most red, green and blue cubes seen. <b>P1:</b> add up the numbers of the games possible with a bag of 12 red, 13 green and 14 blue. <b>P2:</b> for each game multiply the three maxima (the "power") and add up.',
};
DAYVIS[13] = {
  it: "Ogni barra è la potenza di una partita; verde = partita possibile, rosso = impossibile.",
  en: "Each bar is a game's power; green = possible game, red = impossible.",
};
DAYHELP[13] = [
  "Una riga per partita: massimo di rossi, verdi e blu.",
  "One row per game: maximum reds, greens and blues.",
  "Somma dei numeri delle partite possibili",
  "Sum of possible game numbers",
  "Somma delle potenze",
  "Sum of powers",
];
