/* <aoc-nav n="3">: barra fissa in alto — giorno prima/dopo, stato e due pulsanti (Home = scelta anno, Calendario = anno aperto) e tutti i giorni */
customElements.define(
  "aoc-nav",
  class extends HTMLElement {
    connectedCallback() {
      const n = +this.getAttribute("n"),
        count = YEAR_INFO[YEAR]?.dayCount ?? 25;
      const chip = (i) => {
        const s = dayState(i).s;
        const label = `${tr("day")} ${i} · ${tr({ ready: "lgR", dev: "lgD", wait: "lgW" }[s])}`;
        return `<button class="chip2 ${s} ${i == n ? "cur" : ""}" data-g="${i}" aria-label="${label}" title="${label}"${i == n ? ' aria-current="page"' : ""}>${i}${s == "dev" ? "<sup>🚧</sup>" : ""}</button>`;
      };
      this.innerHTML = `<div class="bar nav"><button class="back prev" title="${tr("prevd")}" ${n == 1 ? "disabled" : ""}>‹</button><span class="note mid">${n}/${count}<br><aoc-status n="${n}" compact></aoc-status></span><button class="back next" title="${tr("nextd")}" ${n == count ? "disabled" : ""}>›</button></div>
 <div class="gorow"><button class="chip2 home yrs" data-years title="${tr("years")}"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l9-8 9 8M5.5 9.5V21h13V9.5M10 21v-6h4v6"/></svg><span>${tr("years")}</span></button><button class="chip2 home" data-home title="${tr("tree")} ${YEAR}"><svg class="ico-tree" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 8 9h2.5L6.5 14H10l-4 5h12l-4-5h3.5L13.5 9H16z"/><path d="M12 19v2.5"/><circle class="ico-star" cx="12" cy="3" r="1" fill="currentColor"/></svg><span>${tr("tree")} ${YEAR}</span></button></div>
 <div class="striprow"><div class="strip" role="group" aria-label="${tr("day")} 1–${count}">${Array.from({ length: count }, (_, i) => chip(i + 1)).join("")}</div></div>`;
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
