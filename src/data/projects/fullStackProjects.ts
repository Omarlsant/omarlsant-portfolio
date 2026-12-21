import { LocalizedProjectText } from './types';

export const fullStackProjectsRaw: LocalizedProjectText[] = [
  {
    id: 'fs-1',
    category: 'fullstack',
    title: 'Omarlsant Portfolio',
    technologies: ['React 19', 'TypeScript', 'Vite 6', 'Tailwind CSS', 'i18next', 'GitHub Actions'],
    repoUrl: 'https://github.com/Omarlsant/omarlsant-portfolio',
    type: 'Individual',
    description: {
      en: 'Bilingual React 19 + TypeScript portfolio on GitHub Pages with clean SPA routing, modular architecture, ESLint 200-line governance, and a module featured in XERJ Corpus Hub.',
      es: 'Portfolio bilingüe en React 19 y TypeScript desplegado en GitHub Pages con enrutamiento SPA limpio, arquitectura modular, regla ESLint de 200 líneas y un módulo seleccionado en XERJ Corpus Hub.',
    },
    detailedDescription: {
      en: 'Web portfolio in React 19, TypeScript, Vite 6, and Tailwind CSS. Features strict ES/EN i18next parity, clean BrowserRouter SPA routing on GitHub Pages via 404 sessionStorage redirect, automated CI/CD, and a TypeScript module (~250 lines across 4 files) selected for the public XERJ Corpus Hub.',
      es: 'Portfolio web en React 19, TypeScript, Vite 6 y Tailwind CSS. Incluye paridad estricta ES/EN en i18next, enrutamiento BrowserRouter limpio en GitHub Pages vía 404 y sessionStorage, CI/CD automatizado y un módulo TypeScript (~250 líneas en 4 archivos) seleccionado para el Corpus Hub público de XERJ.',
    },
    caseStudy: {
      en: {
        problem: 'Host a fast, accessible, bilingual portfolio on static GitHub Pages without hash URLs, exposed keys, or monolithic files.',
        architecturalDecision: 'Modular domain structure enforced by ESLint max-lines (<= 200), pure leaf vendor chunks in Vite, strict typed i18next keys, and GitHub Actions CI/CD.',
        technicalChallenge: 'Avoiding circular Rollup chunk dependencies with React while keeping bundle chunks lightweight and routes cleanly lazy-loaded.',
        metricsOrLearnings: 'Zero client secrets, clean SPA URLs, fast WebP assets, and public open-source selection in XERJ Corpus Hub.',
      },
      es: {
        problem: 'Desplegar un portfolio rápido, accesible y bilingüe en GitHub Pages sin URLs con hash, sin secretos en cliente ni archivos monolíticos.',
        architecturalDecision: 'Arquitectura modular por dominio con ESLint max-lines (<= 200), separación de chunks hoja en Vite, tipado estricto en i18next y CI/CD en GitHub Actions.',
        technicalChallenge: 'Evitar ciclos de dependencias entre chunks de Rollup y React manteniendo un bundle ligero y rutas con carga diferida.',
        metricsOrLearnings: 'Cero secretos en cliente, enrutamiento SPA limpio, assets WebP optimizados y módulo seleccionado en XERJ Corpus Hub.',
      },
    },
  },
];
