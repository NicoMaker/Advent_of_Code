/* Giorno 25 — visualizzazione: grafici e disegno */
registerDay(25, {
  v: (s) => {
    const { g, P, dist, b } = night25(s),
      order = new Map(b.p.map((j, i) => [P[j].join(), i + 1])),
      stops = [0, ...b.p, 0];
    return (
      grid(g, (c, x, y) => [
        c == "#"
          ? "🌨️"
          : c == "S"
            ? "🛷"
            : c == "C"
              ? `🏠${order.get(x + "," + y) ?? ""}`
              : "",
        c == "C" ? "hot" : "",
      ]) +
      `<p class="note">${tr("v25")}</p>` +
      (b.d == Infinity
        ? ""
        : `<p class="note"><b>📈 ${tr("l25")}</b></p>` +
          colChart(
            stops.slice(1).map((j, i) => dist[stops[i]][j]),
            { labels: stops.slice(1).map((j, i) => i + 1) },
          ))
    );
  },
});
