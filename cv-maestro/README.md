# CV Maestro

Esta carpeta contiene el archivo maestro de referencia sobre tu historial profesional, académico, técnico y el contenido completo del portfolio. Su propósito principal es servir como fuente para que una IA redacte versiones del CV adaptadas a cada puesto. Se puede versionar junto con el repositorio. Al estar fuera de `public/`, no se sirve como una ruta web estática.

Contenido:

- **`cv-maestro.md`**: archivo Markdown con todo tu historial en español e inglés.
  - Incluye una guía y un prompt reutilizable para generar CVs personalizados con IA.
  - Tiene una selección recomendada de proyectos y sugerencias por tipo de vacante para evitar listar todo el portfolio en cada CV.
  - Algunos bloques conservan marcas `cv: true` / `cv: false` de una selección anterior; sirven como referencia editorial, no controlan la generación de documentos.
  - El documento señala datos históricos o pendientes de confirmación para evitar que la IA los presente como actuales o verificados.

- **`cv-print.html`**: fuente bilingüe para exportar las versiones públicas de dos páginas; incluye un QR al portfolio en el encabezado.
- **`public/cv-portfolio-qr.png`** y **`public/cv-portfolio-qr-en.png`**: códigos QR a las versiones en español e inglés del portfolio, respectivamente.

## Uso

Para una postulación, comparte `cv-maestro.md` con la IA junto con el aviso del puesto y pídele que adapte el CV siguiendo la sección **“Guía para adaptar este documento con IA”** que está al final del archivo. Esa guía incluye un prompt reutilizable, criterios de selección y reglas para no inventar ni presentar datos por confirmar como vigentes.

Los campos `cv: true` / `cv: false` reflejan la selección de una versión resumida anterior; no impiden que una IA use información marcada `false` cuando sea pertinente para el puesto, respetando las notas de verificación. Para exportar los PDFs públicos desde `cv-print.html`, instala Chromium y ejecuta `npm run export:cv`.

No ejecutes ni copies este archivo dentro de `public/` ni lo enlaces desde una página Astro. Los PDFs públicos existentes están en:
- `public/cv.pdf` (versión en español)
- `public/cv-en.pdf` (versión en inglés)

## Publicar diplomas y certificados

Cuando tengas una imagen o PDF de un certificado, guardalo en `public/certificates/` y agrega su ruta como `certificateUrl` en el elemento correspondiente de `certificationsSection.items` en `src/i18n/portfolio.ts`. Por ejemplo:

```ts
{
  period: { es: "2023", en: "2023" },
  title: {
    es: "Desarrollo Full Stack con Java",
    en: "Full Stack Development with Java",
  },
  detail: { es: "Codo a Codo 4.0", en: "Codo a Codo 4.0" },
  relatedProjects: [],
  certificateUrl: "/certificates/full-stack-java.webp",
}
```

El botón bilingüe **Ver certificado / View certificate** aparece únicamente cuando el elemento tiene `certificateUrl`; al abrirlo, el navegador muestra la imagen o el PDF en otra pestaña. Usa nombres de archivo descriptivos y evita incluir datos personales que no quieras publicar.
