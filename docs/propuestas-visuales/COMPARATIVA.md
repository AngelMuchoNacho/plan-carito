# Comparativa Visual — 3 Propuestas de Rediseño

Todas las capturas fueron tomadas a **390 px de ancho** (escala 2×) directamente sobre la aplicación real en la rama `rediseno-visual`, sin modificar ninguna función ni dato guardado.

- **Pruebas unitarias:** `tests/requerimientos.test.html` (6/6 ✅) y `tests/verificar-nutricion.html` (64/64 ✅).
- **Desbordamiento horizontal:** `0` desbordes en `375 px`, `390 px`, `430 px` y `768 px` en los 4 estilos.
- **Errores en consola:** `0` errores en los 4 estilos.

---

## 1. Plan — Rotación Semanal

| Actual | A · Jardín Sereno | B · Aurora de Vidrio | C · Cuaderno Cálido |
| :---: | :---: | :---: | :---: |
| ![Actual Plan](./actual-plan.png) | ![Jardín Plan](./jardin-plan.png) | ![Aurora Plan](./aurora-plan.png) | ![Cuaderno Plan](./cuaderno-plan.png) |

## 2. Plan — Mis Metas y Salud

| Actual | A · Jardín Sereno | B · Aurora de Vidrio | C · Cuaderno Cálido |
| :---: | :---: | :---: | :---: |
| ![Actual Metas](./actual-metas.png) | ![Jardín Metas](./jardin-metas.png) | ![Aurora Metas](./aurora-metas.png) | ![Cuaderno Metas](./cuaderno-metas.png) |

## 3. Diario de Síntomas

| Actual | A · Jardín Sereno | B · Aurora de Vidrio | C · Cuaderno Cálido |
| :---: | :---: | :---: | :---: |
| ![Actual Diario](./actual-diario.png) | ![Jardín Diario](./jardin-diario.png) | ![Aurora Diario](./aurora-diario.png) | ![Cuaderno Diario](./cuaderno-diario.png) |

## 4. Hidratación

| Actual | A · Jardín Sereno | B · Aurora de Vidrio | C · Cuaderno Cálido |
| :---: | :---: | :---: | :---: |
| ![Actual Agua](./actual-agua.png) | ![Jardín Agua](./jardin-agua.png) | ![Aurora Agua](./aurora-agua.png) | ![Cuaderno Agua](./cuaderno-agua.png) |

## 5. Horarios y Ajustes (Tarjeta "Apariencia")

| Actual | A · Jardín Sereno | B · Aurora de Vidrio | C · Cuaderno Cálido |
| :---: | :---: | :---: | :---: |
| ![Actual Horarios](./actual-horarios.png) | ![Jardín Horarios](./jardin-horarios.png) | ![Aurora Horarios](./aurora-horarios.png) | ![Cuaderno Horarios](./cuaderno-horarios.png) |

## 6. Modal de Receta

| Actual | A · Jardín Sereno | B · Aurora de Vidrio | C · Cuaderno Cálido |
| :---: | :---: | :---: | :---: |
| ![Actual Modal](./actual-modal.png) | ![Jardín Modal](./jardin-modal.png) | ![Aurora Modal](./aurora-modal.png) | ![Cuaderno Modal](./cuaderno-modal.png) |

## 7. Modo Diarrea Activado

| Actual | A · Jardín Sereno | B · Aurora de Vidrio | C · Cuaderno Cálido |
| :---: | :---: | :---: | :---: |
| ![Actual Diarrea](./actual-diarrea.png) | ![Jardín Diarrea](./jardin-diarrea.png) | ![Aurora Diarrea](./aurora-diarrea.png) | ![Cuaderno Diarrea](./cuaderno-diarrea.png) |

---

## Análisis por Propuesta

### A · Jardín Sereno (`?tema=jardin`)
- **3 puntos fuertes:**
  1. **Evolución muy natural:** conserva la calma y la identidad menta/verde de la app original, pero elimina por completo el aspecto plano con crema cálido, manchas orgánicas y sombras en capas.
  2. **Jerarquía clara sin ruido:** los títulos en *Fraunces* con barra de acento por pestaña y la barra inferior flotante separan muy bien las secciones.
  3. **Alta legibilidad en todo momento:** tarjetas blancas sólidas con contraste sobrado incluso en pantallas con brillo bajo.
- **2 riesgos:**
  1. Si se busca un giro radical de color respecto al verde actual, puede sentirse "demasiado familiar".
  2. La barra inferior flotante requiere cuidar el espacio inferior extra (`--nav-h: 5.5rem`) si se añaden elementos fijos en el futuro.
- **Rendimiento:** Excelente. Usa `backdrop-filter` solo en encabezado y barra inferior; el fondo son 3 `radial-gradient` estáticos sin animación.

### B · Aurora de Vidrio (`?tema=aurora`)
- **3 puntos fuertes:**
  1. **Aspecto más moderno y luminoso:** el vidrio esmerilado sobre la malla pastel da una sensación inmediata de profundidad y frescura.
  2. **Color vibrante y armonioso:** los degradados menta–cielo–lila en botones, barra activa y tarjetas destacadas rompen totalmente la monotonía.
  3. **Respaldo integrado:** incluye `@supports not (backdrop-filter)` para degradar con gracia a tarjetas translúcidas claras en navegadores antiguos.
- **2 riesgos:**
  1. El texto gris muy claro sobre zonas de vidrio brillante tiene menos margen de contraste que sobre blanco puro (se subió la opacidad a `0.68` para mantener AA).
  2. En celulares de gama baja con muchos elementos en pantalla, `backdrop-filter: blur(18px)` en tarjetas nivel 1 puede costar algo más de GPU al hacer scroll rápido.
- **Rendimiento:** Bueno en celulares actuales (el blur está limitado a tarjetas nivel 1, header, nav y modal; nunca a paneles internos ni chips). La animación de fondo se desactiva automáticamente con `prefers-reduced-motion`.

### C · Cuaderno Cálido (`?tema=cuaderno`)
- **3 puntos fuertes:**
  1. **Personalidad única y memorable:** se siente como un recetario y diario personal hecho a mano, cálido y cercano, muy distinto a una app médica genérica.
  2. **Feedback táctil muy satisfactorio:** bordes de tinta, sombras sólidas tipo calcomanía y botones que "se presionan" al tocarlos.
  3. **Contraste altísimo:** los tonos planos saturados (terracota AA, oliva, petróleo, ciruela) con crema y tinta garantizan lectura nítida bajo sol directo.
- **2 riesgos:**
  1. Es el cambio más atrevido: aleja la paleta del verde pastel original hacia tonos tierra (papel, terracota y mostaza).
  2. El subrayado tipo marcador en títulos `h2` puede verse recargado si una sección tiene muchos subtítulos seguidos.
- **Rendimiento:** Excelente. Cero `backdrop-filter` y cero animaciones de fondo; el grano de papel es un SVG ligero en caché de `180×180 px`.
