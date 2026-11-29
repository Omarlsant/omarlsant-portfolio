import { LocalizedProjectText } from './types';

export const fullStackProjectsRaw: LocalizedProjectText[] = [
  {
    id: 'fs-1',
    category: 'Full Stack Developer',
    title: 'Omarlsant Portfolio - Front-end',
    technologies: ['React Js & Vite', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Git', 'Github'],
    repoUrl: 'https://github.com/Omarlsant/omarlsant-portfolio',
    type: 'Individual',
    description: {
      en: 'Personal portfolio website showcasing projects and skills.',
      es: 'Sitio web de portfolio profesional que expone proyectos y competencias técnicas.',
    },
    detailedDescription: {
      en: 'Personal developer portfolio built with React, Vite, TypeScript and Tailwind CSS, featuring full bilingual support (i18n), clean SPA client routing on GitHub Pages, and accessible responsive design.',
      es: 'Portfolio profesional de desarrollador construido con React, Vite, TypeScript y Tailwind CSS, con soporte bilingüe (i18n), enrutamiento SPA limpio en GitHub Pages y diseño responsivo accesible.',
    },
    caseStudy: {
      en: {
        problem: 'Presenting a software engineer portfolio on static hosting (GitHub Pages) without server runtimes, avoiding credential exposures and hash URLs while providing rich bilingual accessibility.',
        architecturalDecision: 'Adopted React 19 + Vite 6 for rapid compilation. Configured BrowserRouter with 404 sessionStorage redirect trick and full TypeScript i18next type-safety for zero runtime key typos.',
        technicalChallenge: 'Erradicating legacy frontend AI/Supabase API keys and re-engineering Swiper 3D coverflow navigation with exterior accessible 44px buttons without horizontal scroll.',
        metricsOrLearnings: 'Delivered clean client-side routing, strict TypeScript translations, zero client-side exposed secrets, and fully responsive accessibility.',
      },
      es: {
        problem: 'Desplegar un portfolio de ingeniería en hosting estático (GitHub Pages) sin backend, eliminando credenciales expuestas y URLs con hash (#) mientras se garantiza soporte bilingüe accesible.',
        architecturalDecision: 'Implementación con React 19 + Vite 6 para compilación ágil. Uso de BrowserRouter con truco de redirección 404 en sessionStorage y tipado estricto con i18next.',
        technicalChallenge: 'Erradicar claves privadas de IA/Supabase en el cliente y rediseñar las flechas de navegación 3D del carrusel hacia el exterior con touch targets accesibles de 44px sin overflow horizontal.',
        metricsOrLearnings: 'Enrutamiento limpio del lado del cliente, tipado estricto en traducciones con TypeScript, cero secretos expuestos en el bundle y diseño responsivo accesible.',
      },
    },
  },
  {
    id: 'fs-2',
    category: 'Full Stack Developer',
    title: 'Fhios Manager - Full Stack',
    technologies: ['React Js & Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MySQL', 'Git', 'Github'],
    repoUrl: 'https://github.com/juanvprada/fhios-manager-client',
    type: 'Group',
    description: {
      en: 'Full Stack development of a management application, coordinating with PO and stakeholder.',
      es: 'Desarrollo Full Stack de aplicación de gestión, coordinando requerimientos con PO y stakeholders.',
    },
    detailedDescription: {
      en: 'Full Stack management application where I participated in scope planning, prototyping, frontend/backend implementation with React and Node.js/Express, automated testing, bug fixes and stakeholder demo.',
      es: 'Aplicación de gestión Full Stack colaborativa. Participación en definición de alcance, prototipado, desarrollo front/back con React y Node.js/Express, pruebas, documentación y presentación final.',
    },
  },
  {
    id: 'fs-3',
    category: 'Full Stack Developer',
    title: 'Bio Blog - Full Stack',
    technologies: ['React Js & Vite', 'Tailwind CSS', 'Node.js', 'Firebase', 'Git', 'Github'],
    repoUrl: 'https://github.com/Omarlsant/bio-blog',
    type: 'Group',
    description: {
      en: 'Planning and Full Stack development of a blog, from prototype to presentation.',
      es: 'Planificación y desarrollo Full Stack de un blog, desde el prototipo hasta la presentación.',
    },
    detailedDescription: {
      en: 'Full Stack collaborative blog project with React, Vite and Firebase backend, implementing authentication, article publication, content management and responsive layouts.',
      es: 'Proyecto Full Stack de plataforma de blog con React y Firebase, implementando autenticación, publicación de artículos, gestión de contenidos y maquetación adaptativa.',
    },
  },
  {
    id: 'fs-4',
    category: 'Full Stack Developer',
    title: "Simpson's Museum - Back-end",
    technologies: ['Vanilla JavaScript', 'Node.js', 'Express', 'Sequelize', 'PostgreSQL', 'JWT', 'Git', 'Github'],
    repoUrl: 'https://github.com/LorelizDev/simpsons-memeseum-project',
    type: 'Group',
    description: {
      en: 'Back-end development for a "The Simpsons" themed application.',
      es: 'Desarrollo Backend para aplicación temática con arquitectura MVC, Sequelize y PostgreSQL.',
    },
    detailedDescription: {
      en: "Backend implementation for the Simpson's Museum app: database modeling, server structure, JWT authentication, and REST APIs with Node.js, Express, Sequelize and PostgreSQL.",
      es: 'Desarrollo del backend para el proyecto: diseño del modelo de datos, estructuración del servidor, autenticación JWT y endpoints REST con Node.js, Express, Sequelize y PostgreSQL.',
    },
  },
];
