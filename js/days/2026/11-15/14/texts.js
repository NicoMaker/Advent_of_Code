/* Giorno 14 — testi (it/en): titolo, descrizione, esempio, aiuto, guida al grafico */
registerDay(14, {
  t: "I biscotti di Natale",
  d: "Ogni riga è un ingrediente: <code>Zenzero 4 -2 0 0 2</code> = nome, capacità, durabilità, sapore, consistenza e calorie <i>per cucchiaino</i> (anche negativi). Il biscotto usa esattamente <b>100</b> cucchiaini in totale (da 2 a 5 ingredienti). Il punteggio è capacità × durabilità × sapore × consistenza, ognuna è la somma di valore × cucchiaini e vale 0 se negativa; le calorie non contano. <b>P1:</b> il punteggio massimo. <b>P2:</b> il punteggio massimo tra le ricette con esattamente <b>500</b> calorie.",
  ex: "Zenzero 4 -2 0 0 2\nMiele 0 5 -1 0 4\nCannella -1 0 5 2 6\nArancia 0 0 -2 5 7",
  exen: "Ginger 4 -2 0 0 2\nHoney 0 5 -1 0 4\nCinnamon -1 0 5 2 6\nOrange 0 0 -2 5 7",
  extra: true,
});

/* titolo e descrizione in inglese */
DAYEN[14] = {
  t: "Christmas cookies",
  d: "Each line is an ingredient: <code>Ginger 4 -2 0 0 2</code> = name, capacity, durability, flavor, texture and calories <i>per teaspoon</i> (can be negative). The cookie uses exactly <b>100</b> teaspoons in total (2 to 5 ingredients). The score is capacity × durability × flavor × texture, each being the sum of value × teaspoons and counting as 0 if negative; calories don’t count. <b>P1:</b> the maximum score. <b>P2:</b> the maximum score among recipes with exactly <b>500</b> calories.",
};

/* guida alla lettura del grafico */
DAYVIS[14] = {
  it: "Per ogni ricetta: le barre sono i cucchiaini di ogni ingrediente, le colonne le 4 proprietà (le negative contano 0). La linea mostra il punteggio migliore per ogni livello di calorie; il cerchio bianco segna le 500 calorie.",
  en: "For each recipe: the bars are the teaspoons of each ingredient, the columns are the 4 properties (negative ones count as 0). The line shows the best score for each calorie level; the white circle marks 500 calories.",
};

/* aiuto sotto i campi: [consiglio IT, EN, etichetta P1 IT, EN, etichetta P2 IT, EN] */
DAYHELP[14] = [
  "Una riga per ingrediente: il nome e i 5 valori per cucchiaino (capacità, durabilità, sapore, consistenza, calorie). Possono essere negativi.",
  "One row per ingredient: the name and the 5 values per teaspoon (capacity, durability, flavor, texture, calories). They can be negative.",
  "Punteggio massimo",
  "Maximum score",
  "Con esattamente 500 calorie",
  "With exactly 500 calories",
];

/* testi del grafico e dei risultati di questo giorno */
addUI({
  it: {
    v14a: "Punteggio massimo",
    v14b: "Con 500 calorie",
    v14none: "nessuna ricetta",
    v14p0: "capac.",
    v14p1: "durab.",
    v14p2: "sapore",
    v14p3: "consist.",
    v14tsp: "cucchiaini",
    v14line: "Miglior punteggio per calorie",
    l14: "Punteggio migliore a ogni livello di calorie",
    axKcal: "calorie",
  },
  en: {
    v14a: "Maximum score",
    v14b: "With 500 calories",
    v14none: "no recipe",
    v14p0: "capac.",
    v14p1: "durab.",
    v14p2: "flavor",
    v14p3: "texture",
    v14tsp: "teaspoons",
    v14line: "Best score per calories",
    l14: "Best score at each calorie level",
    axKcal: "calories",
  },
});
