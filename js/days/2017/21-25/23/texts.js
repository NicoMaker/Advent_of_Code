/* Giorno 23 — testi (it/en) */
registerDay(23, {
  t: "Il coprocessore in fiamme",
  d: "Il coprocessore si surriscalda: i timer vanno contati giorno per giorno. Ogni creatura ha un timer (0–8). A ogni giorno scende di 1; a 0 ne nasce una nuova con timer 8 e la madre riparte da 6. <b>P1:</b> quante creature ci sono dopo 10 giorni. <b>P2:</b> dopo 40 giorni.",
  ex: "2\n3\n2\n0\n1",
  kind: "growth",
  p: { d1: 10, d2: 40, ico: ["🔩", "⚙️", "🔧"], tg: "🔩" },
  insp: "Coprocessor Conflagration",
});
DAYEN[23] = {
  t: "The Burning Coprocessor",
  d: "The coprocessor overheats: the timers must be counted day by day. Each creature has a timer (0–8). Every day it drops by 1; at 0 a new one is born with timer 8 and the parent restarts at 6. <b>P1:</b> how many creatures after 10 days. <b>P2:</b> after 40 days.",
};
DAYVIS[23] = {
  it: "La curva è il numero di creature giorno dopo giorno: cresce sempre più in fretta.",
  en: "The curve is the number of creatures day by day: it grows faster and faster.",
};
DAYHELP[23] = [
  "Un timer per riga (da 0 a 8).",
  "One timer per row (0 to 8).",
  "Creature al giorno della Parte 1",
  "Creatures on the Part 1 day",
  "Creature al giorno della Parte 2",
  "Creatures on the Part 2 day",
];
