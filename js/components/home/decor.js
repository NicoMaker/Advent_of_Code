/* <aoc-decor t="0">: addobbi dentro un piano dell'albero — festoni, luci che lampeggiano, fiocchi, campanelle */
/* data/config.json: edge = [a0, a1, b0, b1] → bordi a x = [a0 + a1·f, b0 + b1·f] */
const DECOR = AOC_DATA.config.decor,
  edgeOf = (t, f) => {
    const [a0, a1, b0, b1] = DECOR[t].edge;
    return [a0 + a1 * f, b0 + b1 * f];
  };
const LIGHTS = AOC_DATA.config.lights;
customElements.define(
  "aoc-decor",
  class extends HTMLElement {
    connectedCallback() {
      const c = DECOR[+this.getAttribute("t")];
      let svg = "",
        dots = "",
        k = 0;
      for (const f of c.f) {
        const [a, b] = edgeOf(+this.getAttribute("t"), f),
          x0 = a + 5,
          x1 = b - 5,
          y0 = f * 100,
          sag = 9,
          N = 9,
          pts = [];
        for (let i = 0; i <= N; i++) {
          const t = i / N,
            x = x0 + (x1 - x0) * t,
            y = y0 + 4 * sag * t * (1 - t);
          pts.push(x.toFixed(1) + "," + y.toFixed(1));
          if (i % 2 == 0 || i == N)
            dots += `<i class="lt" style="left:${x}%;top:${y}%;--c:${LIGHTS[k % 5]};animation-delay:${(k++ % 7) * 0.28}s"></i>`;
        }
        svg += `<polyline points="${pts.join(" ")}"/>`;
      }
      const bows = c.bows
        .map(
          ([x, y], i) =>
            `<span class="bow" style="left:${x}%;top:${y}%;animation-delay:${i * 0.6}s">🎀</span>`,
        )
        .join("");
      const bells =
        this.getAttribute("t") == "1"
          ? '<span class="bow bell" style="left:50%;top:97%">🔔</span>'
          : "";
      this.innerHTML = `<svg viewBox="0 0 100 100" preserveAspectRatio="none">${svg}</svg>${dots}${bows}${bells}`;
    }
  },
);
/* <aoc-lights>: filo di lucine lampeggianti in cima alla pagina */
customElements.define(
  "aoc-lights",
  class extends HTMLElement {
    connectedCallback() {
      this.innerHTML = Array.from(
        { length: 28 },
        (_, i) =>
          `<i style="--c:${LIGHTS[i % 5]};animation-delay:${(i % 7) * 0.25}s;margin-top:${Math.abs(Math.sin(i * 0.55)) * 7}px"></i>`,
      ).join("");
    }
  },
);
