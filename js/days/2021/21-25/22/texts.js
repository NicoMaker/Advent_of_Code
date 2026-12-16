/* Giorno 22 — testi (it/en) */
registerDay(22, {
  t: "Il riavvio del reattore",
  d: "Il reattore accende cubi di tre colori: verifica quelli possibili. Ogni riga è una partita: il massimo di cubi rossi, verdi e blu visti. <b>P1:</b> somma i numeri delle partite possibili con un sacco da 12 rossi, 13 verdi e 14 blu. <b>P2:</b> per ogni partita moltiplica i tre massimi (la «potenza») e somma.",
  ex: "4 2 6\n1 3 4\n20 8 6\n3 3 6\n6 3 2",
  kind: "cubes",
  p: { r: 12, g: 13, b: 14, ico: ["🪀", "🏭", "🧸"], tg: "🪀" },
  insp: "Reactor Reboot",
});
DAYEN[22] = {
  t: "Reactor Reboot",
  d: 'The reactor lights cubes of three colours: check the possible ones. Each row is a game: the most red, green and blue cubes seen. <b>P1:</b> add up the numbers of the games possible with a bag of 12 red, 13 green and 14 blue. <b>P2:</b> for each game multiply the three maxima (the "power") and add up.',
};
DAYVIS[22] = {
  it: "Ogni barra è la potenza di una partita; verde = partita possibile, rosso = impossibile.",
  en: "Each bar is a game's power; green = possible game, red = impossible.",
};
DAYHELP[22] = [
  "Una riga per partita: massimo di rossi, verdi e blu.",
  "One row per game: maximum reds, greens and blues.",
  "Somma dei numeri delle partite possibili",
  "Sum of possible game numbers",
  "Somma delle potenze",
  "Sum of powers",
];
