/* Giorno 5 — testi (it/en) */
registerDay(5, {
  t: "Se dai un seme a un fertilizzante",
  d: "Le liste di semi e fertilizzanti vanno accoppiate e confrontate. Due liste di numeri affiancate. <b>P1:</b> ordina le liste, accoppia i numeri nella stessa posizione e somma le distanze. <b>P2:</b> per ogni numero della lista sinistra moltiplicalo per quante volte compare a destra e somma.",
  ex: "7 2\n1 6\n4 4\n9 1",
  kind: "pairs",
  p: { ico: ["🕯️", "💡", "🏘️"], tg: "🕯️" },
  insp: "If You Give A Seed A Fertilizer",
});
DAYEN[5] = {
  t: "If You Give a Seed a Fertilizer",
  d: "The lists of seeds and fertilizers must be paired and compared. Two lists of numbers side by side. <b>P1:</b> sort both lists, pair the numbers in the same position and add up the distances. <b>P2:</b> multiply each left number by how often it appears on the right and add up.",
};
DAYVIS[5] = {
  it: "Le barre sono le distanze tra coppie ordinate; la linea mostra il totale progressivo.",
  en: "Bars are distances between sorted pairs; the line shows the running total.",
};
DAYHELP[5] = [
  "Una riga per coppia: numero a sinistra e a destra.",
  "One row per pair: left and right number.",
  "Somma delle distanze",
  "Sum of distances",
  "Punteggio di somiglianza",
  "Similarity score",
];
