import { LocalizedProjectText } from './types';

export const dataProjectsRaw: LocalizedProjectText[] = [
  {
    id: 'ai-7',
    category: 'Data Engineer',
    title: 'Job Scraper (Python)',
    technologies: ['Python', 'Selenium', 'BeautifulSoup', 'Pandas', 'NumPy', 'Git', 'Github'],
    repoUrl: 'https://github.com/Omarlsant/job-scraper',
    type: 'Individual',
    description: {
      en: 'Web scraping of job offers from InfoJobs using Python and Selenium.',
      es: 'Scraping automatizado de ofertas de empleo de InfoJobs con Python y Selenium.',
    },
    detailedDescription: {
      en: 'Automated web scraper for InfoJobs job postings built with Python and Selenium. Collects job titles, companies, locations and requirements, structuring the data with Pandas and NumPy for analysis.',
      es: 'Scraper web automatizado para ofertas de InfoJobs desarrollado con Python y Selenium. Extrae títulos, empresas, ubicaciones y detalles, procesando y estructurando los datos con Pandas y NumPy.',
    },
    caseStudy: {
      en: {
        problem: 'Tracking hiring trends and tech stack demands in real time requires harvesting dynamic job board listings across postings.',
        architecturalDecision: 'Combined Selenium WebDriver in headless mode with BeautifulSoup to parse client-side rendered HTML, exporting normalized datasets into Pandas dataframes.',
        technicalChallenge: 'Overcoming dynamic element hydration delays, infinite scroll pagination, and rate limiting through randomized delay intervals and robust explicit wait conditions.',
        metricsOrLearnings: 'Automated data harvesting and structured extraction with robust error handling and explicit waits respecting site limits.',
      },
      es: {
        problem: 'El seguimiento en tiempo real de tendencias laborales de tecnología requiere recolectar datos de portales de empleo con JavaScript dinámico de manera estructurada.',
        architecturalDecision: 'Combinación de Selenium WebDriver en modo headless con BeautifulSoup para parseo de DOM, exportando los datos a DataFrames de Pandas para análisis estructurado.',
        technicalChallenge: 'Gestionar tiempos de carga asíncronos por hidratación dinámica, scroll infinito y límites de peticiones mediante esperas explícitas y retardos calculados.',
        metricsOrLearnings: 'Extracción automatizada y estructuración de ofertas de empleo con manejo robusto de excepciones y esperas explícitas para respetar los límites del portal.',
      },
    },
  },
  {
    id: 'da-1',
    category: 'Data Engineer',
    title: 'EDA: Global and Regional Migration',
    technologies: ['Python', 'Jupyter Notebook', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Git', 'Github'],
    repoUrl: 'https://github.com/Bootcamp-IA-P4/world-population-migration-eda',
    type: 'Group',
    description: {
      en: 'Exploratory Data Analysis (EDA) on global and regional migration patterns (focus on LatAm).',
      es: 'Análisis Exploratorio de Datos (EDA) sobre patrones migratorios globales y regionales (enfoque LatAm).',
    },
    detailedDescription: {
      en: 'Exhaustive exploratory data analysis on global and regional migration patterns using World Bank datasets, Pandas, Matplotlib and Seaborn, identifying key demographic and economic trends.',
      es: 'Análisis exploratorio exhaustivo sobre flujos migratorios mundiales y regionales utilizando datos del Banco Mundial, Pandas, Matplotlib y Seaborn para identificar correlaciones socioeconómicas.',
    },
  },
  {
    id: 'da-2',
    category: 'Data Engineer',
    title: 'EDA: Synthetic Stock Market Data',
    technologies: ['Python', 'Jupyter Notebook', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'SciPy', 'Git', 'Github'],
    repoUrl: 'https://github.com/Bootcamp-IA-P4/stock-market-eda',
    type: 'Individual',
    description: {
      en: 'Exploratory Data Analysis (EDA) on a synthetic stock market dataset.',
      es: 'Análisis Exploratorio de Datos (EDA) sobre dataset sintético de mercados bursátiles.',
    },
    detailedDescription: {
      en: 'EDA on synthetic stock market data examining distributions, anomalies and correlations using Pandas, NumPy, Matplotlib, Seaborn and SciPy as a foundation for predictive modeling.',
      es: 'EDA sobre datos bursátiles sintéticos evaluando distribuciones, correlaciones y valores atípicos con Pandas, NumPy, Seaborn y SciPy como base para modelos predictivos.',
    },
  },
];
