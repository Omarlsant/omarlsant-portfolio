# Omar Lengua - Portfolio Profesional (Data Engineer | Data-to-AI)

Portfolio profesional desplegado en GitHub Pages: **[omarlsant.github.io/omarlsant-portfolio](https://omarlsant.github.io/omarlsant-portfolio/)**

Presenta mi perfil como **Data Engineer (Data-to-AI)** especializado en SQL, Python, PySpark, Delta Lake, Microsoft Azure e IA aplicada, complementado con experiencia en desarrollo Backend y Frontend.

## Qué incluye

- **Proyectos destacados y catálogo por jerarquía del stack:** escaparate principal Data-to-AI (*NovaBank FCP Lakehouse*, *SentinelPay*, *Hogar Kit* y *Content GenerAItor*) seguido del catálogo ordenado en *Data Engineering y Cloud*, *IA Aplicada y Machine Learning*, *Backend* y *Frontend*.
- **Casos de estudio de ingeniería:** análisis técnico estructurado (problema, decisiones de arquitectura, desafío técnico y resultados verificados) accesible desde cada proyecto y desde la portada.
- **Trayectoria, certificaciones y logros:** formación en Big Data y Data Engineering, certificación oficial **Microsoft Certified: SQL AI Developer Associate (DP-800)**, experiencia profesional, *Power Skills* y reconocimientos en hackathons y open source.
- **Soporte bilingüe ES/EN:** internacionalización completa con detección automática de idioma y paridad estricta en `i18next`.

## Decisiones de arquitectura y calidad

- **Arquitectura modular por dominio:** datos y vistas desacoplados en `src/data/about/`, `src/data/projects/` y `src/components/{about,home,projects}/`, con tipado estricto en TypeScript.
- **Gobernanza estática de código:** ESLint 9 con regla `max-lines` (`<= 200` líneas por archivo) para mantener componentes y módulos pequeños y legibles.
- **Optimización de bundle y assets:** `code-splitting` por rutas con `React.lazy`, separación de librerías hoja sin dependencias circulares (`vendor-swiper`, `vendor-i18n`) en `vite.config.ts` e imágenes optimizadas en formato WebP.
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

Contacto: [LinkedIn](https://www.linkedin.com/in/omar-lengua/) | [GitHub](https://github.com/Omarlsant) | [Email](mailto:omarns21@gmail.com)
