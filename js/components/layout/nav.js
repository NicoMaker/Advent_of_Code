/* <aoc-nav n="3">: barra fissa in alto — giorno prima/dopo, stato e striscia con Home + tutti i giorni (la Home c'è solo qui, non in fondo) */
customElements.define(
  "aoc-nav",
  class extends HTMLElement {
    connectedCallback() {
      const n = +this.getAttribute("n"),
        count = YEAR_INFO[YEAR]?.dayCount ?? 25;
      const chip = (i) => {
        const s = dayState(i).s;
        const label = `${tr("day")} ${i} · ${tr({ ready: "lgR", dev: "lgD", wait: "lgW" }[s])}`;
        return `<button class="chip2 ${s} ${i == n ? "cur" : ""}" data-g="${i}" aria-label="${label}" title="${label}"${i == n ? ' aria-current="page"' : ""}>${i}${s == "dev" ? "<sup>🛠</sup>" : ""}</button>`;
      };
      this.innerHTML = `<div class="bar nav"><button class="back prev" title="${tr("prevd")}" ${n == 1 ? "disabled" : ""}>‹</button><span class="note mid">${n}/${count}<br><aoc-status n="${n}" compact></aoc-status></span><button class="back next" title="${tr("nextd")}" ${n == count ? "disabled" : ""}>›</button></div>
 <div class="striprow"><button class="chip2 home" data-home aria-label="${tr("tree")}" title="${tr("tree")}"><svg class="ico-tree" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 8 9h2.5L6.5 14H10l-4 5h12l-4-5h3.5L13.5 9H16z"/><path d="M12 19v2.5"/><circle class="ico-star" cx="12" cy="3" r="1" fill="currentColor"/></svg></button><button class="chip2 home yrs" data-years aria-label="${tr("years")}" title="${tr("years")}"><svg class="ico-cal" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path class="cal-rings" d="M8 3v4M16 3v4"/><path d="M3.5 10h17"/><path class="cal-dots" d="M8 14h.01M12 14h.01M16 14h.01M8 17.2h.01M12 17.2h.01"/></svg></button><div class="strip" role="group" aria-label="${tr("day")} 1–${count}">${Array.from({ length: count }, (_, i) => chip(i + 1)).join("")}</div></div>`;
      const q = (s) => this.querySelector(s);
      q(".prev").onclick = () => go(n - 1);
      q(".next").onclick = () => go(n + 1);
      this.querySelectorAll("[data-g]").forEach(
        (b) => (b.onclick = () => go(+b.dataset.g)),
      );
      q("[data-home]").onclick = () => {
        location.hash = `y${YEAR}`;
        scrollTo(0, 0);
      };
      q("[data-years]").onclick = () => {
        location.hash = "";
        scrollTo(0, 0);
      };
      const c = q(".cur"),
        st = q(".strip");
      st.scrollLeft = c.offsetLeft - st.clientWidth / 2 + c.offsetWidth / 2;
    }
  },
);
