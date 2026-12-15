/* Giorno 5 — modulo guidato per inserire i dati */
FORMS[5] = {
  grid: 1,
  vals: [".", "#"],
  show: { ".": "", "#": "🎄" },
  icons: ["🎄", "🌲", "🌳"],
  def: ["..#.", "#...", ".#..", "...#"],
  hint: "Tocca una casella per mettere o togliere un abete 🎄, oppure scrivi la mappa qui sotto (. = vuoto, # = abete).",
  write: "✍️ Scrivi o incolla la mappa: . = vuoto, # = abete",
};

/* etichette del modulo in inglese */
addFormEN({
  "Tocca una casella per mettere o togliere un abete 🎄, oppure scrivi la mappa qui sotto (. = vuoto, # = abete).":
    "Tap a cell to add or remove a tree 🎄, or type the map below (. = empty, # = tree).",
  "✍️ Scrivi o incolla la mappa: . = vuoto, # = abete":
    "✍️ Type or paste the map: . = empty, # = tree",
});
