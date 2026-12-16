/* Giorno 13 — testi (it/en) */
registerDay(13, {
  t: "La ricerca della navetta",
  d: "Le navette partono a orari diversi: trova quanti modi hai per arrivare in tempo. Ogni gara ha un tempo e un record di distanza. Tieni premuto il pulsante h millisecondi: la barca poi corre h mm/ms per il tempo che resta. <b>P1:</b> moltiplica il numero di modi per battere il record in ogni gara. <b>P2:</b> unisci tutti i tempi in un unico numero (e le distanze) e conta i modi.",
  ex: "10 25\n20 60",
  kind: "race",
  p: { ico: ["🚚", "🗃️", "📦"], tg: "🚚" },
  insp: "Shuttle Search",
});
DAYEN[13] = {
  t: "Shuttle Search",
  d: "Shuttles leave at different times: find how many ways you have to arrive on time. Each race has a time and a distance record. Hold the button for h milliseconds: the boat then moves h mm/ms for the remaining time. <b>P1:</b> multiply the number of ways to beat the record in each race. <b>P2:</b> glue all times into one number (and the distances) and count the ways.",
};
DAYVIS[13] = {
  it: "Ogni barra è il numero di modi per battere il record in quella gara.",
  en: "Each bar is the number of ways to beat the record in that race.",
};
DAYHELP[13] = [
  "Una riga per gara: tempo e distanza record.",
  "One row per race: time and record distance.",
  "Prodotto dei modi",
  "Product of ways",
  "Modi nella gara unica",
  "Ways in the single race",
];
