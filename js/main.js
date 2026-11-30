/* ==========================================================================
   main.js — render desde data.js + animaciones (GSAP, ScrollTrigger, Lenis)
   Si GSAP no carga, la página se ve completa igualmente (sin animación).
   ========================================================================== */
(() => {
  const SITE = window.SITE || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const get = (obj, path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), obj);
  const root = document.documentElement;
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };

  /* ======================================================================
     1. Contenido desde data.js
     ====================================================================== */
  $$("[data-bind]").forEach((n) => {
    const v = get(SITE, n.dataset.bind);
    if (typeof v === "string" && v) n.textContent = v;
  });
  if (SITE.name) {
    $$('[data-name="first"]').forEach((n) => (n.textContent = SITE.name.first));
    $$('[data-name="last"]').forEach((n) => (n.textContent = SITE.name.last));
    $("#hero-title").textContent = SITE.name.full;
  }
  const photo = $(".hero__photo");
  const android = $(".hero__android");
  const img = SITE.hero && SITE.hero.image;
  if (img) {
    photo.alt = img.alt;
    photo.srcset = `${img.srcSmall} 640w, ${img.src} ${img.width}w`;
    photo.src = img.src;
    if (img.android) {
      android.srcset = `${img.androidSmall} 640w, ${img.android} ${img.width}w`;
      android.src = img.android;
    }
  }
  if (SITE.contact && SITE.contact.cvPdf) $$("[data-cv-link]").forEach((a) => (a.href = SITE.contact.cvPdf));

  // Frase grande: cada palabra en su "ventana" para poder subirla; *x* = acento serif
  const stmt = $("[data-statement]");
  if (stmt && SITE.statement) {
    stmt.textContent = "";
    SITE.statement.split(/(\*[^*]+\*)/).forEach((chunk) => {
      if (!chunk) return;
      const accent = chunk.startsWith("*");
      chunk.replace(/\*/g, "").split(/\s+/).forEach((w) => {
        if (!w) return;
        const wrap = el("span", "wrap");
        wrap.append(el("span", accent ? "w accent" : "w", w));
        stmt.append(wrap, " ");
      });
    });
  }

  // Filas de texto gigante detrás de la firma
  const rows = $$("[data-marquee]");
  const fillRow = (row) => {
    const words = (SITE.marquee && SITE.marquee[row.dataset.marquee]) || [];
    if (!words.length) return;
    row.textContent = "";
    const seq = () => {
      const f = document.createDocumentFragment();
      words.forEach((w) => { f.append(el("span", null, w), el("i", null, "·")); });
      return f;
    };
    // Rellenar hasta superar el ancho de pantalla y duplicar para el bucle infinito
    do row.append(seq()); while (row.scrollWidth < innerWidth * 1.2 && row.childNodes.length < 60);
    row.append(...[...row.childNodes].map((n) => n.cloneNode(true)));
  };
  rows.forEach(fillRow);

  // Texto con *acentos* → <em> (serif turquesa)
  const richInto = (node, str) => {
    node.textContent = "";
    String(str).split(/(\*[^*]+\*)/).forEach((ch) => {
      if (!ch) return;
      node.append(ch.startsWith("*") ? el("em", null, ch.slice(1, -1)) : ch);
    });
  };
  $$("[data-rich]").forEach((n) => { const v = get(SITE, n.dataset.rich); if (v) richInto(n, v); });
  const pad = (n) => String(n).padStart(2, "0");

  /* ---------- 02 · Trayectoria: un capítulo (nivel) por etapa ---------- */
  // Ilustraciones de cada nivel (trazo, 48×48)
  const ART = {
    gamepad: '<path d="M14 18h20a9 9 0 0 1 8.7 6.7l2 8A6 6 0 0 1 35 38l-4-4H17l-4 4a6 6 0 0 1-9.7-5.3l2-8A9 9 0 0 1 14 18z"/><path d="M14 24v6M11 27h6"/><circle cx="31" cy="25" r="1.6"/><circle cx="35" cy="29" r="1.6"/><path d="M24 18v-5a3 3 0 0 1 3-3h3"/>',
    flask: '<path d="M19 6h10M21 6v12L9 38a3 3 0 0 0 2.6 4.5h24.8A3 3 0 0 0 39 38L27 18V6"/><path d="M14 30h20"/><circle cx="21" cy="35" r="1.6"/><circle cx="28" cy="37" r="1.2"/><path d="M33 10l3-3M37 14h3"/>',
    university: '<path d="M4 18 24 8l20 10-20 10z"/><path d="M12 22v10c0 3 5.4 6 12 6s12-3 12-6V22"/><path d="M44 18v12"/><circle cx="44" cy="32" r="2"/>',
    nodes: '<circle cx="24" cy="10" r="5"/><circle cx="9" cy="36" r="5"/><circle cx="39" cy="36" r="5"/><circle cx="24" cy="27" r="3"/><path d="M24 15v9M21.5 28.6 13 33.5M26.5 28.6l8.5 4.9M14 36h20"/>',
    ball: '<circle cx="24" cy="24" r="17"/><path d="M24 7c-6 5-8 11-8 17s2 12 8 17M24 7c6 5 8 11 8 17s-2 12-8 17M8 18c5 3 11 4 16 4s11-1 16-4M8 30c5-3 11-4 16-4s11 1 16 4"/>',
    briefcase: '<rect x="5" y="14" width="38" height="26" rx="4"/><path d="M17 14v-3a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M5 25h38"/><rect x="20" y="22" width="8" height="6" rx="1.5"/><path d="M36 5l2-3M41 9l3-1"/>',
    brain: '<path d="M24 10a6 6 0 1 0-11.8 1.6A8 8 0 0 0 8 26a8 8 0 0 0 4 13.2A6 6 0 0 0 24 38z"/><path d="M24 10a6 6 0 1 1 11.8 1.6A8 8 0 0 1 40 26a8 8 0 0 1-4 13.2A6 6 0 0 1 24 38z"/><path d="M24 10v28M17 20h3l2 4M31 20h-3l-2 4M16 30h4M28 30h4"/>',
  };
  const jTrack = $("[data-journey]");
  const chaptersData = SITE.timeline || [];
  if (jTrack) {
    chaptersData.forEach((c, i) => {
      const li = el("li", "chapter");
      li.style.setProperty("--c", c.color || "var(--acc)");
      li.dataset.color = c.color || "#00F0C0";
      const yr = el("span", "chapter__year");
      yr.setAttribute("aria-hidden", "true");
      yr.append(el("span", null, c.year));

      const body = el("div", "chapter__body");
      const idx = el("p", "chapter__idx");
      if (c.future) li.classList.add("is-future");
      if (c.future && !(chaptersData[i - 1] || {}).future) li.classList.add("is-first-future");
      const lvlBadge = el("span", "lvl", c.future ? "Objetivo" : `Nivel ${pad(i + 1)}`);
      idx.append(lvlBadge, el("b", null, c.year), el("span", "chapter__tag", c.tag || ""));
      const h = el("h3", "chapter__title");
      richInto(h, c.title);
      const xp = el("div", "xp");
      xp.setAttribute("aria-hidden", "true");
      const xpBar = el("i");
      xpBar.style.setProperty("--p", ((i + 1) / chaptersData.length).toFixed(3));
      xp.append(el("span", null, "Progreso"), xpBar, el("span", null, `${Math.round(((i + 1) / chaptersData.length) * 100)}%`));
      const fut = el("p", "chapter__future");
      fut.append(el("span", "pulse"), "Próximo paso · aún por conseguir");
      body.append(idx, h, el("p", "chapter__text", c.text), c.future ? fut : xp);

      const art = el("div", "chapter__art");
      art.setAttribute("aria-hidden", "true");
      art.innerHTML = `<i class="ring ring--1"></i><i class="ring ring--2"></i><i class="ring ring--3"></i>
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ART[c.icon] || ART.nodes}</svg>`;

      const term = el("div", "term");
      term.setAttribute("aria-hidden", "true");
      const bar = el("div", "term__bar");
      bar.append(el("i"), el("i"), el("i"), el("span", null, "marcos@esi:~"));
      const pre = el("pre");
      (c.code || []).forEach((line, k, arr) => {
        const ln = el("span", "ln");
        if (line.startsWith("$ ")) ln.append(el("span", "p", "$ "), line.slice(2));
        else ln.append(line);
        if (k === arr.length - 1) ln.append(el("span", "caret"));
        pre.append(ln);
      });
      term.append(bar, pre);
      const side = el("div", "chapter__side");
      side.append(art, term);
      li.append(yr, body, side);
      if (c.future && !(chaptersData[i - 1] || {}).future) {
        const gate = el("div", "today-gate"); gate.setAttribute("aria-hidden", "true");
        const sp = el("span"); sp.append(el("i", null, "← Conseguido"), el("i", null, "Objetivos →"));
        gate.append(el("b", null, "HOY"), sp); li.append(gate);
      }
      jTrack.append(li);
    });
    // Mapa de niveles: punto + año + etiqueta
    const ticks = $("[data-journey-ticks]");
    // Marca de "hoy": separa lo conseguido del futuro
    const firstFut = chaptersData.findIndex((c) => c.future);
    if (firstFut > 0) {
      const map = ticks.closest(".journey__map");
      const pos = (firstFut - 0.5) / (chaptersData.length - 1);
      map.style.setProperty("--today", pos.toFixed(4));
      const today = el("span", "journey__today", "Hoy");
      map.append(today, el("span", "journey__futlbl", "Objetivos"));
    }
    chaptersData.forEach((c, i) => {
      const li = el("li");
      li.style.setProperty("--c", c.color || "var(--acc)");
      li.append(el("i"), el("b", null, c.year), el("span", null, c.tag || ""));
      li.dataset.i = i;
      if (c.future) li.classList.add("is-future");
      ticks.append(li);
    });
  }

  /* ---------- 03 · Proyectos ---------- */
  const grid = $("[data-projects]");
  (SITE.projects || []).forEach((p, i) => {
    if (!grid) return;
    const card = el("article", i === 0 ? "pcard pcard--feature" : "pcard");
    card.tabIndex = 0;
    card.setAttribute("aria-labelledby", `pname-${i}`);

    const media = el("div", "pcard__media");
    if (p.image) {
      const im = el("img");
      im.src = `${p.image}.webp`;
      im.srcset = `${p.image}-640.webp 640w, ${p.image}.webp 1200w`;
      im.sizes = i === 0 ? "(max-width: 900px) 100vw, 95vw" : "(max-width: 900px) 100vw, 48vw";
      im.width = 1200; im.height = 750; im.loading = "lazy"; im.decoding = "async";
      im.alt = `Captura de ${p.name}`;
      media.append(im);
    }
    const top = el("div", "pcard__top");
    top.append(
      el("span", "pcard__num", pad(i + 1)),
      el("span", /^En (desarrollo|crecimiento)/.test(p.status) ? "pill pill--live" : "pill", p.status || ""),
      el("span", "pcard__year", p.year)
    );
    const body = el("div", "pcard__body");
    const name = el("h3", "pcard__name", p.name);
    name.id = `pname-${i}`;
    const reveal = el("div", "pcard__reveal");
    const inner = el("div");
    const tags = el("ul", "tags");
    (p.tags || []).forEach((t) => tags.append(el("li", null, t)));
    const foot = el("div", "pcard__foot");
    if (p.link) {
      const a = el("a", "pcard__link");
      a.href = p.link; a.target = "_blank"; a.rel = "noopener";
      a.append(p.linkLabel || "Ver proyecto", el("i", null, "↗"));
      a.setAttribute("aria-label", `${p.linkLabel || "Ver proyecto"}: ${p.name} (se abre en otra pestaña)`);
      foot.append(a);
    }
    if (p.slug) {
      const open = el("button", "pcard__open");
      open.type = "button";
      open.dataset.case = p.slug;
      open.append("Ver proyecto", el("i", null, "→"));
      open.setAttribute("aria-label", `Ver el proyecto ${p.name} completo`);
      foot.prepend(open);
      card.dataset.case = p.slug;
      card.style.setProperty("--pa", p.accent || "var(--acc)");
    }
    inner.append(el("p", "pcard__desc", p.tagline), tags, foot);
    reveal.append(inner);
    body.append(el("p", "pcard__ctx", p.context || ""), name, reveal);
    card.append(media, el("div", "pcard__glare"), top, body);
    grid.append(card);
  });

  const statsEl = null;
  (SITE.stats || []).forEach((s) => {
    if (!statsEl) return;
    const box = el("div", "stat");
    const dd = el("dd");
    const num = el("span", "stat__num", String(s.value));
    num.dataset.to = s.value;
    dd.append(num);
    if (s.suffix) dd.append(el("sup", null, s.suffix));
    box.append(dd, el("dt", null, s.label));
    statsEl.append(box);
  });

  /* ---------- 04 · Currículum ---------- */
  const facts = $("[data-facts]");
  ((SITE.cv && SITE.cv.facts) || []).forEach((f) => {
    const d = el("div");
    d.append(el("dt", null, f.label), el("dd", null, f.value));
    facts && facts.append(d);
  });
  const edu = $("[data-education]");
  (SITE.education || []).forEach((e) => {
    const li = el("li");
    const box = el("div");
    box.append(el("h4", null, e.title), el("p", null, e.place));
    li.append(el("time", null, e.period), box);
    edu && edu.append(li);
  });
  const exp = $("[data-experience]");
  if (exp) {
    if ((SITE.experience || []).length) {
      const ol = el("ol", "cv-rows");
      SITE.experience.forEach((e) => {
        const li = el("li");
        const box = el("div");
        box.append(el("h4", null, e.title), el("p", null, e.place));
        li.append(el("time", null, e.period), box);
        ol.append(li);
      });
      exp.append(ol);
    } else {
      const box = el("div", "cv-empty");
      const txt = el("div");
      const sub = el("span", null, "Si tu empresa tiene un hueco, ");
      const a = el("a", null, "hablemos");
      a.href = "#contacto";
      sub.append(a, ".");
      txt.append(el("strong", null, "Abierto a prácticas y al programa FORTE · 2027"), sub);
      box.append(el("span", "pulse"), txt);
      exp.append(box);
    }
  }
  // Iconos de trazo (24×24) para grupos, soft skills y próximos pasos
  const ICONS = {
    code: '<path d="m8 6-6 6 6 6"/><path d="m16 6 6 6-6 6"/>',
    layout: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
    database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    server: '<rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h.01M7 17.5h.01"/>',
    tools: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
    flame: '<path d="M12 22c4 0 7-2.8 7-7 0-4-3-6.5-4-10-2 2-2.5 4-2.5 4S10 7 9 3C6.5 6 5 9.5 5 15c0 4.2 3 7 7 7z"/><path d="M12 22c-1.7 0-3-1.3-3-3 0-2 1.5-3 3-5 1.5 2 3 3 3 5 0 1.7-1.3 3-3 3z"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 21a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18.5 14.5a6.5 6.5 0 0 1 3 6.5"/>',
    puzzle: '<path d="M9 3h4a2 2 0 1 1 3 0h3v5a2 2 0 1 0 0 3v5h-5a2 2 0 1 1-3 0H6v-5a2 2 0 1 0 0-3V3z"/>',
    zap: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    handshake: '<path d="m11 17 2 2a1.4 1.4 0 0 0 2-2"/><path d="m14 14 2.5 2.5a1.4 1.4 0 0 0 2-2l-3.9-3.9a2 2 0 0 0-2.8 0l-.9.9a1.4 1.4 0 0 1-2-2L11.6 6.8a3 3 0 0 1 4 0L19 9.5h3M2 9.5h3l5 5"/><path d="M2 4v9M22 4v9"/>',
    rocket: '<path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2-.1-2.8a2.1 2.1 0 0 0-2.9-.2z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22 22 0 0 1-4 2z"/><path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"/>',
    brain: '<path d="M12 5a3 3 0 1 0-5.9.8A4 4 0 0 0 4 13a4 4 0 0 0 2 6.6A3 3 0 0 0 12 19z"/><path d="M12 5a3 3 0 1 1 5.9.8A4 4 0 0 1 20 13a4 4 0 0 1-2 6.6A3 3 0 0 1 12 19z"/><path d="M12 5v14"/>',
  };
  Object.assign(ICONS, {
    cap: '<path d="M2 9 12 4l10 5-10 5z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    pin: '<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    car: '<path d="M5 16V11l2-5h10l2 5v5"/><path d="M3 16h18v3H3z"/><circle cx="7.5" cy="13" r="1"/><circle cx="16.5" cy="13" r="1"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
  });
  const icon = (name, color) => {
    const t = el("span", "ico");
    t.style.setProperty("--c", color || "var(--acc)");
    t.setAttribute("aria-hidden", "true");
    t.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ICONS.code}</svg>`;
    return t;
  };

  // Cada bloque del CV: baldosa con su icono y color
  $$(".cv-block[data-icon]").forEach((b) => {
    const t = $(".cv-block__title", b);
    if (t && !t.querySelector(".ico")) t.prepend(icon(b.dataset.icon, getComputedStyle(b).getPropertyValue("--bc").trim()));
  });
  // Datos clave con icono
  const FACT_ICONS = [[/ubica/i, "pin"], [/dispon/i, "calendar"], [/objetiv/i, "target"], [/carn/i, "car"], [/área|area/i, "layers"]];
  $$("[data-facts] > div").forEach((d) => {
    const lab = d.querySelector("dt").textContent;
    const m = FACT_ICONS.find(([re]) => re.test(lab));
    d.prepend(icon(m ? m[1] : "target", "#07110F"));
  });

  const nextEl = $("[data-next]");
  (SITE.nextSteps || []).forEach((n) => {
    if (!nextEl) return;
    const li = el("li", "next__item");
    li.style.setProperty("--c", n.color);
    const box = el("div");
    box.append(el("time", null, n.period), el("h4", null, n.title), el("p", null, n.text));
    li.append(icon(n.icon, n.color), box);
    nextEl.append(li);
  });

  const lvl = (l) => (/^avanzado/i.test(l) ? 3 : /alto/i.test(l) ? 2 : 1);
  const skillsEl = $("[data-skills]");
  (SITE.skills || []).forEach((g) => {
    if (!skillsEl) return;
    const box = el("div", "skill-group");
    box.style.setProperty("--c", g.color || "var(--acc)");
    const head = el("div", "skill-group__head");
    head.append(icon(g.icon, g.color), el("h4", null, g.group), el("span", "skill-group__count", pad(g.items.length)));
    const ul = el("ul");
    g.items.forEach((s) => {
      const li = el("li");
      if (lvl(s.level) === 3) li.className = "is-top";
      const logos = el("span", "logos");
      logos.setAttribute("aria-hidden", "true");
      (s.icons || []).forEach((ic) => {
        const im = el("img");
        im.src = `assets/icons/${ic}.svg`; im.alt = ""; im.width = 20; im.height = 20; im.loading = "lazy";
        logos.append(im);
      });
      const m = el("i", "meter");
      m.dataset.lv = lvl(s.level);
      m.setAttribute("role", "img");
      m.setAttribute("aria-label", s.level);
      m.append(el("b"), el("b"), el("b"));
      li.append(logos, el("span", "skill__name", s.name), m);
      ul.append(li);
    });
    box.append(head, ul);
    skillsEl.append(box);
  });
  const softs = $("[data-softs]");
  (SITE.softSkills || []).forEach((s) => {
    const li = el("li");
    li.style.setProperty("--c", s.color || "var(--acc)");
    const txt = el("div");
    txt.append(el("h4", null, s.name), el("p", null, s.text));
    li.append(icon(s.icon, s.color), txt);
    softs && softs.append(li);
  });
  const langs = $("[data-languages]");
  const CEFR = ["A1", "A2", "B1", "B2", "C1", "C2"];
  (SITE.languages || []).forEach((l) => {
    if (!langs) return;
    const box = el("div", "lang");
    const head = el("div", "lang__head");
    head.append(el("span", "lang__name", l.name), el("span", "lang__level", l.level));
    box.append(head);
    if (l.note) box.append(el("p", "lang__note", l.note));
    const native = /nativ/i.test(l.level);
    const got = CEFR.indexOf((l.level.match(/[ABC][12]/) || [])[0]);
    const doing = CEFR.indexOf(((l.note || "").match(/[ABC][12]/) || [])[0]);
    const scale = el("div", "cefr");
    scale.setAttribute("aria-hidden", "true");
    CEFR.forEach((c, k) => scale.append(el("span", native || k <= got ? "on" : k === doing ? "doing" : null, c)));
    box.append(scale);
    langs.append(box);
  });

  /* ---------- 05 · Contacto y pie ---------- */
  const email = (SITE.contact && SITE.contact.email) || "";
  if (email) {
    $$("[data-email-link]").forEach((a) => (a.href = `mailto:${email}`));
    $$("[data-email]").forEach((s) => (s.textContent = email));
  }
  // LinkedIn: cuando exista, se pone la URL en data.js y el icono se activa solo
  $$("[data-linkedin]").forEach((a) => {
    if (SITE.contact && SITE.contact.linkedin) {
      a.href = SITE.contact.linkedin; a.target = "_blank"; a.rel = "noopener";
      a.classList.remove("soc--soon"); a.dataset.tip = "LinkedIn"; a.setAttribute("aria-label", "LinkedIn (se abre en otra pestaña)");
    } else a.addEventListener("click", (e) => e.preventDefault());
  });

  // Formulario de contacto: se envía sin salir de la página (FormSubmit);
  // si falla, abre el correo del visitante con todo rellenado.
  const cform = $("[data-cform]");
  if (cform) {
    $$("input, textarea", cform).forEach((f) => f.addEventListener("input", () => {
      const c = f.closest(".cfield"); if (c && c.classList.contains("is-bad")) { c.classList.remove("is-bad"); const e = cform.querySelector("#err-" + f.name); if (e) e.textContent = ""; }
    }));
    const status = $(".cform__status", cform);
    const btn = $("button[type=submit]", cform);
    cform.addEventListener("submit", async (e) => {
      e.preventDefault();
      // Validación propia (sin los avisos del navegador)
      const msgs = { nombre: "Dime cómo te llamas", email: "Necesito un email válido para responderte", mensaje: "Escribe un mensaje" };
      let firstBad = null;
      $$("input[required], textarea[required]", cform).forEach((f) => {
        const err = cform.querySelector("#err-" + f.name);
        const bad = !f.value.trim() || (f.type === "email" && !f.validity.valid);
        f.closest(".cfield").classList.toggle("is-bad", bad);
        f.setAttribute("aria-invalid", bad ? "true" : "false");
        if (err) err.textContent = bad ? msgs[f.name] : "";
        if (bad && !firstBad) firstBad = f;
      });
      if (firstBad) {
        firstBad.focus();
        cform.classList.remove("shake"); void cform.offsetWidth; cform.classList.add("shake");
        return;
      }
      const data = Object.fromEntries(new FormData(cform));
      if (data._honey) return;
      btn.disabled = true; status.className = "cform__status"; status.textContent = "Enviando…";
      try {
        const r = await fetch(cform.action, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
        if (!r.ok) throw new Error(r.status);
        cform.reset();
        status.classList.add("is-ok"); status.textContent = "¡Mensaje enviado! Te respondo lo antes posible.";
      } catch (err) {
        const body = `${data.mensaje}\n\n— ${data.nombre}${data.empresa ? " · " + data.empresa : ""} (${data.email})`;
        location.href = `mailto:${email}?subject=${encodeURIComponent("Contacto desde tu web")}&body=${encodeURIComponent(body)}`;
        status.textContent = "Abriendo tu correo para enviarlo…";
      } finally { btn.disabled = false; }
    });
  }
  const copyBtn = $("[data-copy]");
  if (copyBtn) {
    const label = copyBtn.querySelector("span");
    copyBtn.addEventListener("click", () => {
      const done = (t) => {
        label.textContent = t;
        copyBtn.classList.add("is-copied");
        setTimeout(() => { label.textContent = "Copiar email"; copyBtn.classList.remove("is-copied"); }, 2200);
      };
      if (navigator.clipboard) navigator.clipboard.writeText(email).then(() => done("¡Copiado!"), () => done("Cópialo a mano"));
      else done("Cópialo a mano");
    });
  }
  const sigSrc = $(".sig-ink");
  const sigCopy = $("[data-sig-copy]");
  if (sigSrc && sigCopy) sigCopy.setAttribute("d", sigSrc.getAttribute("d"));
  $$("[data-year]").forEach((n) => (n.textContent = new Date().getFullYear()));
  const clock = $("[data-clock]");
  if (clock) {
    const fmt = new Intl.DateTimeFormat("es-ES", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Madrid" });
    const tickClock = () => (clock.textContent = fmt.format(new Date()));
    tickClock();
    setInterval(tickClock, 20000);
  }
  // El PDF del CV se enlaza en todos los botones
  if (SITE.contact && SITE.contact.cvPdf) $$("[data-cv-link]").forEach((a) => (a.href = SITE.contact.cvPdf));

  /* ======================================================================
     Ficha de proyecto (pantalla completa) — #proyecto/<slug>
     ====================================================================== */
  const STACK_NAMES = {
    react: "React", typescript: "TypeScript", vite: "Vite", tailwindcss: "Tailwind", supabase: "Supabase",
    postgresql: "PostgreSQL", stripe: "Stripe", vercel: "Vercel", python: "Python", linux: "Linux",
    gnubash: "Bash", git: "Git", openjdk: "Java 21", springboot: "Spring Boot", angular: "Angular", mysql: "MySQL",
    youtube: "YouTube Shorts", tiktok: "TikTok", instagram: "Instagram Reels",
  };
  const caseEl = $("#case");
  const projects = (SITE.projects || []).filter((p) => p.slug);
  let caseIdx = -1, slideIdx = 0, lastFocus = null;

  // Texto oscuro o blanco según lo claro que sea el color del proyecto
  const inkOn = (hex) => {
    const m = /^#?([0-9a-f]{6})$/i.exec(hex || ""); if (!m) return "#07110F";
    const n = parseInt(m[1], 16), r = (n >> 16) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
    return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.42 ? "#07110F" : "#FFFFFF";
  };
  function buildCase(i) {
    const p = projects[i];
    const nxt = projects[(i + 1) % projects.length];
    caseEl.style.setProperty("--pa", p.accent || "var(--acc)");
    caseEl.style.setProperty("--pa-ink", inkOn(p.accent));
    caseEl.innerHTML = "";
    const imgSet = (src) => /gallery\//.test(src) ? [`${src}-800.webp`, `${src}.webp`, "800w", "1600w"] : [`${src}-640.webp`, `${src}.webp`, "640w", "1200w"];

    // ---- Barra superior
    const top = el("div", "case__top");
    const back = el("button", "case__back"); back.type = "button"; back.dataset.close = "";
    back.append(el("i", null, "←"), "Proyectos");
    const nav = el("div", "case__nav");
    const prev = el("button", "case__arrow", "←"); prev.type = "button"; prev.dataset.go = "-1"; prev.setAttribute("aria-label", "Proyecto anterior");
    const next = el("button", "case__arrow", "→"); next.type = "button"; next.dataset.go = "1"; next.setAttribute("aria-label", "Proyecto siguiente");
    nav.append(prev, el("span", "case__count", `${pad(i + 1)} / ${pad(projects.length)}`), next);
    const close = el("button", "case__close"); close.type = "button"; close.dataset.close = ""; close.setAttribute("aria-label", "Cerrar proyecto");
    close.append(el("i"), el("i"));
    top.append(back, nav, close);

    // ---- HERO: portada a sangre + título gigante + maqueta 3D flotante
    const hero = el("header", "cx-hero");
    const bg = el("div", "cx-hero__bg"); bg.setAttribute("aria-hidden", "true");
    const bgi = el("img"); [bgi.src] = imgSet(p.image); bgi.alt = ""; bg.append(bgi);
    const num = el("span", "cx-hero__num", pad(i + 1)); num.setAttribute("aria-hidden", "true");
    const txt = el("div", "cx-hero__txt");
    const meta = el("p", "case__meta");
    meta.append(el("span", /^En (desarrollo|crecimiento)/.test(p.status) ? "pill pill--live" : "pill", p.status), el("span", null, p.context), el("b", null, p.year));
    const h = el("h2", "cx-hero__title"); h.id = "case-title";
    p.name.split(" ").forEach((w, k, arr) => { const s = el("span", "cx-w", w); h.append(s); if (k < arr.length - 1) h.append(" "); });
    const sub = el("p", "cx-hero__sub"); richInto(sub, p.headline || "");
    const ctas = el("div", "cx-hero__cta");
    if (p.link) {
      const a = el("a", "btn btn--primary cx-btn"); a.href = p.link; a.target = "_blank"; a.rel = "noopener";
      a.append(el("span", null, `${p.linkLabel || "Ver proyecto"} ↗`)); ctas.append(a);
    }
    const toGal = el("button", "btn btn--ghost"); toGal.type = "button"; toGal.dataset.scroll = "gal";
    toGal.append(el("span", null, "Ver galería ↓")); ctas.append(toGal);
    if (p.logo) { const bl = el("img", "cx-hero__brand"); bl.src = p.logo; bl.alt = `Logo de ${p.name}`; txt.append(bl); }
    txt.append(meta, h, sub);
    if (p.app) {
      const ap = el("button", "cx-apppill"); ap.type = "button"; ap.dataset.scroll = "app";
      ap.append(el("span", "pulse"), el("b", null, p.app.status), ` ${p.app.name}: app de IA para crear vídeos ↓`);
      txt.append(ap);
    }
    txt.append(ctas);

    const stageWrap = el("div", "cx-hero__mock"); stageWrap.setAttribute("aria-hidden", "true");
    const mock = el("div", "cx-mock");
    const bar = el("div", "cx-mock__bar"); bar.append(el("i"), el("i"), el("i"), el("span", null, p.link ? p.link.replace(/^https?:\/\//, "") : `${p.slug}.local`));
    const mi = el("img"); const s0 = imgSet(p.image); mi.src = s0[1]; mi.alt = "";
    mock.append(bar, mi);
    stageWrap.append(mock);
    // logos flotando alrededor
    p.stack.slice(0, 4).forEach((s, k) => {
      const f = el("span", "cx-float"); f.style.setProperty("--k", k);
      const im = el("img"); im.src = `assets/icons/${s}.svg`; im.alt = ""; f.append(im, STACK_NAMES[s] || s);
      stageWrap.append(f);
    });
    hero.append(bg, num, txt, stageWrap);

    // ---- Datos clave en baldosas
    const facts = el("dl", "cx-facts");
    p.facts.forEach((f, k) => { const d = el("div", k === 0 ? "is-hl" : ""); d.append(el("dt", null, f.label), el("dd", null, f.value)); facts.append(d); });

    // ---- Galería grande
    const gal = el("section", "gal"); gal.id = "cx-gal"; gal.setAttribute("aria-label", "Galería de imágenes");
    const ghead = el("div", "cx-sec cx-sec--gal"); ghead.append(el("span", null, "01"), el("h3", null, "Galería"));
    const stage = el("div", "gal__stage");
    const track = el("div", "gal__track");
    p.gallery.forEach((g, k) => {
      const fig = el("figure", "gal__slide"); const im = el("img"); const s = imgSet(g.src);
      im.src = s[1]; im.srcset = `${s[0]} ${s[2]}, ${s[1]} ${s[3]}`; im.sizes = "100vw";
      im.alt = `${p.name}: ${g.caption}`; im.loading = k ? "lazy" : "eager"; im.decoding = "async";
      fig.append(im); track.append(fig);
    });
    const gp = el("button", "gal__btn gal__btn--prev"); gp.type = "button"; gp.dataset.slide = "-1"; gp.setAttribute("aria-label", "Imagen anterior");
    const gn = el("button", "gal__btn gal__btn--next"); gn.type = "button"; gn.dataset.slide = "1"; gn.setAttribute("aria-label", "Imagen siguiente");
    gp.innerHTML = gn.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    const prog = el("div", "gal__prog"); prog.append(el("i"));
    stage.append(track, prog);
    const frame = el("div", "gal__frame"); frame.append(stage, gp, gn);
    const gbar = el("div", "gal__bar");
    const cap = el("p", "gal__cap"); cap.setAttribute("aria-live", "polite");
    const thumbs = el("div", "gal__thumbs");
    p.gallery.forEach((g, k) => {
      const t = el("button", "gal__thumb"); t.type = "button"; t.dataset.to = k; t.setAttribute("aria-label", `Ver imagen ${k + 1}: ${g.caption}`);
      const ti = el("img"); ti.src = imgSet(g.src)[0]; ti.alt = ""; ti.loading = "lazy"; t.append(ti); thumbs.append(t);
    });
    gbar.append(cap, thumbs);
    gal.append(ghead, frame, gbar);

    // ---- El reto: banda de color a todo lo ancho
    const reto = el("section", "cx-reto");
    reto.append(el("span", "cx-reto__lbl", "02 — El reto"), el("p", null, p.challenge));

    // ---- Lo que hice + funcionalidades
    const two = el("div", "cx-two");
    const mine = el("section", "cx-col");
    const mh = el("div", "cx-sec"); mh.append(el("span", null, "03"), el("h3", null, "Lo que hice"));
    const ol = el("ol", "cx-mine"); p.contribution.forEach((c) => ol.append(el("li", null, c)));
    mine.append(mh, ol);
    const feat = el("section", "cx-col");
    const fh = el("div", "cx-sec"); fh.append(el("span", null, "04"), el("h3", null, "Funcionalidades"));
    const fl = el("ul", "cx-feat"); p.features.forEach((f) => fl.append(el("li", null, f)));
    feat.append(fh, fl);
    two.append(mine, feat);

    // ---- Tecnologías
    const tech = el("section", "cx-tech");
    const th = el("div", "cx-sec"); th.append(el("span", null, "05"), el("h3", null, "Tecnologías"));
    const tl = el("ul", "cx-tech__list");
    p.stack.forEach((s) => { const li = el("li"); const im = el("img"); im.src = `assets/icons/${s}.svg`; im.alt = ""; li.append(im, el("span", null, STACK_NAMES[s] || s)); tl.append(li); });
    tech.append(th, tl, el("p", "case__private", p.repo ? "Repositorio en GitHub" : "Código en repositorio privado · demo bajo petición"));

    // ---- Siguiente proyecto
    const nextBox = el("button", "case__next"); nextBox.type = "button"; nextBox.dataset.go = "1";
    nextBox.style.setProperty("--na", nxt.accent);
    const nimg = el("img"); nimg.src = `${nxt.image}.webp`; nimg.alt = ""; nimg.loading = "lazy";
    const ntxt = el("span", "case__next-txt");
    ntxt.append(el("small", null, "Siguiente proyecto"), el("strong", null, nxt.name), el("i", null, "→"));
    nextBox.append(nimg, ntxt);

    let appSec = null;
    if (p.app) {
      appSec = el("section", "cx-app"); appSec.id = "cx-app";
      const left = el("div", "cx-app__txt");
      const tag = el("p", "cx-app__tag"); tag.append(el("span", "pulse"), p.app.status);
      const at = el("h3", "cx-app__title"); at.append(p.app.name, el("em", null, " · app de IA"));
      const ol = el("ol", "cx-app__steps"); p.app.steps.forEach((x) => ol.append(el("li", null, x)));
      left.append(tag, at, el("p", "cx-app__text", p.app.text), ol);
      const fig = el("figure", "cx-app__img"); const im = el("img"); im.src = `${p.app.image}.webp`; im.alt = `Maqueta de ${p.app.name}`; im.loading = "lazy";
      fig.append(im);
      appSec.append(left, fig);
    }
    const inner = el("div", "case__inner");
    inner.append(facts, ...(appSec ? [appSec] : []), gal, reto, two, tech, nextBox);
    caseEl.append(top, hero, inner);
    slideIdx = 0;
    setSlide(0, true);

    // Inclinación 3D de la maqueta con el ratón
    if (matchMedia("(pointer: fine)").matches && window.gsap) {
      const rx = gsap.quickTo(mock, "rotationX", { duration: 0.8, ease: "power3" });
      const ry = gsap.quickTo(mock, "rotationY", { duration: 0.8, ease: "power3" });
      hero.addEventListener("pointermove", (e) => {
        const r = hero.getBoundingClientRect();
        ry(((e.clientX - r.left) / r.width - 0.5) * 18 - 12);
        rx((0.5 - (e.clientY - r.top) / r.height) * 12 + 6);
      });
    }
  }

  function setSlide(k, instant) {
    const p = projects[caseIdx];
    if (!p) return;
    const n = p.gallery.length;
    slideIdx = (k + n) % n;
    const track = $(".gal__track", caseEl);
    track.style.transition = instant ? "none" : "";
    track.style.transform = `translateX(${-slideIdx * 100}%)`;
    $(".gal__cap", caseEl).innerHTML = "";
    const cnt = el("b"); cnt.append(el("strong", null, pad(slideIdx + 1)), el("i", null, ` / ${pad(n)}`));
    $(".gal__cap", caseEl).append(cnt, el("span", null, p.gallery[slideIdx].caption));
    const prog = $(".gal__prog i", caseEl); if (prog) prog.style.width = `${((slideIdx + 1) / n) * 100}%`;
    $$(".gal__thumb", caseEl).forEach((t, j) => { t.classList.toggle("is-on", j === slideIdx); t.setAttribute("aria-current", j === slideIdx ? "true" : "false"); });
  }

  function openCase(i, fromEl) {
    if (!caseEl || !projects[i]) return;
    const first = caseIdx === -1;
    caseIdx = i;
    if (first) lastFocus = fromEl || document.activeElement;
    buildCase(i);
    caseEl.hidden = false;
    caseEl.scrollTop = 0;
    root.classList.add("case-open");
    if (window.__lenis) window.__lenis.stop();
    const slug = projects[i].slug;
    if (location.hash !== `#proyecto/${slug}`) history.replaceState(null, "", `#proyecto/${slug}`);
    document.title = `${projects[i].name} · Marcos Heredia Cerro`;
    if (window.gsap && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (first) {
        // Cortina del color del proyecto: tapa mientras se monta la ficha y se retira
        const cur = el("div", "case-curtain");
        cur.style.setProperty("--pa", projects[i].accent || "#00F0C0");
        cur.style.color = inkOn(projects[i].accent);
        if (projects[i].logo) {
          const lg = el("img", "case-curtain__logo"); lg.src = projects[i].logo; lg.alt = "";
          cur.append(lg);
        }
        cur.append(el("span", null, projects[i].name));
        document.body.append(cur);
        gsap.set(caseEl, { visibility: "hidden" });
        const heroImg = $(".cx-hero__bg img", caseEl);
        const ready = Promise.race([heroImg && heroImg.decode ? heroImg.decode().catch(() => {}) : 0, new Promise((r) => setTimeout(r, 700))]);
        gsap.timeline()
          .fromTo(cur, { yPercent: 100 }, { yPercent: 0, duration: 0.5, ease: "power3.inOut" })
          .from($$(".case-curtain__logo, span", cur), { y: 40, opacity: 0, scale: 0.8, duration: 0.4, stagger: 0.08, ease: "back.out(1.8)" }, 0.22)
          .add(() => { ready.then(() => { gsap.set(caseEl, { visibility: "visible" }); intro.play(); gsap.to(cur, { yPercent: -100, duration: 0.6, ease: "power3.inOut", onComplete: () => cur.remove() }); }); });
      }
      const intro = gsap.timeline({ paused: first, delay: first ? 0.15 : 0 });
      intro
        .from($(".cx-hero__bg img", caseEl), { scale: 1.25, duration: 1.6, ease: "expo.out" }, 0)
        .from($$(".cx-w", caseEl), { yPercent: 110, rotate: 4, duration: 1, stagger: 0.07, ease: "expo.out" }, 0.05)
        .from($$(".case__meta, .cx-hero__sub, .cx-hero__cta", caseEl), { y: 30, opacity: 0, duration: 0.8, stagger: 0.08, ease: "power3.out" }, 0.3)
        .from($(".cx-mock", caseEl), { y: 120, rotationX: 40, opacity: 0, duration: 1.3, ease: "expo.out" }, 0.2)
        .from($$(".cx-float", caseEl), { scale: 0, opacity: 0, duration: 0.7, stagger: 0.07, ease: "back.out(2)" }, 0.7)
        .from($(".cx-hero__num", caseEl), { opacity: 0, xPercent: 20, duration: 1.4, ease: "expo.out" }, 0)
        .from($$(".cx-facts > div", caseEl), { y: 40, opacity: 0, duration: 0.7, stagger: 0.06, ease: "power3.out" }, 0.6);
    }
    caseEl.tabIndex = -1;
    caseEl.focus({ preventScroll: true });
  }

  function closeCase() {
    if (caseIdx === -1) return;
    const done = () => {
      caseEl.hidden = true; caseEl.innerHTML = "";
      root.classList.remove("case-open");
      if (window.__lenis) window.__lenis.start();
      caseIdx = -1;
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    };
    history.replaceState(null, "", "#proyectos");
    document.title = "Marcos Heredia Cerro · Ingeniero Informático";
    if (window.gsap && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.to(caseEl, { opacity: 0, y: 40, duration: 0.4, ease: "power2.in", onComplete: () => { gsap.set(caseEl, { clearProps: "opacity,transform" }); done(); } });
    } else done();
  }

  if (caseEl && projects.length) {
    // Abrir desde la tarjeta (clic en cualquier parte que no sea un enlace) o desde el botón
    document.addEventListener("click", (e) => {
      const card = e.target.closest("[data-case]");
      if (!card || e.target.closest("a") || caseEl.contains(card)) return;
      const i = projects.findIndex((p) => p.slug === card.dataset.case);
      openCase(i, card.closest(".pcard") || card);
    });
    $$(".pcard[data-case]").forEach((c) => c.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && e.target === c) { e.preventDefault(); openCase(projects.findIndex((p) => p.slug === c.dataset.case), c); }
    }));
    caseEl.addEventListener("click", (e) => {
      const t = e.target.closest("button");
      if (!t) return;
      if (t.hasAttribute("data-close")) closeCase();
      else if (t.dataset.go) openCase((caseIdx + +t.dataset.go + projects.length) % projects.length);
      else if (t.dataset.slide) setSlide(slideIdx + +t.dataset.slide);
      else if (t.dataset.to) setSlide(+t.dataset.to);
      else if (t.dataset.scroll) { const g = $(t.dataset.scroll === "app" ? "#cx-app" : (t.dataset.scroll === "gal" ? "#cx-gal .gal__frame" : "#cx-gal"), caseEl); if (g) caseEl.scrollTo({ top: g.getBoundingClientRect().top + caseEl.scrollTop - 84, behavior: "smooth" }); }
    });
    document.addEventListener("keydown", (e) => {
      if (caseIdx === -1) return;
      if (e.key === "Escape") closeCase();
      else if (e.key === "ArrowRight" && !e.target.closest("input,textarea")) setSlide(slideIdx + 1);
      else if (e.key === "ArrowLeft" && !e.target.closest("input,textarea")) setSlide(slideIdx - 1);
      else if (e.key === "Tab") { // mantener el foco dentro de la ficha
        const f = $$("button, a[href]", caseEl).filter((n) => n.offsetParent);
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
    // Deslizar en móvil / arrastrar en escritorio
    let sx = null;
    caseEl.addEventListener("pointerdown", (e) => { if (e.target.closest(".gal__stage")) sx = e.clientX; });
    caseEl.addEventListener("pointerup", (e) => {
      if (sx === null) return;
      const dx = e.clientX - sx; sx = null;
      if (Math.abs(dx) > 50) setSlide(slideIdx + (dx < 0 ? 1 : -1));
    });
    const fromHash = () => {
      const m = location.hash.match(/^#proyecto\/([\w-]+)/);
      if (m) { const i = projects.findIndex((p) => p.slug === m[1]); if (i > -1 && i !== caseIdx) openCase(i); }
      else if (caseIdx !== -1) closeCase();
    };
    caseEl.addEventListener("scroll", () => caseEl.classList.toggle("is-scrolled", caseEl.scrollTop > 60), { passive: true });
    window.addEventListener("hashchange", fromHash);
    fromHash();
  }

  /* ---------- Indicador de sección + enlace activo en la nav ---------- */
  const secnav = $("[data-secnav]");
  const secIds = ["trayectoria", "proyectos", "cv", "contacto"];
  const updateSec = () => {
    const mid = innerHeight * 0.45;
    let cur = null;
    secIds.forEach((id) => {
      const s = document.getElementById(id);
      if (!s) return;
      const r = s.getBoundingClientRect();
      if (r.top <= mid && r.bottom > mid) cur = id;
    });
    if (secnav) {
      secnav.classList.toggle("is-on", !!cur && cur !== "trayectoria"); // la trayectoria tiene su propio mapa
      $$("a", secnav).forEach((a) => a.classList.toggle("is-active", a.dataset.sec === cur));
    }
    $$(".nav__links a").forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${cur}`));
  };
  window.addEventListener("scroll", updateSec, { passive: true });
  updateSec();

  /* ---------- Menú móvil ---------- */
  const burger = $("[data-burger]");
  const menu = $("[data-menu]");
  if (burger && menu) {
    const setMenu = (open) => {
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
      menu.hidden = !open;
      root.classList.toggle("menu-open", open);
      if (window.__lenis) open ? window.__lenis.stop() : window.__lenis.start();
      if (open) {
        if (window.gsap) gsap.from(".menu__links li, .menu__foot", { y: 40, opacity: 0, duration: 0.6, stagger: 0.06, ease: "power3.out" });
        const first = menu.querySelector("a");
        first && first.focus();
      }
    };
    burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
    menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !menu.hidden) { setMenu(false); burger.focus(); }
    });
  }

  /* ---------- Portada: palabra que rota, sello y tarjeta en directo ---------- */
  const HERO = SITE.hero || {};
  const hl = $(".hero__headline");
  if (hl && HERO.rotating && HERO.rotating.length) {
    hl.textContent = (HERO.headline || "") + " Construyo ";
    const rot = el("span", "rot"); rot.textContent = HERO.rotating[0];
    hl.append(rot, ".");
    hl.setAttribute("aria-label", `${HERO.headline} Construyo ${HERO.rotating.join(", ")}.`);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      let k = 0;
      const type = (word) => {
        let n = rot.textContent.length;
        const del = setInterval(() => {
          rot.textContent = rot.textContent.slice(0, --n);
          if (n <= 0) {
            clearInterval(del); let m = 0;
            const add = setInterval(() => { rot.textContent = word.slice(0, ++m); if (m >= word.length) clearInterval(add); }, 55);
          }
        }, 28);
      };
      setInterval(() => { k = (k + 1) % HERO.rotating.length; type(HERO.rotating[k]); }, 2800);
    }
  }
  const badgeTxt = $("[data-badge]");
  if (badgeTxt && HERO.badge) badgeTxt.textContent = HERO.badge;
  const live = $(".hero__live");
  if (live && HERO.live && HERO.live.length) {
    const numEl = $("[data-live-num]", live), sufEl = $("[data-live-suf]", live), lblEl = $("[data-live-lbl]", live);
    const spark = $("[data-live-spark]", live), dots = $("[data-live-dots]", live);
    HERO.live.forEach(() => dots.append(el("i")));
    const fmt = (v, d) => v.toFixed(d).replace(".", ",");
    let li = -1;
    const show = () => {
      li = (li + 1) % HERO.live.length;
      const it = HERO.live[li];
      sufEl.textContent = it.suffix; lblEl.textContent = it.label;
      $$("i", dots).forEach((x, q) => x.classList.toggle("on", q === li));
      // mini gráfica ascendente distinta en cada dato
      let y = 26, pts = [];
      for (let x = 0; x <= 120; x += 12) { y = Math.max(3, y - Math.random() * 6 - (x > 80 ? 5 : 0)); pts.push(`${x} ${y.toFixed(1)}`); }
      spark.setAttribute("d", "M" + pts.join(" L"));
      live.classList.remove("swap"); void live.offsetWidth; live.classList.add("swap");
      const t0 = performance.now(), dur = 1100;
      const step = (now) => {
        const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        numEl.textContent = fmt(it.value * e, it.decimals);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    show();
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(show, 3200);
  }

  const hlEl = $("[data-highlights]");
  ((SITE.hero && SITE.hero.highlights) || []).forEach((x) => {
    if (!hlEl) return;
    const li = el("li"); li.append(el("b", null, x.value), el("span", null, x.label)); hlEl.append(li);
  });

  /* ---------- Nav con fondo al hacer scroll ---------- */
  const nav = $("[data-nav]");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ======================================================================
     2. Animaciones
     ====================================================================== */
  if (!window.gsap) {
    root.classList.remove("anim", "motion");
    return; // sin GSAP: página estática y completa
  }
  window.__heroReady = true;
  gsap.registerPlugin(ScrollTrigger);

  // Separar letras del nombre
  $$(".hero__line").forEach((line) => {
    const text = line.textContent;
    line.textContent = "";
    [...text].forEach((ch) => line.appendChild(el("span", "char", ch)));
  });

  const decode = (im) => (im.decode ? im.decode().catch(() => {}) : Promise.resolve());
  const assetsReady = Promise.all([decode(photo), document.fonts ? document.fonts.ready : 0]);
  let rz;
  window.addEventListener("resize", () => {
    clearTimeout(rz);
    rz = setTimeout(() => ScrollTrigger.refresh(), 200);
  });

  const mm = gsap.matchMedia();

  /* Sin animaciones: todo visible y estático */
  mm.add("(prefers-reduced-motion: reduce)", () => {
    root.classList.remove("anim", "motion");
  });

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    root.classList.add("motion");
    const fine = matchMedia("(pointer: fine)").matches;
    const cleanups = [];
    const figure = $(".hero__figure");
    const hudStatus = $("[data-hud-status]");
    const setStatus = (t) => { if (hudStatus) hudStatus.textContent = t; };
    const glitch = () => {
      android.classList.remove("is-glitch");
      void android.offsetWidth; // reinicia la animación CSS
      android.classList.add("is-glitch");
    };

    /* ---------- Scroll suave ---------- */
    let lenis;
    if (window.Lenis) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      const raf = (t) => lenis.raf(t * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      lenis.stop(); // bloqueado mientras está el preloader
      window.__lenis = lenis;
      $$('a[href^="#"]').forEach((a) =>
        a.addEventListener("click", (e) => {
          const target = $(a.getAttribute("href"));
          if (!target) return;
          e.preventDefault();
          lenis.scrollTo(target);
          target.setAttribute("tabindex", "-1");
          target.focus({ preventScroll: true });
        })
      );
      cleanups.push(() => { gsap.ticker.remove(raf); lenis.destroy(); });
    }

    /* ---------- Intro del hero (tras el preloader) ---------- */
    const scan = { p: -40 };
    const setScan = () => figure.style.setProperty("--scan", scan.p + "%");
    const intro = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
    intro
      .from(".hero__glow", { scale: 0.2, duration: 2.2 }, 0)
      .from(".hero__name--fill .char", { yPercent: 110, duration: 1.4, stagger: 0.05 }, 0)
      // clip-path para no chocar con las propiedades que usa el parallax (x, y, scale)
      .from(".hero__figure", { clipPath: "inset(100% -20% 0% -20%)", duration: 1.5, ease: "expo.inOut" }, 0)
      // Escáner: la franja recorre la figura y la convierte en androide al pasar
      .add(() => { setStatus("ESCANEANDO…"); glitch(); }, 1.1)
      .to(scan, { p: 125, duration: 1.8, ease: "power2.inOut", onUpdate: setScan }, 1.1)
      .add(() => setStatus("HUMANO"), 2.9)
      .from([".hero__kicker", ".hero__headline", ".hero__hl li", ".hero__cta .btn"], { y: 24, opacity: 0, duration: 1, stagger: 0.1 }, 0.8)
      .from(".nav", { y: -30, opacity: 0, duration: 1 }, 0.8);

    /* ---------- Intro: arranque + partículas (js/boot.js) ---------- */
    const startIntro = () => {
      intro.play();
      setTimeout(() => {
        root.classList.remove("anim");
        if (lenis && !root.classList.contains("case-open")) lenis.start();
        ScrollTrigger.refresh();
      }, 450);
    };
    if (window.Boot) window.Boot.run({ ready: assetsReady, onReveal: startIntro });
    else startIntro();
    cleanups.push(() => root.classList.remove("anim"));

    /* ---------- Parallax con el ratón ---------- */
    if (fine) {
      const setters = $$("[data-depth]").map((n) => ({
        d: +n.dataset.depth,
        x: gsap.quickTo(n, "x", { duration: 0.9, ease: "power3" }),
        y: gsap.quickTo(n, "y", { duration: 0.9, ease: "power3" }),
      }));
      const glow = $("[data-glow]");
      const gx = gsap.quickTo(glow, "x", { duration: 1.6, ease: "power3" });
      const gy = gsap.quickTo(glow, "y", { duration: 1.6, ease: "power3" });
      const onMove = (e) => {
        const nx = e.clientX / innerWidth - 0.5;
        const ny = e.clientY / innerHeight - 0.5;
        setters.forEach((s) => { s.x(nx * s.d * 2); s.y(ny * s.d); });
        gx(nx * 160); gy(ny * 120);
      };
      window.addEventListener("mousemove", onMove);
      cleanups.push(() => window.removeEventListener("mousemove", onMove));
    }

    /* ---------- Transformación: el ratón "pinta" al androide sobre la cara ---------- */
    // Una estela (canvas) se pinta bajo el cursor y se desvanece poco a poco; el
    // androide se dibuja recortado por esa estela. La imagen androide solo cubre
    // la cabeza, así que fuera de la cara no aparece nada.
    const hero = $(".hero");
    const out = $(".hero__trail");
    const robot = new Image();
    robot.decoding = "async";
    robot.src = android.currentSrc || android.src;
    const trail = document.createElement("canvas");
    const octx = out.getContext("2d");
    const tctx = trail.getContext("2d");
    let ow = 0, oh = 0, sc = 1;
    const sizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      ow = Math.round(figure.offsetWidth * dpr); oh = Math.round(figure.offsetHeight * dpr);
      sc = dpr;
      out.width = trail.width = ow; out.height = trail.height = oh;
    };
    sizeCanvas();
    window.addEventListener("resize", sizeCanvas);
    cleanups.push(() => window.removeEventListener("resize", sizeCanvas));

    const BR = (fine ? 95 : 70);           // radio del pincel en px de pantalla
    const ptr = { x: -1, y: -1, px: -1, py: -1, on: false };
    let energy = 0, wasOn = false;
    const stamp = (x, y, r) => {
      const g = tctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, "rgba(0,0,0,1)");
      g.addColorStop(0.55, "rgba(0,0,0,.9)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      tctx.fillStyle = g;
      tctx.beginPath(); tctx.arc(x, y, r, 0, Math.PI * 2); tctx.fill();
    };
    const frame = () => {
      if (!ow || !robot.complete || !robot.naturalWidth) return;
      const rect = figure.getBoundingClientRect();
      const k = (figure.offsetWidth / rect.width) * sc; // pantalla → canvas (compensa parallax)
      // 1) la estela se desvanece
      if (energy > 0.001) {
        tctx.globalCompositeOperation = "destination-out";
        tctx.fillStyle = "rgba(0,0,0,0.045)";
        tctx.fillRect(0, 0, ow, oh);
        tctx.globalCompositeOperation = "source-over";
        energy *= 0.955;
      }
      // 2) pintar bajo el cursor (rellenando el recorrido para que no queden huecos)
      const active = ptr.on && window.scrollY < innerHeight * 0.45;
      if (active) {
        const x = (ptr.x - rect.left) * k, y = (ptr.y - rect.top) * k, r = BR * k;
        const lx = ptr.px < 0 ? x : (ptr.px - rect.left) * k, ly = ptr.py < 0 ? y : (ptr.py - rect.top) * k;
        const steps = Math.max(1, Math.ceil(Math.hypot(x - lx, y - ly) / (r * 0.25)));
        for (let s = 1; s <= steps; s++) stamp(lx + (x - lx) * s / steps, ly + (y - ly) * s / steps, r);
        ptr.px = ptr.x; ptr.py = ptr.y;
        energy = 1;
      }
      if (energy <= 0.001 && !active) { if (wasOn) { octx.clearRect(0, 0, ow, oh); wasOn = false; setStatus("HUMANO"); } return; }
      // 3) androide recortado por la estela
      octx.clearRect(0, 0, ow, oh);
      octx.globalCompositeOperation = "source-over";
      octx.drawImage(robot, 0, 0, ow, oh);
      octx.globalCompositeOperation = "destination-in";
      octx.drawImage(trail, 0, 0);
      octx.globalCompositeOperation = "source-over";
      if (!wasOn) { wasOn = true; setStatus("ANDROIDE"); out.classList.remove("is-glitch"); void out.offsetWidth; out.classList.add("is-glitch"); }
    };
    gsap.ticker.add(frame);
    cleanups.push(() => gsap.ticker.remove(frame));

    if (fine) {
      const move = (e) => { ptr.x = e.clientX; ptr.y = e.clientY; ptr.on = true; };
      const leave = () => { ptr.on = false; ptr.px = ptr.py = -1; };
      hero.addEventListener("pointermove", move);
      hero.addEventListener("pointerleave", leave);
      cleanups.push(() => { hero.removeEventListener("pointermove", move); hero.removeEventListener("pointerleave", leave); });
    } else {
      // Táctil: el dedo pinta; sin tocar, un recorrido automático por la cara
      let t = 0, touching = false;
      const tmove = (e) => { const p = e.touches ? e.touches[0] : e; ptr.x = p.clientX; ptr.y = p.clientY; ptr.on = true; touching = true; };
      const tend = () => { touching = false; ptr.px = ptr.py = -1; };
      hero.addEventListener("touchmove", tmove, { passive: true });
      hero.addEventListener("touchend", tend);
      const wander = () => {
        if (touching) return;
        const r = figure.getBoundingClientRect();
        if (r.bottom < 0) { ptr.on = false; return; }
        t += 0.014;
        ptr.x = r.left + r.width * (0.5 + 0.17 * Math.sin(t * 1.3));
        ptr.y = r.top + r.height * (0.3 + 0.1 * Math.sin(t * 0.9 + 1));
        ptr.on = t > 3; // empieza tras la intro
      };
      gsap.ticker.add(wander);
      cleanups.push(() => { gsap.ticker.remove(wander); hero.removeEventListener("touchmove", tmove); hero.removeEventListener("touchend", tend); });
    }

    /* ---------- Parallax del hero al hacer scroll ---------- */
    gsap.timeline({
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
    })
      .to(".hero__name--fill", { yPercent: 45, scale: 0.92, ease: "none" }, 0)
      .to(".hero__figure", { yPercent: -6, scale: 1.08, ease: "none" }, 0)
      .to([".hero__meta", ".hero__cta", ".hero__scroll", ".hero__badge", ".hero__live"], { y: -60, opacity: 0, ease: "none" }, 0)
      .to(".hero__glow", { opacity: 0.3, ease: "none" }, 0);

    /* ---------- Mensaje: la firma se escribe entera al llegar ---------- */
    const strokes = $$(".message .sig-m");
    if (strokes.length) {
      const lens2 = strokes.map((p) => p.getTotalLength());
      const total = lens2.reduce((a, b) => a + b, 0);
      const sig = gsap.timeline({ paused: true });
      let t = 0;
      strokes.forEach((p, i) => {
        const dur = Math.max(0.06, (lens2[i] / total) * 1.9);
        // opacity 0 hasta su turno: la punta redondeada de la máscara revelaría un punto
        gsap.set(p, { strokeDasharray: lens2[i], strokeDashoffset: lens2[i], opacity: 0 });
        sig.set(p, { opacity: 1 }, t).to(p, { strokeDashoffset: 0, duration: dur, ease: "power1.inOut" }, t);
        t += dur * 0.9;
      });
      sig.from(".message__sig", { scale: 1.06, duration: t + 0.4, ease: "power2.out" }, 0);

      const st = ScrollTrigger.create({
        trigger: ".message", start: "top 55%", end: "bottom 20%",
        onEnter: () => sig.timeScale(1).play(),
        onLeaveBack: () => sig.timeScale(2.5).reverse(),
      });
      // La tarjeta y su foto se mueven a distinta velocidad (profundidad)
      const par = gsap.timeline({ scrollTrigger: { trigger: ".message", start: "top bottom", end: "bottom top", scrub: true } })
        .fromTo(".message__card", { yPercent: 12 }, { yPercent: -12, ease: "none" }, 0)
        .fromTo(".message__card img", { yPercent: -16 }, { yPercent: 0, ease: "none" }, 0)
        .fromTo(".message__sig", { yPercent: 18 }, { yPercent: -18, ease: "none" }, 0);
      cleanups.push(() => { st.kill(); par.scrollTrigger.kill(); });
    }

    /* ---------- Filas gigantes: bucle infinito, aceleran con el scroll ---------- */
    if (rows.length) {
      const state = rows.map((r) => ({ r, x: 0, dir: +r.dataset.dir || 1 }));
      let boost = 0, sdir = 1;
      const tick = (time, dt) => {
        boost *= 0.92;
        state.forEach((s) => {
          s.x -= (0.05 + boost) * s.dir * sdir * dt;
          const half = s.r.scrollWidth / 2;
          if (s.x <= -half) s.x += half;
          if (s.x > 0) s.x -= half;
          s.r.style.transform = `translate3d(${s.x}px,0,0)`;
        });
      };
      gsap.ticker.add(tick);
      const vt = ScrollTrigger.create({
        trigger: ".message", start: "top bottom", end: "bottom top",
        onUpdate: (self) => { sdir = self.direction; boost = Math.min(1.4, Math.abs(self.getVelocity()) / 2200); },
      });
      cleanups.push(() => { gsap.ticker.remove(tick); vt.kill(); });
    }

    /* ---------- Frase: las palabras suben desde su ventana ---------- */
    if (stmt) {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ".statement", start: "top 78%", end: "center 52%", scrub: 0.6 },
      });
      tl.from(".statement__text .w", { yPercent: 110, rotate: 4, duration: 1, stagger: 0.12, ease: "power3.out" });
      cleanups.push(() => tl.scrollTrigger && tl.scrollTrigger.kill());
    }

    /* ---------- Botones magnéticos ---------- */
    if (fine) {
      $$(".hero__cta .btn, .nav .btn").forEach((btn) => {
        const bx = gsap.quickTo(btn, "x", { duration: 0.4, ease: "power3" });
        const by = gsap.quickTo(btn, "y", { duration: 0.4, ease: "power3" });
        btn.addEventListener("pointermove", (e) => {
          const r = btn.getBoundingClientRect();
          bx((e.clientX - r.left - r.width / 2) * 0.3);
          by((e.clientY - r.top - r.height / 2) * 0.3);
        });
        btn.addEventListener("pointerleave", () => {
          gsap.to(btn, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.4)" });
        });
      });
    }

    return () => cleanups.forEach((fn) => fn());
  });

  /* ======================================================================
     3. Secciones 02–05 (se recrean si se cruza el punto de corte de 900px)
     ====================================================================== */
  mm.add({ motion: "(prefers-reduced-motion: no-preference)", desk: "(min-width: 900px)" }, (ctx) => {
    const { motion, desk } = ctx.conditions;
    if (!motion) return;
    const fine = matchMedia("(pointer: fine)").matches;
    const journey = $(".journey");
    const chapters = $$(".chapter");

    // "Escribe" cada línea de la terminal con un recorte por pasos
    const typeTerm = (ch) => {
      const tl = gsap.timeline();
      $$(".ln", ch).forEach((ln, k) => {
        const n = Math.max(6, ln.textContent.length);
        tl.fromTo(ln, { clipPath: "inset(0 100% 0 0)" },
          { clipPath: "inset(0 0% 0 0)", duration: n * 0.028, ease: `steps(${n})` }, k ? "+=0.15" : 0);
      });
      return tl;
    };
    const chapterIn = (ch) =>
      gsap.timeline({ paused: true })
        .from($$(".chapter__idx, .chapter__title, .chapter__text, .xp", ch), { y: 70, opacity: 0, duration: 0.9, stagger: 0.08, ease: "power3.out" }, 0)
        .from($(".chapter__art", ch), { scale: 0.4, rotate: -25, opacity: 0, duration: 1.1, ease: "back.out(1.6)" }, 0.05)
        .from($(".xp i", ch), { "--fill": 0, duration: 1.2, ease: "power3.out" }, 0.4)
        .from($(".term", ch), { y: 70, opacity: 0, duration: 0.9, ease: "power3.out" }, 0.25)
        .add(typeTerm(ch), 0.65);

    /* ---------- 02 · Trayectoria ---------- */
    if (desk && chapters.length) {
      // Película horizontal: la sección se fija y los capítulos pasan de lado
      journey.classList.add("journey--h");
      const track = $(".journey__track");
      const fill = $("[data-journey-fill]");
      const ticks = $$("[data-journey-ticks] li");
      const now = $("[data-journey-now]");
      const dist = () => track.scrollWidth - innerWidth;
      let active = -1;
      const setActive = (a) => {
        if (a === active) return;
        active = a;
        const c = chapters[a];
        journey.style.setProperty("--jc", c.dataset.color);
        ticks.forEach((t, k) => { t.classList.toggle("is-active", k === a); t.classList.toggle("is-done", k < a); });
        chapters.forEach((ch, k) => ch.classList.toggle("is-current", k === a));
        if (now) {
          const d = chaptersData[a];
          now.innerHTML = "";
          now.classList.toggle("is-future", !!d.future); now.append(el("b", null, d.future ? "Objetivo · futuro" : `Nivel ${pad(a + 1)}/${pad(chaptersData.filter((x) => !x.future).length)}`), el("span", null, `${d.year} · ${d.tag}`));
          gsap.fromTo(now, { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: "power3.out" });
        }
      };
      setActive(0);
      const film = gsap.to(track, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: journey, start: "top top", end: () => "+=" + dist(),
          pin: true, scrub: 0.8, invalidateOnRefresh: true, refreshPriority: 1,
          snap: { snapTo: 1 / (chapters.length - 1), duration: { min: 0.25, max: 0.7 }, delay: 0.12, ease: "power2.inOut" },
          onToggle: (self) => root.classList.toggle("in-journey", self.isActive),
          onUpdate: (self) => {
            const tdy = parseFloat(getComputedStyle(fill.closest(".journey__map")).getPropertyValue("--today")) || 1;
            fill.style.transform = `scaleX(${Math.min(self.progress, tdy)})`;
            setActive(Math.round(self.progress * (ticks.length - 1)));
          },
        },
      });
      // Saltar a un nivel al hacer clic en el mapa
      ticks.forEach((t, k) => {
        t.addEventListener("click", () => {
          const st = film.scrollTrigger;
          const y = st.start + (st.end - st.start) * (k / (ticks.length - 1));
          window.__lenis ? window.__lenis.scrollTo(y, { duration: 1.4 }) : scrollTo({ top: y, behavior: "smooth" });
        });
      });
      chapters.forEach((ch, i) => {
        const tl = chapterIn(ch);
        ScrollTrigger.create(i === 0
          ? { trigger: journey, start: "top 55%", onEnter: () => tl.play(), onLeaveBack: () => tl.reverse() }
          : { trigger: ch, containerAnimation: film, start: "left 62%", onEnter: () => tl.play(), onLeaveBack: () => tl.reverse() });
        // El año gigante se desliza más despacio que el capítulo (profundidad)
        gsap.fromTo($(".chapter__year span", ch), { xPercent: 22 }, {
          xPercent: -22, ease: "none",
          scrollTrigger: { trigger: ch, containerAnimation: film, start: "left right", end: "right left", scrub: true },
        });
      });
    } else {
      chapters.forEach((ch) => {
        const tl = chapterIn(ch);
        ScrollTrigger.create({ trigger: ch, start: "top 78%", onEnter: () => tl.play() });
      });
    }
    gsap.from(".journey__head > *", {
      y: 60, opacity: 0, duration: 1, stagger: 0.1, ease: "power3.out",
      scrollTrigger: { trigger: journey, start: "top 80%" },
    });

    /* ---------- Cabeceras de sección ---------- */
    $$(".sec-head, .cv__side").forEach((h) =>
      gsap.from(h.children, {
        y: 60, opacity: 0, duration: 1, stagger: 0.08, ease: "power3.out",
        scrollTrigger: { trigger: h, start: "top 82%" },
      })
    );

    /* ---------- 03 · Tarjetas de proyectos ---------- */
    gsap.from(".pcard", {
      y: 110, opacity: 0, rotateX: 10, transformOrigin: "50% 100%", duration: 1.2, stagger: 0.14, ease: "power3.out",
      scrollTrigger: { trigger: ".fame__grid", start: "top 82%" },
    });
    if (fine) {
      $$(".pcard").forEach((card) => {
        const rx = gsap.quickTo(card, "rotationX", { duration: 0.6, ease: "power3" });
        const ry = gsap.quickTo(card, "rotationY", { duration: 0.6, ease: "power3" });
        card.addEventListener("pointermove", (e) => {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
          const k = card.classList.contains("pcard--feature") ? 3 : 6; // la grande se inclina menos
          ry((px - 0.5) * k * 2); rx((0.5 - py) * k);
          card.style.setProperty("--gx", px * 100 + "%");
          card.style.setProperty("--gy", py * 100 + "%");
        });
        card.addEventListener("pointerleave", () => { rx(0); ry(0); });
      });
    }

    /* ---------- Contadores ---------- */
    $$(".stat__num").forEach((n) => {
      const to = +n.dataset.to, o = { v: 0 };
      n.textContent = "0";
      gsap.to(o, {
        v: to, duration: 1.8, ease: "power3.out",
        onUpdate: () => (n.textContent = Math.round(o.v)),
        scrollTrigger: { trigger: ".stats", start: "top 85%" },
      });
    });
    gsap.from(".stat", { y: 40, opacity: 0, duration: 0.9, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".stats", start: "top 85%" } });

    /* ---------- 04 · CV ---------- */
    $$(".cv-block").forEach((b) => {
      gsap.from(b.children, {
        y: 50, opacity: 0, duration: 0.9, stagger: 0.08, ease: "power3.out",
        scrollTrigger: { trigger: b, start: "top 82%" },
      });
    });
    // Cada grupo de tarjetas aparece solo con opacidad: siempre alineadas
    $$(".cv-rows, .skills, .softs").forEach((grp) => {
      gsap.fromTo(grp.children, { opacity: 0 }, {
        opacity: 1, duration: 0.6, stagger: 0.06, ease: "power2.out", clearProps: "opacity",
        scrollTrigger: { trigger: grp, start: "top 85%", once: true },
      });
    });
    const skillsBox = $(".skills");
    if (skillsBox) ScrollTrigger.create({ trigger: skillsBox, start: "top 75%", onEnter: () => skillsBox.classList.add("is-in") });
    gsap.from(".cefr span", {
      scaleY: 0, transformOrigin: "50% 100%", duration: 0.5, stagger: 0.04, ease: "power3.out",
      scrollTrigger: { trigger: ".langs", start: "top 85%" },
    });

    /* ---------- 05 · Contacto ---------- */
    $$(".contact__line").forEach((line) => {
      const s = el("span");
      s.append(...line.childNodes);
      line.append(s);
    });
    gsap.timeline({ scrollTrigger: { trigger: ".contact", start: "top 70%" } })
      .from(".contact .eyebrow", { y: 30, opacity: 0, duration: 0.7 })
      .from(".contact__line > span", { yPercent: 110, duration: 1.1, stagger: 0.12, ease: "expo.out" }, 0.1)
      .from(".contact__mailrow, .contact__links li", { y: 40, opacity: 0, duration: 0.8, stagger: 0.07, ease: "power3.out" }, 0.5);

    ScrollTrigger.sort();
    return () => {
      journey.classList.remove("journey--h");
      gsap.set(".journey__track", { clearProps: "transform" });
    };
  });
})();
