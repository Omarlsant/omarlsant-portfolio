import catalogAssistantImg from '../../assets/images/hogar-kit/catalog-assistant.webp';
import cartCrossSellImg from '../../assets/images/hogar-kit/cart-cross-sell.webp';
import { LocalizedProjectText } from './types';

export const hogarKitProjectRaw: LocalizedProjectText = {
  id: 'de-3',
  category: 'ai',
  title: 'Hogar Kit',
  featured: true,
  featuredOrder: 3,
  isPrivateRepo: true,
  type: 'Group',
  highlightTag: {
    en: 'Team Project | 1st Place Devoteam & Google Madrid Hackathon (1st/6)',
    es: 'Proyecto en equipo | 1.er Puesto Hackathon Devoteam y Google Madrid (1.º/6)',
  },
  screenshots: [
    {
      src: catalogAssistantImg,
      alt: {
        en: 'Hogar Kit filterable furniture catalog and Gemini / Vertex AI shopping assistant answering a customer query',
        es: 'Catálogo con filtros de Hogar Kit y asistente Gemini / Vertex AI respondiendo sobre productos y precios',
      },
      caption: {
        en: 'Filterable catalog and Gemini / Vertex AI assistant answering over real catalog items and prices (team project).',
        es: 'Catálogo con filtros y asistente Gemini / Vertex AI respondiendo sobre productos y precios del catálogo (proyecto en equipo).',
      },
    },
    {
      src: cartCrossSellImg,
      alt: {
        en: 'Hogar Kit shopping cart with threshold-based free shipping and assembly plus cross-sell recommendations',
        es: 'Carrito de Hogar Kit con envío y montaje gratis por umbral y recomendaciones de venta cruzada',
      },
      caption: {
        en: 'Server-validated cart (free shipping and assembly thresholds) with cross-sell suggestions (simulated checkout, team project).',
        es: 'Carrito con validación en servidor (envío y montaje gratis por umbral) y venta cruzada (pago simulado, proyecto en equipo).',
      },
    },
  ],
  technologies: [
    'Python 3.12',
    'Django 5.2',
    'Google GenAI SDK',
    'Gemini / Vertex AI',
    'Google Cloud Run',
    'Cloud Logging JSON',
    'React 19',
    'React Router 7',
    'Vite 7',
    'Gunicorn',
    'Docker',
  ],
  description: {
    en: 'Team project winning 1st place (1st/6, 100% milestones) at the Devoteam & Google Madrid Hackathon: Django + React store on Google Cloud Run with a hardened Gemini / Vertex AI assistant and 8 automated tests.',
    es: 'Proyecto en equipo ganador (1.º/6, 100 % de hitos) del Hackathon Devoteam y Google Madrid: tienda en Django y React desplegada en Google Cloud Run con asistente Gemini / Vertex AI protegido y 8 pruebas automatizadas.',
  },
  detailedDescription: {
    en: 'Team project created for autonomous AI-agent shopping over a 53-SKU furniture catalog (1st of 6 teams, 100% technical milestones completed). Features a stateless Django 5.2 backend caching JSON/CSV/Markdown data in memory, a Gemini / Vertex AI assistant with closed-context instructions, regex prompt-injection filters, output sanitization, and deterministic local fallback, plus server-side cart/order validation, security headers middleware (HSTS, CSP, HttpOnly/Secure cookies), structured JSON telemetry for Cloud Logging, and multi-stage Docker deployment on Google Cloud Run.',
    es: 'Proyecto en equipo creado para compras por agentes de IA sobre un catálogo de 53 SKUs (1.º de 6 equipos, 100 % de hitos técnicos completados). Incluye backend Django 5.2 sin base de datos relacional con caché en memoria (JSON/CSV/Markdown), asistente Gemini / Vertex AI con contexto cerrado, filtros regex contra inyección de prompts, saneamiento de salida y respaldo determinista local, validación server-side de pedidos, cabeceras de seguridad (HSTS, CSP, cookies HttpOnly/Secure), telemetría JSON para Cloud Logging y despliegue Docker multi-stage en Google Cloud Run.',
  },
  caseStudy: {
    en: {
      problem: 'Deliver a secure e-commerce platform with an embedded LLM assistant ready for autonomous agent interactions without hallucinations, prompt injection, or client-side price tampering.',
      architecturalDecision: 'Combined an in-memory Django 5.2 + WhiteNoise + Gunicorn backend with Google GenAI SDK (Gemini / Vertex AI), strict server-side pricing recalculation, and structured JSON telemetry deployed on Google Cloud Run.',
      technicalChallenge: 'Blocking prompt-injection attempts and off-topic replies while enforcing strict output bounds (max 1,400 chars, 4 prices) and a deterministic local fallback.',
      metricsOrLearnings: 'Team project: 1st place out of 6 teams at the Devoteam & Google Madrid Hackathon (Nov 2026, 100% milestones) backed by 8 Django TestCase checks covering security headers, prompt-injection defense, order pricing rules, and event telemetry.',
    },
    es: {
      problem: 'Entregar un e-commerce seguro con asistente LLM integrado preparado para interacciones de agentes autónomos sin alucinaciones, inyección de prompts ni manipulación de precios en cliente.',
      architecturalDecision: 'Backend ligero en memoria con Django 5.2, WhiteNoise y Gunicorn junto a Google GenAI SDK (Gemini / Vertex AI), recálculo estricto de pedidos en servidor y telemetría JSON desplegada en Google Cloud Run.',
      technicalChallenge: 'Bloquear intentos de inyección de prompts y respuestas fuera de dominio aplicando límites estrictos de salida (máx. 1.400 caracteres y 4 precios) y un respaldo determinista local.',
      metricsOrLearnings: 'Proyecto en equipo: 1.er puesto de 6 equipos en el Hackathon Devoteam y Google Madrid (nov. 2026, 100 % de hitos) con 8 pruebas en Django TestCase validando cabeceras de seguridad, defensa contra prompt injection, reglas de pedido y telemetría.',
    },
  },
};
