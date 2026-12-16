/* Giorno 17 — testi (it/en) */
registerDay(17, {
  t: "Partenze delle renne",
  d: "Organizza le partenze dal cortile: ogni slitta ha una rotta e gli orari non devono sovrapporsi. Ogni riga assegna due turni (intervalli di numeri) a due elfi. <b>P1:</b> in quante coppie un turno è contenuto interamente nell'altro. <b>P2:</b> in quante coppie i turni si sovrappongono almeno in parte.",
  ex: "2-4 6-8\n2-3 4-5\n5-7 7-9\n2-8 3-7\n6-6 4-6\n2-6 4-8",
  kind: "overlap",
  p: { ico: ["⚗️", "🔬", "🧪"], tg: "⚗️" },
  extra: true,
});
DAYEN[17] = {
  t: "Reindeer Dispatch",
  d: "Schedule departures from the yard: every sleigh has a route, and their time slots must not overlap. Each row assigns two shifts (number ranges) to two elves. <b>P1:</b> in how many pairs one shift is fully contained in the other. <b>P2:</b> in how many pairs the shifts overlap at least partly.",
};
DAYVIS[17] = {
  it: "Barra piena = turno A, trasparente = turno B; giallo contenuto, verde sovrapposto, grigio separato.",
  en: "Solid bar = shift A, translucent = shift B; yellow contained, green overlapping, grey separate.",
};
DAYHELP[17] = [
  "Una riga per coppia: inizio e fine dei due turni.",
  "One row per pair: start and end of the two shifts.",
  "Turni contenuti",
  "Contained shifts",
  "Turni sovrapposti",
  "Overlapping shifts",
];
