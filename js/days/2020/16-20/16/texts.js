/* Giorno 16 — testi (it/en) */
registerDay(16, {
  t: "La traduzione dei biglietti",
  d: "I biglietti indicano intervalli validi: conta quali coincidono. Ogni riga assegna due turni (intervalli di numeri) a due elfi. <b>P1:</b> in quante coppie un turno è contenuto interamente nell'altro. <b>P2:</b> in quante coppie i turni si sovrappongono almeno in parte.",
  ex: "2-4 6-8\n2-3 4-5\n5-7 7-9\n2-8 3-7\n6-6 4-6\n2-6 4-8",
  kind: "overlap",
  p: { ico: ["🚚", "🗃️", "📦"], tg: "🚚" },
  insp: "Ticket Translation",
});
DAYEN[16] = {
  t: "Ticket Translation",
  d: "Tickets show valid ranges: count which ones coincide. Each row assigns two shifts (number ranges) to two elves. <b>P1:</b> in how many pairs one shift is fully contained in the other. <b>P2:</b> in how many pairs the shifts overlap at least partly.",
};
DAYVIS[16] = {
  it: "Barra piena = turno A, trasparente = turno B; giallo contenuto, verde sovrapposto, grigio separato.",
  en: "Solid bar = shift A, translucent = shift B; yellow contained, green overlapping, grey separate.",
};
DAYHELP[16] = [
  "Una riga per coppia: inizio e fine dei due turni.",
  "One row per pair: start and end of the two shifts.",
  "Turni contenuti",
  "Contained shifts",
  "Turni sovrapposti",
  "Overlapping shifts",
];
