/* Giorno 15 — testi (it/en) */
registerDay(15, {
  t: "La zona senza fari",
  d: "I sensori coprono intervalli: quali numeri sono esclusi dai fari? Ogni riga è un intervallo di numeri interi, estremi compresi (inizio e fine). <b>P1:</b> quanti numeri interi diversi sono coperti da almeno un intervallo. <b>P2:</b> quanti intervalli si sovrappongono al massimo nello stesso punto.",
  ex: "3 5\n10 14\n16 20\n12 18",
  kind: "intervals",
  p: { ico: ["❄️", "🧭", "⛺"], tg: "❄️" },
  insp: "Beacon Exclusion Zone",
});
DAYEN[15] = {
  t: "Beacon Exclusion Zone",
  d: "The sensors cover ranges: which numbers are excluded by the beacons? Each row is a range of whole numbers, ends included (start and end). <b>P1:</b> how many different whole numbers are covered by at least one range. <b>P2:</b> the largest number of ranges overlapping at the same point.",
};
DAYVIS[15] = {
  it: "Ogni barra è un intervallo; la linea sotto conta quanti intervalli coprono ogni punto.",
  en: "Each bar is a range; the line below counts how many ranges cover each point.",
};
DAYHELP[15] = [
  "Una riga per intervallo: dove inizia e dove finisce.",
  "One row per range: where it starts and ends.",
  "Numeri coperti",
  "Numbers covered",
  "Massima sovrapposizione",
  "Maximum overlap",
];
