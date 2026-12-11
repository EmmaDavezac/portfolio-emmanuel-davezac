import type { APIRoute } from "astro";
import { projects } from "../data/projects";

export const prerender = true;

interface SitemapEntry {
  loc: string;
  esHref: string;
  enHref: string;
  xDefaultHref: string;
  lastmod: string;
  changefreq: "monthly" | "weekly" | "yearly";
  priority: string;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export const GET: APIRoute = ({ site }) => {
  const baseUrl = (site?.toString() || "https://portfolio-emmanuel-davezac.vercel.app").replace(/\/$/, "");
  const lastmod = new Date().toISOString().slice(0, 10);

  const entries: SitemapEntry[] = [
    {
      loc: `${baseUrl}/`,
      esHref: `${baseUrl}/`,
      enHref: `${baseUrl}/en/`,
      xDefaultHref: `${baseUrl}/`,
      lastmod,
      changefreq: "monthly",
      priority: "1.0",
    },
    {
      loc: `${baseUrl}/en/`,
      esHref: `${baseUrl}/`,
      enHref: `${baseUrl}/en/`,
      xDefaultHref: `${baseUrl}/`,
      lastmod,
      changefreq: "monthly",
      priority: "0.9",
    },
  ];

  for (const project of projects) {
    const esHref = `${baseUrl}/proyectos/${project.slug}/`;
    const enHref = `${baseUrl}/en/proyectos/${project.slug}/`;

    entries.push(
      {
        loc: esHref,
        esHref,
        enHref,
        xDefaultHref: esHref,
        lastmod,
        changefreq: "monthly",
        priority: "0.8",
      },
      {
        loc: enHref,
        esHref,
        enHref,
        xDefaultHref: esHref,
        lastmod,
        changefreq: "monthly",
        priority: "0.8",
      },
    );
  }

  const urlsXml = entries
    .map(
      (entry) => `  <url>
    <loc>${escapeXml(entry.loc)}</loc>
    <xhtml:link rel="alternate" hreflang="es" href="${escapeXml(entry.esHref)}" />
    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(entry.enHref)}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(entry.xDefaultHref)}" />
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml"
>
${urlsXml}
</urlset>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
