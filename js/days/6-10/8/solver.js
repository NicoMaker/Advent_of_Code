/* Giorno 8 — logica: lettura dei dati e soluzione (Parte 1 e Parte 2) */
registerDay(8, {
  f: (s) => {
    const a = N(s);
    let p = 0,
      q = 0;
    for (let i = 1; i < a.length; i++) if (a[i] > a[i - 1]) p++;
    for (let i = 3; i < a.length; i++) if (a[i] > a[i - 3]) q++;
    return [p, q];
  },
});
