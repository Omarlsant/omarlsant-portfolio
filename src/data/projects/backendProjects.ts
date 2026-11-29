import { LocalizedProjectText } from './types';

export const backendProjectsRaw: LocalizedProjectText[] = [
  {
    id: 'be-1',
    category: 'Backend Developer',
    title: 'SpringHotelApp',
    technologies: ['Java', 'Spring MVC', 'Hibernate', 'MySQL', 'JSP', 'Apache Tomcat', 'Git', 'Github'],
    repoUrl: 'https://github.com/Omarlsant/spring-hotel-app',
    type: 'Group',
    description: {
      en: 'Web application for hotel management built with Java, Spring MVC, and Hibernate ORM.',
      es: 'Aplicación web para gestión hotelera desarrollada con Java, Spring MVC e Hibernate ORM.',
    },
    detailedDescription: {
      en: 'Enterprise web application deployed on Apache Tomcat for managing rooms, guests, reservations and incidents. Features layered architecture (Controller -> Service -> DAO), Hibernate ORM persistence over MySQL, HttpSession authentication with role-based access control, overbooking prevention, and global exception handling.',
      es: 'Aplicación web empresarial desplegada en Apache Tomcat para la gestión de habitaciones, huéspedes, reservas e incidencias. Implementa arquitectura por capas (Controlador -> Servicio -> DAO), persistencia ORM con Hibernate sobre MySQL, autenticación con HttpSession y control de acceso por roles, prevención de sobreventa y manejo global de excepciones.',
    },
    caseStudy: {
      en: {
        problem: 'Hotel operations require strict coordination between room state lifecycles, guest records, and incident tracking with transactional consistency.',
        architecturalDecision: 'Structured around an enterprise Spring MVC layered architecture (Controller -> Service -> DAO -> Hibernate / MySQL) deployed on Tomcat 9, with HttpSession session management and role-based access control (receptionist and supervisor).',
        technicalChallenge: 'Ensuring transactional consistency and room availability validation to prevent overlapping reservations (anti-overbooking), along with a global exception handler avoiding internal SQL trace leakage.',
        metricsOrLearnings: 'Implemented end-to-end CRUD business workflows with Hibernate ORM relational persistence, show_sql disabled for log security, and server-side business rule validation.',
      },
      es: {
        problem: 'La gestión hotelera requiere coordinación estricta entre el ciclo de vida de las habitaciones, el registro de huéspedes y el control de incidencias con consistencia transaccional.',
        architecturalDecision: 'Diseño basado en una arquitectura empresarial por capas en Spring MVC (Controlador -> Servicio -> DAO -> Hibernate / MySQL) desplegada en Tomcat 9, con gestión de sesiones HttpSession y control de acceso por roles (recepcionista y supervisor).',
        technicalChallenge: 'Garantizar la consistencia transaccional y validación de disponibilidad en reservas para evitar solapamientos (anti-overbooking), junto a un manejador global de excepciones que evita la exposición de trazas SQL.',
        metricsOrLearnings: 'Implementación completa del flujo empresarial CRUD con persistencia relacional ORM en Hibernate, show_sql desactivado para proteger logs y validación de reglas de negocio en el servidor.',
      },
    },
  },
  {
    id: 'be-2',
    category: 'Backend Developer',
    title: 'App-Comercio',
    technologies: ['Java 21', 'POO', 'Eclipse Temurin', 'Clean Architecture', 'Git', 'Github'],
    repoUrl: 'https://github.com/Omarlsant/app-comercio',
    type: 'Individual',
    description: {
      en: 'Console application in Java 21 for product catalog, stock and shopping cart management, built strictly on pure Object-Oriented Programming principles.',
      es: 'Aplicación de consola en Java 21 para la gestión de productos, inventario y carrito de compras, desarrollada bajo principios puros de Programación Orientada a Objetos.',
    },
    detailedDescription: {
      en: 'Application built with Java 21 standard library (zero external frameworks or libraries) to model a full commercial domain. Implements interface contracts (GestionProductos, GestionClientes), inheritance and polymorphism (Producto, Perecedero, NoPerecedero), automatic stock replenishment, price decoupling in shopping cart via defensive copies, and a pure Java unit test suite.',
      es: 'Aplicación desarrollada con la biblioteca estándar de Java 21 (sin frameworks ni librerías externas) para modelar un dominio comercial completo. Implementa contratos mediante interfaces (GestionProductos, GestionClientes), herencia y polimorfismo (Producto, Perecedero, NoPerecedero), reposición automática de stock, desacoplamiento de precios en el carrito mediante copias independientes, y una suite de pruebas unitarias puras en Java.',
    },
    caseStudy: {
      en: {
        problem: 'Model the complete purchasing workflow, dynamic discount calculations, and inventory tracking ensuring immutability and robustness without external dependencies.',
        architecturalDecision: 'Pure object-oriented architecture separating interface contracts (GestionProductos, GestionClientes) and polymorphic specialization for perishable and non-perishable goods. Defensive line copies in the shopping cart to freeze historical purchase prices.',
        technicalChallenge: 'Defensive state management and in-memory logic: non-negative stock boundaries, automatic 5-unit restocking on exhaustion, and strict input validation without third-party frameworks.',
        metricsOrLearnings: 'Pure Java unit testing suite (AppComercioTest) verifying 100% of critical business workflows and validations without JUnit.',
      },
      es: {
        problem: 'Modelar el flujo completo de compras, cálculo de descuentos dinámicos y control de inventario garantizando inmutabilidad y robustez sin recurrir a dependencias externas.',
        architecturalDecision: 'Diseño orientado a objetos puro con separación de contratos (GestionProductos, GestionClientes) y especialización polimórfica de productos perecederos (descuento según días de caducidad) y no perecederos. Aislamiento de líneas de carrito mediante copias independientes para congelar precios históricos.',
        technicalChallenge: 'Manejo defensivo de estados y concurrencia lógica en memoria: prevención de stock negativo, reposición automática de 5 unidades ante desabastecimiento, y validación estricta de entradas numéricas sin dependencias de frameworks.',
        metricsOrLearnings: 'Suite de pruebas Java puras (AppComercioTest) verificando el 100% de los flujos críticos de negocio y validaciones sin necesidad de JUnit.',
      },
    },
  },
  {
    id: 'be-3',
    category: 'Backend Developer',
    title: 'Crud Task',
    technologies: ['Python', 'Django', 'Django REST Framework', 'SQLite', 'uv', 'CoreAPI', 'Git', 'Github'],
    repoUrl: 'https://github.com/Omarlsant/crud-task',
    type: 'Individual',
    description: {
      en: 'Task management REST API built with Django and Django REST Framework, featuring interactive documentation and input validations.',
      es: 'API REST de gestión de tareas construida con Django y Django REST Framework, con documentación interactiva y validaciones.',
    },
    detailedDescription: {
      en: 'Modular REST API for the full task CRUD lifecycle built with Django and Django REST Framework. Features versioned routing (/tasks/api/v1/tasks/), interactive API documentation via CoreAPI (/tasks/docs/), Django admin panel integration (/admin/), reverse chronological ordering, strict title trimming and validation, and an automated unit test suite managed with uv.',
      es: 'API REST modular para el ciclo CRUD completo de tareas con Django y Django REST Framework. Incluye rutas versionadas (/tasks/api/v1/tasks/), documentación interactiva integrada con CoreAPI (/tasks/docs/), panel de administración (/admin/), ordenación cronológica descendente, sanitización y validación estricta de títulos, y suite de pruebas unitarias automatizadas con uv.',
    },
    caseStudy: {
      en: {
        problem: 'Develop a decoupled backend service for task tracking ensuring data integrity, immediate interactive documentation, and defensive input validation on REST endpoints.',
        architecturalDecision: 'Django REST Framework ModelViewSet architecture mapped to a Task model on SQLite managed via the high-performance uv package manager, centralizing endpoints in unified versioned routers.',
        technicalChallenge: 'Resolving dependency compatibility across Django, Django REST Framework, and CoreAPI documentation tools without unnecessary app registrations in INSTALLED_APPS.',
        metricsOrLearnings: 'Automated unit test suite verifying CRUD operations, empty title rejection, and clean routing across root URL, API, and interactive documentation.',
      },
      es: {
        problem: 'Desarrollar un servicio backend desacoplado para gestión de tareas que garantice integridad de datos, documentación navegable inmediata y validación defensiva en endpoints REST.',
        architecturalDecision: 'Patrón ModelViewSet de Django REST Framework acoplado a un modelo Task sobre SQLite gestionado con el gestor de paquetes de alto rendimiento uv, centralizando endpoints en un enrutador unificado y versionado.',
        technicalChallenge: 'Ajuste y compatibilidad de dependencias entre Django, Django REST Framework y herramientas de documentación CoreAPI sin sobrecargar INSTALLED_APPS con paquetes no requeridos.',
        metricsOrLearnings: 'Suite de pruebas unitarias automatizadas verificando operaciones CRUD, rechazo de títulos vacíos y navegación en URLs raíz y documentación.',
      },
    },
  },
];
