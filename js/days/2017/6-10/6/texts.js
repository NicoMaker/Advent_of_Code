/* Giorno 6 — testi (it/en) */
registerDay(6, {
  t: "Le scatole degli ingranaggi",
  d: "Gli ingranaggi vengono ridistribuiti tra le scatole finché la disposizione si ripete. Ogni ciclo si prende la scatola più piena e i suoi oggetti vengono distribuiti uno a uno nelle scatole successive (in cerchio). <b>P1:</b> cicli prima di rivedere una disposizione già vista. <b>P2:</b> lunghezza del ciclo che si ripete.",
  ex: "0\n2\n7\n0",
  kind: "banks",
  p: { ico: ["⚙️", "🔧", "🔩"], tg: "⚙️" },
  insp: "Memory Reallocation",
});
DAYEN[6] = {
  t: "The Gear Boxes",
  d: "The gears are redistributed between boxes until the arrangement repeats. Every cycle the fullest box is emptied and its items are handed out one by one to the next boxes (in a circle). <b>P1:</b> cycles before an arrangement is seen again. <b>P2:</b> length of the repeating loop.",
};
DAYVIS[6] = {
  it: "La linea è il contenuto della scatola più piena a ogni ciclo.",
  en: "The line is the content of the fullest box at every cycle.",
};
DAYHELP[6] = [
  "Una scatola per riga: scrivi quanti oggetti contiene.",
  "One box per row: type how many items it holds.",
  "Cicli prima della ripetizione",
  "Cycles before a repeat",
  "Lunghezza del ciclo",
  "Loop length",
];
