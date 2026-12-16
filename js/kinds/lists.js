/* Meccaniche con liste di numeri e parole */
(() => {
  const ico = (p, d) => p.ico || d;
  const tag = (p, d) => (i) => (p.tg || d) + " " + (i + 1);

  defKind("digits", {
    def: {},
    ex: ["1122", "91212129", "1212", "12131415"],
    rules: () => ({
      it: "<b>P1:</b> somma le cifre uguali alla cifra successiva (la lista è circolare). <b>P2:</b> somma le cifre uguali a quella dall'altra parte del cerchio.",
      en: "<b>P1:</b> add up the digits equal to the next digit (the list is circular). <b>P2:</b> add up the digits equal to the one halfway around the circle.",
    }),
    vis: {
      it: "Le caselle gialle sono uguali alla cifra successiva; sotto vedi quante volte compare ogni cifra.",
      en: "Yellow cells equal the next digit; below you see how often each digit appears.",
    },
    help: [
      "Scrivi la sequenza di cifre senza spazi (es. 1122).",
      "Type the digits with no spaces (e.g. 1122).",
      "Somma con la cifra successiva",
      "Sum with the next digit",
      "Somma con la cifra opposta",
      "Sum with the opposite digit",
    ],
    ui: {
      it: {
        k_digits: "🟡 cifra uguale alla successiva · istogramma delle cifre",
      },
      en: { k_digits: "🟡 digit equals the next one · digit histogram" },
    },
    fen: { "+ Aggiungi una sequenza": "+ Add a sequence", Cifre: "Digits" },
    f: (s) => {
      const d = (L(s)[0] || "").replace(/\D/g, "").split("").map(Number),
        n = d.length,
        h = n >> 1;
      let a = 0,
        b = 0;
      d.forEach((v, i) => {
        if (v == d[(i + 1) % n]) a += v;
        if (v == d[(i + h) % n]) b += v;
      });
      return [a, b];
    },
    v: (s) => {
      const d = (L(s)[0] || "").replace(/\D/g, ""),
        n = d.length,
        rows = [];
      for (let i = 0; i < n; i += 12) rows.push(d.slice(i, i + 12));
      const h = Array(10).fill(0);
      [...d].forEach((c) => h[c]++);
      return (
        grid(rows, (c, x, y) => {
          const i = y * 12 + x;
          return [c, d[i] == d[(i + 1) % n] ? "hot" : ""];
        }) +
        `<p class="note">${tr("k_digits")}</p>` +
        colChart(h, { labels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] })
      );
    },
    form: (p) =>
      fList({
        add: "+ Aggiungi una sequenza",
        tag: tag(p, "🔢"),
        l: "Cifre",
        ph: "1122",
        icons: ico(p, ["🔢", "🎲", "🔔"]),
      }),
  });

  defKind("spread", {
    def: {},
    ex: [
      "5 1 9 5\n7 5 3\n2 4 6 8",
      "5 9 2 8\n9 4 7 3\n3 8 6 5",
      "12 3 7\n40 8 5 20\n6 9",
    ],
    rules: () => ({
      it: "<b>P1:</b> per ogni riga calcola massimo − minimo e somma le righe. <b>P2:</b> per ogni riga trova i due numeri uno divisibile per l'altro e somma i quozienti.",
      en: "<b>P1:</b> for each row take max − min and add the rows up. <b>P2:</b> in each row find the two numbers where one divides the other and add up the quotients.",
    }),
    vis: {
      it: "Ogni barra è lo scarto massimo − minimo di una riga; la linea mostra il totale progressivo.",
      en: "Each bar is the max − min spread of a row; the line shows the running total.",
    },
    help: [
      "Una riga per ogni gruppo: scrivi i numeri separati da spazio.",
      "One row per group: type the numbers separated by spaces.",
      "Somma degli scarti",
      "Sum of the spreads",
      "Somma dei quozienti",
      "Sum of the quotients",
    ],
    ui: {
      it: {
        k_spread: "Scarto (max − min) per riga",
        k_spread_l: "Totale progressivo",
      },
      en: {
        k_spread: "Spread (max − min) per row",
        k_spread_l: "Running total",
      },
    },
    fen: {
      "+ Aggiungi un gruppo": "+ Add a group",
      "Numeri (separati da spazio)": "Numbers (space separated)",
    },
    f: (s) => {
      let a = 0,
        b = 0;
      rowsInts(s).forEach((r) => {
        a += Math.max(...r) - Math.min(...r);
        r.forEach((x, i) =>
          r.forEach((y, j) => {
            if (i != j && y && x % y == 0) b += x / y;
          }),
        );
      });
      return [a, b];
    },
    v: (s) => {
      const r = rowsInts(s),
        sp = r.map((x) => Math.max(...x) - Math.min(...x));
      return (
        barChart(sp.map((v, i) => ({ label: "#" + (i + 1), value: v }))) +
        `<p class="note">${tr("k_spread")}</p>` +
        trend(
          "k_spread_l",
          [{ name: tr("k_spread_l"), pts: running(sp), color: "#ffd166" }],
          { xt: tr("axRow") },
        )
      );
    },
    form: (p) =>
      fList({
        add: "+ Aggiungi un gruppo",
        tag: tag(p, "📦"),
        l: "Numeri (separati da spazio)",
        ph: "5 1 9 5",
        icons: ico(p, ["📦", "🎁", "🧮"]),
      }),
  });

  defKind("spiral", {
    def: {},
    ex: ["12", "23", "1024", "347"],
    rules: () => ({
      it: "I numeri vengono scritti a spirale quadrata, dal centro (1) verso l'esterno. <b>P1:</b> distanza di Manhattan del numero dal centro. <b>P2:</b> riscrivi la spirale sommando i vicini già scritti: primo valore maggiore del numero.",
      en: "Numbers are written on a square spiral, from the center (1) outwards. <b>P1:</b> Manhattan distance of the number from the center. <b>P2:</b> rewrite the spiral summing the neighbours already written: first value larger than the number.",
    }),
    vis: {
      it: "La linea è la spirale: il punto verde è il centro, il rosso la posizione del numero.",
      en: "The line is the spiral: the green dot is the center, the red one is the number's position.",
    },
    help: [
      "Scrivi un solo numero (da 1 in su).",
      "Type a single number (1 or more).",
      "Distanza dal centro",
      "Distance from the center",
      "Primo valore più grande",
      "First larger value",
    ],
    ui: {
      it: { k_spiral: "🟢 centro · 🔴 posizione del numero" },
      en: { k_spiral: "🟢 center · 🔴 position of the number" },
    },
    fen: { "+ Aggiungi un numero": "+ Add a number", Numero: "Number" },
    f: (s) => {
      const n = ints(s)[0];
      if (!(n >= 1) || n > 3e5) throw 0;
      const e = spiralPts(n)[n - 1],
        pos = spiralPts(3000),
        m = new Map([["0,0", 1]]);
      let b = 1;
      for (let i = 1; b <= n; i++) {
        const [x, y] = pos[i];
        b = 0;
        for (let dx = -1; dx <= 1; dx++)
          for (let dy = -1; dy <= 1; dy++)
            b += m.get(x + dx + "," + (y + dy)) || 0;
        m.set(x + "," + y, b);
      }
      return [Math.abs(e[0]) + Math.abs(e[1]), b];
    },
    v: (s) => {
      const n = Math.min(ints(s)[0], 400),
        pts = spiralPts(n),
        e = pts[n - 1];
      return (
        pathSvg(pts, [
          [0, 0, "#2a9d8f"],
          [e[0], e[1], "#e63946"],
        ]) + `<p class="note">${tr("k_spiral")}</p>`
      );
    },
    form: (p) =>
      fList({
        add: "+ Aggiungi un numero",
        tag: tag(p, "🌀"),
        l: "Numero",
        num: 1,
        ph: "12",
        icons: ico(p, ["🌀", "🎯", "🧭"]),
      }),
  });
  function spiralPts(n) {
    const out = [[0, 0]],
      D4 = [
        [1, 0],
        [0, -1],
        [-1, 0],
        [0, 1],
      ];
    let x = 0,
      y = 0,
      len = 1,
      d = 0;
    while (out.length < n) {
      for (let t = 0; t < 2 && out.length < n; t++) {
        for (let i = 0; i < len && out.length < n; i++) {
          x += D4[d][0];
          y += D4[d][1];
          out.push([x, y]);
        }
        d = (d + 1) % 4;
      }
      len++;
    }
    return out;
  }

  defKind("words", {
    def: {},
    ex: [
      "aa bb cc dd ee\naa bb cc dd aa\naa bb cc dd aaa",
      "abcde fghij\nabcde xyz ecdab\na ab abc abd abf abj\niiii oiii ooii oooi oooo\noiii ioii iioi iiio",
    ],
    rules: () => ({
      it: "Ogni riga è una frase di parole. <b>P1:</b> quante righe non hanno parole ripetute. <b>P2:</b> quante righe non hanno nemmeno due parole che siano anagrammi.",
      en: "Each row is a phrase of words. <b>P1:</b> how many rows have no repeated word. <b>P2:</b> how many rows have no two words that are anagrams.",
    }),
    vis: {
      it: "Verde: riga valida; rosso: riga non valida per la regola della Parte 2.",
      en: "Green: valid row; red: invalid row under the Part 2 rule.",
    },
    help: [
      "Una riga per frase: scrivi le parole separate da spazio.",
      "One row per phrase: type the words separated by spaces.",
      "Righe senza ripetizioni",
      "Rows without repeats",
      "Righe senza anagrammi",
      "Rows without anagrams",
    ],
    ui: {
      it: {
        k_words: "Righe valide per ciascuna regola",
        k_w1: "Senza ripetizioni",
        k_w2: "Senza anagrammi",
        k_w3: "Non valide",
      },
      en: {
        k_words: "Valid rows for each rule",
        k_w1: "No repeats",
        k_w2: "No anagrams",
        k_w3: "Invalid",
      },
    },
    fen: { "+ Aggiungi una frase": "+ Add a phrase", Parole: "Words" },
    f: (s) => {
      const r = L(s)
        .filter(Boolean)
        .map((l) => l.split(/\s+/));
      return [
        r.filter((w) => new Set(w).size == w.length).length,
        r.filter(
          (w) => new Set(w.map((x) => [...x].sort().join(""))).size == w.length,
        ).length,
      ];
    },
    v: (s) => {
      const r = L(s)
          .filter(Boolean)
          .map((l) => l.split(/\s+/)),
        a = r.filter((w) => new Set(w).size == w.length).length,
        b = r.filter(
          (w) => new Set(w.map((x) => [...x].sort().join(""))).size == w.length,
        ).length;
      return (
        donut([
          { label: tr("k_w2"), value: b, color: "#2a9d8f" },
          { label: tr("k_w3"), value: r.length - b, color: "#e63946" },
        ]) +
        `<p class="note">${tr("k_words")}</p>` +
        barChart([
          { label: "P1", value: a, color: "#ffd166" },
          { label: "P2", value: b },
        ])
      );
    },
    form: (p) =>
      fList({
        add: "+ Aggiungi una frase",
        tag: tag(p, "💬"),
        l: "Parole",
        ph: "aa bb cc",
        icons: ico(p, ["💬", "📜", "🔤"]),
      }),
  });

  const stepsRun = (a, rule, cap = 3e6) => {
    a = a.slice();
    let i = 0,
      n = 0;
    const path = [0];
    while (i >= 0 && i < a.length) {
      if (++n > cap) throw 0;
      const o = a[i];
      a[i] += rule(o);
      i += o;
      if (path.length < 400) path.push(i);
    }
    return { n, path };
  };
  defKind("jumps", {
    def: { lim: 3 },
    ex: ["0\n3\n0\n1\n-3", "2\n3\n0\n3\n-1\n0\n1\n-2"],
    rules: (p) => ({
      it: `Ogni numero dice di quanti posti saltare; dopo il salto il numero cambia. <b>P1:</b> passi per uscire se ogni numero aumenta di 1. <b>P2:</b> come prima, ma se il numero è almeno ${p.lim} diminuisce di 1.`,
      en: `Each number says how far to jump; after the jump it changes. <b>P1:</b> steps to get out if every number grows by 1. <b>P2:</b> the same, but if the number is at least ${p.lim} it decreases by 1.`,
    }),
    vis: {
      it: "La linea mostra la posizione a ogni passo (Parte 1); quando scende sotto 0 o supera la fine sei fuori.",
      en: "The line shows the position at each step (Part 1); once it leaves the list you are out.",
    },
    help: [
      "Un salto per riga: scrivi il numero (anche negativo).",
      "One jump per row: type the number (negatives allowed).",
      "Passi per uscire",
      "Steps to get out",
      "Passi con la nuova regola",
      "Steps with the new rule",
    ],
    ui: {
      it: {
        k_jumps: "Posizione a ogni passo (Parte 1)",
        k_jpos: "Posizione",
        axStepN: "passo",
      },
      en: {
        k_jumps: "Position at each step (Part 1)",
        k_jpos: "Position",
        axStepN: "step",
      },
    },
    fen: { "+ Aggiungi un salto": "+ Add a jump", Salto: "Jump" },
    f: (s, p) => {
      const a = ints(s);
      return [
        stepsRun(a, () => 1).n,
        stepsRun(a, (o) => (o >= p.lim ? -1 : 1)).n,
      ];
    },
    v: (s) =>
      trend(
        "k_jumps",
        [
          {
            name: tr("k_jpos"),
            pts: stepsRun(ints(s), () => 1).path,
            color: "#9be7ff",
          },
        ],
        { xt: tr("axStepN") },
      ),
    form: (p) =>
      fList({
        add: "+ Aggiungi un salto",
        tag: tag(p, "🦘"),
        l: "Salto",
        num: 1,
        ph: "0",
        icons: ico(p, ["🦘", "🛷", "🪂"]),
      }),
  });

  const bankRun = (a) => {
    if (!a.length || a.some((v) => v < 0 || v > 1e5)) throw 0;
    a = a.slice();
    const seen = new Map(),
      mx = [];
    let c = 0;
    while (!seen.has(a.join(","))) {
      seen.set(a.join(","), c++);
      if (c > 5e5) throw 0;
      mx.push(Math.max(...a));
      let i = a.indexOf(Math.max(...a)),
        v = a[i];
      a[i] = 0;
      while (v--) {
        i = (i + 1) % a.length;
        a[i]++;
      }
    }
    return { c, loop: c - seen.get(a.join(",")), mx };
  };
  defKind("banks", {
    def: {},
    ex: ["0\n2\n7\n0", "4\n10\n4\n1\n8\n4\n9\n14\n5\n1\n14\n15\n0\n15\n3\n5"],
    rules: () => ({
      it: "Ogni ciclo si prende la scatola più piena e i suoi oggetti vengono distribuiti uno a uno nelle scatole successive (in cerchio). <b>P1:</b> cicli prima di rivedere una disposizione già vista. <b>P2:</b> lunghezza del ciclo che si ripete.",
      en: "Every cycle the fullest box is emptied and its items are handed out one by one to the next boxes (in a circle). <b>P1:</b> cycles before an arrangement is seen again. <b>P2:</b> length of the repeating loop.",
    }),
    vis: {
      it: "La linea è il contenuto della scatola più piena a ogni ciclo.",
      en: "The line is the content of the fullest box at every cycle.",
    },
    help: [
      "Una scatola per riga: scrivi quanti oggetti contiene.",
      "One box per row: type how many items it holds.",
      "Cicli prima della ripetizione",
      "Cycles before a repeat",
      "Lunghezza del ciclo",
      "Loop length",
    ],
    ui: {
      it: {
        k_banks: "Scatola più piena a ogni ciclo",
        k_bmax: "Massimo",
        axCycle: "ciclo",
      },
      en: {
        k_banks: "Fullest box at every cycle",
        k_bmax: "Maximum",
        axCycle: "cycle",
      },
    },
    fen: { "+ Aggiungi una scatola": "+ Add a box", Oggetti: "Items" },
    f: (s) => {
      const r = bankRun(ints(s));
      return [r.c, r.loop];
    },
    v: (s) =>
      trend(
        "k_banks",
        [{ name: tr("k_bmax"), pts: bankRun(ints(s)).mx, color: "#ffd166" }],
        { xt: tr("axCycle") },
      ),
    form: (p) =>
      fList({
        add: "+ Aggiungi una scatola",
        tag: tag(p, "📦"),
        l: "Oggetti",
        num: 1,
        ph: "4",
        icons: ico(p, ["📦", "🎁", "🧺"]),
      }),
  });

  /* Muoversi con istruzioni "avanti 5 / giù 3 / su 2" */
  const diveRun = (s) => {
    let h = 0,
      d = 0,
      aim = 0,
      d2 = 0;
    const p1 = [[0, 0]],
      p2 = [[0, 0]];
    L(s).forEach((l) => {
      const [w, nn] = l.trim().split(/\s+/),
        n = +nn,
        c = (w || "")[0]?.toLowerCase();
      if (c == "f") ((h += n), (d2 += aim * n));
      else if (c == "d") ((d += n), (aim += n));
      else if (c == "u") ((d -= n), (aim -= n));
      p1.push([h, d]);
      p2.push([h, d2]);
    });
    return { h, d, d2, p1, p2 };
  };
  defKind("dive", {
    def: {},
    ex: [
      "forward 5\ndown 5\nforward 8\nup 3\ndown 8\nforward 2",
      "forward 3\ndown 4\nforward 6\nup 2\nforward 1",
    ],
    rules: () => ({
      it: "Il sommergibile riceve ordini <code>forward</code>, <code>down</code>, <code>up</code>. <b>P1:</b> down/up cambiano la profondità: moltiplica avanzamento × profondità. <b>P2:</b> down/up cambiano l'inclinazione e forward scende di inclinazione × passi: stesso prodotto.",
      en: "The submarine gets orders <code>forward</code>, <code>down</code>, <code>up</code>. <b>P1:</b> down/up change depth: multiply horizontal position × depth. <b>P2:</b> down/up change the aim and forward dives by aim × steps: same product.",
    }),
    vis: {
      it: "Giallo: percorso della Parte 1; azzurro tratteggiato: percorso con l'inclinazione (Parte 2).",
      en: "Yellow: Part 1 route; dashed blue: route with aim (Part 2).",
    },
    help: [
      "Una riga per ordine: scegli la direzione e di quanto.",
      "One row per order: choose the direction and how much.",
      "Avanzamento × profondità",
      "Position × depth",
      "Con l'inclinazione",
      "With aim",
    ],
    ui: {
      it: {
        k_dive: "Profondità lungo il percorso",
        k_dp1: "Parte 1",
        k_dp2: "Parte 2",
        axFwd: "avanti",
      },
      en: {
        k_dive: "Depth along the route",
        k_dp1: "Part 1",
        k_dp2: "Part 2",
        axFwd: "forward",
      },
    },
    fen: {
      "+ Aggiungi un ordine": "+ Add an order",
      Ordine: "Order",
      Quantità: "Amount",
      Avanti: "Forward",
      Giù: "Down",
      Su: "Up",
    },
    f: (s) => {
      const r = diveRun(s);
      return [r.h * r.d, r.h * r.d2];
    },
    v: (s) => {
      const r = diveRun(s);
      return trend(
        "k_dive",
        [
          { name: tr("k_dp1"), pts: r.p1, color: "#ffd166" },
          { name: tr("k_dp2"), pts: r.p2, color: "#9be7ff", dash: 1 },
        ],
        { xt: tr("axFwd") },
      );
    },
    form: (p) => {
      const f = fRows({
        add: "+ Aggiungi un ordine",
        tag: tag(p, "🚢"),
        cols: [
          {
            t: "sel",
            l: "Ordine",
            o: [
              ["forward", "Avanti"],
              ["down", "Giù"],
              ["up", "Su"],
            ],
            d: "forward",
            icons: ico(p, ["🚢", "⬇️", "⬆️"]),
          },
          { t: "num", l: "Quantità", d: "1", icons: ["🔢", "📏"] },
        ],
      });
      return f;
    },
  });

  const bitsRun = (s) => {
    const r = L(s)
        .map((x) => x.replace(/[^01]/g, ""))
        .filter(Boolean),
      w = Math.max(...r.map((x) => x.length)),
      ones = (a, i) => a.filter((x) => x[i] == "1").length;
    let g = "",
      e = "";
    for (let i = 0; i < w; i++) {
      const o = ones(r, i);
      g += o * 2 >= r.length ? "1" : "0";
      e += o * 2 >= r.length ? "0" : "1";
    }
    const filt = (keepMost) => {
      let a = r;
      for (let i = 0; i < w && a.length > 1; i++) {
        const o = ones(a, i),
          most = o * 2 >= a.length ? "1" : "0",
          k = keepMost ? most : most == "1" ? "0" : "1";
        a = a.filter((x) => x[i] == k);
      }
      return a[0];
    };
    return {
      g,
      e,
      ox: filt(true),
      co: filt(false),
      cnt: Array.from({ length: w }, (_, i) => ones(r, i)),
      n: r.length,
    };
  };
  defKind("bits", {
    def: {},
    ex: [
      "00100\n11110\n10110\n10111\n10101\n01111\n00111\n11100\n10000\n11001\n00010\n01010",
      "101\n110\n011\n111\n100",
    ],
    rules: () => ({
      it: "Ogni riga è un numero binario. <b>P1:</b> in ogni colonna il bit più comune forma <i>gamma</i>, il meno comune <i>epsilon</i>: moltiplicali. <b>P2:</b> filtra le righe colonna per colonna tenendo il bit più comune (parità = 1) per <i>ossigeno</i> e il meno comune (parità = 0) per <i>CO₂</i>: moltiplicali.",
      en: "Each row is a binary number. <b>P1:</b> in each column the most common bit builds <i>gamma</i>, the least common <i>epsilon</i>: multiply them. <b>P2:</b> filter rows column by column keeping the most common bit (tie = 1) for <i>oxygen</i> and the least common (tie = 0) for <i>CO₂</i>: multiply them.",
    }),
    vis: {
      it: "Ogni colonna mostra quanti bit 1 ci sono: sopra metà delle righe vince l'1 per gamma.",
      en: "Each column shows how many 1 bits there are: above half of the rows, 1 wins for gamma.",
    },
    help: [
      "Una riga per numero: scrivi solo 0 e 1.",
      "One row per number: type only 0 and 1.",
      "Gamma × epsilon",
      "Gamma × epsilon",
      "Ossigeno × CO₂",
      "Oxygen × CO₂",
    ],
    ui: {
      it: { k_bits: "Quanti 1 per colonna (da sinistra a destra)" },
      en: { k_bits: "How many 1s per column (left to right)" },
    },
    fen: {
      "+ Aggiungi un numero binario": "+ Add a binary number",
      "Bit (0 e 1)": "Bits (0 and 1)",
    },
    f: (s) => {
      const r = bitsRun(s),
        b = (x) => parseInt(x, 2);
      return [b(r.g) * b(r.e), b(r.ox) * b(r.co)];
    },
    v: (s) => {
      const r = bitsRun(s);
      return (
        colChart(r.cnt, {
          labels: r.cnt.map((_, i) => i + 1),
          colors: r.cnt.map((v) => (v * 2 >= r.n ? "#ffd166" : "#2a9d8f")),
        }) + `<p class="note">${tr("k_bits")}</p>`
      );
    },
    form: (p) =>
      fList({
        add: "+ Aggiungi un numero binario",
        tag: tag(p, "💡"),
        l: "Bit (0 e 1)",
        ph: "00100",
        icons: ico(p, ["💡", "🔌", "🔋"]),
      }),
  });

  const growRun = (a, days) => {
    if (a.some((v) => v < 0 || v > 8)) throw 0;
    const c = Array(9).fill(0);
    a.forEach((v) => (c[v] = (c[v] || 0) + 1));
    const tot = [sum(c)];
    for (let d = 0; d < days; d++) {
      const z = c.shift();
      c[6] += z;
      c[8] = z;
      tot.push(sum(c));
    }
    return tot;
  };
  defKind("growth", {
    def: { d1: 18, d2: 80 },
    ex: ["3\n4\n3\n1\n2", "2\n3\n2\n0\n1"],
    rules: (p) => ({
      it: `Ogni creatura ha un timer (0–8). A ogni giorno scende di 1; a 0 ne nasce una nuova con timer 8 e la madre riparte da 6. <b>P1:</b> quante creature ci sono dopo ${p.d1} giorni. <b>P2:</b> dopo ${p.d2} giorni.`,
      en: `Each creature has a timer (0–8). Every day it drops by 1; at 0 a new one is born with timer 8 and the parent restarts at 6. <b>P1:</b> how many creatures after ${p.d1} days. <b>P2:</b> after ${p.d2} days.`,
    }),
    vis: {
      it: "La curva è il numero di creature giorno dopo giorno: cresce sempre più in fretta.",
      en: "The curve is the number of creatures day by day: it grows faster and faster.",
    },
    help: [
      "Un timer per riga (da 0 a 8).",
      "One timer per row (0 to 8).",
      "Creature al giorno della Parte 1",
      "Creatures on the Part 1 day",
      "Creature al giorno della Parte 2",
      "Creatures on the Part 2 day",
    ],
    ui: {
      it: {
        k_growth: "Creature giorno dopo giorno",
        k_gcount: "Creature",
        axDay: "giorno",
      },
      en: {
        k_growth: "Creatures day by day",
        k_gcount: "Creatures",
        axDay: "day",
      },
    },
    fen: { "+ Aggiungi una creatura": "+ Add a creature", Timer: "Timer" },
    f: (s, p) => [growRun(ints(s), p.d1)[p.d1], growRun(ints(s), p.d2)[p.d2]],
    v: (s, p) =>
      trend(
        "k_growth",
        [
          {
            name: tr("k_gcount"),
            pts: growRun(ints(s), p.d2),
            color: "#ffd166",
          },
        ],
        { xt: tr("axDay") },
      ),
    form: (p) =>
      fList({
        add: "+ Aggiungi una creatura",
        tag: tag(p, "🐟"),
        l: "Timer",
        num: 1,
        ph: "3",
        icons: ico(p, ["🐟", "🦌", "🐣"]),
      }),
  });

  const fuelCost = (a, tri) => {
    const lo = Math.min(...a),
      hi = Math.max(...a),
      o = [];
    if (hi - lo > 5e4) throw 0;
    for (let t = lo; t <= hi; t++)
      o.push([
        t,
        sum(
          a.map((x) =>
            tri
              ? (Math.abs(x - t) * (Math.abs(x - t) + 1)) / 2
              : Math.abs(x - t),
          ),
        ),
      ]);
    return o;
  };
  defKind("fuel", {
    def: {},
    ex: ["16\n1\n2\n0\n4\n2\n7\n1\n2\n14", "3\n9\n4\n12\n6"],
    rules: () => ({
      it: "Ogni slitta deve fermarsi sulla stessa posizione. <b>P1:</b> ogni passo costa 1: carburante minimo totale. <b>P2:</b> il passo n costa n (1, 2, 3…): carburante minimo totale.",
      en: "Every sleigh must stop at the same position. <b>P1:</b> each step costs 1: minimum total fuel. <b>P2:</b> the n-th step costs n (1, 2, 3…): minimum total fuel.",
    }),
    vis: {
      it: "Ogni punto è il costo totale se tutte si fermano lì; il minimo è la risposta.",
      en: "Each point is the total cost if everyone stops there; the minimum is the answer.",
    },
    help: [
      "Una posizione per riga.",
      "One position per row.",
      "Carburante minimo",
      "Minimum fuel",
      "Carburante minimo (costo crescente)",
      "Minimum fuel (growing cost)",
    ],
    ui: {
      it: {
        k_fuel: "Costo se tutte si fermano alla posizione",
        k_f1: "Costo fisso",
        k_f2: "Costo crescente",
        axPos: "posizione",
      },
      en: {
        k_fuel: "Cost if all stop at the position",
        k_f1: "Flat cost",
        k_f2: "Growing cost",
        axPos: "position",
      },
    },
    fen: { "+ Aggiungi una slitta": "+ Add a sleigh", Posizione: "Position" },
    f: (s) => {
      const a = ints(s);
      return [
        Math.min(...fuelCost(a, 0).map((x) => x[1])),
        Math.min(...fuelCost(a, 1).map((x) => x[1])),
      ];
    },
    v: (s) => {
      const a = ints(s);
      return trend(
        "k_fuel",
        [
          { name: tr("k_f1"), pts: fuelCost(a, 0), color: "#2a9d8f" },
          { name: tr("k_f2"), pts: fuelCost(a, 1), color: "#ffd166" },
        ],
        { xt: tr("axPos") },
      );
    },
    form: (p) =>
      fList({
        add: "+ Aggiungi una slitta",
        tag: tag(p, "🛷"),
        l: "Posizione",
        num: 1,
        ph: "16",
        icons: ico(p, ["🛷", "🦌", "📍"]),
      }),
  });

  defKind("pairs", {
    def: {},
    ex: ["3 4\n4 3\n2 5\n1 3\n3 9\n3 3", "7 2\n1 6\n4 4\n9 1"],
    rules: () => ({
      it: "Due liste di numeri affiancate. <b>P1:</b> ordina le liste, accoppia i numeri nella stessa posizione e somma le distanze. <b>P2:</b> per ogni numero della lista sinistra moltiplicalo per quante volte compare a destra e somma.",
      en: "Two lists of numbers side by side. <b>P1:</b> sort both lists, pair the numbers in the same position and add up the distances. <b>P2:</b> multiply each left number by how often it appears on the right and add up.",
    }),
    vis: {
      it: "Le barre sono le distanze tra coppie ordinate; la linea mostra il totale progressivo.",
      en: "Bars are distances between sorted pairs; the line shows the running total.",
    },
    help: [
      "Una riga per coppia: numero a sinistra e a destra.",
      "One row per pair: left and right number.",
      "Somma delle distanze",
      "Sum of distances",
      "Punteggio di somiglianza",
      "Similarity score",
    ],
    ui: {
      it: {
        k_pairs: "Distanza tra le coppie ordinate",
        k_pdist: "Distanza totale",
      },
      en: {
        k_pairs: "Distance between sorted pairs",
        k_pdist: "Total distance",
      },
    },
    fen: {
      "+ Aggiungi una coppia": "+ Add a pair",
      Sinistra: "Left",
      Destra: "Right",
    },
    f: (s) => {
      const r = rowsInts(s),
        a = r.map((x) => x[0]).sort((x, y) => x - y),
        b = r.map((x) => x[1]).sort((x, y) => x - y);
      return [
        sum(a.map((x, i) => Math.abs(x - b[i]))),
        sum(a.map((x) => x * b.filter((y) => y == x).length)),
      ];
    },
    v: (s) => {
      const r = rowsInts(s),
        a = r.map((x) => x[0]).sort((x, y) => x - y),
        b = r.map((x) => x[1]).sort((x, y) => x - y),
        d = a.map((x, i) => Math.abs(x - b[i]));
      return (
        barChart(d.map((v, i) => ({ label: a[i] + "↔" + b[i], value: v }))) +
        `<p class="note">${tr("k_pairs")}</p>` +
        trend(
          "k_pdist",
          [{ name: tr("k_pdist"), pts: running(d), color: "#ffd166" }],
          { xt: tr("axRow") },
        )
      );
    },
    form: (p) =>
      fRows({
        add: "+ Aggiungi una coppia",
        tag: tag(p, "🔗"),
        cols: [
          { t: "num", l: "Sinistra", d: "", icons: ico(p, ["⬅️", "🔗", "📥"]) },
          { t: "num", l: "Destra", d: "", icons: ["➡️", "📤"] },
        ],
      }),
  });

  const safe = (a) => {
    const d = a.slice(1).map((x, i) => x - a[i]);
    return (
      d.length > 0 &&
      (d.every((x) => x >= 1 && x <= 3) || d.every((x) => x <= -1 && x >= -3))
    );
  };
  const safe2 = (a) =>
    safe(a) || a.some((_, i) => safe(a.filter((__, j) => j != i)));
  defKind("reports", {
    def: {},
    ex: [
      "7 6 4 2 1\n1 2 7 8 9\n9 7 6 2 1\n1 3 2 4 5\n8 6 4 4 1\n1 3 6 7 9",
      "10 12 13 15\n4 4 5\n20 17 16 11",
    ],
    rules: () => ({
      it: "Ogni riga è un rapporto di livelli. È <i>sicuro</i> se i livelli salgono sempre o scendono sempre, con salti tra 1 e 3. <b>P1:</b> quanti rapporti sono sicuri. <b>P2:</b> quanti lo sono anche togliendo al massimo un livello.",
      en: "Each row is a report of levels. It is <i>safe</i> if levels always rise or always fall, with jumps between 1 and 3. <b>P1:</b> how many reports are safe. <b>P2:</b> how many are safe even after removing at most one level.",
    }),
    vis: {
      it: "Verde: sicuro subito; giallo: sicuro togliendo un livello; rosso: non sicuro.",
      en: "Green: safe as is; yellow: safe after removing a level; red: unsafe.",
    },
    help: [
      "Una riga per rapporto: livelli separati da spazio.",
      "One row per report: levels separated by spaces.",
      "Rapporti sicuri",
      "Safe reports",
      "Sicuri con una tolleranza",
      "Safe with one tolerance",
    ],
    ui: {
      it: {
        k_reports: "Rapporti: sicuri · sicuri con tolleranza · non sicuri",
        k_rs1: "Sicuri",
        k_rs2: "Con tolleranza",
        k_rs3: "Non sicuri",
      },
      en: {
        k_reports: "Reports: safe · safe with tolerance · unsafe",
        k_rs1: "Safe",
        k_rs2: "With tolerance",
        k_rs3: "Unsafe",
      },
    },
    fen: { "+ Aggiungi un rapporto": "+ Add a report", Livelli: "Levels" },
    f: (s) => {
      const r = rowsInts(s);
      return [r.filter(safe).length, r.filter(safe2).length];
    },
    v: (s) => {
      const r = rowsInts(s),
        a = r.filter(safe).length,
        b = r.filter(safe2).length;
      return (
        donut([
          { label: tr("k_rs1"), value: a, color: "#2a9d8f" },
          { label: tr("k_rs2"), value: b - a, color: "#ffd166" },
          { label: tr("k_rs3"), value: r.length - b, color: "#e63946" },
        ]) + `<p class="note">${tr("k_reports")}</p>`
      );
    },
    form: (p) =>
      fList({
        add: "+ Aggiungi un rapporto",
        tag: tag(p, "📋"),
        l: "Livelli",
        ph: "7 6 4 2 1",
        icons: ico(p, ["📋", "📈", "🧾"]),
      }),
  });

  const extra = (r) => {
    const rows = [r.slice()];
    while (rows[rows.length - 1].some((x) => x)) {
      const l = rows[rows.length - 1];
      if (l.length < 2) break;
      rows.push(l.slice(1).map((x, i) => x - l[i]));
    }
    let nx = 0,
      pv = 0;
    for (let i = rows.length - 1; i >= 0; i--) {
      nx = rows[i][rows[i].length - 1] + nx;
      pv = rows[i][0] - pv;
    }
    return [nx, pv];
  };
  defKind("extrap", {
    def: {},
    ex: [
      "0 3 6 9 12 15\n1 3 6 10 15 21\n10 13 16 21 30 45",
      "2 4 6 8\n5 5 5 5",
    ],
    rules: () => ({
      it: "Ogni riga è una sequenza di misure. Calcola le differenze tra numeri vicini, ripeti fino a ottenere tutti zeri, poi risali. <b>P1:</b> somma dei valori successivi previsti. <b>P2:</b> somma dei valori precedenti previsti.",
      en: "Each row is a sequence of readings. Take differences of neighbours, repeat until all zeros, then climb back. <b>P1:</b> sum of the predicted next values. <b>P2:</b> sum of the predicted previous values.",
    }),
    vis: {
      it: "Ogni colonna è il valore successivo previsto per una riga.",
      en: "Each column is the predicted next value of a row.",
    },
    help: [
      "Una riga per sequenza: numeri separati da spazio.",
      "One row per sequence: numbers separated by spaces.",
      "Somma dei valori successivi",
      "Sum of next values",
      "Somma dei valori precedenti",
      "Sum of previous values",
    ],
    ui: {
      it: { k_extrap: "Valore successivo previsto per ogni riga" },
      en: { k_extrap: "Predicted next value for each row" },
    },
    fen: {
      "+ Aggiungi una sequenza di misure": "+ Add a sequence of readings",
      Misure: "Readings",
    },
    f: (s) => {
      const e = rowsInts(s).map(extra);
      return [sum(e.map((x) => x[0])), sum(e.map((x) => x[1]))];
    },
    v: (s) => {
      const e = rowsInts(s)
        .map(extra)
        .map((x) => x[0]);
      return (
        colChart(
          e.map((v) => Math.max(0, v)),
          { labels: e.map((_, i) => i + 1) },
        ) + `<p class="note">${tr("k_extrap")}</p>`
      );
    },
    form: (p) =>
      fList({
        add: "+ Aggiungi una sequenza di misure",
        tag: tag(p, "🔮"),
        l: "Misure",
        ph: "0 3 6 9 12",
        icons: ico(p, ["🔮", "📈", "🧪"]),
      }),
  });

  defKind("cubes", {
    def: { r: 12, g: 13, b: 14 },
    ex: ["4 2 6\n1 3 4\n20 8 6\n3 3 6\n6 3 2", "5 5 5\n13 2 3\n2 14 1"],
    rules: (p) => ({
      it: `Ogni riga è una partita: il massimo di cubi rossi, verdi e blu visti. <b>P1:</b> somma i numeri delle partite possibili con un sacco da ${p.r} rossi, ${p.g} verdi e ${p.b} blu. <b>P2:</b> per ogni partita moltiplica i tre massimi (la «potenza») e somma.`,
      en: `Each row is a game: the most red, green and blue cubes seen. <b>P1:</b> add up the numbers of the games possible with a bag of ${p.r} red, ${p.g} green and ${p.b} blue. <b>P2:</b> for each game multiply the three maxima (the "power") and add up.`,
    }),
    vis: {
      it: "Ogni barra è la potenza di una partita; verde = partita possibile, rosso = impossibile.",
      en: "Each bar is a game's power; green = possible game, red = impossible.",
    },
    help: [
      "Una riga per partita: massimo di rossi, verdi e blu.",
      "One row per game: maximum reds, greens and blues.",
      "Somma dei numeri delle partite possibili",
      "Sum of possible game numbers",
      "Somma delle potenze",
      "Sum of powers",
    ],
    ui: {
      it: { k_cubes: "🟢 partita possibile · 🔴 impossibile" },
      en: { k_cubes: "🟢 possible game · 🔴 impossible" },
    },
    fen: {
      "+ Aggiungi una partita": "+ Add a game",
      Rossi: "Red",
      Verdi: "Green",
      Blu: "Blue",
    },
    f: (s, p) => {
      const r = rowsInts(s);
      return [
        sum(
          r.map((x, i) =>
            x[0] <= p.r && x[1] <= p.g && x[2] <= p.b ? i + 1 : 0,
          ),
        ),
        sum(r.map((x) => x[0] * x[1] * x[2])),
      ];
    },
    v: (s, p) =>
      barChart(
        rowsInts(s).map((x, i) => ({
          label: "#" + (i + 1),
          value: x[0] * x[1] * x[2],
          color:
            x[0] <= p.r && x[1] <= p.g && x[2] <= p.b ? "#2a9d8f" : "#e63946",
        })),
      ) + `<p class="note">${tr("k_cubes")}</p>`,
    form: (p) =>
      fRows({
        add: "+ Aggiungi una partita",
        tag: tag(p, "🎲"),
        cols: [
          { t: "num", l: "Rossi", d: "0", icons: ico(p, ["🔴", "🎁", "🍎"]) },
          { t: "num", l: "Verdi", d: "0", icons: ["🟢", "🎄", "🍀"] },
          { t: "num", l: "Blu", d: "0", icons: ["🔵", "❄️", "🫐"] },
        ],
      }),
  });

  const ways = (t, d) => {
    let c = 0;
    const lim = Math.min(t, 2e6);
    if (t > 2e6) {
      const disc = t * t - 4 * d;
      if (disc <= 0) return 0;
      const r = Math.sqrt(disc);
      let lo = Math.floor((t - r) / 2) + 1;
      while (lo * (t - lo) <= d) lo++;
      while ((lo - 1) * (t - lo + 1) > d) lo--;
      return t - 2 * lo + 1;
    }
    for (let h = 1; h < lim; h++) if (h * (t - h) > d) c++;
    return c;
  };
  defKind("race", {
    def: {},
    ex: ["7 9\n15 40\n30 200", "10 25\n20 60"],
    rules: () => ({
      it: "Ogni gara ha un tempo e un record di distanza. Tieni premuto il pulsante h millisecondi: la barca poi corre h mm/ms per il tempo che resta. <b>P1:</b> moltiplica il numero di modi per battere il record in ogni gara. <b>P2:</b> unisci tutti i tempi in un unico numero (e le distanze) e conta i modi.",
      en: "Each race has a time and a distance record. Hold the button for h milliseconds: the boat then moves h mm/ms for the remaining time. <b>P1:</b> multiply the number of ways to beat the record in each race. <b>P2:</b> glue all times into one number (and the distances) and count the ways.",
    }),
    vis: {
      it: "Ogni barra è il numero di modi per battere il record in quella gara.",
      en: "Each bar is the number of ways to beat the record in that race.",
    },
    help: [
      "Una riga per gara: tempo e distanza record.",
      "One row per race: time and record distance.",
      "Prodotto dei modi",
      "Product of ways",
      "Modi nella gara unica",
      "Ways in the single race",
    ],
    ui: {
      it: { k_race: "Modi per battere il record, gara per gara" },
      en: { k_race: "Ways to beat the record, race by race" },
    },
    fen: {
      "+ Aggiungi una gara": "+ Add a race",
      Tempo: "Time",
      Record: "Record",
    },
    f: (s) => {
      const r = rowsInts(s);
      return [
        r.map((x) => ways(x[0], x[1])).reduce((a, b) => a * b, 1),
        ways(+r.map((x) => x[0]).join(""), +r.map((x) => x[1]).join("")),
      ];
    },
    v: (s) =>
      barChart(
        rowsInts(s).map((x, i) => ({
          label: "#" + (i + 1),
          value: ways(x[0], x[1]),
        })),
      ) + `<p class="note">${tr("k_race")}</p>`,
    form: (p) =>
      fRows({
        add: "+ Aggiungi una gara",
        tag: tag(p, "🏁"),
        cols: [
          { t: "num", l: "Tempo", d: "", icons: ico(p, ["⏱️", "🏁", "🛷"]) },
          { t: "num", l: "Record", d: "", icons: ["🏆", "📏"] },
        ],
      }),
  });

  defKind("scratch", {
    def: {},
    ex: [
      "41 48 83 86 17 | 83 86 6 31 17 9 48 53\n13 32 20 16 61 | 61 30 68 82 17 32 24 19\n1 21 53 59 44 | 69 82 63 72 16 21 14 1\n41 92 73 84 69 | 59 84 76 51 58 5 54 83",
      "1 2 3 | 3 4 5\n9 8 | 1 2",
    ],
    rules: () => ({
      it: "Ogni carta ha numeri vincenti e numeri tuoi. <b>P1:</b> la carta vale 1 punto per la prima corrispondenza e raddoppia a ogni altra: somma i punti. <b>P2:</b> ogni corrispondenza vince una copia delle carte successive: quante carte hai alla fine.",
      en: "Each card has winning numbers and your numbers. <b>P1:</b> a card is worth 1 point for the first match and doubles for each further match: add up the points. <b>P2:</b> each match wins a copy of the following cards: how many cards do you end up with.",
    }),
    vis: {
      it: "Ogni colonna è il numero di corrispondenze di una carta.",
      en: "Each column is the number of matches of a card.",
    },
    help: [
      "Una riga per carta: numeri vincenti, poi i tuoi.",
      "One row per card: winning numbers, then yours.",
      "Punti totali",
      "Total points",
      "Carte totali",
      "Total cards",
    ],
    ui: {
      it: { k_scratch: "Corrispondenze per carta" },
      en: { k_scratch: "Matches per card" },
    },
    fen: {
      "+ Aggiungi una carta": "+ Add a card",
      "Numeri vincenti": "Winning numbers",
      "I tuoi numeri": "Your numbers",
    },
    f: (s) => {
      const m = scratchM(s),
        c = m.map(() => 1);
      m.forEach((k, i) => {
        for (let j = 1; j <= k && i + j < c.length; j++) c[i + j] += c[i];
      });
      return [sum(m.map((k) => (k ? 2 ** (k - 1) : 0))), sum(c)];
    },
    v: (s) => {
      const m = scratchM(s);
      return (
        colChart(m, { labels: m.map((_, i) => i + 1) }) +
        `<p class="note">${tr("k_scratch")}</p>`
      );
    },
    form: (p) => ({
      ...fRows({
        add: "+ Aggiungi una carta",
        tag: tag(p, "🎫"),
        sep: " | ",
        cols: [
          {
            t: "text",
            l: "Numeri vincenti",
            d: "",
            ph: "41 48 83",
            icons: ico(p, ["🎫", "🎟️", "🍀"]),
          },
          {
            t: "text",
            l: "I tuoi numeri",
            d: "",
            ph: "83 86 6",
            icons: ["✨", "🔢"],
          },
        ],
      }),
    }),
  });
  function scratchM(s) {
    return L(s)
      .filter((l) => l.includes("|"))
      .map((l) => {
        const [a, b] = l.split("|").map(ints),
          w = new Set(a);
        return b.filter((x) => w.has(x)).length;
      });
  }

  defKind("window", {
    def: { k: 3 },
    ex: [
      "199\n200\n208\n210\n200\n207\n240\n269\n260\n263",
      "5\n7\n6\n9\n12\n11\n15",
    ],
    rules: (p) => ({
      it: `Una lista di misure. <b>P1:</b> quante volte una misura supera la precedente. <b>P2:</b> quante volte la somma di ${p.k} misure consecutive supera la somma della finestra precedente.`,
      en: `A list of readings. <b>P1:</b> how many times a reading exceeds the previous one. <b>P2:</b> how many times the sum of ${p.k} consecutive readings exceeds the previous window's sum.`,
    }),
    vis: {
      it: "Linea azzurra: le misure; gialla tratteggiata: la somma mobile.",
      en: "Blue line: the readings; dashed yellow: the sliding sum.",
    },
    help: [
      "Una misura per riga.",
      "One reading per row.",
      "Aumenti singoli",
      "Single increases",
      "Aumenti sulle finestre",
      "Window increases",
    ],
    ui: {
      it: {
        k_window: "Misure e somma mobile",
        k_wr: "Misura",
        k_ws: "Somma mobile",
        axRd: "misura",
      },
      en: {
        k_window: "Readings and sliding sum",
        k_wr: "Reading",
        k_ws: "Sliding sum",
        axRd: "reading",
      },
    },
    fen: {
      "+ Aggiungi una misura di sonda": "+ Add a probe reading",
      Misura: "Reading",
    },
    f: (s, p) => {
      const a = ints(s),
        w = a
          .map((_, i) =>
            i + p.k <= a.length ? sum(a.slice(i, i + p.k)) : null,
          )
          .filter((x) => x !== null);
      let x = 0,
        y = 0;
      for (let i = 1; i < a.length; i++) if (a[i] > a[i - 1]) x++;
      for (let i = 1; i < w.length; i++) if (w[i] > w[i - 1]) y++;
      return [x, y];
    },
    v: (s, p) => {
      const a = ints(s),
        w = a
          .map((_, i) =>
            i + p.k <= a.length ? [i + 1, sum(a.slice(i, i + p.k))] : null,
          )
          .filter(Boolean);
      return trend(
        "k_window",
        [
          {
            name: tr("k_wr"),
            pts: a.map((v, i) => [i + 1, v]),
            color: "#9be7ff",
          },
          { name: tr("k_ws"), pts: w, color: "#ffd166", dash: 1 },
        ],
        { xt: tr("axRd") },
      );
    },
    form: (p) =>
      fList({
        add: "+ Aggiungi una misura di sonda",
        tag: tag(p, "📡"),
        l: "Misura",
        num: 1,
        ph: "199",
        icons: ico(p, ["📡", "📏", "🌡️"]),
      }),
  });
})();
