/* Meccaniche dei puzzle: ogni "kind" ha la logica (f), il disegno (v), il modulo (form) e i testi it/en.
   I file di un giorno (days/<anno>/<gruppo>/N/) li usano con i propri parametri, titolo ed esempio. */
const KIND = {};
function defKind(id, k) {
  KIND[id] = k;
  if (k.ui) addUI(k.ui);
  if (k.fen) addFormEN(k.fen);
}
const ints = (s) => (String(s).match(/-?\d+/g) || []).map(Number);
const rowsInts = (s) =>
  L(s)
    .map(ints)
    .filter((r) => r.length);
const sum = (a) => a.reduce((x, y) => x + y, 0);
const hsl = (h, l) => `hsl(${h} 45% ${l}%)`;
/* righe con più campi: "a b c" ⇄ [a, b, c] */
const fRows = ({ add, tag, cols, sep = " " }) => ({
  add,
  tag,
  cols,
  to: (s) =>
    s.rows
      .filter((r) => r.every((v) => String(v).trim() !== ""))
      .map((r) => r.map((v) => String(v).trim()).join(sep))
      .join("\n"),
  from: (t) => ({
    rows: lines(t).map((l) => {
      const parts = l.trim().split(sep == " " ? /\s+/ : sep),
        n = cols.length;
      return cols.map((c, i) =>
        i == n - 1 ? parts.slice(i).join(sep) : (parts[i] ?? c.d ?? ""),
      );
    }),
  }),
});
/* una colonna sola: una riga = un dato */
const fList = ({ add, tag, l, icons, ph, num, d = "" }) =>
  rowsTxt({
    add,
    tag,
    cols: [{ t: num ? "num" : "text", l, d, ph, icons }],
  });
/* mappa a caselle */
const fGrid = ({ vals, show = {}, icons, def, hint, write }) => ({
  grid: 1,
  vals: [...vals],
  show,
  icons,
  def,
  hint,
  write,
});
/* disegno di un percorso (x,y) come linea SVG */
const pathSvg = (pts, marks = []) => {
  const X = pts.map((p) => p[0]),
    Y = pts.map((p) => p[1]),
    a = Math.min(...X) - 1,
    b = Math.min(...Y) - 1,
    w = Math.max(...X) - a + 1,
    h = Math.max(...Y) - b + 1;
  let g = "";
  for (let i = 0; i <= w; i++)
    g += `<line class="gl" x1="${i}" y1="0" x2="${i}" y2="${h}" vector-effect="non-scaling-stroke"/>`;
  for (let j = 0; j <= h; j++)
    g += `<line class="gl" x1="0" y1="${j}" x2="${w}" y2="${j}" vector-effect="non-scaling-stroke"/>`;
  const pl = pts.map((p) => `${p[0] - a},${p[1] - b}`).join(" ");
  const dots = marks
    .map(
      ([x, y, c]) => `<circle cx="${x - a}" cy="${y - b}" r=".4" fill="${c}"/>`,
    )
    .join("");
  return `<svg class="ch" viewBox="0 0 ${w} ${h}">${g}<polyline points="${pl}" fill="none" stroke="#ffd166" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/>${dots}</svg>`;
};
/* mappa colorata: righe di testo → griglia */
const heat = (rows, fn) => grid(rows, fn);
