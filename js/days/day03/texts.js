/* Giorno 3 — testi (it/en): titolo, descrizione, esempio, aiuto, guida al grafico */
registerDay(3, {
  t: "Parole buone e cattive",
  d: '<b>P1:</b> "buona" se ha ≥3 vocali, una doppia lettera e nessuna tra <i>ab, cd, pq, xy</i>. <b>P2:</b> buona se ha una coppia di lettere ripetuta 2 volte e una lettera ripetuta con una in mezzo.',
  ex: "ugknbfddgicrmopn\naaa\njchzalrnumimnmhp\nqjhvhtzxzqqjkmpb\nxxyxx\nhaegwjzuvuyypxyu",
});

/* titolo e descrizione in inglese */
DAYEN[3] = {
  t: "Nice and naughty words",
  d: '<b>P1:</b> "nice" if it has ≥3 vowels, a double letter and none of <i>ab, cd, pq, xy</i>. <b>P2:</b> nice if it has a pair of letters appearing twice and a letter repeated with one letter between.',
};

/* guida alla lettura del grafico */
DAYVIS[3] = {
  it: "Il grafico ad anello divide le parole in categorie: la legenda riporta quante rispettano ciascuna regola.",
  en: "The donut chart groups words by category; the legend shows how many match each rule.",
};

/* aiuto sotto i campi: [consiglio IT, EN, etichetta P1 IT, EN, etichetta P2 IT, EN] */
DAYHELP[3] = [
  "Una riga per parola: scrivila nella casella.",
  "One row per word: type it in the box.",
  "Parole buone (regole 1)",
  "Nice words (rules 1)",
  "Parole buone (regole 2)",
  "Nice words (rules 2)",
];

/* testi del grafico e dei risultati di questo giorno */
addUI({
  it: {
    cBoth: "Valide per entrambe",
    cO1: "Solo regole 1",
    cO2: "Solo regole 2",
    cNone: "Cattive",
    v3: "🟡 buona P2 · 🟢 buona P1 · 🔴 cattiva",
    l3: "Parole buone accumulate",
    axWord: "parola",
  },
  en: {
    cBoth: "Nice by both",
    cO1: "Rules 1 only",
    cO2: "Rules 2 only",
    cNone: "Naughty",
    v3: "🟡 nice P2 · 🟢 nice P1 · 🔴 naughty",
    l3: "Nice words so far",
    axWord: "word",
  },
});
