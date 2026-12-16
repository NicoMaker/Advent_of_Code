/* Giorno 15 — visualizzazione: grafici e disegno */
registerDay(15, {
  v: (s) => {
    const { T, C, tot, byK, kmin, pick } = barrels(s);
    if (kmin < 0)
      return `<p class="note"><b>${tr("v15a")}</b> · ${tr("v15none")}</p>`;
    const used = new Set(pick),
      ex = pick.map((i) => C[i]);
    return (
      `<p class="note"><b>${tr("v15a")}</b> · ${tot}</p>` +
      `<p class="note"><b>${tr("v15b")}</b> · ${byK[kmin]} (${kmin} ${tr("v15k")})<br>${tr("v15ex")}: ${ex.join(" + ")} = ${T} L</p>` +
      `<p class="note"><b>🍷 ${tr("v15all")}</b></p>` +
      colChart(C, {
        colors: C.map((_, i) => (used.has(i) ? "#ffd166" : "#2a9d8f")),
        labels: C.map((_, i) => i + 1),
      }) +
      `<p class="note"><b>📊 ${tr("v15ways")}</b></p>` +
      barChart(
        byK
          .map((value, k) => ({
            label: `${k} ${tr("v15k")}`,
            value,
            color: k == kmin ? "#ffd166" : "#2a9d8f",
          }))
          .filter((r) => r.value > 0),
      )
    );
  },
});
