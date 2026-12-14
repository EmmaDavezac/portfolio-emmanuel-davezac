import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { projects } from "../src/data/projects.ts";
import { portfolioCopy } from "../src/i18n/portfolio.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const publicDir = path.join(rootDir, "public");
const distDir = path.join(rootDir, "dist");

const errors = [];

function checkLocalizedNode(node, location) {
  if (Array.isArray(node)) {
    node.forEach((item, index) => checkLocalizedNode(item, `${location}[${index}]`));
    return;
  }

  if (!node || typeof node !== "object") return;

  const keys = Object.keys(node);
  if (keys.includes("es") || keys.includes("en")) {
    const esVal = node.es;
    const enVal = node.en;

    if (Array.isArray(esVal) || Array.isArray(enVal)) {
      if (!Array.isArray(esVal) || !Array.isArray(enVal)) {
        errors.push(`Mismatched localized array at ${location}`);
        return;
      }
      if (esVal.length === 0 || enVal.length === 0 || esVal.length !== enVal.length) {
        errors.push(`Invalid localized array lengths at ${location} (es=${esVal.length}, en=${enVal.length})`);
        return;
      }
      esVal.forEach((entry, idx) => {
        if (typeof entry !== "string" || !entry.trim()) {
          errors.push(`Empty es item at ${location}.es[${idx}]`);
        }
      });
      enVal.forEach((entry, idx) => {
        if (typeof entry !== "string" || !entry.trim()) {
          errors.push(`Empty en item at ${location}.en[${idx}]`);
        }
      });
      return;
    }

    if (typeof esVal !== "string" || !esVal.trim()) {
      errors.push(`Missing or empty 'es' string at ${location}`);
    }
    if (typeof enVal !== "string" || !enVal.trim()) {
      errors.push(`Missing or empty 'en' string at ${location}`);
    }
    return;
  }

  for (const [key, value] of Object.entries(node)) {
    checkLocalizedNode(value, `${location}.${key}`);
  }
}

// 1. Validate translations in portfolioCopy and projects
checkLocalizedNode(portfolioCopy, "portfolioCopy");
projects.forEach((project) => checkLocalizedNode(project, `projects.${project.slug}`));

// 2. Validate project slug references in skill chips, experience, education, certifications, and contextSection
const validSlugs = new Set(projects.map((p) => p.slug));
const validContextSections = new Set(["experiencia", "educacion", "certificaciones"]);

for (const project of projects) {
  if (!validContextSections.has(project.contextSection)) {
    errors.push(`Project '${project.slug}' has invalid contextSection '${project.contextSection}'`);
  }
}

for (const card of portfolioCopy.skillsSection.cards) {
  for (const chip of card.chips) {
    for (const slug of chip.projectSlugs) {
      if (!validSlugs.has(slug)) {
        errors.push(`Skill chip '${chip.label.es}' references unknown project slug '${slug}'`);
      }
    }
  }
}

for (const [sectionName, items] of [
  ["experienceSection", portfolioCopy.experienceSection.items],
  ["educationSection", portfolioCopy.educationSection.items],
  ["certificationsSection", portfolioCopy.certificationsSection.items],
]) {
  for (const item of items) {
    for (const slug of item.relatedProjects) {
      if (!validSlugs.has(slug)) {
        errors.push(`${sectionName} item references unknown project slug '${slug}'`);
      }
    }
  }
}

// 3. Validate public assets and project images
const requiredPublicFiles = [
  "cv.pdf",
  "cv-en.pdf",
  "profile.webp",
  "og-cover.png",
  "favicon.svg",
  "favicon.ico",
  "project-placeholder.svg",
  "profile-placeholder.svg",
  "robots.txt",
];

for (const file of requiredPublicFiles) {
  if (!fs.existsSync(path.join(publicDir, file))) {
    errors.push(`Missing required public file: public/${file}`);
  }
}

for (const project of projects) {
  if (!project.images.length && !project.videoEmbedUrl) {
    errors.push(`Project '${project.slug}' has no images or video declared`);
  }
  for (const imgPath of project.images) {
    const fullPath = path.join(publicDir, imgPath.replace(/^\//, ""));
    if (!fs.existsSync(fullPath)) {
      errors.push(`Missing image for '${project.slug}': public${imgPath}`);
    }
  }
}

// 4. Validate built dist output if present (or required via --dist)
const checkDist = process.argv.includes("--dist") || fs.existsSync(distDir);
if (checkDist) {
  if (!fs.existsSync(distDir)) {
    errors.push("dist/ directory does not exist. Run build first.");
  } else {
    const expectedHtmlFiles = [
      "index.html",
      "en/index.html",
      "404.html",
      "sitemap.xml",
      "og-cover.png",
      ...projects.flatMap((p) => [
        `proyectos/${p.slug}/index.html`,
        `en/proyectos/${p.slug}/index.html`,
      ]),
    ];

    for (const rel of expectedHtmlFiles) {
      if (!fs.existsSync(path.join(distDir, rel))) {
        errors.push(`Missing built output: dist/${rel}`);
      }
    }

    const sitemapPath = path.join(distDir, "sitemap.xml");
    if (fs.existsSync(sitemapPath)) {
      const sitemapXml = fs.readFileSync(sitemapPath, "utf8");
      if (sitemapXml.includes("#")) {
        errors.push("dist/sitemap.xml must not contain '#' fragment URLs");
      }
      for (const project of projects) {
        if (!sitemapXml.includes(`/proyectos/${project.slug}/`)) {
          errors.push(`dist/sitemap.xml missing /proyectos/${project.slug}/`);
        }
        if (!sitemapXml.includes(`/en/proyectos/${project.slug}/`)) {
          errors.push(`dist/sitemap.xml missing /en/proyectos/${project.slug}/`);
        }
      }
    }

    for (const htmlRel of ["index.html", "en/index.html"]) {
      const fullHtmlPath = path.join(distDir, htmlRel);
      if (!fs.existsSync(fullHtmlPath)) continue;
      const html = fs.readFileSync(fullHtmlPath, "utf8");
      const i18nTags = html.match(/<[^>]*\bdata-i18n\b[^>]*>/g) || [];
      for (const tag of i18nTags) {
        if (!/\bdata-es=/.test(tag) || !/\bdata-en=/.test(tag)) {
          errors.push(`Incomplete data-i18n attributes in dist/${htmlRel}: ${tag}`);
        }
      }
    }
  }
}

if (errors.length > 0) {
  console.error("Verification failed with errors:");
  for (const err of errors) {
    console.error(` - ${err}`);
  }
  process.exit(1);
}

console.log(
  `Verification passed: ${projects.length} projects, all i18n keys, public assets${
    checkDist ? ", and dist/ build outputs" : ""
  } are valid.`,
);
