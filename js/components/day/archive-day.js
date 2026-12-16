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
        title = dayDetail(
          n,
          "title",
          customDay?.title[LANG] ??
            (officialTitle
              ? `${officialTitle} · Advent of Code ${YEAR}`
              : `${tr("archiveTitle", n)} · ${yearInfo.name[LANG]}`),
        ),
        description = dayDetail(
          n,
          "description",
          customDay?.description[LANG] ??
            `${yearInfo.intro[LANG]} ${tr("archiveDescription", YEAR, n)}`,
        );
      this.innerHTML = `<aoc-nav n="${n}"></aoc-nav>
        <section class="card locked-page archive-page">
          <h2 class="archive-title"></h2>
          <form class="archive-editor">
            <label>${tr("editTitle")}<input name="title" maxlength="80" required></label>
            <label>${tr("editDescription")}<textarea name="description" rows="4" maxlength="800" required></textarea></label>
            <button class="btn" type="submit">${tr("saveDetails")}</button>
            <span class="save-status" role="status" aria-live="polite"></span>
          </form>
          <label class="icon-picker">${tr("chooseIcon", `${tr("day")} ${n}`)}
            <select aria-label="${tr("chooseIcon", `${tr("day")} ${n}`)}">${iconOptions(icon)}</select>
          </label>
          ${customDay ? `<p class="note">${tr("extraDay")}</p>` : `<aoc-links n="${n}"></aoc-links>`}
          <button class="back year-back" type="button">← ${tr("backToYear")}</button>
        </section>`;
      const heading = this.querySelector(".archive-title"),
        editor = this.querySelector(".archive-editor"),
        titleInput = editor.elements.title,
        descriptionInput = editor.elements.description;
      titleInput.value = title;
      descriptionInput.value = description;
      heading.textContent = `${icon} ${title}`;
      this.querySelector(".icon-picker select").onchange = (event) => {
        setDayIcon(n, event.target.value);
        heading.textContent = `${event.target.value} ${titleInput.value}`;
      };
      editor.onsubmit = (event) => {
        event.preventDefault();
        const updatedTitle = titleInput.value.trim(),
          updatedDescription = descriptionInput.value.trim();
        if (!updatedTitle || !updatedDescription) return;
        titleInput.value = updatedTitle;
        descriptionInput.value = updatedDescription;
        setDayDetail(n, "title", updatedTitle);
        setDayDetail(n, "description", updatedDescription);
        heading.textContent = `${dayIcon(n)} ${updatedTitle}`;
        editor.querySelector(".save-status").textContent = tr("saved");
      };
      this.querySelector(".year-back").onclick = () => {
        location.hash = `y${YEAR}`;
      };
    }
  },
);
