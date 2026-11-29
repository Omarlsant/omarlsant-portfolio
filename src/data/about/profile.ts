import { LanguageItem, VolunteeringItem } from './types';

export const summaryEn: string[] = [
  'I build data pipelines and architectures with SQL, Python, PySpark, and Azure to deliver reliable, well-governed data ready to power applied AI solutions and business decisions.',
  'I am currently completing a Master in Big Data & Data Engineering at Tajamar and hold the Microsoft Certified: SQL AI Developer Associate (DP-800) certification. My focus covers the end-to-end Data-to-AI lifecycle: from ingestion, data quality, and modeling to analytical engines and applied AI systems.',
  'Data Engineering & Lakehouse: production experience optimizing SQL queries and data integrity (MySQL), alongside end-to-end engineering projects in controlled local environments such as NovaBank FCP Lakehouse (Medallion architecture with PySpark, Delta Lake, Pandera, Redpanda, and DuckDB) and SentinelPay (hybrid Batch + Streaming engine in Python, MySQL ACID, and Java 21 verified under 50 ms in local benchmarks).',
  'Applied AI & Execution: end-to-end RAG architectures (FastAPI, LangChain, ChromaDB) and 1st place at the Devoteam & Google Madrid Hackathon (2026) building an e-commerce platform with a Gemini/Vertex AI assistant hardened against prompt injection. My background in Banking & Finance and leading daily operations of up to 400 services reinforces strict data consistency and ownership under pressure.',
];

export const summaryEs: string[] = [
  'Construyo pipelines de datos y arquitecturas en SQL, Python, PySpark y Azure para entregar datos fiables, gobernados y listos para alimentar soluciones de IA aplicada y decisiones de negocio.',
  'Curso el Máster en Big Data & Data Engineering en Tajamar y cuento con la certificación oficial Microsoft Certified: SQL AI Developer Associate (DP-800). Mi foco abarca el ciclo completo del dato (Data-to-AI): desde la ingesta, la calidad y el modelado hasta motores analíticos y aplicaciones de IA.',
  'Ingeniería de datos y Lakehouse: experiencia profesional optimizando consultas SQL e integridad de datos en producción (MySQL), junto con proyectos propios de ingeniería en entornos controlados como NovaBank FCP Lakehouse (arquitectura Medallion con PySpark, Delta Lake, Pandera, Redpanda y DuckDB) y SentinelPay (motor híbrido Batch + Streaming en Python, MySQL ACID y Java 21 por debajo de 50 ms en benchmarks locales).',
  'IA aplicada y criterio de ejecución: diseño de arquitecturas RAG (FastAPI, LangChain, ChromaDB) y 1.er puesto en el Hackathon de Devoteam y Google Madrid (2026) construyendo un e-commerce con asistente Gemini/Vertex AI protegido contra inyección de prompts. Mi base en Administración de Banca y Finanzas y mi etapa dirigiendo operativas de hasta 400 servicios diarios refuerzan la consistencia del dato y la responsabilidad real sobre cada entrega.',
];

export const softSkillsEn: string[] = [
  'Real ownership over end-to-end technical delivery, maintaining clarity and sound judgment under operational pressure.',
  'Business-oriented analytical mindset grounded in Banking & Finance and high-volume operational coordination.',
  'Clear technical communication across engineering and business stakeholders in on-site, hybrid, or remote teams.',
  'Focus on data quality, auditable systems, and web accessibility awareness (WCAG).',
];

export const softSkillsEs: string[] = [
  'Responsabilidad real sobre cada entrega técnica, tomando decisiones claras y ordenadas bajo presión operativa.',
  'Criterio de negocio respaldado por formación en Administración de Banca y Finanzas y coordinación de operativas exigentes.',
  'Comunicación técnica directa con equipos de ingeniería y negocio en entornos presenciales, híbridos o remotos.',
  'Enfoque en calidad del dato, sistemas auditables y estándares de accesibilidad web (WCAG).',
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
  platforms: 'Marte & Saturno',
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
