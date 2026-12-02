# Plan de Carito

Aplicación web ligera (*mobile-first*, sin backend, persistencia local en `localStorage`) creada para acompañar a Carito durante su recuperación de colitis mediante una dieta blanda de 5 comidas diarias, diario de síntomas, control de hidratación y recordatorios.

## Perfil de Salud, Metas y Recomendaciones Personalizadas

En la pestaña **Horarios** (sección **Mi Perfil de Salud**) se pueden capturar edad, estatura, peso actual, peso habitual, nivel de actividad, fase de la colitis (*brote*, *recuperación* o *remisión*), condiciones especiales y medicamentos. Con esos datos, la aplicación calcula de forma local:

- **Metas orientativas diarias** de energía (Mifflin-St Jeor + contraste ESPEN), proteína (ESPEN / PROT-AGE), hidratación (peso + referencia EFSA), fibra y micronutrientes clave en colitis.
- **Nutrición e impacto por receta** en las 64 recetas del menú (calorías, proteína, macronutrientes aproximados y consejos de impacto positivo y precaución).
- **Recomendaciones diarias** (hasta 4 tarjetas) que combinan el perfil, el historial de peso, el diario de síntomas y la hidratación, además de enriquecer el resumen exportable para el médico.

## Diseño Visual (Jardín Sereno)

La interfaz utiliza el tema **Jardín Sereno** por defecto (`css/tema-jardin.css` + `css/temas-base.css`): fondo crema cálido con manchas orgánicas difusas, sombras en capas, tipografía *Fraunces* para títulos + *Inter* para lectura, saludo contextual con resumen del día, barra inferior flotante y acentos de color por pestaña. Desde **Horarios → Apariencia** también se puede alternar al estilo **Clásico**.

### Pruebas locales
- `tests/requerimientos.test.html`: valida los 6 casos de cálculo de requerimientos y exclusiones.
- `tests/verificar-nutricion.html`: valida las 64 entradas de `js/nutricion-recetas.js`.

> **Aviso médico:** Todas las cifras y recomendaciones son estimaciones orientativas basadas en guías clínicas generales. La aplicación no diagnostica ni prescribe y no sustituye la valoración de un médico o nutrióloga.
