import { AboutDataStructure, AchievementItem } from './types';
import {
  introEn,
  introEs,
  languagesEn,
  languagesEs,
  valuePillarsEn,
  valuePillarsEs,
  volunteeringEn,
  volunteeringEs,
} from './profile';
import { powerSkillsEn, powerSkillsEs } from './powerSkills';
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
  PowerSkillItem,
  TechnicalSkillCategory,
  ValuePillar,
  VolunteeringItem,
} from './types';

export const aboutDataEn: AboutDataStructure = {
  intro: introEn,
  valuePillars: valuePillarsEn,
  technicalSkills: technicalSkillsEn,
  softSkills: powerSkillsEn,
  education: educationEn,
  certifications: certificationsEn,
  achievements: achievementsEn,
  experience: experienceEn,
  volunteering: volunteeringEn,
  languages: languagesEn,
};

export const aboutDataEs: AboutDataStructure = {
  intro: introEs,
  valuePillars: valuePillarsEs,
  technicalSkills: technicalSkillsEs,
  softSkills: powerSkillsEs,
  education: educationEs,
  certifications: certificationsEs,
  achievements: achievementsEs,
  experience: experienceEs,
  volunteering: volunteeringEs,
  languages: languagesEs,
};

export const getAboutData = (lang?: string): AboutDataStructure =>
  lang?.startsWith('es') ? aboutDataEs : aboutDataEn;

export const getAchievementsData = (lang?: string): AchievementItem[] =>
  lang?.startsWith('es') ? achievementsEs : achievementsEn;

export const aboutData = aboutDataEn;
