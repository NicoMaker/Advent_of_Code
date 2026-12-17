/* Giorno 21 — logica: lettura dei dati e soluzione (Parte 1 e Parte 2) */
const slots21 = (s) => {
  const I = L(s)
    .map((l) => l.trim().match(/^(\S+)\s+(\d+)\s+(\d+)$/))
    .filter(Boolean)
    .map((m) => ({ n: m[1], a: +m[2], b: +m[3] }));
  if (!I.length || I.length > 200) throw new Error("da 1 a 200 consegne");
  if (I.some((x) => x.b <= x.a))
    throw new Error("la fine deve venire dopo l'inizio");
  const chosen = new Set();
  let free = 0;
  [...I]
    .sort((x, y) => x.b - y.b || x.a - y.a)
    .forEach((x) => {
      if (x.a >= free) {
        chosen.add(x);
        free = x.b;
      }
    });
  /* quante consegne sono in corso dopo ogni cambio (le fini contano prima degli inizi) */
  const ev = I.flatMap((x) => [
    [x.a, 1],
    [x.b, -1],
  ]).sort((x, y) => x[0] - y[0] || x[1] - y[1]);
  let cur = 0,
    max = 0;
  /* grafico a gradini: un punto prima e uno dopo ogni cambio */
  const load = ev.flatMap(([t, d]) => {
    const before = cur;
    max = Math.max(max, (cur += d));
    return [
      [t, before],
      [t, cur],
    ];
  });
  return { I, chosen, max, load };
};

registerDay(21, {
  f: (s) => {
    const { chosen, max } = slots21(s);
    return [chosen.size, max];
  },
});
