import landingHeroImg from '../../assets/images/content-generaitor/landing-hero.webp';
import agentsSelectorImg from '../../assets/images/content-generaitor/agents-selector.webp';
import aboutOverviewImg from '../../assets/images/content-generaitor/about-overview.webp';
import { LocalizedProjectText } from './types';

export const aiProjectsRaw: LocalizedProjectText[] = [
  {
    id: 'ai-1',
    category: 'ai',
    title: 'Content GenerAItor',
    technologies: ['Python', 'FastAPI', 'LangChain', 'ChromaDB', 'Ollama', 'Gemini', 'React', 'TypeScript', 'TailwindCSS', 'Docker', 'Docker Compose'],
    repoUrl: 'https://github.com/Omarlsant/p-XI-llm-content-generator',
    type: 'Individual',
    screenshots: [
      {
        src: landingHeroImg,
        alt: {
          en: 'Content GenerAItor home screen showing local LLMs, Scientific RAG with guardrails, and multi-platform generation',
          es: 'Pantalla inicial de Content GenerAItor con LLMs locales, Scientific RAG con guardarraíles y generación multiplataforma',
        },
        caption: {
          en: 'Main landing view highlighting local/open-source LLMs, Scientific RAG with guardrails, and live web search.',
          es: 'Vista principal con acceso a LLMs locales y open source, Scientific RAG con guardarraíles y búsqueda web en vivo.',
        },
      },
      {
        src: agentsSelectorImg,
        alt: {
          en: 'Content GenerAItor AI assistant selector displaying Content Agent and Query Agent options',
          es: 'Selector de asistentes de Content GenerAItor con las opciones Content Agent y Query Agent',
        },
        caption: {
          en: 'Multi-agent selector: Content Agent for structured multi-channel posts and Query Agent routed by a supervisor AI.',
          es: 'Selector multiagente: Content Agent para publicaciones multicanal y Query Agent enrutado por un supervisor de IA.',
        },
      },
      {
        src: aboutOverviewImg,
        alt: {
          en: 'Content GenerAItor About page explaining workflow efficiency, creative flow, and omnichannel adaptation',
          es: 'Página About de Content GenerAItor resumiendo ahorro de tiempo, flujo creativo y adaptación omnicanal',
        },
        caption: {
          en: 'Product overview explaining the workflow problem solved across blogs and social channels.',
          es: 'Resumen de producto con el problema de flujo resuelto para adaptar contenido entre blogs y redes sociales.',
        },
      },
    ],
    description: {
      en: 'End-to-end RAG platform (FastAPI, LangChain, ChromaDB) for document-grounded content generation with hybrid local (Ollama) and cloud (Gemini) inference in Docker.',
      es: 'Plataforma RAG de extremo a extremo (FastAPI, LangChain, ChromaDB) para generar contenido basado en documentos propios con inferencia híbrida en local (Ollama) y nube (Gemini) en Docker.',
    },
    detailedDescription: {
      en: 'Full-stack platform (React, TypeScript, FastAPI) designed for creative content generation grounded on user documents. Implements a complete RAG pipeline with recursive chunking, dense vector indexing and semantic search in ChromaDB orchestrated with LangChain, hybrid inference combining Ollama (local privacy and cost control) and Gemini Flash (cloud scalability), and full Docker Compose containerization.',
      es: 'Plataforma Full Stack (React, TypeScript, FastAPI) orientada a generar textos fundamentados en documentación del usuario. Implementa un pipeline RAG completo con chunking recursivo, indexación y búsqueda semántica vectorial en ChromaDB con LangChain, inferencia híbrida combinando Ollama en local (privacidad y control de costes) con Gemini Flash en nube y despliegue completo en Docker Compose.',
    },
    caseStudy: {
      en: {
        problem: 'Generic LLMs hallucinate when queried about proprietary documentation, requiring a pipeline that grounds every answer directly on uploaded reference files.',
        architecturalDecision: 'Chose FastAPI for asynchronous Python execution, ChromaDB and LangChain for vector retrieval, and Docker Compose to decouple local (Ollama) and cloud (Gemini) inference.',
        technicalChallenge: 'Tuning recursive text chunking and overlap ratios to retain semantic continuity without overflowing context limits.',
        metricsOrLearnings: 'Delivered reproducible semantic vector search over technical documents with hybrid local/cloud inference.',
      },
      es: {
        problem: 'Los LLMs genéricos alucinan al consultar documentación propia, por lo que hacía falta fundamentar cada respuesta directamente en archivos de referencia.',
        architecturalDecision: 'FastAPI por su ejecución asíncrona en Python, ChromaDB y LangChain para la recuperación vectorial y Docker Compose para desacoplar inferencia local (Ollama) y en nube (Gemini).',
        technicalChallenge: 'Ajustar el chunking recursivo y el solapamiento para mantener coherencia semántica sin desbordar la ventana de contexto.',
        metricsOrLearnings: 'Búsqueda semántica vectorial reproducible sobre documentación técnica con inferencia híbrida local y en nube.',
      },
    },
  },
  {
    id: 'ai-3',
    category: 'ai',
    title: 'Flight Satisfaction Prediction',
    technologies: ['Python', 'Flask', 'MySQL', 'Docker', 'Scikit-learn', 'Pandas'],
    repoUrl: 'https://github.com/Bootcamp-IA-P4/flight-feel-analyzer',
    type: 'Group',
    description: {
      en: 'Supervised ML pipeline predicting airline passenger satisfaction (Kaggle dataset) served via Flask and MySQL in Docker.',
      es: 'Pipeline de ML supervisado para predecir la satisfacción de pasajeros aéreos (dataset de Kaggle) servido con Flask y MySQL en Docker.',
    },
    detailedDescription: {
      en: 'Machine learning project predicting flight passenger satisfaction. Covers preprocessing, feature engineering, model training, serialization with Joblib, and a Flask web interface storing simulation logs in MySQL.',
      es: 'Proyecto de Machine Learning para predecir la satisfacción de pasajeros en vuelos. Cubre preprocesamiento, ingeniería de variables, entrenamiento con Scikit-learn, serialización con Joblib y una app Flask conectada a MySQL.',
    },
    caseStudy: {
      en: {
        problem: 'Isolate the operational and service variables driving airline customer dissatisfaction across survey and delay records.',
        architecturalDecision: 'End-to-end Scikit-learn pipeline serialized with Joblib and served via Flask REST connected to MySQL.',
        technicalChallenge: 'Handling multicollinearity across survey ratings and missing delay values without distorting target distributions.',
        metricsOrLearnings: 'Showed that inflight Wi-Fi quality and seat comfort carry greater impact on satisfaction than moderate delays.',
      },
      es: {
        problem: 'Aislar las variables operativas y de servicio con mayor impacto en la insatisfacción de pasajeros sobre registros de vuelos y encuestas.',
        architecturalDecision: 'Pipeline en Scikit-learn serializado con Joblib y expuesto con Flask conectado a MySQL para registrar simulaciones.',
        technicalChallenge: 'Tratar la multicolinealidad entre variables de encuesta y valores nulos en retrasos sin sesgar la distribución objetivo.',
        metricsOrLearnings: 'Permitió identificar que el Wi-Fi a bordo y la comodidad del asiento pesan más en la satisfacción que retrasos moderados.',
      },
    },
  },
];
