/**
 * Plan de Carito — Módulo de Perfil de Salud, Historial de Peso y Composición Corporal (perfil.js)
 * Gestiona el perfil local de Carito en localStorage (v2 con migración desde v1),
 * alergias, metas clínicas prescritas, dieta estricta, historial de peso e InBody.
 */

const Perfil = {
    STORAGE_KEY: 'perfil_salud',
    WEIGHT_HISTORY_KEY: 'perfil_peso_historial',
    COMPOSITION_HISTORY_KEY: 'perfil_composicion_historial',

    OPCIONES_ACTIVIDAD: [
        { key: 'sedentario', label: 'Sedentaria', desc: 'Poco movimiento o reposo' },
        { key: 'ligero', label: 'Ligera', desc: 'Caminatas suaves 1–3 días/sem' },
        { key: 'moderado', label: 'Moderada', desc: 'Ejercicio suave 3–5 días/sem' },
        { key: 'activo', label: 'Activa', desc: 'Ejercicio intenso 6–7 días/sem' }
    ],

    OPCIONES_FASE: [
        { key: 'brote', label: '🩹 Brote activo', desc: 'Síntomas frecuentes hoy' },
        { key: 'recuperacion', label: '🌱 En recuperación', desc: 'Estabilizando digestión' },
        { key: 'remision', label: '✨ En remisión', desc: 'Sin síntomas · dieta regular' }
    ],

    OPCIONES_OBJETIVO: [
        { key: 'recomposicion', label: '🏋️ Recomposición (más músculo, menos grasa)' },
        { key: 'mantener', label: '⚖️ Mantener peso' },
        { key: 'recuperar_peso', label: '💪 Recuperar peso' },
        { key: 'bajar_suave', label: '🌿 Bajar suave' }
    ],

    OPCIONES_CONDICIONES: [
        { key: 'gastritis', label: 'Gastritis' },
        { key: 'sop', label: 'Síndrome de ovario poliquístico (SOP)' },
        { key: 'embarazo', label: 'Embarazo' },
        { key: 'lactancia', label: 'Lactancia' },
        { key: 'renal', label: 'Enfermedad renal' },
        { key: 'cardiaca', label: 'Enfermedad cardiaca' },
        { key: 'diabetes', label: 'Diabetes' },
        { key: 'hipertension', label: 'Hipertensión' }
    ],

    OPCIONES_MEDICAMENTOS: [
        { key: 'ninguno', label: 'Ninguno de esta lista' },
        { key: 'mesalazina', label: 'Mesalazina' },
        { key: 'sulfasalazina', label: 'Sulfasalazina' },
        { key: 'metotrexato', label: 'Metotrexato' },
        { key: 'corticoides', label: 'Corticoides' }
    ],

    // Preset des-identificado de la consulta del 20–21 dic 2026 (Opción A)
    PRESET_CONSULTA_2026_12: {
        version: 2,
        nombre: 'Carito',
        sexo: 'mujer',
        fechaNacimiento: '2002-06-29',
        edad: 24,
        alturaCm: 159,
        pesoKg: 53.4,
        pesoHabitualKg: null,
        actividad: 'ligero',
        fase: 'recuperacion',
        objetivo: 'recomposicion',
        condiciones: ['gastritis', 'sop'],
        medicamentos: ['ninguno'],
        alergias: [
            { sustancia: 'Metoclopramida', tipo: 'medicamento', nota: 'Receta 20/12/2026' }
        ],
        dietaEstricta: {
            activa: true,
            desde: '2026-12-20',
            revisarEl: '2027-01-02',
            motivo: 'Gastritis aguda · indicación médica'
        },
        metasClinicas: {
            activa: true,
            kcal: 1300,
            aguaMl: 1590,
            proteinaG: null,
            actividad: 'Resistencia y fuerza',
            fuente: 'Nutrióloga · Salud Digna',
            fecha: '2026-12-21'
        },
        consultaAplicada: 'consulta_2026_12'
    },

    PRESET_INBODY_2026_12: {
        fecha: '2026-12-21',
        hora: '09:08',
        fuente: 'InBody 120 · Salud Digna',
        pesoKg: 53.4,
        grasaKg: 16.3,
        pgc: 30.4,
        mmeKg: 20.2,
        masaLibreGrasaKg: 37.1,
        aguaL: 27.1,
        proteinaKg: 7.3,
        mineralesKg: 2.67,
        grasaVisceral: 6,
        icc: 0.85,
        cinturaCm: 68,
        caderaCm: 92,
        tmbKcal: 1172,
        puntuacion: 72,
        presion: { sistolica: 99, diastolica: 57 },
        objetivos: { controlGrasaKg: -4.0, controlMusculoKg: 3.7, pesoIdealKg: 53.1 },
        segmental: {
            magra: { brazoIzq: 1.74, brazoDer: 1.71, tronco: 16.9, piernaIzq: 5.57, piernaDer: 5.62 },
            grasa: { brazoIzq: 1.1, brazoDer: 1.1, tronco: 8.0, piernaIzq: 2.5, piernaDer: 2.5 }
        }
    },

    // Estado temporal del formulario antes de guardar
    draft: null,
    showCompositionForm: false,

    init() {
        this.loadDraft();
        this.renderForm();
        this.renderCompositionCard();
    },

    getDefaultProfile() {
        return {
            version: 2,
            nombre: 'Carito',
            sexo: 'mujer',
            edad: '',
            fechaNacimiento: '',
            alturaCm: '',
            pesoKg: '',
            pesoHabitualKg: '',
            actividad: 'sedentario',
            fase: 'recuperacion',
            objetivo: 'mantener',
            condiciones: [],
            medicamentos: ['ninguno'],
            alergias: [],
            dietaEstricta: {
                activa: false,
                desde: '',
                revisarEl: '',
                motivo: ''
            },
            metasClinicas: {
                activa: false,
                kcal: '',
                aguaMl: '',
                proteinaG: '',
                actividad: '',
                fuente: '',
                fecha: ''
            },
            consultaAplicada: null,
            actualizado: null
        };
    },

    /**
     * Migración silenciosa de perfil v1 → v2 preservando todos los datos previos
     */
    migrateProfile(raw) {
        if (!raw || typeof raw !== 'object') return null;
        const base = this.getDefaultProfile();
        const merged = {
            ...base,
            ...raw,
            version: 2,
            condiciones: Array.isArray(raw.condiciones) ? raw.condiciones : [],
            medicamentos: Array.isArray(raw.medicamentos) && raw.medicamentos.length ? raw.medicamentos : ['ninguno'],
            alergias: Array.isArray(raw.alergias) ? raw.alergias.map(a => (
                typeof a === 'string'
                    ? { sustancia: a, tipo: 'medicamento', nota: '' }
                    : { sustancia: a.sustancia || '', tipo: a.tipo || 'medicamento', nota: a.nota || '' }
            )).filter(a => a.sustancia.trim()) : [],
            dietaEstricta: {
                ...base.dietaEstricta,
                ...(raw.dietaEstricta && typeof raw.dietaEstricta === 'object' ? raw.dietaEstricta : {})
            },
            metasClinicas: {
                ...base.metasClinicas,
                ...(raw.metasClinicas && typeof raw.metasClinicas === 'object' ? raw.metasClinicas : {})
            }
        };
        return merged;
    },

    get() {
        const raw = Storage.get(this.STORAGE_KEY, null);
        return this.migrateProfile(raw);
    },

    hasProfile() {
        const p = this.get();
        return Boolean(p && p.pesoKg && p.alturaCm && (p.edad || p.fechaNacimiento));
    },

    getWeightHistory() {
        return Storage.get(this.WEIGHT_HISTORY_KEY, []);
    },

    getCompositionHistory() {
        const list = Storage.get(this.COMPOSITION_HISTORY_KEY, []);
        return Array.isArray(list) ? list : [];
    },

    getLatestComposition() {
        const list = this.getCompositionHistory();
        if (list.length === 0) return null;
        return [...list].sort((a, b) => (a.fecha || '').localeCompare(b.fecha || ''))[list.length - 1];
    },

    getBaseComposition() {
        const list = this.getCompositionHistory();
        if (list.length === 0) return null;
        return [...list].sort((a, b) => (a.fecha || '').localeCompare(b.fecha || ''))[0];
    },

    recordCompositionEntry(entry) {
        if (!entry || !entry.fecha) return false;
        const history = this.getCompositionHistory().filter(h => h && h.fecha !== entry.fecha);
        history.push(entry);
        history.sort((a, b) => (a.fecha || '').localeCompare(b.fecha || ''));
        Storage.set(this.COMPOSITION_HISTORY_KEY, history);

        if (entry.pesoKg && Number(entry.pesoKg) >= 30 && Number(entry.pesoKg) <= 250) {
            this.recordWeightEntry(entry.pesoKg, entry.fecha);
        }
        return true;
    },

    getCalculo() {
        const p = this.get();
        if (!p || !window.Requerimientos) return null;
        return Requerimientos.calcular(p, this.getWeightHistory());
    },

    loadDraft() {
        const saved = this.get();
        this.draft = saved ? JSON.parse(JSON.stringify(saved)) : this.getDefaultProfile();
    },

    setDraftField(field, value) {
        if (!this.draft) this.loadDraft();
        this.draft[field] = value;
        this.renderForm();
    },

    setDraftNested(group, field, value) {
        if (!this.draft) this.loadDraft();
        if (!this.draft[group] || typeof this.draft[group] !== 'object') {
            this.draft[group] = {};
        }
        this.draft[group][field] = value;
        this.renderForm();
    },

    toggleDraftArray(field, value) {
        if (!this.draft) this.loadDraft();
        const arr = Array.isArray(this.draft[field]) ? [...this.draft[field]] : [];

        if (field === 'medicamentos') {
            if (value === 'ninguno') {
                this.draft[field] = ['ninguno'];
            } else {
                const sinNinguno = arr.filter(x => x !== 'ninguno');
                if (sinNinguno.includes(value)) {
                    const next = sinNinguno.filter(x => x !== value);
                    this.draft[field] = next.length > 0 ? next : ['ninguno'];
                } else {
                    sinNinguno.push(value);
                    this.draft[field] = sinNinguno;
                }
            }
        } else {
            if (arr.includes(value)) {
                this.draft[field] = arr.filter(x => x !== value);
            } else {
                arr.push(value);
                this.draft[field] = arr;
            }
        }
        this.renderForm();
    },

    addAlergia() {
        this.syncNumericInputsToDraft();
        const input = document.getElementById('perfil-input-nueva-alergia');
        if (!input) return;
        const val = input.value.trim();
        if (!val) {
            App.showToast('Escribe el nombre del medicamento o alimento', '⚠️');
            return;
        }
        if (!Array.isArray(this.draft.alergias)) this.draft.alergias = [];
        const exists = this.draft.alergias.some(a => a.sustancia.toLowerCase() === val.toLowerCase());
        if (!exists) {
            this.draft.alergias.push({ sustancia: val, tipo: 'medicamento', nota: '' });
        }
        input.value = '';
        this.renderForm();
    },

    removeAlergia(idx) {
        this.syncNumericInputsToDraft();
        if (!Array.isArray(this.draft.alergias)) return;
        this.draft.alergias.splice(idx, 1);
        this.renderForm();
    },

    toggleDietaEstricta(forceVal) {
        const saved = this.get() || this.getDefaultProfile();
        const nextVal = typeof forceVal === 'boolean' ? forceVal : !Boolean(saved.dietaEstricta && saved.dietaEstricta.activa);
        saved.dietaEstricta = {
            ...(saved.dietaEstricta || {}),
            activa: nextVal,
            desde: (saved.dietaEstricta && saved.dietaEstricta.desde) || Storage.getTodayKey()
        };
        saved.actualizado = new Date().toISOString();
        Storage.set(this.STORAGE_KEY, saved);
        this.loadDraft();
        this.renderForm();
        this.notifyDependentModules();
        if (window.App) {
            App.showToast(
                nextVal ? 'Dieta estricta (gastritis) activada' : 'Dieta estricta desactivada',
                nextVal ? '🩺' : '🌿'
            );
        }
    },

    syncNumericInputsToDraft() {
        if (!this.draft) this.loadDraft();
        const readVal = (id) => {
            const el = document.getElementById(id);
            return el ? el.value.trim() : null;
        };
        const nombre = readVal('perfil-input-nombre');
        const edad = readVal('perfil-input-edad');
        const altura = readVal('perfil-input-altura');
        const peso = readVal('perfil-input-peso');
        const pesoHab = readVal('perfil-input-peso-habitual');

        if (nombre !== null) this.draft.nombre = nombre || 'Carito';
        if (edad !== null) this.draft.edad = edad === '' ? '' : Number(edad);
        if (altura !== null) this.draft.alturaCm = altura === '' ? '' : Number(altura);
        if (peso !== null) this.draft.pesoKg = peso === '' ? '' : Number(peso);
        if (pesoHab !== null) this.draft.pesoHabitualKg = pesoHab === '' ? '' : Number(pesoHab);

        // Metas clínicas
        const mKcal = readVal('perfil-meta-kcal');
        const mAgua = readVal('perfil-meta-agua');
        const mProt = readVal('perfil-meta-prot');
        const mFuente = readVal('perfil-meta-fuente');
        const mFecha = readVal('perfil-meta-fecha');
        if (!this.draft.metasClinicas) this.draft.metasClinicas = {};
        if (mKcal !== null) this.draft.metasClinicas.kcal = mKcal === '' ? '' : Number(mKcal);
        if (mAgua !== null) this.draft.metasClinicas.aguaMl = mAgua === '' ? '' : Number(mAgua);
        if (mProt !== null) this.draft.metasClinicas.proteinaG = mProt === '' ? '' : Number(mProt);
        if (mFuente !== null) this.draft.metasClinicas.fuente = mFuente;
        if (mFecha !== null) this.draft.metasClinicas.fecha = mFecha;

        // Dieta estricta
        const dRevisar = readVal('perfil-estricta-revisar');
        const dMotivo = readVal('perfil-estricta-motivo');
        if (!this.draft.dietaEstricta) this.draft.dietaEstricta = {};
        if (dRevisar !== null) this.draft.dietaEstricta.revisarEl = dRevisar;
        if (dMotivo !== null) this.draft.dietaEstricta.motivo = dMotivo;
    },

    stepWeight(delta) {
        const input = document.getElementById('perfil-input-peso');
        if (!input) return;
        const current = parseFloat(input.value) || 53.4;
        const next = Math.max(30, Math.min(250, Math.round((current + delta) * 10) / 10));
        input.value = next.toFixed(1);
        if (this.draft) this.draft.pesoKg = next;
    },

    recordWeightEntry(kg, dateKeyOverride = null) {
        const val = Math.round(Number(kg) * 10) / 10;
        if (!val || val < 30 || val > 250) return false;

        const targetDate = dateKeyOverride || Storage.getTodayKey();
        const history = this.getWeightHistory().filter(h => h && h.fecha !== targetDate);
        history.push({ fecha: targetDate, kg: val });
        history.sort((a, b) => a.fecha.localeCompare(b.fecha));
        Storage.set(this.WEIGHT_HISTORY_KEY, history);

        const latest = history[history.length - 1];
        const saved = this.get();
        if (saved && latest) {
            saved.pesoKg = latest.kg;
            saved.actualizado = new Date().toISOString();
            Storage.set(this.STORAGE_KEY, saved);
            this.loadDraft();
        }
        return true;
    },

    /**
     * Aplica de forma idempotente el preset des-identificado de la consulta 20–21 dic 2026
     */
    applyConsultaPreset() {
        if (!confirm('¿Cargar los datos de tu consulta del 20–21 dic 2026 (perfil, 1,300 kcal, 1.59 L de agua, alergia a Metoclopramida, InBody, tratamiento y plan actual)?')) {
            return;
        }
        const current = this.get() || this.getDefaultProfile();
        const preset = JSON.parse(JSON.stringify(this.PRESET_CONSULTA_2026_12));
        const merged = {
            ...current,
            ...preset,
            version: 2,
            actualizado: new Date().toISOString()
        };
        Storage.set(this.STORAGE_KEY, merged);

        // Historial de peso e InBody (idempotente por fecha 2026-12-21)
        this.recordWeightEntry(53.4, '2026-12-21');
        this.recordCompositionEntry(JSON.parse(JSON.stringify(this.PRESET_INBODY_2026_12)));

        // Tratamiento médico
        if (window.Medicamentos && typeof Medicamentos.applyPreset2026_12 === 'function') {
            Medicamentos.applyPreset2026_12(true);
        }

        // Meta de agua = 7 vasos (1,590 ml)
        if (window.Hidratacion && typeof Hidratacion.setGoal === 'function') {
            Hidratacion.setGoal(7);
        }

        // Etapa del plan = nutriologa
        if (window.PlanComidas && typeof PlanComidas.setPlanStage === 'function') {
            PlanComidas.setPlanStage('nutriologa');
        }

        this.loadDraft();
        this.renderForm();
        this.renderCompositionCard();
        this.notifyDependentModules();

        App.showToast('Datos de tu consulta cargados correctamente', '✨');
    },

    saveFromForm() {
        this.syncNumericInputsToDraft();
        const d = this.draft;

        const edad = Number(d.edad);
        const alturaCm = Number(d.alturaCm);
        const pesoKg = Number(d.pesoKg);
        const pesoHabitualKg = d.pesoHabitualKg !== '' && d.pesoHabitualKg !== null ? Number(d.pesoHabitualKg) : null;

        if (!edad || isNaN(edad) || edad < 1 || edad > 115) {
            App.showToast('Escribe una edad válida (en años)', '⚠️');
            return;
        }
        if (!alturaCm || isNaN(alturaCm) || alturaCm < 120 || alturaCm > 220) {
            App.showToast('La altura debe estar entre 120 y 220 cm', '⚠️');
            return;
        }
        if (!pesoKg || isNaN(pesoKg) || pesoKg < 30 || pesoKg > 250) {
            App.showToast('El peso debe estar entre 30 y 250 kg', '⚠️');
            return;
        }
        if (pesoHabitualKg !== null && (isNaN(pesoHabitualKg) || pesoHabitualKg < 30 || pesoHabitualKg > 250)) {
            App.showToast('El peso habitual debe estar entre 30 y 250 kg', '⚠️');
            return;
        }

        // Validar metas clínicas si están activas
        const mc = d.metasClinicas || {};
        let kcalClin = mc.kcal !== '' && mc.kcal !== null && mc.kcal !== undefined ? Number(mc.kcal) : null;
        let aguaClin = mc.aguaMl !== '' && mc.aguaMl !== null && mc.aguaMl !== undefined ? Number(mc.aguaMl) : null;
        let protClin = mc.proteinaG !== '' && mc.proteinaG !== null && mc.proteinaG !== undefined ? Number(mc.proteinaG) : null;

        if (mc.activa) {
            if (kcalClin !== null && (isNaN(kcalClin) || kcalClin < 1000 || kcalClin > 4000)) {
                App.showToast('Las calorías indicadas deben estar entre 1,000 y 4,000 kcal', '⚠️');
                return;
            }
            if (aguaClin !== null && (isNaN(aguaClin) || aguaClin < 1000 || aguaClin > 4000)) {
                App.showToast('El agua indicada debe estar entre 1,000 y 4,000 ml', '⚠️');
                return;
            }
            if (protClin !== null && (isNaN(protClin) || protClin < 30 || protClin > 200)) {
                App.showToast('La proteína indicada debe estar entre 30 y 200 g', '⚠️');
                return;
            }
        }

        const profileToSave = {
            version: 2,
            nombre: (d.nombre || 'Carito').trim() || 'Carito',
            sexo: d.sexo === 'hombre' ? 'hombre' : 'mujer',
            edad: Math.floor(edad),
            fechaNacimiento: d.fechaNacimiento || '',
            alturaCm: Math.round(alturaCm * 10) / 10,
            pesoKg: Math.round(pesoKg * 10) / 10,
            pesoHabitualKg: pesoHabitualKg ? Math.round(pesoHabitualKg * 10) / 10 : null,
            actividad: d.actividad || 'sedentario',
            fase: d.fase || 'recuperacion',
            objetivo: d.objetivo || 'mantener',
            condiciones: Array.isArray(d.condiciones) ? d.condiciones : [],
            medicamentos: Array.isArray(d.medicamentos) && d.medicamentos.length ? d.medicamentos : ['ninguno'],
            alergias: Array.isArray(d.alergias) ? d.alergias : [],
            dietaEstricta: {
                activa: Boolean(d.dietaEstricta && d.dietaEstricta.activa),
                desde: (d.dietaEstricta && d.dietaEstricta.desde) || (d.dietaEstricta && d.dietaEstricta.activa ? Storage.getTodayKey() : ''),
                revisarEl: (d.dietaEstricta && d.dietaEstricta.revisarEl) || '',
                motivo: (d.dietaEstricta && d.dietaEstricta.motivo) || ''
            },
            metasClinicas: {
                activa: Boolean(mc.activa),
                kcal: kcalClin,
                aguaMl: aguaClin,
                proteinaG: protClin,
                actividad: mc.actividad || '',
                fuente: (mc.fuente || '').trim(),
                fecha: mc.fecha || ''
            },
            consultaAplicada: d.consultaAplicada || null,
            actualizado: new Date().toISOString()
        };

        Storage.set(this.STORAGE_KEY, profileToSave);
        this.recordWeightEntry(profileToSave.pesoKg);
        this.loadDraft();
        this.renderForm();
        this.notifyDependentModules();

        App.showToast('Perfil guardado y metas actualizadas', '✨');
    },

    saveQuickWeight() {
        const input = document.getElementById('quick-weight-input');
        if (!input) return;
        const val = parseFloat(input.value);
        if (isNaN(val) || val < 30 || val > 250) {
            App.showToast('Ingresa un peso entre 30 y 250 kg', '⚠️');
            return;
        }
        this.recordWeightEntry(val);
        this.renderForm();
        this.renderCompositionCard();
        this.notifyDependentModules();
        const box = document.getElementById('quick-weight-box');
        if (box) box.classList.add('hidden');
        App.showToast(`Peso de hoy guardado: ${val.toFixed(1)} kg`, '⚖️');
    },

    toggleQuickWeightBox() {
        const box = document.getElementById('quick-weight-box');
        if (!box) return;
        const isHidden = box.classList.contains('hidden');
        box.classList.toggle('hidden');
        if (isHidden) {
            const input = document.getElementById('quick-weight-input');
            const p = this.get();
            if (input && p && p.pesoKg) input.value = Number(p.pesoKg).toFixed(1);
            if (input) input.focus();
        }
    },

    clearProfile() {
        if (!confirm('¿Seguro que deseas borrar tu perfil, historial de peso y composición corporal de este dispositivo?')) return;
        Storage.remove(this.STORAGE_KEY);
        Storage.remove(this.WEIGHT_HISTORY_KEY);
        Storage.remove(this.COMPOSITION_HISTORY_KEY);
        this.loadDraft();
        this.renderForm();
        this.renderCompositionCard();
        this.notifyDependentModules();
        App.showToast('Perfil eliminado de este dispositivo', '🗑️');
    },

    notifyDependentModules() {
        if (window.Recomendaciones) Recomendaciones.render();
        if (window.PlanComidas) {
            PlanComidas.renderDailyMeals();
            if (typeof PlanComidas.updateStrictDietUI === 'function') PlanComidas.updateStrictDietUI();
            if (PlanComidas.currentSubTab === 'opciones') PlanComidas.renderOptionsCatalog();
        }
        if (window.Hidratacion) Hidratacion.render();
        if (window.Medicamentos && typeof Medicamentos.render === 'function') Medicamentos.render();
        if (window.Temas) Temas.renderHero();
    },

    goToProfile() {
        if (window.App) App.switchTab('horarios');
        setTimeout(() => {
            const card = document.getElementById('perfil-salud-card');
            if (card) {
                card.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 120);
    },

    goToTratamiento() {
        if (window.App) App.switchTab('horarios');
        setTimeout(() => {
            const card = document.getElementById('tratamiento-salud-card');
            if (card) {
                card.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 120);
    },

    // =========================================================================
    // COMPOSICIÓN CORPORAL (INBODY) — FASE 6
    // =========================================================================

    toggleCompositionForm() {
        this.showCompositionForm = !this.showCompositionForm;
        this.renderCompositionCard();
    },

    saveCompositionFromForm(ev) {
        if (ev) ev.preventDefault();
        const readNum = (id) => {
            const el = document.getElementById(id);
            if (!el || el.value.trim() === '') return null;
            const n = Number(el.value);
            return isNaN(n) ? null : Math.round(n * 100) / 100;
        };
        const readStr = (id) => {
            const el = document.getElementById(id);
            return el ? el.value.trim() : '';
        };

        const fecha = readStr('comp-fecha') || Storage.getTodayKey();
        const pesoKg = readNum('comp-peso');
        if (!pesoKg || pesoKg < 30 || pesoKg > 250) {
            App.showToast('Ingresa un peso válido (30–250 kg)', '⚠️');
            return;
        }

        const base = this.getBaseComposition();
        const sist = readNum('comp-presion-sist');
        const diast = readNum('comp-presion-diast');

        const entry = {
            fecha,
            hora: new Date().toTimeString().slice(0, 5),
            fuente: readStr('comp-fuente') || 'Seguimiento',
            pesoKg,
            grasaKg: readNum('comp-grasa-kg'),
            pgc: readNum('comp-pgc'),
            mmeKg: readNum('comp-mme-kg'),
            masaLibreGrasaKg: readNum('comp-mlg-kg'),
            aguaL: readNum('comp-agua-l'),
            proteinaKg: readNum('comp-prot-kg'),
            grasaVisceral: readNum('comp-visceral'),
            cinturaCm: readNum('comp-cintura'),
            caderaCm: readNum('comp-cadera'),
            tmbKcal: readNum('comp-tmb'),
            puntuacion: readNum('comp-punt'),
            presion: (sist && diast) ? { sistolica: sist, diastolica: diast } : null,
            objetivos: (base && base.objetivos) ? base.objetivos : { controlGrasaKg: -4.0, controlMusculoKg: 3.7, pesoIdealKg: 53.1 }
        };

        this.recordCompositionEntry(entry);
        this.showCompositionForm = false;
        this.renderCompositionCard();
        this.renderForm();
        this.notifyDependentModules();
        App.showToast('Medición de composición corporal guardada', '📊');
    },

    renderCompositionCard() {
        const container = document.getElementById('composicion-corporal-container');
        if (!container) return;

        const history = this.getCompositionHistory();
        const latest = this.getLatestComposition();
        const base = this.getBaseComposition();

        if (!latest && !this.showCompositionForm) {
            container.innerHTML = `
                <div class="bg-white rounded-3xl p-4 sm:p-5 shadow-sm border border-sage-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div class="flex items-start gap-3">
                        <span class="w-10 h-10 rounded-2xl bg-teal-50 border border-teal-200 flex items-center justify-center text-xl shrink-0">📊</span>
                        <div>
                            <h3 class="text-sm sm:text-base font-bold text-slate-900">Mi composición corporal (InBody)</h3>
                            <p class="text-xs text-slate-600 mt-0.5">Registra tus estudios de composición corporal para seguir tu ganancia de fuerza y masa muscular.</p>
                        </div>
                    </div>
                    <button type="button" onclick="Perfil.toggleCompositionForm()"
                        class="shrink-0 min-h-[44px] px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold transition">
                        ➕ Nueva medición
                    </button>
                </div>
            `;
            return;
        }

        // Progreso hacia recomposición (desde línea base)
        const baseGrasa = base && base.grasaKg ? base.grasaKg : (latest ? latest.grasaKg : null);
        const baseMlg = base && base.masaLibreGrasaKg ? base.masaLibreGrasaKg : (latest ? latest.masaLibreGrasaKg : null);
        const objGrasaDelta = (base && base.objetivos && base.objetivos.controlGrasaKg) ? base.objetivos.controlGrasaKg : -4.0;
        const objMuscDelta = (base && base.objetivos && base.objetivos.controlMusculoKg) ? base.objetivos.controlMusculoKg : 3.7;
        const metaGrasaKg = baseGrasa !== null ? Math.round((baseGrasa + objGrasaDelta) * 10) / 10 : null;
        const metaMlgKg = baseMlg !== null ? Math.round((baseMlg + objMuscDelta) * 10) / 10 : null;

        const progresoGrasa = (latest && latest.grasaKg !== null && baseGrasa !== null && objGrasaDelta < 0)
            ? Math.max(0, Math.min(100, Math.round(((baseGrasa - latest.grasaKg) / Math.abs(objGrasaDelta)) * 100)))
            : 0;
        const progresoMusc = (latest && latest.masaLibreGrasaKg !== null && baseMlg !== null && objMuscDelta > 0)
            ? Math.max(0, Math.min(100, Math.round(((latest.masaLibreGrasaKg - baseMlg) / objMuscDelta) * 100)))
            : 0;

        const formHtml = this.showCompositionForm ? `
            <form onsubmit="Perfil.saveCompositionFromForm(event)" class="bg-teal-50/60 border border-teal-200 rounded-2xl p-4 space-y-3">
                <div class="flex items-center justify-between">
                    <h4 class="text-xs sm:text-sm font-bold text-teal-950">➕ Registrar nueva medición</h4>
                    <button type="button" onclick="Perfil.toggleCompositionForm()" class="text-xs text-slate-600 hover:text-slate-900 font-semibold px-2 py-1">Cancelar ✕</button>
                </div>
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                    <div>
                        <label class="block font-semibold text-slate-700 mb-1">Fecha *</label>
                        <input type="date" id="comp-fecha" value="${Storage.getTodayKey()}" required class="w-full min-h-[40px] px-2.5 py-1.5 rounded-xl border border-teal-200 bg-white">
                    </div>
                    <div>
                        <label class="block font-semibold text-slate-700 mb-1">Peso (kg) *</label>
                        <input type="number" step="0.1" id="comp-peso" required placeholder="53.4" class="w-full min-h-[40px] px-2.5 py-1.5 rounded-xl border border-teal-200 bg-white">
                    </div>
                    <div>
                        <label class="block font-semibold text-slate-700 mb-1">Grasa (kg)</label>
                        <input type="number" step="0.1" id="comp-grasa-kg" placeholder="16.3" class="w-full min-h-[40px] px-2.5 py-1.5 rounded-xl border border-teal-200 bg-white">
                    </div>
                    <div>
                        <label class="block font-semibold text-slate-700 mb-1">% Grasa (PGC)</label>
                        <input type="number" step="0.1" id="comp-pgc" placeholder="30.4" class="w-full min-h-[40px] px-2.5 py-1.5 rounded-xl border border-teal-200 bg-white">
                    </div>
                    <div>
                        <label class="block font-semibold text-slate-700 mb-1">Músculo MME (kg)</label>
                        <input type="number" step="0.1" id="comp-mme-kg" placeholder="20.2" class="w-full min-h-[40px] px-2.5 py-1.5 rounded-xl border border-teal-200 bg-white">
                    </div>
                    <div>
                        <label class="block font-semibold text-slate-700 mb-1">Masa libre grasa (kg)</label>
                        <input type="number" step="0.1" id="comp-mlg-kg" placeholder="37.1" class="w-full min-h-[40px] px-2.5 py-1.5 rounded-xl border border-teal-200 bg-white">
                    </div>
                    <div>
                        <label class="block font-semibold text-slate-700 mb-1">Agua corporal (L)</label>
                        <input type="number" step="0.1" id="comp-agua-l" placeholder="27.1" class="w-full min-h-[40px] px-2.5 py-1.5 rounded-xl border border-teal-200 bg-white">
                    </div>
                    <div>
                        <label class="block font-semibold text-slate-700 mb-1">Proteína (kg)</label>
                        <input type="number" step="0.1" id="comp-prot-kg" placeholder="7.3" class="w-full min-h-[40px] px-2.5 py-1.5 rounded-xl border border-teal-200 bg-white">
                    </div>
                </div>
                <details class="text-xs">
                    <summary class="cursor-pointer font-semibold text-teal-800">Datos adicionales (cintura, cadera, visceral, presión, TMB)</summary>
                    <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-2">
                        <div>
                            <label class="block font-semibold text-slate-700 mb-1">Grasa visceral</label>
                            <input type="number" step="1" id="comp-visceral" placeholder="6" class="w-full min-h-[40px] px-2.5 py-1.5 rounded-xl border border-teal-200 bg-white">
                        </div>
                        <div>
                            <label class="block font-semibold text-slate-700 mb-1">Cintura (cm)</label>
                            <input type="number" step="0.5" id="comp-cintura" placeholder="68" class="w-full min-h-[40px] px-2.5 py-1.5 rounded-xl border border-teal-200 bg-white">
                        </div>
                        <div>
                            <label class="block font-semibold text-slate-700 mb-1">Cadera (cm)</label>
                            <input type="number" step="0.5" id="comp-cadera" placeholder="92" class="w-full min-h-[40px] px-2.5 py-1.5 rounded-xl border border-teal-200 bg-white">
                        </div>
                        <div>
                            <label class="block font-semibold text-slate-700 mb-1">TMB (kcal)</label>
                            <input type="number" step="1" id="comp-tmb" placeholder="1172" class="w-full min-h-[40px] px-2.5 py-1.5 rounded-xl border border-teal-200 bg-white">
                        </div>
                        <div>
                            <label class="block font-semibold text-slate-700 mb-1">Puntuación InBody</label>
                            <input type="number" step="1" id="comp-punt" placeholder="72" class="w-full min-h-[40px] px-2.5 py-1.5 rounded-xl border border-teal-200 bg-white">
                        </div>
                        <div>
                            <label class="block font-semibold text-slate-700 mb-1">Presión sistólica</label>
                            <input type="number" step="1" id="comp-presion-sist" placeholder="99" class="w-full min-h-[40px] px-2.5 py-1.5 rounded-xl border border-teal-200 bg-white">
                        </div>
                        <div>
                            <label class="block font-semibold text-slate-700 mb-1">Presión diastólica</label>
                            <input type="number" step="1" id="comp-presion-diast" placeholder="57" class="w-full min-h-[40px] px-2.5 py-1.5 rounded-xl border border-teal-200 bg-white">
                        </div>
                        <div>
                            <label class="block font-semibold text-slate-700 mb-1">Fuente</label>
                            <input type="text" id="comp-fuente" value="InBody 120" class="w-full min-h-[40px] px-2.5 py-1.5 rounded-xl border border-teal-200 bg-white">
                        </div>
                    </div>
                </details>
                <button type="submit" class="min-h-[44px] px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold shadow-sm transition">
                    💾 Guardar medición
                </button>
            </form>
        ` : '';

        const histRows = [...history].sort((a, b) => (b.fecha || '').localeCompare(a.fecha || '')).slice(0, 6).map(h => `
            <tr class="border-t border-slate-100">
                <td class="py-1.5 pr-2 font-semibold text-slate-800">${h.fecha}</td>
                <td class="py-1.5 px-2">${h.pesoKg ?? '—'} kg</td>
                <td class="py-1.5 px-2">${h.mmeKg ?? '—'} kg</td>
                <td class="py-1.5 px-2">${h.pgc !== null && h.pgc !== undefined ? h.pgc + '%' : '—'}</td>
                <td class="py-1.5 pl-2">${h.puntuacion ?? '—'}</td>
            </tr>
        `).join('');

        container.innerHTML = `
            <div class="bg-white rounded-3xl p-4 sm:p-5 shadow-sm border border-sage-200/80 space-y-4">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <div>
                        <h3 class="text-sm sm:text-base font-bold text-slate-900">📊 Mi composición corporal</h3>
                        <p class="text-[11px] text-slate-500">
                            ${latest ? `Última medición: ${latest.fecha} (${latest.fuente || 'InBody'}) · Enfoque: fuerza, energía y recomposición.` : 'Agrega tu primer estudio InBody.'}
                        </p>
                    </div>
                    <button type="button" onclick="Perfil.toggleCompositionForm()"
                        class="min-h-[40px] px-3 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 text-xs font-bold transition">
                        ➕ Nueva medición
                    </button>
                </div>

                ${formHtml}

                ${latest ? `
                    <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        <div class="bg-emerald-50/70 border border-emerald-200/70 rounded-2xl p-3">
                            <span class="text-[11px] font-semibold text-emerald-800 block">💪 Músculo (MME)</span>
                            <span class="text-base font-extrabold text-slate-900 block mt-0.5">${latest.mmeKg ?? '—'} kg</span>
                            <span class="text-[11px] text-slate-500">MLG: ${latest.masaLibreGrasaKg ?? '—'} kg</span>
                        </div>
                        <div class="bg-amber-50/70 border border-amber-200/70 rounded-2xl p-3">
                            <span class="text-[11px] font-semibold text-amber-800 block">🌿 Grasa corporal</span>
                            <span class="text-base font-extrabold text-slate-900 block mt-0.5">${latest.pgc !== null && latest.pgc !== undefined ? latest.pgc + '%' : '—'}</span>
                            <span class="text-[11px] text-slate-500">${latest.grasaKg ?? '—'} kg · Visceral ${latest.grasaVisceral ?? '—'}</span>
                        </div>
                        <div class="bg-sky-50/70 border border-sky-200/70 rounded-2xl p-3">
                            <span class="text-[11px] font-semibold text-sky-800 block">💧 Agua / Proteína</span>
                            <span class="text-base font-extrabold text-slate-900 block mt-0.5">${latest.aguaL ?? '—'} L</span>
                            <span class="text-[11px] text-slate-500">Proteína: ${latest.proteinaKg ?? '—'} kg</span>
                        </div>
                        <div class="bg-sage-50/80 border border-sage-200/70 rounded-2xl p-3">
                            <span class="text-[11px] font-semibold text-sage-800 block">⭐ Puntuación / TMB</span>
                            <span class="text-base font-extrabold text-slate-900 block mt-0.5">${latest.puntuacion ? latest.puntuacion + '/100' : '—'}</span>
                            <span class="text-[11px] text-slate-500">TMB: ${latest.tmbKcal ?? '—'} kcal</span>
                        </div>
                    </div>

                    ${(metaMlgKg && metaGrasaKg) ? `
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50/80 border border-slate-200/70 rounded-2xl p-3.5 text-xs">
                            <div class="space-y-1.5">
                                <div class="flex justify-between font-semibold text-slate-800">
                                    <span>🏋️ Meta masa magra (+${objMuscDelta} kg)</span>
                                    <span class="text-emerald-700">${latest.masaLibreGrasaKg ?? '—'} → ${metaMlgKg} kg</span>
                                </div>
                                <div class="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                                    <div class="bg-emerald-600 h-2 rounded-full transition-all" style="width:${progresoMusc}%"></div>
                                </div>
                                <p class="text-[11px] text-slate-500">Foco: tronco y piernas con ejercicios de fuerza y proteína diaria.</p>
                            </div>
                            <div class="space-y-1.5">
                                <div class="flex justify-between font-semibold text-slate-800">
                                    <span>🌿 Meta grasa (${objGrasaDelta} kg · PGC ≈ 23%)</span>
                                    <span class="text-teal-700">${latest.grasaKg ?? '—'} → ${metaGrasaKg} kg</span>
                                </div>
                                <div class="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                                    <div class="bg-teal-600 h-2 rounded-full transition-all" style="width:${progresoGrasa}%"></div>
                                </div>
                                <p class="text-[11px] text-slate-500">Sin prisa: el objetivo es ganar fuerza y energía, no restringir de más.</p>
                            </div>
                        </div>
                    ` : ''}

                    ${history.length > 0 ? `
                        <details class="text-xs bg-slate-50/70 border border-slate-200/70 rounded-2xl p-3">
                            <summary class="cursor-pointer font-bold text-slate-800">📈 Historial de mediciones (${history.length})</summary>
                            <div class="overflow-x-auto mt-2">
                                <table class="w-full text-left text-[11px] text-slate-700">
                                    <thead>
                                        <tr class="text-slate-500">
                                            <th class="py-1 pr-2">Fecha</th>
                                            <th class="py-1 px-2">Peso</th>
                                            <th class="py-1 px-2">MME</th>
                                            <th class="py-1 px-2">PGC</th>
                                            <th class="py-1 pl-2">Score</th>
                                        </tr>
                                    </thead>
                                    <tbody>${histRows}</tbody>
                                </table>
                            </div>
                        </details>
                    ` : ''}
                ` : ''}
            </div>
        `;
    },

    renderForm() {
        const container = document.getElementById('perfil-form-container');
        if (!container) return;
        if (!this.draft) this.loadDraft();
        const d = this.draft;
        const saved = this.get();
        const history = this.getWeightHistory();
        const mc = d.metasClinicas || {};
        const de = d.dietaEstricta || {};
        const alergias = Array.isArray(d.alergias) ? d.alergias : [];
        const aguaVasosPreview = mc.aguaMl && Number(mc.aguaMl) >= 1000 ? Math.ceil(Number(mc.aguaMl) / 250) : null;

        const chipCls = (active) => active
            ? 'bg-sage-600 text-white border-sage-600 shadow-sm font-bold'
            : 'bg-sage-50/80 text-slate-700 border-sage-200 hover:bg-sage-100 font-medium';

        const presetBanner = d.consultaAplicada !== 'consulta_2026_12' ? `
            <div class="bg-gradient-to-r from-teal-50 to-emerald-50 border border-teal-200/90 rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div class="text-xs text-teal-950">
                    <p class="font-bold">📋 ¿Quieres cargar tu consulta del 20–21 dic 2026?</p>
                    <p class="text-teal-800 mt-0.5">Carga en un toque tus datos (1,300 kcal, 1.59 L agua, gastritis + SOP, alergia a Metoclopramida, InBody y receta médica).</p>
                </div>
                <button type="button" onclick="Perfil.applyConsultaPreset()"
                    class="shrink-0 min-h-[44px] px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold shadow-sm transition">
                    📋 Cargar datos de mi consulta
                </button>
            </div>
        ` : `
            <div class="bg-emerald-50/70 border border-emerald-200 rounded-2xl px-3.5 py-2.5 text-xs text-emerald-900 flex flex-wrap items-center justify-between gap-2">
                <span>✅ Consulta del 20–21 dic 2026 cargada. Puedes editar cualquier campo cuando cambien tus indicaciones.</span>
                <button type="button" onclick="Perfil.applyConsultaPreset()" class="text-[11px] font-bold text-emerald-800 underline">Volver a cargar</button>
            </div>
        `;

        container.innerHTML = `
            <div class="space-y-4">
                ${presetBanner}

                <!-- Datos básicos -->
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                        <label for="perfil-input-nombre" class="block text-xs font-semibold text-slate-700 mb-1">Nombre</label>
                        <input type="text" id="perfil-input-nombre" value="${(d.nombre || 'Carito').replace(/"/g, '&quot;')}"
                            oninput="Perfil.draft.nombre = this.value"
                            class="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-sage-200 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sage-500">
                    </div>
                    <div>
                        <span class="block text-xs font-semibold text-slate-700 mb-1">Sexo biológico (para fórmulas)</span>
                        <div class="grid grid-cols-2 gap-2">
                            <button type="button" onclick="Perfil.syncNumericInputsToDraft(); Perfil.setDraftField('sexo','mujer')"
                                class="min-h-[44px] px-3 py-2 rounded-xl border text-xs transition ${chipCls(d.sexo !== 'hombre')}">
                                👩 Mujer
                            </button>
                            <button type="button" onclick="Perfil.syncNumericInputsToDraft(); Perfil.setDraftField('sexo','hombre')"
                                class="min-h-[44px] px-3 py-2 rounded-xl border text-xs transition ${chipCls(d.sexo === 'hombre')}">
                                👨 Hombre
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Edad, altura y peso -->
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div>
                        <label for="perfil-input-edad" class="block text-xs font-semibold text-slate-700 mb-1">Edad (años) *</label>
                        <input type="number" id="perfil-input-edad" inputmode="numeric" min="1" max="115" placeholder="Ej. 24"
                            value="${d.edad !== '' && d.edad !== null ? d.edad : ''}"
                            oninput="Perfil.draft.edad = this.value"
                            class="w-full min-h-[44px] px-3 py-2 rounded-xl border border-sage-200 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sage-500">
                    </div>
                    <div>
                        <label for="perfil-input-altura" class="block text-xs font-semibold text-slate-700 mb-1">Altura (cm) *</label>
                        <input type="number" id="perfil-input-altura" inputmode="decimal" min="120" max="220" step="0.5" placeholder="Ej. 159"
                            value="${d.alturaCm !== '' && d.alturaCm !== null ? d.alturaCm : ''}"
                            oninput="Perfil.draft.alturaCm = this.value"
                            class="w-full min-h-[44px] px-3 py-2 rounded-xl border border-sage-200 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sage-500">
                    </div>
                    <div class="col-span-2 sm:col-span-2">
                        <label for="perfil-input-peso" class="block text-xs font-semibold text-slate-700 mb-1">Peso actual (kg) *</label>
                        <div class="flex items-center gap-1.5">
                            <button type="button" onclick="Perfil.stepWeight(-0.1)" aria-label="Restar 0.1 kg"
                                class="w-11 h-11 shrink-0 rounded-xl bg-sage-50 hover:bg-sage-100 border border-sage-200 text-sage-800 font-bold text-sm">−0.1</button>
                            <input type="number" id="perfil-input-peso" inputmode="decimal" min="30" max="250" step="0.1" placeholder="Ej. 53.4"
                                value="${d.pesoKg !== '' && d.pesoKg !== null ? d.pesoKg : ''}"
                                oninput="Perfil.draft.pesoKg = this.value"
                                class="w-full min-h-[44px] px-3 py-2 rounded-xl border border-sage-200 bg-white text-sm text-center font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-sage-500">
                            <button type="button" onclick="Perfil.stepWeight(0.1)" aria-label="Sumar 0.1 kg"
                                class="w-11 h-11 shrink-0 rounded-xl bg-sage-50 hover:bg-sage-100 border border-sage-200 text-sage-800 font-bold text-sm">+0.1</button>
                        </div>
                    </div>
                </div>

                <!-- Peso habitual -->
                <div>
                    <label for="perfil-input-peso-habitual" class="block text-xs font-semibold text-slate-700 mb-1">
                        Peso habitual antes de la colitis (kg, opcional)
                    </label>
                    <input type="number" id="perfil-input-peso-habitual" inputmode="decimal" min="30" max="250" step="0.1"
                        placeholder="Nos ayuda a detectar si bajaste de peso sin querer"
                        value="${d.pesoHabitualKg !== '' && d.pesoHabitualKg !== null ? d.pesoHabitualKg : ''}"
                        oninput="Perfil.draft.pesoHabitualKg = this.value"
                        class="w-full sm:max-w-xs min-h-[44px] px-3.5 py-2 rounded-xl border border-sage-200 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sage-500">
                </div>

                <!-- Fase del colon -->
                <div>
                    <span class="block text-xs font-semibold text-slate-700 mb-1.5">¿Cómo está tu colon estas semanas? *</span>
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        ${this.OPCIONES_FASE.map(f => `
                            <button type="button" onclick="Perfil.syncNumericInputsToDraft(); Perfil.setDraftField('fase','${f.key}')"
                                class="min-h-[44px] px-3 py-2 rounded-xl border text-left transition ${chipCls(d.fase === f.key)}">
                                <span class="block text-xs">${f.label}</span>
                                <span class="block text-[11px] opacity-80 font-normal">${f.desc}</span>
                            </button>
                        `).join('')}
                    </div>
                </div>

                <!-- Actividad física -->
                <div>
                    <span class="block text-xs font-semibold text-slate-700 mb-1.5">Nivel de actividad física</span>
                    <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        ${this.OPCIONES_ACTIVIDAD.map(a => `
                            <button type="button" onclick="Perfil.syncNumericInputsToDraft(); Perfil.setDraftField('actividad','${a.key}')"
                                class="min-h-[44px] px-3 py-2 rounded-xl border text-left transition ${chipCls(d.actividad === a.key)}">
                                <span class="block text-xs">${a.label}</span>
                                <span class="block text-[11px] opacity-80 font-normal leading-tight">${a.desc}</span>
                            </button>
                        `).join('')}
                    </div>
                </div>

                <!-- Objetivo -->
                <div>
                    <span class="block text-xs font-semibold text-slate-700 mb-1.5">Objetivo actual</span>
                    <div class="flex flex-wrap gap-2">
                        ${this.OPCIONES_OBJETIVO.map(o => `
                            <button type="button" onclick="Perfil.syncNumericInputsToDraft(); Perfil.setDraftField('objetivo','${o.key}')"
                                class="min-h-[44px] px-3.5 py-2 rounded-xl border text-xs transition ${chipCls(d.objetivo === o.key)}">
                                ${o.label}
                            </button>
                        `).join('')}
                    </div>
                    ${d.objetivo === 'bajar_suave' && d.fase !== 'remision'
                        ? '<p class="text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-xl px-3 py-1.5 mt-2">Mientras estás en brote o recuperación no restringimos calorías; priorizamos sanar tu colon primero.</p>'
                        : ''}
                </div>

                <!-- Condiciones especiales -->
                <div>
                    <span class="block text-xs font-semibold text-slate-700 mb-1.5">Condiciones a considerar</span>
                    <div class="flex flex-wrap gap-2">
                        ${this.OPCIONES_CONDICIONES.map(c => {
                            const active = (d.condiciones || []).includes(c.key);
                            return `
                                <button type="button" onclick="Perfil.syncNumericInputsToDraft(); Perfil.toggleDraftArray('condiciones','${c.key}')"
                                    class="min-h-[40px] px-3 py-1.5 rounded-full border text-xs transition ${active
                                    ? 'bg-teal-700 text-white border-teal-700 font-semibold'
                                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'}">
                                    ${active ? '✓ ' : ''}${c.label}
                                </button>
                            `;
                        }).join('')}
                    </div>
                </div>

                <!-- Alergias -->
                <div class="bg-rose-50/80 border border-rose-200 rounded-2xl p-3.5 space-y-2.5">
                    <span class="block text-xs font-bold text-rose-900">⚠️ Alergias registradas (medicamentos o alimentos)</span>
                    <div class="flex flex-wrap gap-1.5">
                        ${alergias.length > 0 ? alergias.map((a, idx) => `
                            <span class="inline-flex items-center gap-1.5 bg-white border border-rose-300 text-rose-900 text-xs font-bold px-3 py-1.5 rounded-full">
                                ⚠️ ${a.sustancia}
                                <button type="button" onclick="Perfil.removeAlergia(${idx})" aria-label="Quitar alergia ${a.sustancia}"
                                    class="text-rose-600 hover:text-rose-900 font-bold ml-1">✕</button>
                            </span>
                        `).join('') : '<span class="text-xs text-rose-700/80">Ninguna alergia registrada todavía.</span>'}
                    </div>
                    <div class="flex gap-2">
                        <input type="text" id="perfil-input-nueva-alergia" placeholder="Ej. Metoclopramida"
                            class="flex-1 min-h-[40px] px-3 py-1.5 rounded-xl border border-rose-200 bg-white text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-400">
                        <button type="button" onclick="Perfil.addAlergia()"
                            class="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition">
                            + Agregar
                        </button>
                    </div>
                </div>

                <!-- Plan indicado por nutrióloga / médico -->
                <div class="bg-teal-50/70 border border-teal-200/80 rounded-2xl p-3.5 space-y-3">
                    <div class="flex items-center justify-between gap-2">
                        <div>
                            <span class="block text-xs font-bold text-teal-950">🩺 Plan indicado por mi nutrióloga / médico</span>
                            <span class="text-[11px] text-teal-800">Usa estas metas como objetivo principal (conservando el cálculo como referencia).</span>
                        </div>
                        <button type="button" role="switch" aria-checked="${Boolean(mc.activa)}"
                            aria-label="Usar metas indicadas por mi nutrióloga o médico"
                            onclick="Perfil.syncNumericInputsToDraft(); Perfil.setDraftNested('metasClinicas','activa',${!mc.activa})"
                            class="relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${mc.activa ? 'bg-teal-600' : 'bg-slate-300'}">
                            <span class="pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${mc.activa ? 'translate-x-5' : 'translate-x-0'}"></span>
                        </button>
                    </div>
                    <div class="${mc.activa ? '' : 'opacity-60'} grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                        <div>
                            <label for="perfil-meta-kcal" class="block font-semibold text-slate-700 mb-1">Energía (kcal/día)</label>
                            <input type="number" id="perfil-meta-kcal" min="1000" max="4000" step="10" placeholder="Ej. 1300"
                                value="${mc.kcal !== '' && mc.kcal !== null && mc.kcal !== undefined ? mc.kcal : ''}"
                                class="w-full min-h-[42px] px-3 py-1.5 rounded-xl border border-teal-200 bg-white">
                        </div>
                        <div>
                            <label for="perfil-meta-agua" class="block font-semibold text-slate-700 mb-1">Agua (ml/día)${aguaVasosPreview ? ` · ≈ ${aguaVasosPreview} vasos` : ''}</label>
                            <input type="number" id="perfil-meta-agua" min="1000" max="4000" step="10" placeholder="Ej. 1590"
                                value="${mc.aguaMl !== '' && mc.aguaMl !== null && mc.aguaMl !== undefined ? mc.aguaMl : ''}"
                                class="w-full min-h-[42px] px-3 py-1.5 rounded-xl border border-teal-200 bg-white">
                        </div>
                        <div>
                            <label for="perfil-meta-prot" class="block font-semibold text-slate-700 mb-1">Proteína (g, opcional)</label>
                            <input type="number" id="perfil-meta-prot" min="30" max="200" step="1" placeholder="Automático"
                                value="${mc.proteinaG !== '' && mc.proteinaG !== null && mc.proteinaG !== undefined ? mc.proteinaG : ''}"
                                class="w-full min-h-[42px] px-3 py-1.5 rounded-xl border border-teal-200 bg-white">
                        </div>
                        <div class="sm:col-span-2">
                            <label for="perfil-meta-fuente" class="block font-semibold text-slate-700 mb-1">Fuente</label>
                            <input type="text" id="perfil-meta-fuente" placeholder="Ej. Nutrióloga · Salud Digna"
                                value="${(mc.fuente || '').replace(/"/g, '&quot;')}"
                                class="w-full min-h-[42px] px-3 py-1.5 rounded-xl border border-teal-200 bg-white">
                        </div>
                        <div>
                            <label for="perfil-meta-fecha" class="block font-semibold text-slate-700 mb-1">Fecha consulta</label>
                            <input type="date" id="perfil-meta-fecha" value="${mc.fecha || ''}"
                                class="w-full min-h-[42px] px-3 py-1.5 rounded-xl border border-teal-200 bg-white">
                        </div>
                    </div>
                </div>

                <!-- Dieta estricta (gastritis) -->
                <div class="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-3.5 space-y-2.5">
                    <div class="flex items-center justify-between gap-2">
                        <div>
                            <span class="block text-xs font-bold text-amber-950">🔥 Dieta estricta (gastritis aguda)</span>
                            <span class="text-[11px] text-amber-800">Pausa limón, jitomate, res, lentejas y otros irritantes en tu menú.</span>
                        </div>
                        <button type="button" role="switch" aria-checked="${Boolean(de.activa)}"
                            aria-label="Activar o desactivar dieta estricta por gastritis"
                            onclick="Perfil.syncNumericInputsToDraft(); Perfil.setDraftNested('dietaEstricta','activa',${!de.activa})"
                            class="relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${de.activa ? 'bg-rose-500' : 'bg-slate-300'}">
                            <span class="pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${de.activa ? 'translate-x-5' : 'translate-x-0'}"></span>
                        </button>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                        <div>
                            <label for="perfil-estricta-revisar" class="block font-semibold text-slate-700 mb-1">Revisar con el médico el</label>
                            <input type="date" id="perfil-estricta-revisar" value="${de.revisarEl || ''}"
                                class="w-full min-h-[40px] px-3 py-1.5 rounded-xl border border-amber-200 bg-white">
                        </div>
                        <div>
                            <label for="perfil-estricta-motivo" class="block font-semibold text-slate-700 mb-1">Motivo</label>
                            <input type="text" id="perfil-estricta-motivo" placeholder="Ej. Gastritis aguda"
                                value="${(de.motivo || '').replace(/"/g, '&quot;')}"
                                class="w-full min-h-[40px] px-3 py-1.5 rounded-xl border border-amber-200 bg-white">
                        </div>
                    </div>
                </div>

                <!-- Enlace a Mi Tratamiento + medicamentos crónicos IBD -->
                <div class="space-y-2">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <span class="text-xs font-semibold text-slate-700">Tratamiento médico</span>
                        <button type="button" onclick="Perfil.goToTratamiento()"
                            class="min-h-[36px] px-3 py-1 rounded-xl bg-violet-50 hover:bg-violet-100 text-violet-800 border border-violet-200 text-xs font-bold transition">
                            💊 Ver Mi Tratamiento
                        </button>
                    </div>
                    <span class="block text-[11px] text-slate-500">Medicamentos de uso crónico que afectan micronutrientes (opcional):</span>
                    <div class="flex flex-wrap gap-2">
                        ${this.OPCIONES_MEDICAMENTOS.map(m => {
                            const active = (d.medicamentos || []).includes(m.key);
                            return `
                                <button type="button" onclick="Perfil.syncNumericInputsToDraft(); Perfil.toggleDraftArray('medicamentos','${m.key}')"
                                    class="min-h-[40px] px-3 py-1.5 rounded-full border text-xs transition ${active
                                    ? 'bg-emerald-700 text-white border-emerald-700 font-semibold'
                                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'}">
                                    ${active ? '✓ ' : ''}${m.label}
                                </button>
                            `;
                        }).join('')}
                    </div>
                </div>

                <!-- Privacidad y botones -->
                <p class="text-xs text-slate-500 bg-slate-50 border border-slate-200/70 rounded-xl px-3 py-2">
                    🔒 <strong>Privacidad:</strong> Tus datos se guardan solo en este dispositivo.
                    ${history.length > 0 ? `Tienes ${history.length} registro(s) de peso guardados.` : ''}
                </p>

                <div class="flex flex-wrap items-center gap-2.5 pt-1">
                    <button type="button" onclick="Perfil.saveFromForm()"
                        class="flex-1 min-h-[44px] py-3 px-4 rounded-xl bg-sage-600 hover:bg-sage-700 text-white font-bold text-xs sm:text-sm shadow-sm transition">
                        💾 Guardar mi perfil y calcular metas
                    </button>
                    ${saved ? `
                        <button type="button" onclick="Perfil.clearProfile()"
                            class="min-h-[44px] py-3 px-4 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-semibold text-xs transition">
                            🗑️ Borrar mi perfil
                        </button>
                    ` : ''}
                </div>
            </div>
        `;
    }
};

window.Perfil = Perfil;
