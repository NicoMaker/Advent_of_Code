/* Giorno 15 — logica: lettura dei dati e soluzione (Parte 1 e Parte 2) */
/* Vin brulé: prima riga = litri da versare, poi una botte per riga (capacità in litri).
   Ogni botte si usa tutta o per niente; botti uguali sono botti diverse.
   P1 = quanti sottoinsiemi di botti sommano esattamente i litri,
   P2 = quanti di questi usano il minor numero possibile di botti.
   Si conta con la programmazione dinamica: dp[i][k][t] = modi di scegliere k delle prime i botti per t litri */
const BARREL_MAX = 25,
  BARREL_LITERS = 2000;

let barrelCache = [null, null]; // [testo, risultato]: f() e v() non rifanno il calcolo

const barrels = (s) => {
  if (barrelCache[0] === s) return barrelCache[1];
  const [h = "", ...r] = L(s),
    T = /^\d+$/.test(h.trim()) ? +h.trim() : 0;
  if (T < 1)
    throw new Error(
      "la prima riga deve essere i litri da versare (un numero intero positivo)",
    );
  if (T > BARREL_LITERS) throw new Error(`massimo ${BARREL_LITERS} litri`);
  const C = r
    .map((x) => x.trim())
    .filter((x) => /^\d+$/.test(x) && +x > 0)
    .map(Number);
  if (C.length < 1) throw new Error("serve almeno 1 botte");
  if (C.length > BARREL_MAX) throw new Error(`massimo ${BARREL_MAX} botti`);

  const n = C.length,
    W = T + 1,
    dp = [new Float64Array((n + 1) * W)];
  dp[0][0] = 1;
  C.forEach((c, i) => {
    const a = dp[i],
      b = Float64Array.from(a); // parte da "senza la botte i"
    for (let k = 0; k < n; k++)
      for (let t = 0; t + c <= T; t++) b[(k + 1) * W + t + c] += a[k * W + t];
    dp.push(b);
  });

  const byK = Array.from({ length: n + 1 }, (_, k) => dp[n][k * W + T]),
    tot = byK.reduce((a, v) => a + v, 0),
    kmin = byK.findIndex((v) => v > 0);

  /* un esempio con il minor numero di botti (ricostruito all’indietro) */
  const pick = [];
  if (kmin > 0) {
    let k = kmin,
      t = T;
    for (let i = n; i > 0 && k > 0; i--) {
      const c = C[i - 1];
      if (t >= c && dp[i - 1][(k - 1) * W + t - c] > 0) {
        pick.push(i - 1);
        k--;
        t -= c;
      }
    }
    pick.reverse();
  }

  const res = { T, C, tot, byK, kmin, pick };
  barrelCache = [s, res];
  return res;
};

registerDay(15, {
  f: (s) => {
    const { tot, byK, kmin } = barrels(s);
    return [tot, kmin < 0 ? tr("v15none") : byK[kmin]];
  },
});
