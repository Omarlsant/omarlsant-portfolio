export interface TechnicalSkillCategory {
  category: string;
  skills: string[];
}

export interface EducationItem {
  title: string;
  institution: string;
  dates: string;
  duration?: string;
  current?: boolean;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  date?: string;
  badgeUrl?: string;
}

export interface AchievementItem {
  title: string;
  date: string;
  description: string;
  highlight?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  dates: string;
  duration?: string;
  description: string;
  descrip?: string[];
}

export interface VolunteeringItem {
  role: string;
  organization: string;
  dates: string;
  platforms: string;
  description: string;
}

export interface LanguageItem {
  lang: string;
  level: string;
}

export interface AboutDataStructure {
  professionalSummary: string[];
  technicalSkills: TechnicalSkillCategory[];
  softSkills: string[];
  education: EducationItem[];
  certifications: CertificationItem[];
  achievements: AchievementItem[];
  experience: ExperienceItem[];
  volunteering: VolunteeringItem;
  languages: LanguageItem[];
}
