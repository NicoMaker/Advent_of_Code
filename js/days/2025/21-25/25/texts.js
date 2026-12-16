/* Giorno 25 — testi (it/en) */
registerDay(25, {
  t: "Controllo della vigilia",
  d: "È la vigilia: usa gli indizi raccolti nel laboratorio per controllare la lista finale e assicurarti che tutto sia pronto. Ogni riga è una sequenza di parentesi <code>( ) [ ] { }</code>. Una riga <i>corrotta</i> chiude una parentesi con quella sbagliata: la prima chiusura errata vale 3 per <code>)</code>, 57 per <code>]</code>, 1197 per <code>}</code>. <b>P1:</b> somma i punti delle righe corrotte. <b>P2:</b> le righe <i>incomplete</i> si completano chiudendo tutto: il punteggio parte da 0 e per ogni chiusura aggiunta diventa ×5 + (1 per <code>)</code>, 2 per <code>]</code>, 3 per <code>}</code>); il risultato è il valore mediano.",
  ex: "([{}])\n(]\n{[(\n[({(",
  kind: "brackets",
  p: { w: { ")": 3, "]": 57, "}": 1197 }, ico: ["🧪", "⚗️", "🔬"], tg: "🧪" },
  extra: true,
});
DAYEN[25] = {
  t: "Christmas Eve Final Check",
  d: "It's Christmas Eve: use the clues from the workshop to check the final list and make sure everything is ready. Each row is a sequence of brackets <code>( ) [ ] { }</code>. A <i>corrupted</i> row closes a bracket with the wrong one: the first wrong closing is worth 3 for <code>)</code>, 57 for <code>]</code>, 1197 for <code>}</code>. <b>P1:</b> add up the points of the corrupted rows. <b>P2:</b> <i>incomplete</i> rows are completed by closing everything: the score starts at 0 and for every closing added becomes ×5 + (1 for <code>)</code>, 2 for <code>]</code>, 3 for <code>}</code>); the result is the median value.",
};
DAYVIS[25] = {
  it: "Le barre rosse sono le righe corrotte (punti di errore), le verdi quelle incomplete (punti di completamento).",
  en: "Red bars are corrupted rows (error points), green ones are incomplete rows (completion points).",
};
DAYHELP[25] = [
  "Tocca le parentesi per scrivere ogni riga.",
  "Tap the brackets to write each row.",
  "Punti degli errori",
  "Error points",
  "Punteggio mediano di completamento",
  "Median completion score",
];
