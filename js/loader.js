/* Caricatore: carica gli script nell'ordine giusto.
   Niente moduli né build: funziona anche aprendo index.html dal disco.
   I contenuti sono organizzati in days/<anno>/<gruppo>/N. */
(() => {
  const PUZZLE_YEAR = 2026,
    YEARS = Array.from({ length: 10 }, (_, i) => 2017 + i),
    DAYS = 15,
    PARTS = ["texts", "solver", "form", "view"],
    group = (n) => {
      const lo = Math.floor((n - 1) / 5) * 5 + 1;
      return `${lo}-${lo + 4}`;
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
      /* moduli guidati */
      "core/forms",
      /* giorni: una cartella per giorno */
      ...Array.from({ length: DAYS }, (_, i) =>
        PARTS.map(
          (p) => `days/${PUZZLE_YEAR}/${group(i + 1)}/${i + 1}/${p}`,
        ),
      ).flat(),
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
      "components/day/archive-day",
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
    ];
  list.forEach((f) => {
    const s = document.createElement("script");
    s.src = "js/" + f + ".js";
    s.async = false; // mantiene l'ordine
    document.body.append(s);
  });
})();
