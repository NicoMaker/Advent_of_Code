/* <aoc-locked n="12">: giorno non ancora pronto — "non ancora aperto" con conto alla rovescia, oppure "in sviluppo" con lavori in corso */
customElements.define(
  "aoc-locked",
  class extends HTMLElement {
    connectedCallback() {
      const n = +this.getAttribute("n"),
        { s, at } = dayState(n),
        date = at.toLocaleDateString(LANG == "en" ? "en-GB" : "it-IT", {
          weekday: "long",
          day: "numeric",
          month: "long",
        });
      const body =
        s == "dev"
          ? `<div class="santa big">🧑‍🎄</div><h2>${tr("devT")}</h2><p>${tr("devS")}</p><div class="build"></div><div class="gears"><b class="gear">⚙️</b><b class="gear r">⚙️</b><b class="gear">⚙️</b></div>`
          : `<div class="santa big">🎅</div><h2>${tr("waitT")}</h2><p>${tr("waitS", date)}</p><aoc-countdown n="${n}"></aoc-countdown>`;
      this.innerHTML = `<aoc-nav n="${n}"></aoc-nav><div class="card locked-page ${s}">${s == "dev" ? `<div class="dev-banner">🚧 ${tr("lgD")} · ${tr("day")} ${n} 🚧</div>` : ""}<aoc-status n="${n}"></aoc-status><span class="day-emblem" aria-hidden="true">${dayIcon(n)}</span><h3 class="dn">${tr("day")} ${n}</h3><label class="icon-picker">${tr("chooseIcon", `${tr("day")} ${n}`)}<select aria-label="${tr("chooseIcon", `${tr("day")} ${n}`)}">${iconOptions(dayIcon(n))}</select>${iconCustomInput()}</label>${body}
  <aoc-links n="${n}"></aoc-links></div><aoc-foot n="${n}"></aoc-foot>`;
      /* scegli l'icona del giorno anche se è ancora chiuso (senza ricaricare, così il conto alla rovescia non si interrompe) */
      const pickIcon = (event) => {
        setDayIcon(n, event.target.value);
        const icon = dayIcon(n);
        this.querySelector(".day-emblem").textContent = icon;
        const sel = this.querySelector(".icon-picker select");
        if (![...sel.options].some((o) => o.value == icon))
          sel.add(new Option(icon, icon), sel.options[0]);
        sel.value = icon;
        this.querySelector(".icon-custom").value = "";
      };
      this.querySelector(".icon-picker select").onchange = pickIcon;
      this.querySelector(".icon-custom").onchange = pickIcon;
      /* giorno non ancora pronto: niente avviso "Giorno extra" */
      this.querySelector("aoc-links .note")?.remove();
    }
  },
);
