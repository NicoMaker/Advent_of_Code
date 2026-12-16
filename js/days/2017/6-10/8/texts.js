/* Giorno 8 — testi (it/en) */
registerDay(8, {
  t: "I registri impazziti",
  d: "Un piccolo processore cambia i suoi registri con istruzioni semplici. Una macchina ha un registro <code>X</code> = 1. <code>noop</code> dura 1 ciclo; <code>addx n</code> dura 2 cicli e alla fine somma n a X. <b>P1:</b> somma X × ciclo (X durante il ciclo) ai cicli 4, 12, 20… fino al 60. <b>P2:</b> lo schermo è largo 8 e a ogni ciclo accende il pixel della colonna corrente (da 0) se è a distanza ≤ 1 da X: quanti pixel si accendono in tutto.",
  ex: "noop\naddx 3\naddx -5\naddx 8\nnoop\naddx 4\naddx 2\nnoop\naddx -3\naddx 6\nnoop\naddx 1\naddx 2\naddx 5\nnoop\nnoop\naddx 3\naddx -1\nnoop\naddx 7\naddx -2\nnoop\naddx 4\naddx 1\naddx 2\nnoop\naddx 3",
  kind: "cpu",
  p: { first: 4, every: 8, last: 60, w: 8, ico: ["🔩", "⚙️", "🔧"], tg: "🔩" },
  insp: "I Heard You Like Registers",
});
DAYEN[8] = {
  t: "The Wild Registers",
  d: "A small processor changes its registers with simple instructions. A machine has a register <code>X</code> = 1. <code>noop</code> lasts 1 cycle; <code>addx n</code> lasts 2 cycles and adds n to X at the end. <b>P1:</b> add X × cycle (X during the cycle) at cycles 4, 12, 20… up to 60. <b>P2:</b> the screen is 8 wide and each cycle lights the pixel of the current column (from 0) if it is within 1 of X: how many pixels light up in total.",
};
DAYVIS[8] = {
  it: "La linea è il valore di X a ogni ciclo.",
  en: "The line is the value of X at every cycle.",
};
DAYHELP[8] = [
  "Una riga per istruzione: scegli noop oppure addx con un numero.",
  "One row per instruction: choose noop or addx with a number.",
  "Somma dei segnali",
  "Sum of signals",
  "Pixel accesi",
  "Lit pixels",
];
