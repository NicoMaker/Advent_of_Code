customElements.define(
  "aoc-archive-day",
  class extends HTMLElement {
    connectedCallback() {
      const n = +this.getAttribute("n"),
        icon = dayIcon(n),
        yearInfo = YEAR_INFO[YEAR],
        customDay =
          n > yearInfo.officialDayCount
            ? yearInfo.extraDays?.[n - yearInfo.officialDayCount - 1]
            : null,
        officialTitle = officialDayTitle(n),
        title =
          customDay?.title[LANG] ??
          (officialTitle
            ? `${officialTitle} · Advent of Code ${YEAR}`
            : `${tr("archiveTitle", n)} · ${yearInfo.name[LANG]}`),
        description =
          customDay?.description[LANG] ??
          `${yearInfo.intro[LANG]} ${tr("archiveDescription", YEAR, n)}`;
      this.innerHTML = `<aoc-nav n="${n}"></aoc-nav>
        <section class="card locked-page archive-page">
          <h2 class="archive-title"></h2>
          <p class="archive-description"></p>
          <label class="icon-picker">${tr("chooseIcon", `${tr("day")} ${n}`)}
            <select aria-label="${tr("chooseIcon", `${tr("day")} ${n}`)}">${iconOptions(icon)}</select>${iconCustomInput()}
          </label>
          ${customDay ? `<p class="note">${tr("extraDay")}</p>` : `<aoc-links n="${n}"></aoc-links>`}
          <button class="back year-back" type="button"><svg class="ico-back" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 8 9h2.5L6.5 14H10l-4 5h12l-4-5h3.5L13.5 9H16z"/><path d="M12 19v2.5"/></svg> ${tr("backToYear")} ${YEAR}</button>
        </section>`;
      const heading = this.querySelector(".archive-title");
      heading.textContent = `${icon} ${title}`;
      this.querySelector(".archive-description").textContent = description;
      const pickIcon = (event) => {
        setDayIcon(n, event.target.value);
        heading.textContent = `${dayIcon(n)} ${title}`;
      };
      this.querySelector(".icon-picker select").onchange = pickIcon;
      this.querySelector(".icon-custom").onchange = pickIcon;
      this.querySelector(".year-back").onclick = () => {
        location.hash = `y${YEAR}`;
      };
    }
  },
);
