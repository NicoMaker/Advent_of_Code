/* Giorno 25 — modulo guidato per inserire i dati */
FORMS[25] = {
  grid: 1,
  vals: [".", "#", "S", "C"],
  show: { ".": "", "#": "🌨️", S: "🛷", C: "🏠" },
  def: ["S..#..C", ".#.#.#.", ".#...#.", ".####..", "C.....C"],
  hint: "Tocca una casella per cambiare: . cielo, # tempesta, S slitta, C casa.",
  write: "✍️ Scrivi o incolla la mappa: . cielo, # tempesta, S slitta, C casa",
};

/* etichette del modulo in inglese */
addFormEN({
  "Tocca una casella per cambiare: . cielo, # tempesta, S slitta, C casa.":
    "Tap a cell to change it: . sky, # storm, S sleigh, C house.",
  "✍️ Scrivi o incolla la mappa: . cielo, # tempesta, S slitta, C casa":
    "✍️ Type or paste the map: . sky, # storm, S sleigh, C house",
});
