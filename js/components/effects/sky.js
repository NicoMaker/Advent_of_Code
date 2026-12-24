/* <aoc-sky>: cielo fisso dietro a tutto — stelle che brillano, stelle cadenti e la slitta di Babbo Natale con le renne che attraversa lo schermo */

/* Renne e slitta sono disegnate in SVG (non emoji): così guardano sempre nel verso
   del volo, uguali su Windows, Android e iPhone. Il volo va da destra a sinistra. */
function reindeer(x, lead, delay) {
  const leg = (lx, d, back) =>
    `<path class="leg${back ? " back" : ""}" style="animation-delay:${delay + d}s;transform-origin:${lx}px 52px" d="M${lx} 52l${back ? 5 : -5} 18"/>`;
  return `<g transform="translate(${x} 0)">
   <g stroke="#8a5530" stroke-width="4" stroke-linecap="round" fill="none">${leg(26, 0, false)}${leg(32, 0.1, false)}${leg(50, 0.25, true)}${leg(56, 0.35, true)}</g>
   <ellipse cx="41" cy="48" rx="21" ry="11" fill="#b4743f"/>
   <path d="M61 43l8-6-3 11z" fill="#f4e3cc"/>
   <path d="M22 50 14 31l11-3 10 16z" fill="#b4743f"/>
   <path d="M19 22q-8 0-16 8q-2 6 4 6l15-2q5-6-3-12z" fill="#b4743f"/>
   <path d="M20 23q8-6 10-1q-3 6-9 6z" fill="#8a5530"/>
   <path d="M17 22q-3-12 3-19m-2 8-8-6m12 17q8-8 8-18m-4 8 9-3" stroke="#e8c48a" stroke-width="2.6" stroke-linecap="round" fill="none"/>
   <circle cx="13" cy="27" r="1.8" fill="#1b1008"/>
   <circle class="${lead ? "nose" : ""}" cx="3" cy="31" r="${lead ? 4.5 : 2.6}" fill="${lead ? "#ff2a2a" : "#3a2112"}"/>
   <path d="M24 39l11 15" stroke="#d9303f" stroke-width="3.5"/>
  </g>`;
}
const SLEIGH_TEAM = `<svg class="team" viewBox="0 0 400 80" aria-hidden="true">
  <path d="M30 47H300" stroke="#f6c453" stroke-width="1.6" fill="none"/>
  ${reindeer(0, true, 0)}${reindeer(85, false, 0.15)}${reindeer(170, false, 0.3)}
  <g transform="translate(272 0)">
   <circle cx="66" cy="30" r="17" fill="#8a5a2b"/>
   <path d="M28 52q-2-22 16-24q14 0 14 24z" fill="#d9303f"/>
   <circle cx="42" cy="24" r="8" fill="#f2c4a0"/>
   <path d="M34 26q8 16 17 0q-8 5-17 0z" fill="#fff"/>
   <path d="M34 19q6-16 22-5l3 8q-8-7-10-3z" fill="#d9303f"/>
   <path d="M33 19h17" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
   <circle cx="59" cy="23" r="3.5" fill="#fff"/>
   <g class="arm"><path d="M49 36 63 18" stroke="#d9303f" stroke-width="6" stroke-linecap="round"/><circle cx="64" cy="16" r="4" fill="#fff"/></g>
   <circle cx="39" cy="22" r="1.3" fill="#1b1008"/>
   <path d="M16 36q-2 26 24 26h34q14-2 14-24q-8 12-24 10H38q-14 0-22-12z" fill="#c4202f" stroke="#f6c453" stroke-width="2"/>
   <path d="M30 62v9m42-9v9M10 62q-4 10 10 10h76" stroke="#f6c453" stroke-width="3.5" stroke-linecap="round" fill="none"/>
  </g>
</svg>`;
customElements.define(
  "aoc-sky",
  class extends HTMLElement {
    connectedCallback() {
      const st = Array.from(
        { length: 36 },
        (_, i) =>
          `<i class="sk" style="left:${(i * 37 + 11) % 100}%;top:${(i * 53 + 7) % 62}%;animation-delay:${(i % 9) * 0.4}s;--s:${1 + (i % 3)}px"></i>`,
      ).join("");
      this.innerHTML = `${st}<i class="shoot" style="top:12%;animation-delay:3s"></i><i class="shoot" style="top:30%;animation-delay:11s"></i>
 <div class="sleigh"><div class="sl-in">${SLEIGH_TEAM}<b class="drop">🎁</b><b class="drop">🎁</b><b class="drop">🎁</b><span class="trail"><u>✨</u><u>✨</u><u>⭐</u><u>✨</u></span></div></div>`;
    }
  },
);
/* una renna da sola, per la scena attorno all'albero */
const lonelyDeer = (lead) =>
  `<svg class="deer" viewBox="0 0 68 74" aria-hidden="true">${reindeer(0, lead, 0)}</svg>`;
