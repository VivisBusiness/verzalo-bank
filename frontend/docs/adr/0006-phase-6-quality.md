# ADR-0006: Accesibilidad, pruebas y calidad final

- Estado: aceptado
- Contexto: La aplicación necesita reglas verificables de lint, pruebas de unidad y
  e2e, además de controles básicos de accesibilidad y rendimiento.
- Alternativas:
  - Mantener solo la configuración generada por Angular: descartado por omitir pruebas
    de flujo y linting.
  - Añadir Playwright y Angular ESLint sin justificación: descartado; ambos cubren
    requisitos explícitos de calidad.
- Decisión:
  - Activar Angular ESLint y lint en el flujo de scripts.
  - Añadir Playwright para un flujo principal del dashboard.
  - Añadir enlace de salto, etiquetas accesibles y estados `aria-busy`.
  - Mantener presupuestos de bundle y lazy loading en Angular.
  - Usar `NgOptimizedImage` para avatares rasterizados cuando se provea una fuente.
- Consecuencias:
  - Las dependencias de desarrollo aumentan, sin afectar el bundle de producción.
  - El flujo e2e requiere Chromium instalado y un servidor Angular activo.
  - Las métricas reales de LCP, INP y CLS deben medirse en navegador final.
