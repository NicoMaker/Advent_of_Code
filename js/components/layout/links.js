/* <aoc-links n="5"> link al puzzle e al solver · <aoc-links home> link al sito */
const AOC = "https://adventofcode.com/";
customElements.define(
  "aoc-links",
  class extends HTMLElement {
    connectedCallback() {
      const n = +this.getAttribute("n"),
        a = (u, t, className = "") =>
          `<a class="ext ${className}" href="${u}" target="_blank" rel="noopener noreferrer">${t}</a>`;
      if (this.hasAttribute("home")) {
        const year = this.getAttribute("year"),
          url = year ? AOC + year : AOC;
        this.innerHTML = `<div class="links">${a(url, "🌐 " + url)}</div>`;
        return;
      }
      const puzzle =
        D[n - 1]?.extra ||
        n >
          (YEAR_INFO[YEAR]?.officialDayCount ?? YEAR_INFO[YEAR]?.dayCount ?? 25)
          ? `<span class="note">✨ ${tr("extraDay")}</span>`
          : a(AOC + YEAR + "/day/" + n, "📜 " + AOC + YEAR + "/day/" + n);
      this.innerHTML = `<div class="links">${puzzle}</div>`;
    }
  },
);
