import { LocalizedProjectText, Project } from './types';
import { lakehouseProjectsRaw } from './lakehouseProjects';
import { streamingAndGenAiProjectsRaw } from './streamingAndGenAiProjects';
import { dataProjectsRaw } from './dataProjects';
import { aiProjectsRaw } from './aiProjects';
import { backendProjectsRaw } from './backendProjects';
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

const allRawProjects: LocalizedProjectText[] = [
  ...lakehouseProjectsRaw,
  ...streamingAndGenAiProjectsRaw,
  ...dataProjectsRaw,
  ...aiProjectsRaw,
  ...backendProjectsRaw,
  ...fullStackProjectsRaw,
];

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
  highlightTag: project.highlightTag ? (isEs ? project.highlightTag.es : project.highlightTag.en) : undefined,
  description: isEs ? project.description.es : project.description.en,
  detailedDescription: project.detailedDescription
    ? isEs ? project.detailedDescription.es : project.detailedDescription.en
    : undefined,
  caseStudy: project.caseStudy
    ? isEs ? project.caseStudy.es : project.caseStudy.en
    : undefined,
});

export const getProjectsData = (lang?: string): Project[] => {
  const isEs = Boolean(lang?.startsWith('es'));
  return allRawProjects.map((project) => mapProjectToLocale(project, isEs));
};

export const getFeaturedProjects = (projects: Project[]): Project[] =>
  projects
    .filter((project) => project.featured)
    .sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99));

export const projectsData = getProjectsData('en');
