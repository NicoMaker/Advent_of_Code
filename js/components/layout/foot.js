/* <aoc-foot n="3">: barra in fondo a ogni pagina — precedente e successivo (la Home è solo nella barra in alto) */
customElements.define(
  "aoc-foot",
  class extends HTMLElement {
    connectedCallback() {
      const n = +this.getAttribute("n"),
        count = YEAR_INFO[YEAR]?.dayCount ?? 25;
      this.innerHTML = `<div class="bar foot"><button class="back prev" aria-label="${tr("prevd")}" ${n == 1 ? "disabled" : ""}><span aria-hidden="true">‹</span><span class="lbl">${tr("prevd")}</span></button><span class="foot-n">${n}/${count}</span><button class="back next" aria-label="${tr("nextd")}" ${n == count ? "disabled" : ""}><span class="lbl">${tr("nextd")}</span><span aria-hidden="true">›</span></button></div>`;
      this.querySelector(".prev").onclick = () => go(n - 1);
      this.querySelector(".next").onclick = () => go(n + 1);
    }
  },
);
