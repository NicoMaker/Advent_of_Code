/* Giorno 13 — logica: lettura dei dati e soluzione (Parte 1 e Parte 2) */
/* Cena di Natale: "A B 54" = felicità di A se siede accanto a B (anche negativa).
   Tavolo rotondo: P1 = felicità massima, P2 = lo stesso dopo aver aggiunto te stesso (felicità 0 con tutti) */
const dinner = (s, me = "Tu") => {
  const H = new Map(),
    P = [];
  L(s).forEach((l) => {
    const m = l.match(/^(\S+)\s+(\S+)\s+([+-]?\d+)\s*$/);
    if (!m) return;
    [m[1], m[2]].forEach((c) => P.includes(c) || P.push(c));
    H.set(m[1] + "\0" + m[2], +m[3]);
  });
  if (P.length < 2) throw new Error("servono almeno 2 persone");
  if (P.length > 9) throw new Error("massimo 9 persone");
  while (P.includes(me)) me += "′";
  const solve = (C) => {
    const n = C.length,
      w = C.map((a) =>
        C.map((b) => (H.get(a + "\0" + b) ?? 0) + (H.get(b + "\0" + a) ?? 0)),
      );
    let best = null;
    const used = Array(n).fill(false),
      path = [0],
      go = (d) => {
        if (path.length == n) {
          const t = d + w[path[n - 1]][0];
          if (!best || t > best.d) best = { d: t, p: path.slice() };
          return;
        }
        for (let i = 1; i < n; i++) {
          if (used[i]) continue;
          used[i] = true;
          path.push(i);
          go(d + w[path[path.length - 2]][i]);
          path.pop();
          used[i] = false;
        }
      };
    go(0);
    return {
      d: best.d,
      path: best.p.map((i) => C[i]),
      legs: best.p.map((i, k) => w[i][best.p[(k + 1) % n]]),
    };
  };
  return { a: solve(P), b: solve([...P, me]), me };
};

registerDay(13, {
  f: (s) => {
    const { a, b } = dinner(s, tr("v13me"));
    return [a.d, b.d];
  },
});
