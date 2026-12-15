/* Giorno 11 — modulo guidato per inserire i dati */
FORMS[11] = {
  head: {
    l: "Durata della gara (secondi)",
    def: "1000",
    icons: ["⏱️", "🏁", "🕒"],
  },
  add: "+ Aggiungi una renna",
  tag: (i) => "🦌 " + (i + 1),
  cols: [
    { t: "txt", l: "Nome", d: "Renna", icons: ["🦌", "🎅", "🛷"] },
    { t: "num", l: "Velocità (km/s)", d: "10", icons: ["💨", "⚡", "🛷"] },
    { t: "num", l: "Secondi di corsa", d: "10", icons: ["🏃", "⏱️", "🏁"] },
    { t: "num", l: "Secondi di riposo", d: "100", icons: ["💤", "🌙", "☕"] },
  ],
  to: (s) =>
    s.head +
    "\n" +
    s.rows
      .map((r) =>
        [
          (r[0] || "Renna").trim().replace(/\s+/g, "_"),
          r[1] || 0,
          r[2] || 1,
          r[3] || 0,
        ].join(" "),
      )
      .join("\n"),
  from: (t) => {
    const [h, ...r] = lines(t);
    return { head: h || "1000", rows: r.map((l) => l.split(" ")) };
  },
};

/* etichette del modulo in inglese */
addFormEN({
  "Durata della gara (secondi)": "Race duration (seconds)",
  Nome: "Name",
  "Velocità (km/s)": "Speed (km/s)",
  "Secondi di corsa": "Seconds running",
  "Secondi di riposo": "Seconds resting",
});
