/* Giorno 25 — testi (it/en) */
registerDay(25, {
  t: "Il problema dell'arresto",
  d: "La macchina si ferma solo quando il nastro esce dal suo limite. Ogni numero dice di quanti posti saltare; dopo il salto il numero cambia. <b>P1:</b> passi per uscire se ogni numero aumenta di 1. <b>P2:</b> come prima, ma se il numero è almeno 2 diminuisce di 1.",
  ex: "0\n3\n0\n1\n-3",
  kind: "jumps",
  p: { lim: 2, ico: ["🔧", "🔩", "⚙️"], tg: "🔧" },
  insp: "The Halting Problem",
});
DAYEN[25] = {
  t: "The Halting Problem",
  d: "The machine stops only when the tape leaves its limit. Each number says how far to jump; after the jump it changes. <b>P1:</b> steps to get out if every number grows by 1. <b>P2:</b> the same, but if the number is at least 2 it decreases by 1.",
};
DAYVIS[25] = {
  it: "La linea mostra la posizione a ogni passo (Parte 1); quando scende sotto 0 o supera la fine sei fuori.",
  en: "The line shows the position at each step (Part 1); once it leaves the list you are out.",
};
DAYHELP[25] = [
  "Un salto per riga: scrivi il numero (anche negativo).",
  "One jump per row: type the number (negatives allowed).",
  "Passi per uscire",
  "Steps to get out",
  "Passi con la nuova regola",
  "Steps with the new rule",
];
