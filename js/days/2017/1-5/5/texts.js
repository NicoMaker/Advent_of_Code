/* Giorno 5 — testi (it/en) */
registerDay(5, {
  t: "I trampolini storti",
  d: "Una fila di trampolini molleggia l'elfo avanti e indietro, e cambia a ogni salto. Ogni numero dice di quanti posti saltare; dopo il salto il numero cambia. <b>P1:</b> passi per uscire se ogni numero aumenta di 1. <b>P2:</b> come prima, ma se il numero è almeno 3 diminuisce di 1.",
  ex: "2\n3\n0\n3\n-1\n0\n1\n-2",
  kind: "jumps",
  p: { lim: 3, ico: ["🔩", "⚙️", "🔧"], tg: "🔩" },
  insp: "A Maze of Twisty Trampolines, All Alike",
});
DAYEN[5] = {
  t: "The Twisty Trampolines",
  d: "A row of trampolines bounces the elf back and forth, changing with every jump. Each number says how far to jump; after the jump it changes. <b>P1:</b> steps to get out if every number grows by 1. <b>P2:</b> the same, but if the number is at least 3 it decreases by 1.",
};
DAYVIS[5] = {
  it: "La linea mostra la posizione a ogni passo (Parte 1); quando scende sotto 0 o supera la fine sei fuori.",
  en: "The line shows the position at each step (Part 1); once it leaves the list you are out.",
};
DAYHELP[5] = [
  "Un salto per riga: scrivi il numero (anche negativo).",
  "One jump per row: type the number (negatives allowed).",
  "Passi per uscire",
  "Steps to get out",
  "Passi con la nuova regola",
  "Steps with the new rule",
];
