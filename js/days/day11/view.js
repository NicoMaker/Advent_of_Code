/* Giorno 11 — visualizzazione: grafici e disegno */
registerDay(11, {
  v: (s) => {
    const { t, R } = deer(s),
      S = R.map((r, j) => ({
        name: r.n,
        color: PAL[j % PAL.length],
        pts: Array.from({ length: 26 }, (_, i) => {
          const tt = Math.round((t * i) / 25);
          return [tt, dist(r.q, tt)];
        }),
      }));
    /* classifica a punti (Parte 2), campionata in 26 istanti */
    const pt = R.map(() => 0),
      P = R.map(() => [[0, 0]]),
      step = Math.max(1, Math.round(t / 25));
    for (let i = 1; i <= t; i++) {
      const x = R.map((r) => dist(r.q, i)),
        m = Math.max(...x);
      x.forEach((e, j) => e == m && pt[j]++);
      if (i % step == 0 || i == t) P.forEach((p, j) => p.push([i, pt[j]]));
    }
    return (
      lineChart(S, { xt: tr("axSec"), yt: "km", zero: 1 }) +
      barChart(
        R.map((r, j) => ({
          label: r.n,
          value: dist(r.q, t),
          color: PAL[j % PAL.length],
        })),
      ) +
      `<p class="note">${tr("v11", t)}</p>` +
      trend(
        "l11",
        R.map((r, j) => ({
          name: esc(r.n),
          color: PAL[j % PAL.length],
          pts: P[j],
        })),
        { xt: tr("axSec") },
      )
    );
  },
});
