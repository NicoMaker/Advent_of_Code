/* Giorno 23 — testi (it/en) */
registerDay(23, {
  t: "L'ultima consegna",
  d: "Resta un solo giro di consegne. Trova il percorso che visita tutti gli indirizzi evitando le strade bloccate dalla neve. Mappa di altezze 0–9 con partenza <code>S</code> (altezza 0) e arrivo <code>E</code> (altezza 9). A ogni passo vai in una casella vicina al massimo 1 più in alto (scendere è libero). <b>P1:</b> passi minimi da S a E. <b>P2:</b> passi minimi partendo da una qualsiasi casella di altezza 0.",
  ex: "S12\n543\n678\n99E",
  kind: "hill",
  p: { ico: ["⚗️", "🔬", "🧪"], tg: "⚗️" },
  extra: true,
});
DAYEN[23] = {
  t: "The Last Delivery",
  d: "Only one delivery run remains. Find a route that visits every address while avoiding snow-blocked roads. A height map 0–9 with start <code>S</code> (height 0) and end <code>E</code> (height 9). Each step goes to a neighbouring cell at most 1 higher (going down is free). <b>P1:</b> fewest steps from S to E. <b>P2:</b> fewest steps starting from any height-0 cell.",
};
DAYVIS[23] = {
  it: "Le caselle più chiare sono più alte; il numero in ogni casella è la distanza da S.",
  en: "Lighter cells are higher; the number in each cell is the distance from S.",
};
DAYHELP[23] = [
  "Tocca le caselle per cambiare altezza; usa S per la partenza ed E per l'arrivo.",
  "Tap cells to change height; use S for the start and E for the end.",
  "Passi minimi da S",
  "Fewest steps from S",
  "Passi minimi da quota 0",
  "Fewest steps from height 0",
];
