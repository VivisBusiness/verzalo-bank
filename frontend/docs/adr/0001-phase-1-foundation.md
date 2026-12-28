# ADR-0001: Foundation de la interfaz y componentes compartidos

- Estado: aceptado
- Contexto: La aplicación es un proyecto Angular 22 nuevo, sin diseño system, rutas, API,
  autenticación, librería UI ni componentes reutilizables. El dashboard debe crecer por
  dominios sin introducir dependencias innecesarias.
- Alternativas:
  - Mantener estilos y componentes dentro de `App`: descartado por falta de escalabilidad.
  - Instalar una librería UI: descartado en esta fase por coste de bundle y duplicación
    frente a los componentes propios requeridos.
  - Implementar un sistema de componentes completo antes de conocer las rutas:
    descartado por acoplar decisiones visuales prematuras.
- Decisión:
  - Usar variables CSS globales como tokens iniciales.
  - Crear componentes standalone presentacionales en `shared/ui`.
  - Mantener `shared` libre de servicios, DTOs y dependencias de features.
  - Activar strict TypeScript y strict templates.
  - Posponer Angular CDK, gráficos y ESLint a las fases que los requieran.
- Consecuencias:
  - La base visual puede reutilizarse en layout y features.
  - Los componentes compartirán contratos simples basados en `input()` y `output()`.
  - Deben existir pruebas adicionales al incorporar estados cargando, vacío y error.
