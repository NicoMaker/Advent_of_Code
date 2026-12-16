/* Modulo a gruppi (giorno 1: una renna con tanti carichi) */
function drawGroups(box, change) {
  const F = this.F;
  this.st.groups.forEach((g, gi) => {
    const card = mk("div", "frow grp"),
      top = mk("div", "gtop");
    /* il testo del gruppo segue l'icona del suo primo carico */
    const base = F.tag(gi),
      path = `group:${gi}:0`,
      tag = mk("span", "tag", rowTag(this, base, path, F.itemIcons, gi));
    Object.assign(tag.dataset, { base, path, index: gi });
    top.append(tag);
    const rm = mk("button", "x", "✕");
    rm.title = tr("remove");
    rm.onclick = () => {
      shiftIconPrefs(this, "group", gi);
      this.st.groups.splice(gi, 1);
      change();
    };
    top.append(rm);
    card.append(top);
    const items = mk("div", "items");
    g.forEach((v, vi) => {
      const it = mk("div", "item"),
        inp = mk("input");
      inp.type = "number";
      inp.inputMode = "numeric";
      inp.placeholder = "1000";
      inp.value = v;
      inp.setAttribute("aria-label", fx(F.item) + " " + (vi + 1));
      const icon = iconPicker(
        this,
        F.itemIcons,
        `group:${gi}:${vi}`,
        fx(F.item),
      );
      inp.oninput = () => {
        g[vi] = inp.value;
        this.out();
      };
      inp.onkeydown = (e) => {
        if (e.key !== "Enter") return;
        e.preventDefault();
        ai.click();
      };
      const x = mk("button", "x sm", "✕");
      x.title = tr("remove");
      x.onclick = () => {
        shiftIconPrefs(this, `group:${gi}`, vi);
        g.splice(vi, 1);
        change();
      };
      if (icon) it.append(icon);
      it.append(inp, x);
      items.append(it);
    });
    card.append(items);
    const ai = mk("button", "back additem", fx(F.addItem));
    ai.onclick = () => {
      g.push("");
      change();
      const l = box.querySelectorAll(".grp")[gi].querySelectorAll("input");
      l[l.length - 1].focus();
    };
    card.append(ai);
    box.append(card);
  });
  const a = mk("button", "btn add", fx(F.add));
  a.onclick = () => {
    this.st.groups.push([""]);
    change();
  };
  box.append(a);
  return;
}
