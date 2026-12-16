/* Giorno 14 — testi (it/en) */
registerDay(14, {
  t: "I dati d'attracco",
  d: "Il messaggio di attracco contiene maschere e valori mischiati a rumore. Un messaggio rovinato contiene istruzioni <code>mul(a,b)</code> valide (solo numeri e senza spazi) mescolate a rumore. <b>P1:</b> somma tutti i prodotti a×b. <b>P2:</b> <code>don't()</code> disattiva le moltiplicazioni successive e <code>do()</code> le riattiva: somma solo quelle attive.",
  ex: "xmul(2,4)%&mul[3,7]!@^do_not_mul(5,5)+mul(32,64]then(mul(11,8)mul(8,5))",
  kind: "mul",
  p: { ico: ["🗃️", "📦", "🚚"], tg: "🗃️" },
  insp: "Docking Data",
});
DAYEN[14] = {
  t: "Docking Data",
  d: "The docking message contains masks and values mixed with noise. A corrupted message contains valid <code>mul(a,b)</code> instructions (digits only, no spaces) mixed with noise. <b>P1:</b> add up all products a×b. <b>P2:</b> <code>don't()</code> disables the following multiplications and <code>do()</code> enables them again: add only the active ones.",
};
DAYVIS[14] = {
  it: "Ogni barra è il prodotto di una moltiplicazione trovata; verde se attiva, grigia se disattivata.",
  en: "Each bar is the product of a multiplication found; green if active, grey if disabled.",
};
DAYHELP[14] = [
  "Incolla il messaggio rovinato (anche su più righe).",
  "Paste the corrupted message (several rows allowed).",
  "Somma di tutte le moltiplicazioni",
  "Sum of all multiplications",
  "Somma delle moltiplicazioni attive",
  "Sum of the active multiplications",
];
