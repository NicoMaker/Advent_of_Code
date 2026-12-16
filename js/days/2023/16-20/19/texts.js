/* Giorno 19 — testi (it/en) */
registerDay(19, {
  t: "In abbondanza",
  d: "Le parti del villaggio coprono intervalli di valori. Ogni riga è un intervallo di numeri interi, estremi compresi (inizio e fine). <b>P1:</b> quanti numeri interi diversi sono coperti da almeno un intervallo. <b>P2:</b> quanti intervalli si sovrappongono al massimo nello stesso punto.",
  ex: "1 4\n3 6\n8 9",
  kind: "intervals",
  p: { ico: ["🏘️", "🕯️", "💡"], tg: "🏘️" },
  insp: "Aplenty",
});
DAYEN[19] = {
  t: "Aplenty",
  d: "The village's parts cover ranges of values. Each row is a range of whole numbers, ends included (start and end). <b>P1:</b> how many different whole numbers are covered by at least one range. <b>P2:</b> the largest number of ranges overlapping at the same point.",
};
DAYVIS[19] = {
  it: "Ogni barra è un intervallo; la linea sotto conta quanti intervalli coprono ogni punto.",
  en: "Each bar is a range; the line below counts how many ranges cover each point.",
};
DAYHELP[19] = [
  "Una riga per intervallo: dove inizia e dove finisce.",
  "One row per range: where it starts and ends.",
  "Numeri coperti",
  "Numbers covered",
  "Massima sovrapposizione",
  "Maximum overlap",
];
