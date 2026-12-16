/* Giorno 16 — calcolo delle due risposte */
(() => {
  const N4 = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];
  /* ricerca in ampiezza: stato = (casella, muri sfondati) */
  const bfs = (g, smash) => {
    const H = g.length,
      W = g[0].length;
    let s = null,
      e = null;
    g.forEach((r, y) =>
      [...r].forEach((c, x) => {
        if (c == "S") s = [x, y];
        if (c == "E") e = [x, y];
      }),
    );
    if (!s || !e) return null;
    const dist = new Map([[s[0] + "," + s[1] + ",0", 0]]),
      q = [[s[0], s[1], 0]];
    for (let i = 0; i < q.length; i++) {
      const [x, y, u] = q[i],
        d = dist.get(x + "," + y + "," + u);
      if (x == e[0] && y == e[1]) return d;
      for (const [a, b] of N4) {
        const nx = x + a,
          ny = y + b,
          c = g[ny]?.[nx];
        if (c === undefined) continue;
        const nu = u + (c == "#" ? 1 : 0);
        if (nu > smash) continue;
        const k = nx + "," + ny + "," + nu;
        if (!dist.has(k)) (dist.set(k, d + 1), q.push([nx, ny, nu]));
      }
    }
    return null;
  };
  registerDay(16, {
    f: (s) => {
      const g = L(s).filter(Boolean),
        a = bfs(g, 0),
        b = bfs(g, 1);
      return [a ?? "—", b ?? "—"];
    },
  });
})();
