/**
 * Plan de Carito — Módulo de Perfil de Salud e Historial de Peso (perfil.js)
 * Gestiona el perfil local de Carito en localStorage, el registro semanal de peso
 * y el formulario interactivo ubicado en la pestaña de Horarios / Ajustes.
 */

const Perfil = {
    STORAGE_KEY: 'perfil_salud',
    WEIGHT_HISTORY_KEY: 'perfil_peso_historial',

    OPCIONES_ACTIVIDAD: [
        { key: 'sedentario', label: 'Sedentaria', desc: 'Poco movimiento o reposo' },
        { key: 'ligero', label: 'Ligera', desc: 'Caminatas suaves 1–3 días/sem' },
        { key: 'moderado', label: 'Moderada', desc: 'Ejercicio suave 3–5 días/sem' },
        { key: 'activo', label: 'Activa', desc: 'Ejercicio intenso 6–7 días/sem' }
    ],

    OPCIONES_FASE: [
        { key: 'brote', label: '🩹 Brote activo', desc: 'Síntomas frecuentes hoy' },
        { key: 'recuperacion', label: '🌱 En recuperación', desc: 'Transición a dieta regular' },
        { key: 'remision', label: '✨ En remisión', desc: 'Sin síntomas · dieta regular' }
    ],

    OPCIONES_OBJETIVO: [
        { key: 'mantener', label: '⚖️ Mantener peso' },
        { key: 'recuperar_peso', label: '💪 Recuperar peso' },
        { key: 'bajar_suave', label: '🌿 Bajar suave' }
    ],

    OPCIONES_CONDICIONES: [
        { key: 'embarazo', label: 'Embarazo' },
        { key: 'lactancia', label: 'Lactancia' },
        { key: 'renal', label: 'Enfermedad renal' },
        { key: 'cardiaca', label: 'Enfermedad cardiaca' },
        { key: 'diabetes', label: 'Diabetes' },
        { key: 'hipertension', label: 'Hipertensión' }
    ],

    OPCIONES_MEDICAMENTOS: [
        { key: 'ninguno', label: 'Ninguno / Tratamiento concluido' },
        { key: 'mesalazina', label: 'Mesalazina' },
        { key: 'sulfasalazina', label: 'Sulfasalazina' },
        { key: 'metotrexato', label: 'Metotrexato' },
        { key: 'corticoides', label: 'Corticoides' }
    ],

    // Estado temporal del formulario antes de guardar
    draft: null,

    init() {
        this.loadDraft();
        this.renderForm();
    },

    getDefaultProfile() {
        return {
            version: 1,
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
            actualizado: null
        };
    },

    get() {
        return Storage.get(this.STORAGE_KEY, null);
    },

    hasProfile() {
        const p = this.get();
        return Boolean(p && p.pesoKg && p.alturaCm && (p.edad || p.fechaNacimiento));
    },

    getWeightHistory() {
        return Storage.get(this.WEIGHT_HISTORY_KEY, []);
    },

    getCalculo() {
        const p = this.get();
        if (!p || !window.Requerimientos) return null;
        return Requerimientos.calcular(p, this.getWeightHistory());
    },

    loadDraft() {
        const saved = this.get();
        this.draft = saved ? JSON.parse(JSON.stringify(saved)) : this.getDefaultProfile();
        if (!Array.isArray(this.draft.condiciones)) this.draft.condiciones = [];
        if (!Array.isArray(this.draft.medicamentos) || this.draft.medicamentos.length === 0) {
            this.draft.medicamentos = ['ninguno'];
        }
    },

    setDraftField(field, value) {
        if (!this.draft) this.loadDraft();
        this.draft[field] = value;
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

    syncNumericInputsToDraft() {
        if (!this.draft) this.loadDraft();
        const readVal = (id) => {
            const el = document.getElementById(id);
            return el ? el.value.trim() : '';
        };
        const nombre = readVal('perfil-input-nombre');
        const edad = readVal('perfil-input-edad');
        const altura = readVal('perfil-input-altura');
        const peso = readVal('perfil-input-peso');
        const pesoHab = readVal('perfil-input-peso-habitual');

        if (document.getElementById('perfil-input-nombre')) this.draft.nombre = nombre || 'Carito';
        if (document.getElementById('perfil-input-edad')) this.draft.edad = edad === '' ? '' : Number(edad);
        if (document.getElementById('perfil-input-altura')) this.draft.alturaCm = altura === '' ? '' : Number(altura);
        if (document.getElementById('perfil-input-peso')) this.draft.pesoKg = peso === '' ? '' : Number(peso);
        if (document.getElementById('perfil-input-peso-habitual')) this.draft.pesoHabitualKg = pesoHab === '' ? '' : Number(pesoHab);
    },

    stepWeight(delta) {
        const input = document.getElementById('perfil-input-peso');
        if (!input) return;
        const current = parseFloat(input.value) || 60;
        const next = Math.max(30, Math.min(250, Math.round((current + delta) * 10) / 10));
        input.value = next.toFixed(1);
        if (this.draft) this.draft.pesoKg = next;
    },

    recordWeightEntry(kg) {
        const val = Math.round(Number(kg) * 10) / 10;
        if (!val || val < 30 || val > 250) return false;

        const today = Storage.getTodayKey();
        const history = this.getWeightHistory().filter(h => h && h.fecha !== today);
        history.push({ fecha: today, kg: val });
        history.sort((a, b) => a.fecha.localeCompare(b.fecha));
        Storage.set(this.WEIGHT_HISTORY_KEY, history);

        const saved = this.get();
        if (saved) {
            saved.pesoKg = val;
            saved.actualizado = new Date().toISOString();
            Storage.set(this.STORAGE_KEY, saved);
            this.loadDraft();
        }
        return true;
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

        const profileToSave = {
            version: 1,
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
        if (!confirm('¿Seguro que deseas borrar tu perfil y tu historial de peso de este dispositivo?')) return;
        Storage.remove(this.STORAGE_KEY);
        Storage.remove(this.WEIGHT_HISTORY_KEY);
        this.loadDraft();
        this.renderForm();
        this.notifyDependentModules();
        App.showToast('Perfil eliminado de este dispositivo', '🗑️');
    },

    notifyDependentModules() {
        if (window.Recomendaciones) Recomendaciones.render();
        if (window.PlanComidas) PlanComidas.renderDailyMeals();
        if (window.Hidratacion) Hidratacion.render();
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

    renderForm() {
        const container = document.getElementById('perfil-form-container');
        if (!container) return;
        if (!this.draft) this.loadDraft();
        const d = this.draft;
        const saved = this.get();
        const history = this.getWeightHistory();

        const chipCls = (active) => active
            ? 'bg-sage-600 text-white border-sage-600 shadow-sm font-bold'
            : 'bg-sage-50/80 text-slate-700 border-sage-200 hover:bg-sage-100 font-medium';

        container.innerHTML = `
            <div class="space-y-4">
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
                        <input type="number" id="perfil-input-edad" inputmode="numeric" min="1" max="115" placeholder="Ej. 30"
                            value="${d.edad !== '' && d.edad !== null ? d.edad : ''}"
                            oninput="Perfil.draft.edad = this.value"
                            class="w-full min-h-[44px] px-3 py-2 rounded-xl border border-sage-200 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sage-500">
                    </div>
                    <div>
                        <label for="perfil-input-altura" class="block text-xs font-semibold text-slate-700 mb-1">Altura (cm) *</label>
                        <input type="number" id="perfil-input-altura" inputmode="decimal" min="120" max="220" step="0.5" placeholder="Ej. 160"
                            value="${d.alturaCm !== '' && d.alturaCm !== null ? d.alturaCm : ''}"
                            oninput="Perfil.draft.alturaCm = this.value"
                            class="w-full min-h-[44px] px-3 py-2 rounded-xl border border-sage-200 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sage-500">
                    </div>
                    <div class="col-span-2 sm:col-span-2">
                        <label for="perfil-input-peso" class="block text-xs font-semibold text-slate-700 mb-1">Peso actual (kg) *</label>
                        <div class="flex items-center gap-1.5">
                            <button type="button" onclick="Perfil.stepWeight(-0.1)" aria-label="Restar 0.1 kg"
                                class="w-11 h-11 shrink-0 rounded-xl bg-sage-50 hover:bg-sage-100 border border-sage-200 text-sage-800 font-bold text-sm">−0.1</button>
                            <input type="number" id="perfil-input-peso" inputmode="decimal" min="30" max="250" step="0.1" placeholder="Ej. 60.0"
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
                    <span class="block text-xs font-semibold text-slate-700 mb-1.5">Condiciones a considerar (opcional)</span>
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

                <!-- Medicamentos -->
                <div>
                    <span class="block text-xs font-semibold text-slate-700 mb-1.5">Medicamentos actuales (si ya concluiste tu tratamiento, deja "Ninguno / Tratamiento concluido")</span>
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
