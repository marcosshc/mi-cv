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

  // Manifiesto: palabra a palabra; *entre asteriscos* = resaltado
  const mText = $("[data-manifesto]");
  if (mText && SITE.manifesto) {
    mText.textContent = "";
    SITE.manifesto.split(/(\*[^*]+\*)/).forEach((chunk) => {
      if (!chunk) return;
      const hl = chunk.startsWith("*");
      chunk.replace(/\*/g, "").split(/(\s+)/).forEach((w) => {
        if (!w) return;
        if (/^\s+$/.test(w)) return mText.append(" ");
        const s = document.createElement("span");
        s.className = hl ? "w hl" : "w";
        s.textContent = w;
        mText.append(s);
      });
    });
  }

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

  /* ======================================================================
     3. Animaciones
     ====================================================================== */
  if (!window.gsap) {
    root.classList.remove("anim", "motion");
    return; // sin GSAP: página estática y completa
  }
  window.__heroReady = true;
  gsap.registerPlugin(ScrollTrigger);

  $$(".hero__line").forEach(splitChars);
  paintGradient();

  const decode = (im) => (im.decode ? im.decode().catch(() => {}) : Promise.resolve());
  const assetsReady = Promise.all([decode(photo), document.fonts ? document.fonts.ready : 0]).then(paintGradient);
  let rz;
  window.addEventListener("resize", () => {
    clearTimeout(rz);
    rz = setTimeout(() => { paintGradient(); ScrollTrigger.refresh(); }, 200);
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

    /* ---------- Intro del hero (tras el preloader) ---------- */
    const scan = { p: -40 };
    const setScan = () => figure.style.setProperty("--scan", scan.p + "%");
    const intro = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
    intro
      .from(".hero__glow", { scale: 0.2, duration: 2.2 }, 0)
      .from(".hero__name--fill .char", { yPercent: 110, duration: 1.4, stagger: 0.05 }, 0)
      .from(".hero__name--outline .char", { yPercent: -110, duration: 1.4, stagger: 0.05 }, 0.15)
      // clip-path para no chocar con las propiedades que usa el parallax (x, y, scale)
      .from(".hero__figure", { clipPath: "inset(100% -20% 0% -20%)", duration: 1.5, ease: "expo.inOut" }, 0)
      // Escáner: una franja recorre la figura y la convierte en androide al pasar
      .add(() => setStatus("ESCANEANDO…"), 1.1)
      .to(scan, { p: 125, duration: 1.8, ease: "power2.inOut", onUpdate: setScan }, 1.1)
      .add(() => setStatus("HUMANO"), 2.9)
      .from(".hud", { opacity: 0, y: 12, duration: 0.8, stagger: 0.1 }, 1.1)
      .from([".hero__kicker", ".hero__headline", ".hero__cta .btn"], { y: 24, opacity: 0, duration: 1, stagger: 0.1 }, 0.8)
      .from(".nav", { y: -30, opacity: 0, duration: 1 }, 0.8);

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
      .add(() => intro.play())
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

    /* ---------- Lente: revela al androide ---------- */
    const lensEl = $(".lens");
    const hero = $(".hero");
    const R = fine ? 150 : 95;
    const lens = { x: innerWidth / 2, y: innerHeight / 2, r: 0 };
    const lx = gsap.quickTo(lens, "x", { duration: 0.45, ease: "power3" });
    const ly = gsap.quickTo(lens, "y", { duration: 0.45, ease: "power3" });
    const renderLens = () => {
      const rect = figure.getBoundingClientRect();
      const k = figure.offsetWidth / rect.width; // compensa el scale del parallax
      android.style.setProperty("--mx", (lens.x - rect.left) * k + "px");
      android.style.setProperty("--my", (lens.y - rect.top) * k + "px");
      android.style.setProperty("--r", lens.r * k + "px");
      lensEl.style.transform = `translate(${lens.x}px, ${lens.y}px)`;
      lensEl.style.setProperty("--d", lens.r * 2 + "px");
      lensEl.style.opacity = Math.min(1, lens.r / R);
    };
    gsap.ticker.add(renderLens);
    cleanups.push(() => gsap.ticker.remove(renderLens));

    if (fine) {
      const enter = () => { gsap.to(lens, { r: R, duration: 0.6, ease: "back.out(1.6)" }); setStatus("ANDROIDE"); };
      const leave = () => { gsap.to(lens, { r: 0, duration: 0.4, ease: "power3.in" }); setStatus("HUMANO"); };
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
      // Táctil: la lente recorre sola la cara
      let t = 0;
      const wander = () => {
        const rect = figure.getBoundingClientRect();
        if (rect.bottom < 0) return;
        t += 0.012;
        lens.x = rect.left + rect.width * (0.5 + 0.2 * Math.sin(t * 1.3));
        lens.y = rect.top + rect.height * (0.36 + 0.14 * Math.sin(t * 0.9 + 1));
      };
      gsap.ticker.add(wander);
      intro.call(() => gsap.to(lens, { r: R, duration: 0.8, ease: "back.out(1.6)" }), null, 3);
      cleanups.push(() => gsap.ticker.remove(wander));
    }

    /* ---------- Parallax al hacer scroll ---------- */
    gsap.timeline({
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
    })
      .to(".hero__name--fill", { yPercent: 45, scale: 0.92, ease: "none" }, 0)
      .to(".hero__name--outline", { yPercent: 70, scale: 0.9, opacity: 0, ease: "none" }, 0)
      .to(".hero__figure", { yPercent: -6, scale: 1.08, ease: "none" }, 0)
      .to([".hero__meta", ".hero__cta", ".hero__scroll", ".hero__hud"], { y: -60, opacity: 0, ease: "none" }, 0)
      .to(".hero__glow", { opacity: 0.3, ease: "none" }, 0);

    /* ---------- Manifiesto: la firma se escribe con el scroll ---------- */
    const strokes = $$(".manifesto .sig-m");
    if (strokes.length) {
      const sigwrap = $(".manifesto__sigwrap");
      const textEl = $(".manifesto__text");
      const lens2 = strokes.map((p) => p.getTotalLength());
      const total = lens2.reduce((a, b) => a + b, 0);
      // Centrar la firma mientras la frase aún no está
      const centerY = () => (textEl.offsetHeight + parseFloat(getComputedStyle(textEl).marginTop)) / 2;

      const mf = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: ".manifesto", start: "top top", end: "bottom bottom", scrub: 0.8, invalidateOnRefresh: true },
      });
      gsap.set(textEl, { opacity: 0 });
      mf.fromTo(sigwrap, { y: centerY, scale: 1.12 }, { y: centerY, scale: 1.12, duration: 0.6 }, 0);
      let t = 0.3;
      strokes.forEach((p, i) => {
        const len = lens2[i];
        const dur = Math.max(0.12, (len / total) * 5);
        // opacity 0 hasta su turno: la punta redondeada de la máscara revelaría un punto
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len, opacity: 0 });
        mf.set(p, { opacity: 1 }, t).to(p, { strokeDashoffset: 0, duration: dur, ease: "power1.inOut" }, t);
        t += dur * 0.92;
      });
      mf.to(".manifesto__spark", { opacity: 1, duration: 0.3 }, t)
        .to(sigwrap, { y: 0, scale: 0.82, duration: 1.2, ease: "power2.inOut" }, t + 0.4)
        .to(textEl, { opacity: 1, duration: 0.5 }, t + 0.9)
        .to(".manifesto__text .w", { opacity: 1, duration: 0.25, stagger: 0.09 }, t + 1.1)
        .to({}, { duration: 0.8 }); // pausa final antes de soltar el pin
      cleanups.push(() => mf.scrollTrigger && mf.scrollTrigger.kill());
    }

    /* ---------- Cinta que reacciona a la velocidad del scroll ---------- */
    if (track) {
      let x = 0, dir = 1, boost = 0;
      const tick = (time, dt) => {
        boost *= 0.92;
        x -= (0.06 + boost) * dir * dt;
        const h = track.scrollWidth / 2;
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
