/* Giorno 2 — modulo guidato per inserire i dati */
FORMS[2] = {
  add: "+ Aggiungi un movimento",
  cols: [
    {
      t: "sel",
      l: "Direzione",
      icons: ["➡️", "⬅️", "⬆️", "⬇️"],
      o: [
        ["R", "➡ Destra"],
        ["L", "⬅ Sinistra"],
        ["U", "⬆ Su"],
        ["D", "⬇ Giù"],
      ],
      d: "R",
    },
    { t: "num", l: "Passi", d: "1", icons: ["👣", "🧭", "🔢"] },
  ],
  to: (s) => s.rows.map((r) => r[0] + (r[1] || 0)).join("\n"),
  from: (t) => ({
    rows: lines(t).map((l) => [
      { E: "R", W: "L", N: "U", S: "D" }[l[0]] || l[0],
      l.slice(1),
    ]),
  }),
};

/* etichette del modulo in inglese */
addFormEN({
  "+ Aggiungi un movimento": "+ Add a move",
  Direzione: "Direction",
  "➡ Destra": "➡ Right",
  "⬅ Sinistra": "⬅ Left",
  "⬆ Su": "⬆ Up",
  "⬇ Giù": "⬇ Down",
  Passi: "Steps",
});
