/* Giorno 10 — testi (it/en) */
registerDay(10, {
  t: "Il nodo del nastro",
  d: "Il nastro viene annodato con un hash: i passi dicono come stringerlo. <i>HASH</i> di un testo: parti da 0 e per ogni carattere somma il suo codice ASCII, moltiplica per 17 e prendi il resto della divisione per 256. <b>P1:</b> somma gli HASH di tutti i passi. <b>P2:</b> <code>etichetta=n</code> mette una lente di potenza n nella scatola HASH(etichetta) (sostituendola se c'è), <code>etichetta-</code> la toglie: somma (n. scatola + 1) × (posizione nella scatola) × potenza di ogni lente.",
  ex: "ab=3\ncd=4\nab-\nab=8",
  kind: "hash",
  p: { ico: ["🔧", "🔩", "⚙️"], tg: "🔧" },
  insp: "Knot Hash",
});
DAYEN[10] = {
  t: "The Tape Knot",
  d: "The tape is tied with a hash: the steps say how to tighten it. The <i>HASH</i> of a text: start at 0 and for each character add its ASCII code, multiply by 17 and take the remainder of the division by 256. <b>P1:</b> add up the HASH of all steps. <b>P2:</b> <code>label=n</code> puts a lens of power n in box HASH(label) (replacing it if present), <code>label-</code> removes it: add (box number + 1) × (slot position) × power for every lens.",
};
DAYVIS[10] = {
  it: "Ogni barra è il valore HASH di un passo.",
  en: "Each bar is the HASH value of a step.",
};
DAYHELP[10] = [
  "Un passo per riga: etichetta=numero oppure etichetta-",
  "One step per row: label=number or label-",
  "Somma degli HASH",
  "Sum of the HASHes",
  "Potenza di focalizzazione",
  "Focusing power",
];
