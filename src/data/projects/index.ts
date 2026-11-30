import { LocalizedProjectText, Project, ProjectCategory } from './types';
import { lakehouseProjectsRaw } from './lakehouseProjects';
import { streamingAndGenAiProjectsRaw } from './streamingAndGenAiProjects';
import { dataProjectsRaw } from './dataProjects';
import { aiProjectsRaw } from './aiProjects';
import { backendProjectsRaw } from './backendProjects';
import { engineeringProjectsRaw } from './engineeringProjects';
import { fullStackProjectsRaw } from './fullStackProjects';

export type {
  CaseStudy,
  LocalizedCaseStudy,
  LocalizedProjectText,
  LocalizedText,
  Project,
  ProjectCategory,
  ProjectType,
} from './types';
export { STACK_CATEGORY_KEYS, STACK_CATEGORY_ORDER } from './stackCategories';

const allRawProjects: LocalizedProjectText[] = [
  ...lakehouseProjectsRaw,
  ...streamingAndGenAiProjectsRaw,
  ...dataProjectsRaw,
  ...aiProjectsRaw,
  ...backendProjectsRaw,
  ...engineeringProjectsRaw,
  ...fullStackProjectsRaw,
];

const pick = <T,>(value: { en: T; es: T } | undefined, isEs: boolean): T | undefined =>
  value ? (isEs ? value.es : value.en) : undefined;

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

/** Todos los proyectos pertenecientes a una categoría concreta del stack. */
export const getCatalogByCategory = (projects: Project[], category: ProjectCategory): Project[] =>
  projects.filter((project) => project.category === category);

export const projectsData = getProjectsData('en');
