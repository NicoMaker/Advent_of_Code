/* Meccaniche con intervalli, gruppi, percorsi e punti */
(() => {
  const ico = (p, d) => p.ico || d;
  const tag = (p, d) => (i) => (p.tg || d) + " " + (i + 1);

  defKind("intervals", {
    def: {},
    ex: ["3 5\n10 14\n16 20\n12 18", "1 4\n3 6\n8 9"],
    rules: () => ({
      it: "Ogni riga è un intervallo di numeri interi, estremi compresi (inizio e fine). <b>P1:</b> quanti numeri interi diversi sono coperti da almeno un intervallo. <b>P2:</b> quanti intervalli si sovrappongono al massimo nello stesso punto.",
      en: "Each row is a range of whole numbers, ends included (start and end). <b>P1:</b> how many different whole numbers are covered by at least one range. <b>P2:</b> the largest number of ranges overlapping at the same point.",
    }),
    vis: {
      it: "Ogni barra è un intervallo; la linea sotto conta quanti intervalli coprono ogni punto.",
      en: "Each bar is a range; the line below counts how many ranges cover each point.",
    },
    help: [
      "Una riga per intervallo: dove inizia e dove finisce.",
      "One row per range: where it starts and ends.",
      "Numeri coperti",
      "Numbers covered",
      "Massima sovrapposizione",
      "Maximum overlap",
    ],
    ui: {
      it: {
        k_int: "Intervalli che coprono ogni punto",
        k_ic: "Sovrapposti",
        axPt: "punto",
      },
      en: {
        k_int: "Ranges covering each point",
        k_ic: "Overlapping",
        axPt: "point",
      },
    },
    fen: {
      "+ Aggiungi un intervallo": "+ Add a range",
      Inizio: "Start",
      Fine: "End",
    },
    f: (s) => {
      const r = intRows(s),
        pts = covers(r);
      return [
        pts.filter((x) => x[1] > 0).length,
        Math.max(0, ...pts.map((x) => x[1])),
      ];
    },
    v: (s) => {
      const r = intRows(s);
      return trend(
        "k_int",
        [{ name: tr("k_ic"), pts: covers(r), color: "#ffd166" }],
        { xt: tr("axPt") },
      );
    },
    form: (p) =>
      fRows({
        add: "+ Aggiungi un intervallo",
        tag: tag(p, "🕒"),
        cols: [
          { t: "num", l: "Inizio", d: "", icons: ico(p, ["🕒", "🚩", "▶️"]) },
          { t: "num", l: "Fine", d: "", icons: ["🏁", "⏹️"] },
        ],
      }),
  });
  function intRows(s) {
    return rowsInts(s).map(([a, b]) => (a <= b ? [a, b] : [b, a]));
  }
  function covers(r) {
    if (!r.length) return [];
    const lo = Math.min(...r.map((x) => x[0])),
      hi = Math.max(...r.map((x) => x[1])),
      out = [];
    if (hi - lo > 5000) throw 0;
    for (let x = lo; x <= hi; x++)
      out.push([x, r.filter(([a, b]) => a <= x && x <= b).length]);
    return out;
  }

  const groups = (rows) => {
    const par = new Map(),
      find = (x) => {
        if (!par.has(x)) par.set(x, x);
        while (par.get(x) != x)
          (par.set(x, par.get(par.get(x))), (x = par.get(x)));
        return x;
      };
    rows
      .filter((r) => r.length > 1)
      .forEach(([a, b]) => par.set(find(a), find(b)));
    const m = new Map();
    [...par.keys()].forEach((k) => m.set(find(k), (m.get(find(k)) || 0) + 1));
    return {
      find,
      sizes: [...m.values()].sort((a, b) => b - a),
      nodes: [...par.keys()],
    };
  };
  defKind("components", {
    def: {},
    ex: ["0 2\n1 1\n2 3\n3 4\n5 6\n6 7", "1 2\n2 3\n4 5\n6 6"],
    rules: () => ({
      it: "Ogni riga collega due numeri (due stanze, due lampade, due paesi). I collegamenti funzionano nei due sensi. <b>P1:</b> quanti numeri sono collegati (direttamente o no) al numero più basso. <b>P2:</b> in quanti gruppi separati si dividono tutti i numeri.",
      en: "Each row links two numbers (two rooms, two lamps, two towns). Links work both ways. <b>P1:</b> how many numbers are linked (directly or not) to the lowest number. <b>P2:</b> into how many separate groups all the numbers split.",
    }),
    vis: {
      it: "Ogni barra è la dimensione di un gruppo collegato; il primo (in giallo) contiene il numero più basso.",
      en: "Each bar is the size of a linked group; the first (yellow) contains the lowest number.",
    },
    help: [
      "Una riga per collegamento: i due numeri collegati.",
      "One row per link: the two linked numbers.",
      "Dimensione del gruppo del numero più basso",
      "Size of the lowest number's group",
      "Numero di gruppi",
      "Number of groups",
    ],
    ui: {
      it: { k_comp: "Dimensione dei gruppi" },
      en: { k_comp: "Group sizes" },
    },
    fen: { "+ Aggiungi un collegamento": "+ Add a link", Da: "From", A: "To" },
    f: (s) => {
      const r = rowsInts(s),
        g = groups(r),
        lo = Math.min(...g.nodes),
        root = g.find(lo);
      return [g.nodes.filter((n) => g.find(n) == root).length, g.sizes.length];
    },
    v: (s) =>
      barChart(
        groups(rowsInts(s))
          .sizes.slice(0, 10)
          .map((v, i) => ({
            label: "#" + (i + 1),
            value: v,
            color: i == 0 ? "#ffd166" : "#2a9d8f",
          })),
      ) + `<p class="note">${tr("k_comp")}</p>`,
    form: (p) =>
      fRows({
        add: "+ Aggiungi un collegamento",
        tag: tag(p, "🔌"),
        cols: [
          { t: "num", l: "Da", d: "", icons: ico(p, ["🔌", "💡", "🔗"]) },
          { t: "num", l: "A", d: "", icons: ["🔌", "💡"] },
        ],
      }),
  });

  const mstRun = (pts, k) => {
    if (pts.length > 400) throw 0;
    const par = pts.map((_, i) => i),
      find = (x) => (par[x] == x ? x : (par[x] = find(par[x]))),
      E = [];
    for (let i = 0; i < pts.length; i++)
      for (let j = i + 1; j < pts.length; j++)
        E.push([
          (pts[i][0] - pts[j][0]) ** 2 + (pts[i][1] - pts[j][1]) ** 2,
          i,
          j,
        ]);
    E.sort((a, b) => a[0] - b[0]);
    let used = [],
      last = null,
      comps = pts.length,
      p1 = null;
    E.forEach(([d, i, j], n) => {
      const a = find(i),
        b = find(j);
      if (a != b) {
        par[a] = b;
        comps--;
        used.push([i, j]);
        if (comps == 1) last = [i, j];
      }
      if (n + 1 == k) {
        const m = new Map();
        pts.forEach((_, q) => m.set(find(q), (m.get(find(q)) || 0) + 1));
        p1 = [...m.values()]
          .sort((x, y) => y - x)
          .slice(0, 3)
          .reduce((x, y) => x * y, 1);
      }
    });
    if (p1 === null) {
      const m = new Map();
      pts.forEach((_, q) => m.set(find(q), (m.get(find(q)) || 0) + 1));
      p1 = [...m.values()]
        .sort((x, y) => y - x)
        .slice(0, 3)
        .reduce((x, y) => x * y, 1);
    }
    return { p1, p2: last ? pts[last[0]][0] * pts[last[1]][0] : "—", used };
  };
  defKind("mst", {
    def: { k: 5 },
    ex: ["1 1\n2 1\n8 7\n9 8\n5 5\n20 3\n21 4", "0 0\n3 0\n0 4\n10 10"],
    rules: (p) => ({
      it: `Ogni riga è la posizione (x, y) di una lampadina da collegare con un cavo. Si collegano le coppie dalla più vicina alla più lontana. <b>P1:</b> dopo le prime ${p.k} coppie considerate, moltiplica le dimensioni dei tre gruppi più grandi. <b>P2:</b> continua finché tutte le lampadine formano un gruppo solo: moltiplica le coordinate x delle due lampadine dell'ultimo cavo.`,
      en: `Each row is the position (x, y) of a bulb to link with a cable. Pairs are linked from the closest to the farthest. <b>P1:</b> after the first ${p.k} pairs considered, multiply the sizes of the three largest groups. <b>P2:</b> keep going until all bulbs form a single group: multiply the x coordinates of the two bulbs of the last cable.`,
    }),
    vis: {
      it: "Le linee sono i cavi che servono per collegare tutto (i più corti possibile).",
      en: "Lines are the cables needed to link everything (as short as possible).",
    },
    help: [
      "Una riga per lampadina: coordinate x e y.",
      "One row per bulb: x and y coordinates.",
      "Prodotto dei 3 gruppi maggiori",
      "Product of the 3 largest groups",
      "Prodotto delle x dell'ultimo cavo",
      "Product of the last cable's x values",
    ],
    ui: {
      it: { k_mst: "Cavi che collegano tutte le lampadine" },
      en: { k_mst: "Cables linking all the bulbs" },
    },
    fen: { "+ Aggiungi una lampadina": "+ Add a bulb" },
    f: (s, p) => {
      const pts = rowsInts(s);
      if (pts.length < 2) return ["—", "—"];
      const r = mstRun(pts, p.k);
      return [r.p1, r.p2];
    },
    v: (s, p) => {
      const pts = rowsInts(s),
        r = mstRun(pts, p.k),
        X = pts.map((q) => q[0]),
        Y = pts.map((q) => q[1]),
        a = Math.min(...X) - 1,
        b = Math.min(...Y) - 1,
        w = Math.max(...X) - a + 1,
        h = Math.max(...Y) - b + 1;
      return `<svg class="ch" viewBox="0 0 ${w} ${h}">${r.used.map(([i, j]) => `<line x1="${pts[i][0] - a}" y1="${pts[i][1] - b}" x2="${pts[j][0] - a}" y2="${pts[j][1] - b}" stroke="#ffd166" stroke-width="2" vector-effect="non-scaling-stroke"/>`).join("")}${pts.map((q) => `<circle cx="${q[0] - a}" cy="${q[1] - b}" r="${Math.max(w, h) / 40}" fill="#fff"/>`).join("")}</svg><p class="note">${tr("k_mst")}</p>`;
    },
    form: (p) =>
      fRows({
        add: "+ Aggiungi una lampadina",
        tag: tag(p, "💡"),
        cols: [
          { t: "num", l: "x", d: "", icons: ico(p, ["💡", "🔆", "🪔"]) },
          { t: "num", l: "y", d: "", icons: ["📍"] },
        ],
      }),
  });

  const dialRun = (s, size, start) => {
    let pos = start,
      z1 = 0,
      z2 = 0;
    const path = [[0, pos]];
    L(s)
      .filter(Boolean)
      .forEach((l, i) => {
        const dir = l.trim()[0].toUpperCase() == "L" ? -1 : 1,
          n = Math.abs(+l.trim().slice(1)) || 0;
        const first = (dir > 0 ? (size - pos) % size : pos) || size;
        if (n >= first) z2 += 1 + Math.floor((n - first) / size);
        pos = (((pos + dir * n) % size) + size) % size;
        if (pos == 0) z1++;
        path.push([i + 1, pos]);
      });
    return { z1, z2, path };
  };
  defKind("dial", {
    def: { size: 100, start: 50 },
    ex: [
      "L68\nL30\nR48\nL5\nR60\nL55\nL1\nL99\nR14\nL82",
      "R10\nL60\nR50\nL100",
    ],
    rules: (p) => ({
      it: `Un quadrante ha i numeri da 0 a ${p.size - 1} in cerchio e parte da ${p.start}. Ogni riga lo gira a sinistra (<code>L</code>) o a destra (<code>R</code>) di un certo numero di scatti. <b>P1:</b> quante volte il quadrante si <i>ferma</i> su 0 dopo una rotazione. <b>P2:</b> quante volte passa da 0 in totale, anche durante le rotazioni.`,
      en: `A dial has the numbers 0 to ${p.size - 1} in a circle and starts at ${p.start}. Each row turns it left (<code>L</code>) or right (<code>R</code>) by a number of clicks. <b>P1:</b> how many times the dial <i>stops</i> on 0 after a rotation. <b>P2:</b> how many times it passes 0 in total, even during rotations.`,
    }),
    vis: {
      it: "La linea è la posizione del quadrante dopo ogni rotazione.",
      en: "The line is the dial position after each rotation.",
    },
    help: [
      "Una riga per rotazione: scegli il verso e gli scatti.",
      "One row per rotation: choose the direction and the clicks.",
      "Fermate su 0",
      "Stops on 0",
      "Passaggi da 0",
      "Passes through 0",
    ],
    ui: {
      it: {
        k_dial: "Posizione dopo ogni rotazione",
        k_dpos: "Posizione",
        axRot: "rotazione",
      },
      en: {
        k_dial: "Position after each rotation",
        k_dpos: "Position",
        axRot: "rotation",
      },
    },
    fen: {
      "+ Aggiungi una rotazione": "+ Add a rotation",
      Verso: "Direction",
      Scatti: "Clicks",
      "↺ Sinistra (L)": "↺ Left (L)",
      "↻ Destra (R)": "↻ Right (R)",
    },
    f: (s, p) => {
      const r = dialRun(s, p.size, p.start);
      return [r.z1, r.z2];
    },
    v: (s, p) =>
      trend(
        "k_dial",
        [
          {
            name: tr("k_dpos"),
            pts: dialRun(s, p.size, p.start).path,
            color: "#ffd166",
          },
        ],
        { xt: tr("axRot") },
      ),
    form: (p) =>
      fRows({
        add: "+ Aggiungi una rotazione",
        tag: tag(p, "🔐"),
        sep: "",
        cols: [
          {
            t: "sel",
            l: "Verso",
            o: [
              ["L", "↺ Sinistra (L)"],
              ["R", "↻ Destra (R)"],
            ],
            d: "L",
            icons: ico(p, ["🔐", "🗝️", "🕰️"]),
          },
          { t: "num", l: "Scatti", d: "1", icons: ["🔢"] },
        ],
      }),
  });

  const rectRun = (pts) => {
    if (pts.length > 120) throw 0;
    let a = 0,
      b = 0,
      ba = null,
      bb = null;
    for (let i = 0; i < pts.length; i++)
      for (let j = i + 1; j < pts.length; j++) {
        const [x1, y1] = pts[i],
          [x2, y2] = pts[j],
          lx = Math.min(x1, x2),
          hx = Math.max(x1, x2),
          ly = Math.min(y1, y2),
          hy = Math.max(y1, y2),
          area = (hx - lx + 1) * (hy - ly + 1);
        if (area > a) ((a = area), (ba = [lx, ly, hx, hy]));
        if (
          area > b &&
          !pts.some(([x, y]) => x > lx && x < hx && y > ly && y < hy)
        )
          ((b = area), (bb = [lx, ly, hx, hy]));
      }
    return { a, b, ba, bb };
  };
  defKind("rect", {
    def: {},
    ex: ["7 1\n11 1\n11 7\n9 7\n9 5\n2 5\n2 3\n7 3", "1 1\n5 1\n5 4\n1 4\n3 2"],
    rules: () => ({
      it: "Ogni riga è una piastrella rossa (x, y) sul pavimento. Un tappeto rettangolare ha due piastrelle rosse come angoli opposti e copre anche le caselle di bordo. <b>P1:</b> area massima di un tappeto. <b>P2:</b> area massima di un tappeto che non ha altre piastrelle rosse strettamente al suo interno.",
      en: "Each row is a red tile (x, y) on the floor. A rectangular rug has two red tiles as opposite corners and also covers the edge cells. <b>P1:</b> largest rug area. <b>P2:</b> largest rug area with no other red tile strictly inside it.",
    }),
    vis: {
      it: "Il rettangolo azzurro è il tappeto più grande; quello giallo tratteggiato è il migliore della Parte 2.",
      en: "The blue rectangle is the largest rug; the dashed yellow one is the best of Part 2.",
    },
    help: [
      "Una riga per piastrella: coordinate x e y.",
      "One row per tile: x and y coordinates.",
      "Area massima",
      "Largest area",
      "Area massima senza piastrelle dentro",
      "Largest area with no tiles inside",
    ],
    ui: {
      it: { k_rect: "🔴 piastrelle · 🟦 tappeto P1 · 🟨 tappeto P2" },
      en: { k_rect: "🔴 tiles · 🟦 rug P1 · 🟨 rug P2" },
    },
    fen: { "+ Aggiungi una piastrella": "+ Add a tile" },
    f: (s) => {
      const pts = rowsInts(s);
      if (pts.length < 2) return ["—", "—"];
      const r = rectRun(pts);
      return [r.a, r.b || "—"];
    },
    v: (s) => {
      const pts = rowsInts(s),
        r = rectRun(pts),
        X = pts.map((q) => q[0]),
        Y = pts.map((q) => q[1]),
        a = Math.min(...X) - 1,
        b = Math.min(...Y) - 1,
        w = Math.max(...X) - a + 2,
        h = Math.max(...Y) - b + 2,
        box = (q, c, d) =>
          q
            ? `<rect x="${q[0] - a}" y="${q[1] - b}" width="${q[2] - q[0] + 1}" height="${q[3] - q[1] + 1}" fill="none" stroke="${c}" stroke-width="2" ${d ? 'stroke-dasharray="5 4"' : ""} vector-effect="non-scaling-stroke"/>`
            : "";
      return `<svg class="ch" viewBox="0 0 ${w} ${h}">${box(r.ba, "#9be7ff")}${box(r.bb, "#ffd166", 1)}${pts.map((q) => `<circle cx="${q[0] - a + 0.5}" cy="${q[1] - b + 0.5}" r=".3" fill="#e63946"/>`).join("")}</svg><p class="note">${tr("k_rect")}</p>`;
    },
    form: (p) =>
      fRows({
        add: "+ Aggiungi una piastrella",
        tag: tag(p, "🟥"),
        cols: [
          { t: "num", l: "x", d: "", icons: ico(p, ["🟥", "🎁", "🧩"]) },
          { t: "num", l: "y", d: "", icons: ["📍"] },
        ],
      }),
  });

  const pathRun = (rows) => {
    const g = new Map();
    rows.forEach(([a, b]) => {
      if (!a || !b) return;
      (g.get(a) || g.set(a, []).get(a)).push(b);
      (g.get(b) || g.set(b, []).get(b)).push(a);
    });
    let calls = 0;
    const go = (n, seen, twice) => {
      if (++calls > 2e6) throw 0;
      if (n == "end") return 1;
      let t = 0;
      for (const m of g.get(n) || []) {
        if (m == "start") continue;
        const small = m == m.toLowerCase();
        if (!small) t += go(m, seen, twice);
        else if (!seen.has(m)) t += go(m, new Set(seen).add(m), twice);
        else if (twice && m != "end") t += go(m, seen, false);
      }
      return t;
    };
    return {
      g,
      a: g.has("start") ? go("start", new Set(["start"]), false) : 0,
      b: g.has("start") ? go("start", new Set(["start"]), true) : 0,
    };
  };
  defKind("paths", {
    def: {},
    ex: [
      "start-A\nstart-b\nA-c\nA-b\nb-d\nA-end\nb-end",
      "start-x\nx-end\nstart-Y\nY-end",
    ],
    rules: () => ({
      it: "Una mappa di luoghi collegati (<code>a-b</code>, si va nei due sensi) con un <code>start</code> e un <code>end</code>. I luoghi in minuscolo si possono visitare una volta sola, quelli in MAIUSCOLO quante volte vuoi. <b>P1:</b> quanti percorsi diversi vanno da start a end. <b>P2:</b> come prima, ma un solo luogo in minuscolo (non start/end) può essere visitato due volte.",
      en: "A map of linked places (<code>a-b</code>, travel works both ways) with a <code>start</code> and an <code>end</code>. Lowercase places can be visited only once, UPPERCASE ones as often as you like. <b>P1:</b> how many different paths go from start to end. <b>P2:</b> as before, but a single lowercase place (not start/end) may be visited twice.",
    }),
    vis: {
      it: "Ogni barra è il numero di collegamenti di un luogo.",
      en: "Each bar is the number of links of a place.",
    },
    help: [
      "Una riga per strada: i nomi dei due luoghi collegati.",
      "One row per road: the names of the two linked places.",
      "Percorsi diversi",
      "Different paths",
      "Percorsi con una visita doppia",
      "Paths with one double visit",
    ],
    ui: {
      it: { k_paths: "Collegamenti di ogni luogo" },
      en: { k_paths: "Links of each place" },
    },
    fen: {
      "+ Aggiungi una strada": "+ Add a road",
      "Luogo 1": "Place 1",
      "Luogo 2": "Place 2",
    },
    f: (s) => {
      const r = pathRun(
        L(s)
          .filter(Boolean)
          .map((l) => l.trim().split("-")),
      );
      return [r.a, r.b];
    },
    v: (s) =>
      barChart(
        [
          ...pathRun(
            L(s)
              .filter(Boolean)
              .map((l) => l.trim().split("-")),
          ).g,
        ].map(([k, v]) => ({ label: k, value: v.length })),
      ) + `<p class="note">${tr("k_paths")}</p>`,
    form: (p) =>
      fRows({
        add: "+ Aggiungi una strada",
        tag: tag(p, "🗺️"),
        sep: "-",
        cols: [
          {
            t: "text",
            l: "Luogo 1",
            d: "",
            ph: "start",
            icons: ico(p, ["🗺️", "🧭", "🏠"]),
          },
          { t: "text", l: "Luogo 2", d: "", ph: "A", icons: ["📍"] },
        ],
      }),
  });
})();
