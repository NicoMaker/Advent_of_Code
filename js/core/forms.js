/* Moduli guidati: registro FORMS e aiuti comuni. Il modulo di ogni giorno sta in days/<gruppo>/N/form.js */
/* Moduli facili: ogni giorno ha il suo modulo guidato (nessun formato da conoscere).
   Il modulo scrive il testo "tecnico" nella textarea avanzata e il risultato si aggiorna da solo. */
const FORMS = byYear(() => ({})),
  nums = (s) => s.split(/[ ,]+/).filter(Boolean);
const lines = (t) => (t.trim() ? t.trim().split("\n") : []);
const rowsTxt = (f) => ({
  to: (s) =>
    s.rows
      .map((r) => String(r[0]).trim())
      .filter(Boolean)
      .join("\n"),
  from: (t) => ({ rows: lines(t).map((l) => [l]) }),
  ...f,
});
