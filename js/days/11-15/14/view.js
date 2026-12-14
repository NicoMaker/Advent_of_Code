/* Giorno 14 — visualizzazione: grafici e disegno */
const COOKIE_COLORS = ["#ffd166", "#2a9d8f", "#e63946", "#9be7ff", "#c77dff"],
  PROP_COLORS = ["#ffd166", "#2a9d8f", "#e63946", "#9be7ff"];

const cookieRecipe = (I, r) =>
  barChart(
    I.map((x, i) => ({
      label: x.n.slice(0, 8),
      value: r.q[i],
      color: COOKIE_COLORS[i % COOKIE_COLORS.length],
    })),
  ) +
  colChart(
    r.t.slice(0, 4).map((v) => Math.max(0, v)),
    {
      colors: PROP_COLORS,
      labels: [0, 1, 2, 3].map((i) => tr("v14p" + i)),
    },
  );

registerDay(14, {
  v: (s) => {
    const { I, a, b, byK } = cookies(s),
      show = (k, r) =>
        `<p class="note"><b>${tr(k)}</b> · ${r.s} · ${r.t[4]} kcal<br>${r.q
          .map((c, i) => `${esc(I[i].n)} ×${c}`)
          .join(" · ")}</p>` + cookieRecipe(I, r);
    /* punteggi in milioni se sono grandi, per avere un asse leggibile */
    const top = Math.max(0, ...byK.map((p) => p[1])),
      u = top >= 1e6 ? 1e6 : 1,
      pts = byK
        .map(([k, v]) => [k, +(v / u).toFixed(3)])
        .filter((p) => p[1] > 0);
    return (
      show("v14a", a) +
      (b
        ? show("v14b", b)
        : `<p class="note"><b>${tr("v14b")}</b> · ${tr("v14none")}</p>`) +
      (pts.length
        ? trend("l14", [{ name: tr("v14line"), pts, color: "#ffd166" }], {
            xt: tr("axKcal"),
            yt: "🍪" + (u > 1 ? " ×1M" : ""),
            marks:
              b && b.s > 0
                ? [{ x: COOKIE_KCAL, y: +(b.s / u).toFixed(3), label: "500" }]
                : [],
          })
        : "")
    );
  },
});
