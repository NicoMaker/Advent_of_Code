/* Giorno 25 — logica: lettura dei dati e soluzione (Parte 1 e Parte 2) */
const night25 = (s) => {
  const g = L(s).filter(Boolean),
    S = [],
    C = [];
  g.forEach((r, y) =>
    [...r].forEach((c, x) =>
      c == "S" ? S.push([x, y]) : c == "C" && C.push([x, y]),
    ),
  );
  if (S.length != 1) throw new Error("serve una sola slitta S");
  if (!C.length || C.length > 10) throw new Error("da 1 a 10 case");
  const P = [S[0], ...C];
  const dist = P.map(([sx, sy]) => {
    const seen = new Map([[sx + "," + sy, 0]]),
      q = [[sx, sy]];
    for (let i = 0; i < q.length; i++) {
      const [x, y] = q[i];
      for (const [a, b] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        const c = g[y + b]?.[x + a],
          k = x + a + "," + (y + b);
        if (c !== undefined && c != "#" && !seen.has(k)) {
          seen.set(k, seen.get(x + "," + y) + 1);
          q.push([x + a, y + b]);
        }
      }
    }
    return P.map(([x, y]) => seen.get(x + "," + y) ?? Infinity);
  });
  const n = C.length,
    memo = new Map();
  /* costo minimo dal punto i, con le case "mask" già servite */
  const go = (i, mask, back) => {
    if (mask == (1 << n) - 1) return { d: back ? dist[i][0] : 0, p: [] };
    const key = `${i},${mask},${back}`;
    if (memo.has(key)) return memo.get(key);
    let best = { d: Infinity, p: [] };
    for (let j = 1; j <= n; j++) {
      if (mask & (1 << (j - 1))) continue;
      const r = go(j, mask | (1 << (j - 1)), back),
        d = dist[i][j] + r.d;
      if (d < best.d) best = { d, p: [j, ...r.p] };
    }
    memo.set(key, best);
    return best;
  };
  return { g, P, dist, a: go(0, 0, 0), b: go(0, 0, 1) };
};

registerDay(25, {
  f: (s) => {
    const { a, b } = night25(s);
    return [a, b].map((r) => (r.d == Infinity ? "—" : r.d));
  },
});
