# Plan de Implementación — Perfil de Salud, Requerimientos y Recomendaciones Personalizadas

> **Para el agente ejecutor.** Este documento extiende `especificaci_n_del_proyecto_para_antigravity.md`. Respeta todas sus reglas (Vanilla JS, sin backend, rutas relativas, `localStorage` vía `Storage`, mobile-first, español cálido, código comentado en español). Lee primero `js/app.js`, `js/storage.js`, `js/hidratacion.js`, `js/diario.js` y la sección de ajustes de `index.html` (≈ líneas 1180–1258) antes de editar.

---

## Decisiones confirmadas por el usuario (2026-12-01)

| Tema | Decisión |
|---|---|
| Usuaria | La app **sigue siendo solo para Carito**. Se mantiene el nombre "Plan de Carito" y los textos en femenino. El perfil trae `sexo: 'mujer'` por defecto, aunque sigue siendo editable para no dejar fijas las fórmulas. |
| Ubicación del perfil | En la **sección de ajustes existente** (junto a "Resincronizar"). **No** se agrega una 5.ª pestaña. |
| Nutrición por receta | **Sí**: agregar **calorías, proteína** y un **consejo de impacto positivo/negativo** a las 64 recetas (ver §5.7, ahora obligatorio). |
| Indicaciones médicas | **No hay** metas ni restricciones del médico. Se usan los valores calculados; **no** hace falta el campo "Meta indicada por mi médico". |

---

## 0. Objetivo

Permitir que Carito capture **sexo, edad, peso, altura, nivel de actividad y fase de recuperación**, y que la app calcule de forma local:

1. Sus **requerimientos estimados** (energía, proteína, agua, fibra, micronutrientes clave).
2. **Recomendaciones personalizadas** (tarjetas) basadas en el perfil + datos que ya registra (diario de síntomas, hidratación).
3. **Señales de alerta** que sugieran acudir al médico.

> [!IMPORTANT]
> La app **no diagnostica ni prescribe**. Todo resultado se muestra como *"estimación orientativa"* con el texto fijo: *"Estas cifras son una guía general. Tu médico o nutrióloga puede ajustarlas a tu caso."* Nunca se recomiendan dosis de suplementos ni cambios de medicamentos.

---

## 1. Fuentes de referencia (usar estas fórmulas y valores, no inventar otros)

| Tema | Referencia | Valor a implementar |
|---|---|---|
| Gasto energético basal | Mifflin-St Jeor (1990) | Hombre: `10·kg + 6.25·cm − 5·edad + 5` · Mujer: `10·kg + 6.25·cm − 5·edad − 161` |
| Factor de actividad | FAO/OMS (simplificado) | Sedentario 1.2 · Ligero 1.375 · Moderado 1.55 · Activo 1.725 |
| Energía en EII/colitis | ESPEN Guideline IBD (Bischoff et al., 2020/2023) | Rango de contraste: 30–35 kcal/kg/día; el gasto en reposo no suele estar elevado |
| Proteína en EII | ESPEN IBD | Brote activo: 1.2–1.5 g/kg · Remisión: 1.0 g/kg |
| Proteína ≥ 65 años | ESPEN Geriatría / PROT-AGE | 1.0–1.2 g/kg (mínimo 1.2 si está en recuperación/brote) |
| IMC | OMS | <18.5 bajo · 18.5–24.9 normal · 25–29.9 sobrepeso · ≥30 obesidad |
| IMC bajo en mayores | GLIM (2019) | Riesgo si IMC <20 (<70 años) o <22 (≥70 años) |
| Pérdida de peso relevante | GLIM | >5 % en ≤6 meses o >10 % en >6 meses (alerta suave a partir de 5 % en 1 mes) |
| Agua total | EFSA (2010) | Mujer 2.0 L/día · Hombre 2.5 L/día (≈80 % proviene de bebidas) |
| Fibra | IOM/NASEM DRI | 14 g por cada 1 000 kcal (solo en remisión; en brote → priorizar fibra soluble, sin meta numérica) |
| Micronutrientes | IOM/NASEM DRI | Ver tabla §3.6 |
| Sueño | AASM / National Sleep Foundation | 18–64 a: 7–9 h · ≥65 a: 7–8 h |
| Actividad física | OMS 2020 | 150–300 min/sem moderada *cuando se sienta bien*; en brote solo caminatas cortas suaves |

El agente puede verificar estas cifras con búsqueda web antes de codificarlas; si encuentra una versión más reciente de la guía, documentarlo en un comentario con la fuente.

---

## 2. Datos del perfil (nuevo)

Clave de `localStorage`: **`perfil_salud`** (usar siempre `Storage.get/set`).

```js
// Estructura del perfil (todos los campos opcionales excepto los marcados *)
{
  version: 1,
  nombre: 'Carito',              // para saludos
  sexo: 'mujer' | 'hombre',      // * (biológico, necesario para las fórmulas)
  fechaNacimiento: '1994-05-10', // * (se calcula la edad; alternativa: edad numérica)
  alturaCm: 160,                 // * 120–220
  pesoKg: 60,                    // * 30–250 (último peso; también se guarda en historial)
  pesoHabitualKg: 63,            // peso antes de enfermar (para detectar pérdida)
  actividad: 'sedentario' | 'ligero' | 'moderado' | 'activo',
  fase: 'brote' | 'recuperacion' | 'remision',   // * “¿Cómo está tu colon estas semanas?”
  objetivo: 'mantener' | 'recuperar_peso' | 'bajar_suave',
  condiciones: ['embarazo','lactancia','renal','cardiaca','diabetes','hipertension'], // chips
  medicamentos: ['sulfasalazina','metotrexato','corticoides','mesalazina','ninguno'], // chips opcionales
  actualizado: '2026-12-01T15:30:00'
}
```

Historial de peso: clave **`perfil_peso_historial`** → `[{ fecha: 'YYYY-MM-DD', kg: 60.2 }, ...]` (máximo 1 registro por día; sobrescribir el del mismo día).

### Reglas de exclusión (no calcular, mostrar mensaje amable de "consulta con tu médico")
- Edad < 18 años.
- `embarazo` o `lactancia` seleccionados → no mostrar cifras de energía/proteína; sí mostrar hidratación con aviso.
- `renal` → **no** mostrar meta de proteína elevada ni de agua (pueden estar restringidas).
- `cardiaca` → **no** mostrar meta de agua.
- IMC < 16 → ocultar cifras y mostrar alerta prioritaria de valoración médica.
- `diabetes` → mostrar cifras pero añadir tarjeta de "distribuye carbohidratos en las 5 comidas y consulta tu plan con tu médico".

---

## 3. Motor de cálculo — `js/requerimientos.js` (nuevo, funciones puras)

Exponer `window.Requerimientos` con funciones **puras y testeables** (sin tocar el DOM):

### 3.1 Básicos
- `calcularEdad(fechaNacimiento, hoy = new Date())`
- `calcularIMC(kg, cm)` → `kg / (m²)`, redondeo a 1 decimal + `categoriaIMC(imc, edad)` (aplica umbrales GLIM para ≥70).
- `pesoReferencia(perfil)`: si IMC ≥ 30 usar **peso ajustado** = `pesoIdeal + 0.25·(peso − pesoIdeal)`, con `pesoIdeal = 22 · m²`; si no, el peso actual. Usar este peso para proteína y agua.

### 3.2 Energía
```
TMB = Mifflin-St Jeor
GET = TMB × factorActividad
Ajustes:
  - objetivo 'recuperar_peso' o pérdida de peso detectada (§3.7) → GET + 300 a +500 kcal (mostrar rango)
  - objetivo 'bajar_suave' → GET × 0.85, NUNCA por debajo de TMB, y DESHABILITADO si fase = 'brote' o 'recuperacion'
Mostrar además el rango de contraste ESPEN: 30–35 kcal × kg.
Redondear a múltiplos de 50 kcal.
```

### 3.3 Proteína
```
brote         → 1.2–1.5 g/kg
recuperacion  → 1.2–1.3 g/kg
remision      → 1.0 g/kg  (≥65 años: 1.0–1.2)
Distribución sugerida en 5 tiempos: 25 % desayuno, 10 % colación 1, 30 % comida, 10 % colación 2, 25 % cena.
Mostrar equivalentes caseros (ej. 1 huevo ≈ 6 g, 30 g de pechuga de pollo ≈ 7 g, 30 g de queso panela ≈ 5–6 g, ½ lata de atún ≈ 12 g).
```

### 3.4 Hidratación (integración directa con `hidratacion.js`)
```
mlBase  = pesoReferencia × 30 ml   (límites: mín 1 500 ml, máx 3 000 ml)
mlBase  = max(mlBase, mujer 1 600 / hombre 2 000)  // 80 % del valor EFSA, proveniente de bebidas
+ 500 ml si actividad 'activo'
vasos   = Math.ceil(mlBase / 250)
Extra por diarrea: “+1 vaso de suero oral por cada evacuación líquida” (texto, no suma automática salvo que se implemente §5.3).
```
Ejemplo: mujer 60 kg → 1 800 ml → **8 vasos**. Hombre 80 kg → 2 400 ml → **10 vasos**.

### 3.5 Fibra
- `remision`: `14 g × GET/1000` con mensaje "aumenta poco a poco (≈ +3–5 g por semana) observando cómo te cae en el diario".
- `brote` / `recuperacion`: sin cifra; tarjeta "prioriza fibra soluble (avena cocida, plátano maduro, manzana/pera cocidas y peladas, papa/camote sin cáscara) y evita cáscaras, semillas y crudos por ahora".

### 3.6 Micronutrientes clave en colitis (solo informativo, "pide a tu médico revisar en tus análisis")
| Nutriente | Mujer 19–50 | Mujer 51+ | Hombre 19–70 | Hombre 71+ | Por qué importa en colitis |
|---|---|---|---|---|---|
| Hierro | 18 mg | 8 mg | 8 mg | 8 mg | Sangrado intestinal → anemia |
| Calcio | 1 000 mg | 1 200 mg | 1 000 mg | 1 200 mg | Menos lácteos / uso de corticoides |
| Vitamina D | 600 UI | 600 UI (800 ≥71) | 600 UI | 800 UI | Frecuente deficiencia en EII |
| Vitamina B12 | 2.4 µg | 2.4 µg | 2.4 µg | 2.4 µg | Absorción ileal afectada |
| Folato | 400 µg | 400 µg | 400 µg | 400 µg | Sulfasalazina y metotrexato lo reducen |
| Zinc | 8 mg | 8 mg | 11 mg | 11 mg | Pérdidas por diarrea |
| Magnesio | 310–320 mg | 320 mg | 400–420 mg | 420 mg | Pérdidas por diarrea |

Reglas: si `medicamentos` incluye `sulfasalazina` o `metotrexato` → resaltar folato. Si `corticoides` → resaltar calcio y vitamina D. Mostrar fuentes alimentarias **compatibles con dieta blanda** (ej. hierro: pollo, pavo, huevo, atún; calcio: queso panela, yogur deslactosado, tortilla de maíz nixtamalizado).

### 3.7 Tendencia de peso
- `cambioPeso(historial, perfil)` → % de cambio vs. hace 30 días y vs. `pesoHabitualKg`.
- Pérdida ≥ 5 % en 30 días, o ≥ 5 % vs. peso habitual → bandera `perdidaPeso: true` (activa ajuste de energía §3.2 y alerta §4).

### 3.8 Salida unificada
`Requerimientos.calcular(perfil, historialPeso)` devuelve:
```js
{ valido: true, motivosExclusion: [], edad, imc, categoriaImc, pesoRef,
  energia: { tmb, get, rango: [min, max], espen: [min, max] },
  proteina: { gPorKg: [min, max], gramos: [min, max], porTiempo: {desayuno:[..], ...} },
  agua: { ml, vasos }, fibra: { gramos | null, mensaje },
  micronutrientes: [...], banderas: { perdidaPeso, imcBajo, ... } }
```

---

## 4. Motor de recomendaciones — `js/recomendaciones.js` (nuevo)

Reglas declarativas fáciles de editar (estilo `MEAL_OPTIONS`):

```js
// Cada regla: id, categoría, prioridad (1 = alerta), condición(ctx) y texto cálido
{ id: 'hidra_baja_ayer', categoria: 'hidratacion', prioridad: 2,
  cuando: ctx => ctx.hidratacionAyer.pct < 60,
  titulo: 'Ayer te faltó un poquito de agua',
  texto: 'Prueba dejar un vaso tibio junto a tu cama y otro en tu bolsa. Pequeños sorbos cuentan 💧' }
```

`ctx` se arma con: perfil, resultado de `Requerimientos.calcular`, últimos 7 días del diario (`diario.js`), hidratación de ayer/hoy (`dieta_blanda_hidra_YYYY-MM-DD`) y hora actual. **Revisar las claves reales de `diario.js` antes de implementar.**

### Reglas mínimas a implementar (≈ 25)

**Alertas (prioridad 1, tarjeta destacada en tono cálido, nunca alarmista):**
- Pérdida de peso ≥ 5 % (§3.7) · IMC en riesgo (§1) · ≥ 3 días seguidos con malestar ≥ 4 en el diario · síntoma "Dolor intenso" 2+ veces en 7 días · hidratación < 50 % de la meta y síntomas de urgencia/diarrea el mismo día.
- Tarjeta fija de *"Busca atención médica si notas: sangre en las heces, fiebre, dolor que no cede, más de 6 evacuaciones al día, mareo u orina muy oscura."*

**Nutrición:** meta de proteína del día y en qué comida falta; fase brote → texturas suaves; remisión → reintroducción gradual (enlazar al futuro "Semáforo de alimentos"); recuperar peso → colaciones más densas (ej. agregar aguacate pequeño si se tolera, huevo, panela); ≥ 65 años → priorizar proteína en desayuno; diabetes → reparto de carbohidratos; micronutrientes según medicamentos.

**Hidratación:** meta personalizada; extra por diarrea/urgencia registrada hoy; actividad 'activo' → +500 ml.

**Descanso:** si "Dormí poco o inquieta" / "Me desperté por malestar" ≥ 3 de 7 días → higiene de sueño (cena 2–3 h antes de dormir, la cena actual es 9:00 PM → sugerir revisar horario en *Horarios*); horas recomendadas según edad.

**Actividad física:** brote → caminata suave 5–10 min si se siente bien; recuperación → 10–20 min después de comer; remisión → acercarse a 150 min/sem, ejercicios de fuerza ligera 2×/sem (protege músculo).

**Bienestar emocional:** malestar alto o notas con palabras como "estrés", "ansiedad", "triste" → respiración 4-7-8 / enlace al futuro "Rincón antiestrés".

**Hábitos de comida:** masticar despacio, porciones pequeñas en 5 tiempos, no acostarse justo después de cenar si hay reflujo registrado.

Mostrar **máximo 3–4 tarjetas** a la vez, ordenadas por prioridad, con botón "Ya lo vi" que las oculta por el día (`recomendaciones_ocultas_YYYY-MM-DD`).

---

## 5. Interfaz e integraciones

### 5.1 Formulario "Mi perfil" (en la sección de ajustes de `index.html`, junto a "Resincronizar")
- Llenable en < 1 minuto: chips para sexo/actividad/fase/objetivo/condiciones, `input type="number"` con `inputmode="decimal"` para peso y altura, steppers ±0.1 kg.
- Validación de rangos con mensajes amables. Botones: **Guardar**, **Borrar mi perfil** (con `confirm`).
- Aviso de privacidad: *"Tus datos se guardan solo en este dispositivo."*

### 5.2 Tarjeta "Tus metas de hoy" (arriba de la pestaña **Plan**)
- Si no hay perfil: invitación *"Cuéntame un poquito de ti para personalizar tus metas"* → abre el formulario.
- Si hay perfil: energía (rango), proteína (rango y reparto por tiempo), agua (vasos), IMC con categoría en lenguaje no estigmatizante, botón *"¿Cómo se calcula?"* (acordeón con fórmulas y fuentes), y debajo las tarjetas de recomendaciones.
- Botón rápido **"Registrar peso de hoy"** (sugerir pesarse 1 vez por semana, misma hora, en ayunas).

### 5.3 Hidratación
- En `hidratacion.js`, si existe perfil válido mostrar: *"Tu meta sugerida es N vasos — [Usar esta meta]"* (llama a `setGoal`; **no** sobrescribir automáticamente la meta manual).
- Si el diario de hoy registra "Urgencia para ir al baño", mostrar recordatorio de suero oral.
- Nota: `setGoal` limita a 20 vasos; es suficiente.

### 5.4 Diario / resumen para el médico
- Añadir al texto de "Copiar resumen para el médico" y al CSV: edad, peso actual, IMC, cambio de peso en 30 días, fase declarada y promedio de hidratación de los últimos 7 días.

### 5.5 Lenguaje
- La app es para Carito: **conservar los textos en femenino** y **no** crear un helper de género. El saludo usa `perfil.nombre` (por defecto `'Carito'`).

### 5.6 Carga de scripts
- En `index.html` agregar, **después de `storage.js` y antes de `app.js`**: `./js/perfil.js`, `./js/requerimientos.js`, `./js/recomendaciones.js`. Inicializar en `App.init()` con el mismo patrón `if (window.X) X.init();`.
- Añadir los nuevos archivos a la lista de caché de `sw.js` y **subir la versión del caché**.

### 5.7 Calorías, proteína e impacto de cada receta (OBLIGATORIO)

Las 64 recetas están definidas en dos lugares, con el mismo `id` (`d1`…`d12`, etc.):
- `js/plan-comidas.js` → `MEAL_OPTIONS` (título, descripción, `tip`, `hasDairy`, `fallbackId`).
- `js/recetas.js` → `RECETAS_DETALLE` (ingredientes **con cantidades**, pasos, tiempo). **Las cantidades de aquí son la base del cálculo.**

#### a) Datos nuevos — archivo `js/nutricion-recetas.js` (nuevo, para no inflar los archivos existentes)
```js
// Valores APROXIMADOS por porción completa (incluye té/acompañantes listados en la receta).
// Fuente: SMAE (Sistema Mexicano de Alimentos Equivalentes, 5.ª ed.) y USDA FoodData Central.
const NUTRICION_RECETAS = {
  d1: {
    kcal: 320,            // redondear a múltiplos de 10
    proteinaG: 15,        // redondear a enteros
    carbohidratosG: 30,   // opcional pero recomendado
    grasaG: 13,
    fibraG: 2.5,
    fibraTipo: 'soluble', // 'soluble' | 'mixta' | 'insoluble' — orienta en brote
    impacto: {
      positivo: 'El huevo aporta proteína completa para reparar tejido y la manzana cocida da pectina, que ayuda a dar consistencia a las evacuaciones.',
      precaucion: 'Si el huevo queda dorado o con mucho aceite puede causar pesadez; cocínalo a fuego bajo y casi sin grasa.',
      mejorEn: ['brote', 'recuperacion', 'remision'],   // fases en las que se recomienda
      evitarSi: []        // síntomas del diario que la desaconsejan hoy: 'diarrea','reflujo','gases','nauseas'
    }
  },
  // ... las 64 recetas
};
window.NUTRICION_RECETAS = NUTRICION_RECETAS;
```

#### b) Cómo calcular (el agente)
1. Recorrer cada receta de `RECETAS_DETALLE`, interpretar cada ingrediente con su cantidad y sumar sus valores con la tabla de referencia de abajo (o SMAE/USDA si un ingrediente no está en la tabla).
2. Si una receta no tiene detalle en `RECETAS_DETALLE` (hay ~40 bloques detectados frente a 64 opciones; **verificar**), estimar con la `desc` de `MEAL_OPTIONS` y marcarla `estimadoDesdeDescripcion: true`.
3. Hacer un script de verificación en la carpeta temporal (`scratch`) o en `tests/` que confirme: 64 ids presentes, sin ids sobrantes, `kcal` entre 80 y 800, `proteinaG` entre 0 y 60 y que `kcal ≈ 4·P + 4·C + 9·G` (±15 %) cuando haya macronutrientes.
4. Comentario en la cabecera del archivo: `// APROXIMADO — orientativo, no sustituye la valoración de una nutrióloga`.

**Tabla mínima de referencia** (por la cantidad indicada; confirmar con SMAE/USDA):

| Alimento | Cantidad | kcal | Proteína g |
|---|---|---|---|
| Huevo entero | 1 pieza (50 g) | 72 | 6.3 |
| Pan blanco de caja | 1 rebanada (25 g) | 67 | 2.3 |
| Tortilla de maíz | 1 pieza (30 g) | 64 | 1.7 |
| Queso panela | 30 g | 72 | 5.5 |
| Yogur natural deslactosado | ½ taza (120 g) | 70 | 4–5 |
| Pechuga de pollo cocida | 30 g | 47 | 8.8 |
| Pechuga de pavo (carnes frías) | 1 rebanada (20 g) | 22 | 3.5 |
| Atún en agua, escurrido | ½ lata (60 g) | 70 | 15 |
| Avena cruda | ½ taza (40 g) | 150 | 5 |
| Arroz blanco cocido | ½ taza (80 g) | 105 | 2 |
| Papa cocida | 1 mediana (150 g) | 130 | 3 |
| Camote cocido | ½ taza (100 g) | 86 | 1.6 |
| Plátano | ½ pieza (60 g) | 53 | 0.6 |
| Manzana pelada cocida | ½ pieza (80 g) | 40 | 0.2 |
| Calabacita cocida | ½ taza (90 g) | 15 | 1 |
| Zanahoria cocida | ½ taza (75 g) | 27 | 0.6 |
| Galleta María | 4 piezas (24 g) | 105 | 1.7 |
| Mayonesa ligera | 1 cdita (5 g) | 15 | 0 |
| Aceite de oliva | 1 cdita (5 ml) | 40 | 0 |
| Té / infusión sin azúcar | 1 taza | 2 | 0 |

#### c) Consejos de impacto (positivo / precaución)
- **Una frase cada uno**, máximo 160 caracteres, en tono cálido y en segunda persona ("te ayuda", "si notas…").
- **Positivo:** explicar el beneficio concreto ligado a un ingrediente (proteína para reparar tejido, pectina/fibra soluble que da consistencia, potasio del plátano para reponer lo perdido con la diarrea, hidratación, energía de fácil digestión, calcio, probióticos del yogur…).
- **Precaución:** el posible efecto negativo real y **cómo evitarlo** (lácteos → usar deslactosado o la alternativa `fallbackId`; grasa/mayonesa → cantidad mínima; maíz/tortilla → puede pesar en brote; verduras con semillas o cáscara → pelar/retirar; porción grande en la cena → reflujo; azúcar o miel → puede aumentar la diarrea).
- No usar lenguaje alarmista ni afirmar que una receta "cura" o "desinflama" de forma garantizada (revisar también los `tip` existentes y suavizar frases absolutas si aparecen).
- `mejorEn` y `evitarSi` deben ser coherentes con el consejo (ej. `hasDairy: true` → `evitarSi` incluye `'diarrea'` si no es deslactosado).

#### d) Interfaz
- **Tarjeta de comida (Plan):** fila compacta de chips debajo del título → `🔥 320 kcal · 💪 15 g proteína`. Si `perfil.fase` no está en `mejorEn`, mostrar un chip suave `🌿 Mejor para cuando te sientas mejor`.
- **Modal de receta:** nuevo bloque "¿Cómo te ayuda esta receta?" con dos líneas:
  `✅ Te ayuda:` + `impacto.positivo` · `⚠️ Ten en cuenta:` + `impacto.precaucion`. Debajo, macronutrientes en letra pequeña y la etiqueta *"Valores aproximados"*.
- **Total del día (Plan):** sumar kcal y proteína de las 5 recetas del día seleccionado y compararlas con las metas de `Requerimientos` → barras de progreso suaves: *"Este día aporta ≈ 1 450 kcal (meta 1 550) y 68 g de proteína (meta 72–90 g)"*. Si falta proteína, sugerir una colación más rica en proteína del catálogo (buscar en `NUTRICION_RECETAS` la de mayor `proteinaG` que sea del mismo tiempo de comida y compatible con la fase).
- **Recomendaciones (§4):** nueva regla: si en el diario de hoy aparecen síntomas listados en `evitarSi` de la próxima comida del menú, sugerir su `fallbackId` u otra opción compatible.
- **Diario:** al registrar "¿Cómo te cayó?" de un tiempo de comida, guardar también el `id` de la receta del día (si se puede deducir del menú) para que el resumen médico muestre las recetas mejor y peor toleradas.

---

## 6. Archivos a crear / modificar

| Archivo | Acción |
|---|---|
| `js/perfil.js` | **Nuevo** — CRUD del perfil, historial de peso, render del formulario en ajustes |
| `js/requerimientos.js` | **Nuevo** — funciones puras §3 |
| `js/recomendaciones.js` | **Nuevo** — reglas §4 + render de tarjetas |
| `js/nutricion-recetas.js` | **Nuevo** — kcal, proteína, macronutrientes e impacto de las 64 recetas (§5.7) |
| `js/plan-comidas.js` | Chips de kcal/proteína en tarjetas, bloque "¿Cómo te ayuda esta receta?" en el modal, total del día frente a metas |
| `index.html` | Formulario de perfil (ajustes), tarjeta "Tus metas de hoy" (Plan), `<script>` nuevos (`nutricion-recetas.js` después de `recetas.js`) |
| `js/app.js` | Inicializar nuevos módulos; refrescar recomendaciones al cambiar a pestaña Plan |
| `js/hidratacion.js` | Sugerencia de meta personalizada |
| `js/diario.js` | Resumen médico ampliado (perfil, peso, recetas mejor/peor toleradas) |
| `sw.js` | Nuevos archivos en caché + versión |
| `tests/requerimientos.test.html` | **Nuevo** — página de pruebas en el navegador (sin dependencias) |
| `tests/verificar-nutricion.html` | **Nuevo** — validación de `NUTRICION_RECETAS` (§5.7 b.3) |

---

## 7. Pasos de ejecución y criterios de aceptación

1. **Verificar referencias** (§1) con búsqueda web; dejar fuentes en comentarios de `requerimientos.js`.
2. **Implementar `requerimientos.js`** + `tests/requerimientos.test.html` con `console.assert`. Casos obligatorios (tolerancia ±1 kcal / ±1 g):

   | Caso | Entrada | Esperado |
   |---|---|---|
   | A | Mujer, 30 a, 60 kg, 160 cm, sedentaria, brote | TMB 1 289 · GET ≈ 1 547 (→1 550) · Proteína 72–90 g · Agua 1 800 ml = 8 vasos · IMC 23.4 |
   | B | Hombre, 35 a, 80 kg, 178 cm, moderado, remisión | TMB 1 742.5 · GET ≈ 2 701 (→2 700) · Proteína 80 g · Agua 2 400 ml = 10 vasos · Fibra ≈ 38 g |
   | C | Mujer, 72 a, 50 kg, 160 cm, sedentaria, remisión | IMC 19.5 → bandera `imcBajo` (umbral 22 por ≥70) · Proteína 50–60 g |
   | D | Mujer, 40 a, 95 kg, 160 cm (IMC 37.1) | Peso ideal 56.3 kg → usa peso ajustado ≈ 66.0 kg para proteína/agua |
   | E | Edad 16 / embarazo / renal | `valido:false` o cifras ocultas según §2 |
   | F | Historial 63 → 59.5 kg en 30 días | `perdidaPeso:true` (−5.6 %) |

3. **Implementar `perfil.js`** y el formulario en ajustes. Criterio: se guarda, se recarga, se borra; validación de rangos; `nombre: 'Carito'` y `sexo: 'mujer'` precargados.
4. **Calcular y crear `js/nutricion-recetas.js`** (§5.7 a–c) + script de verificación. Criterio: 64/64 ids, rangos válidos, coherencia de macronutrientes, cada receta con `impacto.positivo` y `impacto.precaucion`.
5. **Mostrar la nutrición en la interfaz** (§5.7 d): chips en las tarjetas, bloque en el modal y total del día frente a las metas. Criterio: si no hay perfil, se ven kcal/proteína por receta pero no la comparación con metas.
6. **Implementar `recomendaciones.js`** y la tarjeta "Tus metas de hoy". Criterio: con datos de prueba en `localStorage` aparecen las alertas correctas; máximo 4 tarjetas; "Ya lo vi" funciona por día; la regla `evitarSi` sugiere una alternativa.
7. **Integraciones** §5.3–5.4.
8. **PWA**: actualizar `sw.js`.
9. **QA manual** en 375 px, 430 px y tablet (768 px): sin desbordes, contraste legible, botones ≥ 44 px, funciona sin perfil (la app actual no debe romperse), funciona dentro de iframe (memoria de respaldo de `Storage`).
10. Actualizar `README.md` con una sección breve de la nueva función y el aviso médico.

---

## 8. Decisiones

Todas resueltas (ver tabla "Decisiones confirmadas" al inicio). Si durante la ejecución surge una duda no cubierta, preguntar al usuario en lugar de suponer.
