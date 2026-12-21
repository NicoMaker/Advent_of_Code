/* Caricatore: legge i dati (data/*.json) e poi gli script, nell'ordine giusto.
   Niente moduli né build: funziona anche aprendo index.html dal disco.
   I testi sono in data/, la logica in js/days/<anno>/<gruppo>/N.
   I giorni di ogni anno si caricano solo quando apri quell'anno (loadYearDays). */
(() => {
  window.AOC_DATA = {};
  /* file di dati comuni a tutta l'app (data/<nome>.json) */
  const DATA = ["years", "ui", "form-en", "config", "icons", "flags", "carols"],
    /* giorni con la logica pronta: "ready" in data/years.json, altrimenti 25 */
    daysOf = (y) => AOC_DATA.years[y].ready ?? 25,
    PARTS = ["solver", "form", "view"],
    group = (n) => {
      const lo = Math.floor((n - 1) / 5) * 5 + 1;
      return `${lo}-${lo + 4}`;
    },
    add = (src, year) => {
      const s = document.createElement("script");
      s.src = src.startsWith("data/") ? src : "js/" + src + ".js";
      if (year) s.dataset.year = year;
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
      /* testi e lingua */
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
  /* un file di dati: il JSON dal server; aprendo dal disco il browser non può
     leggerlo, quindi si usa la copia in data/offline/ */
  const getData = (name) =>
    location.protocol == "file:"
      ? new Promise((resolve, reject) => {
          const s = add(`data/offline/${name}.js`);
          s.onload = resolve;
          s.onerror = reject;
        })
      : fetch(`data/${name}.json`)
          .then((r) => {
            if (!r.ok) throw new Error(`${r.status} ${name}`);
            return r.json();
          })
          .then((json) => (AOC_DATA[name] = json));
  const fail = (error) => {
    console.error(error);
    document.getElementById("app").textContent =
      "Impossibile caricare i dati / Could not load the data. Ricarica la pagina / Reload the page.";
  };

  /* carica i giorni di un anno (una volta sola) e poi chiama done */
  window.loadYearDays = (year, done) => {
    loaded[year] ??= getData(`days/${year}`).then(
      () =>
        new Promise((resolve) => {
          applyDays(year, AOC_DATA[`days/${year}`]);
          Array.from({ length: daysOf(year) }, (_, i) =>
            PARTS.map((p) => `days/${year}/${group(i + 1)}/${i + 1}/${p}`),
          )
            .flat()
            .forEach((f) => add(f, year));
          /* un ultimo file vuoto segnala che i precedenti sono stati eseguiti */
          add("core/loaded").onload = resolve;
        }),
    );
    return loaded[year].then(done, (error) => {
      delete loaded[year];
      fail(error);
    });
  };
  Promise.all(DATA.map(getData)).then(() => list.forEach((f) => add(f)), fail);
})();
