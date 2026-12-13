/* Giorno 6 — testi (it/en): titolo, descrizione, esempio, aiuto, guida al grafico */
registerDay(6, {
  t: "Il budget dei regali",
  d: "Trova i numeri che sommano a <b>50</b>. <b>P1:</b> prodotto dei due. <b>P2:</b> prodotto dei tre.",
  ex: "10\n25\n15\n5\n35\n20\n30",
});

/* titolo e descrizione in inglese */
DAYEN[6] = {
  t: "The gift budget",
  d: "Find the numbers that add up to <b>50</b>. <b>P1:</b> product of the two. <b>P2:</b> product of the three.",
};

/* guida alla lettura del grafico */
DAYVIS[6] = {
  it: "Ogni colonna è un numero dell'elenco; verde evidenzia la coppia e giallo la terna che sommano a 50.",
  en: "Each column is a number from the list; green marks the pair and yellow the triple that sum to 50.",
};

/* aiuto sotto i campi: [consiglio IT, EN, etichetta P1 IT, EN, etichetta P2 IT, EN] */
DAYHELP[6] = [
  "Una riga per ogni numero: cerchiamo quelli che sommano a 50.",
  "One row per number: we look for those that add up to 50.",
  "Prodotto della coppia",
  "Pair product",
  "Prodotto della terna",
  "Triple product",
];

/* testi del grafico e dei risultati di questo giorno */
addUI({
  it: {
    v6: "🟢 coppia · 🟡 terna",
    l6: "Somma progressiva dei numeri",
    l6tot: "Totale",
    axNum: "numero",
  },
  en: {
    v6: "🟢 pair · 🟡 triple",
    l6: "Running sum of the numbers",
    l6tot: "Total",
    axNum: "number",
  },
});
