/* Giorno 18 — modulo guidato per inserire i dati */
FORMS[18] = {
  head: { l: "Peso massimo", def: "10", icons: ["🎒", "🛷", "⚖️"] },
  add: "+ Aggiungi un regalo",
  tag: (i) => "🎁 " + (i + 1),
  cols: [
    { t: "txt", l: "Regalo", d: "", icons: ["🎁", "🧸", "🚂"] },
    { t: "num", l: "Peso", d: "1", icons: ["⚖️", "📦", "🪨"] },
    { t: "num", l: "Gioia", d: "1", icons: ["😊", "⭐", "❤️"] },
  ],
  to: (s) =>
    String(s.head || "").trim() +
    "\n" +
    s.rows
      .filter((r) => (r[0] || "").trim())
      .map(
        (r) =>
          `${r[0].trim().replace(/\s+/g, "_")} ${Math.max(0, Math.floor(r[1]) || 0)} ${Math.max(0, Math.floor(r[2]) || 0)}`,
      )
      .join("\n"),
  from: (t) => {
    const [h, ...r] = lines(t);
    return {
      head: h || "10",
      rows: r.map((l) => {
        const m = l.trim().match(/^(\S+)\s+(\d+)\s+(\d+)$/);
        return m ? m.slice(1) : ["", "", ""];
      }),
    };
  },
};

/* etichette del modulo in inglese */
addFormEN({
  "Peso massimo": "Maximum weight",
  "+ Aggiungi un regalo": "+ Add a gift",
  Regalo: "Gift",
  Peso: "Weight",
  Gioia: "Joy",
});
