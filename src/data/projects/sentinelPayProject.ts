import liveFeedImg from '../../assets/images/sentinel-pay/live-feed.webp';
import latencyObservabilityImg from '../../assets/images/sentinel-pay/latency-observability.webp';
import jobsBenchmarkImg from '../../assets/images/sentinel-pay/jobs-benchmark.webp';
import testsSuiteImg from '../../assets/images/sentinel-pay/tests-suite.webp';
import { LocalizedProjectText } from './types';

export const sentinelPayProjectRaw: LocalizedProjectText = {
  id: 'de-2',
  category: 'data',
  title: 'SentinelPay',
  featured: true,
  featuredOrder: 2,
  isPrivateRepo: true,
  type: 'Individual',
  highlightTag: {
    en: 'Hybrid Batch + Streaming | Local Benchmarks < 50 ms (Synthetic Data)',
    es: 'Híbrido Batch + Streaming | Benchmarks locales < 50 ms (Datos sintéticos)',
  },
  screenshots: [
    {
      src: liveFeedImg,
      alt: {
        en: 'SentinelPay live hybrid transaction feed with velocity and balance verdicts',
        es: 'Flujo transaccional en directo de SentinelPay con veredictos de velocidad y saldo en modo híbrido',
      },
      caption: {
        en: 'Live hybrid transaction feed displaying velocity and balance verdicts (synthetic data, local environment).',
        es: 'Flujo transaccional en directo en modo híbrido con veredictos de velocidad y saldo (datos sintéticos, entorno local).',
      },
    },
    {
      src: latencyObservabilityImg,
      alt: {
        en: 'SentinelPay latency observability panel showing p50, p95, and p99 under 50 ms SLA',
        es: 'Panel de observabilidad de latencias de SentinelPay con p50, p95 y p99 bajo SLA de 50 ms',
      },
      caption: {
        en: 'Session latency observability (p50, p95, p99 under 50 ms SLA) and verdict counts in local benchmarks.',
        es: 'Observabilidad de latencias (p50, p95 y p99 bajo SLA de 50 ms) y distribución de veredictos en benchmarks locales.',
      },
    },
    {
      src: jobsBenchmarkImg,
      alt: {
        en: 'SentinelPay Python jobs console and local mixed load benchmark output with 1,000 requests and 0 HTTP errors',
        es: 'Consola de jobs Python en SentinelPay y salida de benchmark mixto local con 1.000 peticiones y 0 errores HTTP',
      },
      caption: {
        en: 'Safe Python job runner and local mixed-load benchmark (1,000 concurrent synthetic transactions, 0 HTTP errors).',
        es: 'Consola de jobs Python y benchmark mixto local (1.000 transacciones sintéticas concurrentes, 0 errores HTTP).',
      },
    },
    {
      src: testsSuiteImg,
      alt: {
        en: 'SentinelPay terminal showing 11 passing pytest tests, frontend build, and 23 passing Maven JUnit tests',
        es: 'Terminal de SentinelPay con 11 pruebas pytest, compilación frontend y 23 pruebas Maven JUnit en verde',
      },
      caption: {
        en: 'Automated test suites passing: 11/11 pytest (Python), frontend build, and 23/23 JUnit (Java 21).',
        es: 'Suites automatizadas en verde: 11/11 en pytest (Python), build frontend y 23/23 en Maven/JUnit (Java 21).',
      },
    },
  ],
  technologies: [
    'Python 3.12',
    'MySQL 8.4 (InnoDB)',
    'Java 21',
    'Spring Boot 3.4',
    'HikariCP',
    'JdbcTemplate',
    'WebSockets',
    'React 18',
    'TypeScript',
    'Vite',
    'Tailwind CSS',
    'Docker Compose',
    'pytest',
    'JUnit / Maven',
  ],
  description: {
    en: 'Hybrid payment authorization and fraud engine on synthetic data (~884,000 records in ~9 s): Python Batch profiles + Java 21 ACID core reaching ~400 tx/s and ~31 ms p99 in local benchmarks (34 tests).',
    es: 'Motor híbrido de autorización de pagos y fraude sobre datos sintéticos (~884.000 registros en ~9 s): perfiles Batch en Python y núcleo ACID en Java 21 con ~400 pagos/s y ~31 ms p99 en benchmarks locales (34 tests).',
  },
  detailedDescription: {
    en: 'Hybrid data engineering and financial authorization engine tested on synthetic data under a 50 ms SLA target. Avoids live SQL aggregation spikes by pairing a Python 3.12 Batch Data Engine (bulk ingestion of ~884,000 records in ~9 s and idempotent AVG/STDDEV_POP profile updates) with a Java 21 / Spring Boot transactional core: 30 s concurrent RAM sliding windows, Strategy fraud rules (Velocity, Z-Score with Cold Start handling, Currency Change), BigDecimal FX conversion, pessimistic locking (SELECT ... FOR UPDATE), idempotency keys, PBKDF2/RBAC auth, WebSocket telemetry, and a React/TypeScript X-Ray observability dashboard.',
    es: 'Motor híbrido de ingeniería de datos y autorización financiera validado sobre datos sintéticos bajo un SLA objetivo de 50 ms. Evita cuellos de botella de agregaciones SQL en vivo combinando un Data Engine Batch en Python 3.12 (ingesta masiva de ~884.000 registros en ~9 s y actualización idempotente de perfiles AVG/STDDEV_POP) con un núcleo transaccional en Java 21 y Spring Boot: ventana deslizante en RAM de 30 s, reglas Strategy (velocidad, Z-Score con manejo de Cold Start, cambio de divisa), conversión FX con BigDecimal, bloqueo pesimista ACID (SELECT ... FOR UPDATE), idempotencia, autenticación PBKDF2/RBAC, telemetría WebSocket y dashboard de observabilidad en React y TypeScript.',
  },
  caseStudy: {
    en: {
      problem: 'Running statistical SQL aggregations live during payment authorization spikes latency (~425 ms p99) and breaks sub-50 ms SLA goals.',
      architecturalDecision: 'Split analytical state into an offline idempotent Python Batch profiler (MySQL 8.4 InnoDB) paired with a Java 21 in-memory 30 s sliding window (ConcurrentHashMap + ReentrantLock) and ACID pessimistic locking.',
      technicalChallenge: 'Preventing race conditions and double spending under concurrent debits while keeping Z-Score checks, authentication, and WebSocket observability deterministic.',
      metricsOrLearnings: 'Local benchmarks on synthetic data (concurrency 16): hybrid mode improved throughput ~10x (~40 to ~400 payments/s) and cut p99 latency from ~425 ms to ~31 ms; ACID collision test confirmed exact 0.00 EUR balance. Automated tests: 11/11 pytest and 23/23 JUnit.',
    },
    es: {
      problem: 'Ejecutar agregaciones estadísticas SQL en vivo durante una autorización dispara la latencia (~425 ms p99) e impide cumplir un SLA inferior a 50 ms.',
      architecturalDecision: 'Separación entre pre-cálculo analítico Batch idempotente en Python (MySQL 8.4 InnoDB) y estado temporal en RAM de 30 s en Java 21 (ConcurrentHashMap y ReentrantLock) con bloqueo pesimista ACID.',
      technicalChallenge: 'Evitar condiciones de carrera y doble gasto bajo débitos simultáneos manteniendo deterministas el cálculo Z-Score, la autenticación y la telemetría WebSocket.',
      metricsOrLearnings: 'Benchmarks locales con datos sintéticos (concurrencia 16): el modo híbrido multiplicó x10 la capacidad (~40 a ~400 pagos/s) y redujo la latencia p99 de ~425 ms a ~31 ms; colisión ACID verificada con saldo exacto 0,00 EUR. Pruebas: 11/11 pytest y 23/23 JUnit.',
    },
  },
};
