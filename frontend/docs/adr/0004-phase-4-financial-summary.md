# ADR-0004: Resumen financiero y gráfica

- Estado: aceptado
- Contexto: La interfaz necesita la evolución del balance, ingresos, gastos y balance
  neto sin añadir una dependencia pesada de gráficos.
- Alternativas:
  - Instalar Chart.js o ECharts: descartado por coste de bundle y complejidad
    innecesarios para una serie lineal simple.
  - Dibujar la gráfica con `canvas`: descartado por limitar la accesibilidad textual.
  - Calcular totales en el frontend: descartado porque los totales son datos backend.
- Decisión:
  - Implementar una gráfica SVG ligera con título, descripción y tabla alternativa.
  - Usar un `<select>` nativo para el periodo.
  - Usar `linkedSignal()` para sincronizar el selector con el periodo de la fuente.
  - Mantener las operaciones de datos en unidades mínimas enteras.
- Consecuencias:
  - No se incorpora una librería de gráficos en esta fase.
  - La gráfica puede ampliarse o reemplazarse por una librería cuando existan múltiples
    series y patrones interactivos complejos.
