/* Giorno 18 — logica: lettura dei dati e soluzione (Parte 1 e Parte 2) */
const sack18 = (s) => {
  const [h = "", ...r] = L(s),
    W = /^\d+$/.test(h.trim()) ? +h.trim() : 0;
  if (W < 1 || W > 5000) throw new Error("peso massimo tra 1 e 5000");
  const I = r
    .map((l) => l.trim().match(/^(\S+)\s+(\d+)\s+(\d+)$/))
    .filter((m) => m && +m[2] > 0)
    .map((m) => ({ n: m[1], w: +m[2], v: +m[3] }));
  if (!I.length || I.length > 40) throw new Error("da 1 a 40 regali");
  const one = Array(W + 1).fill(0),
    many = Array(W + 1).fill(0),
    take = I.map(() => new Uint8Array(W + 1));
  I.forEach((it, i) => {
    for (let c = W; c >= it.w; c--)
      if (one[c - it.w] + it.v > one[c]) {
        one[c] = one[c - it.w] + it.v;
        take[i][c] = 1;
      }
    for (let c = it.w; c <= W; c++)
      many[c] = Math.max(many[c], many[c - it.w] + it.v);
  });
  const pick = [];
  for (let i = I.length - 1, c = W; i >= 0; i--)
    if (take[i][c]) {
      pick.unshift(I[i]);
      c -= I[i].w;
    }
  return { W, I, one, many, pick };
};

registerDay(18, {
  f: (s) => {
    const { W, one, many } = sack18(s);
    return [one[W], many[W]];
  },
});
