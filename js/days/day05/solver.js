/* Giorno 5 — logica: lettura dei dati e soluzione (Parte 1 e Parte 2) */
const slope = (g, dx, dy) => {
  let x = 0,
    n = 0,
    p = [];
  for (let y = 0; y < g.length; y += dy) {
    const t = g[y][x % g[0].length] == "#";
    if (t) n++;
    p.push([x % g[0].length, y, t]);
    x += dx;
  }
  return { n, p };
};

registerDay(5, {
  f: (s) => {
    const g = L(s);
    return [
      slope(g, 3, 1).n,
      [
        [1, 1],
        [3, 1],
        [5, 1],
        [7, 1],
        [1, 2],
      ].reduce((a, [x, y]) => a * slope(g, x, y).n, 1),
    ];
  },
});
