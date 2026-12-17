/* Giorno 17 — logica: lettura dei dati e soluzione (Parte 1 e Parte 2) */
const lights17 = (s, stuck) => {
  const rows = L(s).filter(Boolean),
    H = rows.length,
    W = Math.max(0, ...rows.map((r) => r.length));
  if (!H || H > 40 || W > 40) throw new Error("mappa da 1×1 a 40×40");
  let g = Array.from({ length: H }, (_, y) =>
    Array.from({ length: W }, (_, x) => (rows[y][x] == "#" ? 1 : 0)),
  );
  const fix = () => {
    if (stuck)
      for (const y of [0, H - 1]) for (const x of [0, W - 1]) g[y][x] = 1;
  };
  const count = () => g.flat().reduce((a, v) => a + v, 0);
  fix();
  const hist = [count()];
  for (let t = 0; t < 100; t++) {
    g = g.map((r, y) =>
      r.map((v, x) => {
        let k = -v;
        for (let dy = -1; dy <= 1; dy++)
          for (let dx = -1; dx <= 1; dx++) k += g[y + dy]?.[x + dx] || 0;
        return k == 3 || (v && k == 2) ? 1 : 0;
      }),
    );
    fix();
    hist.push(count());
  }
  return { g, hist };
};

registerDay(17, {
  f: (s) => [lights17(s, false).hist[100], lights17(s, true).hist[100]],
});
