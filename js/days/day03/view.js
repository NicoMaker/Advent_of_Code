/* Giorno 3 — visualizzazione: grafici e disegno */
registerDay(3, {
  v: (s) => {
    const w = L(s),
      c = (f) => w.filter(f).length;
    return (
      donut([
        {
          label: tr("cBoth"),
          value: c((x) => good1(x) && good2(x)),
          color: "#ffd166",
        },
        {
          label: tr("cO1"),
          value: c((x) => good1(x) && !good2(x)),
          color: "#2d9d6a",
        },
        {
          label: tr("cO2"),
          value: c((x) => !good1(x) && good2(x)),
          color: "#9be7ff",
        },
        {
          label: tr("cNone"),
          value: c((x) => !good1(x) && !good2(x)),
          color: "#e63946",
        },
      ]) +
      `<div class="wl" style="margin-top:12px">${w.map((x) => `<i class="${good2(x) ? "hot" : good1(x) ? "ok" : "no"}">${esc(x)}</i>`).join("")}</div><p class="note">${tr("v3")}</p>` +
      trend(
        "l3",
        [
          { name: tr("p1"), pts: running(w.map(good1)), color: "#2d9d6a" },
          {
            name: tr("p2"),
            pts: running(w.map(good2)),
            color: "#ffd166",
            dash: 1,
          },
        ],
        { xt: tr("axWord") },
      )
    );
  },
});
