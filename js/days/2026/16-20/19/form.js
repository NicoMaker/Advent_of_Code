/* Giorno 19 — modulo guidato per inserire i dati */
FORMS[19] = {
  add: "+ Aggiungi un cavo",
  tag: (i) => "💡 " + (i + 1),
  cols: [
    { t: "txt", l: "Villaggio A", d: "", icons: ["🏠", "🏘️", "⛪"] },
    { t: "txt", l: "Villaggio B", d: "", icons: ["🏡", "🛖", "🏰"] },
    { t: "num", l: "Metri", d: "1", icons: ["📏", "🔌", "🧵"] },
  ],
  to: (s) =>
    s.rows
      .filter((r) => (r[0] || "").trim() && (r[1] || "").trim())
      .map(
        (r) =>
          `${r[0].trim().replace(/\s+/g, "_")} ${r[1].trim().replace(/\s+/g, "_")} ${Math.max(0, Math.floor(r[2]) || 0)}`,
      )
      .join("\n"),
  from: (t) => ({
    rows: lines(t).map((l) => {
      const m = l.trim().match(/^(\S+)\s+(\S+)\s+(\d+)$/);
      return m ? m.slice(1) : ["", "", ""];
    }),
  }),
};

/* etichette del modulo in inglese */
addFormEN({
  "+ Aggiungi un cavo": "+ Add a cable",
  "Villaggio A": "Village A",
  "Villaggio B": "Village B",
  Metri: "Metres",
});
