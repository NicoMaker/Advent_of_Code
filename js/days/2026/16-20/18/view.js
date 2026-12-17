/* Giorno 18 — visualizzazione: grafici e disegno */
registerDay(18, {
  v: (s) => {
    const { I, one, many, pick } = sack18(s);
    return (
      `<p class="note"><b>${tr("v18")}</b><br>${pick.map((x) => esc(x.n)).join(" · ") || "—"}</p>` +
      `<p class="note"><b>📊 ${tr("v18r")}</b></p>` +
      barChart(
        I.map((x) => ({
          label: x.n.slice(0, 8),
          value: +(x.v / x.w).toFixed(2),
          color: pick.includes(x) ? "#ffd166" : "#2a9d8f",
        })),
      ) +
      trend(
        "l18",
        [
          { name: tr("p1"), pts: one.map((v, i) => [i, v]), color: "#ffd166" },
          { name: tr("p2"), pts: many.map((v, i) => [i, v]), color: "#2a9d8f" },
        ],
        { xt: tr("ax18"), yt: "😊" },
      )
    );
  },
});
