/* Giorno 4 — testi (it/en) */
registerDay(4, {
  t: "Le parole d'ordine",
  d: "Per accendere la macchina serve una frase d'ordine senza ripetizioni. Ogni riga è una frase di parole. <b>P1:</b> quante righe non hanno parole ripetute. <b>P2:</b> quante righe non hanno nemmeno due parole che siano anagrammi.",
  ex: "aa bb cc dd ee\naa bb cc dd aa\naa bb cc dd aaa",
  kind: "words",
  p: { ico: ["🔧", "🔩", "⚙️"], tg: "🔧" },
  insp: "High-Entropy Passphrases",
});
DAYEN[4] = {
  t: "The Passphrases",
  d: "To switch the machine on you need a passphrase with no repeats. Each row is a phrase of words. <b>P1:</b> how many rows have no repeated word. <b>P2:</b> how many rows have no two words that are anagrams.",
};
DAYVIS[4] = {
  it: "Verde: riga valida; rosso: riga non valida per la regola della Parte 2.",
  en: "Green: valid row; red: invalid row under the Part 2 rule.",
};
DAYHELP[4] = [
  "Una riga per frase: scrivi le parole separate da spazio.",
  "One row per phrase: type the words separated by spaces.",
  "Righe senza ripetizioni",
  "Rows without repeats",
  "Righe senza anagrammi",
  "Rows without anagrams",
];
