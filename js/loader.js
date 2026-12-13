/* Caricatore: carica gli script nell'ordine giusto.
   Niente moduli né build: funziona anche aprendo index.html dal disco.
   Per aggiungere un giorno: crea la cartella days/dayNN (texts, solver, form, view) e alza DAYS. */
(() => {
  const DAYS = 13,
    PARTS = ["texts", "solver", "form", "view"],
    pad = (n) => String(n).padStart(2, "0"),
    list = [
      /* base: utilità, registro dei giorni, grafici */
      "core/helpers",
      "core/render",
      "core/registry",
      "core/charts",
      /* testi e lingua */
      "i18n/ui",
      "i18n/form-en",
      "i18n/registry",
      "i18n/lang",
      /* moduli guidati */
      "core/forms",
      /* giorni: una cartella per giorno */
      ...Array.from({ length: DAYS }, (_, i) =>
        PARTS.map((p) => `days/day${pad(i + 1)}/${p}`),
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
    ];
  list.forEach((f) => {
    const s = document.createElement("script");
    s.src = "js/" + f + ".js";
    s.async = false; // mantiene l'ordine
    document.body.append(s);
  });
})();
