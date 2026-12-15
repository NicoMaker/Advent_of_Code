/* Costanti e parsing dell’input */
let YEAR = 2026;
const YEARS = Array.from({ length: 10 }, (_, i) => 2017 + i);
const DAY_ICONS = [
  "🎄",
  "🎁",
  "⭐",
  "🦌",
  "⛄",
  "🔔",
  "🧦",
  "❄️",
  "🍬",
  "🕯️",
  "🛷",
  "🧤",
  "🧸",
  "🍪",
  "☕",
  "🧝",
  "🎅",
  "🪵",
  "🏠",
  "🌟",
  "🪄",
  "🧩",
  "📦",
  "🛎️",
  "🎉",
];
const ICON_OPTIONS = [...new Set(DAY_ICONS)];
const dayIconKey = (year, day) => `aoc-icon-${year}-${day}`;
const dayDetailKey = (year, day, field) => `aoc-${field}-${year}-${day}`;
function dayIcon(n, year = YEAR) {
  try {
    const savedIcon = localStorage.getItem(dayIconKey(year, n));
    if (ICON_OPTIONS.includes(savedIcon)) return savedIcon;
  } catch (e) {}
  return DAY_ICONS[(n - 1) % DAY_ICONS.length];
}
function setDayIcon(n, icon, year = YEAR) {
  if (!ICON_OPTIONS.includes(icon)) return;
  try {
    localStorage.setItem(dayIconKey(year, n), icon);
  } catch (e) {}
}
function dayDetail(n, field, fallback, year = YEAR) {
  try {
    return localStorage.getItem(dayDetailKey(year, n, field)) ?? fallback;
  } catch (e) {
    return fallback;
  }
}
function setDayDetail(n, field, value, year = YEAR) {
  try {
    localStorage.setItem(dayDetailKey(year, n, field), value);
  } catch (e) {}
}
function iconOptions(selected) {
  return ICON_OPTIONS.map(
    (icon) =>
      `<option value="${icon}"${icon == selected ? " selected" : ""}>${icon}</option>`,
  ).join("");
}
function officialDayTitle(n, year = YEAR) {
  return YEAR_INFO[year]?.titles?.[n - 1] ?? null;
}

/* ===== utilità ===== */
const L = (s) =>
    s
      .trim()
      .split(/\r?\n/)
      .map((x) => x.trimEnd()),
  N = (s) => L(s).map(Number),
  esc = (s) =>
    s.replace(/[<>&]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" })[c]);

/* mappa di cifre 0-9: ignora tutto ciò che non è una cifra e riempie le righe corte */
const digitMap = (s) => {
  const r = L(s)
      .map((x) => x.replace(/\D/g, ""))
      .filter(Boolean),
    w = Math.max(0, ...r.map((x) => x.length));
  return r.map((x) => x.padEnd(w, "9"));
};

const p2 = (v) => String(v).padStart(2, "0");
