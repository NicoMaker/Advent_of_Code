/* Giorno 10 — testi (it/en): titolo, descrizione, esempio, aiuto, guida al grafico */
registerDay(10, {
  t: "La frequenza delle campanelle",
  d: "Variazioni <code>+3</code>, <code>-2</code>… <b>P1:</b> frequenza finale da 0. <b>P2:</b> prima frequenza raggiunta due volte (la lista si ripete).",
  ex: "+3\n+3\n+4\n-2\n-4",
});

/* titolo e descrizione in inglese */
DAYEN[10] = {
  t: "Jingle-bell frequency",
  d: "Changes like <code>+3</code>, <code>-2</code>… <b>P1:</b> final frequency starting from 0. <b>P2:</b> first frequency reached twice (the list repeats).",
};

/* guida alla lettura del grafico */
DAYVIS[10] = {
  it: "Il grafico segue la frequenza a ogni passo; il cerchio indica il primo valore raggiunto una seconda volta.",
  en: "The chart follows frequency at each step; the circle marks the first value reached a second time.",
};

/* aiuto sotto i campi: [consiglio IT, EN, etichetta P1 IT, EN, etichetta P2 IT, EN] */
DAYHELP[10] = [
  "Una riga per variazione: scegli se sale o scende e di quanto.",
  "One row per change: choose up or down and by how much.",
  "Frequenza finale",
  "Final frequency",
  "Prima frequenza ripetuta",
  "First repeated frequency",
];

/* testi del grafico e dei risultati di questo giorno */
addUI({
  it: {
    axFreq: "frequenza",
    v10: "🔔 frequenza passo dopo passo (ripetuta: {0})",
  },
  en: {
    axFreq: "frequency",
    v10: "🔔 frequency step by step (repeated: {0})",
  },
});
