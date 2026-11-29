import { LanguageItem, VolunteeringItem } from './types';

export const summaryEn: string[] = [
  'AI Software Developer specialized in Python and GenAI applied to product, with a technical foundation in backend development (Java / FastAPI) and an Associate Degree in Banking and Finance. Proven hands-on experience designing RAG architectures, integrating LLMs (Ollama, Gemini Flash) with LangChain and ChromaDB, building REST APIs and containerizing services with Docker. Clear communicator and analytical problem solver with good business understanding, real ownership under pressure, and professional working proficiency in English (B2) for development environments.',
];

export const summaryEs: string[] = [
  'AI Software Developer especializado en Python y GenAI aplicada a producto, con sólida base técnica en desarrollo backend (Java / FastAPI) y formación en Administración de Banca y Finanzas. Aporto experiencia práctica en arquitecturas RAG, integración de modelos de lenguaje (Ollama, Gemini Flash) con LangChain y ChromaDB, diseño de APIs REST y servicios contenerizados con Docker. Destaco por una excelente capacidad de comunicación, análisis y resolución de problemas bajo presión, con visión de negocio e inglés funcional (B2) para entornos de desarrollo ágiles.',
];

export const softSkillsEn: string[] = [
  'High level of accountability and ownership, with a proven ability to perform under pressure in fast-paced environments.',
  'Expert in cross-functional collaboration and highly adaptable to on-site, hybrid, or remote work models.',
  'Strong focus on autonomous problem-solving and effective communication of technical and operational concepts.',
  'Accessibility Awareness (WCAG).',
];

export const softSkillsEs: string[] = [
  'Alto nivel de responsabilidad y ownership, con capacidad demostrada para rendir bajo presión en entornos de alta exigencia.',
  'Experto en colaboración transversal y alta adaptabilidad a modelos de trabajo presencial, híbrido o remoto.',
  'Fuerte orientación a la resolución autónoma de problemas y comunicación efectiva de conceptos técnicos y operativos.',
  'Consciencia de Accesibilidad Web (WCAG).',
];

export const volunteeringEn: VolunteeringItem = {
  role: 'User Tester',
  organization: 'Fundación Telefónica',
  dates: 'Nov 2024 (8 hrs.)',
  platforms: 'Marte & Saturno',
  description:
    'In a two-day engagement, tested and reviewed two platform iterations. As a frontend developer, identified and documented critical bugs across both versions, providing actionable feedback that improved usability.',
};

export const volunteeringEs: VolunteeringItem = {
  role: 'User Tester',
  organization: 'Fundación Telefónica',
  dates: 'Nov 2024 (8 hrs.)',
  platforms: 'Marte & Saturno',
  description:
    'Evaluación y pruebas de dos iteraciones de plataforma web en jornada de dos días. Documentación de incidencias y feedback de usabilidad y rendimiento desde la perspectiva de desarrollo frontend.',
};

export const languagesEn: LanguageItem[] = [
  { lang: 'Spanish', level: 'Native' },
  { lang: 'English', level: 'Upper Intermediate B2' },
  { lang: 'Italian', level: 'Basic' },
];

export const languagesEs: LanguageItem[] = [
  { lang: 'Español', level: 'Nativo' },
  { lang: 'Inglés', level: 'Intermedio Alto B2' },
  { lang: 'Italiano', level: 'Básico' },
];
