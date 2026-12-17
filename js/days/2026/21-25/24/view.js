/* Giorno 24 — visualizzazione: grafici e disegno */
registerDay(24, {
  v: (s) => {
    const r = balance24(s),
      show = (key, loads) =>
        `<p class="note"><b>${tr(key)}</b></p>` +
        barChart(
          loads.map((value, i) => ({
            label: `${tr("v24s")} ${i + 1}`,
            value,
            color: ["#ffd166", "#2a9d8f", "#e63946"][i],
          })),
        );
    return show("v24a", r.two) + show("v24b", r.three);
  },
});
