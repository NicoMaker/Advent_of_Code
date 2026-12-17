/* Giorno 22 — visualizzazione: grafici e disegno */
registerDay(22, {
  v: (s) => {
    const { g, path } = slope22(s),
      on = new Set(path.map((p) => p.join()));
    return (
      grid(g, (c, x, y) => [c, on.has(x + "," + y) ? "hot" : ""]) +
      `<p class="note">${tr("v22")}</p>` +
      trend(
        "l22",
        [
          {
            name: tr("p1"),
            pts: running(path.map(([x, y]) => g[y][x])),
            color: "#ffd166",
          },
        ],
        { xt: tr("axStep"), yt: "📦" },
      )
    );
  },
});
