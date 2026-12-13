/* Giorno 12 — logica: lettura dei dati e soluzione (Parte 1 e Parte 2) */
/* Giro di Babbo Natale: "A to B = km" → percorso più corto e più lungo che tocca ogni città una volta */
const trip = (s) => {
  const E = new Map(),
    C = [];
  L(s).forEach((l) => {
    const m = l.match(/^(.+?)\s+(?:to|a)\s+(.+?)\s*=\s*(\d+)\s*$/i);
    if (!m) return;
    const a = m[1].trim(),
      b = m[2].trim();
    [a, b].forEach((c) => C.includes(c) || C.push(c));
    E.set(a + "\0" + b, +m[3]);
    E.set(b + "\0" + a, +m[3]);
  });
  if (C.length < 2) throw new Error("servono almeno 2 città");
  if (C.length > 9) throw new Error("massimo 9 città");
  let best = null,
    worst = null;
  const go = (path, legs, d) => {
    if (path.length == C.length) {
      const r = { d, path: path.slice(), legs: legs.slice() };
      if (!best || d < best.d) best = r;
      if (!worst || d > worst.d) worst = r;
      return;
    }
    for (const c of C) {
      const e = path.includes(c) ? undefined : E.get(path.at(-1) + "\0" + c);
      if (e === undefined) continue;
      path.push(c);
      legs.push(e);
      go(path, legs, d + e);
      path.pop();
      legs.pop();
    }
  };
  C.forEach((c) => go([c], [], 0));
  if (!best) throw new Error("nessun percorso completo");
  return { best, worst };
};

registerDay(12, {
  f: (s) => {
    const { best, worst } = trip(s);
    return [best.d, worst.d];
  },
});
