/* Registro dei giorni, stato e animazioni */
/* Ogni anno ha i suoi giorni. I file di un giorno hanno data-year (vedi loader.js) e scrivono
   in quell'anno; tutto il resto legge/scrive nell'anno aperto (YEAR). */
let DATA_YEAR = null;
const ctxYear = () =>
  DATA_YEAR ?? (Number(document.currentScript?.dataset.year) || YEAR);
function byYear(init) {
  const store = {},
    bucket = () => (store[ctxYear()] ??= init());
  return new Proxy(
    {},
    {
      get: (_, k) => bucket()[k],
      set: (_, k, v) => ((bucket()[k] = v), true),
      has: (_, k) => k in bucket(),
      deleteProperty: (_, k) => delete bucket()[k],
    },
  );
}
const D = byYear(() => []);
const YEAR_INFO = AOC_DATA.years;

// esempio o dati correnti di ogni giorno
const DAYTEXT = byYear(() => ({}));

/* testi e file di un giorno (solver, view) aggiungono i suoi pezzi alla stessa voce */
function registerDay(n, def) {
  D[n - 1] = Object.assign(D[n - 1] || {}, def);
}

/* mette nei registri i testi di un anno letti da data/days/<anno>.json */
function applyDays(year, data) {
  DATA_YEAR = year;
  try {
    for (const [n, { en, vis, help, ...def }] of Object.entries(data.days)) {
      registerDay(+n, def);
      DAYEN[n] = en;
      DAYVIS[n] = vis;
      DAYHELP[n] = help;
    }
    addUI(data.ui);
  } finally {
    DATA_YEAR = null;
  }
}

/* stato di un giorno: ready (pronto) · dev (sbloccato ma in sviluppo) · wait (non ancora aperto) */
const dayState = (n) => {
  const at = new Date(YEAR, 11, n);
  const count = YEAR_INFO[YEAR]?.dayCount ?? 25;
  if (n > count) return { at, s: "wait" };
  /* prima della mezzanotte del suo giorno resta chiuso, anche se è già scritto */
  return {
    at,
    s: Date.now() < +at ? "wait" : n <= D.length ? "ready" : "dev",
  };
};

/* quanti giorni di fila sono aperti adesso */
const readyCount = () => {
  let k = 0;
  while (k < D.length && dayState(k + 1).s == "ready") k++;
  return k;
};

const cd = (at) => {
  const s = Math.max(0, Math.floor((at - Date.now()) / 1e3));
  return [
    Math.floor(s / 86400),
    Math.floor((s % 86400) / 3600),
    Math.floor((s % 3600) / 60),
    s % 60,
  ];
};

function every(el, fn) {
  fn();
  clearInterval(el._t);
  el._t = setInterval(() => {
    if (!el.isConnected) clearInterval(el._t);
    else fn();
  }, 1000);
}

/* mostra un risultato con animazione: i numeri "contano" fino al valore */
function pop(el, v) {
  v = String(v);
  clearInterval(el._c);
  el.classList.remove("pop");
  void el.offsetWidth;
  el.classList.add("pop");
  if (
    !/^-?\d{1,9}$/.test(v) ||
    matchMedia("(prefers-reduced-motion:reduce)").matches
  ) {
    el.textContent = v;
    return;
  }
  const to = +v,
    t0 = performance.now();
  el._c = setInterval(() => {
    const k = Math.min(1, (performance.now() - t0) / 600),
      e = 1 - Math.pow(1 - k, 3);
    el.textContent = Math.round(to * e);
    if (k >= 1) {
      clearInterval(el._c);
      el.textContent = v;
    }
  }, 30);
}

/* i dati inseriti restano salvati nel browser (un giorno alla volta) */
const saved = (n) => {
  try {
    return (
      localStorage.getItem(`aoc-data-${YEAR}-${n}`) ??
      (YEAR == DEFAULT_YEAR ? localStorage.getItem("aoc-data-" + n) : null)
    );
  } catch (e) {
    return null;
  }
};
const save = (n, t) => {
  try {
    t == null
      ? localStorage.removeItem(`aoc-data-${YEAR}-${n}`)
      : localStorage.setItem(`aoc-data-${YEAR}-${n}`, t);
  } catch (e) {}
};
