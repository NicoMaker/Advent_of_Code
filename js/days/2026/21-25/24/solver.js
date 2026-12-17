/* Giorno 24 — logica: lettura dei dati e soluzione (Parte 1 e Parte 2) */
const balance24 = (s) => {
  const W = L(s)
    .map((x) => x.trim())
    .filter((x) => /^\d+$/.test(x) && +x > 0)
    .map(Number);
  const T = W.reduce((a, v) => a + v, 0);
  if (!W.length || W.length > 20 || T > 600)
    throw new Error("max 20 pacchi, somma 600");
  /* due slitte: tutte le somme raggiungibili dalla prima */
  let two = new Set([0]);
  for (const w of W) two = new Set([...two, ...[...two].map((x) => x + w)]);
  const half = Math.max(...[...two].filter((x) => x <= T / 2));
  /* tre slitte: coppie di carichi (prima, seconda); la terza è il resto */
  let three = new Map([[0, [0, 0, 0]]]);
  for (const w of W) {
    const next = new Map();
    for (const l of three.values())
      for (let i = 0; i < 3; i++) {
        const n = l.slice();
        n[i] += w;
        next.set(n[0] * 1000 + n[1], n);
      }
    three = next;
  }
  let loads = null;
  for (const l of three.values())
    if (!loads || Math.max(...l) < Math.max(...loads)) loads = l;
  return { two: [T - half, half], three: loads };
};

registerDay(24, {
  f: (s) => {
    const { two, three } = balance24(s);
    return [two[0] - two[1], Math.max(...three)];
  },
});
