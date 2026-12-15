/* <aoc-natale>: quanti giorni mancano a Natale, contati da OGGI e non dal giorno aperto */
customElements.define(
  "aoc-natale",
  class extends HTMLElement {
    connectedCallback() {
      if (this.hasAttribute("home")) {
        let shown = "";
        every(this, () => {
          const now = new Date(),
            start = new Date(YEAR, 11, 25),
            end = new Date(YEAR, 11, 26),
            state = now < start ? "countdown" : now < end ? "today" : "after";
          if (state == shown) {
            if (state == "after") clearInterval(this._t);
            return;
          }
          shown = state;
          this.innerHTML =
            state == "countdown"
              ? `<p class="note">🎄 ${tr("christmasIn")}</p><aoc-countdown n="25"></aoc-countdown>`
              : state == "today"
                ? `<p class="note">🎄 ${tr("merryChristmas")} 🎅</p>`
                : "";
          if (state == "after") clearInterval(this._t);
        });
        return;
      }
      every(this, () => {
        const now = new Date(),
          oggi = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()),
          k = Math.round((Date.UTC(YEAR, 11, 25) - oggi) / 864e5),
          it = LANG == "it";
        this.innerHTML =
          k < 0
            ? ""
            : `<p class="note">🎄 ${
                k > 1
                  ? it
                    ? `Mancano ${k} giorni a Natale`
                    : `${k} days until Christmas`
                  : k == 1
                    ? it
                      ? "Manca 1 giorno a Natale"
                      : "1 day until Christmas"
                    : tr("merryChristmas") + " 🎅"
              }</p>`;
      });
    }
  },
);
