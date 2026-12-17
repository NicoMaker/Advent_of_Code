/* Giorno 20 — visualizzazione: grafici e disegno */
registerDay(20, {
  v: (s) => {
    const { out, freq } = letter20(s),
      used = freq
        .map((v, i) => [String.fromCharCode(65 + i), v])
        .filter((x) => x[1]);
    return (
      `<p class="note"><b>${tr("v20")}</b><br>${out.map(esc).join("<br>")}</p>` +
      `<p class="note"><b>📊 ${tr("l20")}</b></p>` +
      colChart(
        used.map((x) => x[1]),
        { labels: used.map((x) => x[0]) },
      )
    );
  },
});
