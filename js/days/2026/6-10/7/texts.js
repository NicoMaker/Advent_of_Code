/* Giorno 7 — testi (it/en): titolo, descrizione, esempio, aiuto, guida al grafico */
registerDay(7, {
  t: "Parentesi del pacco",
  d: "Righe di <code>()[]{}</code>. <b>P1:</b> righe bilanciate. <b>P2:</b> tra le incomplete (senza errori), la mediana delle parentesi mancanti.",
  ex: "([]{})\n[(])\n(((\n{[(\n{}[\n(()",
});

/* titolo e descrizione in inglese */
DAYEN[7] = {
  t: "Gift-box brackets",
  d: "Rows of <code>()[]{}</code>. <b>P1:</b> balanced rows. <b>P2:</b> among incomplete rows (no errors), the median number of missing brackets.",
};

/* guida alla lettura del grafico */
DAYVIS[7] = {
  it: "L'anello mostra quante righe sono bilanciate, errate o incomplete; sotto trovi lo stato di ogni riga.",
  en: "The donut shows how many rows are balanced, corrupted, or incomplete; each row's status appears below.",
};

/* aiuto sotto i campi: [consiglio IT, EN, etichetta P1 IT, EN, etichetta P2 IT, EN] */
DAYHELP[7] = [
  "Una riga per pacco: tocca le parentesi per scriverle, ⌫ per cancellare.",
  "One row per box: tap the brackets to type them, ⌫ to delete.",
  "Righe bilanciate",
  "Balanced rows",
  "Parentesi mancanti (mediana)",
  "Missing brackets (median)",
];

/* testi del grafico e dei risultati di questo giorno */
addUI({
  it: {
    cOk: "Bilanciate",
    cBad: "Con errori",
    cInc: "Incomplete",
    l7: "Righe per stato, una dopo l’altra",
  },
  en: {
    cOk: "Balanced",
    cBad: "With errors",
    cInc: "Incomplete",
    l7: "Rows by status, one after another",
  },
});
