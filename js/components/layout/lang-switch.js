/* <aoc-lang>: selettore Italiano / English con bandiere SVG (le emoji bandiera non si vedono su Windows) */
const FLAGS = AOC_DATA.flags; // data/flags.json
customElements.define(
  "aoc-lang",
  class extends HTMLElement {
    connectedCallback() {
      const r = () => {
        this.innerHTML = `<div class="lang">${["it", "en"].map((l) => `<button class="${LANG == l ? "on" : ""}" data-l="${l}" aria-label="${l == "it" ? "Italiano" : "English"}">${FLAGS[l]}<span>${l.toUpperCase()}</span></button>`).join("")}<button class="musicbtn ${MUSIC_ON ? "on" : ""}" aria-pressed="${MUSIC_ON}" aria-label="Musica / Music" title="Musica natalizia / Christmas music">${MUSIC_ON ? "🔊" : "🎵"}</button><button class="snowbtn ${SNOW_ON ? "on" : ""}" aria-pressed="${SNOW_ON}" aria-label="Neve / Snow" title="Neve / Snow">❄</button></div>`;
        this.querySelector(".musicbtn").onclick = () => {
          MUSIC_ON = !MUSIC_ON;
          document.dispatchEvent(new Event("musictoggle"));
          r();
        };
        this.querySelector(".snowbtn").onclick = () => {
          SNOW_ON = !SNOW_ON;
          try {
            localStorage.setItem("aoc-snow", SNOW_ON ? "1" : "0");
          } catch (e) {}
          document.dispatchEvent(new Event("snowtoggle"));
          r();
        };
        this.querySelectorAll("[data-l]").forEach(
          (b) => (b.onclick = () => setLang(b.dataset.l)),
        );
      };
      r();
      document.addEventListener("langchange", r);
    }
  },
);
