/* Giorno 16 — modulo guidato per inserire i dati */
FORMS[16] = {
  grid: 1,
  vals: ".#SE",
  show: { ".": "", "#": "❄️", S: "🛷", E: "🎁" },
  def: ["S.#.", "..#.", "...E"],
  hint: "Tocca una casella per cambiare: . strada, # muro di neve, S partenza, E arrivo.",
  write: "✍️ Scrivi o incolla la mappa: . strada, # muro, S partenza, E arrivo",
};

/* etichette del modulo in inglese */
addFormEN({
  "Tocca una casella per cambiare: . strada, # muro di neve, S partenza, E arrivo.":
    "Tap a cell to change it: . road, # snow wall, S start, E end.",
  "✍️ Scrivi o incolla la mappa: . strada, # muro, S partenza, E arrivo":
    "✍️ Type or paste the map: . road, # wall, S start, E end",
});
