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
    bio: {
      es: "Desarrollo aplicaciones que resuelven problemas reales, desde la arquitectura del sistema hasta la experiencia del usuario. Me interesa construir soluciones útiles, mantenibles y pensadas para su uso cotidiano.",
      en: "I build applications that solve real-world problems, from system architecture through to the user experience. I focus on crafting useful, maintainable software solutions designed for everyday use.",
    },
    downloadCv: {
      es: "Descargar CV",
      en: "Download CV",
    },
  },
  projectsSection: {
    eyebrow: { es: "Proyectos/", en: "Projects/" },
    heading: { es: "Proyectos destacados", en: "Featured Projects" },
    filtersAria: { es: "Filtros de proyectos", en: "Project filters" },
    filters: [
      { key: "todos", label: { es: "Todos", en: "All" }, widthClass: "w-[4.75rem]" },
      { key: "fullstack", label: { es: "Full Stack", en: "Full Stack" }, widthClass: "w-[6.75rem]" },
      { key: "seguridad", label: { es: "Seguridad", en: "Security" }, widthClass: "w-[6.25rem]" },
      { key: "freelance", label: { es: "Freelance", en: "Freelance" }, widthClass: "w-[6.25rem]" },
      { key: "academico", label: { es: "Académico", en: "Academic" }, widthClass: "w-[6.25rem]" },
      { key: "escritorio", label: { es: "Escritorio", en: "Desktop" }, widthClass: "w-[6.75rem]" },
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
          es: "Investigador",
          en: "Researcher",
        },
        period: {
          es: "2023 — Actualidad",
          en: "2023 — Present",
        },
        place: {
          es: "GIBD — Grupo de Investigación en Bases de Datos · UTN FRCU",
          en: "GIBD — Database Research Group · UTN FRCU",
        },
        description: {
          es: "Desarrollo y mantengo la plataforma institucional del grupo para publicar investigaciones y trabajos académicos, organizar demostradores interactivos y mostrar prototipos con modelos de datos.",
          en: "I develop and maintain the group's institutional platform to publish scientific research and academic papers, organize interactive demonstrations, and showcase working prototypes built with data models.",
        },
        tags: ["Python", "PostgreSQL", "Pandas", "NumPy", "Scikit-learn", "npm"],
        relatedProjects: ["gibd"],
      },
    ] satisfies ExperienceItem[],
  },
  skillsSection: {
    eyebrow: { es: "Habilidades/", en: "Skills/" },
    heading: { es: "Habilidades", en: "Skills" },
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
          { label: { es: "Python (Django / FastAPI / Flask)", en: "Python (Django / FastAPI / Flask)" }, projectSlugs: ["sga", "indi-ar"] },
          { label: { es: "Java (Spring Boot)", en: "Java (Spring Boot)" }, projectSlugs: ["vincula-up"] },
          { label: { es: ".NET", en: ".NET" }, projectSlugs: ["e-library"] },
          { label: { es: "Microservicios & BFF", en: "Microservices & BFF" }, projectSlugs: ["vincula-up"] },
          { label: { es: "APIs RESTful", en: "RESTful APIs" }, projectSlugs: ["sga", "vincula-up"] },
          { label: { es: "Keycloak & OAuth 2.0", en: "Keycloak & OAuth 2.0" }, projectSlugs: ["vincula-up"] },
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
          { label: { es: "OAuth 2.0 / NextAuth / JWT", en: "OAuth 2.0 / NextAuth / JWT" }, projectSlugs: ["sga", "secure-campus"] },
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
          { label: { es: "SQLite", en: "SQLite" }, projectSlugs: [] },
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
          { label: { es: "Git · GitHub Flow", en: "Git · GitHub Flow" }, projectSlugs: ["sga", "evolet-nails", "vincula-up", "secure-campus", "gibd", "indi-ar", "e-library"] },
          { label: { es: "Linux", en: "Linux" }, projectSlugs: [] },
          { label: { es: "Vercel", en: "Vercel" }, projectSlugs: ["sga", "evolet-nails", "vincula-up", "secure-campus", "gibd"] },
          { label: { es: "Render", en: "Render" }, projectSlugs: [] },
          { label: { es: "SCRUM / Jira", en: "SCRUM / Jira" }, projectSlugs: ["vincula-up"] },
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
          { label: { es: "NLP", en: "NLP" }, projectSlugs: ["gibd"] },
          { label: { es: "APIs LLM (Groq)", en: "LLM APIs (Groq)" }, projectSlugs: ["secure-campus"] },
          { label: { es: "Pandas · NumPy · Scikit-learn", en: "Pandas · NumPy · Scikit-learn" }, projectSlugs: ["gibd"] },
          { label: { es: "Jupyter · CRISP-DM", en: "Jupyter · CRISP-DM" }, projectSlugs: ["gibd"] },
          { label: { es: "RPA (TagUI · Selenium)", en: "RPA (TagUI · Selenium)" }, projectSlugs: [] },
          { label: { es: "IoT (ESP32 · Arduino)", en: "IoT (ESP32 · Arduino)" }, projectSlugs: [] },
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
        period: { es: "2025", en: "2025" },
        title: {
          es: "Analista Universitario en Sistemas de Información",
          en: "University Analyst in Information Systems",
        },
        detail: {
          es: "UTN FRCU — Finalizado",
          en: "UTN FRCU — Completed",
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
    items: [
      {
        period: { es: "2026", en: "2026" },
        title: { es: "Python", en: "Python" },
        detail: { es: "FreeCodeCamp", en: "FreeCodeCamp" },
        relatedProjects: [],
      },
      {
        period: { es: "2023", en: "2023" },
        title: {
          es: "Desarrollo Full Stack con Python",
          en: "Full Stack Development with Python",
        },
        detail: { es: "Codo a Codo 4.0", en: "Codo a Codo 4.0" },
        relatedProjects: ["indi-ar"],
      },
      {
        period: { es: "2023", en: "2023" },
        title: {
          es: "Desarrollo Full Stack con Java",
          en: "Full Stack Development with Java",
        },
        detail: { es: "Codo a Codo 4.0", en: "Codo a Codo 4.0" },
        relatedProjects: [],
      },
      {
        period: { es: "2023", en: "2023" },
        title: {
          es: "Diplomatura Universitaria en Programación .NET",
          en: "University Diploma in .NET Programming",
        },
        detail: { es: "UTN FRRE", en: "UTN FRRE" },
        relatedProjects: [],
      },
      {
        period: { es: "2022", en: "2022" },
        title: { es: "Diseñador UX/UI", en: "UX/UI Designer" },
        detail: { es: "Codo a Codo 4.0", en: "Codo a Codo 4.0" },
        relatedProjects: [],
      },
      {
        period: { es: "2022", en: "2022" },
        title: {
          es: "Desarrollo Web — Front End",
          en: "Web Development — Front End",
        },
        detail: { es: "UTN FRBA", en: "UTN FRBA" },
        relatedProjects: [],
      },
    ] satisfies TimelineCard[],
  },
  footer: {
    eyebrow: { es: "Contacto/", en: "Contact/" },
    heading: { es: "¿Trabajamos juntos?", en: "Let’s work together?" },
    subtitle: {
      es: "Disponible para nuevos proyectos y oportunidades como desarrollador Full Stack.",
      en: "Available for new projects and Full Stack developer opportunities.",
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
    prevAria: { es: "Imagen anterior", en: "Previous image" },
    nextAria: { es: "Imagen siguiente", en: "Next image" },
    gotoAria: { es: "Ir a imagen", en: "Go to image" },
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
