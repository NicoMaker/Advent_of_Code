/* Giorno 4 — visualizzazione: grafici e disegno */
registerDay(4, {
  v: (s) => {
    const p = rng(s);
    const inside = ([a, b, c, d]) => (a <= c && b >= d) || (c <= a && d >= b),
      over = ([a, b, c, d]) => a <= d && c <= b;
    return (
      rangeChart(p, ([a, b, c, d]) =>
        (a <= c && b >= d) || (c <= a && d >= b)
          ? "c"
          : a <= d && c <= b
            ? "o"
            : "",
      ) +
      `<p class="note">${tr("v4")}</p>` +
      trend(
        "l4",
        [
          {
            name: tr("rangeContained"),
            pts: running(p.map(inside)),
            color: "#ffd166",
          },
          {
            name: tr("rangeOverlap"),
            pts: running(p.map(over)),
            color: "#2a9d8f",
            dash: 1,
          },
        ],
        { xt: tr("axPair") },
      )
    );
  },
});
