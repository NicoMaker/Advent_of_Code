/* Giorno 20 — testi (it/en) */
registerDay(20, {
  t: "Il sistema di posizionamento del bosco",
  d: "Le liste di numeri vanno mescolate e confrontate a coppie. Due liste di numeri affiancate. <b>P1:</b> ordina le liste, accoppia i numeri nella stessa posizione e somma le distanze. <b>P2:</b> per ogni numero della lista sinistra moltiplicalo per quante volte compare a destra e somma.",
  ex: "3 4\n4 3\n2 5\n1 3\n3 9\n3 3",
  kind: "pairs",
  p: { ico: ["⛺", "❄️", "🧭"], tg: "⛺" },
  insp: "Grove Positioning System",
});
DAYEN[20] = {
  t: "Grove Positioning System",
  d: "The lists of numbers must be shuffled and compared in pairs. Two lists of numbers side by side. <b>P1:</b> sort both lists, pair the numbers in the same position and add up the distances. <b>P2:</b> multiply each left number by how often it appears on the right and add up.",
};
DAYVIS[20] = {
  it: "Le barre sono le distanze tra coppie ordinate; la linea mostra il totale progressivo.",
  en: "Bars are distances between sorted pairs; the line shows the running total.",
};
DAYHELP[20] = [
  "Una riga per coppia: numero a sinistra e a destra.",
  "One row per pair: left and right number.",
  "Somma delle distanze",
  "Sum of distances",
  "Punteggio di somiglianza",
  "Similarity score",
];
