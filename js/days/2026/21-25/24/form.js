/* Giorno 24 — modulo guidato per inserire i dati */
FORMS[24] = {
  add: "+ Aggiungi un pacco",
  tag: (i) => "📦 " + (i + 1),
  cols: [{ t: "num", l: "Peso", d: "1", icons: ["📦", "🎁", "⚖️"] }],
  to: (s) =>
    s.rows
      .map((r) => Math.floor(r[0]))
      .filter((v) => v > 0)
      .join("\n"),
  from: (t) => ({ rows: lines(t).map((l) => [l.trim()]) }),
};

/* etichette del modulo in inglese */
addFormEN({ "+ Aggiungi un pacco": "+ Add a parcel", Peso: "Weight" });
