/* Giorno 14 — logica: lettura dei dati e soluzione (Parte 1 e Parte 2) */
/* Biscotti di Natale: ogni riga è "Nome cap dur sap cons cal" (valori per cucchiaino, anche negativi).
   La ricetta usa esattamente 100 cucchiaini. Punteggio = cap × dur × sap × cons (ognuna è la somma
   valore × cucchiaini, e vale 0 se negativa; le calorie non contano).
   P1 = punteggio massimo, P2 = punteggio massimo con esattamente 500 calorie */
const COOKIE_TOTAL = 100,
  COOKIE_KCAL = 500;

let cookieCache = [null, null]; // [testo, risultato]: f() e v() non rifanno il calcolo

const cookies = (s) => {
  if (cookieCache[0] === s) return cookieCache[1];
  const I = [];
  L(s).forEach((l) => {
    const m = l.trim().match(/^(\S+)((?:\s+[+-]?\d+){5})\s*$/);
    if (m) I.push({ n: m[1], v: m[2].trim().split(/\s+/).map(Number) });
  });
  if (I.length < 2) throw new Error("servono almeno 2 ingredienti");
  if (I.length > 5) throw new Error("massimo 5 ingredienti");

  const n = I.length,
    q = Array(n).fill(0),
    acc = Array.from({ length: n + 1 }, () => [0, 0, 0, 0, 0]),
    byK = new Map(); // calorie → miglior punteggio
  let a = null,
    b = null;

  const score = (t) =>
    t[0] > 0 && t[1] > 0 && t[2] > 0 && t[3] > 0
      ? t[0] * t[1] * t[2] * t[3]
      : 0;

  const leaf = () => {
    const t = acc[n],
      s = score(t);
    if (!a || s > a.s) a = { s, q: q.slice(), t: t.slice() };
    if (s > (byK.get(t[4]) ?? 0)) byK.set(t[4], s);
    if (t[4] == COOKIE_KCAL && (!b || s > b.s))
      b = { s, q: q.slice(), t: t.slice() };
  };

  const go = (i, left) => {
    const v = I[i].v,
      from = acc[i],
      to = acc[i + 1];
    if (i == n - 1) {
      q[i] = left;
      for (let k = 0; k < 5; k++) to[k] = from[k] + left * v[k];
      leaf();
      return;
    }
    for (let c = 0; c <= left; c++) {
      q[i] = c;
      for (let k = 0; k < 5; k++) to[k] = from[k] + c * v[k];
      go(i + 1, left - c);
    }
  };
  go(0, COOKIE_TOTAL);

  const res = {
    I,
    a,
    b,
    byK: [...byK].sort((x, y) => x[0] - y[0]),
  };
  cookieCache = [s, res];
  return res;
};

registerDay(14, {
  f: (s) => {
    const { a, b } = cookies(s);
    return [a.s, b ? b.s : tr("v14none")];
  },
});
