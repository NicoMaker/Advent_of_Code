/* Giorno 23 — modulo guidato per inserire i dati */
FORMS[23] = {
  head: { l: "Numero K", def: "3", icons: ["🔢", "🎲", "👉"] },
  add: "+ Aggiungi un folletto",
  tag: (i) => "🧝 " + (i + 1),
  cols: [{ t: "txt", l: "Nome", d: "", icons: ["🧝", "🎅", "⛄"] }],
  to: (s) =>
    String(s.head || "").trim() +
    "\n" +
    s.rows
      .map((r) => String(r[0] || "").trim())
      .filter(Boolean)
      .join("\n"),
  from: (t) => {
    const [h, ...r] = lines(t);
    return { head: h || "3", rows: r.map((l) => [l]) };
  },
};

/* etichette del modulo in inglese */
addFormEN({
  "Numero K": "Number K",
  "+ Aggiungi un folletto": "+ Add an elf",
  Nome: "Name",
});
