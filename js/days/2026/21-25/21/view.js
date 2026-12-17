/* Giorno 21 — visualizzazione: grafici e disegno */
registerDay(21, {
  v: (s) => {
    const { I, chosen, load } = slots21(s),
      end = Math.max(...I.map((x) => x.b)),
      sx = (t) => 66 + (t / end) * 244,
      sorted = [...I].sort((x, y) => x.a - y.a);
    return (
      `<svg class="ch" viewBox="0 0 320 ${sorted.length * 20 + 6}">${sorted
        .map(
          (x, i) =>
            `<text x="60" y="${i * 20 + 15}" text-anchor="end">${esc(x.n.slice(0, 8))}</text><rect class="grow" x="${sx(x.a)}" y="${i * 20 + 5}" width="${Math.max(2, sx(x.b) - sx(x.a))}" height="13" rx="6" fill="${chosen.has(x) ? "#ffd166" : "#2a9d8f"}"><title>${x.a}–${x.b}</title></rect>`,
        )
        .join("")}</svg>` +
      `<p class="note">${tr("v21")}</p>` +
      trend("l21", [{ name: tr("l21"), pts: load, color: "#2a9d8f" }], {
        xt: tr("ax21"),
        yt: "🛷",
      })
    );
  },
});
