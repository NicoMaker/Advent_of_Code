/* Registri dei testi per giorno: ogni giorno li riempie da days/<gruppo>/N/texts.js e form.js */
const DAYEN = byYear(() => ({})), // titolo e descrizione in inglese
  DAYVIS = byYear(() => ({})), // guida al grafico (it/en)
  DAYHELP = byYear(() => ({})); // aiuti e etichette dei risultati

/* aggiunge testi all’interfaccia: addUI({ it: {...}, en: {...} }) */
const addUI = (o) => {
  for (const l in o) Object.assign(UI[l], o[l]);
};
/* aggiunge traduzioni delle etichette dei moduli */
const addFormEN = (o) => Object.assign(FORM_EN, o);
