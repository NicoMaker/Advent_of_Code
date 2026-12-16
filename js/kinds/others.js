/* Meccaniche con testo, regole, intervalli e grafi */
(() => {
  const ico = (p, d) => p.ico || d;
  const tag = (p, d) => (i) => (p.tg || d) + " " + (i + 1);
  const rowsOf = (s) => L(s).filter(Boolean);

  /* ---- sfida a carta-sasso-forbice ---- */
  const rpsScore = (a, b, mode2) => {
    const x = "ABC".indexOf(a),
      y = "XYZ".indexOf(b);
    if (x < 0 || y < 0) return 0;
    if (!mode2) return y + 1 + [3, 6, 0][(y - x + 3) % 3];
    const me = (x + y + 2) % 3; // X=perdi, Y=pareggi, Z=vinci
    return me + 1 + y * 3;
  };
  defKind("rps", {
    def: {},
    ex: ["A Y\nB X\nC Z", "A X\nA Y\nB Z\nC Y"],
    rules: () => ({
      it: "Ogni round: la mossa dell'avversario (A sasso, B carta, C forbice) e la tua risposta X/Y/Z. Punti: 1/2/3 per sasso/carta/forbice + 0 sconfitta, 3 pareggio, 6 vittoria. <b>P1:</b> X, Y, Z sono le tue mosse (sasso, carta, forbice). <b>P2:</b> X, Y, Z sono l'esito voluto (perdere, pareggiare, vincere).",
      en: "Each round: the opponent's move (A rock, B paper, C scissors) and your reply X/Y/Z. Points: 1/2/3 for rock/paper/scissors + 0 loss, 3 draw, 6 win. <b>P1:</b> X, Y, Z are your moves (rock, paper, scissors). <b>P2:</b> X, Y, Z are the wanted outcome (lose, draw, win).",
    }),
    vis: {
      it: "Le barre sono i punti di ogni round con le due letture.",
      en: "Bars are the points of each round under the two readings.",
    },
    help: [
      "Una riga per round: mossa dell'avversario e tua risposta.",
      "One row per round: opponent's move and your reply.",
      "Punteggio con le mosse",
      "Score reading moves",
      "Punteggio con gli esiti",
      "Score reading outcomes",
    ],
    ui: {
      it: {
        k_rps: "Punti per round",
        k_r1: "Lettura 1",
        k_r2: "Lettura 2",
        axRound: "round",
      },
      en: {
        k_rps: "Points per round",
        k_r1: "Reading 1",
        k_r2: "Reading 2",
        axRound: "round",
      },
    },
    fen: {
      "+ Aggiungi un round": "+ Add a round",
      Avversario: "Opponent",
      "Tua risposta": "Your reply",
      "A · sasso": "A · rock",
      "B · carta": "B · paper",
      "C · forbice": "C · scissors",
      "X · sasso / perdi": "X · rock / lose",
      "Y · carta / pareggia": "Y · paper / draw",
      "Z · forbice / vinci": "Z · scissors / win",
    },
    f: (s) => {
      const r = rowsOf(s).map((l) => l.trim().split(/\s+/));
      return [
        sum(r.map(([a, b]) => rpsScore(a, b, 0))),
        sum(r.map(([a, b]) => rpsScore(a, b, 1))),
      ];
    },
    v: (s) => {
      const r = rowsOf(s).map((l) => l.trim().split(/\s+/));
      return trend(
        "k_rps",
        [
          {
            name: tr("k_r1"),
            pts: r.map(([a, b], i) => [i + 1, rpsScore(a, b, 0)]),
            color: "#ffd166",
          },
          {
            name: tr("k_r2"),
            pts: r.map(([a, b], i) => [i + 1, rpsScore(a, b, 1)]),
            color: "#9be7ff",
            dash: 1,
          },
        ],
        { xt: tr("axRound") },
      );
    },
    form: (p) =>
      fRows({
        add: "+ Aggiungi un round",
        tag: tag(p, "✊"),
        cols: [
          {
            t: "sel",
            l: "Avversario",
            o: [
              ["A", "A · sasso"],
              ["B", "B · carta"],
              ["C", "C · forbice"],
            ],
            d: "A",
            icons: ico(p, ["✊", "✋", "✌️"]),
          },
          {
            t: "sel",
            l: "Tua risposta",
            o: [
              ["X", "X · sasso / perdi"],
              ["Y", "Y · carta / pareggia"],
              ["Z", "Z · forbice / vinci"],
            ],
            d: "X",
            icons: ["🎯", "🎲"],
          },
        ],
      }),
  });

  const prio = (c) => (c >= "a" ? c.charCodeAt(0) - 96 : c.charCodeAt(0) - 38);
  defKind("rucksack", {
    def: {},
    ex: [
      "vJrwpWtwJgWrhcsFMMfFFhFp\njqHRNqRjqzjGDLGLrsFMfFZSrLrFZsSL\nPmmdzqPrVvPwwTWBwg\nwMqvLMZHhHMvwLHjbvcjnnSBnvTQFn\nttgJtRGJQctTZtZT\nCrZsJsPPZsGzwwsLwLmpwMDw",
      "abcA\nxyzA\nqwerA\nzzAzz",
    ],
    rules: () => ({
      it: "Ogni riga è uno zaino: la prima metà è lo scomparto sinistro, la seconda il destro. Priorità: a–z valgono 1–26, A–Z valgono 27–52. <b>P1:</b> in ogni zaino trova la lettera presente in entrambi gli scomparti e somma le priorità. <b>P2:</b> ogni tre zaini trova la lettera comune a tutti e tre e somma le priorità.",
      en: "Each row is a rucksack: the first half is the left compartment, the second the right one. Priorities: a–z are worth 1–26, A–Z are worth 27–52. <b>P1:</b> in each rucksack find the letter in both compartments and add the priorities. <b>P2:</b> every three rucksacks find the letter common to all three and add the priorities.",
    }),
    vis: {
      it: "Ogni barra è la priorità della lettera in comune in uno zaino (Parte 1).",
      en: "Each bar is the priority of the shared letter in a rucksack (Part 1).",
    },
    help: [
      "Una riga per zaino: scrivi le lettere senza spazi.",
      "One row per rucksack: type the letters with no spaces.",
      "Somma priorità (due scomparti)",
      "Priority sum (two compartments)",
      "Somma priorità (gruppi di tre)",
      "Priority sum (groups of three)",
    ],
    ui: {
      it: { k_ruck: "Priorità della lettera in comune, zaino per zaino" },
      en: { k_ruck: "Priority of the shared letter, rucksack by rucksack" },
    },
    fen: { "+ Aggiungi uno zaino": "+ Add a rucksack", Lettere: "Letters" },
    f: (s) => {
      const r = rowsOf(s).map((l) => l.trim());
      let a = 0,
        b = 0;
      r.forEach((l) => {
        const h = l.length >> 1,
          c = [...l.slice(0, h)].find((x) => l.slice(h).includes(x));
        if (c) a += prio(c);
      });
      for (let i = 0; i + 2 < r.length; i += 3) {
        const c = [...r[i]].find(
          (x) => r[i + 1].includes(x) && r[i + 2].includes(x),
        );
        if (c) b += prio(c);
      }
      return [a, b];
    },
    v: (s) =>
      barChart(
        rowsOf(s).map((l, i) => {
          l = l.trim();
          const h = l.length >> 1,
            c = [...l.slice(0, h)].find((x) => l.slice(h).includes(x));
          return { label: "🎒" + (i + 1), value: c ? prio(c) : 0 };
        }),
      ) + `<p class="note">${tr("k_ruck")}</p>`,
    form: (p) =>
      fList({
        add: "+ Aggiungi uno zaino",
        tag: tag(p, "🎒"),
        l: "Lettere",
        ph: "vJrwpWtwJgWr",
        icons: ico(p, ["🎒", "🧳", "🎁"]),
      }),
  });

  defKind("overlap", {
    def: {},
    ex: [
      "2-4 6-8\n2-3 4-5\n5-7 7-9\n2-8 3-7\n6-6 4-6\n2-6 4-8",
      "1-5 2-3\n4-6 6-9",
    ],
    rules: () => ({
      it: "Ogni riga assegna due turni (intervalli di numeri) a due elfi. <b>P1:</b> in quante coppie un turno è contenuto interamente nell'altro. <b>P2:</b> in quante coppie i turni si sovrappongono almeno in parte.",
      en: "Each row assigns two shifts (number ranges) to two elves. <b>P1:</b> in how many pairs one shift is fully contained in the other. <b>P2:</b> in how many pairs the shifts overlap at least partly.",
    }),
    vis: {
      it: "Barra piena = turno A, trasparente = turno B; giallo contenuto, verde sovrapposto, grigio separato.",
      en: "Solid bar = shift A, translucent = shift B; yellow contained, green overlapping, grey separate.",
    },
    help: [
      "Una riga per coppia: inizio e fine dei due turni.",
      "One row per pair: start and end of the two shifts.",
      "Turni contenuti",
      "Contained shifts",
      "Turni sovrapposti",
      "Overlapping shifts",
    ],
    ui: {
      it: { k_overlap: "Confronto dei turni coppia per coppia" },
      en: { k_overlap: "Comparing shifts pair by pair" },
    },
    fen: {
      "+ Aggiungi una coppia di turni": "+ Add a pair of shifts",
      "A da": "A from",
      "A a": "A to",
      "B da": "B from",
      "B a": "B to",
    },
    f: (s) => {
      const r = rowsInts(s).map((x) => x.map(Math.abs));
      return [
        r.filter(([a, b, c, d]) => (a <= c && b >= d) || (c <= a && d >= b))
          .length,
        r.filter(([a, b, c, d]) => a <= d && c <= b).length,
      ];
    },
    v: (s) => {
      const r = rowsInts(s).map((x) => x.map(Math.abs));
      return (
        rangeChart(r, ([a, b, c, d]) =>
          (a <= c && b >= d) || (c <= a && d >= b)
            ? "c"
            : a <= d && c <= b
              ? "o"
              : "",
        ) + `<p class="note">${tr("k_overlap")}</p>`
      );
    },
    form: (p) => ({
      ...fRows({
        add: "+ Aggiungi una coppia di turni",
        tag: tag(p, "🧝"),
        cols: [
          { t: "num", l: "A da", d: "", icons: ico(p, ["🧝", "⏰"]) },
          { t: "num", l: "A a", d: "" },
          { t: "num", l: "B da", d: "" },
          { t: "num", l: "B a", d: "" },
        ],
      }),
      to: (s) =>
        s.rows
          .filter((r) => r.every((v) => String(v ?? "").trim() !== ""))
          .map(([a, b, c, d]) => `${a}-${b} ${c}-${d}`)
          .join("\n"),
      from: (t) => ({
        rows: lines(t).map((l) => ints(l).map(Math.abs).slice(0, 4)),
      }),
    }),
  });

  defKind("marker", {
    def: { k1: 4, k2: 14 },
    ex: [
      "mjqjpqmgbljsphdztnvjfqwrcgsmlb",
      "bvwbjplbgvbhsrlpgdmjqwftvncz",
      "nppdvjthqldpwncqszvftbrmjlhg",
    ],
    rules: (p) => ({
      it: `Un segnale è una fila di lettere. <b>P1:</b> a quale posizione (contando da 1) finisce la prima serie di ${p.k1} lettere tutte diverse. <b>P2:</b> lo stesso con ${p.k2} lettere diverse.`,
      en: `A signal is a row of letters. <b>P1:</b> at which position (counting from 1) the first run of ${p.k1} all-different letters ends. <b>P2:</b> the same with ${p.k2} different letters.`,
    }),
    vis: {
      it: "La striscia gialla è la prima finestra senza lettere ripetute (Parte 1).",
      en: "The yellow strip is the first window with no repeated letters (Part 1).",
    },
    help: [
      "Scrivi o incolla le lettere del segnale.",
      "Type or paste the signal letters.",
      "Fine della prima serie",
      "End of the first run",
      "Fine della seconda serie",
      "End of the second run",
    ],
    ui: {
      it: { k_marker: "🟡 finestra senza lettere ripetute" },
      en: { k_marker: "🟡 window with no repeated letters" },
    },
    fen: { "+ Aggiungi un segnale": "+ Add a signal", Segnale: "Signal" },
    f: (s, p) => {
      const t = (L(s)[0] || "").trim(),
        find = (k) => {
          for (let i = k; i <= t.length; i++)
            if (new Set(t.slice(i - k, i)).size == k) return i;
          return "—";
        };
      return [find(p.k1), find(p.k2)];
    },
    v: (s, p) => {
      const t = (L(s)[0] || "").trim();
      let at = -1;
      for (let i = p.k1; i <= t.length; i++)
        if (new Set(t.slice(i - p.k1, i)).size == p.k1) {
          at = i;
          break;
        }
      const rows = [];
      for (let i = 0; i < t.length; i += 12) rows.push(t.slice(i, i + 12));
      return (
        grid(rows, (c, x, y) => {
          const i = y * 12 + x;
          return [c, at > 0 && i >= at - p.k1 && i < at ? "hot" : ""];
        }) + `<p class="note">${tr("k_marker")}</p>`
      );
    },
    form: (p) =>
      fList({
        add: "+ Aggiungi un segnale",
        tag: tag(p, "📻"),
        l: "Segnale",
        ph: "mjqjpqmgbljs",
        icons: ico(p, ["📻", "📡", "🔔"]),
      }),
  });

  /* ---- cartelle e file ---- */
  const dirSizes = (s) => {
    const m = new Map([["", 0]]);
    rowsOf(s).forEach((l) => {
      const [path, n] = l.trim().split(/\s+/),
        sz = +n,
        parts = path.split("/").slice(0, -1);
      if (isNaN(sz)) return;
      m.set("", m.get("") + sz);
      let k = "";
      parts.forEach((q) => {
        k += "/" + q;
        m.set(k, (m.get(k) || 0) + sz);
      });
    });
    return m;
  };
  defKind("files", {
    def: { lim: 100, keep: 200 },
    ex: [
      "a/x.txt 40\na/b/y.txt 30\na/b/z.txt 50\nc/w.txt 120\nv.txt 10",
      "docs/a.txt 15\ndocs/b/c.txt 70\nimg/d.png 200\nimg/e.png 90",
    ],
    rules: (p) => ({
      it: `Ogni riga è un file: <code>cartella/sottocartella/nome dimensione</code>. La dimensione di una cartella include tutto ciò che contiene. <b>P1:</b> somma le dimensioni delle cartelle (la radice esclusa) che non superano ${p.lim}. <b>P2:</b> il disco può contenere al massimo ${p.keep}: dimensione della cartella più piccola da cancellare per rientrare nel limite.`,
      en: `Each row is a file: <code>folder/subfolder/name size</code>. A folder's size includes everything inside it. <b>P1:</b> add up the sizes of folders (root excluded) not larger than ${p.lim}. <b>P2:</b> the disk can hold at most ${p.keep}: size of the smallest folder to delete to fit within the limit.`,
    }),
    vis: {
      it: "Le barre sono le dimensioni delle cartelle; in giallo quelle che contano per la Parte 1.",
      en: "Bars are folder sizes; yellow ones count for Part 1.",
    },
    help: [
      "Una riga per file: percorso e dimensione (es. a/b/x.txt 40).",
      "One row per file: path and size (e.g. a/b/x.txt 40).",
      "Somma delle cartelle piccole",
      "Sum of small folders",
      "Cartella da cancellare",
      "Folder to delete",
    ],
    ui: {
      it: { k_files: "Dimensione di ogni cartella" },
      en: { k_files: "Size of each folder" },
    },
    fen: {
      "+ Aggiungi un file": "+ Add a file",
      Percorso: "Path",
      Dimensione: "Size",
    },
    f: (s, p) => {
      const m = dirSizes(s),
        need = m.get("") - p.keep,
        d = [...m].filter(([k]) => k);
      const big = d
        .map((x) => x[1])
        .filter((v) => v >= need)
        .sort((a, b) => a - b)[0];
      return [
        sum(d.map((x) => x[1]).filter((v) => v <= p.lim)),
        need <= 0 ? 0 : (big ?? "—"),
      ];
    },
    v: (s, p) =>
      barChart(
        [...dirSizes(s)].map(([k, v]) => ({
          label: k ? k.split("/").pop() : "/",
          value: v,
          color: k && v <= p.lim ? "#ffd166" : "#2a9d8f",
        })),
      ) + `<p class="note">${tr("k_files")}</p>`,
    form: (p) =>
      fRows({
        add: "+ Aggiungi un file",
        tag: tag(p, "📁"),
        cols: [
          {
            t: "text",
            l: "Percorso",
            d: "",
            ph: "a/b/x.txt",
            icons: ico(p, ["📁", "🗂️", "📄"]),
          },
          { t: "num", l: "Dimensione", d: "", icons: ["💾", "📏"] },
        ],
      }),
  });

  /* ---- corda che segue la testa ---- */
  const ropeRun = (s, k) => {
    const knots = Array.from({ length: k }, () => [0, 0]),
      seen = new Set(["0,0"]),
      trail = [[0, 0]],
      V = { R: [1, 0], L: [-1, 0], U: [0, -1], D: [0, 1] };
    let budget = 2e6;
    rowsOf(s).forEach((l) => {
      const [d, n] = l.trim().split(/\s+/);
      if (!V[d] || (budget -= +n) < 0) throw 0;
      for (let i = 0; i < +n; i++) {
        knots[0][0] += V[d][0];
        knots[0][1] += V[d][1];
        for (let j = 1; j < k; j++) {
          const dx = knots[j - 1][0] - knots[j][0],
            dy = knots[j - 1][1] - knots[j][1];
          if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
            knots[j][0] += Math.sign(dx);
            knots[j][1] += Math.sign(dy);
          }
        }
        const t = knots[k - 1];
        seen.add(t[0] + "," + t[1]);
        trail.push([t[0], t[1]]);
      }
    });
    return { n: seen.size, trail };
  };
  defKind("rope", {
    def: { k1: 2, k2: 10 },
    ex: [
      "R 4\nU 4\nL 3\nD 1\nR 4\nD 1\nL 5\nR 2",
      "R 5\nU 8\nL 8\nD 3\nR 17\nD 10\nL 25\nU 20",
    ],
    rules: (p) => ({
      it: `Una corda di nodi: la testa si muove (R destra, L sinistra, U su, D giù) e ogni nodo segue quello davanti se si allontana di più di una casella (anche in diagonale). <b>P1:</b> quante caselle diverse tocca l'ultimo nodo con una corda di ${p.k1} nodi. <b>P2:</b> con ${p.k2} nodi.`,
      en: `A rope of knots: the head moves (R right, L left, U up, D down) and each knot follows the one ahead if it gets more than one cell away (diagonals included). <b>P1:</b> how many different cells the last knot touches with a rope of ${p.k1} knots. <b>P2:</b> with ${p.k2} knots.`,
    }),
    vis: {
      it: "La linea è il cammino dell'ultimo nodo (Parte 2).",
      en: "The line is the path of the last knot (Part 2).",
    },
    help: [
      "Una riga per movimento: direzione e passi.",
      "One row per move: direction and steps.",
      "Caselle toccate (corda corta)",
      "Cells touched (short rope)",
      "Caselle toccate (corda lunga)",
      "Cells touched (long rope)",
    ],
    ui: {
      it: { k_rope: "🟢 partenza · 🔴 ultimo nodo alla fine" },
      en: { k_rope: "🟢 start · 🔴 last knot at the end" },
    },
    fen: {
      "+ Aggiungi un movimento della testa": "+ Add a head move",
      Direzione: "Direction",
      Passi: "Steps",
      "➡ Destra": "➡ Right",
      "⬅ Sinistra": "⬅ Left",
      "⬆ Su": "⬆ Up",
      "⬇ Giù": "⬇ Down",
    },
    f: (s, p) => [ropeRun(s, p.k1).n, ropeRun(s, p.k2).n],
    v: (s, p) => {
      const t = ropeRun(s, p.k2).trail,
        e = t[t.length - 1];
      return (
        pathSvg(t, [
          [0, 0, "#2a9d8f"],
          [e[0], e[1], "#e63946"],
        ]) + `<p class="note">${tr("k_rope")}</p>`
      );
    },
    form: (p) =>
      fRows({
        add: "+ Aggiungi un movimento della testa",
        tag: tag(p, "🪢"),
        cols: [
          {
            t: "sel",
            l: "Direzione",
            o: [
              ["R", "➡ Destra"],
              ["L", "⬅ Sinistra"],
              ["U", "⬆ Su"],
              ["D", "⬇ Giù"],
            ],
            d: "R",
            icons: ico(p, ["🪢", "➡️", "⬅️", "⬆️", "⬇️"]),
          },
          { t: "num", l: "Passi", d: "1", icons: ["👣", "🔢"] },
        ],
      }),
  });

  /* ---- macchinetta con istruzioni ---- */
  const cpuRun = (s, p) => {
    let x = 1,
      cyc = 0,
      sig = 0,
      lit = 0;
    const xs = [];
    const tick = () => {
      cyc++;
      if (cyc >= p.first && (cyc - p.first) % p.every == 0 && cyc <= p.last)
        sig += cyc * x;
      if (Math.abs(((cyc - 1) % p.w) - x) <= 1) lit++;
      xs.push(x);
    };
    rowsOf(s).forEach((l) => {
      const [op, n] = l.trim().split(/\s+/);
      if (op == "noop") tick();
      else if (op == "addx") (tick(), tick(), (x += +n));
    });
    return { sig, lit, xs };
  };
  defKind("cpu", {
    def: { first: 5, every: 10, last: 60, w: 10 },
    ex: [
      "addx 15\naddx -11\naddx 6\naddx -3\naddx 5\nnoop\naddx 1\naddx 5\nnoop\naddx -4\naddx 2\naddx 7\nnoop\naddx 3\naddx -2\nnoop\naddx 4\naddx 1\nnoop\naddx 6\naddx -8\naddx 3\nnoop\naddx 2\naddx 5",
      "noop\naddx 3\naddx -5\naddx 8\nnoop\naddx 4\naddx 2\nnoop\naddx -3\naddx 6\nnoop\naddx 1\naddx 2\naddx 5\nnoop\nnoop\naddx 3\naddx -1\nnoop\naddx 7\naddx -2\nnoop\naddx 4\naddx 1\naddx 2\nnoop\naddx 3",
    ],
    rules: (p) => ({
      it: `Una macchina ha un registro <code>X</code> = 1. <code>noop</code> dura 1 ciclo; <code>addx n</code> dura 2 cicli e alla fine somma n a X. <b>P1:</b> somma X × ciclo (X durante il ciclo) ai cicli ${p.first}, ${p.first + p.every}, ${p.first + 2 * p.every}… fino al ${p.last}. <b>P2:</b> lo schermo è largo ${p.w} e a ogni ciclo accende il pixel della colonna corrente (da 0) se è a distanza ≤ 1 da X: quanti pixel si accendono in tutto.`,
      en: `A machine has a register <code>X</code> = 1. <code>noop</code> lasts 1 cycle; <code>addx n</code> lasts 2 cycles and adds n to X at the end. <b>P1:</b> add X × cycle (X during the cycle) at cycles ${p.first}, ${p.first + p.every}, ${p.first + 2 * p.every}… up to ${p.last}. <b>P2:</b> the screen is ${p.w} wide and each cycle lights the pixel of the current column (from 0) if it is within 1 of X: how many pixels light up in total.`,
    }),
    vis: {
      it: "La linea è il valore di X a ogni ciclo.",
      en: "The line is the value of X at every cycle.",
    },
    help: [
      "Una riga per istruzione: scegli noop oppure addx con un numero.",
      "One row per instruction: choose noop or addx with a number.",
      "Somma dei segnali",
      "Sum of signals",
      "Pixel accesi",
      "Lit pixels",
    ],
    ui: {
      it: { k_cpu: "Valore di X ciclo per ciclo", k_cx: "X", axCyc: "ciclo" },
      en: { k_cpu: "Value of X cycle by cycle", k_cx: "X", axCyc: "cycle" },
    },
    fen: {
      "+ Aggiungi un'istruzione": "+ Add an instruction",
      Istruzione: "Instruction",
      Valore: "Value",
    },
    f: (s, p) => {
      const r = cpuRun(s, p);
      return [r.sig, r.lit];
    },
    v: (s, p) =>
      trend(
        "k_cpu",
        [
          {
            name: tr("k_cx"),
            pts: cpuRun(s, p).xs.map((v, i) => [i + 1, v]),
            color: "#ffd166",
          },
        ],
        { xt: tr("axCyc") },
      ),
    form: (p) => ({
      add: "+ Aggiungi un'istruzione",
      tag: tag(p, "⚙️"),
      cols: [
        {
          t: "sel",
          l: "Istruzione",
          o: [
            ["addx", "addx"],
            ["noop", "noop"],
          ],
          d: "addx",
          icons: ico(p, ["⚙️", "🔧", "🔩"]),
        },
        { t: "num", l: "Valore", d: "0", icons: ["🔢"] },
      ],
      to: (s) =>
        s.rows
          .map((r) => (r[0] == "noop" ? "noop" : "addx " + (r[1] || 0)))
          .join("\n"),
      from: (t) => ({
        rows: lines(t).map((l) => [
          l.trim().split(/\s+/)[0],
          l.trim().split(/\s+/)[1] || "0",
        ]),
      }),
    }),
  });

  defKind("mul", {
    def: {},
    ex: [
      "xmul(2,4)%&mul[3,7]!@^do_not_mul(5,5)+mul(32,64]then(mul(11,8)mul(8,5))",
      "mul(3,3)don't()mul(5,5)do()mul(2,2)",
    ],
    rules: () => ({
      it: "Un messaggio rovinato contiene istruzioni <code>mul(a,b)</code> valide (solo numeri e senza spazi) mescolate a rumore. <b>P1:</b> somma tutti i prodotti a×b. <b>P2:</b> <code>don't()</code> disattiva le moltiplicazioni successive e <code>do()</code> le riattiva: somma solo quelle attive.",
      en: "A corrupted message contains valid <code>mul(a,b)</code> instructions (digits only, no spaces) mixed with noise. <b>P1:</b> add up all products a×b. <b>P2:</b> <code>don't()</code> disables the following multiplications and <code>do()</code> enables them again: add only the active ones.",
    }),
    vis: {
      it: "Ogni barra è il prodotto di una moltiplicazione trovata; verde se attiva, grigia se disattivata.",
      en: "Each bar is the product of a multiplication found; green if active, grey if disabled.",
    },
    help: [
      "Incolla il messaggio rovinato (anche su più righe).",
      "Paste the corrupted message (several rows allowed).",
      "Somma di tutte le moltiplicazioni",
      "Sum of all multiplications",
      "Somma delle moltiplicazioni attive",
      "Sum of the active multiplications",
    ],
    ui: {
      it: { k_mul: "🟢 attiva · ⚪ disattivata" },
      en: { k_mul: "🟢 active · ⚪ disabled" },
    },
    fen: {
      "+ Aggiungi un pezzo di messaggio": "+ Add a piece of message",
      Messaggio: "Message",
    },
    f: (s) => {
      const r = mulParse(s);
      return [
        sum(r.map((x) => x.v)),
        sum(r.filter((x) => x.on).map((x) => x.v)),
      ];
    },
    v: (s) =>
      barChart(
        mulParse(s).map((x, i) => ({
          label: "#" + (i + 1),
          value: x.v,
          color: x.on ? "#2a9d8f" : "#6c8579",
        })),
      ) + `<p class="note">${tr("k_mul")}</p>`,
    form: (p) =>
      fList({
        add: "+ Aggiungi un pezzo di messaggio",
        tag: tag(p, "✉️"),
        l: "Messaggio",
        ph: "xmul(2,4)%&mul[3,7]",
        icons: ico(p, ["✉️", "📬", "📮"]),
      }),
  });
  function mulParse(s) {
    const t = s.replace(/\n/g, ""),
      out = [];
    let on = true;
    for (const m of t.matchAll(
      /mul\((\d{1,3}),(\d{1,3})\)|do\(\)|don't\(\)/g,
    )) {
      if (m[0] == "do()") on = true;
      else if (m[0] == "don't()") on = false;
      else out.push({ v: +m[1] * +m[2], on });
    }
    return out;
  }

  /* ---- equazioni con operatori ---- */
  const canMake = (t, a, cat) => {
    if (a.length > 14) throw 0;
    const go = (i, v) =>
      v > t
        ? false
        : i == a.length
          ? v == t
          : go(i + 1, v + a[i]) ||
            go(i + 1, v * a[i]) ||
            (cat && go(i + 1, +("" + v + a[i])));
    return a.length > 0 && go(1, a[0]);
  };
  defKind("equations", {
    def: {},
    ex: [
      "190: 10 19\n3267: 81 40 27\n83: 17 5\n156: 15 6\n7290: 6 8 6 15",
      "20: 4 5\n21: 3 7\n48: 4 8",
    ],
    rules: () => ({
      it: "Ogni riga ha un risultato e dei numeri: <code>risultato: a b c</code>. Si possono mettere tra i numeri operatori <code>+</code> e <code>×</code>, valutati da sinistra a destra (senza priorità). <b>P1:</b> somma i risultati delle righe realizzabili. <b>P2:</b> aggiungi l'operatore di concatenazione (12 e 3 → 123).",
      en: "Each row has a result and some numbers: <code>result: a b c</code>. Between the numbers you can put <code>+</code> and <code>×</code> operators, evaluated left to right (no precedence). <b>P1:</b> add up the results of the rows that can be made. <b>P2:</b> also allow the concatenation operator (12 and 3 → 123).",
    }),
    vis: {
      it: "Verde: realizzabile con + e ×; giallo: serve la concatenazione; rosso: impossibile.",
      en: "Green: possible with + and ×; yellow: needs concatenation; red: impossible.",
    },
    help: [
      "Una riga per equazione: risultato e numeri.",
      "One row per equation: result and numbers.",
      "Somma con + e ×",
      "Sum with + and ×",
      "Somma con la concatenazione",
      "Sum with concatenation",
    ],
    ui: {
      it: {
        k_eq: "Equazioni: + e × · serve concatenare · impossibili",
        k_e1: "Con + e ×",
        k_e2: "Solo concatenando",
        k_e3: "Impossibili",
      },
      en: {
        k_eq: "Equations: + and × · needs concatenation · impossible",
        k_e1: "With + and ×",
        k_e2: "Only by concatenating",
        k_e3: "Impossible",
      },
    },
    fen: {
      "+ Aggiungi un'equazione": "+ Add an equation",
      Risultato: "Result",
      Numeri: "Numbers",
    },
    f: (s) => {
      const r = rowsOf(s).map((l) => ints(l));
      return [
        sum(r.filter(([t, ...a]) => canMake(t, a, 0)).map((x) => x[0])),
        sum(r.filter(([t, ...a]) => canMake(t, a, 1)).map((x) => x[0])),
      ];
    },
    v: (s) => {
      const r = rowsOf(s).map((l) => ints(l)),
        a = r.filter(([t, ...x]) => canMake(t, x, 0)).length,
        b = r.filter(([t, ...x]) => canMake(t, x, 1)).length;
      return (
        donut([
          { label: tr("k_e1"), value: a, color: "#2a9d8f" },
          { label: tr("k_e2"), value: b - a, color: "#ffd166" },
          { label: tr("k_e3"), value: r.length - b, color: "#e63946" },
        ]) + `<p class="note">${tr("k_eq")}</p>`
      );
    },
    form: (p) => ({
      add: "+ Aggiungi un'equazione",
      tag: tag(p, "🧮"),
      cols: [
        { t: "num", l: "Risultato", d: "", icons: ico(p, ["🧮", "🎯", "🔢"]) },
        { t: "text", l: "Numeri", d: "", ph: "10 19", icons: ["➕", "✖️"] },
      ],
      to: (s) =>
        s.rows
          .filter((r) => String(r[0]).trim() && String(r[1]).trim())
          .map((r) => r[0] + ": " + String(r[1]).trim())
          .join("\n"),
      from: (t) => ({
        rows: lines(t).map((l) => [
          l.split(":")[0].trim(),
          (l.split(":")[1] || "").trim(),
        ]),
      }),
    }),
  });

  /* ---- sassi che si trasformano ---- */
  const blink = (a, n) => {
    let m = new Map();
    a.forEach((x) => m.set(x, (m.get(x) || 0) + 1));
    const tot = [sum([...m.values()])];
    for (let i = 0; i < n; i++) {
      const nx = new Map(),
        add = (k, v) => nx.set(k, (nx.get(k) || 0) + v);
      m.forEach((c, x) => {
        const t = String(x);
        if (x == 0) add(1, c);
        else if (t.length % 2 == 0)
          (add(+t.slice(0, t.length / 2), c), add(+t.slice(t.length / 2), c));
        else add(x * 2024, c);
      });
      m = nx;
      tot.push(sum([...m.values()]));
    }
    return tot;
  };
  defKind("stones", {
    def: { n1: 6, n2: 25 },
    ex: ["125\n17", "0\n1\n10\n99\n999"],
    rules: (p) => ({
      it: `Ogni sasso ha un numero. A ogni battito: 0 diventa 1; un numero con cifre pari si divide a metà (le cifre di sinistra e di destra); altrimenti il numero è moltiplicato per 2024. <b>P1:</b> quanti sassi dopo ${p.n1} battiti. <b>P2:</b> dopo ${p.n2} battiti.`,
      en: `Each stone has a number. At every blink: 0 becomes 1; a number with an even count of digits splits in half (left and right digits); otherwise the number is multiplied by 2024. <b>P1:</b> how many stones after ${p.n1} blinks. <b>P2:</b> after ${p.n2} blinks.`,
    }),
    vis: {
      it: "La curva è il numero di sassi dopo ogni battito.",
      en: "The curve is the number of stones after every blink.",
    },
    help: [
      "Un sasso per riga: scrivi il suo numero.",
      "One stone per row: type its number.",
      "Sassi dopo i battiti della Parte 1",
      "Stones after the Part 1 blinks",
      "Sassi dopo i battiti della Parte 2",
      "Stones after the Part 2 blinks",
    ],
    ui: {
      it: {
        k_stones: "Sassi dopo ogni battito",
        k_sc: "Sassi",
        axBlink: "battito",
      },
      en: {
        k_stones: "Stones after every blink",
        k_sc: "Stones",
        axBlink: "blink",
      },
    },
    fen: {
      "+ Aggiungi un sasso": "+ Add a stone",
      "Numero sul sasso": "Number on the stone",
    },
    f: (s, p) => {
      const a = ints(s),
        t = blink(a, p.n2);
      return [t[p.n1], t[p.n2]];
    },
    v: (s, p) =>
      trend(
        "k_stones",
        [{ name: tr("k_sc"), pts: blink(ints(s), p.n2), color: "#ffd166" }],
        { xt: tr("axBlink") },
      ),
    form: (p) =>
      fList({
        add: "+ Aggiungi un sasso",
        tag: tag(p, "🪨"),
        l: "Numero sul sasso",
        num: 1,
        ph: "125",
        icons: ico(p, ["🪨", "🔮", "💎"]),
      }),
  });

  /* ---- hash a scatole ---- */
  const hash = (t) =>
    [...t].reduce((h, c) => ((h + c.charCodeAt(0)) * 17) % 256, 0);
  const boxes = (steps) => {
    const b = Array.from({ length: 256 }, () => []);
    steps.forEach((st) => {
      const m = /^([a-z]+)([=-])(\d*)$/i.exec(st);
      if (!m) return;
      const bx = b[hash(m[1])],
        i = bx.findIndex((x) => x[0] == m[1]);
      if (m[2] == "-") i >= 0 && bx.splice(i, 1);
      else if (i >= 0) bx[i][1] = +m[3];
      else bx.push([m[1], +m[3]]);
    });
    return b;
  };
  defKind("hash", {
    def: {},
    ex: [
      "rn=1\ncm-\nqp=3\ncm=2\nqp-\npc=4\not=9\nab=5\npc-\npc=6\not=7",
      "ab=3\ncd=4\nab-\nab=8",
    ],
    rules: () => ({
      it: "<i>HASH</i> di un testo: parti da 0 e per ogni carattere somma il suo codice ASCII, moltiplica per 17 e prendi il resto della divisione per 256. <b>P1:</b> somma gli HASH di tutti i passi. <b>P2:</b> <code>etichetta=n</code> mette una lente di potenza n nella scatola HASH(etichetta) (sostituendola se c'è), <code>etichetta-</code> la toglie: somma (n. scatola + 1) × (posizione nella scatola) × potenza di ogni lente.",
      en: "The <i>HASH</i> of a text: start at 0 and for each character add its ASCII code, multiply by 17 and take the remainder of the division by 256. <b>P1:</b> add up the HASH of all steps. <b>P2:</b> <code>label=n</code> puts a lens of power n in box HASH(label) (replacing it if present), <code>label-</code> removes it: add (box number + 1) × (slot position) × power for every lens.",
    }),
    vis: {
      it: "Ogni barra è il valore HASH di un passo.",
      en: "Each bar is the HASH value of a step.",
    },
    help: [
      "Un passo per riga: etichetta=numero oppure etichetta-",
      "One step per row: label=number or label-",
      "Somma degli HASH",
      "Sum of the HASHes",
      "Potenza di focalizzazione",
      "Focusing power",
    ],
    ui: {
      it: { k_hash: "HASH di ogni passo (0–255)" },
      en: { k_hash: "HASH of each step (0–255)" },
    },
    fen: { "+ Aggiungi un passo": "+ Add a step", Passo: "Step" },
    f: (s) => {
      const st = L(s)
        .join(",")
        .split(",")
        .map((x) => x.trim())
        .filter(Boolean);
      return [
        sum(st.map(hash)),
        sum(
          boxes(st).map((b, i) =>
            sum(b.map((l, j) => (i + 1) * (j + 1) * l[1])),
          ),
        ),
      ];
    },
    v: (s) =>
      colChart(
        L(s)
          .join(",")
          .split(",")
          .map((x) => x.trim())
          .filter(Boolean)
          .map(hash),
      ) + `<p class="note">${tr("k_hash")}</p>`,
    form: (p) =>
      fList({
        add: "+ Aggiungi un passo",
        tag: tag(p, "🔑"),
        l: "Passo",
        ph: "rn=1",
        icons: ico(p, ["🔑", "🔍", "🔐"]),
      }),
  });

  /* ---- parentesi (stessi punteggi del giorno 7 del 2026, con altri pesi) ---- */
  const brRun = (s, w) => {
    const pairs = { ")": "(", "]": "[", "}": "{" },
      opens = { "(": ")", "[": "]", "{": "}" },
      errs = [],
      comps = [];
    rowsOf(s).forEach((l) => {
      const st = [];
      let bad = null;
      for (const c of l.replace(/[^()[\]{}]/g, "")) {
        if (opens[c]) st.push(c);
        else if (st.pop() !== pairs[c]) {
          bad = c;
          break;
        }
      }
      if (bad) errs.push(w[bad]);
      else if (st.length)
        comps.push(
          st.reverse().reduce((a, c) => a * 5 + ")]}".indexOf(opens[c]) + 1, 0),
        );
    });
    comps.sort((a, b) => a - b);
    return { errs, comps };
  };
  defKind("brackets", {
    def: { w: { ")": 3, "]": 57, "}": 1197 } },
    ex: ["([{}])\n(]\n{[(\n[({(", "(()\n{[}]\n[[{}]]"],
    rules: (p) => ({
      it: `Ogni riga è una sequenza di parentesi <code>( ) [ ] { }</code>. Una riga <i>corrotta</i> chiude una parentesi con quella sbagliata: la prima chiusura errata vale ${p.w[")"]} per <code>)</code>, ${p.w["]"]} per <code>]</code>, ${p.w["}"]} per <code>}</code>. <b>P1:</b> somma i punti delle righe corrotte. <b>P2:</b> le righe <i>incomplete</i> si completano chiudendo tutto: il punteggio parte da 0 e per ogni chiusura aggiunta diventa ×5 + (1 per <code>)</code>, 2 per <code>]</code>, 3 per <code>}</code>); il risultato è il valore mediano.`,
      en: `Each row is a sequence of brackets <code>( ) [ ] { }</code>. A <i>corrupted</i> row closes a bracket with the wrong one: the first wrong closing is worth ${p.w[")"]} for <code>)</code>, ${p.w["]"]} for <code>]</code>, ${p.w["}"]} for <code>}</code>. <b>P1:</b> add up the points of the corrupted rows. <b>P2:</b> <i>incomplete</i> rows are completed by closing everything: the score starts at 0 and for every closing added becomes ×5 + (1 for <code>)</code>, 2 for <code>]</code>, 3 for <code>}</code>); the result is the median value.`,
    }),
    vis: {
      it: "Le barre rosse sono le righe corrotte (punti di errore), le verdi quelle incomplete (punti di completamento).",
      en: "Red bars are corrupted rows (error points), green ones are incomplete rows (completion points).",
    },
    help: [
      "Tocca le parentesi per scrivere ogni riga.",
      "Tap the brackets to write each row.",
      "Punti degli errori",
      "Error points",
      "Punteggio mediano di completamento",
      "Median completion score",
    ],
    ui: {
      it: { k_br: "🔴 errore · 🟢 completamento" },
      en: { k_br: "🔴 error · 🟢 completion" },
    },
    fen: {
      "+ Aggiungi una riga": "+ Add a row",
      "Tocca le parentesi": "Tap the brackets",
    },
    f: (s, p) => {
      const r = brRun(s, p.w);
      return [sum(r.errs), r.comps.length ? r.comps[r.comps.length >> 1] : "—"];
    },
    v: (s, p) => {
      const r = brRun(s, p.w);
      return (
        barChart([
          ...r.errs.map((v, i) => ({
            label: "🔴" + (i + 1),
            value: v,
            color: "#e63946",
          })),
          ...r.comps.map((v, i) => ({
            label: "🟢" + (i + 1),
            value: v,
            color: "#2a9d8f",
          })),
        ]) + `<p class="note">${tr("k_br")}</p>`
      );
    },
    form: (p) =>
      rowsTxt({
        add: "+ Aggiungi una riga",
        tag: tag(p, "🧩"),
        cols: [
          {
            t: "br",
            l: "Tocca le parentesi",
            d: "",
            icons: ico(p, ["🧩", "🔗", "🔐"]),
          },
        ],
      }),
  });
})();
