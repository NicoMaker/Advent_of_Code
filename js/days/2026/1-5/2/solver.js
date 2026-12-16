/* Giorno 2 — logica: lettura dei dati e soluzione (Parte 1 e Parte 2) */
const M = {
  R: [1, 0],
  E: [1, 0],
  L: [-1, 0],
  W: [-1, 0],
  U: [0, -1],
  N: [0, -1],
  D: [0, 1],
  S: [0, 1],
};

const walk = (s) => {
  let x = 0,
    y = 0,
    pts = [[0, 0]],
    v = new Set(["0,0"]),
    r = null;
  for (const l of L(s)) {
    const [a, b] = M[l[0]];
    for (let i = 0; i < +l.slice(1); i++) {
      x += a;
      y += b;
      const k = x + "," + y;
      if (r === null && v.has(k)) r = [x, y];
      v.add(k);
      pts.push([x, y]);
    }
  }
  return { pts, r, x, y };
};

registerDay(2, {
  f: (s) => {
    const w = walk(s);
    return [
      Math.abs(w.x) + Math.abs(w.y),
      w.r ? Math.abs(w.r[0]) + Math.abs(w.r[1]) : "—",
    ];
  },
});
