/* Giorno 17 — modulo guidato per inserire i dati */
FORMS[17] = {
  grid: 1,
  vals: [".", "#"],
  show: { ".": "", "#": "💡" },
  icons: ["💡", "⭐", "🔴"],
  def: [".#.#.#", "...##.", "#....#", "..#...", "#.#..#", "####.."],
  hint: "Tocca una casella per accendere o spegnere la luce.",
  write: "✍️ Scrivi o incolla la mappa: . spenta, # accesa",
};

/* etichette del modulo in inglese */
addFormEN({
  "Tocca una casella per accendere o spegnere la luce.":
    "Tap a cell to switch the light on or off.",
  "✍️ Scrivi o incolla la mappa: . spenta, # accesa":
    "✍️ Type or paste the map: . off, # on",
});
