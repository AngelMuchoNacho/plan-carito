/**
 * Plan de Carito — Motor de Recomendaciones Personalizadas y Tarjeta "Tus metas de hoy" (recomendaciones.js)
 * Combina el perfil de salud, los requerimientos calculados, el diario de síntomas (últimos 7 días),
 * la hidratación y el menú activo para mostrar hasta 4 recomendaciones útiles al día.
 */

const Recomendaciones = {
    DISMISSED_PREFIX: 'recomendaciones_ocultas_',
    MAX_CARDS: 4,

    SEÑALES_MEDICAS: 'Busca atención médica si notas: sangre en las heces, fiebre, dolor que no cede, más de 6 evacuaciones al día, mareo u orina muy oscura.',

    init() {
        this.render();
    },

    getDateKeyOffset(daysAgo) {
        const d = new Date();
        d.setDate(d.getDate() - daysAgo);
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${y}-${m}-${day}`;
    },

    getDismissedToday() {
        return Storage.get(this.DISMISSED_PREFIX + Storage.getTodayKey(), []);
    },

    dismiss(ruleId) {
        const key = this.DISMISSED_PREFIX + Storage.getTodayKey();
        const list = this.getDismissedToday();
        if (!list.includes(ruleId)) {
            list.push(ruleId);
            Storage.set(key, list);
        }
        this.render();
        if (window.App) App.showToast('Recomendación ocultada por hoy', '✓');
    },

    mapSymptomsToTokens(symptomsArr = []) {
        const tokens = new Set();
        (symptomsArr || []).forEach(s => {
            const low = String(s).toLowerCase();
            if (low.includes('urgencia')) tokens.add('diarrea');
            if (low.includes('reflujo') || low.includes('acidez') || low.includes('ardor')) tokens.add('reflujo');
            if (low.includes('gases') || low.includes('inflamación') || low.includes('inflamacion')) tokens.add('gases');
            if (low.includes('náuseas') || low.includes('nauseas')) tokens.add('nauseas');
        });
        return Array.from(tokens);
    },

    buildContext() {
        const perfil = window.Perfil ? Perfil.get() : null;
        const calculo = window.Perfil ? Perfil.getCalculo() : null;
        const today = Storage.getTodayKey();
        const yesterday = this.getDateKeyOffset(1);
        const last7Keys = new Set();
        for (let i = 0; i < 7; i++) last7Keys.add(this.getDateKeyOffset(i));

        // Diario de síntomas (últimos 7 días)
        const allEntries = window.Diario ? Diario.getEntries() : Storage.get('dieta_blanda_diario_v1', []);
        const entries7d = allEntries.filter(e => e && last7Keys.has(e.dateKey));
        const entriesToday = entries7d.filter(e => e.dateKey === today);

        const sintomasHoyRaw = [];
        entriesToday.forEach(e => {
            if (Array.isArray(e.symptoms)) sintomasHoyRaw.push(...e.symptoms);
        });
        const sintomasHoyTokens = this.mapSymptomsToTokens(sintomasHoyRaw);

        // Días consecutivos recientes con malestar >= 4
        let diasMalestarAltoSeguidos = 0;
        for (let i = 0; i < 7; i++) {
            const dk = this.getDateKeyOffset(i);
            const dayEntries = entries7d.filter(e => e.dateKey === dk && (e.type === 'morning' || e.type === 'meal'));
            const hasHigh = dayEntries.some(e => Number(e.score) >= 4);
            if (hasHigh) {
                diasMalestarAltoSeguidos++;
            } else if (i > 0) {
                break;
            }
        }

        const dolorIntenso7d = entries7d.filter(e =>
            Array.isArray(e.symptoms) && e.symptoms.some(s => String(s).toLowerCase().includes('dolor intenso'))
        ).length;

        const malSueno7d = entries7d.filter(e =>
            e.type === 'morning' && e.sleep && (e.sleep.includes('poco') || e.sleep.includes('desperté'))
        ).length;

        const reflujo7d = entries7d.filter(e =>
            Array.isArray(e.symptoms) && e.symptoms.some(s => {
                const l = String(s).toLowerCase();
                return l.includes('reflujo') || l.includes('acidez') || l.includes('ardor');
            })
        ).length;

        const ardorReciente = entriesToday.some(e =>
            Array.isArray(e.symptoms) && e.symptoms.some(s => {
                const l = String(s).toLowerCase();
                return l.includes('acidez') || l.includes('ardor') || l.includes('dolor intenso');
            })
        );

        // Tratamiento médico (Fase 5)
        const tomasHoy = window.Medicamentos ? Medicamentos.tomasEsperadasHoy() : [];
        const tomaAtrasada = tomasHoy.find(t => t.atrasada) || null;
        const medItems = window.Medicamentos ? Medicamentos.getItems() : [];
        const kicabMed = medItems.find(m => m.id === 'kicab');
        const kicabPendienteManana = Boolean(
            kicabMed && window.Medicamentos && ['activo', 'ultimo_dia'].includes(Medicamentos.estado(kicabMed))
            && tomasHoy.some(t => t.med.id === 'kicab' && !t.tomada)
        );
        const clonixMed = medItems.find(m => m.id === 'clonixinato');
        const clonixEstado = clonixMed && window.Medicamentos ? Medicamentos.estado(clonixMed) : null;
        const probMed = medItems.find(m => m.id === 'probiotico');
        const probActivo = Boolean(probMed && window.Medicamentos && Medicamentos.estado(probMed) === 'activo');
        const tieneTratamientoActivo = Boolean(window.Medicamentos && Medicamentos.hasActiveTreatment());

        // Actividad física últimos 7 días y composición corporal
        const actividad7d = (window.Diario && typeof Diario.getWeeklyActivityStats === 'function')
            ? Diario.getWeeklyActivityStats()
            : { totalMin: 0, fuerzaDias: 0, registros: 0 };
        const ultimaComposicion = (window.Perfil && typeof Perfil.getLatestComposition === 'function')
            ? Perfil.getLatestComposition()
            : null;

        // Análisis del menú del día (betabel, sustituciones SOP, proteína faltante)
        let hayBetabelHoy = false;
        let sustitucionesSopHoy = 0;
        let deficitProteinaHoy = 0;
        if (window.PlanComidas && typeof PlanComidas.getDayNutritionContext === 'function') {
            const dayCtx = PlanComidas.getDayNutritionContext();
            dayCtx.meals.forEach(m => {
                (m.adjustedItems || []).forEach(ai => {
                    if (ai.item && ai.item.foodId === 'betabel') hayBetabelHoy = true;
                    if (ai.item && ai.item.sustituido && /sop/i.test(ai.item.motivo || '')) sustitucionesSopHoy++;
                });
            });
            deficitProteinaHoy = dayCtx.remainingProt || 0;
        }

        const comidasHoyCount = entriesToday.filter(e => e.type === 'meal').length;

        const notasEmocionales7d = entries7d.filter(e =>
            e.type === 'note' && /estr[eé]s|ansied|trist|agobi|llor|preocup|nervi|cansad/i.test(e.content || '')
        ).length;

        // Hidratación hoy y ayer
        const hydroGoal = window.Hidratacion ? Hidratacion.goal : Storage.get('dieta_blanda_hidra_goal', 8);
        const readHydro = (dk) => {
            const d = Storage.get('dieta_blanda_hidra_' + dk, null);
            if (!d) return { hasData: false, total: 0, pct: 0 };
            const total = (d.agua || 0) + (d.te || 0) + (d.suero || 0);
            return { hasData: true, total, pct: hydroGoal > 0 ? Math.round((total / hydroGoal) * 100) : 0 };
        };
        const hidratacionHoy = readHydro(today);
        const hidratacionAyer = readHydro(yesterday);

        // Próxima comida del menú y verificación de evitarSi
        const horaActual = new Date().getHours();
        let nextMealConflict = null;
        if (window.PlanComidas && sintomasHoyTokens.length > 0) {
            const activeMeals = PlanComidas.getTodayActiveMeals();
            const slotHours = { desayuno: 11, colacion1: 14, comida: 17, colacion2: 20, cena: 24 };
            const upcoming = activeMeals.find(a => horaActual < (slotHours[a.slot.key] || 24)) || activeMeals[activeMeals.length - 1];
            if (upcoming && upcoming.nutrition && upcoming.nutrition.impacto && Array.isArray(upcoming.nutrition.impacto.evitarSi)) {
                const clashed = upcoming.nutrition.impacto.evitarSi.find(tok => sintomasHoyTokens.includes(tok));
                if (clashed) {
                    const opts = PlanComidas.MEAL_OPTIONS[upcoming.slot.key] || [];
                    let alt = upcoming.meal.fallbackId ? opts.find(o => o.id === upcoming.meal.fallbackId) : null;
                    if (!alt) {
                        alt = opts.find(o => {
                            const n = PlanComidas.getMealNutrition(o.id);
                            return o.id !== upcoming.meal.id && n && n.impacto && !n.impacto.evitarSi.includes(clashed);
                        });
                    }
                    nextMealConflict = { slot: upcoming.slot, meal: upcoming.meal, symptom: clashed, alternative: alt };
                }
            }
        }

        return {
            perfil,
            calculo,
            horaActual,
            sintomasHoyTokens,
            tieneUrgenciaHoy: sintomasHoyTokens.includes('diarrea'),
            diasMalestarAltoSeguidos,
            dolorIntenso7d,
            malSueno7d,
            reflujo7d,
            notasEmocionales7d,
            hidratacionHoy,
            hidratacionAyer,
            hydroGoal,
            nextMealConflict,
            ardorReciente,
            tomaAtrasada,
            kicabPendienteManana,
            clonixEstado,
            intentoClonixVencido: Boolean(window.Medicamentos && Medicamentos.intentoClonixinatoVencido),
            probActivo,
            tieneTratamientoActivo,
            actividad7d,
            ultimaComposicion,
            hayBetabelHoy,
            sustitucionesSopHoy,
            deficitProteinaHoy,
            comidasHoyCount
        };
    },

    /**
     * Catálogo declarativo de reglas (fácil de editar, estilo MEAL_OPTIONS)
     * Prioridad: 1 = Alerta clínica suave, 2 = Acción útil hoy, 3 = Hábito/bienestar
     */
    REGLAS: [
        // --- ALERTAS Y TRATAMIENTO (Prioridad 1) ---
        {
            id: 'alerta_aine_gastritis',
            categoria: 'alerta',
            prioridad: 1,
            cuando: ctx => (ctx.clonixEstado === 'activo' || ctx.clonixEstado === 'ultimo_dia') && (Boolean(ctx.calculo && ctx.calculo.valido && ctx.calculo.banderas.gastritis) || ctx.ardorReciente),
            titulo: 'Cuida tu estómago con el analgésico',
            texto: 'Clonixinato de lisina contiene un AINE: tómalo con alimento, solo por los 3 días indicados. Si notas ardor fuerte, vómito o heces negras, busca atención médica.'
        },
        {
            id: 'alerta_clonixinato_fin',
            categoria: 'alerta',
            prioridad: 1,
            cuando: ctx => ctx.clonixEstado === 'ultimo_dia' || (ctx.clonixEstado === 'concluido' && ctx.intentoClonixVencido),
            titulo: ctx => ctx.clonixEstado === 'ultimo_dia' ? 'Hoy es tu último día de analgésico' : 'Tu receta de analgésico era por 3 días',
            texto: 'No prolongues el clonixinato/butilhioscina sin autorización médica. Si el dolor continúa, avisa a tu médico.'
        },
        {
            id: 'med_tomas_pendientes',
            categoria: 'medicamento',
            prioridad: 1,
            cuando: ctx => Boolean(ctx.tomaAtrasada),
            titulo: ctx => `Te falta ${ctx.tomaAtrasada.med.nombre.split('(')[0].trim()} (${ctx.tomaAtrasada.hora})`,
            texto: ctx => ctx.tomaAtrasada.med.instrucciones || 'Recuerda marcar tu toma cuando la realices.',
            accion: ctx => ({ label: '✓ Marcar tomada', onclick: `Medicamentos.toggleToma('${ctx.tomaAtrasada.med.id}', '${ctx.tomaAtrasada.hora}')` })
        },
        {
            id: 'med_kicab_ayunas',
            categoria: 'medicamento',
            prioridad: 2,
            cuando: ctx => ctx.kicabPendienteManana && ctx.horaActual < 11,
            titulo: 'Ki-Cab en ayunas antes de tu desayuno',
            texto: 'Toma 1 tableta entera con un vaso de agua según la indicación de tu médico.',
            accion: () => ({ label: '✓ Ya lo tomé', onclick: `Medicamentos.toggleToma('kicab', (Medicamentos.getItems().find(m => m.id === 'kicab')?.horarios?.[0]) || '08:45')` })
        },
        {
            id: 'dieta_estricta_revision',
            categoria: 'alerta',
            prioridad: 2,
            cuando: ctx => Boolean(ctx.calculo && ctx.calculo.valido && ctx.calculo.banderas.dietaEstrictaVencida),
            titulo: '¿Tu médico ya te dio de alta de la dieta estricta?',
            texto: 'Ya pasó la fecha sugerida para revisar la dieta estricta por gastritis. Confirma con tu médico si ya puedes ampliarla.',
            accion: () => ({ label: 'Desactivar dieta estricta', onclick: `Perfil.toggleDietaEstricta(false)` })
        },
        // --- ALERTAS (Prioridad 1) ---
        {
            id: 'alerta_perdida_peso',
            categoria: 'alerta',
            prioridad: 1,
            cuando: ctx => Boolean(ctx.calculo && ctx.calculo.valido && ctx.calculo.banderas.perdidaPeso),
            titulo: 'Notamos una baja de peso reciente',
            texto: 'Bajaste 5 % o más respecto a tu peso anterior. Conviene priorizar comidas nutritivas y comentarlo pronto con tu médico.'
        },
        {
            id: 'alerta_imc_bajo',
            categoria: 'alerta',
            prioridad: 1,
            cuando: ctx => Boolean(ctx.calculo && ctx.calculo.valido && ctx.calculo.banderas.imcBajo),
            titulo: 'Tu peso está en un rango bajo para tu estatura',
            texto: 'Evita saltarte comidas y comenta este dato con tu médico o nutrióloga para cuidar tu reserva de energía y músculo.'
        },
        {
            id: 'alerta_malestar_3dias',
            categoria: 'alerta',
            prioridad: 1,
            cuando: ctx => ctx.diasMalestarAltoSeguidos >= 3,
            titulo: 'Llevas varios días con malestar alto',
            texto: 'Registraste 3 o más días seguidos con molestias de nivel 4 o 5. Te sugerimos compartir tu resumen del Diario con tu médico.'
        },
        {
            id: 'alerta_dolor_intenso',
            categoria: 'alerta',
            prioridad: 1,
            cuando: ctx => ctx.dolorIntenso7d >= 2,
            titulo: 'Has reportado dolor intenso esta semana',
            texto: 'El dolor abdominal intenso repetido merece valoración médica. Puedes copiar tu resumen del Diario en un toque para llevarlo.'
        },
        {
            id: 'alerta_deshidratacion_diarrea',
            categoria: 'alerta',
            prioridad: 1,
            cuando: ctx => ctx.tieneUrgenciaHoy && ctx.hidratacionHoy.pct < 50 && ctx.horaActual >= 13,
            titulo: 'Prioriza líquidos y suero oral hoy',
            texto: 'Hoy registraste urgencia para ir al baño y llevas menos de la mitad de tu meta de agua. Toma sorbos constantes de suero oral.'
        },

        // --- CONFLICTO CON PRÓXIMA COMIDA (Prioridad 2) ---
        {
            id: 'conflicto_proxima_comida',
            categoria: 'nutricion',
            prioridad: 2,
            cuando: ctx => Boolean(ctx.nextMealConflict),
            titulo: ctx => `Para tu ${ctx.nextMealConflict.slot.label}, te conviene una opción más suave`,
            texto: ctx => ctx.nextMealConflict.alternative
                ? `Hoy registraste molestias compatibles con evitar "${ctx.nextMealConflict.meal.title}". Te sugerimos cambiarlo por "${ctx.nextMealConflict.alternative.title}".`
                : `Hoy registraste molestias; considera rotar "${ctx.nextMealConflict.meal.title}" por una opción más gentil.`,
            accion: ctx => ctx.nextMealConflict && ctx.nextMealConflict.alternative
                ? { label: 'Cambiar ahora', onclick: `PlanComidas.assignOptionToDay('${ctx.nextMealConflict.slot.key}', '${ctx.nextMealConflict.alternative.id}')` }
                : null
        },

        // --- HIDRATACIÓN (Prioridad 2) ---
        {
            id: 'hidra_suero_urgencia',
            categoria: 'hidratacion',
            prioridad: 2,
            cuando: ctx => ctx.tieneUrgenciaHoy && ctx.hidratacionHoy.pct >= 50,
            titulo: 'Agrega suero oral por las evacuaciones de hoy',
            texto: 'Recuerda sumar 1 vaso pequeño de suero oral a sorbos por cada evacuación líquida para reponer electrolitos.'
        },
        {
            id: 'hidra_meta_perfil',
            categoria: 'hidratacion',
            prioridad: 2,
            cuando: ctx => Boolean(ctx.calculo && ctx.calculo.valido && ctx.calculo.agua && ctx.calculo.agua.vasos !== ctx.hydroGoal),
            titulo: ctx => `Tu meta sugerida de agua es de ${ctx.calculo.agua.vasos} vasos`,
            texto: ctx => `Según tu perfil, unos ${ctx.calculo.agua.ml.toLocaleString('es-MX')} ml diarios te ayudan a proteger tu mucosa intestinal.`,
            accion: ctx => ({ label: `Usar ${ctx.calculo.agua.vasos} vasos`, onclick: `Hidratacion.setGoal(${ctx.calculo.agua.vasos}); Recomendaciones.render();` })
        },
        {
            id: 'hidra_baja_ayer',
            categoria: 'hidratacion',
            prioridad: 2,
            cuando: ctx => ctx.hidratacionAyer.hasData && ctx.hidratacionAyer.pct < 60,
            titulo: 'Ayer te faltó un poquito de agua',
            texto: 'Prueba dejar un vaso tibio a la vista y dar pequeños sorbos entre comidas. Cada sorbo suma 💧'
        },
        {
            id: 'hidra_actividad_alta',
            categoria: 'hidratacion',
            prioridad: 3,
            cuando: ctx => Boolean(ctx.perfil && ctx.perfil.actividad === 'activo'),
            titulo: 'Extra de líquidos por tu nivel de actividad',
            texto: 'Ya sumamos +500 ml a tu meta de hidratación para compensar el sudor cuando te ejercitas.'
        },

        // --- NUTRICIÓN Y MEDICAMENTOS (Prioridad 2–3) ---
        {
            id: 'nutri_corticoides',
            categoria: 'nutricion',
            prioridad: 2,
            cuando: ctx => Boolean(ctx.calculo && ctx.calculo.valido && ctx.calculo.banderas.usaCorticoides),
            titulo: 'Cuida tu calcio y vitamina D',
            texto: 'Al usar corticoides conviene vigilar calcio y vitamina D en tus análisis médicos e incluir fuentes suaves como panela deslactosado o tortilla.'
        },
        {
            id: 'nutri_folato',
            categoria: 'nutricion',
            prioridad: 2,
            cuando: ctx => Boolean(ctx.calculo && ctx.calculo.valido && ctx.calculo.banderas.usaFolatoAntagonista),
            titulo: 'Revisa tu nivel de folato (vitamina B9)',
            texto: 'Medicamentos como sulfasalazina o metotrexato pueden bajar tus reservas de folato. Pregunta a tu médico en tu próxima consulta.'
        },
        {
            id: 'nutri_diabetes',
            categoria: 'nutricion',
            prioridad: 2,
            cuando: ctx => Boolean(ctx.calculo && ctx.calculo.valido && ctx.calculo.banderas.diabetes),
            titulo: 'Distribuye tus carbohidratos en las 5 comidas',
            texto: 'Acompañar arroz, pan o fruta con proteína suave (huevo, pollo, panela) ayuda a mantener estable tu glucosa. Confirma tu plan con tu médico.'
        },
        {
            id: 'nutri_brote_texturas',
            categoria: 'nutricion',
            prioridad: 2,
            cuando: ctx => Boolean(ctx.perfil && ctx.perfil.fase === 'brote'),
            titulo: 'En brote: texturas muy suaves y fibra soluble',
            texto: 'Prioriza sopas claras, purés, manzana cocida y proteínas magras. Si hoy tienes diarrea, activa el Modo Diarrea arriba.'
        },
        {
            id: 'nutri_recuperar_peso',
            categoria: 'nutricion',
            prioridad: 2,
            cuando: ctx => Boolean(ctx.perfil && ctx.perfil.objetivo === 'recuperar_peso'),
            titulo: 'Colaciones más nutritivas para recuperar peso',
            texto: 'Aprovecha las 2 colaciones para sumar proteína suave (panela, pavo, huevo o yogur deslactosado si lo toleras).'
        },
        {
            id: 'nutri_adulto_mayor',
            categoria: 'nutricion',
            prioridad: 2,
            cuando: ctx => Boolean(ctx.calculo && ctx.calculo.valido && ctx.calculo.banderas.adultoMayor),
            titulo: 'Empieza el día con buena proteína',
            texto: 'A partir de los 65 años incluir proteína desde el desayuno (huevo, pollo o panela) protege tu fuerza y masa muscular.'
        },
        {
            id: 'nutri_transicion_gradual',
            categoria: 'nutricion',
            prioridad: 2,
            cuando: ctx => !ctx.tieneUrgenciaHoy && !ctx.tieneTratamientoActivo && (!ctx.perfil || ctx.perfil.fase !== 'brote') && Boolean(window.PlanComidas && PlanComidas.planStage === 'transicion'),
            titulo: 'Transición gradual: 1 novedad a la vez',
            texto: 'Reintroduce alimentos nuevos poco a poco (1 novedad por comida) y anota en el Diario cómo te cae cada uno.'
        },
        {
            id: 'gastritis_estricta',
            categoria: 'nutricion',
            prioridad: 2,
            cuando: ctx => Boolean(ctx.calculo && ctx.calculo.valido && ctx.calculo.banderas.dietaEstricta),
            titulo: 'Dieta estricta: comidas pequeñas cada 3 h',
            texto: 'Evita picante, cítricos (piña, limón), café, alcohol y fritos mientras tu mucosa gástrica desinflama.'
        },
        {
            id: 'gastritis_no_ayuno',
            categoria: 'habitos',
            prioridad: 2,
            cuando: ctx => Boolean(ctx.calculo && ctx.calculo.valido && ctx.calculo.banderas.gastritis) && ctx.horaActual >= 13 && ctx.comidasHoyCount === 0,
            titulo: 'No pases más de 4 horas sin comer',
            texto: 'El estómago vacío aumenta el ardor en gastritis. Aprovecha tus 5 comidas y colaciones suaves.'
        },
        {
            id: 'sop_combinar',
            categoria: 'nutricion',
            prioridad: 2,
            cuando: ctx => Boolean(ctx.calculo && ctx.calculo.valido && ctx.calculo.banderas.sop),
            titulo: 'Combina fruta o pan con proteína o grasa buena',
            texto: 'En SOP, acompañar tu fruta con nuez, almendra, cottage o aguacate mantiene estable tu glucosa y energía.'
        },
        {
            id: 'recomp_proteina',
            categoria: 'nutricion',
            prioridad: 2,
            cuando: ctx => Boolean(ctx.calculo && ctx.calculo.valido && ctx.calculo.banderas.recomposicion) && ctx.deficitProteinaHoy >= 8,
            titulo: ctx => `Te faltan ~${ctx.deficitProteinaHoy} g de proteína hoy`,
            texto: 'Para ganar músculo sin pasarte de calorías, prueba sumar +2 claras cocidas o +3 cdas de queso cottage.',
            accion: () => ({ label: '+2 claras cocidas', onclick: `PlanComidas.toggleDayBooster('boost_claras'); Recomendaciones.render();` })
        },
        {
            id: 'recomp_fuerza',
            categoria: 'actividad',
            prioridad: 2,
            cuando: ctx => Boolean(ctx.calculo && ctx.calculo.valido && (ctx.calculo.banderas.recomposicion || ctx.calculo.banderas.sop)) && ctx.actividad7d.fuerzaDias < 2 && ctx.dolorIntenso7d === 0,
            titulo: 'Fuerza 2 días esta semana (no seguidos)',
            texto: 'Enfócate en tronco y piernas: sentadilla a silla, puente de glúteo y remo con liga (20–30 min). Si hay dolor agudo, prioriza descanso.'
        },
        {
            id: 'presion_baja_hidratacion',
            categoria: 'hidratacion',
            prioridad: 2,
            cuando: ctx => Boolean(ctx.ultimaComposicion && ctx.ultimaComposicion.presion && ctx.ultimaComposicion.presion.sistolica < 100),
            titulo: ctx => `Presión algo baja (${ctx.ultimaComposicion.presion.sistolica}/${ctx.ultimaComposicion.presion.diastolica} mmHg)`,
            texto: 'Hidrátate a sorbos constantes a lo largo del día y levántate despacio para evitar mareos.'
        },
        {
            id: 'sop_sin_azucar',
            categoria: 'nutricion',
            prioridad: 3,
            cuando: ctx => Boolean(ctx.calculo && ctx.calculo.valido && ctx.calculo.banderas.sop) && ctx.sustitucionesSopHoy > 0,
            titulo: ctx => `Hoy adaptamos ${ctx.sustitucionesSopHoy} ingrediente(s) sin azúcar ni miel 🌸`,
            texto: 'El motor de condiciones ajustó automáticamente tus recetas para cuidar el índice glucémico.'
        },
        {
            id: 'probiotico_constancia',
            categoria: 'habitos',
            prioridad: 3,
            cuando: ctx => ctx.probActivo,
            titulo: 'Tu probiótico diario: constancia primero',
            texto: 'Tómalo diario siguiendo la etiqueta (en general con el desayuno o 30 min antes). La constancia importa más que la hora.'
        },
        {
            id: 'betabel_aviso',
            categoria: 'habitos',
            prioridad: 3,
            cuando: ctx => ctx.hayBetabelHoy,
            titulo: 'Hoy comes betabel: aviso de color normal',
            texto: 'El betabel puede teñir de rojo la orina o las heces (beeturia); es completamente normal y no indica sangrado.'
        },
        {
            id: 'gastritis_cena',
            categoria: 'habitos',
            prioridad: 3,
            cuando: ctx => Boolean(ctx.calculo && ctx.calculo.valido && ctx.calculo.banderas.gastritis),
            titulo: 'Cena 2 a 3 horas antes de acostarte',
            texto: 'Evita recostarte enseguida tras cenar para reducir acidez nocturna y favorecer el descanso.'
        },
        {
            id: 'nutri_remision_fibra',
            categoria: 'nutricion',
            prioridad: 3,
            cuando: ctx => Boolean(ctx.perfil && ctx.perfil.fase === 'remision'),
            titulo: 'En remisión: reintroduce fibra poco a poco',
            texto: 'Puedes sumar alimentos gradualmente (≈ +3 a 5 g de fibra por semana) y anotar en el Diario cómo te cae cada uno.'
        },

        // --- DESCANSO Y REFLUJO (Prioridad 2–3) ---
        {
            id: 'descanso_mal_sueno',
            categoria: 'descanso',
            prioridad: 2,
            cuando: ctx => ctx.malSueno7d >= 3,
            titulo: 'Tu descanso ha estado inquieto esta semana',
            texto: 'Procura cenar 2 a 3 horas antes de dormir. Como la cena sugerida es a las 9:00 PM, puedes adelantarla un poco en la pestaña Horarios.'
        },
        {
            id: 'habito_reflujo',
            categoria: 'habitos',
            prioridad: 2,
            cuando: ctx => ctx.reflujo7d >= 2,
            titulo: 'Para cuidar el reflujo por la noche',
            texto: 'Evita acostarte justo después de cenar, prefiere cenas tibias poco líquidas y eleva ligeramente la cabecera si notas acidez.'
        },

        // --- BIENESTAR EMOCIONAL (Prioridad 2) ---
        {
            id: 'bienestar_estres',
            categoria: 'bienestar',
            prioridad: 2,
            cuando: ctx => ctx.notasEmocionales7d >= 1 || ctx.diasMalestarAltoSeguidos >= 2,
            titulo: 'Un respiro calma también al intestino',
            texto: 'El eje intestino-cerebro es real: prueba respirar 4 segundos al inhalar, sostener 4 y exhalar en 6 durante 2 minutos.'
        },

        // --- ACTIVIDAD FÍSICA (Prioridad 3) ---
        {
            id: 'actividad_brote',
            categoria: 'actividad',
            prioridad: 3,
            cuando: ctx => Boolean(ctx.perfil && ctx.perfil.fase === 'brote'),
            titulo: 'Movimiento suave solo si te sientes bien',
            texto: 'En días de brote el descanso es prioridad. Si tienes energía, una caminata tranquila de 5 a 10 minutos ayuda a liberar gases.'
        },
        {
            id: 'actividad_recuperacion',
            categoria: 'actividad',
            prioridad: 3,
            cuando: ctx => Boolean(ctx.perfil && ctx.perfil.fase === 'recuperacion'),
            titulo: 'Caminata ligera después de comer',
            texto: 'Caminar despacio 10 a 20 minutos después de la comida principal favorece una digestión más tranquila.'
        },
        {
            id: 'actividad_remision',
            categoria: 'actividad',
            prioridad: 3,
            cuando: ctx => Boolean(ctx.perfil && ctx.perfil.fase === 'remision'),
            titulo: 'Fortalece tu cuerpo en remisión',
            texto: 'Cuando te sientas bien, acercarte a 150 min/sem de actividad moderada y fuerza ligera 2 veces por semana protege tu músculo y ánimo.'
        },

        // --- HÁBITOS GENERALES (Prioridad 3) ---
        {
            id: 'habito_masticar',
            categoria: 'habitos',
            prioridad: 3,
            cuando: () => true,
            titulo: 'Masticar despacio reduce gases e inflamación',
            texto: 'Dedicar 15–20 minutos a cada comida principal y comer en porciones pequeñas le quita trabajo extra a tu colon.'
        },
        {
            id: 'descanso_horas',
            categoria: 'descanso',
            prioridad: 3,
            cuando: ctx => Boolean(ctx.calculo && ctx.calculo.valido),
            titulo: ctx => `Meta de descanso: ${ctx.calculo.sueno}`,
            texto: 'Dormir bien ayuda a regular la inflamación y la sensibilidad digestiva del día siguiente.'
        }
    ],

    getActiveRecommendations() {
        const ctx = this.buildContext();
        const dismissed = this.getDismissedToday();
        const matched = [];

        this.REGLAS.forEach(regla => {
            if (dismissed.includes(regla.id)) return;
            try {
                if (regla.cuando(ctx)) {
                    matched.push({
                        id: regla.id,
                        categoria: regla.categoria,
                        prioridad: regla.prioridad,
                        titulo: typeof regla.titulo === 'function' ? regla.titulo(ctx) : regla.titulo,
                        texto: typeof regla.texto === 'function' ? regla.texto(ctx) : regla.texto,
                        accion: typeof regla.accion === 'function' ? regla.accion(ctx) : null
                    });
                }
            } catch (err) {
                console.warn('[Recomendaciones] Error en regla', regla.id, err);
            }
        });

        matched.sort((a, b) => a.prioridad - b.prioridad);
        const hasMed = matched.some(r => r.categoria === 'medicamento');
        return matched.slice(0, hasMed ? 5 : this.MAX_CARDS);
    },

    render() {
        const container = document.getElementById('metas-hoy-container');
        if (!container) return;

        const perfil = window.Perfil ? Perfil.get() : null;
        const calculo = window.Perfil ? Perfil.getCalculo() : null;

        // Sin perfil todavía: invitación amigable
        if (!perfil || !Perfil.hasProfile()) {
            container.innerHTML = `
                <div class="bg-gradient-to-r from-sage-50 to-teal-50 border border-sage-200/90 rounded-3xl p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div class="flex items-start gap-3">
                        <span class="w-10 h-10 rounded-2xl bg-white border border-sage-200 flex items-center justify-center text-xl shrink-0">🌿</span>
                        <div>
                            <h2 class="text-sm sm:text-base font-bold text-slate-900">Cuéntame un poquito de ti para personalizar tus metas</h2>
                            <p class="text-xs text-slate-600 mt-0.5 leading-relaxed">
                                Con tu edad, estatura, peso y cómo está tu colon hoy, calculo tus metas orientativas de energía, proteína, agua y consejos diarios.
                            </p>
                        </div>
                    </div>
                    <button type="button" onclick="Perfil.goToProfile()"
                        class="shrink-0 min-h-[44px] px-4 py-2.5 rounded-xl bg-sage-600 hover:bg-sage-700 text-white text-xs font-bold shadow-sm transition">
                        ✨ Configurar mi perfil
                    </button>
                </div>
            `;
            return;
        }

        // Perfil con exclusión estricta (menor de 18 o IMC < 16)
        if (!calculo || !calculo.valido) {
            container.innerHTML = `
                <div class="bg-amber-50 border border-amber-300 rounded-3xl p-4 sm:p-5 shadow-sm space-y-2.5">
                    <div class="flex items-start justify-between gap-3">
                        <div class="flex items-start gap-2.5">
                            <span class="text-xl">🩺</span>
                            <div>
                                <h2 class="text-sm sm:text-base font-bold text-amber-950">Consulta tus metas directamente con tu médico</h2>
                                <p class="text-xs text-amber-900 mt-1 leading-relaxed">${(calculo && calculo.mensajeExclusion) || Requerimientos.AVISO_ORIENTATIVO}</p>
                            </div>
                        </div>
                        <button type="button" onclick="Perfil.goToProfile()"
                            class="shrink-0 min-h-[40px] px-3 py-1.5 rounded-xl bg-white border border-amber-300 text-amber-900 text-xs font-semibold">
                            Editar perfil
                        </button>
                    </div>
                </div>
            `;
            return;
        }

        const faseLabels = { brote: '🩹 Brote activo', recuperacion: '🌱 En recuperación', remision: '✨ En remisión' };
        const nombre = perfil.nombre || 'Carito';

        const energiaStr = calculo.energia
            ? (calculo.energia.rango[0] === calculo.energia.rango[1]
                ? `${calculo.energia.rango[0].toLocaleString('es-MX')} kcal`
                : `${calculo.energia.rango[0].toLocaleString('es-MX')}–${calculo.energia.rango[1].toLocaleString('es-MX')} kcal`)
            : 'Según indicación médica';

        const protStr = calculo.proteina
            ? (calculo.proteina.gramos[0] === calculo.proteina.gramos[1]
                ? `${calculo.proteina.gramos[0]} g/día`
                : `${calculo.proteina.gramos[0]}–${calculo.proteina.gramos[1]} g/día`)
            : 'Según indicación médica';

        const aguaStr = calculo.agua
            ? `${calculo.agua.vasos} vasos (${calculo.agua.ml.toLocaleString('es-MX')} ml)`
            : 'Según indicación médica';

        const recs = this.getActiveRecommendations();
        const catStyles = {
            alerta: { bg: 'bg-rose-50/90 border-rose-200', badge: 'bg-rose-100 text-rose-800', icon: '🩺', label: 'Atención' },
            medicamento: { bg: 'bg-violet-50/80 border-violet-200', badge: 'bg-violet-100 text-violet-800', icon: '💊', label: 'Tratamiento' },
            nutricion: { bg: 'bg-emerald-50/70 border-emerald-200', badge: 'bg-emerald-100 text-emerald-800', icon: '🥗', label: 'Nutrición' },
            hidratacion: { bg: 'bg-sky-50/80 border-sky-200', badge: 'bg-sky-100 text-sky-800', icon: '💧', label: 'Hidratación' },
            descanso: { bg: 'bg-indigo-50/70 border-indigo-200', badge: 'bg-indigo-100 text-indigo-800', icon: '🌙', label: 'Descanso' },
            actividad: { bg: 'bg-teal-50/70 border-teal-200', badge: 'bg-teal-100 text-teal-800', icon: '🚶‍♀️', label: 'Movimiento' },
            bienestar: { bg: 'bg-amber-50/70 border-amber-200', badge: 'bg-amber-100 text-amber-800', icon: '🫧', label: 'Bienestar' },
            habitos: { bg: 'bg-sage-50/80 border-sage-200', badge: 'bg-sage-100 text-sage-800', icon: '🌿', label: 'Hábito' }
        };

        const recsHtml = recs.length > 0 ? `
            <div class="space-y-2.5">
                <h3 class="text-xs font-bold uppercase tracking-wider text-sage-700 px-1">✨ Recomendaciones para ti hoy</h3>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    ${recs.map(r => {
                        const st = catStyles[r.categoria] || catStyles.habitos;
                        return `
                            <div class="${st.bg} border rounded-2xl p-3.5 flex flex-col justify-between gap-2.5">
                                <div class="space-y-1">
                                    <div class="flex items-center justify-between gap-2">
                                        <span class="text-[11px] font-bold px-2 py-0.5 rounded-full ${st.badge}">${st.icon} ${st.label}</span>
                                        <button type="button" onclick="Recomendaciones.dismiss('${r.id}')"
                                            class="text-[11px] text-slate-500 hover:text-slate-800 font-semibold px-2 py-1 rounded-lg hover:bg-white/70 transition">
                                            Ya lo vi ✕
                                        </button>
                                    </div>
                                    <p class="text-xs sm:text-sm font-bold text-slate-900 leading-snug">${r.titulo}</p>
                                    <p class="text-xs text-slate-700 leading-relaxed">${r.texto}</p>
                                </div>
                                ${r.accion ? `
                                    <button type="button" onclick="${r.accion.onclick}"
                                        class="self-start min-h-[36px] px-3 py-1.5 rounded-xl bg-white hover:bg-sage-50 border border-slate-200 text-slate-800 text-xs font-bold shadow-sm transition">
                                        ${r.accion.label}
                                    </button>
                                ` : ''}
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        ` : '';

        const microRows = calculo.micronutrientes.map(m => `
            <div class="p-2.5 rounded-xl border ${m.destacado ? 'bg-amber-50/90 border-amber-300' : 'bg-white border-slate-200/80'} space-y-0.5">
                <div class="flex items-center justify-between gap-2">
                    <span class="text-xs font-bold text-slate-900">${m.destacado ? '⭐ ' : ''}${m.nombre}</span>
                    <span class="text-[11px] font-semibold bg-sage-100 text-sage-800 px-2 py-0.5 rounded-full">${m.referencia}</span>
                </div>
                <p class="text-[11px] text-slate-600">${m.motivo}</p>
                <p class="text-[11px] text-emerald-800"><strong>En dieta blanda:</strong> ${m.fuentesBlandas}</p>
            </div>
        `).join('');

        container.innerHTML = `
            <div class="bg-white rounded-3xl p-4 sm:p-5 shadow-sm border border-sage-200/80 space-y-3.5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <div>
                        <div class="flex flex-wrap items-center gap-2">
                            <h2 class="text-base sm:text-lg font-bold text-slate-900">Tus metas de hoy, ${nombre}</h2>
                            <span class="text-xs font-semibold bg-sage-100 text-sage-800 px-2.5 py-0.5 rounded-full">${faseLabels[perfil.fase] || '🌱 En recuperación'}</span>
                        </div>
                        <p class="text-[11px] text-slate-500 mt-0.5">${calculo.aviso}</p>
                    </div>
                    <div class="flex items-center gap-1.5">
                        <button type="button" onclick="Perfil.toggleQuickWeightBox()"
                            class="min-h-[40px] px-3 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 text-xs font-semibold transition">
                            ⚖️ Registrar peso
                        </button>
                        <button type="button" onclick="Perfil.goToProfile()"
                            class="min-h-[40px] px-3 py-1.5 rounded-xl bg-sage-50 hover:bg-sage-100 text-sage-800 border border-sage-200 text-xs font-semibold transition">
                            ✏️ Perfil
                        </button>
                    </div>
                </div>

                <!-- Registro rápido de peso -->
                <div id="quick-weight-box" class="hidden bg-teal-50/80 border border-teal-200 rounded-2xl p-3.5 space-y-2">
                    <p class="text-xs text-teal-950 font-semibold">Registrar peso de hoy (sugerencia: 1 vez por semana, misma hora, en ayunas)</p>
                    <div class="flex items-center gap-2">
                        <input type="number" id="quick-weight-input" inputmode="decimal" step="0.1" min="30" max="250"
                            value="${Number(perfil.pesoKg).toFixed(1)}"
                            class="w-28 min-h-[44px] px-3 py-2 rounded-xl border border-teal-300 bg-white text-sm font-bold text-center text-slate-800">
                        <span class="text-xs font-semibold text-teal-900">kg</span>
                        <button type="button" onclick="Perfil.saveQuickWeight()"
                            class="min-h-[44px] px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold transition">
                            Guardar
                        </button>
                    </div>
                </div>

                <!-- Tarjetas de metas principales -->
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    <div class="bg-amber-50/70 border border-amber-200/70 rounded-2xl p-3">
                        <span class="text-[11px] font-semibold text-amber-800 block">🔥 Energía ${calculo.energia && calculo.energia.fuente === 'clinica' ? '(nutrióloga)' : 'estimada'}</span>
                        <span class="text-sm sm:text-base font-extrabold text-slate-900 block mt-0.5">${energiaStr}</span>
                        ${calculo.energia ? `<span class="text-[11px] text-slate-500">${calculo.energia.fuente === 'clinica' ? `Ref. calculada: ${calculo.energia.referencia.get} kcal` : `Ref. ESPEN: ${calculo.energia.espen[0]}–${calculo.energia.espen[1]}`}</span>` : ''}
                    </div>
                    <div class="bg-teal-50/70 border border-teal-200/70 rounded-2xl p-3">
                        <span class="text-[11px] font-semibold text-teal-800 block">💪 Proteína diaria</span>
                        <span class="text-sm sm:text-base font-extrabold text-slate-900 block mt-0.5">${protStr}</span>
                        ${calculo.proteina ? `<span class="text-[11px] text-slate-500">${calculo.banderas.recomposicion ? 'Recomposición · ' : ''}${calculo.proteina.gPorKg[0]}–${calculo.proteina.gPorKg[1]} g/kg</span>` : ''}
                    </div>
                    <div class="bg-sky-50/70 border border-sky-200/70 rounded-2xl p-3">
                        <span class="text-[11px] font-semibold text-sky-800 block">💧 Hidratación ${calculo.agua && calculo.agua.fuente === 'clinica' ? '(indicada)' : ''}</span>
                        <span class="text-sm sm:text-base font-extrabold text-slate-900 block mt-0.5">${aguaStr}</span>
                        ${calculo.agua ? `<span class="text-[11px] text-slate-500">+suero si hay diarrea</span>` : ''}
                    </div>
                    <div class="bg-sage-50/80 border border-sage-200/70 rounded-2xl p-3">
                        <span class="text-[11px] font-semibold text-sage-800 block">⚖️ Peso e IMC</span>
                        <span class="text-sm sm:text-base font-extrabold text-slate-900 block mt-0.5">${perfil.pesoKg} kg · IMC ${calculo.imc}</span>
                        <span class="text-[11px] text-slate-600 leading-tight block">${calculo.categoriaImc.etiqueta}</span>
                    </div>
                </div>

                ${calculo.banderas.alergias && calculo.banderas.alergias.length > 0 ? `
                    <p class="text-xs text-rose-950 bg-rose-50 border border-rose-300 rounded-2xl px-3.5 py-2 font-semibold">
                        ⚠️ <strong>Alergia registrada:</strong> ${calculo.banderas.alergias.join(', ')}
                    </p>
                ` : ''}

                <!-- Fibra orientativa -->
                <p class="text-xs text-slate-700 bg-sage-50/60 border border-sage-200/60 rounded-2xl px-3.5 py-2.5 leading-relaxed">
                    🌾 <strong>Fibra:</strong> ${calculo.fibra.gramos ? `≈ ${calculo.fibra.gramos} g/día (remisión). ` : ''}${calculo.fibra.mensaje}
                </p>

                <!-- Acordeón "¿Cómo se calcula? y vitaminas clave" -->
                <details class="bg-slate-50/80 border border-slate-200/80 rounded-2xl p-3.5">
                    <summary class="text-xs font-bold text-slate-800 cursor-pointer select-none flex items-center justify-between">
                        <span>📖 ¿Cómo se calcula? · Reparto de proteína y vitaminas clave</span>
                        <span class="text-sage-700 text-[11px]">Ver detalle ▾</span>
                    </summary>
                    <div class="mt-3 space-y-3 text-xs text-slate-700">
                        ${calculo.proteina ? `
                            <div class="bg-white border border-slate-200/80 rounded-xl p-3 space-y-1.5">
                                <p class="font-bold text-slate-900">Reparto orientativo de proteína en 5 comidas:</p>
                                <p class="text-[11px] text-slate-600">
                                    Desayuno: <strong>${calculo.proteina.porTiempo.desayuno[0]}–${calculo.proteina.porTiempo.desayuno[1]} g</strong> ·
                                    Col. 1: <strong>${calculo.proteina.porTiempo.colacion1[0]}–${calculo.proteina.porTiempo.colacion1[1]} g</strong> ·
                                    Comida: <strong>${calculo.proteina.porTiempo.comida[0]}–${calculo.proteina.porTiempo.comida[1]} g</strong> ·
                                    Col. 2: <strong>${calculo.proteina.porTiempo.colacion2[0]}–${calculo.proteina.porTiempo.colacion2[1]} g</strong> ·
                                    Cena: <strong>${calculo.proteina.porTiempo.cena[0]}–${calculo.proteina.porTiempo.cena[1]} g</strong>
                                </p>
                                <p class="text-[11px] text-teal-800 pt-1"><strong>Equivalentes caseros:</strong> ${calculo.proteina.equivalentes.join(' · ')}</p>
                            </div>
                        ` : ''}

                        <div class="space-y-1.5">
                            <p class="font-bold text-slate-900">Vitaminas y minerales clave en colitis (pide a tu médico revisarlos en análisis):</p>
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                ${microRows}
                            </div>
                        </div>

                        <p class="text-[11px] text-slate-500 leading-relaxed pt-1 border-t border-slate-200">
                            <strong>Fuentes:</strong> Energía por fórmula Mifflin-St Jeor (1990) contrastada con guía ESPEN de nutrición en EII (2020/2023); proteína según ESPEN/PROT-AGE; hidratación basada en peso y referencia EFSA (2010); fibra y micronutrientes según DRI (IOM/NASEM); criterios GLIM (2019) para IMC y pérdida de peso.
                        </p>
                    </div>
                </details>

                ${recsHtml}

                <!-- Tarjeta fija de señales médicas -->
                <p class="text-[11px] text-slate-600 bg-rose-50/50 border border-rose-200/70 rounded-xl px-3 py-2 leading-relaxed">
                    🏥 <strong>Señales para consultar al médico:</strong> ${this.SEÑALES_MEDICAS}
                </p>
            </div>
        `;
    }
};

window.Recomendaciones = Recomendaciones;
