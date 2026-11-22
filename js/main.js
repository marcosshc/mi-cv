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

  /* ======================================================================
     1. Contenido desde data.js
     ====================================================================== */
  $$("[data-bind]").forEach((el) => {
    const v = get(SITE, el.dataset.bind);
    if (typeof v === "string" && v) el.textContent = v;
  });
  if (SITE.name) {
    $$('[data-name="first"]').forEach((el) => (el.textContent = SITE.name.first));
    $$('[data-name="last"]').forEach((el) => (el.textContent = SITE.name.last));
    $("#hero-title").textContent = SITE.name.full;
  }
  const photo = $(".hero__photo");
  const img = SITE.hero && SITE.hero.image;
  if (img) {
    photo.alt = img.alt;
    photo.srcset = `${img.srcSmall} 469w, ${img.src} ${img.width}w`;
    photo.src = img.src;
  }
  if (SITE.contact && SITE.contact.cvPdf) $$("[data-cv-link]").forEach((a) => (a.href = SITE.contact.cvPdf));

  // Cinta: lema + palabras, alternando relleno y contorno
  const track = $("[data-ticker]");
  if (track) {
    const words = [SITE.motto || "El esfuerzo no se ve, hasta que se nota.", ...(SITE.tickerWords || [])];
    const item = () => {
      const span = document.createElement("span");
      span.className = "ticker__item";
      words.forEach((w, i) => {
        const t = document.createElement("span");
        t.textContent = w;
        if (i % 2) t.className = "o";
        const star = document.createElement("span");
        star.className = "star";
        star.textContent = "✦";
        span.append(t, star);
      });
      return span;
    };
    track.append(item(), item());
  }

  /* ---------- Nav con fondo al hacer scroll ---------- */
  const nav = $("[data-nav]");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ======================================================================
     2. Utilidades
     ====================================================================== */
  function splitChars(line) {
    const text = line.textContent;
    line.textContent = "";
    [...text].forEach((ch) => {
      const s = document.createElement("span");
      s.className = "char";
      s.textContent = ch;
      line.appendChild(s);
    });
    line.dataset.split = "";
  }
  // Reparte el degradado por la línea completa aunque cada letra se mueva sola
  function paintGradient() {
    $$(".hero__name--fill .hero__line").forEach((line) => {
      line.style.setProperty("--line-w", line.scrollWidth + "px");
      $$(".char", line).forEach((c) => c.style.setProperty("--char-x", -c.offsetLeft + "px"));
    });
  }

  /* ----------------------------------------------------------------------
     Versión ASCII de la foto (se ve a través de la lente)
     ---------------------------------------------------------------------- */
  const canvas = $(".hero__ascii");
  let asciiOk = false;
  function drawAscii() {
    if (!canvas || !photo.complete || !photo.naturalWidth) return;
    const w = canvas.offsetWidth, h = canvas.offsetHeight;
    if (!w || !h) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cell = Math.max(6, w / 64);
    const cols = Math.floor(w / cell), rows = Math.floor(h / (cell * 1.25));
    const off = document.createElement("canvas");
    off.width = cols; off.height = rows;
    const octx = off.getContext("2d", { willReadFrequently: true });
    octx.drawImage(photo, 0, 0, cols, rows);
    let data;
    try {
      data = octx.getImageData(0, 0, cols, rows).data;
    } catch (e) {
      return; // abierto como file:// → el navegador bloquea leer píxeles. Usa un servidor local.
    }

    // Silueta opaca para tapar la foto real dentro de la lente
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(photo, 0, 0, w, h);
    ctx.globalCompositeOperation = "source-in";
    ctx.fillStyle = "#0B0A12";
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = "source-over";

    const ramp = " .:-=+*<>/{}#%@";
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#FF5A1F");
    grad.addColorStop(0.55, "#FF2E7E");
    grad.addColorStop(1, "#7B61FF");
    ctx.fillStyle = grad;
    ctx.font = `500 ${cell * 1.15}px "JetBrains Mono", monospace`;
    ctx.textBaseline = "top";
    const ch = h / rows;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const i = (y * cols + x) * 4;
        if (data[i + 3] < 110) continue;
        const lum = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
        const t = Math.min(1, Math.pow(lum, 0.7) * 1.35); // realza los tonos oscuros de la camisa
        const c = ramp[Math.max(1, Math.round(t * (ramp.length - 1)))];
        ctx.globalAlpha = 0.45 + t * 0.55;
        ctx.fillText(c, x * cell, y * ch);
      }
    }
    ctx.globalAlpha = 1;
    asciiOk = true;
  }

  /* ======================================================================
     3. Animaciones
     ====================================================================== */
  if (!window.gsap) {
    root.classList.remove("anim");
    return; // sin GSAP: página estática y completa
  }
  window.__heroReady = true;
  gsap.registerPlugin(ScrollTrigger);

  $$(".hero__line").forEach(splitChars);
  paintGradient();

  const assetsReady = Promise.all([
    photo.decode ? photo.decode().catch(() => {}) : Promise.resolve(),
    document.fonts ? document.fonts.ready : Promise.resolve(),
  ]).then(() => {
    paintGradient();
    drawAscii();
  });
  let rz;
  window.addEventListener("resize", () => {
    clearTimeout(rz);
    rz = setTimeout(() => { paintGradient(); drawAscii(); ScrollTrigger.refresh(); }, 200);
  });

  const mm = gsap.matchMedia();

  /* Sin animaciones: dejar todo visible */
  mm.add("(prefers-reduced-motion: reduce)", () => {
    root.classList.remove("anim");
  });

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const fine = matchMedia("(pointer: fine)").matches;
    const cleanups = [];

    /* ---------- Scroll suave ---------- */
    let lenis;
    if (window.Lenis) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      const raf = (t) => lenis.raf(t * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      lenis.stop(); // bloqueado mientras está el preloader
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

    /* ---------- Firma: preparar trazos ---------- */
    // Cada trazo se escribe en orden, con duración proporcional a su longitud
    const sigTl = gsap.timeline();
    $$(".signature .sig-stroke, .signature .sig-dot, .signature .sig-swoosh, .signature .sig-star").forEach((el) => {
      if (el.matches(".sig-stroke, .sig-swoosh")) {
        const len = el.getTotalLength();
        // opacity 0 hasta su turno: si no, la punta redondeada se ve como un punto suelto
        gsap.set(el, { strokeDasharray: len, strokeDashoffset: len, opacity: 0 });
        sigTl.set(el, { opacity: 1 }, "-=0.04")
             .to(el, { strokeDashoffset: 0, duration: 0.12 + len / 2400, ease: "power1.inOut" });
      } else if (el.matches(".sig-dot")) {
        sigTl.from(el, { scale: 0, transformOrigin: "50% 50%", duration: 0.18, ease: "back.out(3)" });
      } else {
        sigTl.from(el, { scale: 0, rotate: -90, transformOrigin: "50% 50%", duration: 0.6, ease: "back.out(2.5)" }, "-=0.2")
             .to(el, { scale: 1.25, transformOrigin: "50% 50%", duration: 0.18, yoyo: true, repeat: 1, ease: "sine.inOut" });
      }
    });
    sigTl.pause();

    /* ---------- Intro del hero (se lanza al acabar el preloader) ---------- */
    const intro = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
    intro
      .from(".hero__glow", { scale: 0.2, duration: 2.2 }, 0)
      .from(".hero__name--fill .char", { yPercent: 110, duration: 1.4, stagger: 0.05 }, 0)
      .from(".hero__name--outline .char", { yPercent: -110, duration: 1.4, stagger: 0.05 }, 0.15)
      // clip-path para no chocar con las propiedades que usan el parallax (x, y, scale)
      .from(".hero__figure", { clipPath: "inset(100% -20% 0% -20%)", duration: 1.6, ease: "expo.inOut" }, 0)
      .from(".hero__motto p", { opacity: 0, y: 10, duration: 0.8 }, 1.1)
      .add(sigTl.play(), 1.2)
      .from([".hero__kicker", ".hero__headline", ".hero__cta .btn"], { y: 24, opacity: 0, duration: 1, stagger: 0.1 }, 0.8)
      .from(".nav", { y: -30, opacity: 0, duration: 1 }, 0.8)
      .from(".ticker", { yPercent: 100, opacity: 0, duration: 1 }, 1);

    /* ---------- Preloader ---------- */
    const count = $("[data-count]");
    const bar = $("[data-bar]");
    const counter = { v: 0 };
    const loader = gsap.timeline({ defaults: { ease: "power3.inOut" } });
    loader
      .from(".loader__logo, .loader__motto", { y: 30, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power3.out" })
      .to(counter, {
        v: 100, duration: 1.6, ease: "power2.inOut",
        onUpdate: () => {
          const n = Math.round(counter.v);
          count.textContent = String(n).padStart(2, "0");
          bar.style.transform = `scaleX(${n / 100})`;
        },
      }, 0)
      .add(() => { // espera a que la foto y las fuentes estén listas
        loader.pause();
        Promise.race([assetsReady, new Promise((r) => setTimeout(r, 2500))]).then(() => loader.resume());
      })
      .to(".loader__panel", { yPercent: -100, duration: 0.7 })
      .set(".loader__inner, .loader__bar", { opacity: 0 })
      .set(".loader", { background: "transparent" })
      .add(() => intro.play(), "+=0")
      .to(".loader__panel", { yPercent: -200, duration: 0.8, ease: "power3.in" }, "<")
      .add(() => {
        root.classList.remove("anim");
        if (lenis) lenis.start();
        ScrollTrigger.refresh();
      });
    cleanups.push(() => { loader.kill(); root.classList.remove("anim"); });

    /* ---------- Parallax con el ratón ---------- */
    if (fine) {
      const setters = $$("[data-depth]").map((el) => ({
        d: +el.dataset.depth,
        x: gsap.quickTo(el, "x", { duration: 0.9, ease: "power3" }),
        y: gsap.quickTo(el, "y", { duration: 0.9, ease: "power3" }),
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

    /* ---------- Lente ASCII ---------- */
    const lensEl = $(".lens");
    const hero = $(".hero");
    const R = fine ? 120 : 80;
    const lens = { x: innerWidth / 2, y: innerHeight / 2, r: 0 };
    const lx = gsap.quickTo(lens, "x", { duration: 0.45, ease: "power3" });
    const ly = gsap.quickTo(lens, "y", { duration: 0.45, ease: "power3" });
    const renderLens = () => {
      if (!asciiOk) return;
      const rect = canvas.getBoundingClientRect();
      const k = canvas.offsetWidth / rect.width; // compensa el scale del parallax
      canvas.style.setProperty("--mx", (lens.x - rect.left) * k + "px");
      canvas.style.setProperty("--my", (lens.y - rect.top) * k + "px");
      canvas.style.setProperty("--r", lens.r * k + "px");
      lensEl.style.transform = `translate(${lens.x}px, ${lens.y}px)`;
      lensEl.style.setProperty("--d", lens.r * 2 + "px");
      lensEl.style.opacity = Math.min(1, lens.r / R);
    };
    gsap.ticker.add(renderLens);
    cleanups.push(() => gsap.ticker.remove(renderLens));

    if (fine) {
      const enter = () => gsap.to(lens, { r: R, duration: 0.6, ease: "back.out(1.6)" });
      const leave = () => gsap.to(lens, { r: 0, duration: 0.4, ease: "power3.in" });
      const move = (e) => { lx(e.clientX); ly(e.clientY); };
      hero.addEventListener("pointerenter", enter);
      hero.addEventListener("pointerleave", leave);
      hero.addEventListener("pointermove", move);
      cleanups.push(() => {
        hero.removeEventListener("pointerenter", enter);
        hero.removeEventListener("pointerleave", leave);
        hero.removeEventListener("pointermove", move);
      });
    } else {
      // Táctil: la lente recorre sola la cara y el torso
      let t = 0;
      const wander = () => {
        const rect = canvas.getBoundingClientRect();
        if (rect.bottom < 0) return;
        t += 0.012;
        lens.x = rect.left + rect.width * (0.5 + 0.22 * Math.sin(t * 1.3));
        lens.y = rect.top + rect.height * (0.3 + 0.16 * Math.sin(t * 0.9 + 1));
      };
      gsap.ticker.add(wander);
      intro.call(() => gsap.to(lens, { r: R, duration: 0.8, ease: "back.out(1.6)" }), null, 2.6);
      cleanups.push(() => gsap.ticker.remove(wander));
    }

    /* ---------- Parallax al hacer scroll ---------- */
    const st = gsap.timeline({
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
    });
    st.to(".hero__name--fill", { yPercent: 45, scale: 0.92, ease: "none" }, 0)
      .to(".hero__name--outline", { yPercent: 70, scale: 0.9, opacity: 0, ease: "none" }, 0)
      .to(".hero__figure", { yPercent: -6, scale: 1.08, ease: "none" }, 0)
      .to(".hero__sign", { yPercent: -60, opacity: 0, ease: "none" }, 0)
      .to([".hero__meta", ".hero__cta", ".hero__scroll"], { y: -60, opacity: 0, ease: "none" }, 0)
      .to(".hero__glow", { opacity: 0.3, ease: "none" }, 0);

    /* ---------- Cinta que reacciona a la velocidad del scroll ---------- */
    if (track) {
      let x = 0, dir = 1, boost = 0;
      const half = () => track.scrollWidth / 2;
      const tick = (time, dt) => {
        boost *= 0.92;
        x -= (0.06 + boost) * dir * dt;
        const h = half();
        if (x <= -h) x += h;
        if (x > 0) x -= h;
        track.style.transform = `translate3d(${x}px,0,0)`;
      };
      gsap.ticker.add(tick);
      const vt = ScrollTrigger.create({
        trigger: ".ticker", start: "top bottom", end: "bottom top",
        onUpdate: (self) => {
          dir = self.direction;
          boost = Math.min(1.2, Math.abs(self.getVelocity()) / 2500);
        },
      });
      cleanups.push(() => { gsap.ticker.remove(tick); vt.kill(); });
    }

    /* ---------- Botones magnéticos ---------- */
    if (fine) {
      $$(".hero__cta .btn, .nav .btn").forEach((btn) => {
        btn.classList.add("magnetic");
        const bx = gsap.quickTo(btn, "x", { duration: 0.4, ease: "power3" });
        const by = gsap.quickTo(btn, "y", { duration: 0.4, ease: "power3" });
        btn.addEventListener("pointermove", (e) => {
          const r = btn.getBoundingClientRect();
          bx((e.clientX - r.left - r.width / 2) * 0.35);
          by((e.clientY - r.top - r.height / 2) * 0.35);
        });
        btn.addEventListener("pointerleave", () => {
          gsap.to(btn, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.4)" });
        });
      });
    }

    return () => cleanups.forEach((fn) => fn());
  });
})();
