/* Giorno 7 — visualizzazione: grafici e disegno */
registerDay(7, {
  v: (s) => {
    const r = L(s).map(br),
      c = (k) => r.filter((x) => x[0] == k).length;
    return (
      donut([
        { label: tr("cOk"), value: c("ok"), color: "#2d9d6a" },
        { label: tr("cBad"), value: c("bad"), color: "#e63946" },
        { label: tr("cInc"), value: c("inc"), color: "#ffd166" },
      ]) +
      '<div style="margin-top:12px">' +
      L(s)
        .map((l) => {
          const [k, n] = br(l);
          return `<div class="hb"><i class="${k == "ok" ? "ok" : k == "bad" ? "no" : "hot"}" style="font-style:normal;padding:0 8px;border-radius:99px">${k == "ok" ? "✅" : k == "bad" ? "❌" : "➕" + n}</i><code>${esc(l)}</code></div>`;
        })
        .join("") +
      "</div>" +
      trend(
        "l7",
        [
          ["ok", "cOk", "#2d9d6a"],
          ["bad", "cBad", "#e63946"],
          ["inc", "cInc", "#ffd166"],
        ].map(([k, label, color]) => ({
          name: tr(label),
          pts: running(r.map((x) => x[0] == k)),
          color,
        })),
        { xt: tr("axRow") },
      )
    );
  },
});
