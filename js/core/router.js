/* router, navigazione e avvio */
function route() {
  const dayMatch = /^#y(\d{4})d(\d+)$/.exec(location.hash),
    calendarMatch = /^#y(\d{4})$/.exec(location.hash),
    legacyMatch = /^#d(\d+)$/.exec(location.hash),
    n = dayMatch ? +dayMatch[2] : legacyMatch ? +legacyMatch[1] : null;
  YEAR = dayMatch
    ? +dayMatch[1]
    : calendarMatch
      ? +calendarMatch[1]
      : 2026;
  const validYear = YEARS.includes(YEAR),
    count = YEAR_INFO[YEAR]?.dayCount ?? 25,
    tag = !validYear
      ? "aoc-years"
      : n == null
        ? calendarMatch
          ? "aoc-tree"
          : "aoc-years"
        : n < 1 || n > count
          ? "aoc-tree"
          : YEAR < 2026
            ? "aoc-archive-day"
            : n <= D.length
              ? "aoc-day"
              : "aoc-locked",
    e = document.createElement(tag);
  document.title = `${tr("title")} ${YEAR}`;
  if (tag == "aoc-day" || tag == "aoc-locked" || tag == "aoc-archive-day")
    e.setAttribute("n", n);
  if (tag == "aoc-years")
    document.getElementById("app").style.setProperty("--dx", "0px");
  if (tag == "aoc-tree")
    document.getElementById("app").style.setProperty("--dx", "0px");
  if (tag == "aoc-years") e.setAttribute("year", YEAR);
  if (tag == "aoc-tree") e.setAttribute("year", YEAR);
  document.getElementById("app").replaceChildren(e);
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
