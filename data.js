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
    headline:
      "Ingeniero informático en formación, rama de Tecnologías de la Información. Construyo webs rápidas, accesibles y con carácter.",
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

  // Etapas para las cinemáticas (fase 2)
  timeline: [
    { year: "2005", title: "Player one", text: "Empieza la partida." },
    {
      year: "2021",
      title: "Bachillerato Tecnológico",
      text: "Salesianos Hermano Gárate, Ciudad Real. Primeras líneas de código y la certeza de querer dedicarme a esto.",
    },
    {
      year: "2023",
      title: "Ingeniería Informática",
      text: "Entro en la Escuela Superior de Informática de la UCLM, en Ciudad Real.",
    },
    {
      year: "2025",
      title: "Rama de Tecnologías de la Información",
      text: "Elijo TI: redes, sistemas y servicios. Construyo Spotifice, un sistema distribuido de streaming de música en Python.",
    },
    {
      year: "2026",
      title: "4º curso · primer cliente real",
      text: "Desarrollamos en un equipo de cinco la plataforma web y la tienda del Club Balonmano Pozuelo de Calatrava.",
    },
    {
      year: "2027",
      title: "Próximo capítulo",
      text: "Terminar el grado y dar el salto al mundo laboral. ¿Lo escribimos juntos?",
    },
  ],

  // Hall of Fame (fase 3)
  // Los repos de Spotifice y Balonmano son privados: solo se enlaza lo que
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
      link: "https://pagina-balonmano-fem.vercel.app",
      repo: "",
    },
    {
      name: "Spotifice",
      year: "2025",
      status: "Terminado",
      context: "Sistemas Distribuidos · ESI-UCLM",
      tagline:
        "Sistema distribuido de streaming de música: servidor de medios, reproductor y control remoto comunicados por middleware RPC, con playlists y usuarios.",
      tags: ["Python", "ZeroC Ice", "RPC", "Linux"],
      link: "",
      repo: "",
    },
    {
      name: "Este portfolio",
      year: "2026",
      status: "En desarrollo",
      context: "Comercio Electrónico · trabajo individual",
      tagline: "Mi CV como web: animaciones con scroll, versión androide generada a partir de mi foto y contenido editable desde un solo archivo.",
      tags: ["HTML", "CSS", "JavaScript", "GSAP"],
      link: "",
      repo: "https://github.com/marcosshc/mi-cv", // privado por ahora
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
  // Si alguna no te convence, bórrala o cámbiale el nivel.
  skills: [
    {
      group: "Lenguajes",
      items: [
        { name: "Python", level: "Avanzado" },
        { name: "Java", level: "Avanzado" },
        { name: "JavaScript", level: "Avanzado" },
        { name: "SQL", level: "Avanzado" },
        { name: "TypeScript", level: "Intermedio-alto" },
        { name: "C", level: "Intermedio-alto" },
        { name: "Bash", level: "Intermedio-alto" },
      ],
    },
    {
      group: "Desarrollo web",
      items: [
        { name: "HTML y CSS", level: "Avanzado" },
        { name: "React + Vite", level: "Intermedio-alto" },
        { name: "Tailwind CSS", level: "Intermedio-alto" },
        { name: "GSAP (animación)", level: "Intermedio-alto" },
        { name: "WordPress", level: "Intermedio-alto" },
        { name: "APIs REST", level: "Intermedio-alto" },
      ],
    },
    {
      group: "Datos y servicios",
      items: [
        { name: "PostgreSQL", level: "Intermedio-alto" },
        { name: "Supabase", level: "Intermedio-alto" },
        { name: "Pagos con Stripe", level: "Intermedio" },
      ],
    },
    {
      group: "Sistemas y redes",
      items: [
        { name: "Linux", level: "Avanzado" },
        { name: "Redes TCP/IP", level: "Intermedio-alto" },
        { name: "Sistemas distribuidos (ZeroC Ice, RPC)", level: "Intermedio-alto" },
        { name: "Docker", level: "Intermedio" },
      ],
    },
    {
      group: "Herramientas y forma de trabajar",
      items: [
        { name: "Git y GitHub (ramas, pull requests)", level: "Avanzado" },
        { name: "Scrum y sprints", level: "Intermedio-alto" },
        { name: "Tests E2E con Playwright", level: "Intermedio" },
        { name: "Despliegue en Vercel y GitHub Pages", level: "Intermedio-alto" },
      ],
    },
  ],
  softSkills: [
    { name: "Constancia", text: "No suelto un problema hasta que funciona." },
    { name: "Trabajo en equipo", text: "Cinco personas, un repositorio, ramas y revisiones sin pisarnos." },
    { name: "Resolución de problemas", text: "Divido, pruebo y depuro hasta encontrar la causa." },
    { name: "Aprendizaje rápido", text: "De ZeroC Ice a React y Supabase en el mismo curso." },
    { name: "Trato con el cliente", text: "Requisitos, entregas y cambios con un club de verdad." },
  ],
  languages: [
    { name: "Español", level: "Nativo" },
    { name: "Inglés", level: "B1 · Cambridge B1 Preliminary", note: "Preparando el Cambridge B2 First" },
  ],

  contact: {
    email: "marcos.heredia@alu.uclm.es",
    linkedin: "", // pendiente de crear
    github: "https://github.com/marcosshc",
    cvPdf: "assets/cv-marcos-heredia.pdf", // TODO: el PDF se genera en la fase 4
  },
};
