# Plan de Carito — Especificación del Proyecto para Agente (Antigravity)

## 1. Contexto y Propósito
**Plan de Carito** es una aplicación web ligera y amigable (*mobile-first*) creada para acompañar a Carito durante su recuperación de colitis mediante una dieta blanda de 5 comidas diarias.

El objetivo principal es ofrecer una herramienta **sin fricción, visualmente tranquila y rápida de usar desde celular o tablet**, que le ayude a llevar su plan alimenticio, registrar sus síntomas sin esfuerzo, controlar su hidratación y mantener sus horarios.

---

## 2. Arquitectura de Despliegue (Google Sites + GitHub Pages)
Para que tú (el agente de Antigravity) puedas modificar, versionar y desplegar actualizaciones directamente desde código sin depender del editor visual limitado de Google Sites, el proyecto usará una **arquitectura híbrida**:

1. **Fuente de verdad y hosting (GitHub + GitHub Pages):**
   * Todo el código fuente (HTML, CSS, JS, assets y archivos PWA) vivirá en este repositorio de GitHub y se publicará automáticamente mediante **GitHub Pages**.
   * **Requisito técnico:** Usar siempre **rutas relativas** (`./css/styles.css`, `./js/app.js`, etc.) para evitar errores al alojarse en un subdirectorio como `https://<usuario>.github.io/<repositorio>/`.
2. **Google Sites como fachada / enlace principal:**
   * La página actual de Google Sites se mantendrá únicamente como punto de entrada/dominio conocido por la usuaria, incrustando la URL de GitHub Pages a pantalla completa (vía *Insertar > Incorporar > Por URL*).
3. **Consideración crítica sobre iframes y acceso directo (PWA):**
   * Al estar incrustada dentro de un `<iframe>` de Google Sites, algunas funciones del navegador (como instalar la PWA en la pantalla de inicio o la persistencia de `localStorage` en navegadores con bloqueo estricto de cookies de terceros como Safari) pueden verse restringidas.
   * **Solución requerida en la UI:** Detectar si la app está corriendo dentro de un `iframe` (`window.self !== window.top`). Si es así, mostrar un banner discreto y amigable en la parte superior o en la sección de horarios con un botón **"Abrir en pantalla completa / Guardar como App"** que abra la URL directa de GitHub Pages (`target="_blank"`), garantizando así el funcionamiento completo de `localStorage`, descargas `.ics` e instalación en pantalla de inicio.

---

## 3. Stack Tecnológico y Principios de Diseño
* **Stack:** HTML5, CSS3 y JavaScript modular (Vanilla JS) sin necesidad de compilación compleja ni backend, para despliegues inmediatos en GitHub Pages.
* **Persistencia:** `localStorage` del navegador (privado, local, sin login ni servidor). Implementar un módulo centralizado (`storage.js`) con manejo seguro de errores (`try/catch`) en caso de restricciones de iframe.
* **Diseño UI/UX:**
  * **Enfoque:** *Mobile-first* (optimizado para usarse con una mano en celular y cómodo en tablet).
  * **Estética:** Colores suaves y relajantes (tonos menta, azul pastel, blanco cálido, texto gris oscuro legible), bordes redondeados, tarjetas limpias y microinteracciones suaves.
  * **Tono:** Español cálido, cercano y de apoyo (evitar lenguaje clínico frío).
  * **Navegación:** Barra de navegación inferior fija estilo app móvil con 4 pestañas principales: **Plan**, **Diario**, **Agua** y **Horarios**.

---

## 4. Alcance Funcional — Fase 1 (Prioridad Actual)

### Módulo 1: Plan de 5 Comidas (`plan-comidas.js`)
* Vista interactiva del plan diario de dieta blanda dividido en 5 momentos:
  1. Desayuno
  2. Colación 1
  3. Comida
  4. Colación 2
  5. Cena
* Tarjetas desplegables/acordeón o pestañas limpias con espacio estructurado (en un archivo JSON o objeto JS fácil de editar) para cargar y actualizar las opciones de cada comida.

### Módulo 2: Diario de Síntomas Interactivo (`diario.js`)
Diseñado para llenarse en menos de 1 minuto. **La mayoría de las respuestas deben ser enumeradas/interactivas** (escalas, chips seleccionables, botones de opción) y dejar los campos de texto libre estrictamente como **opcionales**.

Debe incluir 3 bloques (pueden ser pestañas internas o secciones colapsables):
1. **¿Cómo despertaste hoy? (Check-in de la mañana):**
   * Nivel de malestar al despertar: Escala interactiva del `1` (Muy bien, sin molestias) al `5` (Malestar fuerte).
   * Síntomas al despertar *(selección múltiple con chips)*: Ninguno, Inflamación/gases, Cólico leve, Dolor intenso, Náuseas, Acidez, Poca energía.
   * Calidad de sueño *(selección única)*: Bien y de corrido, Me desperté por malestar, Dormí poco o inquieta.
2. **Registro de comidas y tolerancia:**
   * Momento del día *(selección única)*: Desayuno, Colación 1, Comida, Colación 2, Cena.
   * ¿Cómo te cayó? Escala interactiva del `1` (Excelente, cero pesadez) al `5` (Me inflamó o cayó mal).
   * Síntomas posteriores *(selección múltiple con chips)*: Ninguno, Pesadez, Inflamación, Cólico, Urgencia para ir al baño, Reflujo.
   * *¿Qué comiste exactamente? (Campo de texto corto, opcional).*
3. **Espacio libre (Opcional):**
   * Apartado exclusivo de texto libre (`<textarea>`) para notas del día, medicamentos extra o estado de ánimo.
4. **Historial y exportación:**
   * Lista cronológica de registros guardados en `localStorage` con fecha y hora automática, con opción de eliminar algún registro por error.
   * Botón **"Copiar resumen para el médico"** (copia al portapapeles un texto limpio de los últimos días) y/o descarga en CSV.

### Módulo 3: Contador de Hidratación (`hidratacion.js`)
* Meta diaria configurable (valor por defecto: `8` vasos/tazas).
* Barra de progreso visual con mensajes motivadores dinámicos según el avance.
* Contadores independientes (`-` / `+`) para:
  * **Agua natural** (vasos de 250 ml)
  * **Té de manzanilla / infusión** (tazas tibias)
  * **Suero oral** (vasos pequeños)
* Guardado automático por fecha (`YYYY-MM-DD`) en `localStorage`, con reinicio automático al cambiar de día y botón manual de reinicio.

### Módulo 4: Horarios, Recordatorios y Acceso Directo (`horarios.js` + PWA)
* Lista visual de horarios sugeridos para las 5 comidas y toma de medicamentos (editables por la usuaria y guardados en `localStorage`).
* **Generador de recordatorios (`.ics`):** Botón que genera y descarga dinámicamente un archivo `.ics` con eventos diarios recurrentes (`RRULE:FREQ=DAILY`) y alarmas (`VALARM`, 10 min antes) para importarlos directo al calendario nativo de Android o iOS.
* **Soporte PWA y acceso directo:**
  * Incluir `manifest.json` (con `display: "standalone"`, colores del tema e íconos) y un `sw.js` básico para carga rápida.
  * Incluir una guía visual corta y desplegable dentro de la app: *"📲 Cómo agregar esta página como app en tu celular o tablet"* con instrucciones para Android (Chrome) y iPhone/iPad (Safari).

---

## 5. Estructura Sugerida del Repositorio

```text
plan-carito/
├── index.html               # Contenedor principal y navegación inferior
├── manifest.json            # Configuración PWA
├── sw.js                    # Service Worker básico
├── PLAN_DE_CARITO_AGENT.md  # Este documento de contexto
├── assets/
│   ├── icon-192.png         # Ícono PWA 192x192
│   └── icon-512.png         # Ícono PWA 512x512
├── css/
│   └── styles.css           # Estilos mobile-first y variables de color
└── js/
    ├── app.js               # Enrutador de pestañas y detección de iframe
    ├── storage.js           # Capa segura de localStorage y exportación
    ├── plan-comidas.js      # Datos y vista de las 5 comidas
    ├── diario.js            # Lógica del diario interactivo e historial
    ├── hidratacion.js       # Contador de hidratación con reinicio diario
    └── horarios.js          # Agenda editable y generador de archivo .ics
```

---

## 6. Hoja de Ruta — Futuras Actualizaciones (Fase 2)
*No implementar todavía, pero mantener la arquitectura modular preparada para agregar estas funciones en futuras ramas:*
* **Semáforo de alimentos:** Buscador/tabla filtrable (Permitidos, Probar poco a poco, Evitar por ahora).
* **Recetario "sin esfuerzo":** Recetas de menos de 15 minutos en tarjetas desplegables.
* **Generador "¿Qué como hoy?":** Selector aleatorio de opciones de dieta blanda por momento del día.
* **Lista de compras básica:** Checklist interactivo de ingredientes de la semana.
* **Bienestar emocional:** Rincón antiestrés (audios/enlaces de respiración) y botón de "Necesito ánimo" con enlace prellenado a WhatsApp.

---

## 7. Instrucciones de Trabajo para el Agente
1. Construye primero el esqueleto completo de la **Fase 1** asegurando que funcione sin errores en vista móvil (`375px` a `430px`) y tablet.
2. Verifica que todas las rutas sean relativas para compatibilidad total con GitHub Pages.
3. Incluye datos de ejemplo realistas y suaves para el plan de 5 comidas (marcados claramente en el código para que el creador pueda reemplazarlos fácilmente con la dieta exacta de Carito).
4. Mantén el código limpio, comentado en español y sin dependencias externas pesadas (si usas íconos, preferir SVG inline o emojis bien estilizados para máxima velocidad de carga).