/* Giorno 23 — testi (it/en) */
registerDay(23, {
  t: "Il teletrasporto sperimentale",
  d: "I nanobot si teletrasportano e formano gruppi collegati. Ogni riga collega due numeri (due stanze, due lampade, due paesi). I collegamenti funzionano nei due sensi. <b>P1:</b> quanti numeri sono collegati (direttamente o no) al numero più basso. <b>P2:</b> in quanti gruppi separati si dividono tutti i numeri.",
  ex: "1 2\n2 3\n4 5\n6 6",
  kind: "components",
  p: { ico: ["🧰", "🔨", "🪚"], tg: "🧰" },
  insp: "Experimental Emergency Teleportation",
});
DAYEN[23] = {
  t: "Experimental Teleportation",
  d: "The nanobots teleport and form linked groups. Each row links two numbers (two rooms, two lamps, two towns). Links work both ways. <b>P1:</b> how many numbers are linked (directly or not) to the lowest number. <b>P2:</b> into how many separate groups all the numbers split.",
};
DAYVIS[23] = {
  it: "Ogni barra è la dimensione di un gruppo collegato; il primo (in giallo) contiene il numero più basso.",
  en: "Each bar is the size of a linked group; the first (yellow) contains the lowest number.",
};
DAYHELP[23] = [
  "Una riga per collegamento: i due numeri collegati.",
  "One row per link: the two linked numbers.",
  "Dimensione del gruppo del numero più basso",
  "Size of the lowest number's group",
  "Numero di gruppi",
  "Number of groups",
];
