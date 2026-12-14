/* Giorno 9 — modulo guidato per inserire i dati */
FORMS[9] = {
  grid: 1,
  vals: [..."0123456789"],
  show: {},
  def: ["2199", "3987", "9856"],
  hint: "✍️ Scrivi un numero (0–9) in ogni casella: dopo la cifra passi alla successiva. Frecce ← ↑ → ↓ per muoverti, oppure tocca una casella per cambiare cifra. Più sotto puoi anche incollare tutta la mappa.",
  write:
    "✍️ Scrivi o incolla la mappa: una riga di cifre per ogni riga (es. 2199943210)",
};

/* etichette del modulo in inglese */
addFormEN({
  "✍️ Scrivi un numero (0–9) in ogni casella: dopo la cifra passi alla successiva. Frecce ← ↑ → ↓ per muoverti, oppure tocca una casella per cambiare cifra. Più sotto puoi anche incollare tutta la mappa.":
    "✍️ Type a number (0–9) in each cell: after each digit you move to the next one. Arrow keys ← ↑ → ↓ to move around, or tap a cell to change its digit. You can also paste the whole map below.",
  "✍️ Scrivi o incolla la mappa: una riga di cifre per ogni riga (es. 2199943210)":
    "✍️ Type or paste the map: one row of digits per line (e.g. 2199943210)",
});
