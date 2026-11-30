import { LanguageItem, ValuePillar, VolunteeringItem } from './types';

export const introEn =
  'Data Engineer focused on the end-to-end Data-to-AI lifecycle with SQL, Python, PySpark, and Azure. Currently completing a Master in Big Data & Data Engineering at Tajamar and certified as Microsoft SQL AI Developer Associate (DP-800).';

export const introEs =
  'Data Engineer enfocado en el ciclo completo del dato (Data-to-AI) con SQL, Python, PySpark y Azure. Curso el Máster en Big Data y Data Engineering en Tajamar y cuento con la certificación oficial Microsoft Certified: SQL AI Developer Associate (DP-800).';

export const valuePillarsEn: ValuePillar[] = [
  {
    icon: 'data',
    title: 'Data Engineering & Lakehouse',
    description:
      'Production SQL optimization and data integrity (MySQL), alongside Medallion Lakehouse pipelines (PySpark, Delta Lake, Pandera, DuckDB) and sub-50 ms hybrid Batch + Streaming engines.',
  },
  {
    icon: 'ai',
    title: 'Applied AI on Solid Data',
    description:
      'RAG architectures (FastAPI, LangChain, ChromaDB), explainable ML (SHAP), and Gemini/Vertex AI assistants with prompt-injection defenses built for real business workflows.',
  },
  {
    icon: 'business',
    title: 'Business Mindset & Ownership',
    description:
      'Grounded in Banking & Finance and leading high-volume operations of up to 400 daily services, bringing data consistency, calm decision-making under pressure, and clear delivery ownership.',
  },
];

export const valuePillarsEs: ValuePillar[] = [
  {
    icon: 'data',
    title: 'Ingeniería de Datos y Lakehouse',
    description:
      'Optimización SQL e integridad del dato en producción (MySQL), junto a pipelines Medallion (PySpark, Delta Lake, Pandera, DuckDB) y motores híbridos Batch + Streaming por debajo de 50 ms.',
  },
  {
    icon: 'ai',
    title: 'IA Aplicada sobre Datos Sólidos',
    description:
      'Arquitecturas RAG (FastAPI, LangChain, ChromaDB), ML explicable (SHAP) y asistentes Gemini/Vertex AI protegidos contra inyección de prompts orientados a negocio.',
  },
  {
    icon: 'business',
    title: 'Criterio de Negocio y Ejecución',
    description:
      'Base en Administración de Banca y Finanzas y dirección operativa de hasta 400 servicios diarios, protegiendo la consistencia del dato con responsabilidad real sobre cada entrega.',
  },
];

export const volunteeringEn: VolunteeringItem = {
  role: 'User Tester',
  organization: 'Fundación Telefónica',
  dates: 'Nov 2024 (8 hrs.)',
  platforms: 'Marte & Saturno',
  description:
    'In a two-day engagement, tested and reviewed two platform iterations, documenting functional bugs and delivering structured usability feedback.',
};

export const volunteeringEs: VolunteeringItem = {
  role: 'User Tester',
  organization: 'Fundación Telefónica',
  dates: 'Nov 2024 (8 hrs.)',
  platforms: 'Marte y Saturno',
  description:
    'Evaluación y pruebas de dos iteraciones de plataforma web durante dos jornadas, documentando incidencias funcionales y mejoras concretas de usabilidad.',
};

export const languagesEn: LanguageItem[] = [
  { lang: 'Spanish', level: 'Native' },
  { lang: 'English', level: 'Upper Intermediate B2' },
  { lang: 'Italian', level: 'Basic' },
];

export const languagesEs: LanguageItem[] = [
  { lang: 'Español', level: 'Nativo' },
  { lang: 'Inglés', level: 'Intermedio-alto B2' },
  { lang: 'Italiano', level: 'Básico' },
];
