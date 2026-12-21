import lakehouseMonitorImg from '../../assets/images/novabank/lakehouse-monitor.webp';
import xrayShapImg from '../../assets/images/novabank/xray-shap.webp';
import testsAndBuildImg from '../../assets/images/novabank/tests-and-build.webp';
import { LocalizedProjectText } from './types';

export const lakehouseProjectsRaw: LocalizedProjectText[] = [
  {
    id: 'de-1',
    category: 'data',
    title: 'NovaBank FCP Lakehouse',
    featured: true,
    featuredOrder: 1,
    isPrivateRepo: true,
    type: 'Individual',
    highlightTag: {
      en: 'Medallion Lakehouse | Streaming & Explainable ML (Synthetic Data)',
      es: 'Lakehouse Medallion | Streaming y ML Explicable (Datos sintéticos)',
    },
    screenshots: [
      {
        src: lakehouseMonitorImg,
        alt: {
          en: 'NovaBank Medallion Lakehouse monitor showing Bronze, Silver, Pandera quarantine, Gold, and MLflow run',
          es: 'Monitor Medallion de NovaBank con capas Bronze, Silver, Cuarentena Pandera, Gold y ejecución MLflow',
        },
        caption: {
          en: 'Medallion monitor (Bronze, Silver, Pandera quarantine, and Gold) and MLflow run over synthetic data.',
          es: 'Monitor Medallion (Bronze, Silver, Cuarentena Pandera y Gold) y ejecución MLflow sobre datos sintéticos.',
        },
      },
      {
        src: xrayShapImg,
        alt: {
          en: 'NovaBank FCP X-Ray inspector displaying real-time Redpanda alerts and SHAP explainability bars',
          es: 'Inspector Rayos X FCP de NovaBank con alertas en tiempo real de Redpanda y barras de explicabilidad SHAP',
        },
        caption: {
          en: 'FCP X-Ray inspector: real-time Redpanda alerts with human-readable SHAP factors on synthetic profiles.',
          es: 'Inspector Rayos X FCP: alertas en tiempo real (Redpanda) con factores SHAP legibles sobre perfiles sintéticos.',
        },
      },
      {
        src: testsAndBuildImg,
        alt: {
          en: 'NovaBank terminal showing 33 passing pytest tests, frontend Vite build, and ruff lint checks',
          es: 'Terminal de NovaBank con 33 pruebas pytest en verde, compilación Vite y chequeo ruff',
        },
        caption: {
          en: 'Automated quality suite: 33 pytest checks, frontend production build, and ruff static analysis passing.',
          es: 'Suite de calidad automatizada: 33 pruebas en pytest, build de frontend y análisis estático con ruff en verde.',
        },
      },
    ],
    technologies: [
      'Python 3.12',
      'PySpark',
      'Delta Lake',
      'Pandera',
      'Redpanda (Kafka)',
      'DuckDB',
      'PostgreSQL 16',
      'Scikit-Learn',
      'SHAP',
      'MLflow',
      'FastAPI',
      'WebSockets',
      'Power BI',
      'Azure ADLS Gen2',
      'React',
      'TypeScript',
      'Docker Compose',
      'GitHub Actions',
      'pytest',
    ],
    description: {
      en: 'End-to-end FCP/AML Data Lakehouse on synthetic data (~500,000 transactions): PySpark + Delta Lake Medallion, Pandera quarantine, Redpanda streaming, DuckDB SQL, explainable ML (SHAP), and 33 automated tests.',
      es: 'Data Lakehouse FCP/AML sobre datos sintéticos (~500.000 transacciones): arquitectura Medallion en PySpark y Delta Lake, cuarentena con Pandera, streaming en Redpanda, DuckDB, ML explicable (SHAP) y 33 pruebas automatizadas.',
    },
    detailedDescription: {
      en: 'Financial crime prevention (FCP/AML) platform built on synthetic data (~500,000 transactions with controlled defect injection) without opaque models. An OLTP PostgreSQL 16 schema feeds a PySpark + Delta Lake Medallion architecture (Bronze partitioned by tx_date, Silver with Window Function deduplication and Pandera quarantine reconciliation, Gold with 5 deterministic FCP rules, Isolation Forest, TreeSHAP top-3 explanations, and MLflow). Includes Redpanda Structured Streaming, FastAPI REST/WebSocket telemetry, read-only DuckDB ACID snapshots, Power BI Parquet export, configurable Azure ADLS Gen2 (abfss://) storage, and 33 pytest checks in GitHub Actions.',
      es: 'Plataforma de prevención de delitos financieros (FCP/AML) sobre datos sintéticos (~500.000 transacciones con inyección controlada de defectos) sin cajas negras. Un esquema OLTP ACID en PostgreSQL 16 alimenta una arquitectura Medallion en PySpark y Delta Lake (Bronze particionado por tx_date, Silver con deduplicación por Window Functions y cuarentena auditable en Pandera, y Gold con 5 reglas FCP deterministas, Isolation Forest, explicabilidad TreeSHAP top-3 y MLflow). Integra Redpanda Structured Streaming, API REST/WebSocket en FastAPI, consultas DuckDB de solo lectura, exportador para Power BI, almacenamiento configurable en Azure ADLS Gen2 (abfss://) y 33 pruebas automatizadas en pytest con CI en GitHub Actions.',
    },
    caseStudy: {
      en: {
        problem: 'Unifying multi-channel financial transactions containing schema defects with KYC profiles for AML/fraud detection while keeping every decision auditable and explainable.',
        architecturalDecision: 'Built a Template Method Medallion Lakehouse on PySpark and Delta Lake with Pandera (lazy=True) quarantine isolation, paired with Redpanda Structured Streaming, read-only DuckDB queries over active _delta_log snapshots, and configurable Azure ADLS Gen2 paths.',
        technicalChallenge: 'Preventing Time Travel duplicate reads in DuckDB and Power BI while guaranteeing exact reconciliation (Bronze == Silver + Quarantine + Duplicates) with native PySpark Window Functions instead of slow Python UDFs.',
        metricsOrLearnings: 'Verified end-to-end on ~500,000 synthetic transactions covering 5 FCP rules + ML-01 + top-3 SHAP explanations, backed by 33 pytest checks (unit, PySpark, API/WebSocket, Power BI export, Azure abfss:// parameterization, and AST code-standard checks) plus CI.',
      },
      es: {
        problem: 'Unificar operaciones financieras multicanal con incidencias de calidad y perfiles KYC para detección AML y fraude, manteniendo cada decisión auditable y explicable.',
        architecturalDecision: 'Arquitectura Medallion (patrón Template Method) sobre PySpark y Delta Lake con aislamiento de defectos en Pandera (lazy=True), combinada con Redpanda Structured Streaming, consultas DuckDB sobre instantáneas ACID del _delta_log y rutas configurables en Azure ADLS Gen2.',
        technicalChallenge: 'Evitar lecturas duplicadas por Time Travel en DuckDB y Power BI, garantizando reconciliación exacta (Bronze == Silver + Cuarentena + Duplicados) con Window Functions nativas en PySpark sin UDFs.',
        metricsOrLearnings: 'Verificado de extremo a extremo sobre ~500.000 transacciones sintéticas con 5 reglas FCP + ML-01 + top-3 factores SHAP, respaldado por 33 pruebas en pytest (unitarias, PySpark, API/WebSocket, Power BI, Azure abfss:// y auditoría AST) y CI en GitHub Actions.',
      },
    },
  },
];
