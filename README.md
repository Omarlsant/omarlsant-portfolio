# Omar Lengua - Portfolio Profesional (Data Engineer | Data & AI)

Portfolio profesional desplegado en GitHub Pages: **[omarlsant.github.io/omarlsant-portfolio](https://omarlsant.github.io/omarlsant-portfolio/)**

Presenta mi perfil como **Data Engineer (Data & AI)** enfocado en SQL, Python, PySpark, Delta Lake, Azure, GCP e IA aplicada, con experiencia en entornos Backend y Frontend.

## Qué incluye

- **Proyectos verificados y catálogo enfocado:** tres proyectos principales verificados en código (*NovaBank FCP Lakehouse*, *SentinelPay* y *Hogar Kit*) con capturas optimizadas, alcance honesto y Casos de Estudio, seguidos de una selección complementaria ordenada por prioridad del stack.
- **Casos de estudio de ingeniería:** problema, decisiones de arquitectura, desafío técnico, resultados verificados y capturas reales de interfaz y pruebas automatizadas.
- **Trayectoria, logros y formación:** experiencia en producción, formación en Big Data y Data Engineering, *Power Skills* y reconocimientos en hackathons y open source.
- **Soporte bilingüe ES/EN:** internacionalización completa con detección automática de idioma y paridad estricta en `i18next`.

## Decisiones de arquitectura y calidad

- **Arquitectura modular por dominio:** datos y vistas desacoplados en `src/data/about/`, `src/data/projects/` y `src/components/{about,home,projects}/`, con tipado estricto en TypeScript.
- **Gobernanza estática de código:** ESLint 9 con regla `max-lines` (`<= 200` líneas por archivo) para mantener módulos pequeños y legibles.
- **Optimización de bundle y assets:** `code-splitting` por rutas con `React.lazy`, chunks hoja sin dependencias circulares (`vendor-swiper`, `vendor-i18n`) en `vite.config.ts` y capturas en formato WebP.
- **Enrutamiento SPA limpio en GitHub Pages:** `BrowserRouter` sin `#` mediante captura de ruta en `public/404.html` y restauración por `sessionStorage`.
- **CI/CD automatizado:** validación en GitHub Actions (`lint`, `tsc -b --noEmit` y `build`) y despliegue automático a `gh-pages` en cada push a `main`.

## Stack del portfolio

- **Core:** React 19, TypeScript, Vite 6, Tailwind CSS v4
- **Navegación e i18n:** React Router DOM, `i18next`, `react-i18next`
- **UI:** Swiper, React Icons
- **Calidad y despliegue:** ESLint 9, GitHub Actions, GitHub Pages

## Desarrollo local

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev

# Verificación de tipos estricta y linter
npx tsc -b --noEmit && npm run lint

# Compilación y vista previa de producción
npm run build && npm run preview
```

---

Contacto: [LinkedIn](https://www.linkedin.com/in/omar-lengua/) | [GitHub](https://github.com/omarlsant) | [Email](mailto:omarns21@gmail.com)
