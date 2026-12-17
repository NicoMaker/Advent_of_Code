/* Giorno 21 — modulo guidato per inserire i dati */
FORMS[21] = {
  add: "+ Aggiungi una consegna",
  tag: (i) => "🛷 " + (i + 1),
  cols: [
    { t: "txt", l: "Famiglia", d: "", icons: ["🏠", "👪", "🎅"] },
    { t: "num", l: "Inizio", d: "0", icons: ["🕐", "⏰", "🌙"] },
    { t: "num", l: "Fine", d: "1", icons: ["🕔", "⌛", "🌅"] },
  ],
  to: (s) =>
    s.rows
      .filter((r) => (r[0] || "").trim())
      .map(
        (r) =>
          `${r[0].trim().replace(/\s+/g, "_")} ${Math.max(0, Math.floor(r[1]) || 0)} ${Math.max(0, Math.floor(r[2]) || 0)}`,
      )
      .join("\n"),
  from: (t) => ({
    rows: lines(t).map((l) => {
      const m = l.trim().match(/^(\S+)\s+(\d+)\s+(\d+)$/);
      return m ? m.slice(1) : ["", "", ""];
    }),
  }),
};

/* etichette del modulo in inglese */
addFormEN({
  "+ Aggiungi una consegna": "+ Add a delivery",
  Famiglia: "Family",
  Inizio: "Start",
  Fine: "End",
});
