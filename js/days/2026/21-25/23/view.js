/* Giorno 23 — visualizzazione: grafici e disegno */
registerDay(23, {
  v: (s) => {
    const { a, b } = circle23(s),
      show = (key, list) =>
        `<p class="note"><b>${tr(key)}</b><br>${list
          .map((n, i) =>
            i == list.length - 1
              ? `🏆 <b>${esc(n)}</b>`
              : `${i + 1}. ${esc(n)}`,
          )
          .join(" → ")}</p>`;
    return show("v23a", a) + show("v23b", b);
  },
});
