import type { Lang, LocalizedText } from "../data/projects";

export interface ExperienceItem {
  role: LocalizedText;
  period: LocalizedText;
  place: LocalizedText;
  description: LocalizedText;
  tags: string[];
  relatedProjects: string[];
}

export interface SkillChip {
  label: LocalizedText;
  projectSlugs: string[];
}

export interface SkillCard {
  id: "backend" | "frontend" | "security" | "database" | "devops" | "data";
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  chips: SkillChip[];
}

export interface TimelineCard {
  period: LocalizedText;
  title: LocalizedText;
  detail: LocalizedText;
  relatedProjects: string[];
  certificateUrl?: string;
}

function defineTimelineCards(items: TimelineCard[]): TimelineCard[] {
  return items;
}

export const portfolioCopy = {
  meta: {
    title: {
      es: "Emmanuel Davezac — Desarrollador Full Stack",
      en: "Emmanuel Davezac — Full Stack Developer",
    },
    description: {
      es: "Portafolio de Emmanuel Davezac, desarrollador Full Stack especializado en React, Django, .NET, Spring Boot y Python. Proyectos: SGA, Secure Campus, Vincula Up, IndiAR, Evolet Studio, GIBD y E-Library.",
      en: "Portfolio of Emmanuel Davezac, Full Stack Developer specialized in React, Django, .NET, Spring Boot, and Python. Projects: SGA, Secure Campus, Vincula Up, IndiAR, Evolet Studio, GIBD, and E-Library.",
    },
    keywords: {
      es: "Desarrollador Full Stack, React, Django, .NET, TypeScript, JavaScript, Java, Spring Boot, Angular, Python, Flask, PostgreSQL, Docker, Vincula Up, IndiAR",
      en: "Full Stack Developer, React, Django, .NET, TypeScript, JavaScript, Java, Spring Boot, Angular, Python, Flask, PostgreSQL, Docker, Vincula Up, IndiAR",
    },
    ogDescription: {
      es: "Portafolio profesional con proyectos Full Stack: SGA, Secure Campus, E-Library y GIBD. Tecnologías: React, Django, .NET y TypeScript.",
      en: "Professional portfolio featuring Full Stack projects: SGA, Secure Campus, E-Library, and GIBD. Technologies: React, Django, .NET, and TypeScript.",
    },
    ogImageAlt: {
      es: "Portafolio de Emmanuel Davezac",
      en: "Emmanuel Davezac Portfolio",
    },
    ogSiteName: {
      es: "Portafolio ED",
      en: "ED Portfolio",
    },
    ogLocale: {
      es: "es_AR",
      en: "en_US",
    },
    twitterDescription: {
      es: "Portafolio profesional con proyectos Full Stack en React, Django y .NET",
      en: "Professional portfolio featuring Full Stack projects in React, Django, and .NET",
    },
    languageName: {
      es: "Spanish",
      en: "English",
    },
    jobTitle: {
      es: "Desarrollador Full Stack",
      en: "Full Stack Developer",
    },
  },
  nav: {
    skipToContent: {
      es: "Saltar al contenido principal",
      en: "Skip to main content",
    },
    ariaLabel: {
      es: "Navegación principal",
      en: "Main navigation",
    },
    homeAria: {
      es: "Ir al inicio",
      en: "Go to top",
    },
    projects: { es: "Proyectos", en: "Projects" },
    experience: { es: "Experiencia", en: "Experience" },
    skills: { es: "Habilidades", en: "Skills" },
    education: { es: "Educación", en: "Education" },
    contact: { es: "Contacto", en: "Contact" },
    contactCta: { es: "contactar", en: "contact" },
    switchText: { es: "EN", en: "ES" },
    switchAria: {
      es: "Cambiar a inglés",
      en: "Switch to Spanish",
    },
    openMenuAria: { es: "Abrir menú", en: "Open menu" },
    closeMenuAria: { es: "Cerrar menú", en: "Close menu" },
  },
  hero: {
    role: {
      es: "Desarrollador Full Stack",
      en: "Full Stack Developer",
    },
    availability: {
      es: "Disponible para jornada completa · Remoto o presencial",
      en: "Open to full-time roles · Remote or on-site",
    },
    bio: {
      es: "Desarrollo aplicaciones que resuelven problemas reales, desde la arquitectura del sistema hasta la experiencia del usuario. Me interesa construir soluciones útiles, mantenibles y pensadas para su uso cotidiano.",
      en: "I build applications that solve real-world problems, from system architecture through to the user experience. I focus on crafting useful, maintainable software solutions designed for everyday use.",
    },
    downloadCv: {
      es: "Descargar CV",
      en: "Download CV",
    },
    contact: {
      es: "Hablemos",
      en: "Get in touch",
    },
  },
  projectsSection: {
    eyebrow: { es: "Proyectos/", en: "Projects/" },
    heading: { es: "Proyectos", en: "Projects" },
    filtersAria: { es: "Filtros de proyectos", en: "Project filters" },
    filters: [
      { key: "destacados", label: { es: "Destacados", en: "Featured" }, widthClass: "w-[6.25rem]" },
      { key: "complementarios", label: { es: "Complementarios", en: "Complementary" }, widthClass: "w-[9rem]" },
      { key: "todos", label: { es: "Todos", en: "All" }, widthClass: "w-[4.75rem]" },
    ],
    code: { es: "Código", en: "Code" },
    details: { es: "Detalles", en: "Details" },
    showingPrefix: { es: "Mostrando", en: "Showing" },
    showingOf: { es: "de", en: "of" },
    showingProjects: { es: "proyectos", en: "projects" },
    showingProject: { es: "proyecto", en: "project" },
    tooltipAlsoUsedIn: {
      es: "También se usó en:\n",
      en: "Also used in:\n",
    },
    tooltipOnlyThisProject: {
      es: "Solo se usó en este proyecto",
      en: "Only used in this project",
    },
  },
  experienceSection: {
    eyebrow: { es: "Experiencia/", en: "Experience/" },
    heading: { es: "Trayectoria y Experiencia", en: "Career and Experience" },
    relatedProjectLabel: { es: "Proyecto relacionado:", en: "Related project:" },
    items: [
      {
        role: {
          es: "Desarrollador Full Stack",
          en: "Full Stack Developer",
        },
        period: {
          es: "Diciembre 2026 — Actualidad",
          en: "December 2026 — Present",
        },
        place: {
          es: "Práctica Profesional Supervisada — UTN FRCU · Obispado de Gualeguaychú",
          en: "Supervised Professional Internship — UTN FRCU · Diocese of Gualeguaychú",
        },
        description: {
          es: "El Obispado administra decretos, licencias y archivos pastorales en papel y credenciales creadas manualmente. Desarrollo una aplicación web para centralizar esta documentación, gestionar licencias y emitir credenciales digitales verificables.",
          en: "The Diocese manages decrees, licenses, and pastoral records on paper along with manually issued credentials. I am building a web application to centralize this documentation, manage licenses, and issue verifiable digital credentials.",
        },
        tags: ["Angular", "Spring Boot"],
        relatedProjects: [],
      },
      {
        role: {
          es: "Desarrollador Full Stack Freelance",
          en: "Freelance Full Stack Developer",
        },
        period: {
          es: "2025 — Actualidad",
          en: "2025 — Present",
        },
        place: {
          es: "Evolet Studio · Software en producción",
          en: "Evolet Studio · Production software",
        },
        description: {
          es: "Desarrollo Evolet Studio, una aplicación de gestión para un salón de belleza real. Digitaliza turnos, cobros, gastos, caja y estadísticas para reemplazar procesos manuales y centralizar la operación diaria.",
          en: "I developed Evolet Studio, a management application for a real beauty salon. It digitizes appointments, payments, expenses, cash register control, and analytics to replace manual workflows and centralize daily operations.",
        },
        tags: ["React", "Supabase", "PostgreSQL", "PWA"],
        relatedProjects: ["evolet-nails"],
      },
      {
        role: {
          es: "Becario investigador — NLP y bases de datos",
          en: "Research Fellow — NLP & Databases",
        },
        period: {
          es: "2023 — 2025",
          en: "2023 — 2025",
        },
        place: {
          es: "GIBD — Grupo de Investigación en Bases de Datos · UTN FRCU",
          en: "GIBD — Database Research Group · UTN FRCU",
        },
        description: {
          es: "Desarrollo en Python y entrenamiento de modelos neuronales con foco en procesamiento de lenguaje natural (NLP).",
          en: "Python development and neural model training focused on natural language processing (NLP).",
        },
        tags: ["Python", "NLP"],
        relatedProjects: [],
      },
      {
        role: {
          es: "Desarrollador frontend",
          en: "Frontend Developer",
        },
        period: {
          es: "2026 — Actualidad",
          en: "2026 — Present",
        },
        place: {
          es: "GIBD — Grupo de Investigación en Bases de Datos · UTN FRCU",
          en: "GIBD — Database Research Group · UTN FRCU",
        },
        description: {
          es: "Desarrollo frontend de la web institucional del grupo, que reúne publicaciones, noticias, integrantes y demostradores de investigación.",
          en: "Frontend development for the group's institutional website, bringing together publications, news, member profiles, and research demos.",
        },
        tags: ["React", "TypeScript", "Supabase", "PostgreSQL"],
        relatedProjects: ["gibd"],
      },
    ] satisfies ExperienceItem[],
  },
  skillsSection: {
    eyebrow: { es: "Habilidades/", en: "Skills/" },
    heading: { es: "Habilidades", en: "Skills" },
    language: {
      title: { es: "Idiomas", en: "Languages" },
      englishLevel: { es: "Inglés · Intermedio", en: "English · Intermediate" },
      description: {
        es: "Comprensión lectora y conversación fluida.",
        en: "Reading comprehension and fluent conversation.",
      },
    },
    tooltipUsedIn: { es: "Se usó en:\n", en: "Used in:\n" },
    tooltipAdditional: {
      es: "Competencia técnica adicional",
      en: "Additional technical skill",
    },
    cards: [
      {
        id: "backend",
        title: { es: "Backend & Arquitectura", en: "Backend & Architecture" },
        subtitle: { es: "Java · Python · APIs", en: "Java · Python · APIs" },
        description: {
          es: "Diseño APIs REST robustas, separo responsabilidades en microservicios y trabajo con autenticación centralizada y lógica de negocio mantenible.",
          en: "I design robust REST APIs, separate responsibilities across microservices, and build centralized authentication and maintainable business logic.",
        },
        chips: [
          { label: { es: "Python", en: "Python" }, projectSlugs: ["sga", "indi-ar", "sistema-recomendador", "rpa-turismocity"] },
          { label: { es: "Django", en: "Django" }, projectSlugs: ["sga"] },
          { label: { es: "FastAPI", en: "FastAPI" }, projectSlugs: ["sistema-recomendador"] },
          { label: { es: "Flask", en: "Flask" }, projectSlugs: ["indi-ar"] },
          { label: { es: "Java", en: "Java" }, projectSlugs: ["vincula-up"] },
          { label: { es: "Spring Boot", en: "Spring Boot" }, projectSlugs: ["vincula-up"] },
          { label: { es: ".NET", en: ".NET" }, projectSlugs: ["e-library"] },
          { label: { es: "Microservicios", en: "Microservices" }, projectSlugs: ["vincula-up"] },
          { label: { es: "BFF", en: "BFF" }, projectSlugs: ["vincula-up"] },
          { label: { es: "APIs RESTful", en: "RESTful APIs" }, projectSlugs: ["sga", "vincula-up"] },
          { label: { es: "Keycloak", en: "Keycloak" }, projectSlugs: ["vincula-up"] },
          { label: { es: "OAuth 2.0", en: "OAuth 2.0" }, projectSlugs: ["vincula-up", "secure-campus"] },
        ],
      },
      {
        id: "frontend",
        title: { es: "Frontend & Mobile", en: "Frontend & Mobile" },
        subtitle: { es: "React · Next.js · Angular · Vue", en: "React · Next.js · Angular · Vue" },
        description: {
          es: "Desarrollo interfaces modernas y reactivas para web y móvil, con renderizado cliente-servidor y aplicaciones web progresivas que pueden seguir usándose sin conexión.",
          en: "I build modern, reactive interfaces for web and mobile, using client-server rendering and progressive web applications capable of working seamlessly offline.",
        },
        chips: [
          { label: { es: "React", en: "React" }, projectSlugs: ["sga", "secure-campus", "evolet-nails", "gibd"] },
          { label: { es: "Next.js", en: "Next.js" }, projectSlugs: ["secure-campus"] },
          { label: { es: "Angular", en: "Angular" }, projectSlugs: ["vincula-up"] },
          { label: { es: "React Native", en: "React Native" }, projectSlugs: [] },
          { label: { es: "TypeScript", en: "TypeScript" }, projectSlugs: ["secure-campus", "gibd"] },
          { label: { es: "Tailwind", en: "Tailwind" }, projectSlugs: ["secure-campus"] },
          { label: { es: "PWA", en: "PWA" }, projectSlugs: ["evolet-nails"] },
        ],
      },
      {
        id: "security",
        title: { es: "Seguridad Informática", en: "Cybersecurity" },
        subtitle: { es: "WAF · OAuth · RLS · OWASP", en: "WAF · OAuth · RLS · OWASP" },
        description: {
          es: "Aplico seguridad desde el diseño: mitigación de vulnerabilidades, auditoría, cifrado y protección frente a ataques dirigidos a aplicaciones con inteligencia artificial.",
          en: "I apply security by design: vulnerability mitigation, auditing, encryption, and targeted protection against attacks aimed at AI-powered web applications.",
        },
        chips: [
          { label: { es: "OAuth 2.0", en: "OAuth 2.0" }, projectSlugs: ["vincula-up", "secure-campus"] },
          { label: { es: "NextAuth", en: "NextAuth" }, projectSlugs: ["secure-campus"] },
          { label: { es: "JWT", en: "JWT" }, projectSlugs: ["sga"] },
          { label: { es: "Web App Firewall", en: "Web App Firewall" }, projectSlugs: ["secure-campus"] },
          { label: { es: "Mitigación OWASP Top 10", en: "OWASP Top 10 Mitigation" }, projectSlugs: ["secure-campus"] },
          { label: { es: "Row Level Security", en: "Row Level Security" }, projectSlugs: ["secure-campus"] },
          { label: { es: "Análisis estático", en: "Static Analysis" }, projectSlugs: ["secure-campus"] },
          { label: { es: "Defensa contra instrucciones maliciosas", en: "Defense Against Malicious Prompts" }, projectSlugs: ["secure-campus"] },
        ],
      },
      {
        id: "database",
        title: { es: "Bases de Datos & Cloud", en: "Databases & Cloud" },
        subtitle: { es: "SQL · Supabase", en: "SQL · Supabase" },
        description: {
          es: "Diseño modelos relacionales, optimizo consultas, cuido la integridad de los datos y trabajo con migraciones y servicios de base de datos en la nube.",
          en: "I design relational schemas, optimize queries, safeguard data integrity, and manage schema migrations alongside cloud-hosted database services.",
        },
        chips: [
          { label: { es: "PostgreSQL", en: "PostgreSQL" }, projectSlugs: ["evolet-nails", "vincula-up", "gibd"] },
          { label: { es: "MySQL", en: "MySQL" }, projectSlugs: ["indi-ar"] },
          { label: { es: "SQL Server", en: "SQL Server" }, projectSlugs: ["e-library"] },
          { label: { es: "SQLite", en: "SQLite" }, projectSlugs: ["sistema-recomendador"] },
          { label: { es: "Supabase", en: "Supabase" }, projectSlugs: ["secure-campus", "evolet-nails", "gibd"] },
        ],
      },
      {
        id: "devops",
        title: { es: "DevOps, Cloud & Herramientas", en: "DevOps, Cloud & Tools" },
        subtitle: { es: "Docker · Linux · Git", en: "Docker · Linux · Git" },
        description: {
          es: "Uso contenedores para mantener entornos reproducibles, Git para el control de versiones, pipelines de despliegue y administración de servidores.",
          en: "I use containers to keep environments reproducible, Git for version control, automated deployment pipelines, and Linux server administration.",
        },
        chips: [
          { label: { es: "Docker", en: "Docker" }, projectSlugs: ["sga", "vincula-up", "indi-ar"] },
          { label: { es: "Git", en: "Git" }, projectSlugs: ["sga", "evolet-nails", "vincula-up", "secure-campus", "gibd", "indi-ar", "e-library"] },
          { label: { es: "GitHub Flow", en: "GitHub Flow" }, projectSlugs: [] },
          { label: { es: "Linux", en: "Linux" }, projectSlugs: [] },
          { label: { es: "Vercel", en: "Vercel" }, projectSlugs: ["sga", "evolet-nails", "vincula-up", "secure-campus", "gibd"] },
          { label: { es: "Render", en: "Render" }, projectSlugs: [] },
          { label: { es: "SCRUM", en: "SCRUM" }, projectSlugs: ["vincula-up"] },
          { label: { es: "Jira", en: "Jira" }, projectSlugs: ["vincula-up"] },
        ],
      },
      {
        id: "data",
        title: { es: "Ciencia de Datos, IA & IoT", en: "Data Science, AI & IoT" },
        subtitle: { es: "NLP · LLMs · Machine Learning · IoT", en: "NLP · LLMs · Machine Learning · IoT" },
        description: {
          es: "Trabajo con procesamiento de lenguaje natural, integración de modelos de lenguaje, automatización de procesos y sistemas embebidos.",
          en: "I work with natural language processing, large language model integrations, robotic process automation, and embedded hardware systems.",
        },
        chips: [
          { label: { es: "NLP", en: "NLP" }, projectSlugs: [] },
          { label: { es: "APIs para LLMs", en: "LLM APIs" }, projectSlugs: ["secure-campus"] },
          { label: { es: "Groq API", en: "Groq API" }, projectSlugs: ["secure-campus"] },
          { label: { es: "Pandas", en: "Pandas" }, projectSlugs: ["sistema-recomendador"] },
          { label: { es: "NumPy", en: "NumPy" }, projectSlugs: [] },
          { label: { es: "Scikit-learn", en: "Scikit-learn" }, projectSlugs: ["sistema-recomendador"] },
          { label: { es: "Jupyter", en: "Jupyter" }, projectSlugs: ["sistema-recomendador"] },
          { label: { es: "CRISP-DM", en: "CRISP-DM" }, projectSlugs: ["sistema-recomendador"] },
          { label: { es: "RPA", en: "RPA" }, projectSlugs: ["rpa-turismocity"] },
          { label: { es: "TagUI", en: "TagUI" }, projectSlugs: ["rpa-turismocity"] },
          { label: { es: "Selenium", en: "Selenium" }, projectSlugs: [] },
          { label: { es: "IoT", en: "IoT" }, projectSlugs: ["monitoreo-planta-iot"] },
          { label: { es: "ESP32", en: "ESP32" }, projectSlugs: ["monitoreo-planta-iot"] },
          { label: { es: "Arduino", en: "Arduino" }, projectSlugs: ["monitoreo-planta-iot"] },
          { label: { es: "C++", en: "C++" }, projectSlugs: ["monitoreo-planta-iot"] },
        ],
      },
    ] satisfies SkillCard[],
  },
  educationSection: {
    eyebrow: { es: "Educación/", en: "Education/" },
    heading: { es: "Educación", en: "Education" },
    relatedLabel: { es: "Proyectos:", en: "Projects:" },
    items: [
      {
        period: { es: "2019 — 2026", en: "2019 — 2026" },
        title: {
          es: "Ingeniería en Sistemas de Información",
          en: "Information Systems Engineering",
        },
        detail: {
          es: "UTN FRCU — Cursado completado, 2026",
          en: "UTN FRCU — Coursework completed, 2026",
        },
        relatedProjects: ["vincula-up", "secure-campus", "e-library"],
      },
      {
        period: { es: "Febrero 2026", en: "February 2026" },
        title: {
          es: "Analista Universitario en Sistemas de Información",
          en: "University Analyst in Information Systems",
        },
        detail: {
          es: "UTN FRCU — Título obtenido; proyecto de graduación: SGA",
          en: "UTN FRCU — Degree awarded; graduation project: SGA",
        },
        relatedProjects: ["sga"],
      },
      {
        period: { es: "2016", en: "2016" },
        title: {
          es: "Tecnicatura en Electrónica",
          en: "Electronics Technician",
        },
        detail: {
          es: "EET N°44 Dr. Luis F. Leloir",
          en: "EET N°44 Dr. Luis F. Leloir",
        },
        relatedProjects: [],
      },
    ] satisfies TimelineCard[],
  },
  certificationsSection: {
    eyebrow: { es: "Certificaciones/", en: "Certifications/" },
    heading: { es: "Certificaciones", en: "Certifications" },
    relatedLabel: { es: "Proyecto:", en: "Project:" },
    viewCertificate: { es: "Ver certificado", en: "View certificate" },
    items: defineTimelineCards([
      {
        period: { es: "2026", en: "2026" },
        title: { es: "Python", en: "Python" },
        detail: { es: "FreeCodeCamp", en: "FreeCodeCamp" },
        relatedProjects: [],
        certificateUrl: "/certificates/Python%20FreecodeCamp..png",
      },
      {
        period: { es: "Julio 2026", en: "July 2026" },
        title: {
          es: "Proyecto de Integración de Funciones Universitarias — PPS en Tecnologías y Herramientas Emergentes",
          en: "University Integration Project — Supervised Internship Training in Emerging Technologies",
        },
        detail: { es: "UTN — Angular y Spring Boot", en: "UTN — Angular and Spring Boot" },
        relatedProjects: [],
        certificateUrl: "/certificates/Proyecto%20de%20Integraci%C3%B3n%20de%20Funciones%20Universitarias%20%E2%80%94%20PPS%20en%20Tecnolog%C3%ADas%20y%20Herramientas%20Emergentes.jpg",
      },
      {
        period: { es: "2023", en: "2023" },
        title: {
          es: "Desarrollo Full Stack con Python",
          en: "Full Stack Development with Python",
        },
        detail: { es: "Codo a Codo 4.0", en: "Codo a Codo 4.0" },
        relatedProjects: ["indi-ar"],
        certificateUrl: "/certificates/Desarrollo%20Full%20Stack%20con%20Python.jpg",
      },
      {
        period: { es: "2023", en: "2023" },
        title: {
          es: "Desarrollo Full Stack con Java",
          en: "Full Stack Development with Java",
        },
        detail: { es: "Codo a Codo 4.0", en: "Codo a Codo 4.0" },
        relatedProjects: [],
        certificateUrl: "/certificates/Desarrollo%20Full%20Stack%20con%20Java.jpg",
      },
      {
        period: { es: "2023", en: "2023" },
        title: {
          es: "Diplomatura Universitaria en Programación .NET",
          en: "University Diploma in .NET Programming",
        },
        detail: { es: "UTN FRRE", en: "UTN FRRE" },
        relatedProjects: [],
        certificateUrl: "/certificates/Diplomatura%20Universitaria%20en%20Programaci%C3%B3n%20.NET.jpg",
      },
      {
        period: { es: "2022", en: "2022" },
        title: { es: "Diseñador UX/UI", en: "UX/UI Designer" },
        detail: { es: "Codo a Codo 4.0", en: "Codo a Codo 4.0" },
        relatedProjects: [],
        certificateUrl: "/certificates/Dise%C3%B1ador%20UXUI.jpg",
      },
      {
        period: { es: "2022", en: "2022" },
        title: {
          es: "Desarrollo Web — Front End",
          en: "Web Development — Front End",
        },
        detail: { es: "UTN FRBA", en: "UTN FRBA" },
        relatedProjects: [],
        certificateUrl: "/certificates/Desarrollo%20Web%20%E2%80%94%20Front%20End.jpg",
      },
    ]),
  },
  footer: {
    eyebrow: { es: "Contacto/", en: "Contact/" },
    heading: { es: "¿Hablamos sobre una oportunidad?", en: "Let’s discuss an opportunity" },
    subtitle: {
      es: "Busco oportunidades Full Stack de jornada completa, en modalidad remota o presencial. Escribime y coordinamos una conversación.",
      en: "I’m open to full-time Full Stack opportunities, remote or on-site. Email me and let’s talk.",
    },
    copyAria: {
      es: "Copiar email al portapapeles",
      en: "Copy email to clipboard",
    },
    copy: { es: "Copiar", en: "Copy" },
    copied: { es: "¡Copiado!", en: "Copied!" },
    copyFeedback: {
      es: "✓ ¡Email copiado al portapapeles!",
      en: "✓ Email copied to clipboard!",
    },
    cvLabel: { es: "CV (PDF)", en: "CV (PDF)" },
    location: {
      es: "Concepción del Uruguay, Entre Ríos, Argentina",
      en: "Concepción del Uruguay, Entre Ríos, Argentina",
    },
  },
  carousel: {
    expand: { es: "Ampliar", en: "Expand" },
    expandAria: { es: "Ampliar imagen", en: "Expand image" },
    playVideoAria: { es: "Reproducir video", en: "Play video" },
    prevAria: { es: "Imagen anterior", en: "Previous image" },
    nextAria: { es: "Imagen siguiente", en: "Next image" },
    gotoAria: { es: "Ir a imagen", en: "Go to image" },
    goToVideoAria: { es: "Ir al video", en: "Go to video" },
    closeAria: { es: "Cerrar imagen ampliada", en: "Close enlarged image" },
    prevLightboxAria: { es: "Imagen anterior ampliada", en: "Previous enlarged image" },
    nextLightboxAria: { es: "Imagen siguiente ampliada", en: "Next enlarged image" },
    noPreview: { es: "vista previa no disponible", en: "preview not available" },
    screenshot: { es: "captura", en: "screenshot" },
    enlargedScreenshot: { es: "captura ampliada", en: "enlarged screenshot" },
  },
  projectDetail: {
    siteName: {
      es: "Emmanuel Davezac — Portafolio",
      en: "Emmanuel Davezac — Portfolio",
    },
    backToProjects: { es: "Volver a proyectos", en: "Back to projects" },
    originPrefix: { es: "Origen:", en: "Origin:" },
    challengeEyebrow: { es: "Desafío/", en: "Challenge/" },
    challengeHeading: { es: "El problema", en: "The problem" },
    solutionEyebrow: { es: "Solución/", en: "Solution/" },
    solutionHeading: { es: "Cómo lo resolví", en: "How I solved it" },
    outcomeEyebrow: { es: "Resultado/", en: "Outcome/" },
    outcomeHeading: { es: "Qué quedó", en: "What was delivered" },
    featuresEyebrow: { es: "Funcionalidades/", en: "Features/" },
    featuresHeading: { es: "Características principales", en: "Key features" },
    techEyebrow: { es: "Tecnologías/", en: "Technologies/" },
    techHeading: { es: "Stack utilizado", en: "Technology stack" },
    previousProject: { es: "Proyecto anterior", en: "Previous project" },
    nextProject: { es: "Siguiente proyecto", en: "Next project" },
  },
} as const;

export function t(value: LocalizedText, lang: Lang): string {
  return value[lang];
}
