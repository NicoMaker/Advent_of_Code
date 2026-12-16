/* Giorno 5 — testi (it/en) */
registerDay(5, {
  t: "Soleggiato con asteroidi",
  d: "Il computer di bordo legge istruzioni mentre passano gli asteroidi. Una macchina ha un registro <code>X</code> = 1. <code>noop</code> dura 1 ciclo; <code>addx n</code> dura 2 cicli e alla fine somma n a X. <b>P1:</b> somma X × ciclo (X durante il ciclo) ai cicli 5, 14, 23… fino al 60. <b>P2:</b> lo schermo è largo 10 e a ogni ciclo accende il pixel della colonna corrente (da 0) se è a distanza ≤ 1 da X: quanti pixel si accendono in tutto.",
  ex: "addx 15\naddx -11\naddx 6\naddx -3\naddx 5\nnoop\naddx 1\naddx 5\nnoop\naddx -4\naddx 2\naddx 7\nnoop\naddx 3\naddx -2\nnoop\naddx 4\naddx 1\nnoop\naddx 6\naddx -8\naddx 3\nnoop\naddx 2\naddx 5",
  kind: "cpu",
  p: { first: 5, every: 9, last: 60, w: 10, ico: ["🪐", "🚀", "🛰️"], tg: "🪐" },
  insp: "Sunny with a Chance of Asteroids",
});
DAYEN[5] = {
  t: "Sunny with Asteroids",
  d: "The on-board computer reads instructions while asteroids go by. A machine has a register <code>X</code> = 1. <code>noop</code> lasts 1 cycle; <code>addx n</code> lasts 2 cycles and adds n to X at the end. <b>P1:</b> add X × cycle (X during the cycle) at cycles 5, 14, 23… up to 60. <b>P2:</b> the screen is 10 wide and each cycle lights the pixel of the current column (from 0) if it is within 1 of X: how many pixels light up in total.",
};
DAYVIS[5] = {
  it: "La linea è il valore di X a ogni ciclo.",
  en: "The line is the value of X at every cycle.",
};
DAYHELP[5] = [
  "Una riga per istruzione: scegli noop oppure addx con un numero.",
  "One row per instruction: choose noop or addx with a number.",
  "Somma dei segnali",
  "Sum of signals",
  "Pixel accesi",
  "Lit pixels",
];
