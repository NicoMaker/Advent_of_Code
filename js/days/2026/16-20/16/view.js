/* Giorno 16 — visualizzazione: grafici e disegno */
registerDay(16, {
  v: (s) => {
    const g = L(s).filter(Boolean),
      H = g.length,
      W = g[0].length;
    let st = null;
    g.forEach((r, y) => [...r].forEach((c, x) => c == "S" && (st = [x, y])));
    /* distanze da S (senza sfondare) e percorso più breve a ritroso */
    const dist = g.map((r) => [...r].map(() => -1)),
      N = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ];
    if (st) {
      const q = [st];
      dist[st[1]][st[0]] = 0;
      for (let i = 0; i < q.length; i++) {
        const [x, y] = q[i];
        N.forEach(([a, b]) => {
          const c = g[y + b]?.[x + a];
          if (c !== undefined && c != "#" && dist[y + b][x + a] < 0) {
            dist[y + b][x + a] = dist[y][x] + 1;
            q.push([x + a, y + b]);
          }
        });
      }
    }
    const path = new Set();
    g.forEach((r, y) =>
      [...r].forEach((c, x) => {
        if (c == "E" && dist[y][x] >= 0) {
          let cx = x,
            cy = y;
          path.add(cx + "," + cy);
          while (dist[cy][cx] > 0) {
            const [a, b] = N.find(
              ([a, b]) => dist[cy + b]?.[cx + a] == dist[cy][cx] - 1,
            );
            cx += a;
            cy += b;
            path.add(cx + "," + cy);
          }
        }
      }),
    );
    const reach = dist.flat().filter((v) => v >= 0).length,
      far = Math.max(0, ...dist.flat());
    return (
      grid(g, (c, x, y) => [
        c == "#"
          ? "❄️"
          : c == "S"
            ? "🛷"
            : c == "E"
              ? "🎁"
              : dist[y][x] >= 0
                ? dist[y][x]
                : "",
        path.has(x + "," + y) ? "hot" : "",
      ]) +
      `<p class="note">${tr("v16")}</p>` +
      colChart(
        Array.from(
          { length: far + 1 },
          (_, d) => dist.flat().filter((v) => v == d).length,
        ),
        { labels: Array.from({ length: far + 1 }, (_, d) => d) },
      ) +
      `<p class="note">${tr("l16")} (${reach} / ${W * H})</p>`
    );
  },
});
