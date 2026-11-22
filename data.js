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
      text: "Elijo TI: redes, sistemas, servicios web. Primer gran proyecto en equipo: un clon de Spotify.", // TODO: confirma el proyecto
    },
    {
      year: "2026",
      title: "4º curso · primer cliente real",
      text: "Diseñamos y desarrollamos en equipo la web del Club Balonmano Pozuelo de Calatrava.",
    },
    {
      year: "2027",
      title: "Próximo capítulo",
      text: "Terminar el grado y dar el salto al mundo laboral. ¿Lo escribimos juntos?",
    },
  ],

  // Hall of Fame (fase 3)
  projects: [
    {
      name: "Web Club Balonmano Pozuelo CVA",
      year: "2026",
      tagline: "Web para un club real, hecha por un equipo de 5 en sprints.",
      tags: ["WordPress", "SEO", "UX"],
      link: "", // TODO: URL de la web o del repo
    },
    {
      name: "Spotify clone", // TODO: nombre real del proyecto
      year: "2025",
      tagline: "Reproductor de música en streaming con playlists y búsqueda.",
      tags: ["Java", "Spring Boot", "JavaScript"], // TODO
      link: "", // TODO: GitHub
    },
    {
      name: "Este portfolio",
      year: "2026",
      tagline: "HTML, CSS y JS puros con animaciones controladas por scroll.",
      tags: ["HTML", "CSS", "GSAP"],
      link: "", // TODO: GitHub
    },
  ],

  // Contadores tipo "telemetría" (fase 3) — TODO: ajusta a números reales
  stats: [
    { value: 6, suffix: "+", label: "Proyectos" },
    { value: 8, suffix: "", label: "Lenguajes" },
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
  experience: [], // TODO: prácticas, trabajos, voluntariado...
  skills: {
    // TODO: revisa la lista y deja solo lo que domines
    Lenguajes: ["Java", "Python", "JavaScript", "C", "SQL", "HTML", "CSS", "Bash"],
    "Web y frameworks": ["Spring Boot", "Node.js", "WordPress", "GSAP"],
    "Sistemas y herramientas": ["Git y GitHub", "Linux", "Docker", "Redes TCP/IP"],
  },
  softSkills: ["Trabajo en equipo", "Metodologías ágiles (Scrum)", "Comunicación", "Resolución de problemas"], // TODO
  languages: [
    { name: "Español", level: "Nativo" },
    { name: "Inglés", level: "B2" }, // TODO
  ],

  contact: {
    email: "", // TODO
    linkedin: "", // TODO
    github: "", // TODO
    cvPdf: "assets/cv-marcos-heredia.pdf", // TODO: añade el PDF
  },
};
