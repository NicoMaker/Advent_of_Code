/* Giorno 8 — modulo guidato per inserire i dati */
FORMS[8] = rowsTxt({
  add: "+ Aggiungi una misura",
  tag: (i) => "❄ " + (i + 1),
  cols: [
    { t: "num", l: "Profondità neve", d: "", icons: ["❄️", "📏", "☃️"] },
  ],
});

/* etichette del modulo in inglese */
addFormEN({
  "+ Aggiungi una misura": "+ Add a reading",
  "Profondità neve": "Snow depth",
});
