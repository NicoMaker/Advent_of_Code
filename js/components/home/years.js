customElements.define(
  "aoc-years",
  class extends HTMLElement {
    connectedCallback() {
      const current = +this.getAttribute("year") || YEAR;
      this.innerHTML = `<section class="year-picker">
        <header class="hero">
          <h1>🎄 ${tr("title")}</h1>
          <p class="sub">${tr("chooseYear")}</p>
        </header>
        <div class="year-grid">
          ${YEARS.slice()
            .reverse()
            .map(
              (year) =>
                `<div class="year-item"><button class="card year-card${year == current ? " current" : ""}" type="button" data-year="${year}"><span class="year-symbol" aria-hidden="true">${AOC_DATA.config.yearSymbols[year] ?? AOC_DATA.config.yearSymbols.default}</span><strong>${year}</strong><span class="year-name">${YEAR_INFO[year].name[LANG]}</span><span>${tr("enterYear")}</span></button><a class="ext year-link" href="${AOC}${year}" target="_blank" rel="noopener noreferrer" aria-label="Advent of Code ${year}">🌐 AoC ${year} ↗</a></div>`,
            )
            .join("")}
        </div>
        <aoc-links home></aoc-links>
      </section>`;
      this.querySelectorAll("[data-year]").forEach((button) => {
        button.onclick = () => chooseYear(button.dataset.year);
      });
    }
  },
);
