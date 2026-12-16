/* Caricatore: carica gli script nell'ordine giusto.
   Niente moduli né build: funziona anche aprendo index.html dal disco.
   I contenuti sono organizzati in days/<anno>/<gruppo>/N.
   I giorni di ogni anno si caricano solo quando apri quell'anno (loadYearDays). */
(() => {
  const YEARS = Array.from({ length: 10 }, (_, i) => 2017 + i),
    /* quanti giorni sono pronti: 25 per gli anni passati, 15 per il 2026 */
    READY = { 2026: 16 },
    daysOf = (y) => READY[y] ?? 25,
    PARTS = ["texts", "solver", "form", "view"],
    group = (n) => {
      const lo = Math.floor((n - 1) / 5) * 5 + 1;
      return `${lo}-${lo + 4}`;
    },
    add = (src, text) => {
      const s = document.createElement("script");
      if (text) s.textContent = text;
      else s.src = "js/" + src + ".js";
      s.async = false; // mantiene l'ordine
      document.body.append(s);
      return s;
    },
    list = [
      /* base: utilità, registro dei giorni, grafici */
      "core/helpers",
      "core/render",
      "core/registry",
      "core/charts",
      ...YEARS.map((year) => `days/${year}/year`),
      /* testi e lingua */
      "i18n/ui",
      "i18n/form-en",
      "i18n/registry",
      "i18n/lang",
      /* moduli guidati e meccaniche dei puzzle */
      "core/forms",
      "kinds/base",
      "kinds/lists",
      "kinds/grids",
      "kinds/others",
      "kinds/graphs",
      /* componenti */
      "components/form/fields",
      "components/form/grid",
      "components/form/groups",
      "components/form/form",
      "components/layout/foot",
      "components/layout/status",
      "components/layout/links",
      "components/layout/nav",
      "components/home/natale",
      "components/home/years",
      "components/day/day",
      "components/layout/locked",
      "components/home/decor",
      "components/home/ornament",
      "components/home/tree",
      "components/effects/sky",
      "components/effects/fx",
      "components/effects/snow",
      "components/effects/music",
      "components/effects/progress",
      "components/effects/bg",
      "components/layout/lang-switch",
      /* navigazione e avvio */
      "core/router",
      "main",
    ],
    loaded = {};
  /* carica i giorni di un anno (una volta sola) e poi chiama done */
  window.loadYearDays = (year, done) => {
    if (loaded[year]) return loaded[year].then(done);
    loaded[year] = new Promise((resolve) => {
      add(null, `LOAD_YEAR = ${year};`);
      Array.from({ length: daysOf(year) }, (_, i) =>
        PARTS.map((p) => `days/${year}/${group(i + 1)}/${i + 1}/${p}`),
      )
        .flat()
        .forEach((f) => add(f));
      const end = add(null, "LOAD_YEAR = null;");
      /* uno script inline non genera "load": uso un ultimo file vuoto */
      add("core/loaded").onload = resolve;
    });
    return loaded[year].then(done);
  };
  list.forEach((f) => add(f));
})();
