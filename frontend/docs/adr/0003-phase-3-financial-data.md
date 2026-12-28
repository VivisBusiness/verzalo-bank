# ADR-0003: Cuentas, movimientos y datos mock

- Estado: aceptado
- Contexto: Las cuentas y movimientos necesitan un contrato estable antes de integrar
  la API real. Los componentes no deben conocer los formatos del backend ni calcular
  dinero con flotantes.
- Alternativas:
  - Exponer DTOs directamente a las vistas: descartado por acoplar UI y backend.
  - Mantener datos mock en templates: descartado por impedir pruebas y sustitución.
  - Usar NgRx en esta fase: descartado porque el estado local de estas features es
    suficiente y signal stores son más pequeños.
- Decisión:
  - Representar dinero en unidades mínimas enteras y moneda.
  - Separar DTO, mapper, modelo, repository, store y componentes presentacionales.
  - Usar `InjectionToken` y un mock provider intercambiable por una implementación real.
  - Usar estados discriminados `loading`, `success`, `empty` y `error`.
  - Usar uniones discriminadas por dirección y tipo de movimiento.
- Consecuencias:
  - El dashboard consume APIs públicas de las features, no sus internals.
  - Las pruebas pueden validar mappers y formato monetario sin dependencias de red.
  - La integración HTTP real debe implementar los mismos repositories y DTOs.
