/* <aoc-day n="3">: pagina di un giorno — 1 dati, 2 risultato, 3 disegno */
customElements.define(
  "aoc-day",
  class extends HTMLElement {
    connectedCallback() {
      const n = (this.n = +this.getAttribute("n")),
        q = D[n - 1],
        base = LANG == "en" ? DAYEN[n] : q,
        x = {
          t: dayDetail(n, "title_" + LANG, base.t),
          d: dayDetail(n, "description_" + LANG, base.d),
        },
        ex = LANG == "en" && q.exen ? q.exen : q.ex,
        /* se i dati sono ancora l'esempio dell'altra lingua, mostra quello della lingua attuale (Roma a Milano ⇄ Rome to Milan) */
        text = [q.ex, q.exen].includes(DAYTEXT[n])
          ? ex
          : (DAYTEXT[n] ?? saved(n) ?? ex),
        guide = DAYVIS[n]?.[LANG] ?? "";
      this.innerHTML = `<aoc-nav n="${n}"></aoc-nav>
  <section class="card day-intro"><aoc-status n="${n}"></aoc-status><aoc-natale></aoc-natale><h2>${dayIcon(n)} ${tr("day")} ${n}: ${x.t}</h2><p>${x.d}</p><p class="note">${tr("orig")}</p><label class="icon-picker">${tr("chooseIcon", `${tr("day")} ${n}`)}<select aria-label="${tr("chooseIcon", `${tr("day")} ${n}`)}">${iconOptions(dayIcon(n))}</select></label><details class="day-edit-box"><summary class="note">✏️ ${tr("editDay")}</summary><form class="day-edit"><label>${tr("editTitle")}<input name="title" maxlength="80" required></label><label>${tr("editDescription")}<textarea name="description" rows="5" maxlength="1200" required></textarea></label><button class="btn" type="submit">${tr("saveDetails")}</button><span class="save-status" role="status" aria-live="polite"></span></form></details><aoc-links n="${n}"></aoc-links>
   <button class="back statement-open" type="button" aria-haspopup="dialog">📝 ${tr("summary")}</button>
   <dialog class="statement-dialog" aria-labelledby="statement-title">
    <form method="dialog"><button class="back statement-close" aria-label="${tr("close")}">×</button></form>
    <h2 id="statement-title">${tr("summaryTitle")}</h2>
    <div class="statement-grid">
     <section lang="it"><h3>Italiano · ${q.t}</h3><p>${q.d}</p></section>
     <section lang="en"><h3>English · ${DAYEN[n].t}</h3><p>${DAYEN[n].d}</p></section>
    </div>
    ${
      q.extra
        ? `<p class="note">✨ ${tr("extraDay")}</p>`
        : `<p class="note">${q.insp ? tr("inspired", q.insp, YEAR) + " " : ""}${tr("summaryNote")}</p>
    <a class="statement-link" href="https://adventofcode.com/${YEAR}/day/${n}" target="_blank" rel="noopener noreferrer">${tr("summaryLink")}</a>`
    }
   </dialog></section>
  <section class="card day-data"><b class="step"><span class="step-n">1</span>${tr("yourdata")}</b><p class="hint">👉 ${dh(n, 0)}</p><aoc-form></aoc-form>
   <div class="bar"><button class="back ex">${tr("reload")}</button><button class="back clr">${tr("clear")}</button></div>
   <details><summary class="note">${tr("adv")}</summary><textarea spellcheck="false"></textarea><button class="btn go">${tr("apply")}</button></details></section>
  <section class="day-result"><b class="step"><span class="step-n">2</span>${tr("result")}</b>
  <div class="res"><div><span>⭐ ${tr("p1")}</span><b class="p1"></b><em>${dh(n, 1)}</em></div><div><span>⭐⭐ ${tr("p2")}</span><b class="p2"></b><em>${dh(n, 2)}</em></div></div></section>
  <section class="card visualization-card day-viz"><b class="step"><span class="step-n">3</span>${tr("draw")}</b><div class="chart-guide"><strong>${tr("chartReading")}</strong><p>${guide}</p></div><div class="viz"></div></section>
  <aoc-foot n="${n}"></aoc-foot>`;
      const $ = (s) => this.querySelector(s),
        ta = $(".day-data details textarea"),
        form = $("aoc-form"),
        statement = $("dialog.statement-dialog");
      const ed = $(".day-edit");
      ed.elements.title.value = x.t;
      ed.elements.description.value = x.d;
      ed.onsubmit = (event) => {
        event.preventDefault();
        const t = ed.elements.title.value.trim(),
          de = ed.elements.description.value.trim();
        if (!t || !de) return;
        setDayDetail(n, "title_" + LANG, t);
        setDayDetail(n, "description_" + LANG, de);
        route();
      };
      $(".icon-picker select").onchange = (event) => {
        setDayIcon(n, event.target.value);
        route();
      };
      $(".statement-open").onclick = () => statement.showModal();
      statement.addEventListener("click", (event) => {
        if (event.target === statement) statement.close();
      });
      const load = (t) => {
        ta.value = DAYTEXT[n] = t;
        save(n, t);
        form.init(n, t, (v) => {
          ta.value = DAYTEXT[n] = v;
          save(n, v);
          this.run();
        });
        this.run();
      };
      $(".ex").onclick = () => {
        load(ex);
        save(n, null);
      };
      $(".clr").onclick = () => {
        const F = FORMS[n];
        load(F.grid ? Array(4).fill(F.vals[0].repeat(6)).join("\n") : "");
      };
      /* tocca un risultato per copiarlo */
      this.querySelectorAll(".res b").forEach((b) => {
        b.title = tr("copyTip");
        b.onclick = () => {
          navigator.clipboard?.writeText(b.textContent).catch(() => {});
          b.dataset.copied = tr("copied");
          setTimeout(() => delete b.dataset.copied, 1400);
        };
      });
      $(".go").onclick = () => load(ta.value);
      load(text);
    }
    run() {
      const q = D[this.n - 1],
        s = this.querySelector(".day-data details textarea").value,
        $ = (x) => this.querySelector(x);
      const F = FORMS[this.n];
      if (!F.grid && !s.trim()) {
        $(".p1").textContent = $(".p2").textContent = "—";
        $(".viz").innerHTML = `<p class="note">${tr("empty")}</p>`;
        return;
      }
      try {
        const [a, b] = q.f(s);
        pop($(".p1"), a);
        pop($(".p2"), b);
        {
          const v = $(".viz");
          if (!v._d) {
            v._d = 1;
            v.classList.add("in");
            setTimeout(() => v.classList.remove("in"), 900);
          }
        }
        $(".viz").innerHTML = q
          .v(s)
          .replace(/§(\w+)(?:\|([^§]*))?§/g, (m, k, v) => tr(k, v));
      } catch (e) {
        $(".p1").textContent = $(".p2").textContent = "🤔";
        $(".viz").textContent = tr("bad");
      }
    }
  },
);
