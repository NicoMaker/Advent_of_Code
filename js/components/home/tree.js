/* <aoc-tree>: la Home — albero di Natale a 3 piani, max 5 palline per riga (piani: 1,2,3 · 2,3,4 · 5,5) */
const TREE_TIERS = AOC_DATA.config.tree.tiers; // data/config.json
function treeTiers(count) {
  if (count == 12) return [[1, 2, 3], [2, 2], [2]];
  if (count < 25) {
    const rows = [];
    let left = count;
    for (let t = 0; t < 3; t++) {
      const tierCount = t == 2 ? left : Math.min(left, t == 0 ? 6 : 9);
      const rowCount = Math.ceil(tierCount / 5);
      rows.push(
        Array.from({ length: rowCount }, (_, i) =>
          i == rowCount - 1 ? tierCount - i * 5 : 5,
        ).filter((size) => size > 0),
      );
      left -= tierCount;
    }
    return rows;
  }
  return TREE_TIERS;
}
/* sagoma da vero abete: rami a zig-zag sui lati e bordo inferiore a "frange" */
function branchy(t) {
  const e = (f) => edgeOf(t, f),
    L = [],
    R = [],
    N = 8;
  for (let i = 0; i <= N; i++) {
    const f = i / N,
      [a, b] = e(f),
      o = i % 2 ? 0 : 3.5;
    L.push([Math.max(0, a - o), f * 100]);
    R.push([Math.min(100, b + o), f * 100]);
  }
  const top =
    t == 2
      ? [
          [e(0)[0], 0],
          [e(0)[1], 0],
        ]
      : [[50, 0]];
  const bot = [];
  for (let i = 10; i >= 0; i--)
    bot.push([R[N][0] + (L[N][0] - R[N][0]) * (1 - i / 10), i % 2 ? 91 : 100]);
  const pts = [
    ...top.slice(0, 1),
    ...(top.length > 1 ? [top[1]] : []),
    ...R.slice(1),
    ...bot,
    ...L.slice(0, -1).reverse().slice(0, -1),
  ];
  return (
    "polygon(" +
    pts.map((p) => p[0].toFixed(1) + "% " + p[1].toFixed(1) + "%").join(",") +
    ")"
  );
}
customElements.define(
  "aoc-tree",
  class extends HTMLElement {
    connectedCallback() {
      let n = 1,
        count = YEAR_INFO[YEAR]?.dayCount ?? 25,
        open = readyCount(),
        tiers = treeTiers(count),
        h = `<header class="hero"><button class="back year-back" type="button"><svg class="ico-back" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><svg class="ico-cal" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path class="cal-rings" d="M8 3v4M16 3v4"/><path d="M3.5 10h17"/><path class="cal-dots" d="M8 14h.01M12 14h.01M16 14h.01M8 17.2h.01M12 17.2h.01"/></svg> ${tr("years")}</button><h1>🎄 ${tr("title")} ${YEAR}</h1><p class="sub">${tr(open >= count ? "yearReady" : "pick", open >= count ? count : open, count - open)}</p>${open < count ? `<div class="nextbox">${tr("nextday")} ${open + 1} · <aoc-status n="${open + 1}"></aoc-status></div>` : ""}<aoc-natale home></aoc-natale><aoc-links home year="${YEAR}"></aoc-links></header><div class="xtree"><div class="star">⭐</div>`;
      tiers.forEach((rows, t) => {
        h += `<div class="tier t${t}"><aoc-decor t="${t}"></aoc-decor>`;
        for (const c of rows) {
          h += '<div class="row">';
          for (let i = 0; i < c; i++, n++)
            h += `<aoc-ornament n="${n}"></aoc-ornament>`;
          h += "</div>";
        }
        h += "</div>";
      });
      this.innerHTML =
        h +
        `<div class="trunk"></div><div class="gifts"><span>🎁</span><span>🎄</span><span>🎁</span></div><span class="side l1">⛄</span><span class="santa-w" title="Ho ho ho!">🎅<em>Ho ho ho!</em></span><span class="rudolph">🦌<b></b></span><span class="side l2">🔔</span><span class="side r1">🦌</span><span class="side r2">🧦</span><span class="side l3">🍬</span><span class="side r3">❄️</span></div><footer class="tree-legend"><div class="lg"><span><i class="ready"></i>${tr("lgR")}</span><span><i class="dev"></i>${tr("lgD")} 🛠</span><span><i class="wait"></i>${tr("lgW")}</span></div><p class="legend">${tr("legend")}</p></footer>`;
      this.querySelectorAll(".tier").forEach(
        (e, t) => (e.style.clipPath = branchy(t)),
      );
      this.querySelector(".year-back").onclick = () => {
        location.hash = "";
      };
    }
  },
);
