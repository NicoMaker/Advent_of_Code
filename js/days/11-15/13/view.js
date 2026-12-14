/* Giorno 13 — visualizzazione: grafici e disegno */
const table13 = (r, color) => {
  const n = r.path.length,
    cx = 160,
    cy = 128,
    R = 76,
    a = (i) => -Math.PI / 2 + (2 * Math.PI * i) / n,
    pt = (i, k = R) => [cx + k * Math.cos(a(i)), cy + k * Math.sin(a(i))];
  let g = `<circle cx="${cx}" cy="${cy}" r="${R - 6}" fill="rgba(255,255,255,.05)" stroke="rgba(255,255,255,.11)"/>`;
  r.legs.forEach((v, i) => {
    const [x1, y1] = pt(i),
      [x2, y2] = pt((i + 1) % n),
      m = a(i) + Math.PI / n,
      k = Math.max(0, R * Math.cos(Math.PI / n) - 13);
    g += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${v < 0 ? "#e63946" : color}" stroke-width="2.4" stroke-linecap="round"/><text class="vt" x="${cx + k * Math.cos(m)}" y="${cy + k * Math.sin(m) + 3}" text-anchor="middle">${v > 0 ? "+" : ""}${v}</text>`;
  });
  r.path.forEach((name, i) => {
    const [x, y] = pt(i),
      [lx, ly] = pt(i, R + 22),
      c = Math.cos(a(i));
    g += `<circle cx="${x}" cy="${y}" r="11" fill="${color}" stroke="#0b1a14" stroke-width="1.5"/><text x="${x}" y="${y + 4}" text-anchor="middle" style="fill:#0b1a14;font-weight:700">${esc([...name][0].toUpperCase())}</text><text x="${lx}" y="${ly + 3}" text-anchor="${c > 0.3 ? "start" : c < -0.3 ? "end" : "middle"}">${esc(name.slice(0, 8))}</text>`;
  });
  return `<svg class="ch" viewBox="0 0 320 256">${g}</svg>`;
};

registerDay(13, {
  v: (s) => {
    const { a, b } = dinner(s, tr("v13me")),
      show = (k, r, color) =>
        `<p class="note"><b>${tr(k)}</b> · ${r.d}<br>${r.path.map(esc).join(" ↔ ")} ↔ ${esc(r.path[0])}</p>` +
        table13(r, color);
    return (
      show("v13a", a, "#2a9d8f") +
      show("v13b", b, "#ffd166") +
      trend(
        "l13",
        [
          [a, "v13a", "#2a9d8f"],
          [b, "v13b", "#ffd166"],
        ].map(([r, label, color]) => ({
          name: tr(label),
          pts: [[0, 0], ...running(r.legs)],
          color,
        })),
        { xt: tr("axSeat"), yt: "😊" },
      )
    );
  },
});
