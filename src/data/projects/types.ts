/** Categorías ordenadas según la jerarquía del stack técnico. */
export type ProjectCategory = 'data' | 'ai' | 'backend' | 'fullstack';

export type ProjectType = 'Group' | 'Individual';

export interface LocalizedText {
  en: string;
  es: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface LocalizedProjectScreenshot {
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
}

export interface CaseStudy {
  problem: string;
  architecturalDecision: string;
  technicalChallenge: string;
  metricsOrLearnings?: string;
}

export interface Project {
  id: string;
  category: ProjectCategory;
  title: string;
  description: string;
  technologies: string[];
  detailedDescription?: string;
  repoUrl?: string;
  isPrivateRepo?: boolean;
  type: ProjectType;
  featured?: boolean;
  featuredOrder?: number;
  highlightTag?: string;
  screenshots?: ProjectScreenshot[];
  caseStudy?: CaseStudy;
}

export interface LocalizedCaseStudy {
  en: CaseStudy;
  es: CaseStudy;
}

export interface LocalizedProjectText {
  id: string;
  category: ProjectCategory;
  title: string;
  technologies: string[];
  repoUrl?: string;
  isPrivateRepo?: boolean;
  type: ProjectType;
  featured?: boolean;
  featuredOrder?: number;
  highlightTag?: LocalizedText;
  screenshots?: LocalizedProjectScreenshot[];
  description: LocalizedText;
  detailedDescription?: LocalizedText;
  caseStudy?: LocalizedCaseStudy;
}
