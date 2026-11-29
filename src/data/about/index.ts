import { AboutDataStructure } from './types';
import {
  languagesEn,
  languagesEs,
  softSkillsEn,
  softSkillsEs,
  summaryEn,
  summaryEs,
  volunteeringEn,
  volunteeringEs,
} from './profile';
import { technicalSkillsEn, technicalSkillsEs } from './skills';
import { experienceEn, experienceEs } from './experience';
import { educationEn, educationEs } from './education';
import { certificationsEn, certificationsEs } from './certifications';
import { achievementsEn, achievementsEs } from './achievements';

export type {
  AboutDataStructure,
  AchievementItem,
  CertificationItem,
  EducationItem,
  ExperienceItem,
  LanguageItem,
  TechnicalSkillCategory,
  VolunteeringItem,
} from './types';

export const aboutDataEn: AboutDataStructure = {
  professionalSummary: summaryEn,
  technicalSkills: technicalSkillsEn,
  softSkills: softSkillsEn,
  education: educationEn,
  certifications: certificationsEn,
  achievements: achievementsEn,
  experience: experienceEn,
  volunteering: volunteeringEn,
  languages: languagesEn,
};

export const aboutDataEs: AboutDataStructure = {
  professionalSummary: summaryEs,
  technicalSkills: technicalSkillsEs,
  softSkills: softSkillsEs,
  education: educationEs,
  certifications: certificationsEs,
  achievements: achievementsEs,
  experience: experienceEs,
  volunteering: volunteeringEs,
  languages: languagesEs,
};

export const getAboutData = (lang?: string): AboutDataStructure =>
  lang?.startsWith('es') ? aboutDataEs : aboutDataEn;

export const aboutData = aboutDataEn;
