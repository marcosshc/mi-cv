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
    kicker: "Prácticas · desde septiembre 2027",
    headline:
      "Ingeniero informático en formación, rama de Tecnologías de la Información. Construyo webs rápidas, accesibles y con carácter.",
    // Tres datos que me destacan (bajo la frase de la portada)
    highlights: [
      { value: "3 proyectos", label: "de desarrollo web, IA y microservicios" },
      { value: "+4,4M", label: "visualizaciones con Trenox, mi proyecto de IA" },
      { value: "Inglés B1", label: "Cambridge, 2023 · preparando el B2" },
    ],
    badge: "DISPONIBLE · PRÁCTICAS · SEPTIEMBRE 2027 · ",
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
      text: "Elijo la especialidad de Tecnologías de la Información: redes, sistemas y servicios web.",
      code: ["$ ssh marcos@esi-uclm", "Bienvenido a la rama de TI"],
    },
    {
      year: "2026", tag: "Proyectos", icon: "briefcase", color: "#FF5A4E",
      title: "Del aula a los *proyectos*",
      text: "Último curso del grado. Llevo lo aprendido a aplicaciones web completas y lanzo Trenox, mi propio proyecto con inteligencia artificial.",
      code: ["$ git push origin main", "✓ 3 proyectos en marcha"],
    },
  ],

  // Qué busco: una sola idea clara (web y PDF)
  goal: {
    lead: "Empezar en una empresa con el programa FORTE de la UCLM y *quedarme para crecer* en ella.",
    text: "Puedo incorporarme a partir de septiembre de 2027. Me interesa especialmente la inteligencia artificial, que ya aplico en Trenox, y estoy valorando distintos másteres para seguir formándome en este campo sin dejar de trabajar.",
  },

  // Hall of Fame (fase 3)
  // Los repos de Balonmano y Bicis son privados: solo se enlaza lo que
  // cualquiera puede abrir (la web en Vercel). Si algún repo se hace público,
  // añade su URL en "repo".
  projects: [
    {
      name: "Club Balonmano Pozuelo CVA",
      year: "2026",
      status: "Propuesta",
      context: "Desarrollo full-stack · equipo de 5",
      tagline:
        "Propuesta de web y tienda online para Las Espartanas, primer equipo femenino de Castilla-La Mancha en la Liga Guerreras Iberdrola. Desarrollé las piezas clave de la web pública: la portada, la tienda completa y los pagos con Stripe.",
      cvTagline:
        "Propuesta de web y tienda para el club, en un equipo de cinco. Desarrollé la portada, la tienda completa (cesta, pedidos y correos) y los pagos con Stripe.",
      tags: ["React", "TypeScript", "Supabase", "Stripe", "Playwright"],
      image: "assets/img/projects/balonmano",
      linkLabel: "Ver la propuesta",
      link: "https://pagina-balonmano-fem.vercel.app",
      repo: "",
      // ---- Ficha del proyecto (vista al pulsar la tarjeta) ----
      slug: "balonmano",
      logo: "assets/img/projects/balonmano-logo.webp",
      accent: "#D2152B",
      headline: "Una *propuesta* para un club de élite",
      facts: [
        { label: "Tipo", value: "Proyecto universitario" },
        { label: "Dirigida a", value: "Club Balonmano Pozuelo de Calatrava" },
        { label: "Equipo", value: "5 personas" },
        { label: "Mi parte", value: "Portada, tienda, pagos y socios" },
        { label: "Estado", value: "Propuesta pendiente de la decisión del club" },
      ],
      stack: ["react", "typescript", "vite", "tailwindcss", "supabase", "postgresql", "stripe", "vercel"],
      challenge:
        "El club estrenaba categoría en la Liga Guerreras Iberdrola. Nuestra propuesta le plantea una web a la altura: vender abonos y camisetas, informar a la afición y poder actualizar el contenido sin depender de nadie.",
      contribution: [
        "Tienda completa: catálogo con filtros, camisetas personalizadas, cesta por pasos y pedidos",
        "Pagos en línea con Stripe, también en el alta de socios",
        "Diseño y desarrollo de la portada y de las páginas principales, adaptadas a móvil",
        "Correos automáticos de pedidos y reembolsos, con Supabase",
        "Calidad: pruebas automáticas con Playwright, accesibilidad y seguridad de la tienda",
      ],
      features: [
        "Tienda oficial con precio especial para socios",
        "Alta de socios en línea, con cuatro tipos de abono",
        "Calendario, clasificación y estadísticas de la liga",
        "Cuentas de cliente y seguimiento de pedidos",
        "Panel para que el club edite la web, a cargo de otros miembros del equipo",
        "Versión en español e inglés",
      ],
      gallery: [
        { src: "assets/img/projects/balonmano", caption: "Portada de la web" },
        { src: "assets/img/projects/gallery/balonmano-2", caption: "Tienda oficial" },
        { src: "assets/img/projects/gallery/balonmano-3", caption: "Compra en cuatro pasos" },
        { src: "assets/img/projects/gallery/balonmano-4", caption: "Campaña de socios" },
        { src: "assets/img/projects/gallery/balonmano-5", caption: "Calendario de la liga" },
        { src: "assets/img/projects/gallery/balonmano-6", caption: "Versión móvil" },
      ],
    },
    {
      name: "Trenox",
      year: "2026",
      status: "En crecimiento",
      context: "Proyecto personal · creación de contenido con IA",
      tagline:
        "Mi marca de divulgación en vídeo corto en YouTube, TikTok e Instagram: noticias y curiosidades contadas en menos de un minuto y producidas con IA. Más de 23.000 seguidores y 4,4 millones de visualizaciones entre las tres redes en dos meses. Ahora desarrollo una app con IA que genera estos vídeos.",
      tags: ["IA generativa", "Prompt engineering", "YouTube", "TikTok", "Instagram"],
      image: "assets/img/projects/trenox",
      cvTagline: "Divulgación en vídeo corto con IA: 23,3K seguidores y +4,4M de visualizaciones en 3 redes. Desarrollando una app de IA que genera estos vídeos.",
      links: [
        { label: "YouTube", url: "https://www.youtube.com/@SoyTrenox" },
        { label: "TikTok", url: "https://www.tiktok.com/@soytrenox" },
        { label: "Instagram", url: "https://www.instagram.com/soytrenox" },
      ],
      repo: "",
      slug: "trenox",
      logo: "assets/img/projects/trenox-logo.webp",
      accent: "#FE6A00",
      headline: "El mundo en *1 minuto*",
      facts: [
        { label: "Tipo", value: "Proyecto personal" },
        { label: "Seguidores", value: "23,3K en 3 redes" },
        { label: "Visualizaciones", value: "+4,4 millones" },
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
        "YouTube: 9,9K suscriptores y 1,84M de visualizaciones",
        "Instagram: 8,9K seguidores y más de 1,26M de visualizaciones",
        "TikTok: 4,5K seguidores, más de 1,3M de visualizaciones y 96,6K me gusta",
        "98,3 % del alcance en Instagram llega a personas que no me siguen",
        "Presencia en YouTube, TikTok e Instagram",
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
    },
    {
      name: "Préstamo de bicis eléctricas",
      year: "2026",
      status: "Terminado",
      context: "Desarrollo full-stack · microservicios",
      tagline:
        "Un servicio completo de bicis eléctricas para ciudades. El ayuntamiento compra las bicis, coloca las estaciones y ve en un mapa cómo se mueven en directo. El ciudadano se registra, encuentra la estación más cercana y alquila una bici con un botón.",
      cvTagline:
        "Servicio de bicis eléctricas para ayuntamientos y ciudadanos, con mapa en directo, pagos con Stripe y doble factor. Tres microservicios en Spring Boot y dos webs en Angular.",
      tags: ["Java 21", "Spring Boot", "Angular", "MySQL", "WebSocket"],
      image: "assets/img/projects/bicis",
      linkLabel: "",
      link: "",
      repo: "",
      slug: "bicis",
      logo: "assets/img/projects/bicis-logo.svg",
      accent: "#FFC72C",
      headline: "Tu ciudad, sobre *dos ruedas*",
      facts: [
        { label: "Tipo", value: "Proyecto universitario" },
        { label: "Para quién", value: "Ayuntamientos y ciudadanos" },
        { label: "Arquitectura", value: "3 microservicios + 2 webs" },
        { label: "Mi rol", value: "Back-end y front-end" },
        { label: "Pruebas", value: "Más de 90 pruebas automáticas" },
      ],
      stack: ["openjdk", "springboot", "angular", "typescript", "mysql", "stripe"],
      challenge:
        "Poner en marcha un servicio de bicis tiene dos caras: el ayuntamiento necesita controlar la flota y el ciudadano solo quiere coger una bici y salir. Son dos aplicaciones distintas que comparten los mismos datos, al instante.",
      contribution: [
        "Tres microservicios en Spring Boot: usuarios, alquileres y simulador",
        "Dos webs en Angular, una para el ayuntamiento y otra para el ciudadano",
        "Mapa en directo por WebSocket, con las bicis moviéndose por calles reales",
        "Seguridad y pagos: doble factor con código QR y cobros con Stripe",
        "Pruebas unitarias, de extremo a extremo y de rendimiento",
      ],
      features: [
        "Compra de bicis y reparto por estaciones",
        "Estaciones situadas en direcciones reales",
        "Alquiler desde la estación en la que estás",
        "Ruta a pie hasta la estación, con metros y minutos",
        "Batería y estado de cada bici",
        "Registro con confirmación por correo y firma",
      ],
      gallery: [
        { src: "assets/img/projects/bicis", caption: "Portada" },
        { src: "assets/img/projects/gallery/bicis-2", caption: "Mapa en directo" },
        { src: "assets/img/projects/gallery/bicis-3", caption: "Alquilar una bici" },
        { src: "assets/img/projects/gallery/bicis-4", caption: "Cómo llegar a la estación" },
        { src: "assets/img/projects/gallery/bicis-5", caption: "Gestión de la flota" },
        { src: "assets/img/projects/gallery/bicis-6", caption: "Arquitectura" },
      ],
    },
  ],

  // Contadores de la franja de stats (fase 3)
  stats: [
    { value: 3, suffix: "", label: "Proyectos destacados" },
    { value: 8, suffix: "+", label: "Lenguajes y tecnologías web" },
    { value: 5, suffix: "", label: "Años programando" },
  ],

  // CV clásico (fase 4)
  cv: {
    summary:
      "Estudiante de 4.º de Ingeniería Informática en la UCLM, en la especialidad de Tecnologías de la Información. Me gusta crear aplicaciones web completas, del diseño a la base de datos, y cuidar cada detalle. También he creado Trenox, un proyecto de divulgación con IA con más de 23.000 seguidores y 4,4 millones de visualizaciones. Busco una empresa en la que aprender, aportar y crecer a largo plazo.",
    facts: [
      { label: "Ubicación", value: "Ciudad Real, España" },
      { label: "Formación", value: "4.º de Ing. Informática · UCLM" },
      { label: "Disponibilidad", value: "Desde septiembre de 2027" },
      { label: "Objetivo", value: "FORTE y seguir en la empresa" },
      { label: "Carné de conducir", value: "Permiso B" },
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
        { name: "Java", level: "Avanzado", icons: ["openjdk"] },
        { name: "JavaScript", level: "Intermedio-alto", icons: ["javascript"] },
        { name: "SQL", level: "Intermedio-alto", icons: ["sql"] },
        { name: "TypeScript", level: "Intermedio-alto", icons: ["typescript"] },
      ],
    },
    {
      group: "Desarrollo web", icon: "layout", color: "#61DAFB",
      items: [
        { name: "HTML y CSS", level: "Avanzado", icons: ["html5", "css3"] },
        { name: "React", level: "Intermedio-alto", icons: ["react"] },
        { name: "Spring Boot", level: "Intermedio-alto", icons: ["springboot"] },
        { name: "Angular", level: "Intermedio-alto", icons: ["angular"] },
      ],
    },
    {
      group: "Bases de datos", icon: "database", color: "#3FCF8E",
      items: [
        { name: "MySQL", level: "Intermedio-alto", icons: ["mysql"] },
        { name: "PostgreSQL", level: "Intermedio-alto", icons: ["postgresql"] },
        { name: "Supabase", level: "Intermedio-alto", icons: ["supabase"] },
      ],
    },
    {
      group: "Herramientas", icon: "tools", color: "#FF8A65",
      items: [
        { name: "Git y GitHub", level: "Avanzado", icons: ["git", "github"] },
        { name: "IA generativa", level: "Avanzado", icons: ["ai"] },
        { name: "Scrum", level: "Intermedio-alto", icons: ["scrum"] },
      ],
    },
  ],
  // icon: uno de los iconos de trazo definidos en main.js (ICONS)
  softSkills: [
    { name: "Trabajo en equipo", text: "Escucho las propuestas y los cambios de mis compañeros, y estoy disponible cuando el equipo me necesita.", icon: "users", color: "#61DAFB" },
    { name: "Atención al detalle", text: "Me fijo bien en lo que se pide y lo reviso hasta dejarlo lo mejor posible.", icon: "target", color: "#B794F6" },
    { name: "Curiosidad", text: "Pregunto todo lo que haga falta: prefiero resolver una duda a tiempo que quedarme con ella.", icon: "puzzle", color: "#FCC624" },
    { name: "Constancia", text: "No suelto un problema hasta que funciona.", icon: "flame", color: "#FF8A65" },
    { name: "Motivación", text: "Tengo muchas ganas de empezar mi carrera profesional y de aprender de gente con experiencia.", icon: "rocket", color: "#00F0C0" },
  ],
  languages: [
    { name: "Español", level: "Nativo" },
    { name: "Inglés", level: "B1 · Cambridge B1 Preliminary (2023)", note: "Preparando el Cambridge B2 First para el verano de 2027" },
  ],

  // Algo personal
  personal: [
    { name: "Entrenamiento", text: "Voy al gimnasio con regularidad. Me da energía y me ha enseñado que los resultados llegan con constancia.", icon: "dumbbell", color: "#FF8A65" },
    { name: "Vida saludable", text: "Cuido la alimentación y mis hábitos: estar bien físicamente me ayuda a rendir y a concentrarme mejor.", icon: "leaf", color: "#3FCF8E" },
  ],
  personalCv: "gimnasio, alimentación y vida saludable",

  contact: {
    email: "marcos.heredia@alu.uclm.es",
    linkedin: "", // pendiente de crear
    github: "https://github.com/marcosshc",
    cvPdf: "assets/cv-marcos-heredia.pdf", // se regenera con tools/generar_cv_pdf.py
  },
};
