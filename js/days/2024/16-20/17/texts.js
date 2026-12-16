/* Giorno 17 — testi (it/en) */
registerDay(17, {
  t: "Il computer cronospaziale",
  d: "Il computer esegue istruzioni sul registro X. Una macchina ha un registro <code>X</code> = 1. <code>noop</code> dura 1 ciclo; <code>addx n</code> dura 2 cicli e alla fine somma n a X. <b>P1:</b> somma X × ciclo (X durante il ciclo) ai cicli 4, 11, 18… fino al 50. <b>P2:</b> lo schermo è largo 9 e a ogni ciclo accende il pixel della colonna corrente (da 0) se è a distanza ≤ 1 da X: quanti pixel si accendono in tutto.",
  ex: "addx 15\naddx -11\naddx 6\naddx -3\naddx 5\nnoop\naddx 1\naddx 5\nnoop\naddx -4\naddx 2\naddx 7\nnoop\naddx 3\naddx -2\nnoop\naddx 4\naddx 1\nnoop\naddx 6\naddx -8\naddx 3\nnoop\naddx 2\naddx 5",
  kind: "cpu",
  p: { first: 4, every: 7, last: 50, w: 9, ico: ["🦌", "✉️", "📮"], tg: "🦌" },
  insp: "Chronospatial Computer",
});
DAYEN[17] = {
  t: "The Chronospatial Computer",
  d: "The computer runs instructions on the X register. A machine has a register <code>X</code> = 1. <code>noop</code> lasts 1 cycle; <code>addx n</code> lasts 2 cycles and adds n to X at the end. <b>P1:</b> add X × cycle (X during the cycle) at cycles 4, 11, 18… up to 50. <b>P2:</b> the screen is 9 wide and each cycle lights the pixel of the current column (from 0) if it is within 1 of X: how many pixels light up in total.",
};
DAYVIS[17] = {
  it: "La linea è il valore di X a ogni ciclo.",
  en: "The line is the value of X at every cycle.",
};
DAYHELP[17] = [
  "Una riga per istruzione: scegli noop oppure addx con un numero.",
  "One row per instruction: choose noop or addx with a number.",
  "Somma dei segnali",
  "Sum of signals",
  "Pixel accesi",
  "Lit pixels",
];
