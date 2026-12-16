/* Giorno 11 — testi (it/en) */
registerDay(11, {
  t: "La rotta senza mappa",
  d: "Una sonda segue istruzioni di rotta e deve sapere a che distanza finisce. Il sommergibile riceve ordini <code>forward</code>, <code>down</code>, <code>up</code>. <b>P1:</b> down/up cambiano la profondità: moltiplica avanzamento × profondità. <b>P2:</b> down/up cambiano l'inclinazione e forward scende di inclinazione × passi: stesso prodotto.",
  ex: "forward 3\ndown 4\nforward 6\nup 2\nforward 1",
  kind: "dive",
  p: { ico: ["🔩", "⚙️", "🔧"], tg: "🔩" },
  insp: "Hex Ed",
});
DAYEN[11] = {
  t: "The Mapless Route",
  d: "A probe follows route instructions and must know how far it ends up. The submarine gets orders <code>forward</code>, <code>down</code>, <code>up</code>. <b>P1:</b> down/up change depth: multiply horizontal position × depth. <b>P2:</b> down/up change the aim and forward dives by aim × steps: same product.",
};
DAYVIS[11] = {
  it: "Giallo: percorso della Parte 1; azzurro tratteggiato: percorso con l'inclinazione (Parte 2).",
  en: "Yellow: Part 1 route; dashed blue: route with aim (Part 2).",
};
DAYHELP[11] = [
  "Una riga per ordine: scegli la direzione e di quanto.",
  "One row per order: choose the direction and how much.",
  "Avanzamento × profondità",
  "Position × depth",
  "Con l'inclinazione",
  "With aim",
];
