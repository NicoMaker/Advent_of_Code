/* Giorno 11 — testi (it/en) */
registerDay(11, {
  t: "Scimmie in mezzo",
  d: "Le scimmie si passano gli oggetti e la loro popolazione cresce. Ogni creatura ha un timer (0–8). A ogni giorno scende di 1; a 0 ne nasce una nuova con timer 8 e la madre riparte da 6. <b>P1:</b> quante creature ci sono dopo 20 giorni. <b>P2:</b> dopo 100 giorni.",
  ex: "3\n4\n3\n1\n2",
  kind: "growth",
  p: { d1: 20, d2: 100, ico: ["⛺", "❄️", "🧭"], tg: "⛺" },
  insp: "Monkey in the Middle",
});
DAYEN[11] = {
  t: "Monkey in the Middle",
  d: "The monkeys pass items around and their population grows. Each creature has a timer (0–8). Every day it drops by 1; at 0 a new one is born with timer 8 and the parent restarts at 6. <b>P1:</b> how many creatures after 20 days. <b>P2:</b> after 100 days.",
};
DAYVIS[11] = {
  it: "La curva è il numero di creature giorno dopo giorno: cresce sempre più in fretta.",
  en: "The curve is the number of creatures day by day: it grows faster and faster.",
};
DAYHELP[11] = [
  "Un timer per riga (da 0 a 8).",
  "One timer per row (0 to 8).",
  "Creature al giorno della Parte 1",
  "Creatures on the Part 1 day",
  "Creature al giorno della Parte 2",
  "Creatures on the Part 2 day",
];
