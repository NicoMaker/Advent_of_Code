/* Giorno 3 — testi (it/en) */
registerDay(3, {
  t: "I rapporti degli ingranaggi",
  d: "Il motore ha numeri e simboli mescolati: somma i prodotti validi. Un messaggio rovinato contiene istruzioni <code>mul(a,b)</code> valide (solo numeri e senza spazi) mescolate a rumore. <b>P1:</b> somma tutti i prodotti a×b. <b>P2:</b> <code>don't()</code> disattiva le moltiplicazioni successive e <code>do()</code> le riattiva: somma solo quelle attive.",
  ex: "xmul(2,4)%&mul[3,7]!@^do_not_mul(5,5)+mul(32,64]then(mul(11,8)mul(8,5))",
  kind: "mul",
  p: { ico: ["💡", "🏘️", "🕯️"], tg: "💡" },
  insp: "Gear Ratios",
});
DAYEN[3] = {
  t: "Gear Ratios",
  d: "The engine has numbers and symbols mixed up: add up the valid products. A corrupted message contains valid <code>mul(a,b)</code> instructions (digits only, no spaces) mixed with noise. <b>P1:</b> add up all products a×b. <b>P2:</b> <code>don't()</code> disables the following multiplications and <code>do()</code> enables them again: add only the active ones.",
};
DAYVIS[3] = {
  it: "Ogni barra è il prodotto di una moltiplicazione trovata; verde se attiva, grigia se disattivata.",
  en: "Each bar is the product of a multiplication found; green if active, grey if disabled.",
};
DAYHELP[3] = [
  "Incolla il messaggio rovinato (anche su più righe).",
  "Paste the corrupted message (several rows allowed).",
  "Somma di tutte le moltiplicazioni",
  "Sum of all multiplications",
  "Somma delle moltiplicazioni attive",
  "Sum of the active multiplications",
];
