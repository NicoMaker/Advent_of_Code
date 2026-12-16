/* Giorno 1 — testi (it/en) */
registerDay(1, {
  t: "L'isteria degli storici",
  d: "Due liste di numeri di storici vanno ordinate e confrontate. Due liste di numeri affiancate. <b>P1:</b> ordina le liste, accoppia i numeri nella stessa posizione e somma le distanze. <b>P2:</b> per ogni numero della lista sinistra moltiplicalo per quante volte compare a destra e somma.",
  ex: "3 4\n4 3\n2 5\n1 3\n3 9\n3 3",
  kind: "pairs",
  p: { ico: ["📮", "🦌", "✉️"], tg: "📮" },
  insp: "Historian Hysteria",
});
DAYEN[1] = {
  t: "Historian Hysteria",
  d: "Two historians' lists of numbers must be sorted and compared. Two lists of numbers side by side. <b>P1:</b> sort both lists, pair the numbers in the same position and add up the distances. <b>P2:</b> multiply each left number by how often it appears on the right and add up.",
};
DAYVIS[1] = {
  it: "Le barre sono le distanze tra coppie ordinate; la linea mostra il totale progressivo.",
  en: "Bars are distances between sorted pairs; the line shows the running total.",
};
DAYHELP[1] = [
  "Una riga per coppia: numero a sinistra e a destra.",
  "One row per pair: left and right number.",
  "Somma delle distanze",
  "Sum of distances",
  "Punteggio di somiglianza",
  "Similarity score",
];
