/* Giorno 12 — visualizzazione: grafici e disegno */
registerDay(12, {
  v: (s) => {
    const { best, worst } = trip(s),
      show = (k, r, color) =>
        `<p class="note"><b>${tr(k)}</b> · ${r.d} km<br>${r.path.map(esc).join(" → ")}</p>` +
        barChart(
          r.legs.map((value, i) => ({
            label: `${i + 1}. ${r.path[i + 1].slice(0, 8)}`,
            value,
            color,
          })),
        );
    return (
      show("v12s", best, "#2a9d8f") +
      show("v12l", worst, "#e63946") +
      trend(
        "l12",
        [
          [best, "v12s", "#2a9d8f"],
          [worst, "v12l", "#e63946"],
        ].map(([r, label, color]) => ({
          name: tr(label),
          pts: [[0, 0], ...running(r.legs)],
          color,
        })),
        { xt: tr("axLeg"), yt: "km" },
      )
    );
  },
});
