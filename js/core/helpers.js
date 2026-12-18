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
const EXTRA_ICONS = [
  "🎶",
  "🍫",
  "🥛",
  "🧣",
  "🎿",
  "⛷️",
  "🐧",
  "🔥",
  "❤️",
  "🚀",
  "🎮",
  "💻",
  "🤖",
  "🧮",
  "🔍",
  "🏆",
  "🎯",
  "🔑",
  "💡",
  "🧠",
  "📅",
  "🗺️",
  "🧭",
  "🎲",
  "🌈",
  "🌙",
  "☃️",
  "🦃",
  "🥕",
  "🍊",
  "🍎",
  "🧁",
  "🎂",
  "🥇",
  "🐻",
  "🦊",
  "🐱",
  "🐶",
];
const ICON_OPTIONS = [...new Set([...DAY_ICONS, ...EXTRA_ICONS])];
/* qualsiasi emoji/simbolo va bene: niente spazi né caratteri HTML, max 8 caratteri */
const validIcon = (v) =>
  typeof v == "string" &&
  [...v].length > 0 &&
  [...v].length <= 8 &&
  !/[\s<>&"'`]/.test(v);
const dayIconKey = (year, day) => `aoc-icon-${year}-${day}`;
const dayDetailKey = (year, day, field) => `aoc-${field}-${year}-${day}`;
function dayIcon(n, year = YEAR) {
  try {
    const savedIcon = localStorage.getItem(dayIconKey(year, n));
    if (validIcon(savedIcon)) return savedIcon;
  } catch (e) {}
  return DAY_ICONS[(n - 1) % DAY_ICONS.length];
}
function setDayIcon(n, icon, year = YEAR) {
  icon = (icon ?? "").trim();
  if (!validIcon(icon)) return;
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
/* campo "scrivi o incolla la tua emoji" accanto al menu */
const iconCustomInput = () =>
  `<input class="icon-custom" type="text" maxlength="16" autocomplete="off" placeholder="✍️ emoji…" aria-label="emoji">`;
function iconOptions(selected) {
  const list = ICON_OPTIONS.includes(selected)
    ? ICON_OPTIONS
    : [selected, ...ICON_OPTIONS];
  return list
    .map(
      (icon) =>
        `<option value="${icon}"${icon == selected ? " selected" : ""}>${icon}</option>`,
    )
    .join("");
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
