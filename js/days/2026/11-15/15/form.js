/* Giorno 15 — modulo guidato per inserire i dati */
FORMS[15] = {
  head: { l: "Litri da versare", def: "150", icons: ["🫗", "🍷", "🪣"] },
  add: "+ Aggiungi una botte",
  tag: (i) => "🍷 " + (i + 1),
  cols: [{ t: "num", l: "Litri", d: "10", icons: ["🍷", "🛢️", "🪣"] }],
  to: (s) =>
    String(s.head || "").trim() +
    "\n" +
    s.rows
      .filter((r) => Math.floor(Number(r[0])) > 0)
      .map((r) => Math.floor(Number(r[0])))
      .join("\n"),
  from: (t) => {
    const [h, ...r] = lines(t);
    return { head: h || "150", rows: r.map((l) => [l.trim()]) };
  },
};

/* etichette del modulo in inglese */
addFormEN({
  "Litri da versare": "Liters to pour",
  "+ Aggiungi una botte": "+ Add a barrel",
  Litri: "Liters",
});
