import { projects, type Lang, type LocalizedText } from "../data/projects";
import { portfolioCopy } from "./portfolio";

const projectBySlug = new Map(projects.map((project) => [project.slug, project]));

const techUsageByName = new Map<string, typeof projects>();
for (const project of projects) {
  for (const tech of project.technologies) {
    const list = techUsageByName.get(tech) ?? [];
    if (!list.includes(project)) {
      list.push(project);
      techUsageByName.set(tech, list);
    }
  }
}

const experienceTagAliases: Record<string, string[]> = {
  Pandas: ["gibd"],
  NumPy: ["gibd"],
  "Scikit-learn": ["gibd"],
  Python: ["sga", "indi-ar", "gibd"],
};

export interface ChipTooltipLink {
  slug: string;
  es: string;
  en: string;
}

export interface ChipTooltipData {
  header: LocalizedText;
  projects: ChipTooltipLink[];
  aria: LocalizedText;
}

function buildAriaText(header: LocalizedText, items: ChipTooltipLink[], lang: Lang): string {
  if (items.length === 0) {
    return header[lang];
  }
  return `${header[lang]}\n${items.map((item) => item[lang]).join("\n")}`;
}

export function getProjectChipTooltip(tech: string, currentSlug: string): ChipTooltipData {
  const otherProjects = (techUsageByName.get(tech) ?? [])
    .filter((item) => item.slug !== currentSlug)
    .map((item) => ({
      slug: item.slug,
      es: item.name.es,
      en: item.name.en,
    }));

  const header: LocalizedText =
    otherProjects.length === 0
      ? portfolioCopy.projectsSection.tooltipOnlyThisProject
      : portfolioCopy.projectsSection.tooltipAlsoUsedIn;

  return {
    header,
    projects: otherProjects,
    aria: {
      es: buildAriaText(header, otherProjects, "es"),
      en: buildAriaText(header, otherProjects, "en"),
    },
  };
}

export function getSkillChipTooltip(projectSlugs: string[]): ChipTooltipData {
  const items: ChipTooltipLink[] = projectSlugs
    .map((slug) => projectBySlug.get(slug))
    .filter((project): project is NonNullable<typeof project> => Boolean(project))
    .map((project) => ({
      slug: project.slug,
      es: project.name.es,
      en: project.name.en,
    }));

  const header: LocalizedText =
    items.length === 0
      ? portfolioCopy.skillsSection.tooltipAdditional
      : portfolioCopy.skillsSection.tooltipUsedIn;

  return {
    header,
    projects: items,
    aria: {
      es: buildAriaText(header, items, "es"),
      en: buildAriaText(header, items, "en"),
    },
  };
}

export function getExperienceTagTooltip(tag: string): ChipTooltipData {
  const aliasSlugs = experienceTagAliases[tag];
  if (aliasSlugs) {
    return getSkillChipTooltip(aliasSlugs);
  }
  const matchedSlugs = (techUsageByName.get(tag) ?? []).map((item) => item.slug);
  return getSkillChipTooltip(matchedSlugs);
}
