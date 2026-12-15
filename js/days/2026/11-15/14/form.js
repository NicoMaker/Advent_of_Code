/* Giorno 14 — modulo guidato per inserire i dati */
FORMS[14] = {
  add: "+ Aggiungi un ingrediente",
  tag: (i) => "🍪 " + (i + 1),
  cols: [
    { t: "txt", l: "Ingrediente", d: "", icons: ["🍪", "🍫", "🥛"] },
    { t: "num", l: "Capacità", d: "0", icons: ["🧺", "🥣", "📦"] },
    { t: "num", l: "Durabilità", d: "0", icons: ["🛡️", "💪", "⏳"] },
    { t: "num", l: "Sapore", d: "0", icons: ["🍬", "😋", "🍯"] },
    { t: "num", l: "Consistenza", d: "0", icons: ["🥨", "🧈", "✨"] },
    { t: "num", l: "Calorie", d: "0", icons: ["🔥", "⚡", "🍽️"] },
  ],
  to: (s) =>
    s.rows
      .filter((r) => (r[0] || "").trim())
      .map(
        (r) =>
          r[0].trim().replace(/\s+/g, "_") +
          " " +
          [1, 2, 3, 4, 5].map((i) => Number(r[i]) || 0).join(" "),
      )
      .join("\n"),
  from: (t) => ({
    rows: lines(t).map((l) => {
      const m = l.match(/^(\S+)((?:\s+[+-]?\d+){5})\s*$/);
      return m
        ? [
            m[1],
            ...m[2]
              .trim()
              .split(/\s+/)
              .map((v) => v.replace(/^\+/, "")),
          ]
        : ["", "", "", "", "", ""];
    }),
  }),
};

/* etichette del modulo in inglese */
addFormEN({
  "+ Aggiungi un ingrediente": "+ Add an ingredient",
  Ingrediente: "Ingredient",
  Capacità: "Capacity",
  Durabilità: "Durability",
  Sapore: "Flavor",
  Consistenza: "Texture",
  Calorie: "Calories",
});
