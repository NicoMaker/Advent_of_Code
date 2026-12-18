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
          <button class="back year-back" type="button">← ${tr("backToYear")}</button>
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
