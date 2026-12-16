/* Giorno 23 — testi (it/en) */
registerDay(23, {
  t: "Le tazze dei granchi",
  d: "Le tazze si ridistribuiscono finché la disposizione si ripete. Ogni ciclo si prende la scatola più piena e i suoi oggetti vengono distribuiti uno a uno nelle scatole successive (in cerchio). <b>P1:</b> cicli prima di rivedere una disposizione già vista. <b>P2:</b> lunghezza del ciclo che si ripete.",
  ex: "4\n10\n4\n1\n8\n4\n9\n14\n5\n1\n14\n15\n0\n15\n3\n5",
  kind: "banks",
  p: { ico: ["🗃️", "📦", "🚚"], tg: "🗃️" },
  insp: "Crab Cups",
});
DAYEN[23] = {
  t: "Crab Cups",
  d: "The cups are redistributed until the arrangement repeats. Every cycle the fullest box is emptied and its items are handed out one by one to the next boxes (in a circle). <b>P1:</b> cycles before an arrangement is seen again. <b>P2:</b> length of the repeating loop.",
};
DAYVIS[23] = {
  it: "La linea è il contenuto della scatola più piena a ogni ciclo.",
  en: "The line is the content of the fullest box at every cycle.",
};
DAYHELP[23] = [
  "Una scatola per riga: scrivi quanti oggetti contiene.",
  "One box per row: type how many items it holds.",
  "Cicli prima della ripetizione",
  "Cycles before a repeat",
  "Lunghezza del ciclo",
  "Loop length",
];
