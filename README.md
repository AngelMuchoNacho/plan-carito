# Plan de Carito

Aplicación web ligera (*mobile-first*, sin backend, persistencia local en `localStorage`) creada para acompañar a Carito en el manejo integral de **colitis, gastritis y síndrome de ovario poliquístico (SOP)** mediante un plan de 5 comidas diarias en tres etapas (**Mi Plan Actual · Nutrióloga**, **Dieta Blanda** y **Transición a Dieta Regular**), seguimiento de tratamiento médico, composición corporal, diario de síntomas e hidratación.

## Características Principales

- **Perfil Clínico v2 y Metas Prescritas (`js/perfil.js`, `js/requerimientos.js`)**: soporta condiciones combinadas (*colitis*, *gastritis*, *SOP*), registro destacado de **alergias** (ej. Metoclopramida), metas prescritas por nutrióloga (ej. **1,300 kcal** y **1.59 L / 7 vasos**), objetivo de **recomposición corporal** (1.4–1.6 g/kg de proteína) y modo **Dieta estricta (gastritis)**.
- **Motor de Condiciones Clínicas (`js/condiciones.js`)**: evalúa cada receta frente a colitis, gastritis, SOP y dieta estricta, aplicando sustituciones suaves automáticas (ej. omitir miel/maple en SOP, gelatina sin azúcar, omitir limón o cambiar hierbabuena por manzanilla en gastritis).
- **133 Recetas y 67 Ingredientes (`js/alimentos.js`, `js/recetas.js`, `js/nutricion-recetas.js`, `js/plan-comidas.js`)**:
  - **23 recetas nuevas adaptadas del menú de la nutrióloga** (con claras, queso cottage, nuez, almendra, betabel cocido, setas, uvas medidas y granola casera sin azúcar), + **64 de dieta blanda** + **46 de transición**, con más de **105 guías paso a paso para Thermomix TM6 v 6-0**.
- **Mi Tratamiento (`js/medicamentos.js`, `js/horarios.js`)**: control de medicamentos y suplementos con días restantes, check diario de tomas en 1 toque, adherencia de 7 días, detector de alergias (incluyendo marcas comerciales) y exportación `.ics` al calendario.
- **Composición Corporal (InBody) y Actividad Física (`js/perfil.js`, `js/diario.js`)**: seguimiento de músculo esquelético (MME), porcentaje de grasa, agua corporal y metas de recomposición, junto con registro de movimiento (fuerza/resistencia) y reporte clínico completo para el médico.

## Diseño Visual (Jardín Sereno)

La interfaz utiliza el tema **Jardín Sereno** por defecto (`css/tema-jardin.css` + `css/temas-base.css`) y permite alternar al estilo **Clásico** desde **Horarios → Apariencia**.

### Pruebas locales
- `tests/requerimientos.test.html`: valida los 10 casos de requerimientos, metas clínicas, recomposición y migración v1→v2.
- `tests/verificar-nutricion.html`: valida las 133 recetas, los 67 ingredientes de `SHOPPING_LIST`, las guías Thermomix TM6, las 3 etapas y la simulación de ajuste a 1,300 kcal.
- `tests/condiciones.test.html`: valida evaluación por condición, dieta estricta y sustituciones automáticas.
- `tests/medicamentos.test.html`: valida cálculo de fechas con cruce de año, estados, adherencia y detección de alergias.

> **Privacidad:** Todos los datos de salud viven únicamente en el `localStorage` del dispositivo. La carpeta local `docs/consulta-*/` está excluida mediante `.gitignore` para no subir documentos clínicos al repositorio público.
>
> **Aviso médico:** Todas las cifras y recomendaciones son orientativas. La aplicación no diagnostica ni prescribe y no sustituye la valoración de un médico o nutrióloga.
