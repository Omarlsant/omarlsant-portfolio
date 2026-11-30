import { LocalizedProjectText } from './types';

export const engineeringProjectsRaw: LocalizedProjectText[] = [
  {
    id: 'fs-4',
    category: 'backend',
    title: "Simpson's Museum - Back-end",
    technologies: ['Node.js', 'Express', 'Sequelize', 'PostgreSQL', 'JWT', 'Vanilla JavaScript', 'Git', 'Github'],
    repoUrl: 'https://github.com/LorelizDev/simpsons-memeseum-project',
    type: 'Group',
    description: {
      en: 'Back-end development for a "The Simpsons" themed application with MVC architecture, Sequelize and PostgreSQL.',
      es: 'Desarrollo Backend para aplicación temática con arquitectura MVC, Sequelize y PostgreSQL.',
    },
    detailedDescription: {
      en: "Backend implementation for the Simpson's Museum app: database modeling, server structure, JWT authentication, and REST APIs with Node.js, Express, Sequelize and PostgreSQL.",
      es: 'Desarrollo del backend para el proyecto: diseño del modelo de datos, estructuración del servidor, autenticación JWT y endpoints REST con Node.js, Express, Sequelize y PostgreSQL.',
    },
  },
  {
    id: 'ai-9',
    category: 'backend',
    title: 'Digital Taximeter (Python)',
    technologies: ['Python', 'Tkinter', 'Unittest', 'Docker', 'Docker-compose', 'Javascript', 'React Vite', 'Git', 'Documentation'],
    repoUrl: 'https://github.com/Omarlsant/app-taximetro',
    type: 'Individual',
    description: {
      en: 'Digital taximeter application in Python with fare logic, unit tests and Docker.',
      es: 'Aplicación de taxímetro digital en Python con lógica de tarifas, pruebas unitarias y Docker.',
    },
    detailedDescription: {
      en: 'Digital taximeter simulation app developed with Python and Tkinter for distance/time fare calculations. Includes unit tests, documentation, and Docker containerization.',
      es: 'Simulador de taxímetro digital en Python y Tkinter para cálculo de tarifas según distancia y tiempo transcurrido. Incluye pruebas unitarias con Unittest y despliegue contenedorizado.',
    },
  },
];
