/* Giorno 10 — testi (it/en) */
registerDay(10, {
  t: "La stazione di monitoraggio",
  d: "Gli asteroidi sono lettere su una mappa: trova le formazioni di segnali. Una griglia di lettere. <b>P1:</b> quante volte compare <code>XMAS</code>, in orizzontale, verticale o diagonale, anche al contrario. <b>P2:</b> quante volte due <code>MAS</code> si incrociano a forma di X (in diagonale, in qualunque verso) con la <code>A</code> al centro.",
  ex: "XMAS\n.MM.\nSAAS\nM..M",
  kind: "xmas",
  p: { ico: ["🛰️", "🪐", "🚀"], tg: "🛰️" },
  insp: "Monitoring Station",
});
DAYEN[10] = {
  t: "The Monitoring Station",
  d: "The asteroids are letters on a map: find the signal formations. A grid of letters. <b>P1:</b> how many times <code>XMAS</code> appears, horizontally, vertically or diagonally, even backwards. <b>P2:</b> how many times two <code>MAS</code> cross in an X shape (diagonally, either direction) sharing the <code>A</code> in the middle.",
};
DAYVIS[10] = {
  it: "Le lettere luminose fanno parte di almeno un XMAS.",
  en: "Glowing letters belong to at least one XMAS.",
};
DAYHELP[10] = [
  "Scrivi o incolla la griglia di lettere (X, M, A, S).",
  "Type or paste the letter grid (X, M, A, S).",
  "Quanti XMAS",
  "How many XMAS",
  "Quante X di MAS",
  "How many X-shaped MAS",
];
