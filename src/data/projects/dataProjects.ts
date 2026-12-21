import { LocalizedProjectText } from './types';

export const dataProjectsRaw: LocalizedProjectText[] = [
  {
    id: 'ai-7',
    category: 'data',
    title: 'Job Scraper (Python)',
    technologies: ['Python', 'Selenium', 'BeautifulSoup', 'Pandas', 'NumPy'],
    repoUrl: 'https://github.com/Omarlsant/job-scraper',
    type: 'Individual',
    description: {
      en: 'Automated extraction of InfoJobs postings using Python, Selenium, BeautifulSoup, and Pandas for structured tech-market analysis.',
      es: 'Extracción automatizada de ofertas de InfoJobs con Python, Selenium, BeautifulSoup y Pandas para análisis estructurado del mercado tech.',
    },
    detailedDescription: {
      en: 'Automated web scraper built with Python and Selenium for InfoJobs postings. Collects titles, companies, locations, and requirements, normalizing outputs into Pandas DataFrames.',
      es: 'Scraper automatizado para ofertas de InfoJobs en Python y Selenium. Extrae títulos, empresas, ubicaciones y requisitos, normalizando los datos con Pandas y NumPy.',
    },
    caseStudy: {
      en: {
        problem: 'Tracking hiring trends across dynamic JavaScript job boards requires reliable, structured data harvesting.',
        architecturalDecision: 'Combined headless Selenium WebDriver with BeautifulSoup DOM parsing and normalized Pandas exports.',
        technicalChallenge: 'Handling dynamic hydration delays, infinite scroll, and rate limits using explicit waits and controlled intervals.',
        metricsOrLearnings: 'Delivered automated structured extraction with resilient exception handling respecting portal limits.',
      },
      es: {
        problem: 'Analizar tendencias de demanda tecnológica en portales dinámicos requiere una extracción fiable y estructurada.',
        architecturalDecision: 'Selenium WebDriver en modo headless junto a BeautifulSoup para parseo de DOM y exportación normalizada a DataFrames de Pandas.',
        technicalChallenge: 'Gestionar cargas dinámicas, scroll infinito y límites de peticiones mediante esperas explícitas e intervalos controlados.',
        metricsOrLearnings: 'Extracción automatizada y estructurada con manejo robusto de excepciones respetando los límites del portal.',
      },
    },
  },
];
