# Plan de Implementación — Consulta del 20–21/12/2026: Gastritis + Colitis + SOP, Tratamiento, Composición Corporal y Recetas de la Nutrióloga

> **Para el agente ejecutor.** Este documento extiende `especificaci_n_del_proyecto_para_antigravity.md` y `PLAN_PERFIL_Y_RECOMENDACIONES.md`. Respeta todas sus reglas: **Vanilla JS (sin frameworks ni build), sin backend, rutas relativas, `localStorage` solo vía `Storage.get/set/remove`, Tailwind por CDN, mobile-first (botones ≥ 44 px), español cálido en femenino, código comentado en español**. La app sigue siendo **solo para Carito**.
>
> Lee primero, completos: `js/app.js`, `js/storage.js`, `js/perfil.js`, `js/requerimientos.js`, `js/recomendaciones.js`, `js/alimentos.js`, `js/hidratacion.js`, `js/horarios.js`, `js/diario.js`, `js/temas.js`, `sw.js`, y en `js/plan-comidas.js` las secciones `MEAL_OPTIONS` (l. 20), `SHOPPING_LIST` (l. 1073), `MEAL_INGREDIENTS` (l. 1167), `DEFAULT_*_PLAN` (l. 1413–1451), estado/`loadState`/`saveState` (l. 1453–1580), `isMealAllowedInCurrentMode`, `getBaseTodayMeals`, `getDayNutritionContext`, y todas las funciones de Súper/Alacena por etapa (l. 2666–3760). En `js/recetas.js` revisa el esquema de `RECETAS_DETALLE` (`d1`, `d2`). Los números de línea son aproximados.
>
> **Fuentes primarias (fotos de la consulta):** `docs/consulta-2026-12-21/01…08` (carpeta **ignorada por git**; contiene datos médicos). Ábrelas para verificar cualquier dato de este plan.

---

## 0. Resumen ejecutivo

Carito tuvo dos consultas:

1. **Médico (20/12/2026)**: diagnósticos de *gastroenteritis y colitis* + *gastritis aguda*; **alergia a metoclopramida**; **dieta estricta**; 3 medicamentos nuevos.
2. **Nutrióloga – Salud Digna + InBody (21/12/2026)**: diagnóstico médico registrado *Colitis, Gastritis, Síndrome de Ovario Poliquístico (SOP)*; peso saludable; plan de **1,300 kcal**, **1.59 L de agua**, actividad **resistencia y fuerza**, **probióticos**; objetivo InBody **−4.0 kg de grasa / +3.7 kg de masa magra**. La nutrióloga **autorizó seguir usando las recetas de la app** y aportó ingredientes nuevos (menú semanal).

La app hoy asume *solo colitis*, “tratamiento concluido” y “transición a dieta regular”. Hay que convertirla en una app de **triple condición (colitis + gastritis + SOP)** con **metas clínicas prescritas**, **seguimiento de tratamiento**, **composición corporal** y **recetas nuevas adaptadas**.

### Entregables (8 fases, en este orden)

| Fase | Entregable | Archivos principales |
|---|---|---|
| 1 | Perfil clínico ampliado + metas prescritas + alergias + preset de consulta | `perfil.js`, `requerimientos.js` |
| 2 | Motor de condiciones (banderas por ingrediente, estado por receta, sustituciones) | **nuevo** `js/condiciones.js`, `alimentos.js` |
| 3 | Catálogo: 7 ingredientes nuevos + 23 recetas nuevas | `alimentos.js`, `recetas.js`, `nutricion-recetas.js`, `plan-comidas.js` |
| 4 | Nueva etapa del plan **“Plan actual (nutrióloga)”** + modo **Dieta estricta (gastritis)** | `plan-comidas.js`, `index.html`, `temas.js` |
| 5 | Módulo **Mi Tratamiento** (medicamentos, probiótico, tomas, alergias, .ics) | **nuevo** `js/medicamentos.js`, `horarios.js`, `index.html` |
| 6 | **Composición corporal** (InBody) + registro de actividad física | `perfil.js` (o **nuevo** `js/composicion.js`), `diario.js`, `index.html` |
| 7 | Recomendaciones, Consejos (matriz Disminuir/Evitar/Eliminar), resumen para el médico, hero | `recomendaciones.js`, `diario.js`, `index.html`, `temas.js` |
| 8 | Pruebas, `sw.js`, README y verificación final | `tests/*`, `sw.js`, `README.md` |

> [!IMPORTANT]
> **La app no diagnostica ni prescribe.** Solo refleja lo indicado por el médico y la nutrióloga. Nunca sugerir cambiar dosis, horarios médicos, suspender medicamentos ni tomar suplementos no indicados. Todo texto de medicamentos debe terminar en una nota tipo *“Sigue siempre la indicación de tu médico.”* Mantener el aviso `Requerimientos.AVISO_ORIENTATIVO`.

> [!CAUTION]
> **Privacidad.** El repo `github.com/AngelMuchoNacho/plan-carito` y GitHub Pages son **públicos**. No subir fotos, nombre completo (“Emma Carolina Fuentes Martínez”), número de expediente, código de barras, cédulas ni nombres de médicos. Ya existe `.gitignore` con `docs/consulta-*/`. Ver §1.5 para cómo manejar el preset de datos.

---

## 1. Perfil clínico consolidado (fuente de verdad)

### 1.1 Datos generales
| Campo | Valor | Fuente |
|---|---|---|
| Nombre en app | Carito | — |
| Sexo | Mujer | 01, 03 |
| Fecha de nacimiento | 2002-06-29 (24 años) | 01, 08 |
| Estatura | 159 cm | 01, 03 |
| Peso | 53.4 kg (InBody 21/12/2026 09:08); 54 kg en consultorio médico 20/12 | 03, 08 |
| IMC | 21.1 kg/m² | 03 |
| Diagnósticos | Colitis (gastroenteritis y colitis de origen no especificado) · Gastritis aguda · Síndrome de Ovario Poliquístico | 01, 08 |
| Diagnóstico nutricional | Peso saludable (peso saludable de referencia 54.35 kg) | 01 |
| **Alergia** | **Metoclopramida** | 08 |
| Indicación médica general | **Dieta estricta** | 08 |
| Signos | T.A. 110/70 (20/12) y **99/57 mmHg** (21/12); FC 82; FR 19; Temp 36 °C; SpO₂ 92 % | 01, 08 |

### 1.2 Composición corporal (InBody 120, 21/12/2026 09:08)
| Parámetro | Valor | Rango ref. |
|---|---|---|
| Agua corporal total | 27.1 L | 27.0–33.1 (límite inferior) |
| Proteínas | 7.3 kg | 7.2–8.9 (límite inferior) |
| Minerales | 2.67 kg | 2.50–3.06 |
| Masa grasa corporal | 16.3 kg | 10.6–17.0 |
| Masa libre de grasa | 37.1 kg | 36.8–45.0 |
| Masa músculo-esquelética (MME) | 20.2 kg | — |
| PGC (% grasa) | **30.4 %** | 18–28 (alto) |
| Grasa visceral | 6 | 1–9 (normal) |
| Relación cintura-cadera | 0.85 (InBody) · 0.73 (Salud Digna: cintura 68 cm / cadera 92 cm) | ≤ 0.85 |
| TMB (InBody) | 1,172 kcal | 1,169–1,346 |
| Contenido mineral óseo | 2.22 kg | 2.06–2.51 |
| Puntuación InBody | 72/100 | — |
| Peso ideal / control | 53.1 kg · control de peso −0.3 · **grasa −4.0 kg** · **músculo +3.7 kg** | — |
| Masa magra segmental | Brazos 1.74/1.71 kg (Normal) · **Tronco 16.9 kg 89.5 % Bajo** · **Piernas 5.57/5.62 kg 86.8/87.6 % Bajo** | — |
| Grasa segmental | Brazos 1.1/1.1 kg · **Tronco 8.0 kg 160.4 % Alto** · Piernas 2.5/2.5 kg | — |
| Impedancia 20 kHz (BD/BI/TR/PD/PI) | 474.1 / 464.1 / 29.2 / 353.1 / 362.7 | — |
| Impedancia 100 kHz | 425.0 / 418.2 / 25.8 / 310.4 / 318.6 | — |

Lectura: **peso normal con grasa alta y músculo bajo en tronco/piernas** → objetivo de **recomposición corporal** (no bajar de peso neto). Proteína y agua corporal están en el límite inferior.

### 1.3 Tratamiento nutricional (Salud Digna)
- **Plan: 1,300 kcal/día** · **Agua: 1.59 L (6.63 vasos)** · **Actividad: resistencia y fuerza** · **Sugerencia: probióticos** · seguimiento nutricional y médico.
- Sugerencias adicionales comunes a las 3 hojas: horarios fijos de comida, respetar porciones, ≥ 30 min de ejercicio al día, agua simple, dormir 7–8 h.

### 1.4 Receta médica (20/12/2026)
| # | Medicamento | Indicación textual | Para |
|---|---|---|---|
| 1 | **Ki-Cab (tegoprazán) 50 mg tabletas** | 1 cada 24 h durante **30 días, en ayunas**, vía oral | Gastritis |
| 2 | **Trimebutina 200 mg tabletas** | 1 cada 8 h durante **14 días, antes de los alimentos** | Colitis |
| 3 | **Clonixinato de lisina / Butilhioscina 250 mg / 10 mg** | 1 cada 8 h durante **3 días** | Dolor |
| — | **Probiótico** (sugerencia de la nutrióloga; producto aún no definido) | — | Salud digestiva |

Notas de investigación (para textos informativos, **no** para cambiar indicaciones):
- Tegoprazán es un P-CAB; su ficha indica que *puede* tomarse con o sin alimentos, pero **la receta dice “en ayunas”: la app debe mostrar “en ayunas” tal cual**. Tragar entera con agua.
- Trimebutina: habitualmente 15–30 min antes de las comidas principales.
- Clonixinato de lisina es un **AINE**: irrita la mucosa gástrica; precaución en gastritis. La app debe: (a) mostrar “tómalo con algo de alimento, nunca con el estómago vacío, salvo que tu médico indique otra cosa”, (b) **marcar fin del tratamiento al día 3 y avisar si se intenta registrar una toma posterior** (“Tu receta indicaba 3 días; consulta a tu médico antes de seguir tomándolo”), (c) alerta si en el Diario aparece “Dolor intenso” o ardor fuerte mientras está activo.
- Probióticos: la supervivencia suele ser mayor tomados con una comida o ~30 min antes; **siempre priorizar la etiqueta del producto**. La constancia diaria importa más que la hora exacta.

### 1.5 Decisión de privacidad para el preset (ejecutar la opción marcada)
- **Opción A (por defecto, salvo que el usuario indique otra):** preset en código `PRESET_CONSULTA_2026_12` **des-identificado**: solo cifras y diagnósticos, sin nombre completo, expediente, ni nombres/cédulas de médicos o clínica (usar “Médico tratante” y “Nutrióloga (Salud Digna)”). Se aplica con un botón, nunca automáticamente.
- **Opción B (máxima privacidad):** el preset vive en `docs/consulta-2026-12-21/consulta.json` (ignorado por git) y la app ofrece **“📥 Importar consulta (archivo .json)”** en el perfil. El preset en código queda vacío.

---

## 2. Matriz clínica unificada (Colitis + Gastritis + SOP)

Transcripción de las hojas 05, 06, 07 (+ guías ACG/BSG para gastritis/dispepsia y Guía Internacional de SOP 2023). Esta matriz alimenta `js/condiciones.js` (§4) y la vista **Consejos** (§9.3).

| Nivel | Colitis | Gastritis | SOP |
|---|---|---|---|
| **Disminuir** | Frutas fermentables: melón, ciruela, higos, manzana, pera, sandía *(la hoja las llama “cítricas”)* · brócoli, coliflor, cebolla, lechuga · leguminosas (garbanzo, lenteja, frijol) · salsas picantes · carnes rojas, cerdo, embutidos · tortilla de harina, pan dulce, pasteles, bollería | Cítricos: piña, mandarina, naranja, toronja · salsas picantes · carnes rojas (res, cerdo) · tortilla de harina, pan dulce, pasteles, bollería | Frutas de alto índice glucémico (plátano, mango) respetando porción · grasas (crema, mayonesa, margarina, manteca, aderezos, frituras) · sal (usar hierbas aromáticas) · tortilla de harina, pan dulce, pasteles · carnes rojas y embutidos |
| **Evitar** | Lácteos enteros (preferir descremados/deslactosados) · cafeína y alcohol · refrescos y jugos industrializados | Lácteos enteros · cafeína y alcohol · refrescos y jugos industrializados | Frutas en almíbar, secas o procesadas · **gelatina, mermelada, cajeta, miel, azúcar, yogur de sabor** · lácteos enteros · alcohol · refrescos y jugos |
| **Eliminar** | Fritos, capeados, empanizados | Fritos, capeados, empanizados | Fritos, capeados, empanizados |

Complementos de evidencia (redactar en tono suave):
- **Gastritis:** comidas pequeñas y frecuentes (las 5 comidas de la app ya cumplen), no pasar > 4 h despierta sin comer, evitar picante, ácidos (limón, jitomate crudo), café (incluso descafeinado), alcohol; no acostarse justo después de cenar; **la menta/hierbabuena puede empeorar el reflujo** → preferir manzanilla.
- **SOP (Guía Internacional 2023):** no hay una “dieta SOP” única; priorizar patrón saludable, carbohidratos de bajo índice glucémico con fibra, proteína en cada comida, grasas saludables (nuez, almendra, aguacate, aceite de oliva). Actividad: 150–300 min/sem moderada **+ fuerza ≥ 2 días no consecutivos**; reducir tiempo sentada.
- **Recomposición (ISSN):** proteína repartida cada 3–4 h, ~20–30 g en comidas principales.
- **Betabel:** puede teñir de rojo orina/heces (beeturia) — **advertirlo** para no confundirlo con sangrado (señal de alarma en colitis).

### 2.1 Conflictos del menú impreso de 1,300 kcal (doc 02) y cómo resolverlos
El menú impreso es una plantilla y choca con las hojas de la propia nutrióloga y con la “dieta estricta” del médico. **No copiar literal**; adaptar:

| En el menú impreso | Problema | Adaptación en la app |
|---|---|---|
| Chile poblano, rajas, pico de gallo, chile en salsas | Irritante (gastritis/colitis) | Omitir chile; “rajas” de calabacita/chayote |
| Cebolla, ajo | Disminuir (colitis); irritante | Omitir o solo cocidos y muy poco fuera de dieta estricta |
| Piña | Cítrico ácido (gastritis) | Sustituir por papaya/melón/manzana cocida |
| Res 3–4 veces/semana (deshebrada, picadillo, bistec) | Disminuir carnes rojas (las 3 hojas) | Pollo/pavo/pescado; res magra máx. 1×/semana y no en dieta estricta |
| Lechuga, germen de alfalfa crudos | Gases; riesgo microbiológico | Chayote/betabel/calabacita cocidos; crudos solo en remisión |
| Jitomate crudo | Ácido | Cocido, pelado y sin semillas; fuera de dieta estricta |
| Mantequilla baja en grasa, mayonesa | Grasa (SOP) | ½–1 cdita de aceite de oliva o mayonesa light mínima |
| Galletas María, granola comercial | Harina refinada/azúcar (SOP) | Mantener porción indicada (5 pzas) o granola casera sin azúcar (avena tostada) |

---

## 3. Fase 1 — Perfil clínico, metas prescritas y preset

### 3.1 `js/perfil.js`
1. Subir `version` del perfil a **2** con migración silenciosa desde v1 (campos nuevos con valores por defecto; no perder datos).
2. `OPCIONES_CONDICIONES`: añadir `{ key: 'gastritis', label: 'Gastritis' }` y `{ key: 'sop', label: 'Síndrome de ovario poliquístico (SOP)' }` (ponerlas primero).
3. `OPCIONES_OBJETIVO`: añadir `{ key: 'recomposicion', label: '🏋️ Recomposición (más músculo, menos grasa)' }`.
4. Nuevos campos del perfil:
```js
alergias: [ { sustancia: 'Metoclopramida', tipo: 'medicamento', nota: 'Registrada en receta del 20/12/2026' } ],
dietaEstricta: { activa: true, desde: '2026-12-20', revisarEl: '2027-01-02', motivo: 'Gastritis aguda · indicación médica' },
metasClinicas: {
  activa: true,
  kcal: 1300,            // 1000–4000 válido
  aguaMl: 1590,          // 1000–4000 válido
  proteinaG: null,       // opcional, si la nutrióloga la indica
  actividad: 'Resistencia y fuerza',
  fuente: 'Nutrióloga · Salud Digna',
  fecha: '2026-12-21'
},
consultaAplicada: null    // 'consulta_2026_12' cuando se aplique el preset
```
5. Formulario (`renderForm`): nuevas secciones, en este orden después de “Condiciones”:
   - **Alergias** (chips editables + input “Agregar alergia” + botón ✕ por alergia). Fondo rosa suave, ícono ⚠️.
   - **Plan indicado por mi nutrióloga/médico** (switch “Usar estas metas”) con inputs kcal, agua (ml, mostrar equivalencia en vasos de 250 ml), proteína opcional, fuente y fecha.
   - **Dieta estricta (gastritis)**: switch + fecha “revisar el”.
   - Medicamentos: reemplazar texto “si ya concluiste tu tratamiento…” por enlace **“💊 Ver Mi Tratamiento”** (Fase 5). Mantener chips de IBD existentes por compatibilidad.
6. Botón **“📋 Cargar datos de mi consulta (20–21 dic 2026)”** arriba del formulario (si `consultaAplicada !== 'consulta_2026_12'`). Al tocarlo: `confirm()` → fusiona `PRESET_CONSULTA_2026_12` en el perfil, registra peso 53.4 kg con fecha `2026-12-21` en `perfil_peso_historial`, guarda la medición InBody (Fase 6), carga el tratamiento (Fase 5), fija meta de agua en `Hidratacion.setGoal(7)`, cambia la etapa del plan a `'nutriologa'` (Fase 4) y llama `notifyDependentModules()`. Debe ser **idempotente**.
7. Validaciones nuevas: kcal 1000–4000, agua 1000–4000 ml, proteína 30–200 g; mensajes en `App.showToast` con ⚠️.

`PRESET_CONSULTA_2026_12` (Opción A):
```js
{
  nombre: 'Carito', sexo: 'mujer', fechaNacimiento: '2002-06-29', edad: 24,
  alturaCm: 159, pesoKg: 53.4, pesoHabitualKg: null,
  actividad: 'ligero', fase: 'recuperacion', objetivo: 'recomposicion',
  condiciones: ['gastritis', 'sop'],         // la colitis es la base de la app
  medicamentos: ['ninguno'],                  // los nuevos van en Mi Tratamiento
  alergias: [{ sustancia: 'Metoclopramida', tipo: 'medicamento', nota: 'Receta 20/12/2026' }],
  dietaEstricta: { activa: true, desde: '2026-12-20', revisarEl: '2027-01-02', motivo: 'Gastritis aguda · indicación médica' },
  metasClinicas: { activa: true, kcal: 1300, aguaMl: 1590, proteinaG: null, actividad: 'Resistencia y fuerza', fuente: 'Nutrióloga · Salud Digna', fecha: '2026-12-21' },
  consultaAplicada: 'consulta_2026_12'
}
```

### 3.2 `js/requerimientos.js` (funciones puras)
1. Aceptar `objetivo: 'recomposicion'`.
2. **Energía:** si `perfil.metasClinicas?.activa && kcal válido` →
   - `energia.rango = [kcal, kcal]`, `energia.fuente = 'clinica'`, `energia.nota = 'Meta indicada por tu nutrióloga (21/12/2026).'`
   - Conservar lo calculado en `energia.referencia = { tmb, get, rangoCalculado, espen }` para mostrarlo como “referencia”.
   - `energia.debajoDeTmb = kcal < tmb` → si true, nota suave (“Está cerca de tu gasto basal; si notas mareo, mucha hambre o cansancio, coméntalo con tu nutrióloga.”). Para Carito: TMB Mifflin ≈ 1,247 kcal, InBody 1,172 → 1,300 **no** queda debajo.
   - Sin meta clínica y objetivo `recomposicion` → igual que `mantener` (GET) con nota “recomposición: misma energía, más proteína y fuerza”.
3. **Proteína:** nuevo caso `objetivo === 'recomposicion'` → `gPorKg = [1.4, 1.6]` (prevalece sobre fase salvo `brote`, donde se usa `max` de ambos rangos). Para 53.4 kg → **75–85 g/día**. Tope de seguridad: si hay meta clínica de kcal, limitar `protMax` para que `protMax×4 ≤ 0.32×kcal` (1,300 → ≤ 104 g, no aplica). Si `metasClinicas.proteinaG` existe, usar `[p, p]`.
   - Añadir a `proteina.minimoPorComida = 20` (g) para desayuno, comida y cena cuando `recomposicion`.
4. **Agua:** si `metasClinicas.aguaMl` válido y no hay restricción renal/cardiaca → `ml = aguaMl`, `vasos = Math.ceil(ml / 250)` (**1,590 → 7 vasos**), `agua.fuente = 'clinica'`.
5. **Banderas nuevas:** `gastritis`, `sop`, `recomposicion`, `dietaEstricta` (activa y hoy ≤ `revisarEl` o sin fecha), `metaClinica`, `alergias` (array de nombres).
6. **Micronutrientes:** si `sop` → destacar **Vitamina D** (motivo: “frecuentemente baja en SOP; pide revisarla en tus análisis”) y añadir fila **Omega-3 / grasas saludables** (fuentes: nuez, salmón, aguacate, aceite de oliva; sin dosis). Si `gastritis` → nota en **Hierro** y **B12**: “si llegas a usar supresores de ácido por meses, pide revisarlos”. Nunca dosis de suplementos.
7. `horasSueno`: devolver `'7 a 8 horas'` si `metasClinicas` existe (indicación de la nutrióloga) — mantener la lógica actual en otro caso.
8. Exportar todo igual (`window.Requerimientos`, `module.exports`).

**Aceptación Fase 1:** con el preset, `Requerimientos.calcular(perfil)` devuelve `imc 21.1`, `energia.rango [1300,1300]`, `energia.fuente 'clinica'`, `proteina.gramos [75,85]`, `agua.ml 1590`, `agua.vasos 7`, `banderas.gastritis/sop/recomposicion/dietaEstricta === true`.

---

## 4. Fase 2 — Motor de condiciones `js/condiciones.js` (nuevo)

Módulo puro (sin DOM), exporta `window.Condiciones` y `module.exports`. Cargar en `index.html` **después de `alimentos.js` y antes de `recetas.js`**; añadir a `sw.js`.

### 4.1 Banderas por ingrediente
Niveles por condición: `'ok'` (implícito) · `'moderar'` (mostrar aviso/porción) · `'evitar'`. Campo `estricta: true` = se excluye mientras `dietaEstricta` esté activa. Campo `sustituir` = transformación automática cuando la condición está activa.

```js
BANDERAS_INGREDIENTES: {
  limon:          { gastritis: 'evitar', estricta: true, sustituir: { gastritis: { foodId: null, label: 'omite el limón (ácido)' } } },
  jitomate:       { gastritis: 'moderar', estricta: true, nota: 'Solo cocido, pelado y sin semillas.' },
  te_hierbabuena: { gastritis: 'moderar', sustituir: { gastritis: { foodId: 'te_manzanilla', label: 'té de manzanilla' } }, nota: 'La menta puede favorecer el reflujo.' },
  res_magra:      { colitis: 'moderar', gastritis: 'moderar', sop: 'moderar', estricta: true, nota: 'Máximo 1 vez por semana.' },
  jamon_pavo:     { colitis: 'moderar', sop: 'moderar', nota: 'Solo pechuga de pavo natural baja en sodio.' },
  lentejas:       { colitis: 'moderar', estricta: true },
  manzana:        { colitis: 'moderar', nota: 'Mejor pelada y cocida.' },
  pera:           { colitis: 'moderar', nota: 'Mejor pelada y cocida.' },
  melon:          { colitis: 'moderar' },
  platano:        { sop: 'moderar', nota: '½ pieza y acompañado de proteína o nuez.' },
  uvas:           { sop: 'moderar', colitis: 'moderar', nota: 'Porción medida (12–18 pzas).' },
  miel:           { sop: 'evitar', sustituir: { sop: { foodId: null, label: 'sin miel (endulza con canela o vainilla)' } } },
  miel_maple:     { sop: 'evitar', sustituir: { sop: { foodId: null, label: 'sin maple (canela, vainilla o fruta)' } } },
  azucar:         { sop: 'evitar', sustituir: { sop: { foodId: null, label: 'sin azúcar' } } },
  gelatina:       { sop: 'evitar', sustituir: { sop: { foodId: 'gelatina_sin_azucar', label: 'gelatina sin azúcar' } } },
  pan_blanco:     { sop: 'moderar', sustituir: { sop: { foodId: 'pan_integral', label: 'pan integral suave', salvoSi: ['diarrea', 'brote'] } } },
  maicena:        { sop: 'moderar', nota: 'Alto índice glucémico; porción pequeña.' },
  galletas_maria: { sop: 'moderar' }, galletas_saladas: { sop: 'moderar' }, galletas_avena: { sop: 'moderar' },
  tortilla_harina_integral: { colitis: 'moderar', gastritis: 'moderar', sop: 'moderar' },
  mayonesa:       { sop: 'moderar', nota: 'Light y 1 cdita.' },
  queso_oaxaca:   { sop: 'moderar', colitis: 'moderar' },
  champinones:    { colitis: 'moderar', nota: 'Bien cocidos.' },
  setas:          { colitis: 'moderar', nota: 'Bien cocidas.' },
  nuez:           { colitis: 'moderar', nota: 'En dieta estricta: picada fina o molida, porción pequeña.' },
  almendra:       { colitis: 'moderar', nota: 'En dieta estricta: fileteada o molida.' },
  betabel:        { nota: 'Puede teñir de rojo orina o heces; no es sangre.' }
}
```
> El ejecutor puede afinar la tabla, pero **debe** respetar la matriz §2 y documentar cada cambio con comentario.

### 4.2 API
```js
condicionesActivas(perfil, { diarrheaMode })      // → ['colitis', 'gastritis', 'sop'] + flags { estricta, diarrea, brote }
evaluarReceta(mealId, ctx)                         // usa RECETAS_DETALLE[id].items (foodId) y, de respaldo, PlanComidas.MEAL_INGREDIENTS[id]
  // → { estado: 'apta' | 'adaptada' | 'precaucion' | 'no_recomendada',
  //     porCondicion: { gastritis: 'ok'|'moderar'|'evitar', ... },
  //     motivos: [ 'Contiene limón (ácido) — gastritis' ],
  //     sustituciones: [ { foodId, nuevoFoodId, label, condicion } ],
  //     excluidaEnEstricta: bool }
transformarItems(items, ctx)                       // aplica sustituciones: devuelve copia de items con
  // foodId cambiado (y qty/unit equivalentes) o qty 0 + { sustituido: true, motivo, labelOriginal }
esPermitidaEnModo(mealId, ctx)                     // false si estricta && excluidaEnEstricta, o si 'evitar' sin sustitución
resumenEtiquetas(mealId, ctx)                      // chips listos para UI: '🩺 Apta gastritis', '🌸 Apta SOP', '🔄 Adaptada: sin miel', '⚠️ Moderar: res'
```
Reglas de agregación: cualquier `'evitar'` **sin** sustitución → `no_recomendada`; con sustitución → `adaptada`; algún `'moderar'` → `precaucion`; si no → `apta`. Overrides manuales opcionales en `MEAL_OPTIONS[x].clinico = { estado, nota }`.

Equivalencias de sustitución: `pan_blanco 1 rebanada → pan_integral 1 rebanada`; `gelatina porcion → gelatina_sin_azucar porcion`; `te_hierbabuena sobre → te_manzanilla sobre`; omisiones → `qty: 0`.

### 4.3 Integración en `alimentos.js`
- En `ajustarDia`, **antes** de construir `workingItems`, pasar `detail.items` por `Condiciones.transformarItems(items, ctx)` (si `window.Condiciones` existe). `ctx` viene en `opciones.condiciones` (lo arma `PlanComidas.getDayNutritionContext`).
- Ítems con `qty 0` no se escalan ni suman; se muestran tachados en el modal con su motivo.
- `getCompatibleBoosters`: excluir boosters con `evitarSop` si `sop` activo, `evitarGastritis` si gastritis estricta; marcar `boost_miel` con `evitarSop: true`.
- **Boosters nuevos** (stage `'blanda'` salvo indicación; `hasDairy` según corresponda):

| id | label | kcal | P | C | G | Fibra | notas |
|---|---|---|---|---|---|---|---|
| `boost_claras` | +2 claras cocidas | 34 | 7.2 | 0.4 | 0.2 | 0 | ideal recomposición |
| `boost_cottage` | +3 cdas queso cottage bajo en grasa | 38 | 4.7 | 2.2 | 1.0 | 0 | `hasDairy: true`, `evitarSi: ['diarrea']` |
| `boost_nuez` | +6 mitades de nuez | 98 | 2.3 | 2.1 | 9.8 | 1.0 | `stage: 'transicion'`, `evitarEstricta: false`, SOP ✓ |
| `boost_almendra` | +10 almendras | 70 | 2.5 | 2.6 | 6.0 | 1.5 | igual que nuez |
| `boost_pollo` | +30 g pechuga de pollo | 44 | 8.1 | 0 | 1.1 | 0 | proteína magra |

- Reordenar `suggestedBoosters`: si `recomposicion` y falta proteína, priorizar por `proteinaG/kcal`.
- **Respetar el techo de la meta clínica:** con `energia.fuente === 'clinica'`, la PASADA 2 no debe superar `kcal + 60` y la PASADA 3 debe recortar si `> kcal + 80` (hoy usa +100/+110).

**Aceptación Fase 2:** `evaluarReceta('m23')` (salmón con limón) → `adaptada` con sustitución de limón para gastritis; `evaluarReceta('d19')` (maple) → `adaptada` (SOP); `evaluarReceta('m18')` (res + jitomate) con estricta → `excluidaEnEstricta: true`; `evaluarReceta('m1')` → `apta`.

---

## 5. Fase 3 — Catálogo: ingredientes y 23 recetas nuevas

### 5.1 Nuevos alimentos en `Alimentos.CATALOGO` (valores por 100 g, USDA FDC / SMAE; verificar Atwater)
```js
queso_cottage:       { nombre: 'queso cottage bajo en grasa (deslactosado si lo encuentras)', porCantidad: 100, kcal: 84, proteinaG: 11.0, carbohidratosG: 4.8, grasaG: 2.3, fibraG: 0,  unidades: { g: 1, cda: 15, taza: 225 }, rolDefault: 'proteina', pasoDefault: { g: 15, cda: 1, taza: 0.25 } },
nuez:                { nombre: 'nuez de Castilla (mitades)',  porCantidad: 100, kcal: 654, proteinaG: 15.2, carbohidratosG: 13.7, grasaG: 65.2, fibraG: 6.7, unidades: { g: 1, mitad: 2.5, cda: 7 }, rolDefault: 'energia', pasoDefault: { mitad: 2, g: 5 } },
almendra:            { nombre: 'almendras naturales',         porCantidad: 100, kcal: 579, proteinaG: 21.2, carbohidratosG: 21.6, grasaG: 49.9, fibraG: 12.5, unidades: { g: 1, pza: 1.2, cda: 9 }, rolDefault: 'energia', pasoDefault: { pza: 2, g: 5 } },
betabel:             { nombre: 'betabel cocido pelado',       porCantidad: 100, kcal: 44,  proteinaG: 1.7, carbohidratosG: 10.0, grasaG: 0.2, fibraG: 2.0, unidades: { g: 1, taza: 170, pza: 120 }, rolDefault: 'volumen', pasoDefault: { g: 30, taza: 0.25 } },
setas:               { nombre: 'setas frescas (bien cocidas)', porCantidad: 100, kcal: 33,  proteinaG: 3.3, carbohidratosG: 6.1, grasaG: 0.4, fibraG: 2.3, unidades: { g: 1, taza: 85 }, rolDefault: 'volumen', pasoDefault: { g: 25, taza: 0.25 } },
uvas:                { nombre: 'uvas sin semilla',            porCantidad: 100, kcal: 69,  proteinaG: 0.7, carbohidratosG: 18.1, grasaG: 0.2, fibraG: 0.9, unidades: { g: 1, pza: 5 }, rolDefault: 'volumen', pasoDefault: { pza: 3, g: 15 } },
gelatina_sin_azucar: { nombre: 'gelatina de agua sin azúcar', porCantidad: 125, kcal: 10,  proteinaG: 1.2, carbohidratosG: 1.0, grasaG: 0,   fibraG: 0,   unidades: { porcion: 125, taza: 250, g: 1 }, rolDefault: 'fijo', pasoDefault: { porcion: 0.5 } }
```
Referencias rápidas: 18 uvas ≈ 90 g ≈ 62 kcal (1 equivalente de fruta SMAE) · 10 almendras ≈ 12 g ≈ 70 kcal · 7 mitades de nuez ≈ 17 g ≈ 114 kcal. Añadir unidad `mitad: ['mitad de', 'mitades de']` en `etiquetaUnidad` y `'mitades'` en `formatearDelta`. **Arándanos** = reutilizar `moras_azules` (renombrar label a “moras azules / arándanos frescos”). **Granola** = receta casera de avena tostada (sin ingrediente nuevo).

### 5.2 `SHOPPING_LIST` (`plan-comidas.js`)
Añadir con `stage: 'nutriologa'` (ver Fase 4) y precios MXN realistas:

| id | categoría | qty1 / price1 | qty2 / price2 |
|---|---|---|---|
| `queso_cottage` | Lácteos Ligeros | 1 bote 400 g / 62 | 2 botes / 124 |
| `nuez` | **Nueva categoría “Semillas y Grasas Buenas” 🌰** | 100 g / 45 | 200 g / 90 |
| `almendra` | Semillas y Grasas Buenas | 100 g / 38 | 200 g / 76 |
| `betabel` | Frutas y Verduras | 2 piezas / 18 | 4 piezas / 36 |
| `setas` | Frutas y Verduras | 200 g / 32 | 400 g / 64 |
| `uvas` | Frutas y Verduras | 500 g / 45 | 1 kg / 90 |
| `gelatina_sin_azucar` | Líquidos, Aderezos y Extras | 2 sobres / 34 | 4 sobres / 68 |

Mover `aguacate`, `ejotes`, `champinones`, `jitomate`, `pan_integral`, `tostadas_horneadas`, `moras_azules` para que también formen parte de la lista de la etapa `nutriologa` (la pertenencia por etapa debe derivarse del plan de esa etapa, ver §6.3). `freshNote` para uvas/setas/betabel: “🛒 Comprar frescas por semana”. Nuez/almendra: “🫙 Guardar en frasco hermético; rinde 2 semanas”.

### 5.3 Recetas nuevas (23) — IDs continúan la numeración
Para **cada** receta crear las 4 entradas: `MEAL_OPTIONS` (título, `desc`, `tip`, `utensils`, `hasDairy`, `stage: 'nutriologa'`, `fallbackId`, `origen: 'nutriologa'`), `RECETAS_DETALLE` (`prepTime`, `difficulty`, `ingredients[]`, `items[]` con `foodId/qty/unit/label/role/step/min/max`, `steps[]`, `thermomix{time,summary,steps}` **en al menos 17 de las 23**), `NUTRICION_RECETAS` (`impacto.positivo`, `impacto.precaucion`, `mejorEn`, `evitarSi`, `fibraTipo`; macros se recalculan solos) y `MEAL_INGREDIENTS`. Cocción **sin chile, sin cebolla/ajo crudos, sin fritos**; aceite ≤ 1 cdita por receta; porciones base = las del menú de la nutrióloga (las porciones las ajusta el motor). Cada receta debe salir **`apta` o `precaucion`** en `Condiciones.evaluarReceta` con gastritis + SOP + estricta, salvo las marcadas “1×/sem”.

**Desayunos**
| id | Título | Base (porción nutrióloga) | Notas |
|---|---|---|---|
| `d25` | Claras revueltas con ejotes tiernos y queso cottage | ½ taza ejotes cocidos, 2 claras, 1 tortilla, 3 cdas cottage, 1 cdita aceite | Sin jitomate ni chile; TM6: ejotes en Varoma |
| `d26` | Quesadilla de panela con claras al comal | 1 tortilla, 40 g panela, 2 claras, 1 cdita aceite | fallback `d8` |
| `d27` | Omelette de claras con setas (o champiñones) y panela | 2 claras, ½ taza setas, 40 g panela, 1 tortilla, 1 cdita aceite | Setas bien cocidas; sin pico de gallo |
| `d28` | Pan integral tostado con requesón, aguacate y ensalada tibia de chayote y betabel | 1 rebanada pan integral, 3 cdas requesón, ⅓ aguacate, ½ taza chayote + ½ taza betabel cocidos | Aviso beeturia; sin germen de alfalfa crudo; `fallbackId: 'd6'` |
| `d29` | Pollo deshebrado en salsita tersa de jitomate cocido (sin chile ni cebolla) con tortilla | 40 g pollo, ½ taza jitomate cocido colado, 1 tortilla, 1 cdita aceite | `excluidaEnEstricta` → `strictFallbackId: 'd26'`, `fallbackId: 'd8'` (blanda sin lácteos) |

**Colación matutina**
| id | Título | Base |
|---|---|---|
| `c1_21` | Manzana tibia en gajos con 10 almendras | 1 manzana pelada cocida o asada, 10 almendras (fileteadas en dieta estricta) |
| `c1_22` | Arándanos frescos con queso cottage y nuez | ½ taza moras azules, 3 cdas cottage, 7 mitades de nuez |
| `c1_23` | Uvas medidas con nuez | 12 uvas sin semilla, 6 mitades de nuez (SOP: fruta + grasa buena) |
| `c1_24` | Granola casera sin azúcar (avena tostada con canela y almendra) con manzana cocida | 3 cdas avena tostada, 5 almendras picadas, ½ manzana cocida; TM6 o sartén seco |

**Comida**
| id | Título | Base | Notas |
|---|---|---|---|
| `m26` | Pollo asado con zanahorias baby y ejotes, con tortilla y aguacate | 50 g pechuga, 2 zanahorias, ½ taza ejotes, 2 tortillas, ⅓ aguacate | TM6 Varoma |
| `m27` | Picadillo suave de pavo con zanahoria y calabacita | 60 g pavo molido, ½ taza zanahoria, ½ taza calabacita, 2 tortillas, ⅓ aguacate | Versión sin res de la nutrióloga |
| `m28` | “Rajas” suaves de calabacita y chayote con pollo (sin chile) | 50 g pollo, ⅔ taza calabacita + chayote, 1 cdita aceite, 2 tortillas | |
| `m29` | Bistec magro en salsa tersa de jitomate cocido con chayote y betabel | 50 g res magra, jitomate cocido colado, 2 tazas verduras cocidas, 2 tortillas, ⅓ aguacate | **1×/semana**, `excluidaEnEstricta` → `strictFallbackId: 'm30'`, `fallbackId: 'm1'` (blanda sin lácteos) |
| `m30` | Pescado blanco al vapor con arroz y betabel tibio | 80 g pescado, ½ taza arroz cocido, ½ taza betabel, 1 cdita aceite de oliva | TM6 Varoma + cestillo; `fallbackId: 'm2'` |

**Colación vespertina**
| id | Título | Base |
|---|---|---|
| `c2_21` | Melón en cubos con nuez | 1 taza melón, 9 mitades de nuez |
| `c2_22` | ½ plátano con nuez | ½ plátano, 9 mitades de nuez (SOP: combinado con grasa) |
| `c2_23` | Manzana asada con canela y nuez | 1 manzana, canela, 6 mitades de nuez |
| `c2_24` | Rollitos de pechuga de pavo con queso cottage y aguacate | 2 rebanadas pavo natural, 2 cdas cottage, 2 cdas aguacate (alta en proteína) |

**Cena**
| id | Título | Base |
|---|---|---|
| `n22` | Chayotes tibios con queso cottage y aguacate | ½ taza chayote, 1 tortilla, 3 cdas cottage, ⅓ aguacate |
| `n23` | Tostada horneada de pollo deshebrado con setas salteadas sin grasa y aguacate | 25 g pollo, 1 tostada horneada, ½ taza setas, 1 cda aguacate |
| `n24` | Tostada de panela con chayote cocido y aguacate | 1 tostada horneada, 40 g panela, ⅓ aguacate, ½ taza chayote |
| `n25` | Medio sándwich integral de pechuga de pavo con aguacate (sin cebolla) | 1 rebanada pan integral, 2 rebanadas pavo natural, 1 cdita mayonesa light o 1 cda aguacate, calabacita cocida en tiras |
| `n26` | Espagueti con pollo molido y queso panela | ⅓ taza pasta cocida, 20 g pollo/pavo molido, 20 g panela, 1 cdita aceite de oliva |

Tras agregar: totales = **133 recetas** (110 + 23). Actualizar contadores en `index.html` (subtítulos “110 recetas…”, `#pantry-stat-items` `0 / 67`, `#pantry-stat-ready` `0 de 133`), `SUBTAB_META`, `updatePlanStageUI`, README y pruebas.

### 5.4 Cinco invariantes críticos de `tests/verificar-nutricion.html` (NO romper)
1. **Índices posicionales en `SHOPPING_LIST` (`${gIdx}-${iIdx}` en `localStorage`):** **NUNCA** insertar elementos al inicio o en medio de `SHOPPING_LIST` ni de sus `items[]`. Los nuevos productos de categorías existentes van con `push` **al final** de `items`, y la nueva categoría `'Semillas y Grasas Buenas'` va **al final** de `SHOPPING_LIST` (`SHOPPING_LIST[5]`), preservando `[0][0]='pollo'`, `[1][0]='flor_calabaza'`, `[2][3]='avena'`, `[3][0]='panela'`, `[4][7]='aceite_oliva'`.
2. **Separación de listas del súper por etapa:** `getShoppingStageItemIds('blanda')` **debe seguir devolviendo exactamente 36 ítems** y `getShoppingStageItemIds('transicion')` no debe incluir los 8 exclusivos de dieta blanda (`suero`, `gelatina`, `maicena`, `mayonesa`, `carne_pavo`, `te_hierbabuena`, `te_tila`, `perejil`) ni los exclusivos `stage: 'nutriologa'`. Todo ítem nuevo en `SHOPPING_LIST` lleva `stage: 'nutriologa'`.
3. **Invariante de `fallbackId` para Modo Diarrea:** toda receta con `hasDairy: true`, `stage: 'transicion'` o `stage: 'nutriologa'` **debe** tener un `fallbackId` del **mismo tiempo de comida** que sea **dieta blanda base (`!fb.stage`) y sin lácteos (`!fb.hasDairy`)** (ej. desayunos: `d1`/`d4`/`d5`/`d6`/`d8`; colación 1: `c1_1`/`c1_4`/`c1_6`/`c1_8`; comidas: `m1`/`m2`/`m5`/`m6`/`m7`; colación 2: `c2_2`/`c2_4`/`c2_5`; cenas: `n2`/`n4`/`n5`/`n7`). Para reemplazos exclusivos de `dietaEstricta` (sin diarrea) usar un campo separado `strictFallbackId` (ej. `d29 → d26`, `m29 → m30`).
4. **Auxiliares culinarios en `MEAL_INGREDIENTS`:** cada ID dentro de `PlanComidas.MEAL_INGREDIENTS[mealId]` **debe existir en `SHOPPING_LIST`**. Como `clara_huevo`, `agua`, `sal`, `caldo_pollo`, `vainilla` son auxiliares de `Alimentos.CATALOGO` (no están en `SHOPPING_LIST`), en `RECETAS_DETALLE[id].items` se usa `foodId: 'clara_huevo'`, pero en `MEAL_INGREDIENTS[id]` se registra `'huevo'` (igual que en `d6`).
5. **Longitud máxima de textos de impacto y coherencia Atwater:** en `NUTRICION_RECETAS`, `impacto.positivo.length ≤ 175` y `impacto.precaucion.length ≤ 175`, `mejorEn` no vacío, y `|kcal − (4P + 4C + 9G)| / (4P + 4C + 9G) ≤ 0.16` (se cumple automáticamente al dejar que el bloque final de `nutricion-recetas.js` recalcule desde `RECETAS_DETALLE` vía `Alimentos.calcularReceta`; incluir `<script src="../js/condiciones.js"></script>` también en `tests/verificar-nutricion.html`).

---

## 6. Fase 4 — Etapa “Plan actual (nutrióloga)” y Dieta estricta

### 6.1 Concepto
Tercera etapa del plan: `planStage: 'nutriologa'` — etiqueta **“🩺 Mi plan actual (gastritis · colitis · SOP)”**, subtítulo “Indicado por tu nutrióloga · 1,300 kcal · 14 días”. Se vuelve la **etapa por defecto** al aplicar el preset. Se conservan “Dieta blanda” y “Transición” como etapas de consulta/rotación.

Pool de recetas permitido en `nutriologa`: **todas** las recetas (blanda, transición y nutriologa) que `Condiciones.esPermitidaEnModo(id, ctx)` acepte. Prioridad en `rotateMeal`/`randomizeCurrentDay`: primero `origen: 'nutriologa'`, luego `apta`, luego `adaptada`, luego `precaucion`.

### 6.2 `DEFAULT_NUTRIOLOGA_PLAN` (14 días; Semana A = 1–7, Semana B = 8–14)
```js
[
  { desayuno: 'd25', colacion1: 'c1_21', comida: 'm26', colacion2: 'c2_24', cena: 'n22' },
  { desayuno: 'd26', colacion1: 'c1_22', comida: 'm30', colacion2: 'c2_21', cena: 'n23' },
  { desayuno: 'd27', colacion1: 'c1_23', comida: 'm27', colacion2: 'c2_22', cena: 'n24' },
  { desayuno: 'd28', colacion1: 'c1_24', comida: 'm28', colacion2: 'c2_23', cena: 'n25' },
  { desayuno: 'd6',  colacion1: 'c1_21', comida: 'm29', colacion2: 'c2_14', cena: 'n26' },
  { desayuno: 'd13', colacion1: 'c1_8',  comida: 'm16', colacion2: 'c2_24', cena: 'n12' },
  { desayuno: 'd9',  colacion1: 'c1_22', comida: 'm24', colacion2: 'c2_13', cena: 'n5'  },
  { desayuno: 'd25', colacion1: 'c1_23', comida: 'm1',  colacion2: 'c2_21', cena: 'n22' },
  { desayuno: 'd27', colacion1: 'c1_6',  comida: 'm26', colacion2: 'c2_16', cena: 'n16' },
  { desayuno: 'd26', colacion1: 'c1_24', comida: 'm2',  colacion2: 'c2_23', cena: 'n23' },
  { desayuno: 'd14', colacion1: 'c1_21', comida: 'm28', colacion2: 'c2_22', cena: 'n24' },
  { desayuno: 'd28', colacion1: 'c1_22', comida: 'm6',  colacion2: 'c2_24', cena: 'n2'  },
  { desayuno: 'd8',  colacion1: 'c1_17', comida: 'm30', colacion2: 'c2_14', cena: 'n26' },
  { desayuno: 'd1',  colacion1: 'c1_23', comida: 'm27', colacion2: 'c2_21', cena: 'n21' }
]
```
Validar con prueba que cada ID existe y que con dieta estricta cada día tiene sustituto válido (`fallbackId` o reemplazo automático por la mejor opción permitida del mismo tiempo). Persistencia: `Storage` clave `dieta_nutriologa_plan_v1`; checks del súper: `dieta_blanda_shopping_nutriologa_v1`.

### 6.3 Cambios en `plan-comidas.js`
- Crear un registro `STAGES = { blanda: {...}, transicion: {...}, nutriologa: {...} }` (label, icono, semanas “Semana A/B”, plan por defecto, clave de storage, clave de checks del súper) y **refactorizar** los `if (stage === 'transicion') … else …` a usar el registro: `getActivePlan`, `loadState/saveState`, `setPlanStage`, `updatePlanStageUI`, `renderWeekSelector`, `getDayStorageKey`, `getPlanIngredientIdsForStage`, `getShoppingStageItemIds`, `getSharedStageIngredientIds`, `getActiveShoppingCheckedMap`, `normalizeShoppingStageFilter`, `setShoppingStage`, `updateShoppingStageUI`, `renderShoppingList`, `copyShoppingList`, `renderPantry`, `renderOptionsCatalog`.
- `isMealAllowedInCurrentMode(opt)`: en `nutriologa` delegar en `Condiciones.esPermitidaEnModo`; en modo diarrea mantener la regla actual (sin lácteos ni transición) **y** además las reglas de condiciones.
- `getBaseTodayMeals`: si la receta del día no está permitida (estricta/diarrea) → `fallbackId` o `getBestAllowedOption(slot)`; marcar `swappedByCondicion` con motivo para mostrar chip “🔄 Cambiado por dieta estricta”.
- `getDayNutritionContext`: pasar `opciones.condiciones = Condiciones.condicionesActivas(perfil, { diarrheaMode })` a `Alimentos.ajustarDia`.
- Tarjetas del día, catálogo y modal: mostrar `Condiciones.resumenEtiquetas` (chips) y en el modal una caja “🩺 Adaptaciones para tu perfil” con sustituciones (ingrediente tachado → nuevo) y notas (`nota` de banderas). Catálogo: filtros nuevos **“🩺 Aptas para mí”** (por defecto activo cuando hay gastritis/SOP) y **“🥗 De mi nutrióloga”** (`origen === 'nutriologa'`).
- Lista del súper: tercer botón de etapa “🩺 Lista Plan actual”.

### 6.4 Interruptor “Dieta estricta (gastritis)”
- Ubicación: dentro de la tarjeta de Rotación (junto a “Priorizar mi alacena”), no en el header. Switch rosa/rojo suave; `aria-checked`; estado = `perfil.dietaEstricta.activa` (fuente única; el switch actualiza el perfil con `Storage`).
- Banner cuando está activa: “🩺 **Dieta estricta activa** (indicación médica por gastritis). Pausamos limón, jitomate, res, lentejas y otros irritantes; comidas pequeñas cada 3 h. Revisa con tu médico cuándo terminarla (sugerido: {revisarEl}).”
- Al pasar `revisarEl`: recomendación “¿Tu médico ya te dio de alta de la dieta estricta?” con botones “Sí, desactivar” / “Seguir”.
- Coexistencia con **Modo diarrea**: ambos pueden estar activos; diarrea agrega su filtro (sin lácteos) y la sustitución `pan_blanco → pan_integral` se **desactiva** (`salvoSi: ['diarrea','brote']`).

### 6.5 Textos que hay que actualizar (ya no son ciertos)
- `index.html` banner `#transition-stage-banner` (“¡Completaste… tu tratamiento!”) → mostrarlo solo en etapa transición y reescribir sin afirmar que el tratamiento terminó.
- Regla `nutri_transicion_gradual` en `recomendaciones.js` (dice “completar… tu tratamiento”) → condicionarla a que no haya tratamiento activo (Fase 5) y reescribir.
- Header `<p>` “Transición a dieta regular • 5 comidas • Cuidado digestivo” → dinámico según etapa (ej. “Plan actual • 1,300 kcal • Gastritis · Colitis · SOP”).
- `<title>`/manifest: “Plan de Carito — Bienestar digestivo”.
- Guía “Dejar para después… espera 2 semanas” → integrar en la nueva vista Consejos (§9.3).

**Aceptación Fase 4:** con el preset aplicado, la etapa activa es `nutriologa`; el día 1 muestra d25/c1_21/m26/c2_24/n22; con dieta estricta el día 5 cambia `m29 → m30` con chip; el catálogo filtra “Aptas para mí”; el súper de la etapa incluye cottage, nuez, almendra, betabel, setas, uvas.

---

## 7. Fase 5 — Módulo “Mi Tratamiento” (`js/medicamentos.js`, nuevo)

### 7.1 Datos (`Storage`)
- `tratamiento_v1`: `{ version: 1, receta: { fecha: '2026-12-20', medico: 'Médico tratante' }, items: [Med] }`
- `tratamiento_tomas_v1`: `{ 'YYYY-MM-DD': { [medId]: { [hora]: timestampISO } } }`

```js
// Med
{ id, nombre, principio, presentacion, tipo: 'medicamento' | 'suplemento',
  para, dosis, frecuenciaHoras, tomasPorDia, duracionDias /* null = indefinido */,
  inicio: 'YYYY-MM-DD', horarios: ['HH:MM'], momento: 'ayunas' | 'antes_alimentos' | 'con_alimentos' | 'indistinto',
  instrucciones, avisos: [ ... ], activo: true, color }
```

### 7.2 Preset `TRATAMIENTO_2026_12` (horarios editables; base = horarios de comida de la app: 9:30 / 12:30 / 15:00 / 18:00 / 21:00)
| id | Nombre | Inicio | Duración → último día | Horarios por defecto | Momento / instrucciones |
|---|---|---|---|---|---|
| `kicab` | Ki-Cab (tegoprazán) 50 mg | 2026-12-20 | 30 días → **2027-01-18** | 08:45 | **En ayunas** (indicación médica), con un vaso de agua, tragar entera |
| `trimebutina` | Trimebutina 200 mg | 2026-12-20 | 14 días → **2027-01-02** | 09:10 · 14:40 · 20:40 | **Antes de los alimentos** (≈ 20 min antes de desayuno, comida y cena). Botón “Usar intervalo de 8 h exactas” que propone 07:00 · 15:00 · 23:00. Texto: “Tu receta dice cada 8 h antes de los alimentos; si tienes duda sobre los horarios, confírmalo con tu médico.” |
| `clonixinato` | Clonixinato de lisina / Butilhioscina 250/10 mg | 2026-12-20 | 3 días → **2026-12-22** | 09:45 · 17:45 · 01:45 | Para dolor. **Con algo de alimento**. Avisos: AINE + gastritis; no exceder los 3 días; si hay ardor/dolor fuerte o heces negras, buscar atención |
| `probiotico` | Probiótico (marca por definir) | — | indefinido | 09:30 | `activo: false` hasta que Carito lo active y escriba la marca. “Sigue la etiqueta; en general con el desayuno o 30 min antes.” |

Cálculos (funciones puras, testeables): `ultimoDia(med)`, `diasRestantes(med, hoy)`, `estado(med, hoy)` → `'por_iniciar' | 'activo' | 'ultimo_dia' | 'concluido'`, `tomasEsperadasHoy`, `adherencia(medId, dias=7)`, `proximaToma(ahora)`.

### 7.3 UI
1. **Horarios → nueva tarjeta “💊 Mi Tratamiento”** (encima de “Mi Perfil de Salud”): lista de medicamentos con chip de estado y días restantes (“Día 2 de 30”), horarios editables (`<input type=time>`), switch activo, botón “Editar” (nombre, dosis, inicio, duración, horarios, momento, instrucciones), “➕ Agregar medicamento/suplemento”, “Restaurar receta del 20/12”.
2. **Alergias** en la misma tarjeta (lectura de `perfil.alergias`, caja roja): “⚠️ Alergia: Metoclopramida. Avisa siempre a médicos y farmacéuticos.” Al agregar un medicamento cuyo nombre contenga una alergia registrada (comparación normalizada sin acentos; incluir alias conocidos de metoclopramida como “Plasil” y “Primperan”), mostrar `confirm` de advertencia en rojo.
3. **Plan → tarjeta compacta “💊 Tomas de hoy”** arriba de las comidas del día: chips por toma con hora (✓ tomada / pendiente / atrasada > 60 min) que se marcan con un toque; tomas “en ayunas” aparecen antes del desayuno, “antes de alimentos” asociadas al tiempo de comida correspondiente. Si todos concluyeron → ocultar.
4. **Comida del día:** si `trimebutina` está activa, en desayuno/comida/cena mostrar recordatorio pequeño “💊 Trimebutina 20 min antes”.
5. **Hero (`temas.js`)**: chip “💊 {tomadas}/{esperadas} tomas” y chip “🩺 Dieta estricta” si aplica.
6. **Exportar .ics** (`horarios.js`): nuevo botón “Agregar tomas al calendario”: un VEVENT por horario con `RRULE:FREQ=DAILY;COUNT={días restantes}`, `UID:carito_med_{id}_{HHMM}@plancarito.app`, VALARM `-PT5M`. Añadir esos UIDs a `downloadCancelIcs`. Los recordatorios .ics de comidas no cambian.
7. Fin de tratamiento: el día posterior a `ultimoDia` → toast/recomendación “Concluiste {nombre} 🎉”; para clonixinato, bloquear el registro de toma con aviso (§1.4).

**Aceptación Fase 5:** con el preset y hoy = 2026-12-21: Ki-Cab “Día 2 de 30”, Trimebutina “Día 2 de 14”, Clonixinato “Día 2 de 3 · termina mañana”; el 2026-12-23 Clonixinato aparece “concluido”; la adherencia se calcula correctamente; el .ics contiene 30/14/3 días (o los restantes).

---

## 8. Fase 6 — Composición corporal y actividad física

### 8.1 Mediciones (`perfil_composicion_historial`)
```js
{ fecha: '2026-12-21', hora: '09:08', fuente: 'InBody 120 · Salud Digna',
  pesoKg: 53.4, grasaKg: 16.3, pgc: 30.4, mmeKg: 20.2, masaLibreGrasaKg: 37.1,
  aguaL: 27.1, proteinaKg: 7.3, mineralesKg: 2.67, grasaVisceral: 6,
  icc: 0.85, cinturaCm: 68, caderaCm: 92, tmbKcal: 1172, puntuacion: 72,
  presion: { sistolica: 99, diastolica: 57 },
  objetivos: { controlGrasaKg: -4.0, controlMusculoKg: 3.7, pesoIdealKg: 53.1 },
  segmental: { magra: { brazoIzq: 1.74, brazoDer: 1.71, tronco: 16.9, piernaIzq: 5.57, piernaDer: 5.62 },
               grasa: { brazoIzq: 1.1, brazoDer: 1.1, tronco: 8.0, piernaIzq: 2.5, piernaDer: 2.5 } } }
```
- UI en **Plan → Mis Metas y Salud** (debajo de las metas): tarjeta **“📊 Mi composición corporal”** con: última medición, metas derivadas (grasa objetivo 12.3 kg, masa magra +3.7 kg → 40.8 kg, PGC objetivo ≈ 23 %), barras de progreso desde la línea base, mini-historial (tabla o sparkline SVG inline sin librerías), botón “➕ Nueva medición” (formulario con los campos principales; segmental opcional en `<details>`).
- Nunca usar lenguaje estigmatizante; enfatizar “fuerza y energía”, no “bajar de peso”.
- `perfil.pesoKg` se sincroniza con la medición más reciente (y con `perfil_peso_historial`).

### 8.2 Actividad física (Diario)
- Nuevo bloque en Diario **“🏋️ Movimiento de hoy”**: chips de tipo (Fuerza/resistencia · Caminata · Estiramiento/yoga · Descanso por malestar), minutos (10/20/30/45/60 o input) y esfuerzo (suave/moderado). Entrada `type: 'actividad'` en `dieta_blanda_diario_v1` (mostrar en historial, CSV y resumen médico).
- Meta semanal mostrada: **≥ 150 min/sem y fuerza ≥ 2 días no consecutivos**; nutrióloga: 30 min/día.
- Seguridad: si hoy/ayer hay “Dolor intenso” o malestar ≥ 4, sugerir solo caminata suave o descanso.

---

## 9. Fase 7 — Recomendaciones, Consejos, resumen médico

### 9.1 `recomendaciones.js` — contexto y reglas nuevas
Ampliar `buildContext()` con: `tratamiento` (estados y tomas pendientes de hoy), `dietaEstricta`, `banderas` nuevas, `actividad7d` (minutos y días de fuerza), `ultimaComposicion`, `horasDesdeUltimaComida` (según horarios), `ardorReciente` (síntomas “Acidez”/“Reflujo”).

| id | cat. | prio | Cuándo | Título / texto (resumen) |
|---|---|---|---|---|
| `alerta_aine_gastritis` | alerta | 1 | clonixinato activo y (gastritis o ardor/dolor intenso registrado) | “Cuida tu estómago con el analgésico”: tómalo con alimento, solo los 3 días indicados; si hay ardor fuerte, vómito o heces negras, busca atención. |
| `alerta_clonixinato_fin` | alerta | 1 | clonixinato concluido y se intentó registrar toma / o último día | “Hoy es tu último día de analgésico” / “Tu receta era por 3 días”. |
| `med_tomas_pendientes` | medicamento (nueva categoría 💊) | 1 | toma atrasada > 60 min | “Te falta {med} de las {hora}” + acción “Marcar tomada”. |
| `med_kicab_ayunas` | medicamento | 2 | Ki-Cab activo, hora < 10 y no tomado | “Ki-Cab en ayunas, antes de tu desayuno”. |
| `gastritis_estricta` | nutricion | 2 | dietaEstricta | “Dieta estricta: comidas pequeñas cada 3 h, sin picante, ácidos, café ni fritos”. |
| `gastritis_no_ayuno` | habitos | 2 | gastritis y > 4 h despierta sin comida registrada (o colación omitida) | “No pases más de 4 h sin comer”. |
| `gastritis_cena` | habitos | 3 | gastritis | “Cena 2–3 h antes de acostarte y no te recuestes enseguida”. |
| `sop_combinar` | nutricion | 2 | sop | “Fruta o pan siempre acompañados de proteína o grasa buena (nuez, almendra, aguacate)”. |
| `sop_sin_azucar` | nutricion | 3 | sop y el menú del día tuvo sustituciones por azúcar/miel | “Hoy adaptamos {n} recetas sin azúcar ni miel 🌸”. |
| `recomp_proteina` | nutricion | 2 | recomposicion y proteína del día < mínimo | “Te faltan ~{g} g de proteína; prueba +2 claras o +3 cdas de cottage” + acción agregar booster. |
| `recomp_fuerza` | actividad | 2 | recomposicion/sop y < 2 días de fuerza en 7 días y sin dolor intenso | “Fuerza 2 días esta semana (no seguidos): sentadilla a silla, puente de glúteo, remo con liga”. |
| `probiotico_constancia` | habitos | 3 | probiótico activo | “Tómalo diario; la constancia cuenta más que la hora”. |
| `presion_baja_hidratacion` | hidratacion | 2 | última presión sistólica < 100 | “Tu presión estaba algo baja (99/57): hidrátate a sorbos y levántate despacio”. |
| `betabel_aviso` | habitos | 3 | hoy hay receta con betabel | “El betabel puede pintar de rojo la orina o las heces; no es sangre”. |
| `dieta_estricta_revision` | alerta | 2 | hoy > `revisarEl` | “¿Tu médico ya te dio de alta de la dieta estricta?” + acciones. |

Ajustes: `MAX_CARDS` puede subir a 5 si hay categoría `medicamento`; añadir estilo `medicamento: { bg: 'bg-violet-50/80 border-violet-200', badge: 'bg-violet-100 text-violet-800', icon: '💊', label: 'Tratamiento' }`. Tarjetas de metas: energía muestra “1,300 kcal · indicada por tu nutrióloga” y debajo “Ref. calculada: …”; agua “7 vasos (1,590 ml) · indicada”; proteína “75–85 g · recomposición”. Añadir línea fija: “⚠️ Alergia registrada: Metoclopramida”.

### 9.2 `diario.js` — resumen para el médico y CSV
- Encabezado: diagnósticos activos, **ALERGIAS** (en mayúsculas, primero), metas clínicas, dieta estricta.
- Sección “TRATAMIENTO ACTUAL”: cada medicamento con dosis, horario, día X de N y **adherencia 7 días (%)**.
- Sección “COMPOSICIÓN CORPORAL”: última medición y cambio vs. línea base.
- Actividad física de 7 días (min totales, días de fuerza).
- Agregar síntoma matutino **“Ardor / acidez”** (ya existe “Acidez”; renombrar a “Acidez / ardor”) y en comidas **“Ardor en el estómago”**; mapear a token `reflujo/ardor` en `mapSymptomsToTokens`.
- CSV: columnas nuevas `Tomas_Hoy`, `Adherencia_7d_pct`, `Actividad_min`, `Dieta_Estricta`.

### 9.3 Vista Consejos (`index.html`, subvista `plan-view-guia`)
Reescribir con:
1. Tarjeta **“Tu plan actual en 1 minuto”**: 5 comidas cada ~3 h, 1,300 kcal, 7 vasos de agua simple, proteína en cada comida, fuerza 2×/sem, dormir 7–8 h.
2. **Matriz Disminuir / Evitar / Eliminar** de §2 en 3 columnas con chips por condición (Colitis 🌿, Gastritis 🔥, SOP 🌸). En móvil: acordeón por nivel.
3. “Cómo adaptamos el menú de tu nutrióloga” (tabla §2.1 en lenguaje sencillo).
4. Señales de alarma (mantener las actuales + “heces negras o vómito con sangre”, “dolor que no cede con el tratamiento”).
5. Conservar la guía de transición como sección plegable “Para más adelante (cuando tu médico lo indique)”.

---

## 10. Fase 8 — Pruebas, PWA y documentación

### 10.1 `tests/requerimientos.test.html` (los 6 casos actuales deben seguir pasando)
- **Caso G — Carito (preset):** 24 a, 159 cm, 53.4 kg, ligero, recuperación, recomposición, gastritis+SOP, metas 1300/1590 → `imc 21.1`, `energia.rango [1300,1300]`, `fuente 'clinica'`, `proteina.gramos [75,85]`, `agua.ml 1590`, `vasos 7`, banderas correctas, Vitamina D destacada.
- **Caso H — Recomposición sin meta clínica:** energía = GET (sin +300), proteína 1.4–1.6 g/kg.
- **Caso I — Meta clínica inválida (900 kcal o 5000 ml):** se ignora y se usa el cálculo.
- **Caso J — Migración v1 → v2:** un perfil v1 se carga sin errores con defaults.

### 10.2 `tests/verificar-nutricion.html`
- Cambiar 110 → **133** (MEAL_OPTIONS, RECETAS_DETALLE, NUTRICION_RECETAS, MEAL_INGREDIENTS); 60 → **67** ingredientes de súper; TM6 ≥ **105**.
- Atwater ±16 % en todas; todos los `foodId` existen en `CATALOGO`.
- `DEFAULT_NUTRIOLOGA_PLAN`: 14 días, IDs válidos, cada día con opción permitida en dieta estricta.
- Simulación `ajustarDia` con perfil Carito: total final entre **1,240 y 1,360 kcal** y proteína ≥ 75 g en ≥ 10 de los 14 días (con boosters sugeridos si hace falta; reportar los días que no lleguen).

### 10.3 Nuevos archivos de prueba
- `tests/condiciones.test.html`: casos de §4 (aceptación) + sustituciones (`miel` qty 0, `gelatina → gelatina_sin_azucar`, `pan_blanco → pan_integral` excepto en diarrea).
- `tests/medicamentos.test.html`: `ultimoDia` (Ki-Cab 2027-01-18, Trimebutina 2027-01-02, Clonixinato 2026-12-22), `estado` en fechas límite, adherencia, cruce de año, detección de alergia (“Plasil”, “metoclopramida”, “METOCLOPRAMIDA”).

### 10.4 Mapa exacto de inserción en `index.html`, PWA y docs
- **Puntos exactos de inserción DOM en `index.html`:**
  1. **Selector de etapa (`#plan-view-semanal`, ~l. 342):** añadir tercer botón `id="stage-btn-nutriologa"` (primero a la izquierda: `🩺 Mi Plan Actual`) junto a `#stage-btn-transicion` y `#stage-btn-blanda`.
  2. **Interruptor y banner de Dieta Estricta (`#plan-view-semanal`, ~l. 384):** debajo o al lado de la barra `#pantry-mode-toggle`, insertar switch `id="strict-diet-toggle"` (`role="switch"`, `aria-checked`) y banner `id="strict-diet-banner"`.
  3. **Chip de agua del resumen de día (~l. 446):** agregar `id="selected-day-water-chip"` al `<span>💧 2L líquidos tibios</span>` para actualizarlo dinámicamente (`1.59 L / 7 vasos` cuando haya meta clínica).
  4. **Tarjeta compacta de tomas de hoy (`#plan-view-semanal`, ~l. 450):** insertar `<div id="tratamiento-hoy-container" class="no-print"></div>` justo **antes** de `#daily-nutrition-summary`.
  5. **Composición corporal (`#plan-view-metas`, ~l. 457):** insertar `<div id="composicion-corporal-container" class="no-print"></div>` justo **debajo** de `#metas-hoy-container`.
  6. **Tercer botón en Lista del Súper (`#plan-view-compras`, ~l. 602):** añadir `id="shopping-stage-btn-nutriologa"` junto a `#shopping-stage-btn-transicion` y `#shopping-stage-btn-blanda`.
  7. **Bloque de actividad física en Diario (`#view-diario`, ~l. 1070):** insertar tarjeta de **“🏋️ Movimiento de hoy”** entre el Bloque 2 (Evaluación de comidas) y el Bloque 3 (Nota libre).
  8. **Tarjeta Mi Tratamiento en Horarios (`#view-horarios`, ~l. 1396):** insertar `<div id="tratamiento-salud-card" ...>` con `<div id="tratamiento-form-container"></div>` justo **antes** de `#perfil-salud-card`.
  9. **Scripts al final de `index.html` (~l. 1500):** añadir `<script src="./js/condiciones.js"></script>` (después de `alimentos.js` y antes de `recetas.js`) y `<script src="./js/medicamentos.js"></script>` (después de `horarios.js` y antes de `recomendaciones.js`). `App.init()` llama `Medicamentos.init()` antes de `Recomendaciones.init()`.
- `sw.js`: agregar `./js/condiciones.js` y `./js/medicamentos.js` a `ASSETS_TO_CACHE` y subir `CACHE_NAME` a `'plan-carito-v19'`.
- `README.md`: describir triple condición, etapa Plan actual, Mi Tratamiento, composición corporal, 133 recetas, pruebas nuevas y la nota de privacidad.

### 10.5 Verificación manual final (servir con `python -m http.server` o `npx serve` y revisar en 390×844 y escritorio)
1. Aplicar preset → metas 1,300 kcal / 7 vasos / 75–85 g; etapa “Mi plan actual”; tratamiento cargado; InBody visible.
2. Recorrer 14 días: sin recetas con limón/res/jitomate en dieta estricta; chips y modal de adaptaciones correctos.
3. Marcar tomas, ver adherencia, exportar .ics y abrirlo.
4. Copiar resumen médico: alergia primero, tratamiento, composición.
5. Modo diarrea + dieta estricta simultáneos sin errores de consola.
6. Pruebas en `tests/*.html` en verde.
7. Recargar sin red (PWA) y confirmar que carga con la nueva caché.

---

## 11. Reglas de implementación

- **No** romper claves existentes de `localStorage`; migrar en lectura. Datos nuevos siempre con `Storage`.
- Archivos en **UTF-8 sin BOM**; respetar finales de línea de cada archivo (algunos son CRLF, p. ej. `perfil.js`, `plan-comidas.js`; otros LF, p. ej. `requerimientos.js`, `alimentos.js`). PowerShell 5.1 muestra acentos como “Ã©”: es solo visualización; no “corregir” el texto.
- `plan-comidas.js` es grande (~4,100 líneas): editar por bloques, sin reformatear lo demás.
- Accesibilidad: `role="switch"`/`aria-checked` en switches, `aria-label` en botones de ícono, contraste AA, botones ≥ 44 px.
- Tono: cálido, en femenino, sin culpas ni lenguaje de peso estigmatizante (“más fuerza y energía”, no “bajar”).
- Hacer commits por fase (mensajes `feat: …` en inglés como el historial actual). **No** hacer push sin autorización del usuario. **No** agregar `docs/consulta-*` al repo.

---

## 12. Fuera de alcance

- Recomendar marcas/dosis de probióticos o cualquier suplemento; cambiar dosis/horarios médicos; diagnósticos automáticos.
- Notificaciones push reales (se mantiene el enfoque .ics).
- Sincronización en la nube o cuentas.

## 13. Preguntas abiertas (el ejecutor usa el valor por defecto si no hay respuesta)

| # | Pregunta | Valor por defecto |
|---|---|---|
| 1 | Preset en código des-identificado (A) o importación de archivo JSON privado (B) | **A** |
| 2 | Trimebutina: antes de las 3 comidas (09:10/14:40/20:40) o cada 8 h exactas (07:00/15:00/23:00) | **Antes de las 3 comidas**, editable |
| 3 | ¿Hasta cuándo dura la dieta estricta? | Revisar el **2027-01-02** (fin de trimebutina) |
| 4 | Fase de colitis en el perfil | **recuperacion** (la dieta estricta cubre la fase aguda de gastritis) |
| 5 | Marca/horario del probiótico | Inactivo hasta que Carito lo configure |
| 6 | Ingredientes nuevos que a Carito no le gusten | Incluir los 7 |
| 7 | ¿Recetas nuevas también disponibles en etapas blanda/transición? | Solo en `nutriologa` (y catálogo con filtro) |
