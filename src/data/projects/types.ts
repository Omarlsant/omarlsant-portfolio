/** Categorías ordenadas según la jerarquía del stack técnico. */
export type ProjectCategory = 'data' | 'ai' | 'backend' | 'fullstack';

export type ProjectType = 'Group' | 'Individual';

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
  caseStudy?: CaseStudy;
}

export interface LocalizedText {
  en: string;
  es: string;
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
  description: LocalizedText;
  detailedDescription?: LocalizedText;
  caseStudy?: LocalizedCaseStudy;
}
