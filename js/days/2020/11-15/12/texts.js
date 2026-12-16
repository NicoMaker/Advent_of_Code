/* Giorno 12 — testi (it/en) */
registerDay(12, {
  t: "Rischio di pioggia",
  d: "La nave naviga con ordini di rotta e vuole sapere dove arriva. Il sommergibile riceve ordini <code>forward</code>, <code>down</code>, <code>up</code>. <b>P1:</b> down/up cambiano la profondità: moltiplica avanzamento × profondità. <b>P2:</b> down/up cambiano l'inclinazione e forward scende di inclinazione × passi: stesso prodotto.",
  ex: "forward 5\ndown 5\nforward 8\nup 3\ndown 8\nforward 2",
  kind: "dive",
  p: { ico: ["📦", "🚚", "🗃️"], tg: "📦" },
  insp: "Rain Risk",
});
DAYEN[12] = {
  t: "Rain Risk",
  d: "The ship sails with route orders and wants to know where it ends up. The submarine gets orders <code>forward</code>, <code>down</code>, <code>up</code>. <b>P1:</b> down/up change depth: multiply horizontal position × depth. <b>P2:</b> down/up change the aim and forward dives by aim × steps: same product.",
};
DAYVIS[12] = {
  it: "Giallo: percorso della Parte 1; azzurro tratteggiato: percorso con l'inclinazione (Parte 2).",
  en: "Yellow: Part 1 route; dashed blue: route with aim (Part 2).",
};
DAYHELP[12] = [
  "Una riga per ordine: scegli la direzione e di quanto.",
  "One row per order: choose the direction and how much.",
  "Avanzamento × profondità",
  "Position × depth",
  "Con l'inclinazione",
  "With aim",
];
