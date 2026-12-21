import { LocalizedProjectScreenshot, LocalizedProjectText, Project, ProjectCategory, ProjectScreenshot } from './types';
import { lakehouseProjectsRaw } from './lakehouseProjects';
import { sentinelPayProjectRaw } from './sentinelPayProject';
import { hogarKitProjectRaw } from './hogarKitProject';
import { dataProjectsRaw } from './dataProjects';
import { aiProjectsRaw } from './aiProjects';
import { backendProjectsRaw } from './backendProjects';
import { fullStackProjectsRaw } from './fullStackProjects';

export type {
  CaseStudy,
  LocalizedCaseStudy,
  LocalizedProjectScreenshot,
  LocalizedProjectText,
  LocalizedText,
  Project,
  ProjectCategory,
  ProjectScreenshot,
  ProjectType,
} from './types';
export { STACK_CATEGORY_KEYS, STACK_CATEGORY_ORDER } from './stackCategories';

const allRawProjects: LocalizedProjectText[] = [
  ...lakehouseProjectsRaw,
  sentinelPayProjectRaw,
  hogarKitProjectRaw,
  ...dataProjectsRaw,
  ...aiProjectsRaw,
  ...backendProjectsRaw,
  ...fullStackProjectsRaw,
];

const pick = <T,>(value: { en: T; es: T } | undefined, isEs: boolean): T | undefined =>
  value ? (isEs ? value.es : value.en) : undefined;

const mapScreenshots = (
  items: LocalizedProjectScreenshot[] | undefined,
  isEs: boolean
): ProjectScreenshot[] | undefined =>
  items?.map((item) => ({
    src: item.src,
    alt: isEs ? item.alt.es : item.alt.en,
    caption: isEs ? item.caption.es : item.caption.en,
  }));

const mapProjectToLocale = (project: LocalizedProjectText, isEs: boolean): Project => ({
  id: project.id,
  category: project.category,
  title: project.title,
  technologies: project.technologies,
  repoUrl: project.repoUrl,
  isPrivateRepo: project.isPrivateRepo,
  type: project.type,
  featured: project.featured,
  featuredOrder: project.featuredOrder,
  highlightTag: pick(project.highlightTag, isEs),
  screenshots: mapScreenshots(project.screenshots, isEs),
  description: isEs ? project.description.es : project.description.en,
  detailedDescription: pick(project.detailedDescription, isEs),
  caseStudy: pick(project.caseStudy, isEs),
});

export const getProjectsData = (lang?: string): Project[] => {
  const isEs = Boolean(lang?.startsWith('es'));
  return allRawProjects.map((project) => mapProjectToLocale(project, isEs));
};

export const getFeaturedProjects = (projects: Project[]): Project[] =>
  projects
    .filter((project) => project.featured)
    .sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99));

/** Proyectos complementarios por categoría, evitando duplicar los destacados. */
export const getCatalogByCategory = (projects: Project[], category: ProjectCategory): Project[] =>
  projects.filter((project) => !project.featured && project.category === category);

export const projectsData = getProjectsData('en');
