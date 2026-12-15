/* Giorno 6 — logica: lettura dei dati e soluzione (Parte 1 e Parte 2) */
const find6 = (a) => {
  let p = null,
    t = null;
  for (let i = 0; i < a.length; i++)
    for (let j = i + 1; j < a.length; j++) {
      if (a[i] + a[j] == 50 && !p) p = [a[i], a[j]];
      for (let k = j + 1; k < a.length; k++)
        if (a[i] + a[j] + a[k] == 50 && !t) t = [a[i], a[j], a[k]];
    }
  return { p, t };
};

registerDay(6, {
  f: (s) => {
    const { p, t } = find6(N(s));
    return [p ? p[0] * p[1] : "—", t ? t[0] * t[1] * t[2] : "—"];
  },
});
