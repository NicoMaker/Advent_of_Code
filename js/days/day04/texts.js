/* Giorno 4 — testi (it/en): titolo, descrizione, esempio, aiuto, guida al grafico */
registerDay(4, {
  t: "Doppioni nei turni",
  d: "Ogni riga: due turni <code>a-b,c-d</code>. <b>P1:</b> coppie in cui un turno contiene l’altro. <b>P2:</b> coppie che si sovrappongono.",
  ex: "2-4,6-8\n2-3,4-5\n5-7,7-9\n2-8,3-7\n6-6,4-6\n2-6,4-8",
});

/* titolo e descrizione in inglese */
DAYEN[4] = {
  t: "Overlapping shifts",
  d: "Each row: two elf shifts <code>a-b,c-d</code>. <b>P1:</b> pairs where one shift fully contains the other. <b>P2:</b> pairs that overlap.",
};

/* guida alla lettura del grafico */
DAYVIS[4] = {
  it: "Ogni riga confronta i turni dei due elfi; la legenda distingue turni contenuti, sovrapposti o separati.",
  en: "Each row compares the two elves' shifts; the legend distinguishes contained, overlapping, and separate ranges.",
};

/* aiuto sotto i campi: [consiglio IT, EN, etichetta P1 IT, EN, etichetta P2 IT, EN] */
DAYHELP[4] = [
  "Una riga per coppia di elfi: indica da che numero a che numero lavora ciascuno.",
  "One row per pair of elves: enter the range each one works.",
  "Turni contenuti",
  "Contained shifts",
  "Turni sovrapposti",
  "Overlapping shifts",
];

/* testi del grafico e dei risultati di questo giorno */
addUI({
  it: {
    v4: "🟡 contenuto · 🟢 sovrapposto",
    l4: "Coppie contate, una dopo l’altra",
    axPair: "coppia",
  },
  en: {
    v4: "🟡 contained · 🟢 overlapping",
    l4: "Pairs counted, one after another",
    axPair: "pair",
  },
});
