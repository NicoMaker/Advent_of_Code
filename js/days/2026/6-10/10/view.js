/* Giorno 10 — visualizzazione: grafici e disegno */
registerDay(10, {
  v: (s) => {
    const q = freq(s),
      h = q.h.slice(0, 150),
      mk =
        q.h.length - 1 < 150
          ? [{ x: q.h.length - 1, y: q.r, label: String(q.r) }]
          : [];
    return (
      lineChart([{ name: tr("axFreq"), pts: h, color: "#e63946" }], {
        xt: tr("axStep"),
        yt: tr("axFreq"),
        marks: mk,
      }) + `<p class="note">${tr("v10", q.r)}</p>`
    );
  },
});
