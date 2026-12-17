/* Giorno 20 — modulo guidato per inserire i dati */
FORMS[20] = {
  head: { l: "Chiave", def: "3", icons: ["🔑", "🗝️", "🔢"] },
  add: "+ Aggiungi una riga",
  tag: (i) => "✉️ " + (i + 1),
  cols: [{ t: "txt", l: "Testo cifrato", d: "", icons: ["✉️", "📜", "🔐"] }],
  to: (s) =>
    String(s.head || "0").trim() +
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
  Chiave: "Key",
  "+ Aggiungi una riga": "+ Add a line",
  "Testo cifrato": "Coded text",
});
