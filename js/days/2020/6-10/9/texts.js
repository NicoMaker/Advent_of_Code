/* Giorno 9 — testi (it/en) */
registerDay(9, {
  t: "L'errore di codifica",
  d: "Una serie di numeri nasconde una somma sbagliata: confronta le liste. Due liste di numeri affiancate. <b>P1:</b> ordina le liste, accoppia i numeri nella stessa posizione e somma le distanze. <b>P2:</b> per ogni numero della lista sinistra moltiplicalo per quante volte compare a destra e somma.",
  ex: "3 4\n4 3\n2 5\n1 3\n3 9\n3 3",
  kind: "pairs",
  p: { ico: ["📦", "🚚", "🗃️"], tg: "📦" },
  insp: "Encoding Error",
});
DAYEN[9] = {
  t: "Encoding Error",
  d: "A series of numbers hides a wrong sum: compare the lists. Two lists of numbers side by side. <b>P1:</b> sort both lists, pair the numbers in the same position and add up the distances. <b>P2:</b> multiply each left number by how often it appears on the right and add up.",
};
DAYVIS[9] = {
  it: "Le barre sono le distanze tra coppie ordinate; la linea mostra il totale progressivo.",
  en: "Bars are distances between sorted pairs; the line shows the running total.",
};
DAYHELP[9] = [
  "Una riga per coppia: numero a sinistra e a destra.",
  "One row per pair: left and right number.",
  "Somma delle distanze",
  "Sum of distances",
  "Punteggio di somiglianza",
  "Similarity score",
];
