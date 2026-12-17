/* Giorno 20 — logica: lettura dei dati e soluzione (Parte 1 e Parte 2) */
const letter20 = (s) => {
  const [h = "", ...r] = L(s);
  if (!/^-?\d+$/.test(h.trim())) throw new Error("la prima riga è la chiave");
  const k = ((+h.trim() % 26) + 26) % 26,
    out = r.map((l) =>
      l.replace(/[a-z]/gi, (c) => {
        const base = c <= "Z" ? 65 : 97;
        return String.fromCharCode(
          base + ((c.charCodeAt(0) - base - k + 26) % 26),
        );
      }),
    ),
    freq = Array(26).fill(0);
  for (const c of out.join("").toUpperCase()) {
    const i = c.charCodeAt(0) - 65;
    if (i >= 0 && i < 26) freq[i]++;
  }
  return { out, freq, sum: freq.reduce((a, v, i) => a + v * (i + 1), 0) };
};

registerDay(20, {
  f: (s) => {
    const { out, sum } = letter20(s);
    return [out.join(" ").trim() || "—", sum];
  },
});
