/* router, navigazione e avvio */
/* titolo della scheda: "Advent of Code · Anni" nella scelta dell'anno, con l'anno solo nelle pagine di un anno */
function pageTitle(tag) {
  return tag == "aoc-years"
    ? `${tr("title")} · ${tr("yearsTitle")}`
    : `${tr("title")} ${YEAR}`;
}
const DAYS_LOADED = new Set();
function route() {
  const dayMatch = /^#y(\d{4})d(\d+)$/.exec(location.hash),
    calendarMatch = /^#y(\d{4})$/.exec(location.hash),
    legacyMatch = /^#d(\d+)$/.exec(location.hash),
    n = dayMatch ? +dayMatch[2] : legacyMatch ? +legacyMatch[1] : null;
  YEAR = dayMatch
    ? +dayMatch[1]
    : calendarMatch
      ? +calendarMatch[1]
      : DEFAULT_YEAR;
  const validYear = YEARS.includes(YEAR),
    count = YEAR_INFO[YEAR]?.dayCount ?? 25,
    app = document.getElementById("app"),
    isYears = !validYear || (n == null && !calendarMatch);
  /* i giorni di un anno si caricano solo quando lo apri */
  if (!isYears && !DAYS_LOADED.has(YEAR)) {
    const y = YEAR;
    document.title = `${tr("title")} ${y}`;
    app.innerHTML = `<p class="note" role="status">❄️ ${tr("loading")}</p>`;
    loadYearDays(y, () => {
      DAYS_LOADED.add(y);
      route();
    });
    return;
  }
  const tag = isYears
      ? "aoc-years"
      : n == null || n < 1 || n > count
        ? "aoc-tree"
        : dayState(n).s == "ready"
          ? "aoc-day"
          : "aoc-locked",
    e = document.createElement(tag);
  document.title = pageTitle(tag);
  if (tag == "aoc-day" || tag == "aoc-locked") e.setAttribute("n", n);
  if (tag == "aoc-years" || tag == "aoc-tree") {
    app.style.setProperty("--dx", "0px");
    e.setAttribute("year", YEAR);
  }
  app.replaceChildren(e);
}
function go(n) {
  const count = YEAR_INFO[YEAR]?.dayCount ?? 25;
  if (n < 1 || n > count) return;
  const m =
    /^#y\d{4}d(\d+)$/.exec(location.hash) || /^#d(\d+)$/.exec(location.hash);
  document
    .getElementById("app")
    .style.setProperty("--dx", m ? (n > +m[1] ? "46px" : "-46px") : "0px");
  location.hash = `y${YEAR}d${n}`;
}
function chooseYear(year) {
  const selected = +year;
  if (!YEARS.includes(selected)) return;
  YEAR = selected;
  location.hash = `y${selected}`;
  if (location.hash == `#y${selected}`) route();
}
addEventListener("hashchange", () => {
  route();
  scrollTo(0, 0);
});
document.addEventListener("langchange", route);
addEventListener("keydown", (e) => {
  const x =
    /^#y\d{4}d(\d+)$/.exec(location.hash) || /^#d(\d+)$/.exec(location.hash);
  if (!x || /TEXTAREA|INPUT|SELECT/.test(e.target.tagName)) return;
  if (e.key == "ArrowRight") go(+x[1] + 1);
  if (e.key == "ArrowLeft") go(+x[1] - 1);
});
/* scorri a sinistra/destra per cambiare giorno */
let sw = null;
addEventListener(
  "touchstart",
  (e) => {
    sw = e.target.closest("textarea,input,select,.strip,.viz,.ggrid,.grid")
      ? null
      : [e.touches[0].clientX, e.touches[0].clientY];
  },
  { passive: true },
);
addEventListener(
  "touchend",
  (e) => {
    const x =
      /^#y\d{4}d(\d+)$/.exec(location.hash) || /^#d(\d+)$/.exec(location.hash);
    if (!sw || !x) return;
    const dx = e.changedTouches[0].clientX - sw[0],
      dy = e.changedTouches[0].clientY - sw[1];
    sw = null;
    if (Math.abs(dx) > 80 && Math.abs(dy) < 50) go(+x[1] + (dx < 0 ? 1 : -1));
  },
  { passive: true },
);
