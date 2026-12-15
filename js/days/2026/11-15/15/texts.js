/* Giorno 15 — testi (it/en): titolo, descrizione, esempio, aiuto, guida al grafico */
registerDay(15, {
  t: "Il vin brulé del cenone",
  d: "Prima riga: i <b>litri</b> da versare (per esempio <code>150</code>). Poi una botte per riga, con la sua capacità in litri: ogni botte si usa tutta oppure per niente (massimo 25 botti) e due botti uguali contano come botti diverse. <b>P1:</b> in quanti modi si riempiono esattamente i litri richiesti. <b>P2:</b> in quanti modi ci si riesce usando il minor numero possibile di botti.",
  ex: "25\n20\n15\n10\n5\n5",
  extra: true,
});

/* titolo e descrizione in inglese */
DAYEN[15] = {
  t: "Mulled wine for the feast",
  d: "First line: the <b>liters</b> to pour (for example <code>150</code>). Then one barrel per line, with its capacity in liters: each barrel is used completely or not at all (at most 25 barrels) and two equal barrels count as different barrels. <b>P1:</b> in how many ways the requested liters can be filled exactly. <b>P2:</b> in how many ways it can be done using the fewest possible barrels.",
};

/* guida alla lettura del grafico */
DAYVIS[15] = {
  it: "Le colonne sono le tue botti: quelle in oro sono usate nell’esempio con meno botti. Le barre mostrano in quanti modi si riempiono i litri usando 1, 2, 3… botti; la barra dorata è il minimo possibile.",
  en: "The columns are your barrels: the gold ones are used in the fewest-barrels example. The bars show in how many ways the liters can be filled using 1, 2, 3… barrels; the gold bar is the minimum possible.",
};

/* aiuto sotto i campi: [consiglio IT, EN, etichetta P1 IT, EN, etichetta P2 IT, EN] */
DAYHELP[15] = [
  "Scrivi i litri da versare e poi la capacità di ogni botte, una per riga (massimo 25 botti).",
  "Enter the liters to pour and then the capacity of each barrel, one per line (at most 25 barrels).",
  "Modi di riempire i litri",
  "Ways to fill the liters",
  "Con il minor numero di botti",
  "With the fewest barrels",
];

/* testi del grafico e dei risultati di questo giorno */
addUI({
  it: {
    v15a: "Modi totali",
    v15b: "Con meno botti possibile",
    v15none: "nessun modo",
    v15k: "botti",
    v15ex: "Esempio",
    v15all: "Le tue botti (in oro quelle usate)",
    v15ways: "Modi per numero di botti",
  },
  en: {
    v15a: "Total ways",
    v15b: "With the fewest barrels",
    v15none: "no way",
    v15k: "barrels",
    v15ex: "Example",
    v15all: "Your barrels (gold = used)",
    v15ways: "Ways by number of barrels",
  },
});
