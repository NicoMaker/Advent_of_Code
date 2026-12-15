/* Giorno 1 — modulo guidato per inserire i dati */
FORMS[1] = {
  groups: 1,
  add: "+ Aggiungi una renna",
  addItem: "+ Aggiungi un carico",
  item: "Carico",
  itemIcons: ["🎁", "🍪", "🔔", "⭐"],
  tag: (i) => "🦌 " + (i + 1),
  to: (s) =>
    s.groups
      .map((g) => g.filter((v) => String(v).trim() !== "").join("\n"))
      .filter(Boolean)
      .join("\n\n"),
  from: (t) => ({
    groups: t.trim()
      ? t
          .trim()
          .split(/\n\s*\n/)
          .map((b) =>
            b
              .split("\n")
              .map((v) => v.trim())
              .filter(Boolean),
          )
      : [[]],
  }),
};

/* etichette del modulo in inglese */
addFormEN({
  "+ Aggiungi un carico": "+ Add a load",
  Carico: "Load",
});
