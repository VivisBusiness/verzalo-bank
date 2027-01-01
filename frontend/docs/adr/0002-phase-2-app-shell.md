# ADR-0002: AppShell, navegación y rutas lazy

- Estado: aceptado
- Contexto: La Fase 1 estableció tokens y componentes compartidos, pero la aplicación
  todavía no tenía shell, navegación ni rutas. La imagen exige una navegación lateral
  persistente y un área de contenido independiente.
- Alternativas:
  - Mantener las rutas y el layout en `App`: descartado por mezclar bootstrap y layout.
  - Cargar todas las features en el bundle inicial: descartado por penalizar el arranque.
  - Añadir Angular CDK en esta fase: descartado hasta tener patrones interactivos más
    completos; el menú móvil usa botones nativos y el menú de usuario usa `details`.
- Decisión:
  - Crear `layout/app-shell`, `layout/sidebar` y `layout/topbar`.
  - Usar rutas lazy por feature y componentes placeholder de bajo coste.
  - Ocultar Administración hasta disponer de estado de rol autenticado.
  - Mantener el sidebar colapsado en tablet y como drawer en móvil.
- Consecuencias:
  - La shell queda disponible para todas las fases visuales.
  - Los placeholders deben reemplazarse por páginas reales sin cambiar las rutas.
  - Las zonas interactivas heredadas deberán migrarse a patrones ARIA/CDK si crecen.
