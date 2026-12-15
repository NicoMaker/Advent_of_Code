/* Giorno 10 — logica: lettura dei dati e soluzione (Parte 1 e Parte 2) */
const freq = (s) => {
  const a = N(s.replace(/\+/g, ""));
  let f = 0,
    v = new Set([0]),
    r = "—",
    h = [0];
  for (let i = 0; i < 1e6 && r == "—"; i++) {
    f += a[i % a.length];
    h.push(f);
    if (v.has(f)) r = f;
    v.add(f);
  }
  return { a, r, h };
};

registerDay(10, {
  f: (s) => {
    const q = freq(s);
    return [q.a.reduce((x, y) => x + y, 0), q.r];
  },
});
