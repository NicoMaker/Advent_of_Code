/* Giorno 12 — testi (it/en) */
registerDay(12, {
  t: "L'idraulico digitale",
  d: "I tubi della macchina collegano stanze in gruppi che non comunicano tra loro. Ogni riga collega due numeri (due stanze, due lampade, due paesi). I collegamenti funzionano nei due sensi. <b>P1:</b> quanti numeri sono collegati (direttamente o no) al numero più basso. <b>P2:</b> in quanti gruppi separati si dividono tutti i numeri.",
  ex: "0 2\n1 1\n2 3\n3 4\n5 6\n6 7",
  kind: "components",
  p: { ico: ["⚙️", "🔧", "🔩"], tg: "⚙️" },
  insp: "Digital Plumber",
});
DAYEN[12] = {
  t: "The Digital Plumber",
  d: "The machine's pipes link rooms into groups that do not talk to each other. Each row links two numbers (two rooms, two lamps, two towns). Links work both ways. <b>P1:</b> how many numbers are linked (directly or not) to the lowest number. <b>P2:</b> into how many separate groups all the numbers split.",
};
DAYVIS[12] = {
  it: "Ogni barra è la dimensione di un gruppo collegato; il primo (in giallo) contiene il numero più basso.",
  en: "Each bar is the size of a linked group; the first (yellow) contains the lowest number.",
};
DAYHELP[12] = [
  "Una riga per collegamento: i due numeri collegati.",
  "One row per link: the two linked numbers.",
  "Dimensione del gruppo del numero più basso",
  "Size of the lowest number's group",
  "Numero di gruppi",
  "Number of groups",
];
