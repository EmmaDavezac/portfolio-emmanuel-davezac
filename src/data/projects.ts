export type Lang = "es" | "en";

export interface LocalizedText {
  es: string;
  en: string;
}

export interface LocalizedList {
  es: string[];
  en: string[];
}

export type ContextSection = "experiencia" | "educacion" | "certificaciones";

export interface ProjectData {
  slug: string;
  shortName: LocalizedText;
  carouselName: string;
  featured?: boolean;
  categories: string[];
  contextSection: ContextSection;
  name: LocalizedText;
  year: LocalizedText;
  status: LocalizedText;
  statusTone: "emerald" | "amber" | "cyan";
  demoLabel?: LocalizedText;
  category: LocalizedText;
  origin: LocalizedText;
  cardDescription: LocalizedText;
  summary: LocalizedText;
  challenge: LocalizedText;
  solution: LocalizedText;
  outcome?: LocalizedText;
  features: LocalizedList;
  technologies: string[];
  images: string[];
  videoEmbedUrl?: string;
  videoPosterUrl?: string;
  demo?: string;
  code?: string;
}

export const projects: ProjectData[] = [
  {
    slug: "sga",
    shortName: { es: "SGA", en: "SGA" },
    carouselName: "sga",
    featured: true,
    categories: ["destacados", "fullstack", "academico"],
    contextSection: "educacion",
    name: {
      es: "SGA — Sistema de Gestión de Operaciones Aduaneras",
      en: "SGA — Customs Operations Management System",
    },
    year: { es: "2025–2026", en: "2025–2026" },
    status: { es: "Finalizado", en: "Completed" },
    statusTone: "emerald",
    demoLabel: { es: "Demo", en: "Demo" },
    category: {
      es: "Full Stack · Aduana",
      en: "Full Stack · Customs",
    },
    origin: {
      es: "Analista Universitario en Sistemas de Información",
      en: "University Analyst in Information Systems",
    },
    cardDescription: {
      es: "Plataforma web Full Stack desarrollada para una empresa real de comercio exterior, con aproximadamente 100 operaciones mensuales y más de 74 clientes. Centraliza operaciones, vencimientos, autenticación segura y permisos por rol.",
      en: "Full Stack web platform built for a real foreign trade company managing around 100 monthly operations and more than 74 clients. It centralizes operations, deadlines, secure authentication, and role-based permissions.",
    },
    summary: {
      es: "Proyecto de graduación presentado y defendido en febrero de 2026. Plataforma web Full Stack para una empresa real de comercio exterior que centraliza operaciones, clientes y vencimientos antes gestionados con planillas.",
      en: "Graduation project presented and defended in February 2026. Full Stack web platform for a real foreign trade company, centralizing operations, clients, and deadlines previously managed in spreadsheets.",
    },
    challenge: {
      es: "La empresa gestionaba aproximadamente 100 operaciones mensuales y más de 74 clientes mediante planillas manuales. Necesitaba conservar trazabilidad, centralizar vencimientos y definir permisos por rol.",
      en: "The company handled roughly 100 monthly operations and over 74 clients using manual spreadsheets. It needed full traceability, centralized deadline tracking, and clear role-based permissions.",
    },
    solution: {
      es: "La solución separa una API construida con Django REST Framework de una interfaz React. Integra autenticación con JWT y CAPTCHA, permisos por rol, gestión documental y alertas automáticas de vencimientos.",
      en: "The solution separates a Django REST Framework API from a React interface. It combines JWT and CAPTCHA authentication, role-based permissions, document management, and automated deadline alerts.",
    },
    features: {
      es: [
        "Gestión de operaciones y clientes",
        "Alertas automáticas por vencimientos",
        "Autenticación con CAPTCHA y JWT",
        "Control de permisos por roles",
        "Despliegue con Docker",
      ],
      en: [
        "Operations and client management",
        "Automated deadline alerts",
        "CAPTCHA and JWT authentication",
        "Role-based permission control",
        "Containerized Docker deployment",
      ],
    },
    technologies: ["Python", "Django REST Framework", "React 19", "MySQL", "JWT", "CAPTCHA", "Docker Compose"],
    outcome: {
      es: "El proyecto entregó una plataforma que reúne operaciones, clientes, documentos y alertas en un mismo sistema, planteada para el contexto de una empresa con unas 100 operaciones mensuales y más de 74 clientes.",
      en: "The project delivered a platform that brings operations, clients, documents, and alerts into one system, designed for a company handling around 100 operations per month and more than 74 clients.",
    },
    images: Array.from({ length: 6 }, (_, index) => `/projects/sga-${index + 1}.webp`),
    demo: "https://sistema-gestion-aduanera-sga.vercel.app",
    code: "https://github.com/EmmaDavezac/Sistema-Gestion-Aduanera-SGA",
  },
  {
    slug: "evolet-nails",
    shortName: { es: "Evolet Studio", en: "Evolet Studio" },
    carouselName: "evolet-nails",
    categories: ["destacados", "fullstack", "freelance"],
    contextSection: "experiencia",
    name: {
      es: "Evolet Studio — Sistema de Gestión",
      en: "Evolet Studio — Management System",
    },
    year: { es: "2025 — Actualidad", en: "2025 — Present" },
    status: { es: "En producción", en: "In production" },
    statusTone: "cyan",
    demoLabel: { es: "Demo", en: "Demo" },
    category: {
      es: "Freelance · Aplicación web progresiva",
      en: "Freelance · Progressive Web App",
    },
    origin: {
      es: "Desarrollador Freelance",
      en: "Freelance Developer",
    },
    cardDescription: {
      es: "Aplicación web progresiva Full Stack desarrollada para un salón de uñas real. Digitaliza turnos, cobros, gastos, caja y estadísticas que antes se gestionaban en papel y WhatsApp.",
      en: "Full Stack progressive web application built for a real nail salon. It digitizes appointments, payments, expenses, cash register control, and analytics previously handled on paper and WhatsApp.",
    },
    summary: {
      es: "Aplicación web progresiva Full Stack desarrollada para digitalizar turnos, cobros, gastos, caja y estadísticas de un salón real.",
      en: "Full Stack progressive web application built to digitize appointments, payments, expenses, cash register control, and analytics for a real salon.",
    },
    challenge: {
      es: "Reemplazar un flujo administrado con papel y WhatsApp sin aumentar la complejidad operativa ni depender de equipos específicos.",
      en: "Replacing a manual workflow managed with paper and WhatsApp without adding operational friction or relying on dedicated desktop hardware.",
    },
    solution: {
      es: "Implementé una PWA con React y Supabase para facilitar el uso desde el móvil. La solución centraliza los registros, aplica control de acceso por roles y sincroniza turnos con Google Calendar.",
      en: "I built a React and Supabase PWA to support mobile use. It centralizes records, applies role-based access control, and syncs appointments with Google Calendar.",
    },
    outcome: {
      es: "La PWA está en producción y se utiliza en la operación diaria del salón para gestionar turnos, cobros, gastos, caja y estadísticas.",
      en: "The PWA is in production and used in the salon’s day-to-day operations to manage appointments, payments, expenses, cash flow, and analytics.",
    },
    features: {
      es: [
        "Gestión de turnos",
        "Registro de cobros y gastos",
        "Control de caja",
        "Estadísticas de negocio",
        "Acceso móvil como PWA",
      ],
      en: [
        "Appointment scheduling",
        "Payment and expense tracking",
        "Cash register control",
        "Business analytics",
        "Mobile access as a PWA",
      ],
    },
    technologies: ["React", "Supabase", "PostgreSQL", "PWA"],
    images: Array.from({ length: 11 }, (_, index) => `/projects/evolet-nails-${index + 1}.webp`),
    demo: "https://sgen-mu.vercel.app/",
    code: "https://github.com/EmmaDavezac/SGEN",
  },
  {
    slug: "vincula-up",
    shortName: { es: "Vincula Up", en: "Vincula Up" },
    carouselName: "vincula-up",
    categories: ["destacados", "fullstack", "academico"],
    contextSection: "educacion",
    name: {
      es: "Vincula Up — Plataforma de vinculación de oficios",
      en: "Vincula Up — Skilled Trades Connection Platform",
    },
    year: { es: "2026", en: "2026" },
    status: { es: "En desarrollo", en: "In development" },
    statusTone: "amber",
    demoLabel: { es: "Maqueta", en: "Mockup" },
    category: {
      es: "Full Stack · Microservicios",
      en: "Full Stack · Microservices",
    },
    origin: {
      es: "Ingeniería en Sistemas de Información",
      en: "Information Systems Engineering",
    },
    cardDescription: {
      es: "Plataforma de vinculación entre clientes y profesionales de oficios técnicos con respaldo institucional de la Universidad Popular. Arquitectura de microservicios con BFF, gestión de turnos, coordinación por chat y calificación final.",
      en: "Platform connecting clients with skilled trade professionals, backed institutionally by the Universidad Popular. Built with a microservices and BFF architecture, appointment scheduling, chat coordination, and final ratings.",
    },
    summary: {
      es: "Plataforma que conecta clientes con profesionales técnicos con el respaldo institucional de la Universidad Popular.",
      en: "Platform connecting clients with skilled technical professionals with institutional backing from the Universidad Popular.",
    },
    challenge: {
      es: "Coordinar identidad, servicios especializados, turnos, chat y calificaciones entre distintos participantes manteniendo una arquitectura escalable.",
      en: "Coordinating user identity, specialized trades, appointments, live chat, and ratings across participants while keeping the architecture scalable.",
    },
    solution: {
      es: "Diseño una arquitectura de microservicios con intermediarios Backend for Frontend, autenticación centralizada y gestión integral del ciclo de vinculación.",
      en: "I designed a microservices architecture with Backend for Frontend gateways, centralized authentication, and end-to-end service coordination.",
    },
    features: {
      es: [
        "Búsqueda de profesionales",
        "Gestión de turnos",
        "Coordinación por chat",
        "Autenticación centralizada",
        "Calificación final",
      ],
      en: [
        "Professional discovery",
        "Appointment scheduling",
        "In-app chat coordination",
        "Centralized authentication",
        "Service review and rating",
      ],
    },
    technologies: ["Java", "Spring Boot", "Angular", "PostgreSQL", "Keycloak", "Docker"],
    images: Array.from({ length: 29 }, (_, index) => `/projects/vincula-up-${index + 1}.webp`),
    demo: "https://serifa-psi.vercel.app/",
    code: "https://github.com/EmmaDavezac/Vincula-UP",
  },
  {
    slug: "secure-campus",
    shortName: { es: "Secure Campus IA", en: "Secure Campus AI" },
    carouselName: "secure-campus",
    categories: ["complementarios", "seguridad", "fullstack", "academico"],
    contextSection: "educacion",
    name: {
      es: "Secure Campus IA",
      en: "Secure Campus AI",
    },
    year: { es: "2026", en: "2026" },
    status: { es: "Finalizado", en: "Completed" },
    statusTone: "emerald",
    demoLabel: { es: "Demo", en: "Demo" },
    category: {
      es: "Seguridad · IA",
      en: "Security · AI",
    },
    origin: {
      es: "Ingeniería en Sistemas de Información",
      en: "Information Systems Engineering",
    },
    cardDescription: {
      es: "Aplicación web con chat de IA construida con foco integral en seguridad informática: autenticación OAuth, firewall de aplicaciones web, defensa contra instrucciones maliciosas, cifrado de datos sensibles y auditoría.",
      en: "Web application with an AI chat built with an end-to-end cybersecurity focus: OAuth authentication, web application firewall, defense against malicious prompt instructions, sensitive data encryption, and event auditing.",
    },
    summary: {
      es: "Aplicación web con chat de inteligencia artificial diseñada con autenticación OAuth, defensa multicapa, auditoría y protección de datos sensibles.",
      en: "Web application featuring an AI chat designed with OAuth authentication, multi-layer defenses, security auditing, and sensitive data protection.",
    },
    challenge: {
      es: "Integrar un asistente de inteligencia artificial sin exponer datos sensibles ni permitir instrucciones maliciosas, accesos indebidos o abuso de las APIs.",
      en: "Integrating an AI assistant without exposing sensitive data or allowing malicious prompt instructions, unauthorized access, or API abuse.",
    },
    solution: {
      es: "Implementé autenticación OAuth, firewall de aplicaciones web, validaciones multicapa, cifrado y registro de eventos de seguridad.",
      en: "I implemented OAuth authentication, a web application firewall, multi-layer input validation, data encryption, and security event logging.",
    },
    features: {
      es: [
        "Chat con inteligencia artificial",
        "Autenticación OAuth",
        "Defensa contra instrucciones maliciosas",
        "Firewall de aplicaciones web",
        "Auditoría y cifrado",
      ],
      en: [
        "AI-powered chat assistant",
        "OAuth authentication",
        "Malicious prompt defense",
        "Web application firewall",
        "Security auditing and encryption",
      ],
    },
    technologies: ["React", "Tailwind", "Next.js", "TypeScript", "Supabase", "NextAuth"],
    images: Array.from({ length: 5 }, (_, index) => `/projects/secure-campus-${index + 1}.webp`),
    demo: "https://utn-sec-info-2026.vercel.app",
    code: "https://github.com/EmmaDavezac/utn-sec-info-2026",
  },
  {
    slug: "gibd",
    shortName: { es: "GIBD", en: "GIBD" },
    carouselName: "gibd",
    categories: ["complementarios", "fullstack", "academico"],
    contextSection: "experiencia",
    name: {
      es: "Web institucional del GIBD",
      en: "GIBD — Database Research Group Platform",
    },
    year: { es: "2026 — Actualidad", en: "2026 — Present" },
    status: { es: "En producción", en: "In production" },
    statusTone: "cyan",
    demoLabel: { es: "Demo", en: "Demo" },
    category: {
      es: "Desarrollo frontend · Investigación",
      en: "Frontend Development · Research",
    },
    origin: {
      es: "Desarrollador frontend — GIBD (UTN FRCU)",
      en: "Frontend Developer — GIBD (UTN FRCU)",
    },
    cardDescription: {
      es: "Desarrollo frontend de la plataforma institucional del grupo, que reúne publicaciones científicas, noticias, perfiles de integrantes y demostradores de investigación.",
      en: "Frontend development for the group's institutional platform, bringing together scientific publications, news, member profiles, and research demos.",
    },
    summary: {
      es: "Plataforma web institucional del Grupo de Investigación en Bases de Datos de UTN FRCU.",
      en: "Institutional website for UTN FRCU's Database Research Group.",
    },
    challenge: {
      es: "Unificar información científica distribuida y facilitar la publicación y exploración de trabajos, modelos y prototipos.",
      en: "Unifying scattered scientific output and making it easy to publish and explore academic papers, data models, and working prototypes.",
    },
    solution: {
      es: "Desarrollé el frontend de la plataforma institucional del grupo para presentar contenido científico y demostradores interactivos.",
      en: "I developed the frontend for the group's institutional platform, presenting scientific content and interactive model demos.",
    },
    features: {
      es: [
        "Gestión de publicaciones",
        "Noticias institucionales",
        "Demostradores interactivos",
        "Catálogo de prototipos",
        "Contenido administrable",
      ],
      en: [
        "Publication management",
        "Institutional news",
        "Interactive demonstrations",
        "Prototype catalog",
        "Manageable content",
      ],
    },
    technologies: ["React", "TypeScript", "Vite", "Supabase"],
    images: Array.from({ length: 6 }, (_, index) => `/projects/gibd-${index + 1}.webp`),
    demo: "https://gibd.vercel.app/",
    code: "https://github.com/ThiagoJGK/gibd",
  },
  {
    slug: "indi-ar",
    shortName: { es: "IndiAR", en: "IndiAR" },
    carouselName: "indi-ar",
    categories: ["complementarios", "fullstack", "academico"],
    contextSection: "certificaciones",
    name: {
      es: "IndiAR — Tienda de Videojuegos Indie",
      en: "IndiAR — Indie Video Game Store",
    },
    year: { es: "2023", en: "2023" },
    status: { es: "Finalizado", en: "Completed" },
    statusTone: "emerald",
    category: {
      es: "Full Stack · Comercio",
      en: "Full Stack · E-commerce",
    },
    origin: {
      es: "Codo a Codo 4.0 — Desarrollo Full Stack con Python",
      en: "Codo a Codo 4.0 — Full Stack Python Development",
    },
    cardDescription: {
      es: "Plataforma web para catálogo y venta de videojuegos indie argentinos. Incluye slider interactivo, filtrado dinámico por categoría, carrito de compras, autenticación y panel de administración con módulos CRUD completos.",
      en: "Web platform for browsing and selling Argentine indie video games. It includes an interactive slider, dynamic category filtering, a shopping cart, user authentication, and an administration panel with complete CRUD modules.",
    },
    summary: {
      es: "Catálogo y tienda web de videojuegos indie argentinos con catálogo dinámico, carrito y administración.",
      en: "Catalog and web store for Argentine indie video games featuring dynamic filtering, a shopping cart, and store administration.",
    },
    challenge: {
      es: "Crear una experiencia de compra completa y un panel de administración funcional en un proyecto académico.",
      en: "Delivering a complete shopping experience alongside a functional administration panel within an academic full-stack project.",
    },
    solution: {
      es: "Implementé filtros dinámicos, autenticación, carrito y operaciones CRUD para administrar el catálogo.",
      en: "I implemented dynamic category filters, user authentication, a shopping cart, and complete CRUD operations to manage the catalog.",
    },
    features: {
      es: [
        "Catálogo filtrable",
        "Carrito de compras",
        "Autenticación",
        "Panel de administración",
        "CRUD completo",
      ],
      en: [
        "Filterable game catalog",
        "Shopping cart flow",
        "User authentication",
        "Administration dashboard",
        "Complete CRUD modules",
      ],
    },
    technologies: ["Python", "Flask", "MySQL", "Docker"],
    images: Array.from({ length: 6 }, (_, index) => `/projects/indi-ar-${index + 1}.webp`),
    code: "https://github.com/EmmaDavezac/IndiAr",
  },
  {
    slug: "e-library",
    shortName: { es: "E-Library", en: "E-Library" },
    carouselName: "E-Library",
    categories: ["complementarios", "academico", "escritorio"],
    contextSection: "educacion",
    name: {
      es: "E-Library — Sistema de Gestión de Préstamos",
      en: "E-Library — Library Loan Management System",
    },
    year: { es: "2022", en: "2022" },
    status: { es: "Finalizado", en: "Completed" },
    statusTone: "emerald",
    category: {
      es: "Escritorio · Biblioteca",
      en: "Desktop · Library",
    },
    origin: {
      es: "Ingeniería en Sistemas de Información",
      en: "Information Systems Engineering",
    },
    cardDescription: {
      es: "Sistema de gestión de biblioteca desarrollado como proyecto final de Taller de Programación. Gestión completa de libros (integración con Open Library API), usuarios, préstamos y devoluciones, sistema de scoring, notificaciones automáticas y reportes de vencimientos.",
      en: "Library management system built as a final Programming Workshop project. Features complete book management (Open Library API integration), users, loans and returns, a user scoring system, automated notifications, and overdue reports.",
    },
    summary: {
      es: "Aplicación de escritorio para gestionar libros, usuarios, préstamos, vencimientos y reportes de una biblioteca.",
      en: "Desktop application designed to manage books, members, loans, overdue deadlines, and reports for a library.",
    },
    challenge: {
      es: "Administrar préstamos y devoluciones con trazabilidad, evitando vencimientos y manteniendo información centralizada.",
      en: "Tracking loans and returns with full traceability while preventing missed due dates and keeping records centralized.",
    },
    solution: {
      es: "Desarrollé una aplicación WinForms con integración Open Library, reportes, notificaciones y gestión integral.",
      en: "I built a WinForms desktop application integrating the Open Library API, overdue reporting, automated notifications, and full inventory management.",
    },
    features: {
      es: [
        "Gestión de libros",
        "Integración con Open Library",
        "Usuarios y préstamos",
        "Notificaciones",
        "Reportes de vencimientos",
      ],
      en: [
        "Book inventory management",
        "Open Library API integration",
        "Members and loan tracking",
        "Automated notifications",
        "Overdue loan reports",
      ],
    },
    technologies: ["C#", ".NET", "WinForms", "SQL Server", "Open Library API"],
    images: ["/projects/E-Library-1.webp", "/projects/E-Library-2.webp"],
    code: "https://github.com/EmmaDavezac/E-Library",
  },
  {
    slug: "sistema-recomendador",
    shortName: { es: "Sistema Recomendador", en: "Recommendation System" },
    carouselName: "Sistema Recomendador",
    categories: ["complementarios", "academico", "datos"],
    contextSection: "educacion",
    name: {
      es: "Sistema Recomendador — Ciencia de Datos",
      en: "Recommendation System — Data Science",
    },
    year: { es: "2026", en: "2026" },
    status: { es: "En desarrollo", en: "In development" },
    statusTone: "amber",
    category: {
      es: "Datos · Ciencia de Datos",
      en: "Data · Data Science",
    },
    origin: {
      es: "Proyecto final de Ciencia de Datos — UTN FRCU",
      en: "Data Science capstone project — UTN FRCU",
    },
    cardDescription: {
      es: "Sistema de recomendación en desarrollo, basado en filtrado colaborativo y realizado como proyecto final de Ciencia de Datos. Incluye una API para consultar recomendaciones.",
      en: "Recommendation system in development, based on collaborative filtering and built as a Data Science capstone project. Includes an API for retrieving recommendations.",
    },
    summary: {
      es: "Proyecto académico en desarrollo que aplica CRISP-DM e integra una API de recomendaciones.",
      en: "Academic project in development applying CRISP-DM and exposing recommendations through an API.",
    },
    challenge: {
      es: "Aplicar un proceso de ciencia de datos a la construcción de recomendaciones personalizadas.",
      en: "Applying a data science process to build personalized recommendations.",
    },
    solution: {
      es: "Implementé un flujo de trabajo basado en CRISP-DM y una API con FastAPI para servir recomendaciones.",
      en: "I implemented a CRISP-DM-based workflow and a FastAPI service to provide recommendations.",
    },
    features: {
      es: [
        "Filtrado colaborativo",
        "Metodología CRISP-DM",
        "API de recomendaciones con FastAPI",
        "Procesamiento de datos con Pandas",
        "Modelado con Scikit-learn",
      ],
      en: [
        "Collaborative filtering",
        "CRISP-DM methodology",
        "Recommendation API built with FastAPI",
        "Data processing with Pandas",
        "Modeling with Scikit-learn",
      ],
    },
    technologies: ["Python", "FastAPI", "SQLite", "Pandas", "Scikit-learn", "Jupyter"],
    images: ["/projects/recommendation-system.svg"],
    code: "https://github.com/EmmaDavezac/Sistema-Recomendador-Ciencia-De-Datos",
  },
  {
    slug: "rpa-turismocity",
    shortName: { es: "RPA TurismoCity", en: "RPA TurismoCity" },
    carouselName: "RPA TurismoCity",
    categories: ["complementarios", "academico", "automatizacion"],
    contextSection: "educacion",
    name: {
      es: "RPA TurismoCity — Búsqueda automatizada de vuelos",
      en: "RPA TurismoCity — Automated Flight Search",
    },
    year: { es: "2025", en: "2025" },
    status: { es: "Finalizado", en: "Completed" },
    statusTone: "emerald",
    category: {
      es: "Automatización · RPA",
      en: "Automation · RPA",
    },
    origin: {
      es: "Trabajo práctico universitario de RPA",
      en: "University RPA course project",
    },
    cardDescription: {
      es: "Proyecto grupal de RPA que automatiza la búsqueda de vuelos en TurismoCity y envía una captura de los resultados a Discord.",
      en: "Team RPA project that automates flight searches on TurismoCity and sends a screenshot of the results to Discord.",
    },
    summary: {
      es: "Bot con TagUI y Python que busca vuelos y comparte los resultados en Discord.",
      en: "TagUI and Python bot that searches for flights and shares the results on Discord.",
    },
    challenge: {
      es: "Automatizar la búsqueda de vuelos económicos y facilitar el acceso a sus resultados.",
      en: "Automating the search for low-cost flights and making results easy to access.",
    },
    solution: {
      es: "El bot completa origen y destino en TurismoCity, busca vuelos, captura la página de resultados y la envía a Discord mediante un webhook.",
      en: "The bot enters an origin and destination on TurismoCity, searches for flights, captures the results page, and sends it to Discord through a webhook.",
    },
    features: {
      es: [
        "Búsqueda automatizada de vuelos",
        "Automatización web con TagUI",
        "Integración con Python",
        "Envío de resultados a Discord",
      ],
      en: [
        "Automated flight search",
        "Web automation with TagUI",
        "Python integration",
        "Results delivered to Discord",
      ],
    },
    technologies: ["TagUI", "Python", "Discord Webhooks"],
    images: [],
    videoEmbedUrl: "https://drive.google.com/file/d/1Qb7A0wS_TsMIUit5D3BKSs_kQbrlzku8/preview",
    videoPosterUrl: "https://drive.google.com/thumbnail?id=1Qb7A0wS_TsMIUit5D3BKSs_kQbrlzku8&sz=w1280",
    demoLabel: { es: "Ver video", en: "Watch video" },
    demo: "https://drive.google.com/file/d/1Qb7A0wS_TsMIUit5D3BKSs_kQbrlzku8/view",
    code: "https://github.com/EmmaDavezac/frcu-tagui/tree/main/projects/2025/TagUI/team%2010",
  },
  {
    slug: "monitoreo-planta-iot",
    shortName: { es: "Monitoreo de planta IoT", en: "IoT Plant Monitoring" },
    carouselName: "monitoreo-planta-iot",
    categories: ["complementarios"],
    contextSection: "educacion",
    name: {
      es: "Sistema de Monitoreo de Planta IoT",
      en: "IoT Plant Monitoring System",
    },
    year: { es: "2025", en: "2025" },
    status: { es: "Finalizado", en: "Completed" },
    statusTone: "emerald",
    category: {
      es: "IoT · Automatización",
      en: "IoT · Automation",
    },
    origin: {
      es: "Trabajo práctico de Tecnologías para la Automatización",
      en: "Automation Technologies course project",
    },
    cardDescription: {
      es: "Proyecto grupal de monitoreo ambiental con ESP32 que mide temperatura, humedad e intensidad lumínica y envía alertas en tiempo real a Discord.",
      en: "Team project for environmental monitoring with ESP32, measuring temperature, humidity, and light intensity and sending real-time alerts to Discord.",
    },
    summary: {
      es: "Sistema IoT que vigila las condiciones ambientales de una planta y avisa cuando requieren intervención.",
      en: "IoT system that monitors a plant's environmental conditions and alerts when they require intervention.",
    },
    challenge: {
      es: "Mantener vigilancia automatizada sobre las condiciones ambientales de plantas sensibles y notificar situaciones adversas.",
      en: "Providing automated monitoring of sensitive plants' environmental conditions and notifying users about adverse situations.",
    },
    solution: {
      es: "El sistema usa un ESP32 con sensores DHT11/DHT22 y LDR, LEDs locales y un webhook HTTPS de Discord. Genera un único mensaje con las alertas de cada ciclo; no corrige automáticamente las condiciones.",
      en: "The system uses an ESP32 with DHT11/DHT22 and LDR sensors, local LEDs, and an HTTPS Discord webhook. It groups each cycle's alerts into one message and does not automatically correct conditions.",
    },
    features: {
      es: [
        "Lectura de temperatura y humedad",
        "Medición de intensidad lumínica",
        "Indicadores LED",
        "Alertas remotas a Discord",
      ],
      en: [
        "Temperature and humidity readings",
        "Light level measurement",
        "LED indicators",
        "Remote Discord alerts",
      ],
    },
    technologies: ["ESP32", "Arduino", "C++"],
    images: [
      "/projects/portada-monitoreo-planta.webp",
      "/projects/circuito-monitoreo-planta.webp",
    ],
    videoEmbedUrl: "https://www.youtube-nocookie.com/embed/BPcWUMO_6Ww?playsinline=1&rel=0",
    videoPosterUrl: "https://img.youtube.com/vi/BPcWUMO_6Ww/hqdefault.jpg",
    demoLabel: { es: "Video", en: "Video" },
    demo: "https://youtu.be/BPcWUMO_6Ww",
    code: "https://github.com/EmmaDavezac/Automatizacion-Sistema-de-monitoreo-de-planta",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
