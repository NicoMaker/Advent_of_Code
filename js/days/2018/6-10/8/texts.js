/* Giorno 8 — testi (it/en) */
registerDay(8, {
  t: "La memoria da manovrare",
  d: "Un albero di numeri porta a una cima: conta partenze e percorsi. Mappa di altezze (0–9). Un <i>sentiero</i> parte da una casella 0 e sale di 1 a ogni passo (su, giù, sinistra, destra) fino a un 9. <b>P1:</b> il <i>punteggio</i> di una partenza è quanti 9 diversi raggiunge: somma i punteggi. <b>P2:</b> la <i>valutazione</i> è quanti sentieri distinti partono da lì: somma le valutazioni.",
  ex: "0123\n1234\n8765\n9876",
  kind: "trail",
  p: { ico: ["🧰", "🔨", "🪚"], tg: "🧰" },
  insp: "Memory Maneuver",
});
DAYEN[8] = {
  t: "Memory Maneuver",
  d: "A tree of numbers leads to a peak: count trailheads and routes. A height map (0–9). A <i>trail</i> starts at a 0 and rises by 1 at each step (up, down, left, right) up to a 9. <b>P1:</b> a trailhead's <i>score</i> is how many different 9s it reaches: add up the scores. <b>P2:</b> its <i>rating</i> is how many distinct trails start there: add up the ratings.",
};
DAYVIS[8] = {
  it: "Le caselle luminose sono le partenze (altezza 0).",
  en: "Glowing cells are the trailheads (height 0).",
};
DAYHELP[8] = [
  "Scrivi una cifra (0–9) in ogni casella.",
  "Type a digit (0–9) in each cell.",
  "Somma dei punteggi",
  "Sum of scores",
  "Somma delle valutazioni",
  "Sum of ratings",
];
