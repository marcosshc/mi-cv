/* ==========================================================================
   boot.js — intro de carga: terminal de arranque → miles de partículas que
   forman mi nombre (reaccionan al ratón) → explosión y la pantalla se abre.
   Uso: window.Boot.run({ ready: Promise, onReveal: fn }) → Promise (al terminar)
   ========================================================================== */
(() => {
  const ACC = [0, 240, 192];
  const LOG = [
    ["Iniciando MH.OS v4.0", "ok"],
    ["Cargando perfil · Marcos Heredia Cerro", "ok"],
    ["Ingeniería Informática · ESI-UCLM · 4º", "ok"],
    ["Proyectos: Balonmano · Trenox · Bicis", "3/3"],
    ["Trenox: 18,8K seguidores · 3,8M visualizaciones", "ok"],
    ["Stack: Java · Python · React · Spring · IA", "ok"],
    ["Objetivo: FORTE 2027 → Máster IA · UPM", "ok"],
    ["Compilando ambición", "100%"],
  ];

  function run({ ready = Promise.resolve(), onReveal = () => {} } = {}) {
    const root = document.querySelector(".boot");
    if (!root) { onReveal(); return Promise.resolve(); }
    const cv = root.querySelector(".boot__cv");
    const ctx = cv.getContext("2d");
    const logEl = root.querySelector("[data-boot-log]");
    const pctEl = root.querySelector("[data-boot-pct]");
    const barEl = root.querySelector("[data-boot-bar]");
    const motto = root.querySelector(".boot__motto");
    const skip = root.querySelector(".boot__skip");

    let W = 0, H = 0, DPR = 1;
    const mobile = matchMedia("(max-width: 700px)").matches;
    const N = mobile ? 2200 : 6000;
    const P = [];
    const mouse = { x: -9999, y: -9999 };
    let phase = "noise"; // noise → form → explode
    let t0 = performance.now();
    let raf = 0, done = false, resolveDone;
    const finished = new Promise((r) => (resolveDone = r));

    function size() {
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      W = innerWidth; H = innerHeight;
      cv.width = W * DPR; cv.height = H * DPR;
      cv.style.width = W + "px"; cv.style.height = H + "px";
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    }
    size();

    // Puntos destino: el nombre dibujado en un canvas fuera de pantalla
    function targets() {
      const o = document.createElement("canvas");
      o.width = W; o.height = H;
      const c = o.getContext("2d");
      const fs = Math.min(W * (mobile ? 0.2 : 0.155), H * 0.25);
      c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle";
      c.font = `900 ${fs}px "Inter Tight", "Arial Black", sans-serif`;
      try { c.letterSpacing = `${-fs * 0.04}px`; } catch (e) {}
      c.fillText("MARCOS", W / 2, H * 0.43 - fs * 0.48);
      c.fillText("HEREDIA", W / 2, H * 0.43 + fs * 0.48);
      const d = c.getImageData(0, 0, W, H).data;
      let ink = 0;
      for (let i = 3; i < d.length; i += 16) if (d[i] > 128) ink++;
      ink *= 4;
      const target = N * 0.88;
      const step = Math.max(2, Math.sqrt(ink / target));
      const pts = [];
      for (let y = 0; y < H; y += step)
        for (let x = 0; x < W; x += step) {
          const xi = x | 0, yi = y | 0;
          if (d[(yi * W + xi) * 4 + 3] > 128) pts.push([xi + Math.random() * step * 0.6, yi + Math.random() * step * 0.6]);
        }
      for (let i = pts.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [pts[i], pts[j]] = [pts[j], pts[i]]; }
      return pts;
    }

    for (let i = 0; i < N; i++) {
      P.push({
        x: Math.random() * W, y: Math.random() * H, vx: 0, vy: 0,
        tx: 0, ty: 0, has: false,
        s: Math.random() < 0.8 ? 1.8 : 2.6,
        white: Math.random() < 0.22,
        seed: Math.random() * 1000,
      });
    }

    function assignTargets() {
      const pts = targets();
      P.forEach((p, i) => {
        if (pts.length && i < pts.length * 1.0) {
          const t = pts[i % pts.length];
          p.tx = t[0]; p.ty = t[1]; p.has = i < pts.length;
        } else p.has = false;
        if (!p.has) { // las sobrantes orbitan alrededor como polvo
          const a = Math.random() * Math.PI * 2, r = Math.max(W, H) * (0.35 + Math.random() * 0.4);
          p.tx = W / 2 + Math.cos(a) * r; p.ty = H / 2 + Math.sin(a) * r * 0.6;
        }
      });
    }

    function frame(now) {
      const t = (now - t0) / 1000;
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";
      const glitch = phase === "form" && (Math.sin(t * 23) > 0.96);
      for (const p of P) {
        if (phase === "noise") {
          // campo de flujo suave
          const a = Math.sin(p.x * 0.004 + t * 0.6 + p.seed) + Math.cos(p.y * 0.005 - t * 0.5);
          p.vx += Math.cos(a) * 0.08; p.vy += Math.sin(a) * 0.08;
          p.vx *= 0.94; p.vy *= 0.94;
        } else if (phase === "form") {
          const k = p.has ? 0.045 : 0.006;
          p.vx += (p.tx - p.x) * k; p.vy += (p.ty - p.y) * k;
          // el ratón empuja las partículas
          const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
          if (d2 < 14000) { const f = (14000 - d2) / 14000 * 6; const d = Math.sqrt(d2) || 1; p.vx += dx / d * f; p.vy += dy / d * f; }
          p.vx *= 0.8; p.vy *= 0.8;
        } else {
          p.vx *= 1.02; p.vy *= 1.02; p.vy += 0.15;
        }
        p.x += p.vx; p.y += p.vy;
        let x = p.x;
        if (glitch && p.y % 40 < 14) x += 14;
        const alpha = phase === "noise" ? 0.35 : phase === "explode" ? Math.max(0, 1 - (t - tEx) * 1.4) : (p.has ? 0.95 : 0.25);
        if (p.white) ctx.fillStyle = `rgba(228,236,232,${alpha})`;
        else ctx.fillStyle = `rgba(${ACC[0]},${ACC[1]},${ACC[2]},${alpha})`;
        ctx.fillRect(x, p.y, p.s, p.s);
        if (glitch && p.has && Math.random() < 0.08) { ctx.fillStyle = `rgba(255,60,120,.7)`; ctx.fillRect(x - 6, p.y, p.s, p.s); }
      }
      ctx.globalCompositeOperation = "source-over";
      if (!done) raf = requestAnimationFrame(frame);
    }
    let tEx = 0;

    // ---- Terminal y porcentaje
    const lines = [];
    const timers = [];
    const later = (ms, fn) => timers.push(setTimeout(fn, ms));
    LOG.forEach(([txt, st], i) => {
      later(80 + i * 135, () => {
        const ln = document.createElement("div");
        ln.className = "boot__ln";
        ln.innerHTML = `<span class="boot__p">›</span> <span class="boot__t"></span> <b class="boot__ok"></b>`;
        logEl.append(ln); lines.push(ln);
        const tEl = ln.querySelector(".boot__t");
        let k = 0;
        const iv = setInterval(() => { k += 3; tEl.textContent = txt.slice(0, k); if (k >= txt.length) { clearInterval(iv); ln.querySelector(".boot__ok").textContent = st; } }, 14);
        timers.push(iv);
      });
    });
    const pctStart = performance.now(), PCT_MS = 1350;
    const scr = "0123456789";
    const pctTick = () => {
      const k = Math.min(1, (performance.now() - pctStart) / PCT_MS);
      const v = Math.round((1 - Math.pow(1 - k, 2.2)) * 100);
      const s = String(v).padStart(3, "0");
      pctEl.textContent = k < 1 ? s.slice(0, 2) + scr[(Math.random() * 10) | 0] : "100";
      barEl.style.transform = `scaleX(${v / 100})`;
      if (k < 1) requestAnimationFrame(pctTick);
    };
    requestAnimationFrame(pctTick);

    // ---- Fases
    const onMove = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    window.addEventListener("pointermove", onMove);
    const onResize = () => { size(); if (phase === "form") assignTargets(); };
    window.addEventListener("resize", onResize);

    let formed = false;
    const form = () => {
      if (phase !== "noise") return;
      assignTargets(); phase = "form"; root.classList.add("is-form");
      later(700, () => { formed = true; motto && motto.classList.add("is-in"); });
    };
    later(1300, form);

    let revealed = false;
    const reveal = () => {
      if (revealed) return; revealed = true;
      if (phase === "noise") assignTargets();
      phase = "explode"; tEx = (performance.now() - t0) / 1000;
      P.forEach((p) => {
        const dx = p.x - W / 2, dy = p.y - H * 0.45, d = Math.hypot(dx, dy) || 1;
        const f = 6 + Math.random() * 18;
        p.vx = dx / d * f + (Math.random() - 0.5) * 4; p.vy = dy / d * f + (Math.random() - 0.5) * 4;
      });
      root.classList.add("is-out");
      onReveal();
      setTimeout(() => {
        done = true; cancelAnimationFrame(raf); timers.forEach((x) => { clearTimeout(x); clearInterval(x); });
        window.removeEventListener("pointermove", onMove); window.removeEventListener("resize", onResize);
        root.remove(); resolveDone();
      }, 1100);
    };

    // Esperar a que la portada esté lista (máx. 2,5 s extra) tras formar el nombre
    later(3500, () => Promise.race([ready, new Promise((r) => setTimeout(r, 2500))]).then(reveal));
    skip && skip.addEventListener("click", reveal);
    const key = (e) => { if (e.key === "Enter" || e.key === " " || e.key === "Escape") reveal(); };
    window.addEventListener("keydown", key, { once: true });

    raf = requestAnimationFrame(frame);
    return finished;
  }

  window.Boot = { run };
})();
