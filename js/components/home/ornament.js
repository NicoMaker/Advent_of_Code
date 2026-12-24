/* <aoc-ornament n="7">: una pallina dell’albero = un giorno (cliccabile). Stato: pronto / in sviluppo 🛠 / chiuso; il prossimo a sbloccarsi pulsa */
customElements.define(
  "aoc-ornament",
  class extends HTMLElement {
    connectedCallback() {
      const n = +this.getAttribute("n"),
        s = dayState(n).s,
        icon = dayIcon(n),
        nx = n == readyCount() + 1 && s != "wait"; // una casella chiusa resta sfumata come le altre
      this.innerHTML = `<button class="day b${n % 3} ${s}${s != "ready" ? " locked" : ""}${nx ? " next" : ""}" title="${tr("day")} ${n} · ${icon} · ${tr({ ready: "lgR", dev: "lgD", wait: "lgW" }[s])}"><span class="day-icon" aria-hidden="true">${icon}</span><span class="day-number">${n}</span>${s == "dev" ? `<sup>🚧</sup><span class="dev-tag">${tr("devTag")}</span>` : ""}</button>`;
      this.firstChild.onclick = () => go(n);
    }
  },
);
