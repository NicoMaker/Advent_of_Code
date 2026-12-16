/* Giorno 4 — modulo guidato per inserire i dati */
FORMS[4] = {
  add: "+ Aggiungi una coppia di turni",
  tag: (i) => i + 1,
  cols: [
    { t: "num", l: "Elfo A da", d: "1", icons: ["🧝", "🧑‍🎄", "🎄"] },
    { t: "num", l: "a", d: "5", icons: ["🏁", "📍", "🎁"] },
    { t: "num", l: "Elfo B da", d: "3", icons: ["🧝", "🧑‍🎄", "🎄"] },
    { t: "num", l: "a", d: "8", icons: ["🏁", "📍", "🎁"] },
  ],
  to: (s) => s.rows.map((r) => `${r[0]}-${r[1]},${r[2]}-${r[3]}`).join("\n"),
  from: (t) => ({ rows: lines(t).map((l) => l.split(/[-,]/)) }),
};

/* etichette del modulo in inglese */
addFormEN({
  "+ Aggiungi una coppia di turni": "+ Add a pair of shifts",
  "Elfo A da": "Elf A from",
  "Elfo B da": "Elf B from",
});
