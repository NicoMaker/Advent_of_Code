/* Giorno 1 — visualizzazione: grafici e disegno */
registerDay(1, {
  v: (s) => {
    const g = s
      .trim()
      .split(/\n\s*\n/)
      .map((b, i) => ({
        label: "🦌 " + (i + 1),
        n: i,
        value: b.split("\n").reduce((a, x) => a + +x, 0),
      }))
      .sort((a, b) => b.value - a.value);
    g.forEach((r, i) => (r.color = i < 3 ? "#ffd166" : "#2a9d8f"));
    const o = [...g].sort((a, b) => a.n - b.n).map((r) => r.value),
      avg = +(o.reduce((a, v) => a + v, 0) / o.length).toFixed(1);
    return (
      barChart(g) +
      `<p class="note">${tr("v1")}</p>` +
      trend(
        "l1",
        [
          {
            name: tr("l1load"),
            pts: o.map((v, i) => [i + 1, v]),
            color: "#ffd166",
          },
          {
            name: tr("lAvg"),
            pts: o.map((_, i) => [i + 1, avg]),
            color: "#9be7ff",
            dash: 1,
          },
        ],
        { xt: tr("axDeer") },
      )
    );
  },
});
