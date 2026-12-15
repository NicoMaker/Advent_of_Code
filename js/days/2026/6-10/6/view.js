/* Giorno 6 — visualizzazione: grafici e disegno */
registerDay(6, {
  v: (s) => {
    const a = N(s),
      { p, t } = find6(a);
    return (
      colChart(a, {
        labels: a,
        colors: a.map((n) =>
          t && t.includes(n)
            ? "#ffd166"
            : p && p.includes(n)
              ? "#2d9d6a"
              : "#6c8579",
        ),
      }) +
      `<p class="note">${tr("v6")}</p>` +
      trend("l6", [{ name: tr("l6tot"), pts: running(a), color: "#ffd166" }], {
        xt: tr("axNum"),
      })
    );
  },
});
