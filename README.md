# Emmanuel Davezac — Full Stack Developer Portfolio

[![Astro](https://img.shields.io/badge/Astro-5.x-BC52EE?style=flat-square&logo=astro&logoColor=white)](https://astro.build)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-black?style=flat-square&logo=vercel&logoColor=white)](https://portfolio-emmanuel.vercel.app)

Portafolio web profesional de **Emmanuel Davezac**, Analista Universitario en Sistemas de Información y estudiante de Ingeniería en Sistemas de Información (UTN FRCU). Experiencia en desarrollo Full Stack con proyectos web, de datos e IoT.

🌐 **Sitio web en producción:** [portfolio-emmanuel-davezac.vercel.app](https://portfolio-emmanuel-davezac.vercel.app)

---

## ⚡ Características Principales

- **Diseño Ultra Moderno & Estética Dark Mode**: Paleta cuidada con fondos profundos (`#0a0e17`), acentos en ámbar (`#f2b134`) y tipografía técnica (*Space Grotesk* + *JetBrains Mono*).
- **100% Responsive & Adaptable**:
  - **Móvil / Tablet**: Navegación fluida a una columna, soporte para gestos táctiles y diseño *mobile-first*.
  - **Escritorio**: Cuadrícula dinámica con proyecto principal destacado en ancho completo y galería 2x2 alineada al píxel.
- **Carrusel de Proyectos de Alto Rendimiento**:
  - Carga instantánea a 0 ms con imágenes pre-renderizadas en DOM.
  - Transición suave a 60/120 fps acelerada por GPU (`transform: translateX`).
  - Navegación por botones translúcidos, puntos (*dots*) interactivos y soporte para deslizamiento táctil (*swipe*).
- **Experiencia de Usuario Interactiva**:
  - Botón de **"Copiar Email"** al portapapeles con confirmación visual animada.
  - Enlace directo a **WhatsApp** con mensaje de apertura preconfigurado.
  - Descarga directa de **Curriculum Vitae (PDF)**.
  - Línea de tiempo estructurada para trayectoria laboral, investigación académica y certificaciones.
- **Optimización & SEO**:
  - Metaetiquetas completas para Open Graph (Facebook/LinkedIn) y Twitter Cards.
  - Generación de rutas estáticas ultrarrápidas con Astro.
  - Favicon SVG vectorial personalizado con la identidad visual de la marca (`LD.`).

---

## 🛠️ Stack Tecnológico

| Capa | Tecnología |
| :--- | :--- |
| **Framework** | [Astro](https://astro.build) (Generación de sitios estáticos ultrarrápidos) |
| **Estilos** | [Tailwind CSS v4](https://tailwindcss.com) + `@tailwindcss/vite` |
| **Tipografía** | `@fontsource/space-grotesk` & `@fontsource/jetbrains-mono` |
| **Iconografía** | [Lucide Astro](https://lucide.dev) |
| **Optimización** | [Sharp](https://sharp.pixelplumbing.com/) (Conversión y compresión a WebP) |
| **Despliegue** | [Vercel](https://vercel.com) |

---

## 📂 Proyectos Destacados

1. **SGA — Sistema de Gestión de Operaciones Aduaneras** *(Proyecto Final de Carrera)*
   - Plataforma fullstack para empresa real de comercio exterior (~100 operaciones/mes, 74+ clientes).
   - *Stack:* React, Django REST, JWT, Docker Compose, PostgreSQL.
2. **Secure Campus IA** *(Seguridad Informática)*
   - Plataforma web con chat de IA, autenticación OAuth, Web Application Firewall y defensa multicapa contra inyecciones de prompt.
   - *Stack:* Next.js, TypeScript, Supabase, NextAuth.
3. **Evolet Nails — Sistema de Gestión** *(Freelance en Producción)*
   - PWA para digitalización operativa completa de un salón de belleza (turnos, caja, gastos y métricas).
   - *Stack:* React, Vite, Supabase, PWA.
4. **GIBD — Grupo de Investigación en Bases de Datos** *(Investigación UTN)*
   - Plataforma institucional para divulgación de papers científicos, investigaciones y demostradores interactivos.
   - *Stack:* React, TypeScript, Vite, Supabase.
5. **E-Library — Sistema de Gestión de Préstamos** *(Proyecto Final de Cátedra)*
   - Sistema de escritorio para gestión bibliotecaria integral, integración con Open Library API y reportes automatizados.
   - *Stack:* C#, .NET, WinForms, SQL Server.
6. **Sistema de Monitoreo de Planta IoT** *(Proyecto académico, 2025)*
   - Monitoreo de temperatura, humedad e intensidad lumínica con ESP32; envía alertas en tiempo real a Discord.
   - [Video demostrativo](https://youtu.be/BPcWUMO_6Ww) · [Repositorio](https://github.com/EmmaDavezac/Automatizacion-Sistema-de-monitoreo-de-planta)
7. **RPA TurismoCity** *(Proyecto académico, 2025)*
   - Bot con TagUI y Python que busca vuelos, captura los resultados y los envía a Discord mediante un webhook.
   - [Video demostrativo](https://drive.google.com/file/d/1Qb7A0wS_TsMIUit5D3BKSs_kQbrlzku8/view) · [Repositorio](https://github.com/EmmaDavezac/frcu-tagui/tree/main/projects/2025/TagUI/team%2010)

---

## 🚀 Instalación y Desarrollo Local

### Prerrequisitos
- **Node.js**: `>= 22.12.0`
- **npm**

### Pasos

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/EmmaDavezac/portfolio-emmanuel.git
   cd portfolio-emmanuel
   ```

2. Instalar dependencias:
   ```bash
   npm install
   ```

3. Iniciar el servidor de desarrollo:
   ```bash
   npm run dev
   ```
   El sitio estará disponible en `http://localhost:4321`.

4. Compilar para producción:
   ```bash
   npm run build
   ```

5. Previsualizar la compilación de producción:
   ```bash
   npm run preview
   ```

---

## 📁 Estructura del Proyecto

```text
portfolio-emmanuel/
├── public/
│   ├── favicon.svg          # Favicon vectorial con marca LD.
│   ├── favicon.ico          # Fallback para navegadores antiguos
│   ├── cv.pdf               # Curriculum Vitae descargable
│   ├── profile.webp         # Foto de perfil oficial
│   └── projects/            # Capturas optimizadas en WebP de cada proyecto
├── src/
│   ├── components/
│   │   └── ProjectCarousel.astro  # Slider táctil acelerado por GPU
│   ├── pages/
│   │   └── index.astro            # Página principal del portafolio
│   └── styles/
│       └── global.css             # Configuración de Tailwind v4 y variables CSS
├── convert-images.mjs       # Script auxiliar para procesar imágenes con Sharp
├── astro.config.mjs         # Configuración de Astro y plugin Tailwind Vite
└── package.json
```

### Agregar capturas a un proyecto

1. Guarda las imágenes optimizadas (preferentemente WebP) dentro de `public/projects/`, por ejemplo `portada-monitoreo-planta.webp` y `circuito-monitoreo-planta.webp`.
2. En `src/data/projects.ts`, busca el proyecto y agrega las rutas a su propiedad `images`:

   ```ts
   images: [
     "/projects/portada-monitoreo-planta.webp",
     "/projects/circuito-monitoreo-planta.webp",
   ],
   ```

3. La propiedad `images` alimenta tanto las tarjetas como la galería de detalle. La verificación del proyecto comprueba que cada archivo exista.

---

## 📬 Contacto

- **Email:** [soyemmanueldavezac@gmail.com](mailto:soyemmanueldavezac@gmail.com)
- **LinkedIn:** [linkedin.com/in/emmanueldavezac](https://linkedin.com/in/emmanueldavezac)
- **GitHub:** [github.com/EmmaDavezac](https://github.com/EmmaDavezac)
- **Teléfono:** +54 3438 471858
- **Ubicación:** Concepción del Uruguay, Entre Ríos, Argentina
