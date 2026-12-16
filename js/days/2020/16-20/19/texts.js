/* Giorno 19 — testi (it/en) */
registerDay(19, {
  t: "I messaggi dei mostri",
  d: "I mostri scrivono messaggi con regole strane: somma i prodotti validi. Un messaggio rovinato contiene istruzioni <code>mul(a,b)</code> valide (solo numeri e senza spazi) mescolate a rumore. <b>P1:</b> somma tutti i prodotti a×b. <b>P2:</b> <code>don't()</code> disattiva le moltiplicazioni successive e <code>do()</code> le riattiva: somma solo quelle attive.",
  ex: "mul(3,3)don't()mul(5,5)do()mul(2,2)",
  kind: "mul",
  p: { ico: ["🚚", "🗃️", "📦"], tg: "🚚" },
  insp: "Monster Messages",
});
DAYEN[19] = {
  t: "Monster Messages",
  d: "The monsters write messages with odd rules: add up the valid products. A corrupted message contains valid <code>mul(a,b)</code> instructions (digits only, no spaces) mixed with noise. <b>P1:</b> add up all products a×b. <b>P2:</b> <code>don't()</code> disables the following multiplications and <code>do()</code> enables them again: add only the active ones.",
};
DAYVIS[19] = {
  it: "Ogni barra è il prodotto di una moltiplicazione trovata; verde se attiva, grigia se disattivata.",
  en: "Each bar is the product of a multiplication found; green if active, grey if disabled.",
};
DAYHELP[19] = [
  "Incolla il messaggio rovinato (anche su più righe).",
  "Paste the corrupted message (several rows allowed).",
  "Somma di tutte le moltiplicazioni",
  "Sum of all multiplications",
  "Somma delle moltiplicazioni attive",
  "Sum of the active multiplications",
];
