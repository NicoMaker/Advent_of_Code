/* Giorno 17 — testi (it/en) */
registerDay(17, {
  t: "Il tiro perfetto",
  d: "La sonda viene lanciata: segui la crescita della sua traiettoria. Ogni creatura ha un timer (0–8). A ogni giorno scende di 1; a 0 ne nasce una nuova con timer 8 e la madre riparte da 6. <b>P1:</b> quante creature ci sono dopo 12 giorni. <b>P2:</b> dopo 30 giorni.",
  ex: "2\n3\n2\n0\n1",
  kind: "growth",
  p: { d1: 12, d2: 30, ico: ["🏭", "🧸", "🪀"], tg: "🏭" },
  insp: "Trick Shot",
});
DAYEN[17] = {
  t: "Trick Shot",
  d: "The probe is launched: follow the growth of its trajectory. Each creature has a timer (0–8). Every day it drops by 1; at 0 a new one is born with timer 8 and the parent restarts at 6. <b>P1:</b> how many creatures after 12 days. <b>P2:</b> after 30 days.",
};
DAYVIS[17] = {
  it: "La curva è il numero di creature giorno dopo giorno: cresce sempre più in fretta.",
  en: "The curve is the number of creatures day by day: it grows faster and faster.",
};
DAYHELP[17] = [
  "Un timer per riga (da 0 a 8).",
  "One timer per row (0 to 8).",
  "Creature al giorno della Parte 1",
  "Creatures on the Part 1 day",
  "Creature al giorno della Parte 2",
  "Creatures on the Part 2 day",
];
