/**
 * Plan de Carito — Motor de Condiciones Clínicas (condiciones.js)
 * Funciones puras (sin acceso al DOM), exporta window.Condiciones y module.exports.
 *
 * Evalúa compatibilidad de recetas y aplica sustituciones suaves según el perfil:
 * Colitis (base) + Gastritis + Síndrome de Ovario Poliquístico (SOP) + Dieta estricta.
 * Basado en las hojas clínicas de Salud Digna (21/12/2026), ACG/BSG y Guía Internacional SOP 2023.
 */

const Condiciones = {
    BANDERAS_INGREDIENTES: {
        limon: {
            gastritis: 'evitar',
            estricta: true,
            sustituir: { gastritis: { foodId: null, label: 'omite el limón (ácido)' } },
            nota: 'Cítrico ácido: omitir con gastritis.'
        },
        jitomate: {
            gastritis: 'moderar',
            estricta: true,
            nota: 'Solo cocido, pelado y sin semillas; pausado en dieta estricta.'
        },
        te_hierbabuena: {
            gastritis: 'moderar',
            sustituir: { gastritis: { foodId: 'te_manzanilla', label: 'té de manzanilla' } },
            nota: 'La menta/hierbabuena puede favorecer el reflujo.'
        },
        res_magra: {
            colitis: 'moderar',
            gastritis: 'moderar',
            sop: 'moderar',
            estricta: true,
            nota: 'Disminuir carnes rojas (máximo 1 vez por semana; pausada en dieta estricta).'
        },
        jamon_pavo: {
            colitis: 'moderar',
            sop: 'moderar',
            nota: 'Solo pechuga de pavo natural baja en sodio.'
        },
        lentejas: {
            colitis: 'moderar',
            estricta: true,
            nota: 'Leguminosa: bien cocidas y pausadas en dieta estricta.'
        },
        manzana: {
            colitis: 'moderar',
            nota: 'Mejor pelada y cocida.'
        },
        pera: {
            colitis: 'moderar',
            nota: 'Mejor pelada y cocida.'
        },
        melon: {
            colitis: 'moderar',
            nota: 'Porción medida en colitis.'
        },
        platano: {
            sop: 'moderar',
            nota: '½ pieza y acompañado de proteína o nuez (SOP).'
        },
        uvas: {
            sop: 'moderar',
            colitis: 'moderar',
            nota: 'Porción medida (12–18 pzas) acompañada de grasa buena.'
        },
        miel: {
            sop: 'evitar',
            sustituir: { sop: { foodId: null, label: 'sin miel (endulza con canela o vainilla)' } },
            nota: 'Evitar azúcares libres en SOP.'
        },
        miel_maple: {
            sop: 'evitar',
            sustituir: { sop: { foodId: null, label: 'sin maple (canela, vainilla o fruta)' } },
            nota: 'Evitar jarabes azucarados en SOP.'
        },
        azucar: {
            sop: 'evitar',
            sustituir: { sop: { foodId: null, label: 'sin azúcar añadida' } },
            nota: 'Evitar azúcar añadida en SOP.'
        },
        gelatina: {
            sop: 'evitar',
            sustituir: { sop: { foodId: 'gelatina_sin_azucar', label: 'gelatina de agua sin azúcar' } },
            nota: 'Preferir gelatina sin azúcar en SOP.'
        },
        pan_blanco: {
            sop: 'moderar',
            sustituir: { sop: { foodId: 'pan_integral', label: 'pan integral suave', salvoSi: ['diarrea', 'brote'] } },
            nota: 'Preferir pan integral suave cuando no haya brote ni diarrea.'
        },
        maicena: {
            sop: 'moderar',
            nota: 'Alto índice glucémico; usar en porción pequeña.'
        },
        galletas_maria: {
            sop: 'moderar',
            nota: 'Respetar porción medida (4–5 pzas).'
        },
        galletas_saladas: {
            sop: 'moderar',
            nota: 'Harina refinada; combinar con proteína.'
        },
        galletas_avena: {
            sop: 'moderar',
            nota: 'Elegir versión sencilla sin azúcar añadida.'
        },
        tortilla_harina_integral: {
            colitis: 'moderar',
            gastritis: 'moderar',
            sop: 'moderar',
            nota: 'Moderar tortilla de harina; preferir tortilla de maíz.'
        },
        mayonesa: {
            sop: 'moderar',
            nota: 'Usar versión baja en grasa (1 cdita) o cambiar por aguacate.'
        },
        queso_oaxaca: {
            sop: 'moderar',
            colitis: 'moderar',
            nota: 'Elegir reducido en grasa y en porción moderada.'
        },
        champinones: {
            colitis: 'moderar',
            nota: 'Bien cocidos para facilitar su digestión.'
        },
        setas: {
            colitis: 'moderar',
            nota: 'Bien cocidas para facilitar su digestión.'
        },
        nuez: {
            colitis: 'moderar',
            nota: 'En dieta estricta: picada fina o molida, porción pequeña.'
        },
        almendra: {
            colitis: 'moderar',
            nota: 'En dieta estricta: fileteada o molida, sin piel si prefieres.'
        },
        betabel: {
            nota: 'Puede teñir de rojo la orina o las heces (beeturia); no es sangre.'
        }
    },

    /**
     * Construye el contexto normalizado de condiciones activas a partir del perfil y estado del día
     */
    condicionesActivas(perfil, opciones = {}) {
        const conds = (perfil && Array.isArray(perfil.condiciones)) ? perfil.condiciones : [];
        const diarrea = Boolean(opciones.diarrheaMode);
        const brote = Boolean((perfil && perfil.fase === 'brote') || diarrea);
        const gastritis = conds.includes('gastritis');
        const sop = conds.includes('sop');
        const estricta = opciones.estricta !== undefined
            ? Boolean(opciones.estricta)
            : Boolean(perfil && perfil.dietaEstricta && perfil.dietaEstricta.activa);

        const lista = ['colitis'];
        if (gastritis) lista.push('gastritis');
        if (sop) lista.push('sop');

        return {
            lista,
            colitis: true,
            gastritis,
            sop,
            estricta,
            diarrea,
            brote
        };
    },

    /**
     * Resuelve si un foodId tiene una sustitución aplicable bajo el contexto dado
     */
    _resolverSustitucion(foodId, ctx) {
        const b = this.BANDERAS_INGREDIENTES[foodId];
        if (!b || !b.sustituir) return null;

        const orden = ['gastritis', 'sop', 'colitis'];
        for (let i = 0; i < orden.length; i++) {
            const cond = orden[i];
            if (!ctx[cond]) continue;
            const sub = b.sustituir[cond];
            if (!sub) continue;
            if (Array.isArray(sub.salvoSi)) {
                const bloqueada = sub.salvoSi.some(flag => Boolean(ctx[flag]));
                if (bloqueada) continue;
            }
            return {
                foodId,
                nuevoFoodId: sub.foodId !== undefined ? sub.foodId : null,
                label: sub.label || '',
                condicion: cond
            };
        }
        return null;
    },

    /**
     * Obtiene los foodIds de una receta desde RECETAS_DETALLE (preferido) o PlanComidas.MEAL_INGREDIENTS
     */
    _obtenerFoodIds(mealId, recetasDetalle, mealIngredients) {
        const detSource = recetasDetalle || (typeof window !== 'undefined' ? window.RECETAS_DETALLE : null);
        if (detSource && detSource[mealId] && Array.isArray(detSource[mealId].items)) {
            return detSource[mealId].items.map(it => it.foodId).filter(Boolean);
        }
        const ingSource = mealIngredients || (typeof window !== 'undefined' && window.PlanComidas ? window.PlanComidas.MEAL_INGREDIENTS : null);
        if (ingSource && Array.isArray(ingSource[mealId])) {
            return ingSource[mealId];
        }
        return [];
    },

    /**
     * Evalúa una receta frente a las condiciones activas
     */
    evaluarReceta(mealId, ctxInput, opciones = {}) {
        const ctx = (ctxInput && Array.isArray(ctxInput.lista))
            ? ctxInput
            : this.condicionesActivas(ctxInput, opciones);

        const foodIds = this._obtenerFoodIds(mealId, opciones.recetasDetalle, opciones.mealIngredients);
        const porCondicion = { colitis: 'ok', gastritis: 'ok', sop: 'ok' };
        const rank = { ok: 0, moderar: 1, evitar: 2 };
        const motivos = [];
        const notas = [];
        const sustituciones = [];
        const vistosFood = new Set();

        let tieneEvitarSinSust = false;
        let tieneModerar = false;
        let excluidaEnEstricta = false;

        foodIds.forEach(fid => {
            if (vistosFood.has(fid)) return;
            vistosFood.add(fid);

            const b = this.BANDERAS_INGREDIENTES[fid];
            if (!b) return;

            const sub = this._resolverSustitucion(fid, ctx);
            if (sub) {
                sustituciones.push(sub);
            }

            if (b.estricta && !sub) {
                excluidaEnEstricta = true;
            }

            ctx.lista.forEach(cond => {
                const nivel = b[cond];
                if (!nivel || nivel === 'ok') return;
                if (rank[nivel] > rank[porCondicion[cond]]) {
                    porCondicion[cond] = nivel;
                }
                if (nivel === 'evitar') {
                    if (!sub || sub.condicion !== cond) {
                        tieneEvitarSinSust = true;
                    }
                    motivos.push(`${fid.replace(/_/g, ' ')} (${cond}): ${b.nota || 'evitar'}`);
                } else if (nivel === 'moderar') {
                    if (!sub) {
                        tieneModerar = true;
                        motivos.push(`${fid.replace(/_/g, ' ')} (${cond}): ${b.nota || 'moderar'}`);
                    }
                }
            });

            if (b.nota && (!b.gastritis && !b.sop && !b.colitis)) {
                notas.push(b.nota);
            } else if (b.nota && !sub && (ctx.gastritis && b.gastritis || ctx.sop && b.sop || b.colitis)) {
                notas.push(b.nota);
            }
        });

        let estado = 'apta';
        if (tieneEvitarSinSust) {
            estado = 'no_recomendada';
        } else if (sustituciones.length > 0) {
            estado = 'adaptada';
        } else if (tieneModerar) {
            estado = 'precaucion';
        }

        return {
            estado,
            porCondicion,
            motivos,
            notas: Array.from(new Set(notas)),
            sustituciones,
            excluidaEnEstricta
        };
    },

    /**
     * Aplica sustituciones automáticas sobre la lista de ítems de una receta sin mutar el original
     */
    transformarItems(items, ctxInput) {
        if (!Array.isArray(items)) return [];
        const ctx = (ctxInput && Array.isArray(ctxInput.lista))
            ? ctxInput
            : this.condicionesActivas(ctxInput);

        return items.map(item => {
            const copy = { ...item };
            if (!item || !item.foodId) return copy;

            const sub = this._resolverSustitucion(item.foodId, ctx);
            if (!sub) return copy;

            const condLabel = sub.condicion === 'gastritis' ? 'gastritis' : (sub.condicion === 'sop' ? 'SOP' : 'colitis');
            if (sub.nuevoFoodId === null) {
                copy.qty = 0;
                copy.role = 'fijo';
                copy.sustituido = true;
                copy.omitido = true;
                copy.foodIdOriginal = item.foodId;
                copy.labelOriginal = item.label || item.foodId;
                copy.motivo = `${sub.label} (${condLabel})`;
                return copy;
            }

            copy.foodIdOriginal = item.foodId;
            copy.labelOriginal = item.label || item.foodId;
            copy.foodId = sub.nuevoFoodId;
            copy.label = sub.label;
            copy.sustituido = true;
            copy.omitido = false;
            copy.motivo = `Cambiado por ${sub.label} (${condLabel})`;
            return copy;
        });
    },

    /**
     * Determina si la receta está permitida bajo el contexto clínico actual
     */
    esPermitidaEnModo(mealId, ctxInput, opciones = {}) {
        const ctx = (ctxInput && Array.isArray(ctxInput.lista))
            ? ctxInput
            : this.condicionesActivas(ctxInput, opciones);
        const ev = this.evaluarReceta(mealId, ctx, opciones);
        if (ctx.estricta && ev.excluidaEnEstricta) return false;
        if (ev.estado === 'no_recomendada') return false;
        return true;
    },

    /**
     * Genera etiquetas compactas listas para mostrar en tarjetas y catálogo
     */
    resumenEtiquetas(mealId, ctxInput, opciones = {}) {
        const ctx = (ctxInput && Array.isArray(ctxInput.lista))
            ? ctxInput
            : this.condicionesActivas(ctxInput, opciones);
        const ev = this.evaluarReceta(mealId, ctx, opciones);
        const chips = [];

        if (ctx.estricta && ev.excluidaEnEstricta) {
            chips.push({ tipo: 'alerta', texto: '🚫 Pausada en dieta estricta' });
            return chips;
        }

        if (ev.estado === 'apta') {
            if (ctx.gastritis && ctx.sop) {
                chips.push({ tipo: 'ok', texto: '🩺 Apta gastritis · SOP' });
            } else if (ctx.gastritis) {
                chips.push({ tipo: 'ok', texto: '🩺 Apta gastritis' });
            } else if (ctx.sop) {
                chips.push({ tipo: 'ok', texto: '🌸 Apta SOP' });
            }
        } else if (ev.estado === 'adaptada') {
            const firstSub = ev.sustituciones[0];
            chips.push({ tipo: 'adaptada', texto: `🔄 Adaptada: ${firstSub.label}` });
        } else if (ev.estado === 'precaucion') {
            chips.push({ tipo: 'moderar', texto: '⚠️ Porción cuidada' });
        } else {
            chips.push({ tipo: 'alerta', texto: '🚫 No recomendada' });
        }

        return chips;
    }
};

if (typeof window !== 'undefined') {
    window.Condiciones = Condiciones;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Condiciones;
}
