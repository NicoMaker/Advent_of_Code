/* Giorno 7 — logica: lettura dei dati e soluzione (Parte 1 e Parte 2) */
const br = (l) => {
  const m = { ")": "(", "]": "[", "}": "{" },
    st = [];
  for (const c of l) {
    if ("([{".includes(c)) st.push(c);
    else if (st.pop() !== m[c]) return ["bad", 0];
  }
  return st.length ? ["inc", st.length] : ["ok", 0];
};

registerDay(7, {
  f: (s) => {
    const r = L(s).map(br),
      i = r
        .filter((x) => x[0] == "inc")
        .map((x) => x[1])
        .sort((a, b) => a - b);
    return [
      r.filter((x) => x[0] == "ok").length,
      i.length ? i[i.length >> 1] : 0,
    ];
  },
});
