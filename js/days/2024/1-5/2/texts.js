/* Giorno 2 — testi (it/en) */
registerDay(2, {
  t: "Rapporti dal naso rosso",
  d: "Ogni rapporto è una serie di livelli: è sicuro o no? Ogni riga è un rapporto di livelli. È <i>sicuro</i> se i livelli salgono sempre o scendono sempre, con salti tra 1 e 3. <b>P1:</b> quanti rapporti sono sicuri. <b>P2:</b> quanti lo sono anche togliendo al massimo un livello.",
  ex: "7 6 4 2 1\n1 2 7 8 9\n9 7 6 2 1\n1 3 2 4 5\n8 6 4 4 1\n1 3 6 7 9",
  kind: "reports",
  p: { ico: ["🦌", "✉️", "📮"], tg: "🦌" },
  insp: "Red-Nosed Reports",
});
DAYEN[2] = {
  t: "Red-Nosed Reports",
  d: "Every report is a series of levels: is it safe or not? Each row is a report of levels. It is <i>safe</i> if levels always rise or always fall, with jumps between 1 and 3. <b>P1:</b> how many reports are safe. <b>P2:</b> how many are safe even after removing at most one level.",
};
DAYVIS[2] = {
  it: "Verde: sicuro subito; giallo: sicuro togliendo un livello; rosso: non sicuro.",
  en: "Green: safe as is; yellow: safe after removing a level; red: unsafe.",
};
DAYHELP[2] = [
  "Una riga per rapporto: livelli separati da spazio.",
  "One row per report: levels separated by spaces.",
  "Rapporti sicuri",
  "Safe reports",
  "Sicuri con una tolleranza",
  "Safe with one tolerance",
];
