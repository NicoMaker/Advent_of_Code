/* Giorno 23 — logica: lettura dei dati e soluzione (Parte 1 e Parte 2) */
const circle23 = (s) => {
  const [h = "", ...r] = L(s),
    k = /^\d+$/.test(h.trim()) ? +h.trim() : 0,
    names = r.map((x) => x.trim()).filter(Boolean);
  if (k < 1) throw new Error("la prima riga è K");
  if (!names.length || names.length > 200)
    throw new Error("da 1 a 200 folletti");
  const play = (grow) => {
    const c = names.slice(),
      out = [];
    for (let i = 0, step = k; c.length > 1; step += grow) {
      i = (i + step - 1) % c.length;
      out.push(c.splice(i, 1)[0]);
    }
    return out.concat(c);
  };
  return { a: play(0), b: play(1) };
};

registerDay(23, {
  f: (s) => {
    const { a, b } = circle23(s);
    return [a.at(-1), b.at(-1)];
  },
});
