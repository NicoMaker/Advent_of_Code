/* Giorno 20 — testi (it/en) */
registerDay(20, {
  t: "Il puzzle giurassico",
  d: "I pezzi del puzzle sono tessere di lettere: trova le combinazioni. Una griglia di lettere. <b>P1:</b> quante volte compare <code>XMAS</code>, in orizzontale, verticale o diagonale, anche al contrario. <b>P2:</b> quante volte due <code>MAS</code> si incrociano a forma di X (in diagonale, in qualunque verso) con la <code>A</code> al centro.",
  ex: "MMMSXXMASM\nMSAMXMSMSA\nAMXSXMAAMM\nMSAMASMSMX\nXMASAMXAMM\nXXAMMXXAMA\nSMSMSASXSS\nSAXAMASAAA\nMAMMMXMMMM\nMXMXAXMASX",
  kind: "xmas",
  p: { ico: ["🗃️", "📦", "🚚"], tg: "🗃️" },
  insp: "Jurassic Jigsaw",
});
DAYEN[20] = {
  t: "Jurassic Jigsaw",
  d: "The jigsaw pieces are letter tiles: find the combinations. A grid of letters. <b>P1:</b> how many times <code>XMAS</code> appears, horizontally, vertically or diagonally, even backwards. <b>P2:</b> how many times two <code>MAS</code> cross in an X shape (diagonally, either direction) sharing the <code>A</code> in the middle.",
};
DAYVIS[20] = {
  it: "Le lettere luminose fanno parte di almeno un XMAS.",
  en: "Glowing letters belong to at least one XMAS.",
};
DAYHELP[20] = [
  "Scrivi o incolla la griglia di lettere (X, M, A, S).",
  "Type or paste the letter grid (X, M, A, S).",
  "Quanti XMAS",
  "How many XMAS",
  "Quante X di MAS",
  "How many X-shaped MAS",
];
