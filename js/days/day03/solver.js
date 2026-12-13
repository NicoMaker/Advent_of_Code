/* Giorno 3 — logica: lettura dei dati e soluzione (Parte 1 e Parte 2) */
const good1 = (w) =>
    (w.match(/[aeiou]/g) || []).length >= 3 &&
    /(.)\1/.test(w) &&
    !/ab|cd|pq|xy/.test(w),
  good2 = (w) => /(..).*\1/.test(w) && /(.).\1/.test(w);

registerDay(3, {
  f: (s) => [L(s).filter(good1).length, L(s).filter(good2).length],
});
