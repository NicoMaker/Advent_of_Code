/* Giorno 17 — visualizzazione: grafici e disegno */
registerDay(17, {
  v: (s) => {
    const a = lights17(s, false),
      b = lights17(s, true);
    return (
      grid(a.g, (c) => [c ? "💡" : "", c ? "hot" : ""]) +
      `<p class="note">${tr("v17")}</p>` +
      trend(
        "l17",
        [
          {
            name: tr("p1"),
            pts: a.hist.map((v, i) => [i, v]),
            color: "#ffd166",
          },
          {
            name: tr("p2"),
            pts: b.hist.map((v, i) => [i, v]),
            color: "#2a9d8f",
          },
        ],
        { xt: tr("ax17"), yt: "💡" },
      )
    );
  },
});
