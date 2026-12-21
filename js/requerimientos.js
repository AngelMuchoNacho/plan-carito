/**
 * Plan de Carito — Motor de Cálculo de Requerimientos Nutricionales (requerimientos.js)
 * Funciones puras y testeables (sin acceso al DOM).
 *
 * Aviso: Todas las cifras son estimaciones orientativas y no sustituyen la valoración
 * de un médico o nutrióloga.
 *
 * Referencias clínicas implementadas:
 * - Gasto energético basal (TMB): Mifflin-St Jeor (Am J Clin Nutr, 1990).
 * - Factores de actividad física: FAO/OMS (simplificado).
 * - Energía y proteína en colitis/EII: ESPEN Guideline on Clinical Nutrition in IBD (Bischoff et al., 2020/2023).
 * - Proteína en adultos mayores (≥65 años): ESPEN Geriatrics / PROT-AGE Study Group.
 * - IMC y pérdida de peso relevante: OMS y criterios GLIM (2019).
 * - Ingesta adecuada de agua: EFSA Panel on Dietetic Products, Nutrition, and Allergies (2010).
 * - Fibra y micronutrientes (DRI): IOM / National Academies of Sciences, Engineering, and Medicine (NASEM).
 * - Sueño: AASM / National Sleep Foundation.
 */

const Requerimientos = {
    AVISO_ORIENTATIVO: 'Estas cifras son una guía general. Tu médico o nutrióloga puede ajustarlas a tu caso.',

    FACTORES_ACTIVIDAD: {
        sedentario: 1.2,
        ligero: 1.375,
        moderado: 1.55,
        activo: 1.725
    },

    DISTRIBUCION_PROTEINA: {
        desayuno: 0.25,
        colacion1: 0.10,
        comida: 0.30,
        colacion2: 0.10,
        cena: 0.25
    },

    EQUIVALENTES_PROTEINA: [
        '1 huevo entero ≈ 6 g',
        '30 g de pechuga de pollo ≈ 8–9 g',
        '30 g de queso panela ≈ 5–6 g',
        '½ lata de atún en agua (60 g) ≈ 15 g',
        '½ taza de yogur deslactosado ≈ 4–5 g'
    ],

    /**
     * Redondea un número al múltiplo de 50 más cercano
     */
    redondear50(valor) {
        return Math.round(valor / 50) * 50;
    },

    /**
     * Calcula la edad en años cumplidos a partir de fechaNacimiento (YYYY-MM-DD) o edad numérica
     */
    calcularEdad(fechaNacimiento, hoy = new Date()) {
        if (typeof fechaNacimiento === 'number' && !isNaN(fechaNacimiento)) {
            return Math.floor(fechaNacimiento);
        }
        if (!fechaNacimiento || typeof fechaNacimiento !== 'string') return null;

        const partes = fechaNacimiento.split('-').map(Number);
        if (partes.length !== 3 || partes.some(isNaN)) return null;

        const [anio, mes, dia] = partes;
        const ref = hoy instanceof Date ? hoy : new Date(hoy);
        let edad = ref.getFullYear() - anio;
        const diffMes = (ref.getMonth() + 1) - mes;
        if (diffMes < 0 || (diffMes === 0 && ref.getDate() < dia)) {
            edad--;
        }
        return edad;
    },

    /**
     * Calcula el IMC (kg / m²) redondeado a 1 decimal
     */
    calcularIMC(pesoKg, alturaCm) {
        const kg = Number(pesoKg);
        const cm = Number(alturaCm);
        if (!kg || !cm || kg <= 0 || cm <= 0) return null;
        const m = cm / 100;
        return Math.round((kg / (m * m)) * 10) / 10;
    },

    /**
     * Categoría de IMC en lenguaje no estigmatizante + umbral GLIM para adultos mayores
     */
    categoriaIMC(imc, edad) {
        if (imc === null || isNaN(imc)) {
            return { clave: 'desconocido', etiqueta: 'Sin datos', imcBajo: false, imcCritico: false };
        }
        const esMayor = typeof edad === 'number' && edad >= 70;
        const umbralBajo = esMayor ? 22 : 20;

        if (imc < 16) {
            return {
                clave: 'critico',
                etiqueta: 'Muy por debajo del rango habitual (requiere valoración médica)',
                imcBajo: true,
                imcCritico: true
            };
        }
        if (imc < 18.5) {
            return {
                clave: 'bajo',
                etiqueta: 'Por debajo del rango habitual',
                imcBajo: true,
                imcCritico: false
            };
        }
        if (imc < 25) {
            const enRiesgoGlim = imc < umbralBajo;
            return {
                clave: enRiesgoGlim ? 'limite_inferior' : 'normal',
                etiqueta: enRiesgoGlim
                    ? (esMayor ? 'En el límite inferior para tu edad (≥70 años)' : 'Dentro del rango habitual (límite inferior)')
                    : 'Dentro del rango habitual',
                imcBajo: enRiesgoGlim,
                imcCritico: false
            };
        }
        if (imc < 30) {
            return {
                clave: 'sobrepeso',
                etiqueta: 'Por encima del rango habitual',
                imcBajo: false,
                imcCritico: false
            };
        }
        return {
            clave: 'elevado',
            etiqueta: 'Rango elevado (usamos peso ajustado para estimar tus metas)',
            imcBajo: false,
            imcCritico: false
        };
    },

    /**
     * Peso de referencia para proteína y agua:
     * Si IMC >= 30 usa peso ajustado = pesoIdeal + 0.25 * (peso - pesoIdeal), con pesoIdeal = 22 * m²
     */
    pesoReferencia(perfil) {
        const kg = Number(perfil.pesoKg);
        const cm = Number(perfil.alturaCm);
        if (!kg || !cm) return null;
        const m = cm / 100;
        const imc = kg / (m * m);
        if (imc >= 30) {
            const pesoIdeal = 22 * m * m;
            const ajustado = pesoIdeal + 0.25 * (kg - pesoIdeal);
            return Math.round(ajustado * 10) / 10;
        }
        return Math.round(kg * 10) / 10;
    },

    /**
     * Evalúa el cambio de peso respecto a hace ~30 días y respecto al peso habitual
     */
    cambioPeso(historial = [], perfil = {}, hoy = new Date()) {
        const pesoActual = Number(perfil.pesoKg);
        const pesoHabitual = Number(perfil.pesoHabitualKg);
        const resultado = {
            pct30Dias: null,
            kg30Dias: null,
            pctHabitual: null,
            kgHabitual: null,
            perdidaPeso: false,
            mensaje: null
        };

        if (!pesoActual || isNaN(pesoActual)) return resultado;

        // 1. Comparación contra peso habitual antes de enfermar
        if (pesoHabitual && pesoHabitual > 0) {
            const diffHab = pesoActual - pesoHabitual;
            const pctHab = Math.round((diffHab / pesoHabitual) * 1000) / 10;
            resultado.kgHabitual = Math.round(diffHab * 10) / 10;
            resultado.pctHabitual = pctHab;
            if (pctHab <= -5) {
                resultado.perdidaPeso = true;
            }
        }

        // 2. Comparación contra historial de últimos ~30 días
        if (Array.isArray(historial) && historial.length >= 2) {
            const ordenados = [...historial]
                .filter(h => h && h.fecha && !isNaN(Number(h.kg)))
                .sort((a, b) => a.fecha.localeCompare(b.fecha));

            if (ordenados.length >= 2) {
                const ultimo = ordenados[ordenados.length - 1];
                const fechaUltimo = new Date(ultimo.fecha + 'T12:00:00');
                const hace30 = new Date(fechaUltimo.getTime() - 30 * 24 * 60 * 60 * 1000);

                // Buscar el registro más cercano dentro de la ventana de 30-45 días atrás (o el más antiguo si todo es <30 días)
                let referencia = ordenados[0];
                let mejorDiff = Infinity;
                for (let i = 0; i < ordenados.length - 1; i++) {
                    const f = new Date(ordenados[i].fecha + 'T12:00:00');
                    const diasAtras = (fechaUltimo - f) / (1000 * 60 * 60 * 24);
                    if (diasAtras >= 1 && diasAtras <= 45) {
                        const diffObjetivo = Math.abs(f - hace30);
                        if (diffObjetivo < mejorDiff) {
                            mejorDiff = diffObjetivo;
                            referencia = ordenados[i];
                        }
                    }
                }

                if (referencia && referencia.fecha !== ultimo.fecha && Number(referencia.kg) > 0) {
                    const diff30 = Number(ultimo.kg) - Number(referencia.kg);
                    const pct30 = Math.round((diff30 / Number(referencia.kg)) * 1000) / 10;
                    resultado.kg30Dias = Math.round(diff30 * 10) / 10;
                    resultado.pct30Dias = pct30;
                    if (pct30 <= -5) {
                        resultado.perdidaPeso = true;
                    }
                }
            }
        }

        if (resultado.perdidaPeso) {
            resultado.mensaje = 'Notamos una baja de peso importante (≥5 %). Conviene priorizar comidas nutritivas y comentarlo con tu médico.';
        }
        return resultado;
    },

    /**
     * Genera la tabla de micronutrientes clave en colitis/gastritis/SOP según sexo, edad, medicamentos y condiciones
     */
    calcularMicronutrientes(sexo, edad, medicamentos = [], condiciones = []) {
        const esMujer = sexo !== 'hombre';
        const meds = Array.isArray(medicamentos) ? medicamentos : [];
        const conds = Array.isArray(condiciones) ? condiciones : [];
        const usaFolatoAntagonista = meds.includes('sulfasalazina') || meds.includes('metotrexato');
        const usaCorticoides = meds.includes('corticoides');
        const tieneSop = conds.includes('sop');
        const tieneGastritis = conds.includes('gastritis');

        const lista = [
            {
                id: 'hierro',
                nombre: 'Hierro',
                referencia: esMujer ? (edad <= 50 ? '18 mg/día' : '8 mg/día') : '8 mg/día',
                motivo: 'En colitis puede haber pérdidas sutiles que favorecen la anemia.'
                    + (tieneGastritis ? ' Si llegas a usar supresores de ácido por varios meses, pide a tu médico revisarlo.' : ''),
                fuentesBlandas: 'Pechuga de pollo, pavo, huevo, atún en agua.',
                destacado: false
            },
            {
                id: 'calcio',
                nombre: 'Calcio',
                referencia: esMujer ? (edad >= 51 ? '1 200 mg/día' : '1 000 mg/día') : (edad >= 71 ? '1 200 mg/día' : '1 000 mg/día'),
                motivo: usaCorticoides
                    ? 'Los corticoides reducen la absorción de calcio; conviene vigilarlo con tu médico.'
                    : 'Al reducir lácteos durante un brote puede bajar el aporte diario.',
                fuentesBlandas: 'Queso panela o cottage deslactosado, yogur deslactosado, tortilla de maíz nixtamalizado.',
                destacado: usaCorticoides
            },
            {
                id: 'vitaminaD',
                nombre: 'Vitamina D',
                referencia: edad >= 71 ? '800 UI/día' : '600 UI/día',
                motivo: usaCorticoides
                    ? 'Trabaja junto al calcio para proteger tus huesos mientras usas corticoides.'
                    : (tieneSop
                        ? 'Frecuentemente baja en SOP y en problemas digestivos; pide revisarla en tus análisis.'
                        : 'Su deficiencia es frecuente en problemas intestinales inflamatorios.'),
                fuentesBlandas: 'Huevo entero, salmón, atún, exposición solar suave 10–15 min (pregunta a tu médico por niveles en sangre).',
                destacado: usaCorticoides || tieneSop
            },
            {
                id: 'vitaminaB12',
                nombre: 'Vitamina B12',
                referencia: '2.4 µg/día',
                motivo: 'Su absorción ocurre en el intestino delgado y puede verse afectada.'
                    + (tieneGastritis ? ' Si llegas a usar supresores de ácido por varios meses, pide revisarla.' : ''),
                fuentesBlandas: 'Huevo, pechuga de pollo, pavo, atún, queso panela o cottage.',
                destacado: false
            },
            {
                id: 'folato',
                nombre: 'Folato (Vitamina B9)',
                referencia: '400 µg/día',
                motivo: usaFolatoAntagonista
                    ? 'Medicamentos como sulfasalazina o metotrexato pueden reducir tus reservas de folato; revísalo con tu médico.'
                    : 'Apoya la regeneración de las células de tu mucosa intestinal.',
                fuentesBlandas: 'Calabacita bien cocida, betabel cocido, arroz enriquecido, huevo, plátano maduro.',
                destacado: usaFolatoAntagonista
            },
            {
                id: 'zinc',
                nombre: 'Zinc',
                referencia: esMujer ? '8 mg/día' : '11 mg/día',
                motivo: 'Se pierde con mayor facilidad durante episodios de diarrea y apoya la cicatrización.',
                fuentesBlandas: 'Pechuga de pollo, pavo, huevo, avena bien cocida.',
                destacado: false
            },
            {
                id: 'magnesio',
                nombre: 'Magnesio',
                referencia: esMujer ? (edad <= 30 ? '310 mg/día' : '320 mg/día') : (edad <= 30 ? '400 mg/día' : '420 mg/día'),
                motivo: 'También puede disminuir con evacuaciones frecuentes y ayuda a la relajación muscular.',
                fuentesBlandas: 'Avena cocida, nuez, almendra, plátano maduro, papa/camote cocido, arroz.',
                destacado: false
            }
        ];

        if (tieneSop) {
            lista.push({
                id: 'omega3',
                nombre: 'Omega-3 y grasas saludables',
                referencia: 'Incluir a diario',
                motivo: 'Apoyan el perfil antiinflamatorio y metabólico en SOP y colitis (prioriza fuentes alimentarias).',
                fuentesBlandas: 'Nuez de Castilla, almendra, salmón, aguacate, aceite de oliva.',
                destacado: true
            });
        }

        return lista;
    },

    /**
     * Horas de sueño recomendadas según edad (AASM / NSF) o indicación nutricional
     */
    horasSueno(edad, perfil = null) {
        if (perfil && perfil.metasClinicas && perfil.metasClinicas.activa) return '7 a 8 horas';
        if (typeof edad === 'number' && edad >= 65) return '7 a 8 horas';
        return '7 a 9 horas';
    },

    /**
     * Función principal unificada: calcula todos los requerimientos a partir del perfil y el historial de peso
     */
    calcular(perfil, historialPeso = [], hoy = new Date()) {
        if (!perfil || typeof perfil !== 'object') {
            return { valido: false, motivosExclusion: ['sin_perfil'], aviso: this.AVISO_ORIENTATIVO };
        }

        const sexo = perfil.sexo === 'hombre' ? 'hombre' : 'mujer';
        const edad = perfil.fechaNacimiento
            ? this.calcularEdad(perfil.fechaNacimiento, hoy)
            : (typeof perfil.edad === 'number' ? Math.floor(perfil.edad) : null);
        const alturaCm = Number(perfil.alturaCm);
        const pesoKg = Number(perfil.pesoKg);
        const actividad = this.FACTORES_ACTIVIDAD[perfil.actividad] ? perfil.actividad : 'sedentario';
        const fase = ['brote', 'recuperacion', 'remision'].includes(perfil.fase) ? perfil.fase : 'recuperacion';
        const objetivo = ['mantener', 'recuperar_peso', 'bajar_suave', 'recomposicion'].includes(perfil.objetivo) ? perfil.objetivo : 'mantener';
        const condiciones = Array.isArray(perfil.condiciones) ? perfil.condiciones : [];
        const medicamentos = Array.isArray(perfil.medicamentos) ? perfil.medicamentos : [];
        const metasClinicas = (perfil.metasClinicas && typeof perfil.metasClinicas === 'object') ? perfil.metasClinicas : null;
        const dietaEstrictaObj = (perfil.dietaEstricta && typeof perfil.dietaEstricta === 'object') ? perfil.dietaEstricta : null;
        const alergias = Array.isArray(perfil.alergias)
            ? perfil.alergias.map(a => typeof a === 'string' ? a.trim() : (a && a.sustancia ? String(a.sustancia).trim() : '')).filter(Boolean)
            : [];

        const motivosExclusion = [];

        if (edad === null || isNaN(edad) || !alturaCm || !pesoKg) {
            return { valido: false, motivosExclusion: ['datos_incompletos'], aviso: this.AVISO_ORIENTATIVO };
        }

        const imc = this.calcularIMC(pesoKg, alturaCm);
        const catImc = this.categoriaIMC(imc, edad);
        const pesoRef = this.pesoReferencia({ pesoKg, alturaCm });
        const tendenciaPeso = this.cambioPeso(historialPeso, perfil, hoy);

        // Reglas de exclusión estrictas (§2)
        if (edad < 18) {
            motivosExclusion.push('menor_edad');
        }
        if (catImc.imcCritico) {
            motivosExclusion.push('imc_critico');
        }

        if (motivosExclusion.length > 0) {
            return {
                valido: false,
                motivosExclusion,
                edad,
                imc,
                categoriaImc: catImc,
                pesoRef,
                tendenciaPeso,
                aviso: this.AVISO_ORIENTATIVO,
                mensajeExclusion: motivosExclusion.includes('menor_edad')
                    ? 'Estas estimaciones están pensadas para personas adultas (18 años o más). Por favor consulta tus metas directamente con tu médico o pediatra.'
                    : 'Tu índice de masa corporal está muy por debajo del rango habitual. Antes de seguir metas automáticas, te recomendamos una valoración directa con tu médico o nutrióloga.'
            };
        }

        const esEmbarazoOLactancia = condiciones.includes('embarazo') || condiciones.includes('lactancia');
        const esRenal = condiciones.includes('renal');
        const esCardiaca = condiciones.includes('cardiaca');
        const esDiabetes = condiciones.includes('diabetes');
        const esGastritis = condiciones.includes('gastritis');
        const esSop = condiciones.includes('sop');
        const esRecomposicion = objetivo === 'recomposicion';

        const refHoy = hoy instanceof Date ? hoy : new Date(hoy);
        const hoyKey = `${refHoy.getFullYear()}-${String(refHoy.getMonth() + 1).padStart(2, '0')}-${String(refHoy.getDate()).padStart(2, '0')}`;
        const dietaEstrictaActiva = Boolean(dietaEstrictaObj && dietaEstrictaObj.activa);
        const dietaEstrictaVencida = Boolean(dietaEstrictaActiva && dietaEstrictaObj.revisarEl && hoyKey > dietaEstrictaObj.revisarEl);

        const restricciones = {
            ocultarEnergia: esEmbarazoOLactancia,
            ocultarProteina: esEmbarazoOLactancia || esRenal,
            ocultarAgua: esRenal || esCardiaca,
            avisoEmbarazo: esEmbarazoOLactancia,
            avisoRenal: esRenal,
            avisoCardiaca: esCardiaca
        };

        // 1. Energía (Mifflin-St Jeor + contraste ESPEN + soporte a meta clínica prescrita)
        const tmbRaw = sexo === 'hombre'
            ? (10 * pesoKg + 6.25 * alturaCm - 5 * edad + 5)
            : (10 * pesoKg + 6.25 * alturaCm - 5 * edad - 161);
        const tmb = Math.round(tmbRaw * 10) / 10;
        const factorAct = this.FACTORES_ACTIVIDAD[actividad];
        const getExacto = tmb * factorAct;
        const getRedondeado = this.redondear50(getExacto);

        let rangoCalculado = [getRedondeado, getRedondeado];
        let notaEnergia = 'Estimación para mantener tu peso y apoyar tu recuperación.';

        if (objetivo === 'recuperar_peso' || tendenciaPeso.perdidaPeso) {
            rangoCalculado = [this.redondear50(getExacto + 300), this.redondear50(getExacto + 500)];
            notaEnergia = 'Incluye un extra suave (+300 a +500 kcal) para ayudarte a recuperar peso poco a poco.';
        } else if (objetivo === 'recomposicion') {
            rangoCalculado = [getRedondeado, getRedondeado];
            notaEnergia = 'Recomposición corporal: misma energía de equilibrio con más proteína y ejercicio de fuerza.';
        } else if (objetivo === 'bajar_suave') {
            if (fase === 'remision') {
                const deficit = Math.max(this.redondear50(tmb), this.redondear50(getExacto * 0.85));
                rangoCalculado = [deficit, deficit];
                notaEnergia = 'Déficit suave (≈15 %) respetando siempre tu gasto basal, solo en fase de remisión.';
            } else {
                notaEnergia = 'Mientras tu colon se recupera no conviene restringir calorías; mantenemos tu energía de equilibrio.';
            }
        }

        const espenMin = this.redondear50(30 * pesoRef);
        const espenMax = this.redondear50(35 * pesoRef);

        const kcalClinicaRaw = metasClinicas && metasClinicas.activa ? Number(metasClinicas.kcal) : NaN;
        const tieneKcalClinica = !isNaN(kcalClinicaRaw) && kcalClinicaRaw >= 1000 && kcalClinicaRaw <= 4000;
        const kcalClinica = tieneKcalClinica ? Math.round(kcalClinicaRaw) : null;

        let rangoEnergia = rangoCalculado;
        let fuenteEnergia = 'calculada';
        let debajoDeTmb = false;
        if (tieneKcalClinica) {
            rangoEnergia = [kcalClinica, kcalClinica];
            fuenteEnergia = 'clinica';
            debajoDeTmb = kcalClinica < tmb;
            const fechaRef = metasClinicas.fecha ? ` (${metasClinicas.fecha})` : '';
            notaEnergia = debajoDeTmb
                ? `Meta indicada por tu especialista${fechaRef}. Está cerca de tu gasto basal; si notas mareo, mucha hambre o cansancio, coméntalo con tu nutrióloga.`
                : `Meta indicada por tu nutrióloga${fechaRef}.`;
        }

        const energia = restricciones.ocultarEnergia ? null : {
            tmb,
            getExacto: Math.round(getExacto),
            get: getRedondeado,
            rango: rangoEnergia,
            espen: [espenMin, espenMax],
            fuente: fuenteEnergia,
            debajoDeTmb,
            referencia: {
                tmb,
                get: getRedondeado,
                rangoCalculado,
                espen: [espenMin, espenMax]
            },
            nota: notaEnergia
        };

        // 2. Proteína (ESPEN IBD + PROT-AGE ≥65 + ISSN recomposición + meta clínica opcional)
        let gPorKg = [1.0, 1.0];
        if (fase === 'brote') {
            gPorKg = [1.2, 1.5];
        } else if (fase === 'recuperacion') {
            gPorKg = [1.2, 1.3];
        } else if (edad >= 65) {
            gPorKg = [1.0, 1.2];
        }
        if (esRecomposicion) {
            gPorKg = fase === 'brote'
                ? [Math.max(gPorKg[0], 1.4), Math.max(gPorKg[1], 1.6)]
                : [1.4, 1.6];
        }

        const protClinicaRaw = metasClinicas && metasClinicas.activa && metasClinicas.proteinaG !== '' && metasClinicas.proteinaG !== null
            ? Number(metasClinicas.proteinaG)
            : NaN;
        const tieneProtClinica = !isNaN(protClinicaRaw) && protClinicaRaw >= 30 && protClinicaRaw <= 200;

        let protMin = tieneProtClinica ? Math.round(protClinicaRaw) : Math.round(gPorKg[0] * pesoRef);
        let protMax = tieneProtClinica ? Math.round(protClinicaRaw) : Math.round(gPorKg[1] * pesoRef);

        if (!tieneProtClinica && tieneKcalClinica) {
            const topeProteina = Math.floor((0.32 * kcalClinica) / 4);
            if (protMax > topeProteina) {
                protMax = Math.max(protMin, topeProteina);
            }
        }

        const porTiempo = {};
        Object.keys(this.DISTRIBUCION_PROTEINA).forEach(slot => {
            const pct = this.DISTRIBUCION_PROTEINA[slot];
            porTiempo[slot] = [Math.round(protMin * pct), Math.round(protMax * pct)];
        });

        const proteina = restricciones.ocultarProteina ? null : {
            gPorKg,
            gramos: [protMin, protMax],
            porTiempo,
            minimoPorComida: esRecomposicion ? 20 : null,
            fuente: tieneProtClinica ? 'clinica' : (esRecomposicion ? 'recomposicion' : 'calculada'),
            equivalentes: this.EQUIVALENTES_PROTEINA
        };

        // 3. Hidratación (meta clínica o peso × 30 ml, piso 80 % EFSA, +500 ml si activo)
        let mlBase = Math.round(pesoRef * 30);
        mlBase = Math.max(1500, Math.min(3000, mlBase));
        const pisoEfsa = sexo === 'hombre' ? 2000 : 1600;
        let mlCalculado = Math.max(mlBase, pisoEfsa);
        if (actividad === 'activo') {
            mlCalculado += 500;
        }

        const aguaClinicaRaw = metasClinicas && metasClinicas.activa ? Number(metasClinicas.aguaMl) : NaN;
        const tieneAguaClinica = !isNaN(aguaClinicaRaw) && aguaClinicaRaw >= 1000 && aguaClinicaRaw <= 4000;
        const mlTotal = tieneAguaClinica ? Math.round(aguaClinicaRaw) : mlCalculado;
        const vasos = Math.ceil(mlTotal / 250);

        const agua = restricciones.ocultarAgua ? null : {
            ml: mlTotal,
            mlCalculado,
            vasos,
            fuente: tieneAguaClinica ? 'clinica' : 'calculada',
            notaDiarrea: 'Si tienes evacuaciones líquidas, agrega +1 vaso de suero oral por cada una.',
            avisoEmbarazo: esEmbarazoOLactancia
                ? 'En embarazo o lactancia tus necesidades de líquidos aumentan; confirma tu meta con tu médico.'
                : null
        };

        // 4. Fibra (IOM/NASEM DRI solo en remisión)
        const fibra = fase === 'remision'
            ? {
                gramos: Math.round(14 * (getExacto / 1000)),
                mensaje: 'Aumenta poco a poco (≈ +3 a 5 g por semana) observando cómo te cae en tu diario.'
            }
            : {
                gramos: null,
                mensaje: 'Prioriza fibra soluble (avena bien cocida, plátano maduro, manzana o pera peladas y cocidas, papa o camote sin cáscara) y evita cáscaras, semillas y crudos por ahora.'
            };

        // 5. Micronutrientes
        const micronutrientes = this.calcularMicronutrientes(sexo, edad, medicamentos, condiciones);

        return {
            valido: true,
            motivosExclusion: [],
            restricciones,
            edad,
            sexo,
            fase,
            actividad,
            objetivo,
            imc,
            categoriaImc: catImc,
            pesoRef,
            usaPesoAjustado: imc >= 30,
            tendenciaPeso,
            energia,
            proteina,
            agua,
            fibra,
            sueno: this.horasSueno(edad, perfil),
            micronutrientes,
            banderas: {
                perdidaPeso: tendenciaPeso.perdidaPeso,
                imcBajo: catImc.imcBajo,
                adultoMayor: edad >= 65,
                diabetes: esDiabetes,
                hipertension: condiciones.includes('hipertension'),
                gastritis: esGastritis,
                sop: esSop,
                recomposicion: esRecomposicion,
                dietaEstricta: dietaEstrictaActiva,
                dietaEstrictaVencida,
                metaClinica: Boolean(energia && energia.fuente === 'clinica'),
                alergias,
                embarazoOLactancia: esEmbarazoOLactancia,
                renal: esRenal,
                cardiaca: esCardiaca,
                usaCorticoides: medicamentos.includes('corticoides'),
                usaFolatoAntagonista: medicamentos.includes('sulfasalazina') || medicamentos.includes('metotrexato')
            },
            aviso: this.AVISO_ORIENTATIVO
        };
    }
};

if (typeof window !== 'undefined') {
    window.Requerimientos = Requerimientos;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Requerimientos;
}
