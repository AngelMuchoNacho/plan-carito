/**
 * Plan de Carito — Módulo de Diario de Síntomas (diario.js)
 * Permite registrar check-in matutino, tolerancia por comida, notas libres y exportar resumen para el médico.
 */

const Diario = {
    // Clave de almacenamiento
    STORAGE_KEY: 'dieta_blanda_diario_v1',

    // Opciones predefinidas para selección ultra rápida
    SINTOMAS_MANANA: [
        'Ninguno ✨', 'Inflamación / gases', 'Cólico leve', 'Dolor intenso', 'Náuseas', 'Acidez / ardor', 'Poca energía'
    ],

    CALIDAD_SUENO: [
        'Bien y de corrido 😴',
        'Me desperté por malestar 🥱',
        'Dormí poco o inquieta 😣'
    ],

    MOMENTOS_COMIDA: [
        'Desayuno', 'Colación 1', 'Comida', 'Colación 2', 'Cena'
    ],

    SINTOMAS_COMIDA: [
        'Ninguno ✨', 'Pesadez', 'Inflamación', 'Cólico', 'Urgencia de ir al baño', 'Reflujo', 'Ardor en el estómago'
    ],

    TIPOS_ACTIVIDAD: [
        { key: 'fuerza', label: '🏋️ Fuerza / resistencia' },
        { key: 'caminata', label: '🚶‍♀️ Caminata' },
        { key: 'yoga', label: '🧘‍♀️ Estiramiento / yoga' },
        { key: 'descanso', label: '🛌 Descanso por malestar' }
    ],

    MINUTOS_ACTIVIDAD: [10, 20, 30, 45, 60],

    ESFUERZO_ACTIVIDAD: ['Suave', 'Moderado'],

    // Estado del formulario actual
    morningForm: {
        score: 1,
        symptoms: ['Ninguno ✨'],
        sleep: 'Bien y de corrido 😴'
    },

    mealForm: {
        slot: 'Desayuno',
        score: 1,
        symptoms: ['Ninguno ✨'],
        foodDetail: '',
        mealId: null
    },

    activityForm: {
        tipo: 'fuerza',
        minutos: 30,
        esfuerzo: 'Moderado'
    },

    init() {
        this.renderMorningForm();
        this.renderMealForm();
        this.renderActivityForm();
        this.renderHistory();
    },

    /**
     * Carga todos los registros guardados
     */
    getEntries() {
        return Storage.get(this.STORAGE_KEY, []);
    },

    /**
     * Guarda la lista de registros
     */
    saveEntries(entries) {
        Storage.set(this.STORAGE_KEY, entries);
        this.renderHistory();
        if (window.Recomendaciones) Recomendaciones.render();
        if (window.Hidratacion) Hidratacion.render();
    },

    // ==========================================
    // BLOQUE 1: CHECK-IN MATUTINO
    // ==========================================

    renderMorningForm() {
        const scoreContainer = document.getElementById('morning-score-selector');
        const symptomsContainer = document.getElementById('morning-symptoms-chips');
        const sleepContainer = document.getElementById('morning-sleep-options');

        if (!scoreContainer || !symptomsContainer || !sleepContainer) return;

        // Escala 1 al 5
        const labels = ['1 (Excelente)', '2 (Leve molestia)', '3 (Regular)', '4 (Molesto)', '5 (Fuerte dolor)'];
        scoreContainer.innerHTML = [1, 2, 3, 4, 5].map(val => `
            <button type="button" onclick="Diario.setMorningScore(${val})"
                class="flex-1 min-h-[44px] py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${this.morningForm.score === val
                ? 'bg-sage-600 text-white shadow-md scale-105'
                : 'bg-sage-50 text-slate-700 hover:bg-sage-100 border border-sage-200/70'}">
                ${val}
            </button>
        `).join('');

        const scoreDesc = document.getElementById('morning-score-desc');
        if (scoreDesc) scoreDesc.textContent = labels[this.morningForm.score - 1];

        // Chips de síntomas
        symptomsContainer.innerHTML = this.SINTOMAS_MANANA.map(s => {
            const isSelected = this.morningForm.symptoms.includes(s);
            return `
                <button type="button" onclick="Diario.toggleMorningSymptom('${s}')"
                    class="px-3.5 py-2 min-h-[38px] rounded-full text-xs font-medium transition-all ${isSelected
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}">
                    ${s}
                </button>
            `;
        }).join('');

        // Calidad de sueño
        sleepContainer.innerHTML = this.CALIDAD_SUENO.map(sq => {
            const isSelected = this.morningForm.sleep === sq;
            return `
                <button type="button" onclick="Diario.setSleepQuality('${sq}')"
                    class="w-full text-left px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all flex items-center justify-between ${isSelected
                    ? 'bg-sage-100 text-sage-900 border border-sage-300 font-semibold'
                    : 'bg-white hover:bg-sage-50 text-slate-700 border border-slate-200'}">
                    <span>${sq}</span>
                    ${isSelected ? '<span>✓</span>' : ''}
                </button>
            `;
        }).join('');
    },

    setMorningScore(val) {
        this.morningForm.score = val;
        this.renderMorningForm();
    },

    toggleMorningSymptom(symptom) {
        if (symptom.startsWith('Ninguno')) {
            this.morningForm.symptoms = [symptom];
        } else {
            this.morningForm.symptoms = this.morningForm.symptoms.filter(s => !s.startsWith('Ninguno'));
            if (this.morningForm.symptoms.includes(symptom)) {
                this.morningForm.symptoms = this.morningForm.symptoms.filter(s => s !== symptom);
                if (this.morningForm.symptoms.length === 0) {
                    this.morningForm.symptoms = ['Ninguno ✨'];
                }
            } else {
                this.morningForm.symptoms.push(symptom);
            }
        }
        this.renderMorningForm();
    },

    setSleepQuality(sleep) {
        this.morningForm.sleep = sleep;
        this.renderMorningForm();
    },

    saveMorningCheckIn() {
        const entries = this.getEntries();
        const newEntry = {
            id: 'morn_' + Date.now(),
            type: 'morning',
            timestamp: new Date().toISOString(),
            dateKey: Storage.getTodayKey(),
            score: this.morningForm.score,
            symptoms: [...this.morningForm.symptoms],
            sleep: this.morningForm.sleep
        };

        entries.unshift(newEntry);
        this.saveEntries(entries);

        // Reset
        this.morningForm = {
            score: 1,
            symptoms: ['Ninguno ✨'],
            sleep: 'Bien y de corrido 😴'
        };
        this.renderMorningForm();

        App.showToast('Check-in de la mañana registrado', '☀️');
    },

    // ==========================================
    // BLOQUE 2: REGISTRO DE COMIDAS Y TOLERANCIA
    // ==========================================

    renderMealForm() {
        const slotContainer = document.getElementById('meal-slot-chips');
        const scoreContainer = document.getElementById('meal-score-selector');
        const symptomsContainer = document.getElementById('meal-symptoms-chips');

        if (!slotContainer || !scoreContainer || !symptomsContainer) return;

        // Momento del día
        slotContainer.innerHTML = this.MOMENTOS_COMIDA.map(m => {
            const isSelected = this.mealForm.slot === m;
            return `
                <button type="button" onclick="Diario.setMealSlot('${m}')"
                    class="px-3.5 py-2 min-h-[38px] rounded-full text-xs font-semibold transition-all ${isSelected
                    ? 'bg-teal-700 text-white shadow-sm'
                    : 'bg-teal-50 text-teal-800 hover:bg-teal-100'}">
                    ${m}
                </button>
            `;
        }).join('');

        // Escala de tolerancia (1 al 5)
        const labels = ['1 (Excelente, cero pesadez)', '2 (Muy bien)', '3 (Ligera inflamación)', '4 (Pesado / cayó regular)', '5 (Me cayó mal / inflamó)'];
        scoreContainer.innerHTML = [1, 2, 3, 4, 5].map(val => `
            <button type="button" onclick="Diario.setMealScore(${val})"
                class="flex-1 min-h-[44px] py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${this.mealForm.score === val
                ? 'bg-teal-700 text-white shadow-md scale-105'
                : 'bg-teal-50 text-slate-700 hover:bg-teal-100 border border-teal-200/70'}">
                ${val}
            </button>
        `).join('');

        const scoreDesc = document.getElementById('meal-score-desc');
        if (scoreDesc) scoreDesc.textContent = labels[this.mealForm.score - 1];

        // Chips de síntomas
        symptomsContainer.innerHTML = this.SINTOMAS_COMIDA.map(s => {
            const isSelected = this.mealForm.symptoms.includes(s);
            return `
                <button type="button" onclick="Diario.toggleMealSymptom('${s}')"
                    class="px-3.5 py-2 min-h-[38px] rounded-full text-xs font-medium transition-all ${isSelected
                    ? 'bg-teal-700 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}">
                    ${s}
                </button>
            `;
        }).join('');
    },

    setMealSlot(slot) {
        this.mealForm.slot = slot;
        this.renderMealForm();
    },

    setMealScore(val) {
        this.mealForm.score = val;
        this.renderMealForm();
    },

    toggleMealSymptom(symptom) {
        if (symptom.startsWith('Ninguno')) {
            this.mealForm.symptoms = [symptom];
        } else {
            this.mealForm.symptoms = this.mealForm.symptoms.filter(s => !s.startsWith('Ninguno'));
            if (this.mealForm.symptoms.includes(symptom)) {
                this.mealForm.symptoms = this.mealForm.symptoms.filter(s => s !== symptom);
                if (this.mealForm.symptoms.length === 0) {
                    this.mealForm.symptoms = ['Ninguno ✨'];
                }
            } else {
                this.mealForm.symptoms.push(symptom);
            }
        }
        this.renderMealForm();
    },

    saveMealRecord() {
        const inputDetail = document.getElementById('meal-food-input');
        const foodDetail = inputDetail ? inputDetail.value.trim() : '';

        // Deducir mealId del menú activo del día si no vino explícito
        let mealId = this.mealForm.mealId || null;
        if (!mealId && window.PlanComidas && typeof PlanComidas.getTodayActiveMeals === 'function') {
            const slotMap = {
                'Desayuno': 'desayuno',
                'Colación 1': 'colacion1',
                'Comida': 'comida',
                'Colación 2': 'colacion2',
                'Cena': 'cena'
            };
            const targetKey = slotMap[this.mealForm.slot];
            const found = PlanComidas.getTodayActiveMeals().find(a => a.slot.key === targetKey);
            if (found && found.meal) mealId = found.meal.id;
        }

        const entries = this.getEntries();
        const newEntry = {
            id: 'meal_' + Date.now(),
            type: 'meal',
            timestamp: new Date().toISOString(),
            dateKey: Storage.getTodayKey(),
            slot: this.mealForm.slot,
            score: this.mealForm.score,
            symptoms: [...this.mealForm.symptoms],
            foodDetail: foodDetail,
            mealId: mealId
        };

        entries.unshift(newEntry);
        this.saveEntries(entries);

        // Reset
        this.mealForm = {
            slot: 'Desayuno',
            score: 1,
            symptoms: ['Ninguno ✨'],
            foodDetail: '',
            mealId: null
        };
        if (inputDetail) inputDetail.value = '';
        this.renderMealForm();

        App.showToast('Comida registrada en el diario', '🍽️');
    },

    /**
     * Permite invocar el registro de comida directamente desde el Plan semanal
     */
    registrarComidaDirecta(slotLabel, dishTitle, mealId = null) {
        App.switchTab('diario');
        // Seleccionar slot equivalente
        const matched = this.MOMENTOS_COMIDA.find(m => slotLabel.toLowerCase().includes(m.toLowerCase())) || this.MOMENTOS_COMIDA[0];
        this.mealForm.slot = matched;
        this.mealForm.mealId = mealId || null;
        const inputDetail = document.getElementById('meal-food-input');
        if (inputDetail) {
            inputDetail.value = dishTitle;
            inputDetail.focus();
        }
        this.renderMealForm();
        App.showToast(`Listo para evaluar: ${dishTitle}`, '📝');
    },

    // ==========================================
    // BLOQUE 2B: ACTIVIDAD FÍSICA (MOVIMIENTO DE HOY)
    // ==========================================

    getWeeklyActivityStats() {
        const last7 = new Set();
        for (let i = 0; i < 7; i++) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            last7.add(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`);
        }
        const entries = this.getEntries().filter(e => e && e.type === 'actividad' && last7.has(e.dateKey));
        let totalMin = 0;
        const fuerzaDias = new Set();
        entries.forEach(e => {
            if (e.tipo !== 'descanso') {
                totalMin += Number(e.minutos) || 0;
            }
            if (e.tipo === 'fuerza') fuerzaDias.add(e.dateKey);
        });
        return { totalMin, fuerzaDias: fuerzaDias.size, registros: entries.length };
    },

    hasRecentPainOrHighDiscomfort() {
        const keys = new Set();
        for (let i = 0; i <= 1; i++) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            keys.add(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`);
        }
        return this.getEntries().some(e =>
            e && keys.has(e.dateKey) && (
                Number(e.score) >= 4
                || (Array.isArray(e.symptoms) && e.symptoms.some(s => String(s).toLowerCase().includes('dolor intenso')))
            )
        );
    },

    renderActivityForm() {
        const typeEl = document.getElementById('activity-type-chips');
        const minEl = document.getElementById('activity-min-chips');
        const effEl = document.getElementById('activity-effort-chips');
        const statsEl = document.getElementById('activity-weekly-stats');
        const warnEl = document.getElementById('activity-pain-warning');
        if (!typeEl || !minEl || !effEl) return;

        typeEl.innerHTML = this.TIPOS_ACTIVIDAD.map(t => `
            <button type="button" onclick="Diario.setActivityField('tipo','${t.key}')"
                class="px-3 py-2 min-h-[40px] rounded-xl text-xs font-semibold transition ${this.activityForm.tipo === t.key
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'bg-emerald-50 text-emerald-900 hover:bg-emerald-100 border border-emerald-200/70'}">
                ${t.label}
            </button>
        `).join('');

        minEl.innerHTML = this.MINUTOS_ACTIVIDAD.map(m => `
            <button type="button" onclick="Diario.setActivityField('minutos',${m})"
                class="px-3 py-2 min-h-[40px] rounded-xl text-xs font-bold transition ${this.activityForm.minutos === m
                ? 'bg-teal-700 text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}">
                ${m} min
            </button>
        `).join('');

        effEl.innerHTML = this.ESFUERZO_ACTIVIDAD.map(ef => `
            <button type="button" onclick="Diario.setActivityField('esfuerzo','${ef}')"
                class="px-3.5 py-2 min-h-[40px] rounded-xl text-xs font-semibold transition ${this.activityForm.esfuerzo === ef
                ? 'bg-sage-600 text-white shadow-sm'
                : 'bg-sage-50 text-sage-800 hover:bg-sage-100 border border-sage-200/70'}">
                ${ef}
            </button>
        `).join('');

        if (statsEl) {
            const st = this.getWeeklyActivityStats();
            statsEl.innerHTML = `Últimos 7 días: <strong>${st.totalMin} / 150 min</strong> · Fuerza: <strong>${st.fuerzaDias} / 2 días</strong> (meta nutrióloga: 30 min/día).`;
        }
        if (warnEl) {
            warnEl.classList.toggle('hidden', !this.hasRecentPainOrHighDiscomfort());
        }
    },

    setActivityField(field, val) {
        this.activityForm[field] = val;
        this.renderActivityForm();
    },

    saveActivityRecord() {
        const customInput = document.getElementById('activity-min-custom');
        const customVal = customInput && customInput.value.trim() !== '' ? parseInt(customInput.value, 10) : null;
        const minutos = this.activityForm.tipo === 'descanso'
            ? 0
            : ((customVal && customVal > 0 && customVal <= 240) ? customVal : this.activityForm.minutos);
        const tipoMeta = this.TIPOS_ACTIVIDAD.find(t => t.key === this.activityForm.tipo) || this.TIPOS_ACTIVIDAD[0];

        const entries = this.getEntries();
        entries.unshift({
            id: 'act_' + Date.now(),
            type: 'actividad',
            timestamp: new Date().toISOString(),
            dateKey: Storage.getTodayKey(),
            tipo: this.activityForm.tipo,
            tipoLabel: tipoMeta.label,
            minutos,
            esfuerzo: this.activityForm.tipo === 'descanso' ? 'Descanso' : this.activityForm.esfuerzo
        });
        this.saveEntries(entries);
        if (customInput) customInput.value = '';
        this.renderActivityForm();
        App.showToast('Movimiento registrado en tu diario', '🏋️');
    },

    // ==========================================
    // BLOQUE 3: NOTA LIBRE
    // ==========================================

    saveFreeNote() {
        const textarea = document.getElementById('free-note-input');
        const text = textarea ? textarea.value.trim() : '';

        if (!text) {
            App.showToast('Escribe algo en la nota antes de guardar', '✍️');
            return;
        }

        const entries = this.getEntries();
        const newEntry = {
            id: 'note_' + Date.now(),
            type: 'note',
            timestamp: new Date().toISOString(),
            dateKey: Storage.getTodayKey(),
            content: text
        };

        entries.unshift(newEntry);
        this.saveEntries(entries);

        if (textarea) textarea.value = '';
        App.showToast('Nota libre guardada', '📋');
    },

    // ==========================================
    // BLOQUE 4: HISTORIAL Y EXPORTACIÓN
    // ==========================================

    renderHistory() {
        const container = document.getElementById('diary-history-container');
        const countBadge = document.getElementById('diary-history-count');
        if (!container) return;

        const entries = this.getEntries();
        if (countBadge) countBadge.textContent = `${entries.length} registro(s)`;

        if (entries.length === 0) {
            container.innerHTML = `
                <div class="text-center py-10 px-4 bg-slate-50/60 rounded-3xl border border-dashed border-slate-200">
                    <span class="text-3xl block mb-2">🌿</span>
                    <p class="text-sm font-semibold text-slate-700">Tu diario está esperando tu primer registro</p>
                    <p class="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                        Registra cómo despertaste o cómo te cayó una comida con los botones de arriba. Se guardará de forma privada aquí.
                    </p>
                </div>
            `;
            return;
        }

        container.innerHTML = entries.map(entry => {
            const timeStr = Storage.formatDateTime(entry.timestamp);

            if (entry.type === 'morning') {
                return `
                    <div class="bg-white rounded-2xl p-4 shadow-sm border border-amber-200/80 flex items-start justify-between gap-3">
                        <div class="space-y-1.5 flex-1 min-w-0">
                            <div class="flex flex-wrap items-center gap-2">
                                <span class="bg-amber-100 text-amber-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
                                    ☀️ Despertar: Nivel ${entry.score}/5
                                </span>
                                <span class="text-xs text-slate-500">${timeStr}</span>
                            </div>
                            <p class="text-xs text-slate-600">
                                <strong>Sueño:</strong> ${entry.sleep}
                            </p>
                            <div class="flex flex-wrap gap-1 pt-0.5">
                                ${entry.symptoms.map(s => `<span class="text-xs bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md">${s}</span>`).join('')}
                            </div>
                        </div>
                        <button type="button" onclick="Diario.deleteEntry('${entry.id}')"
                            aria-label="Eliminar registro"
                            class="w-10 h-10 rounded-xl flex items-center justify-center text-slate-500 hover:text-rose-600 hover:bg-rose-50 text-sm transition shrink-0" title="Eliminar registro">
                            🗑️
                        </button>
                    </div>
                `;
            } else if (entry.type === 'meal') {
                return `
                    <div class="bg-white rounded-2xl p-4 shadow-sm border border-teal-200/80 flex items-start justify-between gap-3">
                        <div class="space-y-1.5 flex-1 min-w-0">
                            <div class="flex flex-wrap items-center gap-2">
                                <span class="bg-teal-100 text-teal-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
                                    🍽️ ${entry.slot}: Tolerancia ${entry.score}/5
                                </span>
                                <span class="text-xs text-slate-500">${timeStr}</span>
                            </div>
                            ${entry.foodDetail ? `<p class="text-xs text-slate-800 font-semibold">${entry.foodDetail}</p>` : ''}
                            <div class="flex flex-wrap gap-1 pt-0.5">
                                ${entry.symptoms.map(s => `<span class="text-xs bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md">${s}</span>`).join('')}
                            </div>
                        </div>
                        <button type="button" onclick="Diario.deleteEntry('${entry.id}')"
                            aria-label="Eliminar registro"
                            class="w-10 h-10 rounded-xl flex items-center justify-center text-slate-500 hover:text-rose-600 hover:bg-rose-50 text-sm transition shrink-0" title="Eliminar registro">
                            🗑️
                        </button>
                    </div>
                `;
            } else if (entry.type === 'actividad') {
                return `
                    <div class="bg-white rounded-2xl p-4 shadow-sm border border-emerald-200/80 flex items-start justify-between gap-3">
                        <div class="space-y-1 flex-1 min-w-0">
                            <div class="flex flex-wrap items-center gap-2">
                                <span class="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
                                    ${entry.tipoLabel || '🏋️ Movimiento'}${entry.minutos ? ` · ${entry.minutos} min` : ''}
                                </span>
                                <span class="text-xs text-slate-500">${timeStr}</span>
                            </div>
                            <p class="text-xs text-slate-600">Esfuerzo: <strong>${entry.esfuerzo || 'Suave'}</strong></p>
                        </div>
                        <button type="button" onclick="Diario.deleteEntry('${entry.id}')"
                            aria-label="Eliminar registro"
                            class="w-10 h-10 rounded-xl flex items-center justify-center text-slate-500 hover:text-rose-600 hover:bg-rose-50 text-sm transition shrink-0" title="Eliminar registro">
                            🗑️
                        </button>
                    </div>
                `;
            } else {
                return `
                    <div class="bg-white rounded-2xl p-4 shadow-sm border border-slate-200/80 flex items-start justify-between gap-3">
                        <div class="space-y-1 flex-1 min-w-0">
                            <div class="flex items-center gap-2">
                                <span class="bg-slate-100 text-slate-700 text-xs font-bold px-2.5 py-0.5 rounded-full">
                                    📝 Nota Libre
                                </span>
                                <span class="text-xs text-slate-500">${timeStr}</span>
                            </div>
                            <p class="text-xs sm:text-sm text-slate-700 leading-relaxed pt-1 whitespace-pre-wrap">${entry.content}</p>
                        </div>
                        <button type="button" onclick="Diario.deleteEntry('${entry.id}')"
                            aria-label="Eliminar registro"
                            class="w-10 h-10 rounded-xl flex items-center justify-center text-slate-500 hover:text-rose-600 hover:bg-rose-50 text-sm transition shrink-0" title="Eliminar registro">
                            🗑️
                        </button>
                    </div>
                `;
            }
        }).join('');
    },

    deleteEntry(id) {
        if (!confirm('¿Deseas eliminar este registro del historial?')) return;
        const entries = this.getEntries().filter(e => e.id !== id);
        this.saveEntries(entries);
        App.showToast('Registro eliminado', '🗑️');
    },

    getClinicalContextSummary() {
        const perfil = window.Perfil ? Perfil.get() : null;
        const calculo = window.Perfil ? Perfil.getCalculo() : null;

        // Promedio de hidratación de los últimos 7 días con registro
        let sumaVasos = 0;
        let diasConAgua = 0;
        for (let i = 0; i < 7; i++) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            const dk = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
            const reg = Storage.get('dieta_blanda_hidra_' + dk, null);
            if (reg) {
                const tot = (reg.agua || 0) + (reg.te || 0) + (reg.suero || 0);
                if (tot > 0) {
                    sumaVasos += tot;
                    diasConAgua++;
                }
            }
        }
        const avgVasos = diasConAgua > 0 ? Math.round((sumaVasos / diasConAgua) * 10) / 10 : null;

        // Recetas mejor y peor toleradas
        const mealEntries = this.getEntries().filter(e => e.type === 'meal' && (e.foodDetail || e.mealId));
        const byDish = {};
        mealEntries.forEach(e => {
            const label = e.foodDetail || e.mealId;
            if (!byDish[label]) byDish[label] = { sum: 0, count: 0 };
            byDish[label].sum += Number(e.score) || 1;
            byDish[label].count++;
        });
        const ranked = Object.entries(byDish).map(([name, stats]) => ({
            name,
            avg: Math.round((stats.sum / stats.count) * 10) / 10,
            count: stats.count
        }));
        const mejorToleradas = ranked.filter(r => r.avg <= 2).sort((a, b) => a.avg - b.avg).slice(0, 3);
        const peorToleradas = ranked.filter(r => r.avg >= 4).sort((a, b) => b.avg - a.avg).slice(0, 3);

        return { perfil, calculo, avgVasos, diasConAgua, mejorToleradas, peorToleradas };
    },

    copyDoctorSummary() {
        const entries = this.getEntries();
        const ctx = this.getClinicalContextSummary();
        if (entries.length === 0 && !ctx.perfil) {
            App.showToast('No hay registros en el diario aún', '⚠️');
            return;
        }

        const nombre = (ctx.perfil && ctx.perfil.nombre ? ctx.perfil.nombre : 'CARITO').toUpperCase();
        let summary = `📋 RESUMEN CLÍNICO — DIARIO DE DIETA Y SÍNTOMAS (${nombre})\n`;
        summary += `Fecha de exportación: ${new Date().toLocaleDateString('es-MX')} ${new Date().toLocaleTimeString('es-MX')}\n`;

        const alergias = (ctx.calculo && ctx.calculo.banderas && ctx.calculo.banderas.alergias) || [];
        if (alergias.length > 0) {
            summary += `⚠️ ALERGIAS: ${alergias.map(a => a.toUpperCase()).join(', ')}\n`;
        }
        summary += `Total de registros en diario: ${entries.length}\n`;

        if (ctx.perfil && ctx.calculo) {
            const faseMap = { brote: 'Brote activo', recuperacion: 'En recuperación', remision: 'En remisión' };
            const diags = ['Colitis'];
            if (ctx.calculo.banderas.gastritis) diags.push('Gastritis');
            if (ctx.calculo.banderas.sop) diags.push('SOP');
            summary += `\n--- DATOS DE PERFIL Y METAS ---\n`;
            summary += `• Diagnósticos registrados: ${diags.join(' · ')}\n`;
            summary += `• Edad: ${ctx.calculo.edad} años | Estatura: ${ctx.perfil.alturaCm} cm | Peso actual: ${ctx.perfil.pesoKg} kg | IMC: ${ctx.calculo.imc}\n`;
            summary += `• Fase colon: ${faseMap[ctx.perfil.fase] || ctx.perfil.fase} | Dieta estricta: ${ctx.calculo.banderas.dietaEstricta ? 'ACTIVA' : 'No'}\n`;
            if (ctx.calculo.energia) {
                summary += `• Meta energía: ${ctx.calculo.energia.rango[0]} kcal (${ctx.calculo.energia.fuente === 'clinica' ? 'indicada por nutrióloga' : 'calculada'})\n`;
            }
            if (ctx.calculo.tendenciaPeso && ctx.calculo.tendenciaPeso.pct30Dias !== null) {
                summary += `• Cambio de peso (30 días): ${ctx.calculo.tendenciaPeso.kg30Dias > 0 ? '+' : ''}${ctx.calculo.tendenciaPeso.kg30Dias} kg (${ctx.calculo.tendenciaPeso.pct30Dias}%)\n`;
            }
        }

        if (window.Medicamentos) {
            const meds = Medicamentos.getItems().filter(m => m.activo);
            if (meds.length > 0) {
                summary += `\n--- TRATAMIENTO ACTUAL ---\n`;
                meds.forEach(m => {
                    const st = Medicamentos.estado(m);
                    const dia = Medicamentos.diaActual(m);
                    const adh = Medicamentos.adherencia(m.id, 7);
                    const diaTxt = m.duracionDias ? `Día ${dia}/${m.duracionDias}` : 'Continuo';
                    summary += `• ${m.nombre} (${m.dosis}, ${(m.horarios || []).join('/')}) — ${st === 'concluido' ? 'Concluido' : diaTxt}${adh !== null ? ` · Adherencia 7d: ${adh}%` : ''}\n`;
                });
            }
        }

        if (window.Perfil) {
            const latestComp = Perfil.getLatestComposition();
            const baseComp = Perfil.getBaseComposition();
            if (latestComp) {
                summary += `\n--- COMPOSICIÓN CORPORAL (${latestComp.fecha}) ---\n`;
                summary += `• Peso: ${latestComp.pesoKg} kg | MME: ${latestComp.mmeKg ?? '—'} kg | Grasa: ${latestComp.grasaKg ?? '—'} kg (${latestComp.pgc ?? '—'}%) | Agua: ${latestComp.aguaL ?? '—'} L | Visceral: ${latestComp.grasaVisceral ?? '—'}\n`;
                if (baseComp && baseComp.fecha !== latestComp.fecha && latestComp.grasaKg !== null && baseComp.grasaKg !== null) {
                    const dGrasa = Math.round((latestComp.grasaKg - baseComp.grasaKg) * 10) / 10;
                    const dMme = (latestComp.mmeKg !== null && baseComp.mmeKg !== null) ? Math.round((latestComp.mmeKg - baseComp.mmeKg) * 10) / 10 : null;
                    summary += `• Cambio vs. base (${baseComp.fecha}): Grasa ${dGrasa > 0 ? '+' : ''}${dGrasa} kg${dMme !== null ? `, MME ${dMme > 0 ? '+' : ''}${dMme} kg` : ''}\n`;
                }
            }
        }

        const actStats = this.getWeeklyActivityStats();
        if (actStats.registros > 0) {
            summary += `• Actividad física (7 días): ${actStats.totalMin} min totales · ${actStats.fuerzaDias} día(s) de fuerza\n`;
        }
        if (ctx.avgVasos !== null) {
            summary += `• Promedio de hidratación (últimos ${ctx.diasConAgua} días con registro): ${ctx.avgVasos} vasos/día (≈ ${Math.round(ctx.avgVasos * 250)} ml)\n`;
        }
        if (ctx.mejorToleradas.length > 0) {
            summary += `• Platillos mejor tolerados: ${ctx.mejorToleradas.map(r => `${r.name} (${r.avg}/5)`).join('; ')}\n`;
        }
        if (ctx.peorToleradas.length > 0) {
            summary += `• Platillos peor tolerados: ${ctx.peorToleradas.map(r => `${r.name} (${r.avg}/5)`).join('; ')}\n`;
        }

        summary += `====================================================\n\n`;

        entries.slice(0, 30).forEach(e => {
            const timeStr = Storage.formatDateTime(e.timestamp);
            if (e.type === 'morning') {
                summary += `[${timeStr}] CHECK-IN DE LA MAÑANA\n`;
                summary += `• Nivel de malestar al despertar: ${e.score}/5\n`;
                summary += `• Calidad de sueño: ${e.sleep}\n`;
                summary += `• Síntomas matutinos: ${e.symptoms.join(', ')}\n\n`;
            } else if (e.type === 'meal') {
                summary += `[${timeStr}] REGISTRO DE COMIDA (${e.slot.toUpperCase()})\n`;
                summary += `• Platillo consumido: ${e.foodDetail || 'No especificado'}${e.mealId ? ` [${e.mealId}]` : ''}\n`;
                summary += `• Tolerancia digestiva: ${e.score}/5 (1=Excelente, 5=Cayó mal)\n`;
                summary += `• Síntomas posteriores: ${e.symptoms.join(', ')}\n\n`;
            } else if (e.type === 'actividad') {
                summary += `[${timeStr}] ACTIVIDAD FÍSICA\n`;
                summary += `• ${e.tipoLabel || e.tipo} — ${e.minutos || 0} min (${e.esfuerzo || 'Suave'})\n\n`;
            } else if (e.type === 'note') {
                summary += `[${timeStr}] NOTA EXTRA / OBSERVACIÓN\n`;
                summary += `• "${e.content}"\n\n`;
            }
        });

        Storage.copyToClipboard(summary)
            .then(() => App.showToast('Resumen para el médico copiado al portapapeles', '🩺'))
            .catch(() => App.showToast('No se pudo copiar automáticamente', '⚠️'));
    },

    exportCsv() {
        const entries = this.getEntries();
        const ctx = this.getClinicalContextSummary();
        if (entries.length === 0) {
            App.showToast('No hay registros para exportar', '⚠️');
            return;
        }

        const headers = [
            'Fecha_Hora', 'Tipo_Registro', 'Momento_Comida', 'Escala_1_a_5', 'Sintomas',
            'Sueno_O_Detalle', 'Receta_ID', 'Notas', 'Edad', 'Peso_kg', 'IMC', 'Fase',
            'Cambio_Peso_30d_pct', 'Hidratacion_Prom_7d_vasos', 'Tomas_Hoy', 'Adherencia_7d_pct', 'Actividad_min', 'Dieta_Estricta'
        ];
        const edad = ctx.calculo ? ctx.calculo.edad : '';
        const peso = ctx.perfil ? ctx.perfil.pesoKg : '';
        const imc = ctx.calculo ? ctx.calculo.imc : '';
        const fase = ctx.perfil ? ctx.perfil.fase : '';
        const cambio30 = ctx.calculo && ctx.calculo.tendenciaPeso && ctx.calculo.tendenciaPeso.pct30Dias !== null
            ? ctx.calculo.tendenciaPeso.pct30Dias : '';
        const hidra7 = ctx.avgVasos !== null ? ctx.avgVasos : '';
        const tomasHoyList = window.Medicamentos ? Medicamentos.tomasEsperadasHoy() : [];
        const tomasHoyStr = tomasHoyList.length > 0 ? `${tomasHoyList.filter(t => t.tomada).length}/${tomasHoyList.length}` : '';
        const adhArr = window.Medicamentos
            ? Medicamentos.getItems().filter(m => m.activo).map(m => Medicamentos.adherencia(m.id, 7)).filter(v => v !== null)
            : [];
        const adhProm = adhArr.length > 0 ? Math.round(adhArr.reduce((a, b) => a + b, 0) / adhArr.length) : '';
        const dietaEst = (ctx.calculo && ctx.calculo.banderas && ctx.calculo.banderas.dietaEstricta) ? 'Si' : 'No';

        const rows = entries.map(e => {
            if (e.type === 'morning') {
                return [e.timestamp, 'Check-in Mañana', 'Despertar', e.score, e.symptoms.join('; '), e.sleep, '', '', edad, peso, imc, fase, cambio30, hidra7, tomasHoyStr, adhProm, '', dietaEst];
            } else if (e.type === 'meal') {
                return [e.timestamp, 'Comida', e.slot, e.score, e.symptoms.join('; '), e.foodDetail, e.mealId || '', '', edad, peso, imc, fase, cambio30, hidra7, tomasHoyStr, adhProm, '', dietaEst];
            } else if (e.type === 'actividad') {
                return [e.timestamp, 'Actividad', '', '', '', e.tipoLabel || e.tipo, '', e.esfuerzo || '', edad, peso, imc, fase, cambio30, hidra7, tomasHoyStr, adhProm, e.minutos || 0, dietaEst];
            } else {
                return [e.timestamp, 'Nota Libre', '', '', '', '', '', e.content, edad, peso, imc, fase, cambio30, hidra7, tomasHoyStr, adhProm, '', dietaEst];
            }
        });

        const filename = `diario_sintomas_carito_${Storage.getTodayKey()}.csv`;
        Storage.downloadCsv(filename, headers, rows);
        App.showToast('Diario descargado en CSV', '📥');
    }
};

window.Diario = Diario;
