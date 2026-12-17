/* Giorno 22 — logica: lettura dei dati e soluzione (Parte 1 e Parte 2) */
const slope22 = (s) => {
  const g = digitMap(s).map((r) => [...r].map(Number)),
    H = g.length,
    W = g[0]?.length;
  if (!W || H > 30 || W > 30) throw new Error("mappa da 1×1 a 30×30");
  /* una slitta */
  const best = g.map((r) => r.slice());
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++)
      if (x || y)
        best[y][x] += Math.max(
          y ? best[y - 1][x] : -1,
          x ? best[y][x - 1] : -1,
        );
  const path = [[W - 1, H - 1]];
  for (let [x, y] = path[0]; x || y;) {
    if (!y || (x && best[y][x - 1] >= best[y - 1][x])) x--;
    else y--;
    path.unshift([x, y]);
  }
  /* due slitte che avanzano insieme: allo stesso passo t sono sulla stessa diagonale */
  let prev = new Map([["0,0", g[0][0]]]);
  for (let t = 1; t <= H + W - 2; t++) {
    const next = new Map(),
      lo = Math.max(0, t - H + 1),
      hi = Math.min(W - 1, t);
    for (let a = lo; a <= hi; a++)
      for (let b = a; b <= hi; b++) {
        let m = -1;
        for (const i of [a, a - 1])
          for (const j of [b, b - 1]) {
            const v = prev.get(Math.min(i, j) + "," + Math.max(i, j));
            if (v !== undefined && v > m) m = v;
          }
        if (m >= 0)
          next.set(a + "," + b, m + g[t - a][a] + (a == b ? 0 : g[t - b][b]));
      }
    prev = next;
  }
  return { g, path, a: best[H - 1][W - 1], b: prev.get(W - 1 + "," + (W - 1)) };
};

registerDay(22, {
  f: (s) => {
    const { a, b } = slope22(s);
    return [a, b];
  },
});
