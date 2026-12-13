/* Giorno 9 — logica: lettura dei dati e soluzione (Parte 1 e Parte 2) */
const low = (g) => {
  const o = new Set();
  g.forEach((r, y) =>
    r.forEach((h, x) => {
      if (
        [
          [0, 1],
          [0, -1],
          [1, 0],
          [-1, 0],
        ].every(([a, b]) => (g[y + b]?.[x + a] ?? 10) > h)
      )
        o.add(x + "," + y);
    }),
  );
  return o;
};

registerDay(9, {
  f: (s) => {
    const g = digitMap(s).map((r) => [...r].map(Number));
    let r = 0;
    const l = low(g);
    l.forEach((k) => {
      const [x, y] = k.split(",");
      r += g[y][x] + 1;
    });
    return [l.size, r];
  },
});
