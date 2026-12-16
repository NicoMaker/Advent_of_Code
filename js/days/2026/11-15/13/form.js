/* Giorno 13 — modulo guidato per inserire i dati */
FORMS[13] = {
  add: "+ Aggiungi una preferenza",
  tag: (i) => "🍽 " + (i + 1),
  cols: [
    { t: "txt", l: "Chi siede", d: "", icons: ["🧝", "🧑‍🎄", "💺"] },
    { t: "txt", l: "Accanto a", d: "", icons: ["🤝", "🪑", "🎁"] },
    { t: "num", l: "Felicità", d: "0", icons: ["😊", "❤️", "⭐"] },
  ],
  to: (s) =>
    s.rows
      .filter((r) => (r[0] || "").trim() && (r[1] || "").trim())
      .map(
        (r) =>
          `${r[0].trim().replace(/\s+/g, "_")} ${r[1].trim().replace(/\s+/g, "_")} ${Number(r[2]) || 0}`,
      )
      .join("\n"),
  from: (t) => ({
    rows: lines(t).map((l) => {
      const m = l.match(/^(\S+)\s+(\S+)\s+([+-]?\d+)\s*$/);
      return m ? [m[1], m[2], m[3].replace(/^\+/, "")] : ["", "", ""];
    }),
  }),
};

/* etichette del modulo in inglese */
addFormEN({
  "+ Aggiungi una preferenza": "+ Add a preference",
  "Chi siede": "Who sits",
  "Accanto a": "Next to",
  Felicità: "Happiness",
});
