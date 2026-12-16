/* Giorno 12 — testi (it/en) */
registerDay(12, {
  t: "L'algoritmo di scalata",
  d: "La squadra cerca il percorso più breve fino alla cima della collina. Mappa di altezze 0–9 con partenza <code>S</code> (altezza 0) e arrivo <code>E</code> (altezza 9). A ogni passo vai in una casella vicina al massimo 1 più in alto (scendere è libero). <b>P1:</b> passi minimi da S a E. <b>P2:</b> passi minimi partendo da una qualsiasi casella di altezza 0.",
  ex: "S1234\n00005\nE8765",
  kind: "hill",
  p: { ico: ["❄️", "🧭", "⛺"], tg: "❄️" },
  insp: "Hill Climbing Algorithm",
});
DAYEN[12] = {
  t: "The Hill Climbing Algorithm",
  d: "The team looks for the shortest path up to the top of the hill. A height map 0–9 with start <code>S</code> (height 0) and end <code>E</code> (height 9). Each step goes to a neighbouring cell at most 1 higher (going down is free). <b>P1:</b> fewest steps from S to E. <b>P2:</b> fewest steps starting from any height-0 cell.",
};
DAYVIS[12] = {
  it: "Le caselle più chiare sono più alte; il numero in ogni casella è la distanza da S.",
  en: "Lighter cells are higher; the number in each cell is the distance from S.",
};
DAYHELP[12] = [
  "Tocca le caselle per cambiare altezza; usa S per la partenza ed E per l'arrivo.",
  "Tap cells to change height; use S for the start and E for the end.",
  "Passi minimi da S",
  "Fewest steps from S",
  "Passi minimi da quota 0",
  "Fewest steps from height 0",
];
