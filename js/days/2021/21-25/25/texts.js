/* Giorno 25 — testi (it/en) */
registerDay(25, {
  t: "Il cetriolo di mare",
  d: "I cetrioli avanzano sul fondale seguendo sentieri a salire. Mappa di altezze (0–9). Un <i>sentiero</i> parte da una casella 0 e sale di 1 a ogni passo (su, giù, sinistra, destra) fino a un 9. <b>P1:</b> il <i>punteggio</i> di una partenza è quanti 9 diversi raggiunge: somma i punteggi. <b>P2:</b> la <i>valutazione</i> è quanti sentieri distinti partono da lì: somma le valutazioni.",
  ex: "89010123\n78121874\n87430965\n96549874\n45678903\n32019012\n01329801\n10456732",
  kind: "trail",
  p: { ico: ["🪀", "🏭", "🧸"], tg: "🪀" },
  insp: "Sea Cucumber",
});
DAYEN[25] = {
  t: "Sea Cucumber",
  d: "The cucumbers advance along the seabed following uphill trails. A height map (0–9). A <i>trail</i> starts at a 0 and rises by 1 at each step (up, down, left, right) up to a 9. <b>P1:</b> a trailhead's <i>score</i> is how many different 9s it reaches: add up the scores. <b>P2:</b> its <i>rating</i> is how many distinct trails start there: add up the ratings.",
};
DAYVIS[25] = {
  it: "Le caselle luminose sono le partenze (altezza 0).",
  en: "Glowing cells are the trailheads (height 0).",
};
DAYHELP[25] = [
  "Scrivi una cifra (0–9) in ogni casella.",
  "Type a digit (0–9) in each cell.",
  "Somma dei punteggi",
  "Sum of scores",
  "Somma delle valutazioni",
  "Sum of ratings",
];
