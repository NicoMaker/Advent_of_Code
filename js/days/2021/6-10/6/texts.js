/* Giorno 6 — testi (it/en) */
registerDay(6, {
  t: "I pesci lanterna",
  d: "I pesci lanterna si riproducono ogni giorno: conta quanti sono. Ogni creatura ha un timer (0–8). A ogni giorno scende di 1; a 0 ne nasce una nuova con timer 8 e la madre riparte da 6. <b>P1:</b> quante creature ci sono dopo 18 giorni. <b>P2:</b> dopo 80 giorni.",
  ex: "3\n4\n3\n1\n2",
  kind: "growth",
  p: { d1: 18, d2: 80, ico: ["🧸", "🪀", "🏭"], tg: "🧸" },
  insp: "Lanternfish",
});
DAYEN[6] = {
  t: "Lanternfish",
  d: "The lanternfish reproduce every day: count how many there are. Each creature has a timer (0–8). Every day it drops by 1; at 0 a new one is born with timer 8 and the parent restarts at 6. <b>P1:</b> how many creatures after 18 days. <b>P2:</b> after 80 days.",
};
DAYVIS[6] = {
  it: "La curva è il numero di creature giorno dopo giorno: cresce sempre più in fretta.",
  en: "The curve is the number of creatures day by day: it grows faster and faster.",
};
DAYHELP[6] = [
  "Un timer per riga (da 0 a 8).",
  "One timer per row (0 to 8).",
  "Creature al giorno della Parte 1",
  "Creatures on the Part 1 day",
  "Creature al giorno della Parte 2",
  "Creatures on the Part 2 day",
];
