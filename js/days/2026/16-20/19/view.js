/* Giorno 19 — visualizzazione: grafici e disegno */
registerDay(19, {
  v: (s) => {
    const { used } = net19(s);
    return (
      `<p class="note"><b>📈 ${tr("l19")}</b></p>` +
      barChart(
        used.map((e, i) => ({
          label: `${e.a.slice(0, 4)}–${e.b.slice(0, 4)}`,
          value: e.w,
          color: i == used.length - 1 ? "#e63946" : "#ffd166",
        })),
      )
    );
  },
});
