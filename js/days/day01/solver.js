/* Giorno 1 — logica: lettura dei dati e soluzione (Parte 1 e Parte 2) */
registerDay(1, {
  f: (s) => {
    const g = s
      .trim()
      .split(/\n\s*\n/)
      .map((b) => b.split("\n").reduce((a, x) => a + +x, 0))
      .sort((a, b) => b - a);
    return [g[0], g[0] + (g[1] || 0) + (g[2] || 0)];
  },
});
