export interface ValuePillar {
  icon: 'data' | 'ai' | 'business';
  title: string;
  description: string;
}

export interface TechnicalSkillCategory {
  category: string;
  tier: 'core' | 'supporting';
  skills: string[];
}

export interface PowerSkillItem {
  title: string;
  description: string;
  tags: string[];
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
  highlight: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  dates: string;
  duration?: string;
  description?: string;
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
  intro: string;
  valuePillars: ValuePillar[];
  technicalSkills: TechnicalSkillCategory[];
  softSkills: PowerSkillItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  achievements: AchievementItem[];
  experience: ExperienceItem[];
  volunteering: VolunteeringItem;
  languages: LanguageItem[];
}
