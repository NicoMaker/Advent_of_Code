/* Giorno 11 — logica: lettura dei dati e soluzione (Parte 1 e Parte 2) */
const deer = (s) => {
  const [T, ...r] = L(s);
  return {
    t: +T,
    R: r.map((l) => {
      const [n, a, b, c] = l.trim().split(/\s+/);
      return { n, q: [+a, +b, +c] };
    }),
  };
};

const dist = ([v, a, b], t) =>
  Math.floor(t / (a + b)) * v * a + Math.min(t % (a + b), a) * v;

registerDay(11, {
  f: (s) => {
    const { t, R } = deer(s),
      pt = R.map(() => 0);
    for (let i = 1; i <= t; i++) {
      const x = R.map((r) => dist(r.q, i)),
        m = Math.max(...x);
      x.forEach((e, j) => e == m && pt[j]++);
    }
    return [Math.max(...R.map((r) => dist(r.q, t))), Math.max(...pt)];
  },
});
