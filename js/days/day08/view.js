/* Giorno 8 — visualizzazione: grafici e disegno */
registerDay(8, {
  v: (s) => {
    const a = N(s),
      av = a.slice(2).map((v, i) => (a[i] + a[i + 1] + v) / 3),
      sr = av.map((v, i) => [i + 2, +v.toFixed(1)]);
    return (
      lineChart(
        [
          { name: tr("cRead"), pts: a, color: "#9be7ff" },
          { name: tr("cAvg3"), pts: sr, color: "#ffd166", dash: 1 },
        ],
        {
          xt: tr("axH"),
          yt: tr("axSnow"),
          dots: a.map((v, i) => (i && v > a[i - 1] ? "#2d9d6a" : "#e63946")),
        },
      ) + `<p class="note">${tr("v8")}</p>`
    );
  },
});
