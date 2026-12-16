/* Giorno 2 — testi (it/en) */
registerDay(2, {
  t: "L'allarme del programma",
  d: "Il computer di bordo salta da un'istruzione all'altra finché esce dal programma. Ogni numero dice di quanti posti saltare; dopo il salto il numero cambia. <b>P1:</b> passi per uscire se ogni numero aumenta di 1. <b>P2:</b> come prima, ma se il numero è almeno 4 diminuisce di 1.",
  ex: "0\n3\n0\n1\n-3",
  kind: "jumps",
  p: { lim: 4, ico: ["🪐", "🚀", "🛰️"], tg: "🪐" },
  insp: "1202 Program Alarm",
});
DAYEN[2] = {
  t: "The Program Alarm",
  d: "The on-board computer jumps from instruction to instruction until it leaves the program. Each number says how far to jump; after the jump it changes. <b>P1:</b> steps to get out if every number grows by 1. <b>P2:</b> the same, but if the number is at least 4 it decreases by 1.",
};
DAYVIS[2] = {
  it: "La linea mostra la posizione a ogni passo (Parte 1); quando scende sotto 0 o supera la fine sei fuori.",
  en: "The line shows the position at each step (Part 1); once it leaves the list you are out.",
};
DAYHELP[2] = [
  "Un salto per riga: scrivi il numero (anche negativo).",
  "One jump per row: type the number (negatives allowed).",
  "Passi per uscire",
  "Steps to get out",
  "Passi con la nuova regola",
  "Steps with the new rule",
];
