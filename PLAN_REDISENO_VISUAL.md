# Plan de Implementación — Rediseño Visual: 3 Propuestas Comparables

> **Para el agente ejecutor.** Este documento extiende `especificaci_n_del_proyecto_para_antigravity.md` y convive con `PLAN_PERFIL_Y_RECOMENDACIONES.md`. Respeta todas sus reglas (Vanilla JS, sin backend, rutas relativas, `localStorage` solo vía `Storage`, mobile-first, español cálido, código comentado en español, sin dependencias pesadas).
>
> **Lee primero:** `index.html` (completo), `css/styles.css`, `js/app.js`, `js/storage.js`, `js/hidratacion.js`, `js/perfil.js` y `sw.js`.

---

## 0. Objetivo

La usuaria siente que la app se ve **"muy plana"**: fondo verde pálido uniforme (`bg-sage-50`), tarjetas blancas con borde fino y `shadow-sm`, una sola tipografía (Inter), y casi nada de jerarquía visual ni profundidad.

Hay que **implementar 3 propuestas de estilo completas** que se puedan **cambiar en vivo dentro de la app real** (con todos sus datos) para compararlas lado a lado, sin romper ninguna función. Después de que la usuaria elija, se consolida la ganadora (§7, **no ejecutar todavía**).

| Clave | Nombre | Idea en una frase |
|---|---|---|
| `actual` | Actual | El diseño de hoy, sin cambios (referencia para comparar). |
| `jardin` | **A · Jardín Sereno** | Profundidad suave y orgánica: crema cálido, manchas de color difusas, sombras en capas, títulos con serif suave. |
| `aurora` | **B · Aurora de Vidrio** | Vidrio esmerilado luminoso sobre un fondo de degradado pastel tipo aurora; brillo y color. |
| `cuaderno` | **C · Cuaderno Cálido** | Editorial y táctil: papel con grano, tinta oscura, bordes y sombras tipo "sticker", acentos terracota y mostaza. |

> [!IMPORTANT]
> **Cero cambios funcionales.** No se modifica lógica de negocio, cálculos, claves de `localStorage` existentes ni IDs del DOM. Los JS que alternan clases de Tailwind (p. ej. `App.switchTab`, `PlanComidas.selectWeek`, interruptores) deben seguir funcionando igual con cualquier tema.

---

## 1. Diagnóstico del estado actual (para entender qué "aplanar" corregir)

- **Fondo:** color sólido `#f4f8f6` sin textura ni variación.
- **Tarjetas:** ~23 tarjetas estáticas en `index.html` y ~86 cadenas en `js/*.js` con el patrón `bg-white rounded-3xl p-4|5 shadow-sm border border-sage-200/80`. Todas al mismo "nivel".
- **Tarjetas destacadas (ya con degradado):** 4 en total —
  - `from-sage-600 to-teal-700` (Día en pantalla, `index.html` ≈ l. 389)
  - `from-sky-500 to-teal-600` (Progreso de hidratación, ≈ l. 1040)
  - `from-indigo-700 to-teal-800` (en JS)
  - `from-sage-50 to-teal-50` (en JS)
- **Encabezado:** blanco translúcido, emoji 🥣 en cuadro, título pequeño. Sin saludo ni contexto del día.
- **Barra inferior:** pegada al borde, blanca, activo = fondo `sage-100/80`.
- **Tipografía:** Inter en todo; títulos `text-base/lg font-bold`; poca diferencia de escala.
- **Paleta:** Tailwind CDN con paleta `sage` en hex fijos dentro de `tailwind.config` (`index.html` l. 26–50).

---

## 2. Decisiones de arquitectura (obligatorias)

1. **Capa de temas, no tres copias de la app.** Un atributo `data-theme` en `<html>` activa el tema. Cada tema vive en su propio archivo CSS para que, al elegir, se borren los otros dos sin tocar nada más.
2. **Paleta `sage` vía variables CSS** para que cada tema pueda re-mapear el color principal **manteniendo los modificadores de opacidad** de Tailwind (`bg-sage-100/80`, `border-sage-200/80`, etc.).
3. **Sobrescritura por selectores, no por edición masiva de JS.** Los temas apuntan a las combinaciones de clases ya existentes (ver §3.6 "Mapa de componentes"). Solo se agrega marcado nuevo en 3 lugares (fondo decorativo, saludo hero, selector de temas).
4. **Selector de temas temporal** (botón flotante 🎨) + parámetro de URL `?tema=` + opción permanente "Apariencia" en la sección de ajustes.
5. **Solo pantalla.** Todos los estilos de tema van dentro de `@media screen`; la impresión no cambia.
6. **Trabajar en una rama:** `git checkout -b rediseno-visual`. Un commit por fase.

### Estructura de archivos nueva

```text
css/
├── styles.css              # (existente) + variables --sage-* por defecto
├── temas-base.css          # NUEVO: infraestructura común (fondo decorativo, hero, selector, acento por pestaña)
├── tema-jardin.css         # NUEVO: Propuesta A
├── tema-aurora.css         # NUEVO: Propuesta B
└── tema-cuaderno.css       # NUEVO: Propuesta C
js/
└── temas.js                # NUEVO: módulo Temas (aplicar, persistir, selector, hero)
docs/propuestas-visuales/   # NUEVO: capturas y comparativa (§6)
```

---

## 3. Fase 0 — Infraestructura común

### 3.1 Paleta `sage` con variables CSS

En `css/styles.css`, dentro de `:root`, agregar los valores actuales como tripletes RGB (sin comas):

```css
:root {
    --sage-50: 244 248 246;   /* #f4f8f6 */
    --sage-100: 227 239 233;  /* #e3efe9 */
    --sage-200: 199 223 212;  /* #c7dfd4 */
    --sage-300: 158 199 182;  /* #9ec7b6 */
    --sage-400: 112 170 148;  /* #70aa94 */
    --sage-500: 79 142 120;   /* #4f8e78 */
    --sage-600: 60 114 96;    /* #3c7260 */
    --sage-700: 50 91 78;     /* #325b4e */
    --sage-800: 42 74 64;     /* #2a4a40 */
    --sage-900: 36 62 54;     /* #243e36 */
}
```

En `index.html` (`tailwind.config`), reemplazar los hex de `sage` por:

```js
// Paleta sage dinámica: cada tema re-mapea --sage-* y la opacidad (/80, /70…) sigue funcionando
const sageVar = (n) => `rgb(var(--sage-${n}) / <alpha-value>)`;
// ...
sage: { 50: sageVar(50), 100: sageVar(100), 200: sageVar(200), 300: sageVar(300), 400: sageVar(400),
        500: sageVar(500), 600: sageVar(600), 700: sageVar(700), 800: sageVar(800), 900: sageVar(900) }
```

Actualizar también `--color-sage-*` y `--focus-ring` de `styles.css` para que lean `rgb(var(--sage-…))`.

> [!WARNING]
> Verificar en el navegador que `bg-sage-100/80`, `border-sage-200/80` y `text-sage-800` siguen viéndose **idénticos** con el tema `actual` antes de seguir. Si el CDN de Tailwind no resuelve `<alpha-value>`, detenerse y reportar.

### 3.2 Aplicación del tema antes del primer pintado (sin parpadeo)

Script en línea en `<head>`, **antes** del `<script src="https://cdn.tailwindcss.com">`:

```html
<script>
    // Aplica el tema guardado antes de pintar para evitar parpadeo
    (function () {
        var validos = ['actual', 'jardin', 'aurora', 'cuaderno'];
        var tema = null;
        try { tema = new URLSearchParams(location.search).get('tema'); } catch (e) {}
        if (validos.indexOf(tema) === -1) {
            try { tema = JSON.parse(localStorage.getItem('tema_visual')); } catch (e) { tema = null; }
        }
        if (validos.indexOf(tema) === -1) tema = 'actual';
        document.documentElement.setAttribute('data-theme', tema);
    })();
</script>
```

> `Storage.set` guarda JSON, por eso aquí se usa `JSON.parse`. Si llega `?tema=` válido, `Temas.init()` debe persistirlo.

### 3.3 Fuentes

Durante la fase de comparación, cargar en un solo `<link>` de Google Fonts: **Inter** (ya existe), **Fraunces** (opsz, 500–700), **Plus Jakarta Sans** (400–800), **DM Serif Display** (400) y **Nunito** (400–800), con `display=swap`. En §7 se eliminan las que no se usen.

### 3.4 Marcado común nuevo (único marcado que se agrega)

1. **Fondo decorativo** — primer hijo de `<body>`:
   ```html
   <div class="app-bg-decor no-print" aria-hidden="true"></div>
   ```
   En `temas-base.css`: `position: fixed; inset: 0; z-index: -1; pointer-events: none;` y `display: none` en tema `actual`. Cada tema define su `background`. (No usar `background-attachment: fixed`: falla en iOS.) En los temas nuevos, el `body` pasa a `background: transparent` y el color base se pone en `html`.

2. **Saludo hero** — primer hijo de `<main>`, antes de `#diarrhea-banner`:
   ```html
   <section id="app-hero" class="app-hero no-print" aria-label="Resumen de hoy"></section>
   ```
   Contenido renderizado por `Temas.renderHero()`:
   - Saludo según la hora (“Buenos días / Buenas tardes / Buenas noches”) + nombre del perfil (`Perfil`, campo `nombre`; si no hay, “Carito”).
   - Fecha larga `es-MX` (p. ej. “martes 1 de diciembre”).
   - 2–3 chips: 💧 vasos de hoy / meta (leer del módulo `Hidratacion`, sin duplicar lógica), 🍽️ “5 comidas suaves”, y si el modo diarrea está activo, 🩹 “Día sensible”.
   - Oculto (`display: none`) en tema `actual`. Se refresca en `App.switchTab` y tras cambios de hidratación si es sencillo (si no, basta con al cambiar de pestaña).

3. **Acento por pestaña** — en `App.switchTab(tabName)` agregar **una sola línea**: `document.body.dataset.tab = tabName;`. `temas-base.css` define:
   ```css
   body[data-tab="plan"]     { --tab-accent: var(--accent-plan); }
   body[data-tab="diario"]   { --tab-accent: var(--accent-diario); }
   body[data-tab="agua"]     { --tab-accent: var(--accent-agua); }
   body[data-tab="horarios"] { --tab-accent: var(--accent-horarios); }
   ```
   Cada tema define `--accent-plan/diario/agua/horarios` y lo usa en el hero, el indicador activo de la barra inferior y el subrayado de títulos.

### 3.5 Módulo `js/temas.js`

```js
const Temas = {
    STORAGE_KEY: 'tema_visual',
    LISTA: [
        { id: 'actual',   nombre: 'Actual',            desc: 'Diseño de hoy',              themeColor: '#4f8e78', muestra: ['#f4f8f6', '#4f8e78', '#ffffff'] },
        { id: 'jardin',   nombre: 'A · Jardín Sereno',  desc: 'Suave, orgánico y profundo', themeColor: '#3f7a66', muestra: ['#faf7f2', '#cde8dc', '#fbd9c4'] },
        { id: 'aurora',   nombre: 'B · Aurora de Vidrio', desc: 'Vidrio luminoso y color', themeColor: '#1b7d65', muestra: ['#a8e6cf', '#a9d8f5', '#d7c6f2'] },
        { id: 'cuaderno', nombre: 'C · Cuaderno Cálido', desc: 'Papel, tinta y calidez',    themeColor: '#d9774b', muestra: ['#f7f1e6', '#d9774b', '#2b2620'] },
    ],
    init() { /* leer ?tema= o Storage, aplicar, renderizar botón flotante, selector de ajustes y hero */ },
    aplicar(id) { /* data-theme en <html>, Storage.set, meta theme-color, App.showToast('Estilo … aplicado', '🎨'), renderHero() */ },
    abrirSelector() { /* hoja inferior con las 4 opciones (muestra de 3 colores + nombre + desc) */ },
    cerrarSelector() {},
    renderHero() {},
};
window.Temas = Temas;
```

Requisitos:
- **Botón flotante** `#theme-fab` (🎨 “Estilos”), fijo a la derecha, por encima de la barra inferior (`bottom: calc(var(--nav-h) + 1rem + env(safe-area-inset-bottom))`), `min-h/min-w 44px`, `aria-label="Probar estilos visuales"`, clase `no-print`. Marcar en comentario: `// TEMPORAL: retirar al consolidar (ver PLAN_REDISENO_VISUAL.md §7)`.
- **Hoja de selección** con `role="dialog"`, `aria-modal="true"`, cierra con ✕, clic fuera y tecla `Esc`; foco al primer botón al abrir y regreso al FAB al cerrar. Opción activa con `aria-pressed="true"` y ✓.
- **Ajustes permanentes:** en la pestaña Horarios, justo antes del bloque “Centro de Actualizaciones y Resincronización” (`index.html` ≈ l. 1278), una tarjeta “🎨 Apariencia” con las mismas 4 opciones en grid 2×2.
- Cargar `<script src="./js/temas.js">` antes de `app.js`; en `App.init()` llamar `if (window.Temas) Temas.init();` **antes** de `this.switchTab('plan')`.
- Enlaces directos que deben funcionar: `index.html?tema=actual`, `?tema=jardin`, `?tema=aurora`, `?tema=cuaderno`.

### 3.6 Mapa de componentes (selectores que cada tema debe estilizar)

Todos los selectores van prefijados con `html[data-theme="<id>"]` y dentro de `@media screen`.

| Componente | Selector(es) base | Notas |
|---|---|---|
| Fondo | `html`, `body`, `.app-bg-decor` | `body` → `background: transparent` en temas nuevos |
| Tarjeta nivel 1 | `.bg-white.rounded-3xl` | Cubre HTML y JS. Respetar bordes de estado de color (`border-emerald-300/90`, `border-amber-*`, `border-rose-*`): **no** sobrescribir `border-color` si la tarjeta tiene una clase de borde que no sea `border-sage-*`. Usar `:not([class*="border-emerald"]):not([class*="border-amber"]):not([class*="border-rose"]):not([class*="border-sky"])` o equivalente. |
| Tarjeta destacada (degradado) | `.bg-gradient-to-r.text-white` | Re-colorear con los degradados del tema (§4). |
| Tarjeta suave degradada | `.bg-gradient-to-r.from-sage-50` | |
| Panel interno | `.rounded-2xl.bg-sage-50`, `.rounded-2xl[class*="bg-sage-50/"]`, `.rounded-2xl.bg-slate-50` | Segundo nivel: más plano que la tarjeta. |
| Encabezado | `#app-top-chrome header` | |
| Barra inferior | `#bottom-nav`, `#bottom-nav button`, `#bottom-nav button[aria-current="page"]` | **Usar `aria-current`**, no las clases que alterna `app.js`. |
| Menú de subsecciones | `#plan-menu-trigger`, `#plan-menu-panel`, `.plan-subtab-btn` | |
| Botón primario | `.btn-primary`, `button.bg-sage-600`, `button.bg-emerald-600` | Estado `:active` táctil. |
| Botón secundario | `.btn-secondary`, `button.bg-sage-100`, `button.bg-slate-100` | |
| Segmentado (semanas) | `#week-btn-0`, `#week-btn-1` y su contenedor | El activo tiene `bg-sage-600`. |
| Selector de días | `#day-selector button` | |
| Chips/opciones del diario | botones dentro de `#view-diario` con `rounded-full` / `rounded-xl` | Revisar `diario.js` para las clases de seleccionado. |
| Campos | `#view-diario, #view-horarios, #view-agua` → `input, select, textarea` | Mantener `font-size: 16px` en móvil. |
| Modal de receta | `#recipe-modal > div` | |
| Toast | `#toast > div` | |
| Títulos | `main h2`, `main h3` | |
| Interruptores | `#diarrhea-toggle`, `#pantry-mode-toggle` | Solo color; no tocar el `translate` del knob. |

> [!TIP]
> Antes de escribir los temas, el ejecutor debe inventariar en `js/*.js` las clases reales de tarjetas, chips y botones (`Select-String -Path js\*.js -Pattern 'rounded-3xl|rounded-full|bg-sage-600'`) y ajustar los selectores. Si algún componente generado por JS no se puede alcanzar sin un selector frágil, se permite **agregar una clase semántica** (`app-card`, `app-chip`, `app-hero-card`) en la cadena de plantilla, sin cambiar nada más.

### 3.7 Service Worker

Agregar `./css/temas-base.css`, `./css/tema-jardin.css`, `./css/tema-aurora.css`, `./css/tema-cuaderno.css` y `./js/temas.js` a `ASSETS_TO_CACHE` y subir `CACHE_NAME` a `plan-carito-v11`.

**Commit:** `feat(temas): infraestructura de temas y selector de estilos`

---

## 4. Las tres propuestas

Cada propuesta define: tokens, fondo, superficies, tipografía, componentes clave, movimiento. Los valores son el punto de partida; el ejecutor puede afinar ±10 % si mejora el contraste o la armonía, documentándolo en un comentario.

### 4.A · Jardín Sereno (`css/tema-jardin.css`)

**Sensación:** un jardín por la mañana. Calma, calidez, profundidad suave. La evolución más natural del diseño actual.

| Token | Valor |
|---|---|
| Fondo base (`html`) | `#FAF7F2` (crema cálido) |
| Fondo decorativo | 3 manchas `radial-gradient` grandes y difusas: menta `#CDE8DC` (arriba-izq.), durazno `#FBD9C4` (centro-der.), lavanda `#E4DEF5` (abajo-izq.), cada una ~45–60 vmax, opacidad 0.55–0.7 |
| Paleta `sage` | Igual a la actual, salvo `--sage-600: 63 122 102` (`#3F7A66`) y `--sage-50: 243 247 244` |
| Acentos por pestaña | Plan `#4F8E78` · Diario `#8B7FC7` · Agua `#3B9AD9` · Horarios `#E08A5B` |
| Superficie tarjeta | `#FFFFFF`, borde `rgba(255,255,255,.7)` (casi invisible) |
| Sombra tarjeta | `0 1px 2px rgba(52,64,56,.04), 0 4px 12px rgba(52,64,56,.06), 0 18px 36px -12px rgba(52,64,56,.14)` |
| Panel interno | `#F3F7F4` + `box-shadow: inset 0 1px 2px rgba(52,64,56,.05)` |
| Radio | Tarjeta `1.75rem`, panel `1.25rem` |
| Títulos | **Fraunces** 600, `letter-spacing: -0.01em`; `h2` +1 paso de escala (≈1.25rem móvil) |
| Cuerpo | Inter (sin cambio) |

Componentes:
- **Hero:** tarjeta con degradado suave del acento de la pestaña al crema (`linear-gradient(135deg, color-mix(in srgb, var(--tab-accent) 22%, white), #FFFFFF)`), saludo en Fraunces 1.6rem, fecha en `text-slate-600`, chips blancos con sombra mínima. Un emoji decorativo grande (🌿) semitransparente en la esquina.
- **Encabezado:** fondo `rgba(250,247,242,.8)` + `backdrop-filter: blur(12px)`, sin borde inferior; sombra solo al hacer scroll es opcional (no obligatorio).
- **Barra inferior flotante:** `left/right: 12px; bottom: calc(10px + safe-area)`, `border-radius: 28px`, fondo blanco, sombra grande (`0 12px 32px -8px rgba(52,64,56,.25)`). Activo: pastilla con `background: color-mix(in srgb, var(--tab-accent) 16%, white)`, texto del acento, ícono `scale(1.15)`. Ajustar `--nav-h`/`padding-bottom` del body para que nada quede tapado.
- **Tarjetas destacadas:** degradados más ricos con brillo: Día en pantalla `#3F7A66 → #2E8A86`, Hidratación `#3B9AD9 → #2BA59A`, índigo `#5B5FC7 → #2E7F86`. Sombra de color: `0 14px 28px -12px <color 55%>`.
- **Botón primario:** degradado vertical `sage-500 → sage-600`, sombra de color `0 6px 14px -4px rgba(63,122,102,.45)`, `:active { transform: translateY(1px); }`.
- **Títulos de sección (`main h2`):** pequeño trazo de acento a la izquierda (4×18 px, `var(--tab-accent)`, radio completo) vía `::before`.
- **Movimiento:** al mostrar una vista, tarjetas de nivel 1 entran con `opacity 0→1` + `translateY(8px→0)` en 300 ms, escalonado con `nth-child` hasta 6 (desactivado con `prefers-reduced-motion`).

### 4.B · Aurora de Vidrio (`css/tema-aurora.css`)

**Sensación:** luminosa, moderna, con color. Tarjetas como cristal esmerilado flotando sobre una aurora pastel.

| Token | Valor |
|---|---|
| Fondo base (`html`) | `#EEF6F4` |
| Fondo decorativo | Malla de 4 `radial-gradient`: menta `#A8E6CF`, cielo `#A9D8F5`, lila `#D7C6F2`, durazno `#FFD8C2`, saturados y grandes. Opcional: animación lenta (`background-position`, 40 s, alterna) desactivada con `prefers-reduced-motion` |
| Paleta `sage` (menta-teal vívida) | 50 `239 250 246` · 100 `213 242 232` · 200 `171 229 210` · 300 `120 209 182` · 400 `69 184 151` · 500 `36 153 122` · 600 `27 125 101` · 700 `24 100 82` · 800 `22 80 68` · 900 `20 63 55` |
| Acentos por pestaña | Plan `#24997A` · Diario `#8A6FD6` · Agua `#2B8FD8` · Horarios `#F08A5D` |
| Superficie tarjeta | `rgba(255,255,255,.62)` + `backdrop-filter: blur(18px) saturate(160%)` |
| Borde tarjeta | `1px solid rgba(255,255,255,.75)` |
| Sombra tarjeta | `0 8px 32px rgba(31,64,80,.10), inset 0 1px 0 rgba(255,255,255,.85)` |
| Panel interno | `rgba(255,255,255,.5)`, **sin** blur (rendimiento), borde `rgba(255,255,255,.6)` |
| Radio | Tarjeta `1.5rem`, panel `1rem` |
| Tipografía | **Plus Jakarta Sans** en todo; títulos 700–800, `letter-spacing: -0.015em` |

Componentes:
- **Hero:** tarjeta de vidrio más opaca con un “orbe” de luz del color de acento detrás (pseudo-elemento con `filter: blur(30px)`), saludo 1.6rem 800, chips de vidrio.
- **Encabezado y barra inferior:** ambos de vidrio (`rgba(255,255,255,.55)` + blur 20 px). Barra inferior flotante tipo isla (como en A, radio 26 px). Activo: pastilla con degradado `#2FB38F → #2B8FD8`, texto e ícono blancos, `box-shadow: 0 6px 16px -4px rgba(43,143,216,.5)`.
- **Tarjetas destacadas:** degradados aurora: Día en pantalla `#1FA184 → #2B8FD8 → #7C6BD6`, Hidratación `#2B8FD8 → #36C2C2`, índigo `#6D5BD0 → #2B8FD8`. Brillo superior (`inset 0 1px 0 rgba(255,255,255,.35)`) y sombra de color.
- **Botón primario:** degradado `#24A588 → #2B8FB8`, texto blanco, sombra-brillo de color; `:hover` sube brillo 5 %; `:active` escala `0.98`.
- **Campos:** `rgba(255,255,255,.75)`, borde blanco, foco con anillo de acento.
- **Modal de receta:** hoja de vidrio (`rgba(255,255,255,.82)` + blur 24 px).
- **Respaldo obligatorio:** `@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)))` → superficies `rgba(255,255,255,.92)`. Incluir siempre el prefijo `-webkit-backdrop-filter` (Safari iOS).

> [!WARNING]
> **Contraste y rendimiento.** El texto sobre vidrio debe cumplir AA (4.5:1) en el punto **más brillante** del fondo; si no, subir la opacidad de la tarjeta a `.72`. Aplicar `backdrop-filter` solo a tarjetas de nivel 1, encabezado, barra y modal (nunca a elementos de lista repetidos), para no trabar celulares modestos.

### 4.C · Cuaderno Cálido (`css/tema-cuaderno.css`)

**Sensación:** un recetario/diario personal hecho a mano. Cálido, con personalidad, táctil. Es la propuesta más distinta.

| Token | Valor |
|---|---|
| Fondo base (`html`) | `#F7F1E6` (papel) |
| Fondo decorativo | Grano de papel: SVG `feTurbulence` como `data:` URI, opacidad 0.05–0.07, `background-size: 180px` |
| Tinta (bordes y sombras sólidas) | `#2B2620` |
| Paleta `sage` → **oliva** | 50 `245 244 234` · 100 `233 232 211` · 200 `214 212 176` · 300 `186 184 132` · 400 `154 154 94` · 500 `122 125 67` · 600 `95 100 52` · 700 `74 78 42` · 800 `58 61 35` · 900 `46 48 29` |
| Acentos | Terracota `#D9774B` · Mostaza `#E8B04B` · Petróleo `#2F6F73` · Ciruela `#8E5A8C` |
| Acentos por pestaña | Plan terracota · Diario ciruela · Agua petróleo · Horarios mostaza |
| Superficie tarjeta | `#FFFCF6` |
| Borde tarjeta | `1.5px solid rgba(43,38,32,.88)` |
| Sombra tarjeta | Sólida, sin difuminado: `4px 4px 0 rgba(43,38,32,.88)` |
| Panel interno | `#F4EDE0`, borde `1px dashed rgba(43,38,32,.35)` |
| Radio | Tarjeta `1.25rem`, panel `0.875rem`, botones `0.75rem` |
| Títulos | **DM Serif Display** 400, tamaño +1 paso; etiquetas pequeñas en Nunito 800 mayúsculas con `letter-spacing: .08em` |
| Cuerpo | **Nunito** 400–700 (redondeada y amable) |

Componentes:
- **Hero:** bloque terracota sólido (`#D9774B`) con texto crema `#FFF8EC`, borde y sombra de tinta, `transform: rotate(-0.6deg)`; emoji grande decorativo (🥣) al 15 % de opacidad, rotado, en la esquina. Chips tipo etiqueta crema con borde de tinta.
- **Encabezado:** fondo papel `#F7F1E6` sólido, borde inferior `2px solid #2B2620`; el cuadro del emoji 🥣 con fondo mostaza y borde de tinta.
- **Barra inferior:** fondo `#FFFCF6`, borde superior `2px` tinta; activo: botón con fondo del acento de la pestaña (al 85 %), borde `1.5px` tinta y sombra sólida `2px 2px 0`.
- **Tarjetas destacadas:** colores planos saturados en lugar de degradados: Día en pantalla oliva `#5F6434`, Hidratación petróleo `#2F6F73`, índigo → ciruela `#8E5A8C`; texto crema; borde y sombra de tinta.
- **Botones (todos):** borde `1.5px` tinta + sombra sólida `3px 3px 0`; `:active { transform: translate(2px, 2px); box-shadow: 1px 1px 0 … }` (sensación de “presionar” papel). Primario = terracota con texto crema; secundario = crema.
- **Títulos `main h2`:** subrayado tipo marcador: `background: linear-gradient(transparent 62%, rgba(232,176,75,.55) 62%)` con `display: inline` y `box-decoration-break: clone`.
- **Chips del diario seleccionados:** fondo mostaza claro `#F6DFA8`, borde tinta, ✓.
- **Modal:** hoja papel con borde de tinta y sombra sólida `6px 6px 0`.

> [!NOTE]
> El texto `text-white` sobre fondos terracota/oliva/petróleo debe verificarse con AA; si terracota `#D9774B` no llega a 4.5:1 con crema para texto pequeño, oscurecer a `#C2633A` (usar el oscuro para fondos con texto y el claro para decoración).

**Commits:** uno por tema: `feat(temas): propuesta A Jardín Sereno`, `…B Aurora de Vidrio`, `…C Cuaderno Cálido`.

---

## 5. Reglas de calidad (aplican a los 3 temas)

1. **Accesibilidad:** texto normal ≥ 4.5:1, texto grande/íconos ≥ 3:1; foco visible (`:focus-visible`) con el color del tema; objetivos táctiles ≥ 44 px se conservan.
2. **Estados de salud intactos:** los colores semánticos (ámbar = modo diarrea/precaución, rosa/rojo = alerta, esmeralda = alacena/OK, cielo = agua) **no** se re-mapean; solo se armonizan sombras y bordes.
3. **Sin desbordes:** probar 375, 390, 430 y 768 px de ancho. La barra flotante (A/B) no debe tapar contenido ni el toast (`.app-toast`).
4. **`prefers-reduced-motion`:** sin animaciones de entrada ni de fondo.
5. **Impresión:** idéntica a la actual (todo tema dentro de `@media screen`; `.app-bg-decor`, `#app-hero` y `#theme-fab` con `no-print`).
6. **Sin errores en consola** y `tests/requerimientos.test.html` + `tests/verificar-nutricion.html` siguen pasando.
7. **Iframe de Google Sites:** el banner `#iframe-notice-banner` sigue visible y legible en los 4 temas.

---

## 6. Verificación y entrega para que la usuaria compare

1. Servir la app localmente (p. ej. `python -m http.server 8080` desde la raíz) o abrir `index.html` directo. Recordar que el CDN de Tailwind y Google Fonts requieren red.
2. Para **cada tema** (`actual`, `jardin`, `aurora`, `cuaderno`) tomar capturas a **390 px** de ancho de:
   - Plan → Rotación semanal (con la tarjeta “Día en pantalla” y al menos una comida visible)
   - Plan → Mis Metas y Salud
   - Diario
   - Agua
   - Horarios (incluida la tarjeta “Apariencia”)
   - Modal de receta abierto
   - Plan con **Modo diarrea activado**
3. Guardar en `docs/propuestas-visuales/<tema>-<vista>.png` (p. ej. `jardin-agua.png`).
4. Crear `docs/propuestas-visuales/COMPARATIVA.md` con una tabla por vista (columnas: Actual | A | B | C) incrustando las capturas, y debajo de cada propuesta: 3 puntos fuertes, 2 riesgos y nota de rendimiento.
5. Listar en la respuesta final los enlaces directos `index.html?tema=jardin`, `?tema=aurora`, `?tema=cuaderno`, y explicar el botón 🎨 para cambiar en vivo.
6. **No** hacer push ni merge a `main`; dejar la rama `rediseno-visual` lista para revisión.

**Commit:** `docs: comparativa visual de las 3 propuestas`

---

## 7. Consolidación (NO EJECUTAR hasta que la usuaria elija)

Cuando la usuaria elija una propuesta (o una mezcla, p. ej. “A con la barra de B”):

1. Hacer del tema elegido el valor por defecto (script de `<head>` y `Temas`), o integrarlo directamente en `styles.css` si se decide no conservar el selector.
2. Borrar los CSS de los temas descartados y sus fuentes del `<link>` de Google Fonts.
3. Retirar el botón flotante `#theme-fab` (marcado como TEMPORAL). Decidir con la usuaria si la tarjeta “Apariencia” se queda (p. ej. para “Actual” vs. elegido).
4. Actualizar `theme-color` en `index.html` y `theme_color`/`background_color` en `manifest.json`; regenerar íconos si cambian los colores.
5. Actualizar `sw.js` (lista de archivos y `CACHE_NAME`) y la sección de diseño en `README.md`.

---

## 8. Checklist del ejecutor

- [ ] Rama `rediseno-visual` creada
- [ ] Paleta `sage` en variables; tema `actual` idéntico al original (verificado visualmente)
- [ ] Script anti-parpadeo, fuentes, `.app-bg-decor`, `#app-hero`, `data-tab`
- [ ] `js/temas.js` con FAB, hoja de selección accesible, tarjeta “Apariencia” y `?tema=`
- [ ] `sw.js` actualizado (`v11`)
- [ ] Propuesta A · Jardín Sereno
- [ ] Propuesta B · Aurora de Vidrio (con respaldo sin `backdrop-filter`)
- [ ] Propuesta C · Cuaderno Cálido
- [ ] Reglas de calidad §5 verificadas en 375/390/430/768 px
- [ ] Capturas + `COMPARATIVA.md`
- [ ] Respuesta final con enlaces `?tema=` e instrucciones del botón 🎨
