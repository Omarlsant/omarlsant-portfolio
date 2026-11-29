import { LocalizedProjectText } from './types';

export const streamingAndGenAiProjectsRaw: LocalizedProjectText[] = [
  {
    id: 'de-2',
    category: 'Data Engineer',
    title: 'SentinelPay',
    featured: true,
    featuredOrder: 2,
    isPrivateRepo: true,
    type: 'Individual',
    highlightTag: {
      en: 'Hybrid Batch + Streaming · SLA < 50 ms',
      es: 'Híbrido Batch + Streaming · SLA < 50 ms',
    },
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
      en: 'Hybrid financial authorization and real-time fraud detection engine combining offline Python Batch profiles, in-memory Java 21 sliding windows, and ACID MySQL transactions verified under 50 ms in local benchmarks.',
      es: 'Motor híbrido de autorización financiera y detección de fraude en tiempo real que combina perfiles Batch en Python, ventanas deslizantes en RAM con Java 21 y control ACID en MySQL por debajo de 50 ms en benchmarks locales.',
    },
    detailedDescription: {
      en: 'High-throughput authorization and fraud engine built under Zero Black Boxes principles (target SLA < 50 ms). Eliminates live SQL aggregation bottlenecks by combining a Python 3.12 Batch Data Engine (bulk ingestion of 883,852 historical records in 8.80 s and idempotent AVG/STDDEV_POP profile updates in ~182-201 ms) with a Java 21 / Spring Boot transactional core featuring 30 s concurrent RAM sliding windows, Strategy fraud rules (Velocity, Z-Score with Cold Start handling, Currency Change), BigDecimal FX conversion, pessimistic locking (SELECT ... FOR UPDATE), idempotency keys, PBKDF2/RBAC auth, WebSocket micro-batching telemetry, and a React/TypeScript X-Ray observability dashboard.',
      es: 'Plataforma híbrida de ingeniería de datos y autorización financiera bajo el principio Zero Black Boxes (objetivo SLA < 50 ms). Resuelve la degradación de latencia de las agregaciones SQL en vivo combinando un Data Engine Batch en Python 3.12 (ingesta masiva de 883.852 registros en 8,80 s y actualización estadística idempotente AVG/STDDEV_POP en ~182-201 ms) con un núcleo transaccional en Java 21 / Spring Boot: ventana deslizante en RAM de 30 s, reglas Strategy (Velocity, Z-Score con manejo de Cold Start, cambio de divisa), conversión FX con BigDecimal, bloqueo pesimista ACID (SELECT ... FOR UPDATE), idempotencia, autenticación PBKDF2/RBAC, telemetría WebSocket y panel de observabilidad Rayos X en React/TypeScript.',
    },
    caseStudy: {
      en: {
        problem: 'Running statistical SQL aggregations live during payment authorization causes severe latency spikes (~386-425 ms), breaking sub-50 ms real-time SLA targets.',
        architecturalDecision: 'Split analytical state into an offline idempotent Python Batch profiler (MySQL 8.4 InnoDB) paired with a Java 21 in-memory 30 s sliding window (ConcurrentHashMap + ReentrantLock) and ACID pessimistic locking.',
        technicalChallenge: 'Preventing race conditions and double spending under concurrent debits while keeping authentication, Z-Score checks, and WebSocket observability telemetry deterministic and auditable.',
        metricsOrLearnings: 'Local benchmarks at concurrency 16: hybrid mode achieved p50 = 14.44 ms, p95 = 30.90 ms, p99 = 31.82 ms (396.64 TPS) vs. naive_sql p95 = 424.89 ms (38.31 TPS); 1,000 mixed concurrent requests finished in 1.77 s (563.50 TPS, 0 HTTP errors); ACID collision test confirmed exact 0.00 EUR balance. Tests passing: 11/11 pytest and 23/23 JUnit.',
      },
      es: {
        problem: 'Ejecutar agregaciones estadísticas SQL en vivo durante una autorización dispara la latencia (~386-425 ms) y rompe el objetivo de SLA en tiempo real por debajo de 50 ms.',
        architecturalDecision: 'Separación entre pre-cálculo analítico Batch idempotente en Python (MySQL 8.4 InnoDB) y estado temporal en RAM de 30 s en Java 21 (ConcurrentHashMap + ReentrantLock) con bloqueo pesimista ACID.',
        technicalChallenge: 'Evitar condiciones de carrera y doble gasto bajo débitos concurrentes manteniendo deterministas la autenticación, el cálculo Z-Score (incluyendo Cold Start) y la telemetría WebSocket.',
        metricsOrLearnings: 'Benchmarks locales con concurrencia 16: modo hybrid obtuvo p50 = 14,44 ms, p95 = 30,90 ms, p99 = 31,82 ms (396,64 TPS) frente a naive_sql p95 = 424,89 ms (38,31 TPS); carga mixta de 1.000 peticiones en 1,77 s (563,50 TPS, 0 errores HTTP); colisión ACID verificada con saldo exacto 0,00 EUR. Suites en verde: 11/11 pytest y 23/23 JUnit.',
      },
    },
  },
  {
    id: 'de-3',
    category: 'AI Developer',
    title: 'Hogar Kit (Hackathon Devoteam & Google)',
    featured: true,
    featuredOrder: 3,
    isPrivateRepo: true,
    type: 'Group',
    highlightTag: {
      en: '1st Place · Devoteam & Google Madrid',
      es: '1.er Puesto · Devoteam & Google Madrid',
    },
    technologies: [
      'Python 3.12',
      'Django 5.2',
      'Google GenAI SDK',
      'Gemini / Vertex AI',
      'React 19',
      'React Router 7',
      'Vite 7',
      'Gunicorn',
      'WhiteNoise',
      'Docker',
      'Cloud Logging JSON',
    ],
    description: {
      en: '1st-place hackathon e-commerce platform with a Gemini/Vertex AI assistant hardened against prompt injection, server-side checkout validation, cross-sell recommendations, and structured Cloud Logging telemetry.',
      es: 'Plataforma e-commerce ganadora de hackathon con asistente Gemini/Vertex AI protegido contra inyección de prompts, validación server-side de pedidos, recomendaciones de venta cruzada y telemetría JSON para Cloud Logging.',
    },
    detailedDescription: {
      en: 'Built from scratch during the Devoteam & Google Madrid Hackathon (1st of 6 teams, 100% technical milestones completed) for autonomous AI-agent shopping over a 53-SKU furniture catalog. Features a stateless Django 5.2 backend caching structured JSON/CSV/Markdown data in memory, a Gemini/Vertex AI assistant with closed-context system instructions, regex anti-prompt-injection filters, output sanitization, and deterministic local fallback, plus server-side order pricing/shipping validation, security headers middleware (HSTS, CSP, HttpOnly/Secure cookies), structured JSON event telemetry (/api/evento), and multi-stage Docker packaging.',
      es: 'Desarrollada desde cero en el Hackathon de Devoteam y Google Madrid (1.er puesto de 6 equipos, 100 % de hitos técnicos completados) para compras asistidas y autónomas sobre un catálogo de 53 SKUs. Incluye backend Django 5.2 sin BD relacional con caché en memoria (JSON/CSV/Markdown), asistente Gemini/Vertex AI con contexto cerrado, filtros regex anti inyección de prompts, saneamiento de salida y respaldo determinista local, validación server-side de carrito y envíos, cabeceras de seguridad (HSTS, CSP, cookies HttpOnly/Secure), telemetría estructurada (/api/evento) orientada a Cloud Logging y contenedor Docker multi-stage.',
    },
    caseStudy: {
      en: {
        problem: 'Deliver a secure, reliable e-commerce experience with an embedded LLM shopping assistant ready for autonomous agent interactions without hallucinations, prompt injection, or client-side price tampering.',
        architecturalDecision: 'Combined a lightweight in-memory Django 5.2 + WhiteNoise + Gunicorn backend with Google GenAI SDK (Gemini/Vertex AI), strict server-side pricing recalculation, and structured JSON telemetry prepared for Google Cloud Run and Cloud Logging.',
        technicalChallenge: 'Preventing prompt injection and off-topic leakage while enforcing deterministic output limits (max 1,400 chars, 4 prices) and seamless local fallback when external LLM latency or errors occur.',
        metricsOrLearnings: '1st place out of 6 teams at the Devoteam & Google Madrid Hackathon (Nov 2026) with 100% of milestones delivered and 8 automated Django TestCase checks covering security headers, prompt-injection defense, pricing rules, and event telemetry.',
      },
      es: {
        problem: 'Entregar un e-commerce seguro y fiable con asistente LLM integrado preparado para interacciones de agentes autónomos sin alucinaciones, inyección de prompts ni manipulación de precios en cliente.',
        architecturalDecision: 'Backend ligero en memoria con Django 5.2, WhiteNoise y Gunicorn junto a Google GenAI SDK (Gemini/Vertex AI), recálculo estricto de pedidos en servidor y telemetría JSON lista para Google Cloud Run y Cloud Logging.',
        technicalChallenge: 'Bloquear intentos de prompt injection y desviaciones fuera de dominio aplicando límites estrictos de salida (máx. 1.400 caracteres y 4 precios) y un motor de respaldo determinista ante indisponibilidad del LLM.',
        metricsOrLearnings: '1.er puesto de 6 equipos en el Hackathon de Devoteam y Google Madrid (noviembre 2026) con 100 % de hitos completados y 8 pruebas automatizadas en Django TestCase validando cabeceras de seguridad, defensa contra prompt injection, reglas de pedido y telemetría.',
      },
    },
  },
];
