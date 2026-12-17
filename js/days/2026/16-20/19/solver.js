/* Giorno 19 — logica: lettura dei dati e soluzione (Parte 1 e Parte 2) */
const net19 = (s) => {
  const E = L(s)
    .map((l) => l.trim().match(/^(\S+)\s+(\S+)\s+(\d+)$/))
    .filter(Boolean)
    .map((m) => ({ a: m[1], b: m[2], w: +m[3] }))
    .sort((x, y) => x.w - y.w);
  const V = [...new Set(E.flatMap((e) => [e.a, e.b]))];
  if (V.length < 2 || V.length > 60) throw new Error("da 2 a 60 villaggi");
  const up = new Map(V.map((v) => [v, v])),
    root = (v) =>
      up.get(v) == v ? v : (up.set(v, root(up.get(v))), up.get(v));
  const used = E.filter((e) => {
    const x = root(e.a),
      y = root(e.b);
    if (x == y) return false;
    up.set(x, y);
    return true;
  });
  /* gruppi rimasti separati: 1 = tutto collegabile, 2 = serve proprio il secondo generatore */
  const parts = V.length - used.length,
    total = used.reduce((a, e) => a + e.w, 0);
  return {
    used,
    a: parts == 1 ? total : "—",
    b: parts == 1 ? total - used[used.length - 1].w : parts == 2 ? total : "—",
  };
};

registerDay(19, {
  f: (s) => {
    const { a, b } = net19(s);
    return [a, b];
  },
});
