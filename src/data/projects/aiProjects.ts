import { LocalizedProjectText } from './types';

export const aiProjectsRaw: LocalizedProjectText[] = [
  {
    id: 'ai-1',
    category: 'AI Developer',
    title: 'Content GenerAItor',
    featured: true,
    featuredOrder: 4,
    highlightTag: {
      en: 'Full-Stack RAG · Hybrid Local/Cloud Inference',
      es: 'RAG Full-Stack · Inferencia Híbrida Local/Nube',
    },
    technologies: ['Python', 'FastAPI', 'React', 'TypeScript', 'TailwindCSS', 'LangChain', 'ChromaDB', 'Ollama', 'Gemini', 'Unsplash API', 'Docker', 'docker-compose', 'Git', 'Github'],
    repoUrl: 'https://github.com/Omarlsant/p-XI-llm-content-generator',
    type: 'Individual',
    description: {
      en: 'Full-stack AI platform for creative content generation and document-based factual research with RAG.',
      es: 'Plataforma IA Full Stack para generación creativa de contenidos e investigación documental fáctica con RAG.',
    },
    detailedDescription: {
      en: 'A full-stack platform (React + TypeScript + TailwindCSS / FastAPI) designed for creative content generation with factual research capabilities over custom documents. Features a complete RAG pipeline: document indexing and semantic search with ChromaDB, orchestrated with LangChain, integrating local models (Ollama) and cloud models (Gemini Flash). Unsplash API integration enriches generated content with contextual images. All services are containerized with Docker.',
      es: 'Plataforma Full Stack (React + TypeScript + TailwindCSS / FastAPI) diseñada para la generación creativa de contenidos con capacidades de investigación fáctica sobre documentos personalizados. Implementa un pipeline RAG completo: indexación y búsqueda semántica con ChromaDB orquestada con LangChain, integrando modelos locales (Ollama) y en la nube (Gemini Flash). Contenedorizada completamente con Docker.',
    },
    caseStudy: {
      en: {
        problem: 'Generic LLMs hallucinate when queried about proprietary technical documentation, requiring a reliable way to ground responses directly on uploaded reference documents.',
        architecturalDecision: 'Chose FastAPI for asynchronous Python execution with high throughput. Orchestrated ChromaDB and LangChain to power a dense vector retrieval pipeline, containerized with Docker Compose to decouple local (Ollama) and cloud (Gemini) inference environments.',
        technicalChallenge: 'Optimizing recursive text chunking and overlap ratios to retain semantic continuity without causing token context overflow.',
        metricsOrLearnings: 'Demonstrated semantic vector retrieval over technical documents, grounding responses on source documents to effectively mitigate hallucinations.',
      },
      es: {
        problem: 'Los LLMs genéricos sufren de alucinaciones al responder sobre documentación técnica específica, requiriendo un sistema que fundamente las respuestas directamente sobre documentos propios.',
        architecturalDecision: 'Se seleccionó FastAPI por su arquitectura asíncrona en Python. ChromaDB y LangChain orquestan el pipeline RAG de búsqueda vectorial densa, desacoplado mediante Docker Compose para inferencia local (Ollama) o remota (Gemini).',
        technicalChallenge: 'Optimizar las estrategias de chunking recursivo y solapamiento para preservar continuidad semántica sin desbordar el límite de tokens.',
        metricsOrLearnings: 'Búsqueda semántica vectorial sobre documentación técnica, fundamentando las respuestas en fuentes de referencia para mitigar alucinaciones del modelo.',
      },
    },
  },
  {
    id: 'ai-2',
    category: 'AI Developer',
    title: 'Keep in Shape',
    technologies: ['Python', 'Dash', 'Flask', 'Supabase', 'Docker', 'docker-compose', 'Jupyter Notebook', 'Pandas', 'Scikit-learn', 'Git', 'Github'],
    repoUrl: 'https://github.com/fergarcat/multiclass_prediction_obesity_risk',
    type: 'Group',
    description: {
      en: 'Predicting the BMI and type of obesity using machine learning.',
      es: 'Predicción de IMC y tipología de riesgo de obesidad utilizando Machine Learning.',
    },
    detailedDescription: {
      en: 'This project focuses on predicting Body Mass Index (BMI) and obesity risk classification using machine learning techniques. Built with Dash and Flask, allowing users to input physical characteristics and receive predictions. Data is stored in Supabase and the model is trained with Scikit-learn, containerized with Docker.',
      es: 'Proyecto enfocado en predecir el Índice de Masa Corporal (IMC) y clasificar el tipo de riesgo de obesidad mediante técnicas de Machine Learning. Desarrollado con Dash y Flask, con persistencia en Supabase, entrenamiento con Scikit-learn y contenedorización en Docker.',
    },
    caseStudy: {
      en: {
        problem: 'Clinical obesity diagnosis involves complex multi-class boundaries where standard threshold rules fail to capture non-linear combinations of demographic, metabolic, and lifestyle habits.',
        architecturalDecision: 'Employed ensemble decision trees (Random Forest & Gradient Boosting) in Scikit-learn rather than opaque deep neural networks for superior interpretability on tabular clinical data, deployed via a lightweight Flask web interface.',
        technicalChallenge: 'Resolving severe class imbalance across distinct obesity stages while preventing data leakage during target encoding and feature preprocessing.',
        metricsOrLearnings: 'Trained and validated multi-class classification pipeline with robust stratified k-fold cross-validation and reproducible Docker orchestration.',
      },
      es: {
        problem: 'El diagnóstico de riesgo de obesidad presenta fronteras multiclase complejas donde las reglas estáticas no capturan la interacción no lineal de factores metabólicos y de estilo de vida.',
        architecturalDecision: 'Se emplearon modelos ensemble (Random Forest y Gradient Boosting) en Scikit-learn sobre redes neuronales complejas por su alta interpretabilidad en datos tabulares clínicos, expuestos mediante una interfaz web ágil en Flask.',
        technicalChallenge: 'Resolver el marcado desbalanceo de clases entre distintos niveles de obesidad evitando la fuga de datos (data leakage) durante el preprocesamiento y target encoding.',
        metricsOrLearnings: 'Entrenamiento y evaluación del pipeline de clasificación multiclase validado mediante k-fold estratificado y despliegue reproducible en contenedores Docker.',
      },
    },
  },
  {
    id: 'ai-3',
    category: 'AI Developer',
    title: 'Flight Satisfaction Prediction',
    technologies: ['Python', 'Flask', 'MySQL', 'Docker', 'docker-compose', 'Jupyter Notebook', 'Pandas', 'Scikit-learn', 'HTML', 'CSS', 'Git', 'Github'],
    repoUrl: 'https://github.com/Bootcamp-IA-P4/flight-feel-analyzer',
    type: 'Group',
    description: {
      en: 'Predicting flight satisfaction using machine learning (Kaggle dataset).',
      es: 'Predicción de satisfacción de pasajeros aéreos mediante Machine Learning (dataset de Kaggle).',
    },
    detailedDescription: {
      en: 'Machine learning project predicting flight passenger satisfaction. Involves preprocessing, feature engineering, model training and evaluation. A Flask web application allows users to test flight scenarios with predictions saved in MySQL.',
      es: 'Proyecto de Machine Learning para predecir la satisfacción de pasajeros en vuelos. Incluye preprocesamiento de datos, selección de características, entrenamiento y evaluación de modelos. Dispone de una app Flask conectada a MySQL.',
    },
    caseStudy: {
      en: {
        problem: 'Airlines need to accurately isolate the most impactful operational and service levers causing customer dissatisfaction across flight records.',
        architecturalDecision: 'Constructed an end-to-end ML pipeline with Scikit-learn serialized via Joblib, served through a Flask REST backend connected to MySQL for storing historical simulation logs.',
        technicalChallenge: 'Managing multicollinearity across survey features and handling missing values in flight delay variables without biasing customer satisfaction distributions.',
        metricsOrLearnings: 'Identified critical service factors, demonstrating quantitatively that inflight wifi and seat comfort impact customer satisfaction more significantly than moderate flight delays.',
      },
      es: {
        problem: 'Las aerolíneas necesitan aislar con precisión los factores operativos con mayor impacto en la insatisfacción de los pasajeros sobre registros de vuelos.',
        architecturalDecision: 'Construcción de un pipeline ML con Scikit-learn serializado con Joblib, servido mediante backend REST en Flask con MySQL para registrar simulaciones analíticas.',
        technicalChallenge: 'Controlar la multicolinealidad entre variables de encuestas y tratar valores nulos en retrasos de vuelo sin sesgar la distribución de satisfacción.',
        metricsOrLearnings: 'Identificación de factores críticos de servicio, demostrando analíticamente que la calidad del WiFi a bordo y la comodidad del asiento influyen más en la satisfacción que retrasos operacionales moderados.',
      },
    },
  },
  {
    id: 'ai-4',
    category: 'AI Developer',
    title: 'Housing Price Prediction',
    technologies: ['Python', 'Flask', 'MySQL', 'Docker', 'docker-compose', 'Jupyter Notebook', 'Pandas', 'Scikit-learn', 'HTML', 'CSS', 'Git', 'Github'],
    repoUrl: 'https://github.com/Bootcamp-IA-P4/e1_regression',
    type: 'Group',
    description: {
      en: 'RESTful API and simple UI with Flask to predict housing values (California Housing dataset).',
      es: 'API REST e interfaz interactiva con Flask para predecir valores inmobiliarios (dataset California Housing).',
    },
    detailedDescription: {
      en: 'Implements a RESTful API built with Flask and a web interface to predict median housing values using a Scikit-learn regression model trained on California Housing data, with inputs and predictions persisted in MySQL.',
      es: 'Implementa una API REST con Flask e interfaz web para predecir el valor mediano de viviendas mediante un modelo de regresión Scikit-learn entrenado sobre California Housing, guardando consultas en MySQL.',
    },
  },
  {
    id: 'ai-9',
    category: 'AI Developer',
    title: 'Digital Taximeter (Python)',
    technologies: ['Python', 'Javascript', 'React Vite', 'Tkinter', 'Unittest', 'Git', 'Docker', 'Docker-compose', 'Documentation'],
    repoUrl: 'https://github.com/Omarlsant/app-taximetro',
    type: 'Individual',
    description: {
      en: 'Digital taximeter application with Tkinter and Docker.',
      es: 'Aplicación de taxímetro digital con Tkinter y Docker.',
    },
    detailedDescription: {
      en: 'Digital taximeter simulation app developed with Python and Tkinter for distance/time fare calculations. Includes unit tests, documentation, and Docker containerization.',
      es: 'Simulador de taxímetro digital en Python y Tkinter para cálculo de tarifas según distancia y tiempo transcurrido. Incluye pruebas unitarias con Unittest y despliegue contenedorizado.',
    },
  },
];
