/* Giorno 3 — modulo guidato per inserire i dati */
FORMS[3] = rowsTxt({
  add: "+ Aggiungi una parola",
  cols: [
    {
      t: "txt",
      l: "Parola",
      ph: "es. regalo",
      d: "",
      icons: ["🔤", "🎁", "📝"],
    },
  ],
});

/* etichette del modulo in inglese */
addFormEN({
  "+ Aggiungi una parola": "+ Add a word",
  Parola: "Word",
  "es. regalo": "e.g. gift",
});
