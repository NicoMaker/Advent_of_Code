/* Giorno 4 — logica: lettura dei dati e soluzione (Parte 1 e Parte 2) */
const rng = (s) => L(s).map((l) => l.split(/[-,]/).map(Number));

registerDay(4, {
  f: (s) => {
    const p = rng(s);
    return [
      p.filter(([a, b, c, d]) => (a <= c && b >= d) || (c <= a && d >= b))
        .length,
      p.filter(([a, b, c, d]) => a <= d && c <= b).length,
    ];
  },
});
