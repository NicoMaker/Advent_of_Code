/* Giorno 12 — modulo guidato per inserire i dati */
FORMS[12] = {
  add: "+ Aggiungi una tappa",
  tag: (i) => "📍 " + (i + 1),
  cols: [
    { t: "txt", l: "Da", d: "", icons: ["📍", "🏠", "🚩"] },
    { t: "txt", l: "A", d: "", icons: ["📍", "🏰", "🎄"] },
    { t: "num", l: "Distanza (km)", d: "", icons: ["🛣️", "📏", "🚂"] },
  ],
  to: (s) =>
    s.rows
      .filter((r) => (r[0] || "").trim() && (r[1] || "").trim())
      .map(
        (r) =>
          `${r[0].trim()} ${LANG == "en" ? "to" : "a"} ${r[1].trim()} = ${r[2] || 0}`,
      )
      .join("\n"),
  from: (t) => ({
    rows: lines(t).map((l) => {
      const m = l.match(/^(.+?)\s+(?:to|a)\s+(.+?)\s*=\s*(\d+)\s*$/i);
      return m ? [m[1].trim(), m[2].trim(), m[3]] : ["", "", ""];
    }),
  }),
};

/* etichette del modulo in inglese */
addFormEN({
  "+ Aggiungi una tappa": "+ Add a leg",
  Da: "From",
  A: "To",
  "Distanza (km)": "Distance (km)",
});
