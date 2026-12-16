/* Giorno 2 — testi (it/en) */
registerDay(2, {
  t: "La filosofia delle password",
  d: "Le password del deposito seguono regole sui caratteri ripetuti. Ogni riga è una frase di parole. <b>P1:</b> quante righe non hanno parole ripetute. <b>P2:</b> quante righe non hanno nemmeno due parole che siano anagrammi.",
  ex: "abcde fghij\nabcde xyz ecdab\na ab abc abd abf abj\niiii oiii ooii oooi oooo\noiii ioii iioi iiio",
  kind: "words",
  p: { ico: ["🗃️", "📦", "🚚"], tg: "🗃️" },
  insp: "Password Philosophy",
});
DAYEN[2] = {
  t: "Password Philosophy",
  d: "The depot's passwords follow rules about repeated characters. Each row is a phrase of words. <b>P1:</b> how many rows have no repeated word. <b>P2:</b> how many rows have no two words that are anagrams.",
};
DAYVIS[2] = {
  it: "Verde: riga valida; rosso: riga non valida per la regola della Parte 2.",
  en: "Green: valid row; red: invalid row under the Part 2 rule.",
};
DAYHELP[2] = [
  "Una riga per frase: scrivi le parole separate da spazio.",
  "One row per phrase: type the words separated by spaces.",
  "Righe senza ripetizioni",
  "Rows without repeats",
  "Righe senza anagrammi",
  "Rows without anagrams",
];
