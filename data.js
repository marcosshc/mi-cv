/* ==========================================================================
   CONTENIDO DE LA WEB — edita solo este archivo para cambiar textos y datos.
   Todo lo marcado con  // TODO  es provisional o inventado: revísalo antes
   de publicar, porque es tu CV y tiene que ser verdad.
   ========================================================================== */
window.SITE = {
  name: {
    first: "Marcos",
    last: "Heredia",
    full: "Marcos Heredia Cerro",
  },

  // Lema corto (pantalla de carga)
  motto: "El esfuerzo no se ve, hasta que se nota.",

  // Frase grande tras la firma. Las palabras entre *asteriscos* van en serif
  // turquesa. Alternativas:
  //  "Sin *atajos*. Solo horas, *hambre* y código que *funciona*."
  //  "Cada línea *cuenta*. Cada error *enseña*. Cada día, *mejor*."
  statement: "Programando mi *futuro* línea a línea. Sin atajos, con *hambre* y dejando *huella* dentro y fuera del código.",

  // Texto gigante que se desliza detrás de la firma (dos filas en sentidos opuestos)
  marquee: {
    serif: ["Constancia", "Disciplina", "Sacrificio"],
    sans: ["Ingeniero informático", "ESI · UCLM", "Ciudad Real"],
  },

  hero: {
    kicker: "Disponible para prácticas · 2027", // TODO: confirma qué buscas y cuándo
    headline: "Ingeniero informático en formación, rama de Tecnologías de la Información.",
    // Palabras que rotan tras "Construyo"
    rotating: ["webs rápidas", "plataformas reales", "apps con IA", "vídeos virales"],
    // Tarjeta "en directo" junto a la foto
    live: [
      { value: 3.8, decimals: 1, suffix: "M", label: "visualizaciones · Trenox" },
      { value: 18.8, decimals: 1, suffix: "K", label: "seguidores en 3 redes" },
      { value: 3, decimals: 0, suffix: "", label: "proyectos reales" },
      { value: 5, decimals: 0, suffix: "", label: "personas en mi equipo · Pozuelo" },
    ],
    badge: "DISPONIBLE · PRÁCTICAS 2027 · PROGRAMA FORTE · ",
    image: {
      src: "assets/img/hero-front.webp",
      srcSmall: "assets/img/hero-front-640.webp",
      android: "assets/img/hero-android.webp",
      androidSmall: "assets/img/hero-android-640.webp",
      width: 1086,
      height: 1222,
      alt: "Marcos Heredia Cerro de frente, con camiseta negra",
    },
  },

  // Trayectoria: cada etapa es un capítulo. "accent" va en serif turquesa
  // dentro del título; "code" es la línea de la terminal de ese capítulo.
  journeyTitle: "De *player one* a ingeniero",
  timeline: [
    {
      year: "2005", tag: "Origen", icon: "gamepad", color: "#FF5DA2",
      title: "Player *one*",
      text: "Nace un curioso de los que desmontan las cosas para ver cómo funcionan.",
      code: ["const marcos = new Developer();", "// cargando curiosidad..."],
    },
    {
      year: "2021", tag: "Bachillerato", icon: "flask", color: "#FFB547",
      title: "Bachillerato *Tecnológico*",
      text: "Salesianos Hermano Gárate, Ciudad Real. Primeras líneas de código y la certeza de querer dedicarme a esto.",
      code: ["import { curiosidad } from 'salesianos';", "decidir('ingeniería informática');"],
    },
    {
      year: "2023", tag: "Universidad", icon: "university", color: "#4F8CFF",
      title: "Ingeniería *Informática*",
      text: "Entro en la Escuela Superior de Informática de la UCLM, en Ciudad Real. Algoritmos, sistemas, redes y muchas horas de práctica.",
      code: ["$ git init carrera", "Initialized empty repository in ~/esi-uclm"],
    },
    {
      year: "2025", tag: "Rama TI", icon: "nodes", color: "#B794F6",
      title: "Rama de *TI*",
      text: "Elijo Tecnologías de la Información: redes, sistemas y servicios. Me especializo en redes, sistemas y servicios web.",
      code: ["$ ssh marcos@esi-uclm", "Bienvenido a la rama de TI"],
    },
    {
      year: "2026", tag: "Cliente real", icon: "ball", color: "#FF5A4E",
      title: "Primer cliente *real*",
      text: "En un equipo de cinco desarrollamos la plataforma web y la tienda del Club Balonmano Pozuelo de Calatrava, con sprints, ramas y revisiones.",
      code: ["$ git push origin marcos", "✓ PR aprobado · desplegado en Vercel"],
    },
    {
      year: "2027", tag: "FORTE", icon: "briefcase", color: "#00F0C0",
      title: "Programa *FORTE*",
      text: "Termino el grado y entro en el programa FORTE de la UCLM, el convenio con empresas del sector para dar el salto profesional: aprender rápido y aportar desde el primer día.",
      code: ["$ git checkout -b forte", "Switched to a new branch 'forte'"],
    },
    {
      year: "2028", tag: "Máster IA · UPM", icon: "brain", color: "#6EE7FF",
      title: "Máster en *IA*",
      text: "El siguiente nivel: el Máster Universitario en Inteligencia Artificial de la Universidad Politécnica de Madrid, primero en la categoría de Informática del ranking de El Mundo 2026/27, compaginado con el trabajo.",
      code: ["model.fit(experiencia, epochs=∞)", "// ¿lo escribimos juntos? _"],
    },
  ],

  // Próximos pasos (bloque del CV)
  nextSteps: [
    { period: "2027", title: "Programa FORTE · UCLM", text: "Convenio de la UCLM con empresas del sector: mi primer paso profesional al terminar el grado.", cvText: "convenio de la UCLM con empresas del sector", icon: "rocket", color: "#00F0C0" },
    { period: "2028 →", title: "Máster en Inteligencia Artificial · UPM", text: "Universidad Politécnica de Madrid: 1.º en Informática en el ranking de másteres de El Mundo 2026/27. Compaginado con el trabajo.", cvText: "compaginado con el trabajo", icon: "brain", color: "#6EE7FF" },
  ],

  // Hall of Fame (fase 3)
  // Los repos de Balonmano y Bicis son privados: solo se enlaza lo que
  // cualquiera puede abrir (la web en Vercel). Si algún repo se hace público,
  // añade su URL en "repo".
  projects: [
    {
      name: "Club Balonmano Pozuelo CVA",
      year: "2026",
      status: "En desarrollo",
      context: "Comercio Electrónico · equipo de 5 · cliente real",
      tagline:
        "Plataforma web y tienda online de Las Espartanas, primer equipo femenino de Castilla-La Mancha en la Liga Guerreras Iberdrola: web pública, panel para que el club lo edite todo en tiempo real, tienda con pagos y cuentas de socios.",
      tags: ["React", "TypeScript", "Supabase", "Stripe", "Playwright"],
      image: "assets/img/projects/balonmano",
      linkLabel: "Ver la web",
      link: "https://pagina-balonmano-fem.vercel.app",
      repo: "",
      // ---- Ficha del proyecto (vista al pulsar la tarjeta) ----
      slug: "balonmano",
      logo: "assets/img/projects/balonmano-logo.webp",
      accent: "#D2152B",
      headline: "La web *oficial* de un club de élite",
      facts: [
        { label: "Asignatura", value: "Comercio Electrónico" },
        { label: "Cliente", value: "Club Balonmano Pozuelo de Calatrava" },
        { label: "Equipo", value: "5 personas" },
        { label: "Mi rol", value: "Desarrollo front-end y back-end" }, // TODO: concreta tu parte
        { label: "Estado", value: "En desarrollo · desplegada en Vercel" },
      ],
      stack: ["react", "typescript", "vite", "tailwindcss", "supabase", "postgresql", "stripe", "vercel"],
      challenge:
        "El club estrenaba categoría en la Liga Guerreras Iberdrola y necesitaba una web a la altura: vender socios, entradas y camisetas, y que su gente pudiera actualizarlo todo sin depender de nadie.",
      contribution: [ // TODO: revisa que esto sea exactamente lo que hiciste tú
        "Trabajo diario en mi rama y entrega por pull requests revisados",
        "Desarrollo de páginas y componentes en React + TypeScript",
        "Integración con Supabase para que el contenido se edite en tiempo real",
        "Pruebas en local con Playwright antes de cada entrega",
      ],
      features: [
        "Web pública de 15+ páginas migrada píxel a píxel desde Eleventy",
        "Panel para que el club edite todo en tiempo real",
        "Tienda con pagos por Stripe y precio especial para socios",
        "Venta de entradas con QR y campaña de socios",
        "Clasificación, calendario y estadísticas de la liga",
        "Versión en español e inglés",
      ],
      gallery: [
        { src: "assets/img/projects/balonmano", caption: "Portada de la web" },
        { src: "assets/img/projects/gallery/balonmano-2", caption: "Tienda oficial" },
        { src: "assets/img/projects/gallery/balonmano-3", caption: "Campaña de socios" },
        { src: "assets/img/projects/gallery/balonmano-4", caption: "Entradas con QR" },
        { src: "assets/img/projects/gallery/balonmano-5", caption: "Liga en directo" },
        { src: "assets/img/projects/gallery/balonmano-6", caption: "Versión móvil" },
      ],
    },
    {
      name: "Trenox",
      year: "2026",
      status: "En crecimiento",
      context: "Proyecto personal · creación de contenido con IA",
      tagline:
        "Mi marca de divulgación en vídeo corto en YouTube, TikTok e Instagram: noticias y curiosidades contadas en menos de un minuto y producidas con IA. Casi 19.000 seguidores y más de 3,8 millones de visualizaciones entre las tres redes en su primer mes. Ahora desarrollo una app con IA que genera estos vídeos.",
      tags: ["IA generativa", "Prompt engineering", "YouTube", "TikTok", "Instagram"],
      image: "assets/img/projects/trenox",
      cvTagline: "Divulgación en vídeo corto con IA: 18,8K seguidores y +3,8M de visualizaciones en 3 redes. Desarrollando una app de IA que genera estos vídeos.",
      linkLabel: "Ver el canal",
      link: "https://www.youtube.com/@SoyTrenox",
      repo: "",
      slug: "trenox",
      logo: "assets/img/projects/trenox-logo.webp",
      accent: "#FE6A00",
      headline: "El mundo en *1 minuto*",
      facts: [
        { label: "Tipo", value: "Proyecto personal" },
        { label: "Seguidores", value: "18,8K en 3 redes" },
        { label: "Visualizaciones", value: "+3,8 millones" },
        { label: "Vídeo más visto", value: "1,75M sumando redes" },
        { label: "En desarrollo", value: "App de IA para generar vídeos" },
      ],
      stack: ["youtube", "tiktok", "instagram"],
      challenge:
        "Explicar lo que pasa en el mundo, y lo que nadie te cuenta, en menos de 60 segundos: con un gancho que retenga desde el primer segundo y un ritmo de publicación que solo es posible apoyándose en la IA.",
      contribution: [
        "Selección de temas a partir de noticias y tendencias del día",
        "Guiones de menos de un minuto con gancho inicial",
        "Producción con herramientas de IA: voz, imagen y montaje",
        "Publicación en tres plataformas y análisis de la retención",
        "Desarrollo de una app con IA que genera los vídeos con mis prompts y mi método",
      ],
      features: [
        "YouTube: 7,8K suscriptores y 1,24M de visualizaciones",
        "Instagram: 7,3K seguidores y 1,26M de visualizaciones en 30 días",
        "TikTok: 3,7K seguidores, 1,3M de visualizaciones y 72K me gusta",
        "98,3 % del alcance en Instagram llega a personas que no me siguen",
        "Presencia en YouTube Shorts, TikTok e Instagram Reels",
        "En desarrollo: app con IA que convierte un tema en un vídeo listo (guion, voz, escenas y montaje)",
        "Objetivo: abrir la app a otros creadores",
      ],
      gallery: [
        { src: "assets/img/projects/trenox", caption: "Portada" },
        { src: "assets/img/projects/gallery/trenox-2", caption: "Los vídeos más virales" },
        { src: "assets/img/projects/gallery/trenox-3", caption: "Datos reales por plataforma" },
        { src: "assets/img/projects/gallery/trenox-4", caption: "Alcance orgánico" },
        { src: "assets/img/projects/gallery/trenox-5", caption: "Flujo de producción con IA" },
        { src: "assets/img/projects/gallery/trenox-6", caption: "La app en desarrollo" },
      ],
      // Aplicación en desarrollo (bloque destacado en la ficha)
      app: {
        name: "Trenox Studio",
        status: "En desarrollo",
        image: "assets/img/projects/gallery/trenox-6",
        text: "Una aplicación web con IA para que cualquier persona pueda crear vídeos como los de Trenox. Escribes un tema o una noticia y la app hace el resto usando mis prompts, mi estructura de guion y mi estilo visual.",
        steps: [
          "Eliges el tema o pegas una noticia",
          "Genera el guion con mis prompts y la estructura de gancho que mejor funciona",
          "Crea la voz, las escenas y las ilustraciones con IA",
          "Monta el vídeo con subtítulos y portada, listo para YouTube, TikTok e Instagram",
        ],
      },
      socials: {
        youtube: "https://www.youtube.com/@SoyTrenox",
        tiktok: "https://www.tiktok.com/@soytrenox",
        instagram: "https://www.instagram.com/soytrenox",
      },
    },
    {
      name: "Préstamo de bicis eléctricas",
      year: "2026",
      status: "En desarrollo",
      context: "Tecnologías y Sistemas Web · ESI-UCLM",
      tagline:
        "Plataforma para que los ayuntamientos gestionen un servicio de bicis eléctricas: 3 microservicios en Spring Boot (cuentas, estaciones y bicis, y un simulador de circulación), 2 frontends en Angular para ayuntamientos y ciudadanos, y MySQL.",
      tags: ["Java 21", "Spring Boot", "Angular", "MySQL", "REST · Swagger"],
      image: "assets/img/projects/bicis",
      linkLabel: "",
      link: "",
      repo: "",
      slug: "bicis",
      logo: "assets/img/projects/bicis-logo.svg",
      accent: "#6EE7FF",
      headline: "Movilidad eléctrica para *ayuntamientos*",
      facts: [
        { label: "Asignatura", value: "Tecnologías y Sistemas Web" },
        { label: "Curso", value: "2026/27 · ESI-UCLM" },
        { label: "Arquitectura", value: "3 microservicios + 2 fronts" },
        { label: "Mi rol", value: "Back-end y front-end" },
        { label: "Estado", value: "En desarrollo" },
      ],
      stack: ["openjdk", "springboot", "angular", "typescript", "mysql"],
      challenge:
        "Dar a cualquier ayuntamiento un servicio de préstamo de bicis eléctricas: cargar sus calles reales, colocar estaciones, repartir bicis y ver cómo se mueven en directo.",
      contribution: [
        "Backends en Spring Boot con Java 21 y JPA / Hibernate",
        "Registro, login y tokens de usuario",
        "Ubicación de estaciones sobre direcciones reales de idee.es",
        "Fronts en Angular con mapa y eventos SSE",
      ],
      features: [
        "Carga de municipios con su callejero real",
        "Estaciones con capacidad y reparto de bicis",
        "Simulador: cada bici es un hilo que recorre su ruta",
        "Mapa en tiempo real con Server-Sent Events",
        "API documentada con Swagger / OpenAPI",
      ],
      gallery: [
        { src: "assets/img/projects/bicis", caption: "Portada" },
        { src: "assets/img/projects/gallery/bicis-2", caption: "Microservicios" },
        { src: "assets/img/projects/gallery/bicis-3", caption: "API REST" },
        { src: "assets/img/projects/gallery/bicis-4", caption: "Simulador en vivo" },
        { src: "assets/img/projects/gallery/bicis-5", caption: "Modelo de datos" },
      ],
    },
  ],

  // Contadores de la franja de stats (fase 3)
  stats: [
    { value: 3, suffix: "", label: "Proyectos destacados" },
    { value: 8, suffix: "+", label: "Lenguajes y tecnologías web" },
    { value: 5, suffix: "", label: "Años programando" },
    { value: 1, suffix: "", label: "Cliente real" },
  ],

  // CV clásico (fase 4)
  cv: {
    summary:
      "Estudiante de 4º de Ingeniería Informática (Tecnologías de la Información) en la ESI de la UCLM. Me muevo con soltura entre el desarrollo web y los sistemas: he desarrollado la plataforma de un club real en un equipo de cinco y he creado Trenox, una marca de divulgación con IA con casi 19.000 seguidores y más de 3,8 millones de visualizaciones. Mi siguiente paso es el programa FORTE y, después, el Máster en Inteligencia Artificial de la UPM compaginado con el trabajo.",
    facts: [
      { label: "Ubicación", value: "Ciudad Real, España" },
      { label: "Disponibilidad", value: "Programa FORTE · 2027" },
      { label: "Objetivo", value: "Máster en IA · UPM" },
      { label: "Carné de conducir", value: "Permiso B" },
      { label: "Áreas", value: "Desarrollo web · Sistemas" },
    ],
  },
  education: [
    {
      period: "2023 – actualidad",
      title: "Grado en Ingeniería Informática · Tecnologías de la Información",
      place: "Escuela Superior de Informática (UCLM), Ciudad Real",
    },
    {
      period: "2021 – 2023",
      title: "Bachillerato Tecnológico",
      place: "Salesianos Hermano Gárate, Ciudad Real",
    },
  ],
  experience: [], // Prácticas en el futuro: se añadirán aquí

  // Niveles: "Avanzado" · "Intermedio-alto" · "Intermedio".
  // icons: nombres de archivo en assets/icons/ (logos oficiales a color).
  // Si alguna skill no te convence, bórrala o cámbiale el nivel.
  skills: [
    {
      group: "Lenguajes", icon: "code", color: "#00F0C0",
      items: [
        { name: "Python", level: "Avanzado", icons: ["python"] },
        { name: "Java", level: "Avanzado", icons: ["openjdk"] },
        { name: "JavaScript", level: "Avanzado", icons: ["javascript"] },
        { name: "SQL", level: "Avanzado", icons: ["sql"] },
        { name: "TypeScript", level: "Intermedio-alto", icons: ["typescript"] },
        { name: "C", level: "Intermedio-alto", icons: ["c"] },
        { name: "Bash", level: "Intermedio-alto", icons: ["gnubash"] },
      ],
    },
    {
      group: "Desarrollo web", icon: "layout", color: "#61DAFB",
      items: [
        { name: "HTML y CSS", level: "Avanzado", icons: ["html5", "css3"] },
        { name: "React + Vite", level: "Intermedio-alto", icons: ["react", "vite"] },
        { name: "Angular", level: "Intermedio-alto", icons: ["angular"] },
        { name: "Tailwind CSS", level: "Intermedio-alto", icons: ["tailwindcss"] },
        { name: "GSAP (animación)", level: "Intermedio-alto", icons: ["greensock"] },
        { name: "WordPress", level: "Intermedio-alto", icons: ["wordpress"] },
        { name: "Spring Boot (APIs REST)", level: "Intermedio-alto", icons: ["springboot"] },
        { name: "APIs REST", level: "Intermedio-alto", icons: ["api"] },
      ],
    },
    {
      group: "Datos y servicios", icon: "database", color: "#3FCF8E",
      items: [
        { name: "PostgreSQL", level: "Intermedio-alto", icons: ["postgresql"] },
        { name: "MySQL", level: "Intermedio-alto", icons: ["mysql"] },
        { name: "Supabase", level: "Intermedio-alto", icons: ["supabase"] },
        { name: "Pagos con Stripe", level: "Intermedio", icons: ["stripe"] },
      ],
    },
    {
      group: "Sistemas y redes", icon: "server", color: "#FCC624",
      items: [
        { name: "Linux", level: "Avanzado", icons: ["linux"] },
        { name: "Redes TCP/IP", level: "Intermedio-alto", icons: ["network"] },
        { name: "Sistemas distribuidos (ZeroC Ice, RPC)", level: "Intermedio-alto", icons: ["distributed"] },
        { name: "Docker", level: "Intermedio", icons: ["docker"] },
      ],
    },
    {
      group: "Herramientas y forma de trabajar", icon: "tools", color: "#FF8A65",
      items: [
        { name: "Git y GitHub (ramas, pull requests)", level: "Avanzado", icons: ["git", "github"] },
        { name: "Scrum y sprints", level: "Intermedio-alto", icons: ["scrum"] },
        { name: "IA generativa (vídeo, voz e imagen)", level: "Avanzado", icons: ["ai"] },
        { name: "Despliegue en Vercel y GitHub Pages", level: "Intermedio-alto", icons: ["vercel", "github"] },
        { name: "Tests E2E con Playwright", level: "Intermedio", icons: ["tests"] },
      ],
    },
  ],
  // icon: uno de los iconos de trazo definidos en main.js (ICONS)
  softSkills: [
    { name: "Constancia", text: "No suelto un problema hasta que funciona.", icon: "flame", color: "#FF8A65" },
    { name: "Trabajo en equipo", text: "Cinco personas, un repositorio, ramas y revisiones sin pisarnos.", icon: "users", color: "#61DAFB" },
    { name: "Resolución de problemas", text: "Divido, pruebo y depuro hasta encontrar la causa.", icon: "puzzle", color: "#B794F6" },
    { name: "Aprendizaje rápido", text: "De Spring Boot a React, Supabase y la IA generativa en el mismo curso.", icon: "zap", color: "#FCC624" },
    { name: "Trato con el cliente", text: "Requisitos, entregas y cambios con un club de verdad.", icon: "handshake", color: "#00F0C0" },
  ],
  languages: [
    { name: "Español", level: "Nativo" },
    { name: "Inglés", level: "B1 · Cambridge B1 Preliminary", note: "Preparando el Cambridge B2 First" },
  ],

  contact: {
    email: "marcos.heredia@alu.uclm.es",
    linkedin: "", // pendiente de crear
    github: "https://github.com/marcosshc",
    cvPdf: "assets/cv-marcos-heredia.pdf", // se regenera con tools/generar_cv_pdf.py
  },
};
