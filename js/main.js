/* ==========================================================================
   main.js — render desde data.js + animaciones (GSAP, ScrollTrigger, Lenis)
   Si GSAP no carga, la página se ve completa igualmente (sin animación).
   ========================================================================== */
(() => {
  const SITE = window.SITE || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const get = (obj, path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), obj);

  /* ---------- 1. Contenido desde data.js ---------- */
  $$("[data-bind]").forEach((el) => {
    const v = get(SITE, el.dataset.bind);
    if (typeof v === "string" && v) el.textContent = v;
  });
  if (SITE.name) {
    $$('[data-name="first"]').forEach((el) => (el.textContent = SITE.name.first));
    $$('[data-name="last"]').forEach((el) => (el.textContent = SITE.name.last));
    $("#hero-title").textContent = SITE.name.full;
  }
  const img = SITE.hero && SITE.hero.image;
  if (img) {
    const photo = $(".hero__photo");
    photo.alt = img.alt;
    photo.src = img.src;
    photo.srcset = `${img.srcSmall} 469w, ${img.src} ${img.width}w`;
  }
  if (SITE.contact && SITE.contact.cvPdf) $$("[data-cv-link]").forEach((a) => (a.href = SITE.contact.cvPdf));

  /* ---------- 2. Nav con fondo al hacer scroll ---------- */
  const nav = $("[data-nav]");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- 3. Separar letras del nombre ---------- */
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
  // El degradado se reparte por la línea completa aunque cada letra se mueva sola
  function paintGradient() {
    $$(".hero__name--fill .hero__line").forEach((line) => {
      const w = line.scrollWidth;
      line.style.setProperty("--line-w", w + "px");
      $$(".char", line).forEach((c) => c.style.setProperty("--char-x", -c.offsetLeft + "px"));
    });
  }

  /* ---------- 4. Animaciones ---------- */
  if (!window.gsap) return; // sin GSAP: página estática y completa
  gsap.registerPlugin(ScrollTrigger);

  $$(".hero__line").forEach(splitChars);
  document.fonts && document.fonts.ready.then(paintGradient);
  paintGradient();
  window.addEventListener("resize", paintGradient);

  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // Scroll suave con inercia
    let lenis;
    if (window.Lenis) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      const raf = (t) => lenis.raf(t * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      // Los enlaces internos usan Lenis (y mueven el foco para teclado)
      $$('a[href^="#"]').forEach((a) =>
        a.addEventListener("click", (e) => {
          const target = $(a.getAttribute("href"));
          if (!target) return;
          e.preventDefault();
          lenis.scrollTo(target, { offset: 0 });
          target.setAttribute("tabindex", "-1");
          target.focus({ preventScroll: true });
        })
      );
    }

    // Intro: las letras suben, la foto emerge, el texto aparece
    const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
    intro
      .from(".hero__glow", { scale: 0.2, duration: 2 }, 0)
      .from(".hero__name--fill .char", { yPercent: 110, duration: 1.3, stagger: 0.045 }, 0.1)
      .from(".hero__name--outline .char", { yPercent: -110, duration: 1.3, stagger: 0.045 }, 0.25)
      // clip-path para no chocar con las propiedades que usan el parallax (x, y, scale)
      .from(".hero__photo", { clipPath: "inset(100% -20% 0% -20%)", duration: 1.6, ease: "expo.inOut" }, 0.2)
      .from([".hero__kicker", ".hero__headline", ".hero__cta .btn"], { y: 24, opacity: 0, duration: 1, stagger: 0.1 }, 0.9)
      .from(".nav", { y: -30, opacity: 0, duration: 1 }, 0.9);

    // Parallax con el ratón (solo dispositivos con puntero fino)
    const layers = $$("[data-depth]");
    let mouseCleanup = () => {};
    if (matchMedia("(pointer: fine)").matches) {
      const setters = layers.map((el) => ({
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
      mouseCleanup = () => window.removeEventListener("mousemove", onMove);
    }

    // Parallax al hacer scroll: el nombre se queda atrás, la foto avanza
    const st = gsap.timeline({
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
    });
    st.to(".hero__name--fill", { yPercent: 45, scale: 0.92, ease: "none" }, 0)
      .to(".hero__name--outline", { yPercent: 70, scale: 0.9, opacity: 0, ease: "none" }, 0)
      .to(".hero__photo", { yPercent: -8, scale: 1.08, ease: "none" }, 0)
      .to([".hero__meta", ".hero__cta", ".hero__scroll"], { y: -60, opacity: 0, ease: "none" }, 0)
      .to(".hero__glow", { opacity: 0.3, ease: "none" }, 0);

    return () => {
      mouseCleanup();
      if (lenis) lenis.destroy();
    };
  });
})();
