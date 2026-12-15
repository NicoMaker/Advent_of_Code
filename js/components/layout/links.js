/* <aoc-links n="5"> link al puzzle e al solver · <aoc-links home> link al sito */
const AOC = "https://adventofcode.com/";
const REPO = "https://github.com/NicoMaker/Advent_of_Code_2026";
customElements.define(
  "aoc-links",
  class extends HTMLElement {
    connectedCallback() {
      const n = +this.getAttribute("n"),
        a = (u, t, className = "") =>
          `<a class="ext ${className}" href="${u}" target="_blank" rel="noopener noreferrer">${t}</a>`;
      if (this.hasAttribute("home")) {
        this.innerHTML = `<div class="links">${a(AOC, "🌐 " + AOC)}</div>`;
        return;
      }
      const groupStart = Math.floor((n - 1) / 5) * 5 + 1,
        group = `${groupStart}-${groupStart + 4}`,
        code = a(
          `${REPO}/blob/main/js/days/${group}/${n}/solver.js`,
          `💻 ${tr("lnkCode", n)}`,
          "source",
        );
      const puzzle = D[n - 1]?.extra
        ? `<span class="note">✨ ${tr("extraDay")}</span>`
        : a(AOC + YEAR + "/day/" + n, "📜 " + AOC + YEAR + "/day/" + n);
      this.innerHTML = `<div class="links">${puzzle}${code}</div>`;
    }
  },
);
