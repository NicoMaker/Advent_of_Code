/* Giorno 16 — testi (it/en) */
registerDay(16, {
  t: "Il pavimento è lava",
  d: "Il pavimento è lava: trova il percorso più breve sulle isole. Mappa di altezze 0–9 con partenza <code>S</code> (altezza 0) e arrivo <code>E</code> (altezza 9). A ogni passo vai in una casella vicina al massimo 1 più in alto (scendere è libero). <b>P1:</b> passi minimi da S a E. <b>P2:</b> passi minimi partendo da una qualsiasi casella di altezza 0.",
  ex: "S1234\n00005\nE8765",
  kind: "hill",
  p: { ico: ["🏘️", "🕯️", "💡"], tg: "🏘️" },
  insp: "The Floor Will Be Lava",
});
DAYEN[16] = {
  t: "The Floor Will Be Lava",
  d: "The floor is lava: find the shortest path across the islands. A height map 0–9 with start <code>S</code> (height 0) and end <code>E</code> (height 9). Each step goes to a neighbouring cell at most 1 higher (going down is free). <b>P1:</b> fewest steps from S to E. <b>P2:</b> fewest steps starting from any height-0 cell.",
};
DAYVIS[16] = {
  it: "Le caselle più chiare sono più alte; il numero in ogni casella è la distanza da S.",
  en: "Lighter cells are higher; the number in each cell is the distance from S.",
};
DAYHELP[16] = [
  "Tocca le caselle per cambiare altezza; usa S per la partenza ed E per l'arrivo.",
  "Tap cells to change height; use S for the start and E for the end.",
  "Passi minimi da S",
  "Fewest steps from S",
  "Passi minimi da quota 0",
  "Fewest steps from height 0",
];
