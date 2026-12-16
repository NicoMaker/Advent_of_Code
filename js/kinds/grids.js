/* Meccaniche con mappe a caselle */
(() => {
  const ico = (p, d) => p.ico || d;
  const N4 = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];
  const hmap = (s) => digitMap(s).map((r) => [...r].map(Number));
  const rowsOf = (s) => L(s).filter(Boolean);
  const dHint =
    "✍️ Scrivi un numero (0–9) in ogni casella: dopo la cifra passi alla successiva. Frecce ← ↑ → ↓ per muoverti, oppure tocca una casella per cambiare cifra. Più sotto puoi anche incollare tutta la mappa.";
  const dWrite =
    "✍️ Scrivi o incolla la mappa: una riga di cifre per ogni riga (es. 2199943210)";
  const dEN = {
    [dHint]:
      "✍️ Type a number (0–9) in each cell: after each digit you move to the next one. Arrow keys ← ↑ → ↓ to move around, or tap a cell to change its digit. You can also paste the whole map below.",
    [dWrite]:
      "✍️ Type or paste the map: one row of digits for each row (e.g. 2199943210)",
  };
  const digitGrid = (def) =>
    fGrid({ vals: "0123456789", def, hint: dHint, write: dWrite });

  /* ---- punti bassi e bacini ---- */
  const basinRun = (g) => {
    const H = g.length,
      W = g[0].length,
      at = (x, y) => (g[y] && g[y][x] !== undefined ? g[y][x] : 10),
      low = new Set();
    g.forEach((r, y) =>
      r.forEach(
        (h, x) =>
          N4.every(([a, b]) => at(x + a, y + b) > h) && low.add(x + "," + y),
      ),
    );
    const seen = new Set(),
      sizes = [];
    g.forEach((r, y) =>
      r.forEach((h, x) => {
        if (h == 9 || seen.has(x + "," + y)) return;
        let n = 0;
        const st = [[x, y]];
        seen.add(x + "," + y);
        while (st.length) {
          const [a, b] = st.pop();
          n++;
          N4.forEach(([dx, dy]) => {
            const k = a + dx + "," + (b + dy);
            if (at(a + dx, b + dy) < 9 && !seen.has(k))
              (seen.add(k), st.push([a + dx, b + dy]));
          });
        }
        sizes.push(n);
      }),
    );
    sizes.sort((a, b) => b - a);
    return { low, sizes, H, W };
  };
  defKind("basins", {
    def: {},
    ex: [
      "2199943210\n3987894921\n9856789892\n8767896789\n9899965678",
      "1234\n2993\n1239",
    ],
    rules: () => ({
      it: "Mappa di altezze (0–9). Un <i>punto basso</i> è più basso di tutti i vicini (su, giù, sinistra, destra). <b>P1:</b> somma (altezza + 1) di tutti i punti bassi. <b>P2:</b> un <i>bacino</i> è un gruppo di caselle collegate senza i 9: moltiplica le dimensioni dei tre bacini più grandi.",
      en: "A map of heights (0–9). A <i>low point</i> is lower than all its neighbours (up, down, left, right). <b>P1:</b> add (height + 1) for every low point. <b>P2:</b> a <i>basin</i> is a group of connected cells without the 9s: multiply the sizes of the three largest basins.",
    }),
    vis: {
      it: "I riquadri evidenziati sono i punti bassi; l'istogramma mostra le dimensioni dei bacini.",
      en: "Highlighted cells are low points; the histogram shows basin sizes.",
    },
    help: [
      "Scrivi una cifra (0–9) in ogni casella della mappa.",
      "Type a digit (0–9) in each map cell.",
      "Rischio totale dei punti bassi",
      "Total risk of low points",
      "Prodotto dei 3 bacini maggiori",
      "Product of the 3 largest basins",
    ],
    ui: {
      it: { k_basins: "Dimensione dei bacini (dal più grande)" },
      en: { k_basins: "Basin sizes (largest first)" },
    },
    fen: dEN,
    f: (s) => {
      const g = hmap(s),
        b = basinRun(g);
      let r = 0;
      b.low.forEach((k) => {
        const [x, y] = k.split(",").map(Number);
        r += g[y][x] + 1;
      });
      return [r, b.sizes.slice(0, 3).reduce((a, v) => a * v, 1)];
    },
    v: (s) => {
      const b = basinRun(hmap(s));
      return (
        grid(digitMap(s), (c, x, y) => [
          c,
          b.low.has(x + "," + y) ? "hot" : "",
          `background:${hsl(150, 12 + c * 5)}`,
        ]) +
        `<p class="note">${tr("k_basins")}</p>` +
        barChart(
          b.sizes
            .slice(0, 8)
            .map((v, i) => ({
              label: "#" + (i + 1),
              value: v,
              color: i < 3 ? "#ffd166" : "#2a9d8f",
            })),
        )
      );
    },
    form: (p) => digitGrid(p.def || ["2199", "3987", "9856"]),
  });

  /* ---- alberi visibili ---- */
  const treeRun = (g) => {
    const H = g.length,
      W = g[0].length;
    let vis = 0,
      best = 0;
    const seen = [];
    g.forEach((r, y) =>
      r.forEach((h, x) => {
        let ok = false,
          sc = 1;
        N4.forEach(([dx, dy]) => {
          let a = x + dx,
            b = y + dy,
            n = 0,
            hid = false;
          while (a >= 0 && b >= 0 && a < W && b < H) {
            n++;
            if (g[b][a] >= h) {
              hid = true;
              break;
            }
            a += dx;
            b += dy;
          }
          if (!hid) ok = true;
          sc *= n;
        });
        if (ok) (vis++, seen.push(x + "," + y));
        best = Math.max(best, sc);
      }),
    );
    return { vis, best, seen: new Set(seen) };
  };
  defKind("trees", {
    def: {},
    ex: ["30373\n25512\n65332\n33549\n35390", "1231\n3042\n2112"],
    rules: () => ({
      it: "Mappa di altezze (0–9). Un albero è <i>visibile</i> se, da almeno un lato, tutti gli alberi fino al bordo sono più bassi. <b>P1:</b> quanti alberi sono visibili. <b>P2:</b> il <i>punteggio panoramico</i> di un albero è il prodotto dei suoi quattro campi visivi (si ferma al primo albero uguale o più alto): trova il massimo.",
      en: "A map of heights (0–9). A tree is <i>visible</i> if, from at least one side, every tree up to the edge is shorter. <b>P1:</b> how many trees are visible. <b>P2:</b> a tree's <i>scenic score</i> is the product of its four viewing distances (stopping at the first tree of equal or greater height): find the maximum.",
    }),
    vis: {
      it: "Le caselle luminose sono alberi visibili dall'esterno.",
      en: "Glowing cells are trees visible from outside.",
    },
    help: [
      "Scrivi l'altezza (0–9) di ogni albero.",
      "Type the height (0–9) of each tree.",
      "Alberi visibili",
      "Visible trees",
      "Miglior punteggio panoramico",
      "Best scenic score",
    ],
    ui: {
      it: { k_trees: "✨ visibile dall'esterno" },
      en: { k_trees: "✨ visible from outside" },
    },
    fen: dEN,
    f: (s) => {
      const r = treeRun(hmap(s));
      return [r.vis, r.best];
    },
    v: (s) => {
      const r = treeRun(hmap(s));
      return (
        grid(digitMap(s), (c, x, y) => [
          c,
          r.seen.has(x + "," + y) ? "hot" : "",
          `background:${hsl(150, 12 + c * 5)}`,
        ]) + `<p class="note">${tr("k_trees")}</p>`
      );
    },
    form: (p) => digitGrid(p.def || ["3037", "2551", "6533"]),
  });

  /* ---- gioco della vita ---- */
  const lifeRun = (rows, steps, stuck) => {
    let g = rows.map((r) => [...r].map((c) => c == "#"));
    const H = g.length,
      W = g[0].length,
      fix = () =>
        stuck &&
        [
          [0, 0],
          [0, W - 1],
          [H - 1, 0],
          [H - 1, W - 1],
        ].forEach(([y, x]) => (g[y][x] = true)),
      cnt = [];
    fix();
    cnt.push(g.flat().filter(Boolean).length);
    for (let t = 0; t < steps; t++) {
      g = g.map((r, y) =>
        r.map((on, x) => {
          let n = 0;
          for (let a = -1; a <= 1; a++)
            for (let b = -1; b <= 1; b++)
              if ((a || b) && g[y + a]?.[x + b]) n++;
          return on ? n == 2 || n == 3 : n == 3;
        }),
      );
      fix();
      cnt.push(g.flat().filter(Boolean).length);
    }
    return { g, cnt };
  };
  defKind("life", {
    def: { s1: 4, s2: 5 },
    ex: [".#.#.#\n...##.\n#....#\n..#...\n#.#..#\n####.."],
    rules: (p) => ({
      it: `Le luci di una griglia si accendono e spengono insieme. Una luce accesa resta accesa con 2 o 3 vicine accese (8 direzioni); una spenta si accende con esattamente 3. <b>P1:</b> luci accese dopo ${p.s1} passi. <b>P2:</b> dopo ${p.s2} passi, con i quattro angoli sempre accesi.`,
      en: `The lights of a grid switch on and off together. A lit light stays lit with 2 or 3 lit neighbours (8 directions); an unlit one lights up with exactly 3. <b>P1:</b> lights on after ${p.s1} steps. <b>P2:</b> after ${p.s2} steps, with the four corners always lit.`,
    }),
    vis: {
      it: "La mappa è lo stato dopo i passi della Parte 1; la curva conta le luci accese passo dopo passo.",
      en: "The map is the state after the Part 1 steps; the curve counts lit lights step by step.",
    },
    help: [
      "Tocca le caselle per accendere o spegnere le luci.",
      "Tap cells to switch lights on or off.",
      "Luci accese",
      "Lights on",
      "Luci accese (angoli fissi)",
      "Lights on (fixed corners)",
    ],
    ui: {
      it: {
        k_life: "Luci accese a ogni passo",
        k_l1: "Normale",
        k_l2: "Angoli accesi",
        axGen: "passo",
      },
      en: {
        k_life: "Lit lights at each step",
        k_l1: "Normal",
        k_l2: "Corners on",
        axGen: "step",
      },
    },
    fen: {
      "Tocca una casella per accendere o spegnere la luce 💡, oppure scrivi la mappa (. = spenta, # = accesa).":
        "Tap a cell to switch the light 💡 on or off, or type the map (. = off, # = on).",
      "✍️ Scrivi o incolla la mappa: . = spenta, # = accesa":
        "✍️ Type or paste the map: . = off, # = on",
    },
    f: (s, p) => {
      const r = rowsOf(s);
      return [lifeRun(r, p.s1, 0).cnt[p.s1], lifeRun(r, p.s2, 1).cnt[p.s2]];
    },
    v: (s, p) => {
      const r = rowsOf(s),
        a = lifeRun(r, p.s1, 0);
      return (
        grid(
          a.g.map((x) => x.map((v) => (v ? "#" : ".")).join("")),
          (c) => [c == "#" ? "💡" : "", c == "#" ? "hot" : ""],
        ) +
        `<p class="note">${tr("k_life")}</p>` +
        trend(
          "k_life",
          [
            {
              name: tr("k_l1"),
              pts: lifeRun(r, p.s2, 0).cnt,
              color: "#ffd166",
            },
            {
              name: tr("k_l2"),
              pts: lifeRun(r, p.s2, 1).cnt,
              color: "#9be7ff",
              dash: 1,
            },
          ],
          { xt: tr("axGen") },
        )
      );
    },
    form: (p) =>
      fGrid({
        vals: ".#",
        show: { ".": "", "#": "💡" },
        icons: ico(p, ["💡", "🔆", "⭐"]),
        def: ["..#.", "#...", ".#..", "...#"],
        hint: "Tocca una casella per accendere o spegnere la luce 💡, oppure scrivi la mappa (. = spenta, # = accesa).",
        write: "✍️ Scrivi o incolla la mappa: . = spenta, # = accesa",
      }),
  });

  /* ---- percorso più breve su mappa di altezze ---- */
  const hillRun = (rows, any) => {
    const g = rows.map((r) => [...r]),
      h = (c) => (c == "S" ? 0 : c == "E" ? 9 : +c),
      dist = g.map((r) => r.map(() => -1)),
      q = [];
    let end = null;
    g.forEach((r, y) =>
      r.forEach((c, x) => {
        if (c == "E") end = [x, y];
        if (c == "S" || (any && c == "0")) (q.push([x, y]), (dist[y][x] = 0));
      }),
    );
    if (!end || !q.length) return { d: null, dist };
    for (let i = 0; i < q.length; i++) {
      const [x, y] = q[i];
      N4.forEach(([a, b]) => {
        const c = g[y + b]?.[x + a];
        if (c !== undefined && dist[y + b][x + a] < 0 && h(c) <= h(g[y][x]) + 1)
          ((dist[y + b][x + a] = dist[y][x] + 1), q.push([x + a, y + b]));
      });
    }
    return { d: dist[end[1]][end[0]] >= 0 ? dist[end[1]][end[0]] : null, dist };
  };
  defKind("hill", {
    def: {},
    ex: ["S1234\n00005\nE8765", "S12\n543\n678\n99E"],
    rules: () => ({
      it: "Mappa di altezze 0–9 con partenza <code>S</code> (altezza 0) e arrivo <code>E</code> (altezza 9). A ogni passo vai in una casella vicina al massimo 1 più in alto (scendere è libero). <b>P1:</b> passi minimi da S a E. <b>P2:</b> passi minimi partendo da una qualsiasi casella di altezza 0.",
      en: "A height map 0–9 with start <code>S</code> (height 0) and end <code>E</code> (height 9). Each step goes to a neighbouring cell at most 1 higher (going down is free). <b>P1:</b> fewest steps from S to E. <b>P2:</b> fewest steps starting from any height-0 cell.",
    }),
    vis: {
      it: "Le caselle più chiare sono più alte; il numero in ogni casella è la distanza da S.",
      en: "Lighter cells are higher; the number in each cell is the distance from S.",
    },
    help: [
      "Tocca le caselle per cambiare altezza; usa S per la partenza ed E per l'arrivo.",
      "Tap cells to change height; use S for the start and E for the end.",
      "Passi minimi da S",
      "Fewest steps from S",
      "Passi minimi da quota 0",
      "Fewest steps from height 0",
    ],
    ui: {
      it: { k_hill: "Distanza da S (— = irraggiungibile)" },
      en: { k_hill: "Distance from S (— = unreachable)" },
    },
    fen: {
      "Tocca una casella per cambiare altezza (S = partenza, E = arrivo).":
        "Tap a cell to change height (S = start, E = end).",
      "✍️ Scrivi o incolla la mappa: cifre 0–9, S e E":
        "✍️ Type or paste the map: digits 0–9, S and E",
    },
    f: (s) => {
      const r = rowsOf(s),
        a = hillRun(r, 0).d,
        b = hillRun(r, 1).d;
      return [a ?? "—", b ?? "—"];
    },
    v: (s) => {
      const r = rowsOf(s),
        d = hillRun(r, 0).dist;
      return (
        grid(r, (c, x, y) => [
          c == "S" ? "🛷" : c == "E" ? "🎁" : d[y][x] >= 0 ? d[y][x] : "—",
          c == "E" ? "hot" : "",
          `background:${hsl(150, 12 + (c == "S" ? 0 : c == "E" ? 9 : +c) * 5)}`,
        ]) + `<p class="note">${tr("k_hill")}</p>`
      );
    },
    form: (p) =>
      fGrid({
        vals: "SE0123456789",
        show: { S: "🛷", E: "🎁" },
        def: ["S012", "1234", "0E56"],
        hint: "Tocca una casella per cambiare altezza (S = partenza, E = arrivo).",
        write: "✍️ Scrivi o incolla la mappa: cifre 0–9, S e E",
      }),
  });

  /* ---- cruciverba di lettere ---- */
  const D8 = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
    [1, 1],
    [1, -1],
    [-1, 1],
    [-1, -1],
  ];
  const xmasRun = (g) => {
    let a = 0,
      b = 0;
    const hit = new Set(),
      at = (x, y) => g[y]?.[x];
    g.forEach((r, y) =>
      r.forEach((c, x) => {
        D8.forEach(([dx, dy]) => {
          if ([..."XMAS"].every((ch, i) => at(x + dx * i, y + dy * i) == ch)) {
            a++;
            for (let i = 0; i < 4; i++)
              hit.add(x + dx * i + "," + (y + dy * i));
          }
        });
        if (c == "A") {
          const d1 = [at(x - 1, y - 1), at(x + 1, y + 1)].sort().join(""),
            d2 = [at(x + 1, y - 1), at(x - 1, y + 1)].sort().join("");
          if (d1 == "MS" && d2 == "MS") b++;
        }
      }),
    );
    return { a, b, hit };
  };
  defKind("xmas", {
    def: {},
    ex: [
      "MMMSXXMASM\nMSAMXMSMSA\nAMXSXMAAMM\nMSAMASMSMX\nXMASAMXAMM\nXXAMMXXAMA\nSMSMSASXSS\nSAXAMASAAA\nMAMMMXMMMM\nMXMXAXMASX",
      "XMAS\n.MM.\nSAAS\nM..M",
    ],
    rules: () => ({
      it: "Una griglia di lettere. <b>P1:</b> quante volte compare <code>XMAS</code>, in orizzontale, verticale o diagonale, anche al contrario. <b>P2:</b> quante volte due <code>MAS</code> si incrociano a forma di X (in diagonale, in qualunque verso) con la <code>A</code> al centro.",
      en: "A grid of letters. <b>P1:</b> how many times <code>XMAS</code> appears, horizontally, vertically or diagonally, even backwards. <b>P2:</b> how many times two <code>MAS</code> cross in an X shape (diagonally, either direction) sharing the <code>A</code> in the middle.",
    }),
    vis: {
      it: "Le lettere luminose fanno parte di almeno un XMAS.",
      en: "Glowing letters belong to at least one XMAS.",
    },
    help: [
      "Scrivi o incolla la griglia di lettere (X, M, A, S).",
      "Type or paste the letter grid (X, M, A, S).",
      "Quanti XMAS",
      "How many XMAS",
      "Quante X di MAS",
      "How many X-shaped MAS",
    ],
    ui: {
      it: { k_xmas: "✨ lettera di un XMAS" },
      en: { k_xmas: "✨ letter of an XMAS" },
    },
    fen: {
      "Tocca una casella per cambiare lettera.":
        "Tap a cell to change the letter.",
      "✍️ Scrivi o incolla la griglia: lettere X, M, A, S e . per il vuoto":
        "✍️ Type or paste the grid: letters X, M, A, S and . for empty",
    },
    f: (s) => {
      const r = xmasRun(rowsOf(s).map((x) => [...x]));
      return [r.a, r.b];
    },
    v: (s) => {
      const r = xmasRun(rowsOf(s).map((x) => [...x]));
      return (
        grid(rowsOf(s), (c, x, y) => [
          c == "." ? "" : c,
          r.hit.has(x + "," + y) ? "hot" : "",
        ]) + `<p class="note">${tr("k_xmas")}</p>`
      );
    },
    form: (p) =>
      fGrid({
        vals: ".XMAS",
        show: { ".": "" },
        def: ["XMAS", ".MM.", "SAAS"],
        hint: "Tocca una casella per cambiare lettera.",
        write:
          "✍️ Scrivi o incolla la griglia: lettere X, M, A, S e . per il vuoto",
      }),
  });

  /* ---- regioni connesse ---- */
  const regionRun = (rows) => {
    const g = rows.map((r) => [...r]),
      id = g.map((r) => r.map(() => -1));
    let n = 0,
      used = 0;
    const sizes = [];
    g.forEach((r, y) =>
      r.forEach((c, x) => {
        if (c != "#") return;
        used++;
        if (id[y][x] >= 0) return;
        let k = 0;
        const st = [[x, y]];
        id[y][x] = n;
        while (st.length) {
          const [a, b] = st.pop();
          k++;
          N4.forEach(([dx, dy]) => {
            if (g[b + dy]?.[a + dx] == "#" && id[b + dy][a + dx] < 0)
              ((id[b + dy][a + dx] = n), st.push([a + dx, b + dy]));
          });
        }
        sizes.push(k);
        n++;
      }),
    );
    return { used, n, id, sizes };
  };
  defKind("regions", {
    def: {},
    ex: ["##.##\n#..#.\n..#..\n#.###", "#.#\n###\n..."],
    rules: () => ({
      it: "Una mappa con caselle piene (<code>#</code>) e vuote. <b>P1:</b> quante caselle sono piene. <b>P2:</b> quante <i>regioni</i> ci sono, cioè gruppi di caselle piene collegate in su, giù, sinistra o destra.",
      en: "A map with filled (<code>#</code>) and empty cells. <b>P1:</b> how many cells are filled. <b>P2:</b> how many <i>regions</i> there are, meaning groups of filled cells connected up, down, left or right.",
    }),
    vis: {
      it: "Ogni regione ha un colore diverso; le barre sono le dimensioni delle regioni.",
      en: "Each region has a different colour; bars are region sizes.",
    },
    help: [
      "Tocca le caselle per riempirle o svuotarle.",
      "Tap cells to fill or empty them.",
      "Caselle piene",
      "Filled cells",
      "Regioni",
      "Regions",
    ],
    ui: {
      it: { k_regions: "Dimensione di ogni regione" },
      en: { k_regions: "Size of each region" },
    },
    fen: {
      "Tocca una casella per riempirla o svuotarla.":
        "Tap a cell to fill or empty it.",
      "✍️ Scrivi o incolla la mappa: . = vuota, # = piena":
        "✍️ Type or paste the map: . = empty, # = filled",
    },
    f: (s) => {
      const r = regionRun(rowsOf(s));
      return [r.used, r.n];
    },
    v: (s) => {
      const r = regionRun(rowsOf(s));
      return (
        grid(rowsOf(s), (c, x, y) => [
          c == "#" ? "" : "",
          "",
          r.id[y][x] >= 0
            ? `background:hsl(${(r.id[y][x] * 47) % 360} 55% 48%)`
            : "",
        ]) +
        `<p class="note">${tr("k_regions")}</p>` +
        barChart(
          r.sizes
            .slice(0, 10)
            .map((v, i) => ({ label: "#" + (i + 1), value: v })),
        )
      );
    },
    form: (p) =>
      fGrid({
        vals: ".#",
        show: { ".": "", "#": p.ico?.[0] || "🧱" },
        icons: ico(p, ["🧱", "🏠", "🎁"]),
        def: ["#.#.", "##..", "..##", "#..#"],
        hint: "Tocca una casella per riempirla o svuotarla.",
        write: "✍️ Scrivi o incolla la mappa: . = vuota, # = piena",
      }),
  });

  /* ---- sentieri ---- */
  const trailRun = (g) => {
    const H = g.length,
      W = g[0].length;
    let score = 0,
      rating = 0;
    const heads = new Set(),
      memo = new Map(),
      walk = (x, y) => {
        const k = x + "," + y;
        if (memo.has(k)) return memo.get(k);
        let r;
        if (g[y][x] == 9) r = { ends: new Set([k]), n: 1 };
        else {
          r = { ends: new Set(), n: 0 };
          N4.forEach(([a, b]) => {
            if (g[y + b]?.[x + a] == g[y][x] + 1) {
              const q = walk(x + a, y + b);
              q.ends.forEach((e) => r.ends.add(e));
              r.n += q.n;
            }
          });
        }
        memo.set(k, r);
        return r;
      };
    g.forEach((r, y) =>
      r.forEach((h, x) => {
        if (h) return;
        const q = walk(x, y);
        score += q.ends.size;
        rating += q.n;
        heads.add(x + "," + y);
      }),
    );
    return { score, rating, heads, H, W };
  };
  defKind("trail", {
    def: {},
    ex: [
      "0123\n1234\n8765\n9876",
      "89010123\n78121874\n87430965\n96549874\n45678903\n32019012\n01329801\n10456732",
    ],
    rules: () => ({
      it: "Mappa di altezze (0–9). Un <i>sentiero</i> parte da una casella 0 e sale di 1 a ogni passo (su, giù, sinistra, destra) fino a un 9. <b>P1:</b> il <i>punteggio</i> di una partenza è quanti 9 diversi raggiunge: somma i punteggi. <b>P2:</b> la <i>valutazione</i> è quanti sentieri distinti partono da lì: somma le valutazioni.",
      en: "A height map (0–9). A <i>trail</i> starts at a 0 and rises by 1 at each step (up, down, left, right) up to a 9. <b>P1:</b> a trailhead's <i>score</i> is how many different 9s it reaches: add up the scores. <b>P2:</b> its <i>rating</i> is how many distinct trails start there: add up the ratings.",
    }),
    vis: {
      it: "Le caselle luminose sono le partenze (altezza 0).",
      en: "Glowing cells are the trailheads (height 0).",
    },
    help: [
      "Scrivi una cifra (0–9) in ogni casella.",
      "Type a digit (0–9) in each cell.",
      "Somma dei punteggi",
      "Sum of scores",
      "Somma delle valutazioni",
      "Sum of ratings",
    ],
    ui: {
      it: { k_trail: "✨ partenza del sentiero" },
      en: { k_trail: "✨ trailhead" },
    },
    fen: dEN,
    f: (s) => {
      const r = trailRun(hmap(s));
      return [r.score, r.rating];
    },
    v: (s) => {
      const r = trailRun(hmap(s));
      return (
        grid(digitMap(s), (c, x, y) => [
          c,
          r.heads.has(x + "," + y) ? "hot" : "",
          `background:${hsl(150, 12 + c * 5)}`,
        ]) + `<p class="note">${tr("k_trail")}</p>`
      );
    },
    form: (p) => digitGrid(p.def || ["0123", "1234", "8765", "9876"]),
  });

  /* ---- guardia che gira a destra ---- */
  const guardRun = (g, extra) => {
    const H = g.length,
      W = g[0].length;
    let sx = 0,
      sy = 0;
    g.forEach((r, y) => r.forEach((c, x) => c == "^" && ((sx = x), (sy = y))));
    const run = (ox, oy) => {
      let x = sx,
        y = sy,
        d = 0;
      const seen = new Set(),
        cells = new Set();
      for (;;) {
        const k = x + "," + y + "," + d;
        if (seen.has(k)) return { loop: true, cells };
        seen.add(k);
        cells.add(x + "," + y);
        const [dx, dy] = [
            [0, -1],
            [1, 0],
            [0, 1],
            [-1, 0],
          ][d],
          nx = x + dx,
          ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= W || ny >= H)
          return { loop: false, cells };
        if (g[ny][nx] == "#" || (nx == ox && ny == oy)) d = (d + 1) % 4;
        else ((x = nx), (y = ny));
      }
    };
    const base = run(-1, -1);
    let loops = 0;
    if (extra)
      base.cells.forEach((k) => {
        const [x, y] = k.split(",").map(Number);
        if ((x != sx || y != sy) && run(x, y).loop) loops++;
      });
    return { visited: base.cells, loops };
  };
  defKind("guard", {
    def: {},
    ex: [
      "....#.....\n.........#\n..........\n..#.......\n.......#..\n..........\n.#..^.....\n........#.\n#.........\n......#...",
      "..#.\n...#\n.^..\n#...",
    ],
    rules: () => ({
      it: "Il guardiano parte da <code>^</code> verso l'alto: se davanti c'è un ostacolo <code>#</code> gira a destra, altrimenti avanza, finché esce dalla mappa. <b>P1:</b> quante caselle distinte visita. <b>P2:</b> in quante di quelle caselle (esclusa la partenza) un nuovo ostacolo lo farebbe girare in tondo per sempre.",
      en: "The guard starts at <code>^</code> facing up: if an obstacle <code>#</code> is ahead they turn right, otherwise they step forward, until leaving the map. <b>P1:</b> how many distinct cells they visit. <b>P2:</b> in how many of those cells (excluding the start) a new obstacle would make them walk in circles forever.",
    }),
    vis: {
      it: "Le caselle luminose sono quelle visitate dal guardiano.",
      en: "Glowing cells are the ones the guard visits.",
    },
    help: [
      "Disegna la mappa: # ostacolo, ^ guardiano, . vuoto.",
      "Draw the map: # obstacle, ^ guard, . empty.",
      "Caselle visitate",
      "Cells visited",
      "Ostacoli che creano un giro",
      "Obstacles that create a loop",
    ],
    ui: {
      it: { k_guard: "✨ casella visitata" },
      en: { k_guard: "✨ visited cell" },
    },
    fen: {
      "Tocca una casella per cambiare: # ostacolo, ^ guardiano.":
        "Tap a cell to change it: # obstacle, ^ guard.",
      "✍️ Scrivi o incolla la mappa: . vuoto, # ostacolo, ^ guardiano":
        "✍️ Type or paste the map: . empty, # obstacle, ^ guard",
    },
    f: (s) => {
      const r = guardRun(
        rowsOf(s).map((x) => [...x]),
        1,
      );
      return [r.visited.size, r.loops];
    },
    v: (s) => {
      const r = guardRun(
        rowsOf(s).map((x) => [...x]),
        0,
      );
      return (
        grid(rowsOf(s), (c, x, y) => [
          c == "#" ? "🪨" : c == "^" ? "💂" : "",
          r.visited.has(x + "," + y) ? "hot" : "",
        ]) + `<p class="note">${tr("k_guard")}</p>`
      );
    },
    form: (p) =>
      fGrid({
        vals: ".#^",
        show: { ".": "", "#": "🪨", "^": "💂" },
        def: ["..#.", "...#", ".^..", "#..."],
        hint: "Tocca una casella per cambiare: # ostacolo, ^ guardiano.",
        write: "✍️ Scrivi o incolla la mappa: . vuoto, # ostacolo, ^ guardiano",
      }),
  });
})();
