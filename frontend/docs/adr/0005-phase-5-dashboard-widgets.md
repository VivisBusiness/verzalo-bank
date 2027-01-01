# ADR-0005: Widgets restantes del dashboard

- Estado: aceptado
- Contexto: La interfaz requiere hero, acciones rápidas, beneficiarios y banners de
  seguridad/descarga sin mezclar contenido mock con plantillas.
- Alternativas:
  - Crear datos estáticos dentro de cada componente: descartado por dificultar pruebas
    y sustitución por API.
  - Instalar una librería de ilustraciones o imágenes: descartado por coste y por usar
    elementos visuales CSS propios en esta fase.
  - Cargar todos los banners inmediatamente: descartado por priorizar contenido visible
    y diferir widgets bajo el pliegue.
- Decisión:
  - Usar un repository y store mock por widgets del dashboard.
  - Mantener las vistas como componentes presentacionales con inputs y outputs.
  - Usar `@defer` con placeholders dimensionados para seguridad y descarga.
  - Representar la tarjeta de banco y el teléfono con CSS, sin imágenes rasterizadas.
- Consecuencias:
  - Los datos pueden sustituirse sin cambiar las vistas.
  - Los placeholders mantienen dimensión estable durante carga diferida.
  - Las ilustraciones CSS deben revisarse visualmente en los diferentes breakpoints.
