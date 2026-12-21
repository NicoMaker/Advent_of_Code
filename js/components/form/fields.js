/* Campi del modulo: mk (crea elemento), field (testo/numero/select), brField (parentesi) */
const mk = (tag, cls, txt) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (txt != null) e.textContent = txt;
  return e;
};

function loadIconPrefs(n) {
  try {
    const prefs = JSON.parse(
      localStorage.getItem(`aoc-icons-${YEAR}-${n}`) ||
        (YEAR == DEFAULT_YEAR
          ? localStorage.getItem("aoc-icons-" + n)
          : null) ||
        "{}",
    );
    return prefs && typeof prefs == "object" && !Array.isArray(prefs)
      ? prefs
      : {};
  } catch (e) {
    return {};
  }
}

function saveIconPrefs(form) {
  try {
    localStorage.setItem(
      `aoc-icons-${YEAR}-${form.n}`,
      JSON.stringify(form.iconPrefs),
    );
  } catch (e) {}
}

function shiftIconPrefs(form, path, removed) {
  const prefix = path + ":",
    next = {};
  Object.entries(form.iconPrefs).forEach(([key, value]) => {
    if (!key.startsWith(prefix)) {
      next[key] = value;
      return;
    }
    const rest = key.slice(prefix.length),
      separator = rest.indexOf(":"),
      index = Number(separator < 0 ? rest : rest.slice(0, separator)),
      suffix = separator < 0 ? "" : rest.slice(separator);
    if (!Number.isInteger(index) || index < removed) {
      next[key] = value;
    } else if (index > removed) {
      next[prefix + (index - 1) + suffix] = value;
    }
  });
  form.iconPrefs = next;
  saveIconPrefs(form);
}

/* icona valida per una riga: una della lista oppure QUALSIASI emoji scritta dall'utente */
const chosenIcon = (form, icons, path) =>
  icons?.length && validIcon(form.iconPrefs[path])
    ? form.iconPrefs[path]
    : null;

/* testo di una riga: icona scelta + numero (es. "🎁 2") */
function rowTag(form, text, path, icons, index) {
  const chosen = chosenIcon(form, icons, path);
  if (!text) return `${chosen ?? icons?.[0] ?? "•"} ${index + 1}`;
  return chosen ? text.replace(/^[^\p{L}\p{N}\s]+/u, chosen) : text;
}

function iconPicker(form, icons, path, label) {
  if (!icons?.length) return null;
  const wrap = mk("span", "icon-wrap"),
    picker = mk("select", "field-icon"),
    custom = mk("input", "field-icon-custom"),
    description = tr("chooseIcon", label),
    CUSTOM = "__custom__";
  picker.setAttribute("aria-label", description);
  picker.title = description;
  custom.type = "text";
  custom.maxLength = 16;
  custom.autocomplete = "off";
  custom.placeholder = "✍️";
  custom.hidden = true;
  custom.setAttribute("aria-label", description);
  const addOption = (icon, before) => {
    const option = mk("option", "", icon);
    option.value = icon;
    before ? picker.insertBefore(option, before) : picker.append(option);
    return option;
  };
  icons.forEach((icon) => addOption(icon));
  const other = addOption("✍️", null);
  other.value = CUSTOM;
  other.title = description;
  const show = (icon) => {
    if (![...picker.options].some((o) => o.value == icon))
      addOption(icon, other);
    picker.value = icon;
  };
  show(chosenIcon(form, icons, path) ?? icons[0]);
  const apply = (icon) => {
    form.iconPrefs[path] = icon;
    saveIconPrefs(form);
    /* aggiorna subito il testo della riga collegata a questa icona */
    const tag = picker.closest(".frow")?.querySelector(".tag");
    if (tag?.dataset.path == path)
      tag.textContent = rowTag(
        form,
        tag.dataset.base,
        path,
        icons,
        +tag.dataset.index,
      );
    if (path == "grid")
      form.querySelectorAll(".gc.on").forEach((cell) => (cell.value = icon));
  };
  picker.onchange = () => {
    if (picker.value == CUSTOM) {
      /* "✍️": scrivi o incolla la tua emoji */
      show(chosenIcon(form, icons, path) ?? icons[0]);
      custom.hidden = false;
      custom.value = "";
      custom.focus();
      return;
    }
    custom.hidden = true;
    apply(picker.value);
  };
  const commit = () => {
    const icon = custom.value.trim();
    custom.hidden = true;
    if (!validIcon(icon)) return;
    show(icon);
    apply(icon);
  };
  custom.onchange = commit;
  custom.onblur = () => (custom.hidden = true);
  custom.onkeydown = (e) => {
    if (e.key == "Enter") {
      e.preventDefault();
      commit();
    }
    if (e.key == "Escape") custom.hidden = true;
  };
  wrap.append(picker, custom);
  return wrap;
}

function fieldLabel(c, form, path, icons = c.icons, fieldId) {
  const label = mk("small");
  if (fieldId) {
    const text = mk("label", "", fx(c.l));
    text.htmlFor = fieldId;
    label.append(text);
  } else {
    label.append(document.createTextNode(fx(c.l)));
  }
  const picker = iconPicker(form, icons, path, fx(c.l));
  if (picker) label.append(picker);
  return label;
}

function brField(c, val, set, form, path) {
  const w = mk("div", "fld brf");
  w.append(fieldLabel(c, form, path));
  let v = val || "";
  const tiles = mk("div", "tiles"),
    pal = mk("div", "brs"),
    show = () => {
      tiles.replaceChildren();
      [...v].forEach((ch, k) => {
        const t = mk(
          "button",
          "tile " + ("([{".includes(ch) ? "op" : "cl"),
          ch,
        );
        t.type = "button";
        t.title = tr("remove");
        t.onclick = () => {
          v = v.slice(0, k) + v.slice(k + 1);
          show();
          set(v);
        };
        tiles.append(t);
      });
      if (!v) tiles.append(mk("span", "note", "…"));
    };
  [..."()[]{}"].forEach((ch) => {
    const x = mk("button", "bb", ch);
    x.type = "button";
    x.onclick = () => {
      v += ch;
      show();
      set(v);
    };
    pal.append(x);
  });
  const u = mk("button", "bb", "⌫");
  u.type = "button";
  u.onclick = () => {
    v = v.slice(0, -1);
    show();
    set(v);
  };
  pal.append(u);
  show();
  w.append(tiles, pal);
  return w;
}

function field(c, val, set, form, path) {
  if (c.t == "br") return brField(c, val, set, form, path);
  const w = mk("div", "fld");
  let i;
  if (c.t == "sel") {
    i = mk("select");
    c.o.forEach(([v, t]) => {
      const o = mk("option", "", fx(t));
      o.value = v;
      i.append(o);
    });
    i.value = val;
  } else {
    i = mk("input");
    i.type = c.t == "num" ? "number" : "text";
    if (c.t == "num") i.inputMode = "numeric";
    i.placeholder = fx(c.ph || "");
    i.value = val ?? "";
  }
  const fieldId = `aoc-field-${form.n}-${path.replaceAll(":", "-")}`;
  i.id = fieldId;
  const label = fieldLabel(c, form, path, c.icons, fieldId);
  w.append(label);
  i.oninput = () => set(i.value);
  w.append(i);
  return w;
}
