/* Giorno 1 — testi (it/en): titolo, descrizione, esempio, aiuto, guida al grafico */
registerDay(1, {
  t: "Le calorie delle renne",
  d: "Ogni gruppo (separato da riga vuota) è il carico di una renna. <b>P1:</b> il carico più pesante. <b>P2:</b> la somma dei 3 più pesanti.",
  ex: "1000\n2000\n3000\n\n4000\n\n5000\n6000\n\n7000\n8000\n9000\n\n10000",
});

/* titolo e descrizione in inglese */
DAYEN[1] = {
  t: "Reindeer loads",
  d: "Each group (separated by a blank line) is one reindeer’s load. <b>P1:</b> the heaviest load. <b>P2:</b> the sum of the 3 heaviest.",
};

/* guida alla lettura del grafico */
DAYVIS[1] = {
  it: "Ogni barra mostra il carico totale di una renna; il giallo evidenzia i tre carichi maggiori.",
  en: "Each bar shows one reindeer's total load; yellow marks the three largest loads.",
};

/* aiuto sotto i campi: [consiglio IT, EN, etichetta P1 IT, EN, etichetta P2 IT, EN] */
DAYHELP[1] = [
  "Per ogni renna aggiungi i suoi carichi, uno per casella (es. 1000, poi 2000).",
  "For each reindeer add its loads, one per box (e.g. 1000, 2000).",
  "Carico più pesante",
  "Heaviest load",
  "Somma dei 3 più pesanti",
  "Sum of the 3 heaviest",
];

/* testi del grafico e dei risultati di questo giorno */
addUI({
  it: {
    v1: "🟡 i 3 carichi più pesanti",
    l1: "Carico per renna, nell’ordine di inserimento",
    l1load: "Carico",
    axDeer: "renna",
  },
  en: {
    v1: "🟡 the 3 heaviest loads",
    l1: "Load per reindeer, in input order",
    l1load: "Load",
    axDeer: "reindeer",
  },
});
