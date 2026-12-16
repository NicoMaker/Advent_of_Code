/* Giorno 7 — testi (it/en) */
registerDay(7, {
  t: "Il circuito di amplificazione",
  d: "Il segnale si amplifica giorno dopo giorno attraverso gli amplificatori. Ogni creatura ha un timer (0–8). A ogni giorno scende di 1; a 0 ne nasce una nuova con timer 8 e la madre riparte da 6. <b>P1:</b> quante creature ci sono dopo 15 giorni. <b>P2:</b> dopo 70 giorni.",
  ex: "3\n4\n3\n1\n2",
  kind: "growth",
  p: { d1: 15, d2: 70, ico: ["🛰️", "🪐", "🚀"], tg: "🛰️" },
  insp: "Amplification Circuit",
});
DAYEN[7] = {
  t: "The Amplification Circuit",
  d: "The signal is amplified day after day through the amplifiers. Each creature has a timer (0–8). Every day it drops by 1; at 0 a new one is born with timer 8 and the parent restarts at 6. <b>P1:</b> how many creatures after 15 days. <b>P2:</b> after 70 days.",
};
DAYVIS[7] = {
  it: "La curva è il numero di creature giorno dopo giorno: cresce sempre più in fretta.",
  en: "The curve is the number of creatures day by day: it grows faster and faster.",
};
DAYHELP[7] = [
  "Un timer per riga (da 0 a 8).",
  "One timer per row (0 to 8).",
  "Creature al giorno della Parte 1",
  "Creatures on the Part 1 day",
  "Creature al giorno della Parte 2",
  "Creatures on the Part 2 day",
];
