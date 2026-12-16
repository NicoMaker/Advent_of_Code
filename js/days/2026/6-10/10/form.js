/* Giorno 10 — modulo guidato per inserire i dati */
FORMS[10] = {
  add: "+ Aggiungi una variazione",
  cols: [
    {
      t: "sel",
      l: "Segno",
      icons: ["➕", "➖", "↕️"],
      o: [
        ["+", "➕ Sale"],
        ["-", "➖ Scende"],
      ],
      d: "+",
    },
    { t: "num", l: "Di quanto", d: "1", icons: ["📏", "🔢", "🎯"] },
  ],
  to: (s) => s.rows.map((r) => r[0] + Math.abs(r[1] || 0)).join("\n"),
  from: (t) => ({
    rows: lines(t).map((l) => [
      l[0] == "-" ? "-" : "+",
      l.replace(/^[+-]/, ""),
    ]),
  }),
};

/* etichette del modulo in inglese */
addFormEN({
  "+ Aggiungi una variazione": "+ Add a change",
  Segno: "Sign",
  "➕ Sale": "➕ Up",
  "➖ Scende": "➖ Down",
  "Di quanto": "By how much",
});
