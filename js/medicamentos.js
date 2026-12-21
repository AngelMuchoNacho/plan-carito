/**
 * Plan de Carito — Módulo Mi Tratamiento (medicamentos.js)
 * Gestiona medicamentos y suplementos activos, duración, tomas diarias, adherencia,
 * verificación de alergias y exportación de recordatorios (.ics vía Horarios).
 *
 * Aviso: La app no diagnostica ni prescribe. Sigue siempre la indicación de tu médico.
 */

const Medicamentos = {
    STORAGE_KEY: 'tratamiento_v1',
    TOMAS_KEY: 'tratamiento_tomas_v1',

    ALIAS_ALERGIAS: {
        metoclopramida: ['metoclopramida', 'plasil', 'primperan', 'carnotprim', 'meclopram']
    },

    TRATAMIENTO_2026_12: {
        version: 1,
        receta: { fecha: '2026-12-20', medico: 'Médico tratante' },
        items: [
            {
                id: 'kicab',
                nombre: 'Ki-Cab (tegoprazán) 50 mg',
                principio: 'Tegoprazán',
                presentacion: 'Tabletas 50 mg',
                tipo: 'medicamento',
                para: 'Gastritis',
                dosis: '1 tableta',
                frecuenciaHoras: 24,
                tomasPorDia: 1,
                duracionDias: 30,
                inicio: '2026-12-20',
                horarios: ['08:45'],
                momento: 'ayunas',
                instrucciones: 'Tomar 1 tableta cada 24 h en ayunas con un vaso de agua, tragar entera (sin masticar). Sigue siempre la indicación de tu médico.',
                avisos: ['Indicación de receta: en ayunas durante 30 días.'],
                activo: true,
                color: 'violet'
            },
            {
                id: 'trimebutina',
                nombre: 'Trimebutina 200 mg',
                principio: 'Trimebutina',
                presentacion: 'Tabletas 200 mg',
                tipo: 'medicamento',
                para: 'Colitis',
                dosis: '1 tableta',
                frecuenciaHoras: 8,
                tomasPorDia: 3,
                duracionDias: 14,
                inicio: '2026-12-20',
                horarios: ['09:10', '14:40', '20:40'],
                momento: 'antes_alimentos',
                instrucciones: 'Tomar 1 tableta cada 8 h antes de los alimentos (≈ 20 min antes de desayuno, comida y cena). Tu receta dice cada 8 h antes de los alimentos; si tienes duda sobre los horarios, confírmalo con tu médico.',
                avisos: ['Tomar 15–30 min antes de tus comidas principales.'],
                activo: true,
                color: 'teal'
            },
            {
                id: 'clonixinato',
                nombre: 'Clonixinato de lisina / Butilhioscina 250/10 mg',
                principio: 'Clonixinato de lisina + Butilhioscina',
                presentacion: 'Tabletas 250 mg / 10 mg',
                tipo: 'medicamento',
                para: 'Dolor',
                dosis: '1 tableta',
                frecuenciaHoras: 8,
                tomasPorDia: 3,
                duracionDias: 3,
                inicio: '2026-12-20',
                horarios: ['09:45', '17:45', '01:45'],
                momento: 'con_alimentos',
                instrucciones: 'Tomar 1 tableta cada 8 h durante 3 días para el dolor. Tómalo con algo de alimento, nunca con el estómago vacío, salvo que tu médico indique otra cosa.',
                avisos: [
                    'Contiene un AINE (clonixinato de lisina): no exceder los 3 días indicados con gastritis aguda.',
                    'Si notas ardor fuerte, dolor intenso o heces negras, suspende y busca atención médica.'
                ],
                bloquearTrasFin: true,
                activo: true,
                color: 'rose'
            },
            {
                id: 'probiotico',
                nombre: 'Probiótico (marca por definir)',
                principio: 'Probióticos',
                presentacion: 'Cápsula / sobre',
                tipo: 'suplemento',
                para: 'Salud digestiva (sugerencia nutricional)',
                dosis: '1 toma diaria',
                frecuenciaHoras: 24,
                tomasPorDia: 1,
                duracionDias: null,
                inicio: '',
                horarios: ['09:30'],
                momento: 'con_alimentos',
                instrucciones: 'Sugerido por tu nutrióloga. Sigue siempre la etiqueta del producto; en general se tolera bien con el desayuno o 30 min antes.',
                avisos: ['Actívalo cuando elijas la marca con tu médico o nutrióloga.'],
                activo: false,
                color: 'emerald'
            }
        ]
    },

    showAddForm: false,
    editingId: null,
    intentoClonixinatoVencido: false,

    init() {
        this.render();
    },

    // =========================================================================
    // FUNCIONES PURAS DE FECHA, ESTADO Y ALERGIAS (TESTEABLES)
    // =========================================================================

    _normalizarTexto(str) {
        return String(str || '')
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .trim();
    },

    _parseDateKey(dateStr) {
        if (!dateStr || typeof dateStr !== 'string') return null;
        const p = dateStr.split('-').map(Number);
        if (p.length !== 3 || p.some(isNaN)) return null;
        return new Date(p[0], p[1] - 1, p[2], 12, 0, 0, 0);
    },

    _formatDateKey(dateObj) {
        const d = dateObj instanceof Date ? dateObj : new Date(dateObj);
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${y}-${m}-${day}`;
    },

    _todayKey(hoy = new Date()) {
        if (typeof hoy === 'string') return hoy;
        return this._formatDateKey(hoy);
    },

    /**
     * Último día incluido del tratamiento (inicio + duracionDias - 1)
     */
    ultimoDia(med) {
        if (!med || !med.inicio || !med.duracionDias || Number(med.duracionDias) <= 0) return null;
        const start = this._parseDateKey(med.inicio);
        if (!start) return null;
        const end = new Date(start.getTime());
        end.setDate(end.getDate() + (Math.floor(Number(med.duracionDias)) - 1));
        return this._formatDateKey(end);
    },

    /**
     * Día actual del tratamiento (1-indexado). Devuelve null si no tiene inicio.
     */
    diaActual(med, hoy = new Date()) {
        if (!med || !med.inicio) return null;
        const start = this._parseDateKey(med.inicio);
        const ref = this._parseDateKey(this._todayKey(hoy));
        if (!start || !ref) return null;
        return Math.round((ref.getTime() - start.getTime()) / (24 * 60 * 60 * 1000)) + 1;
    },

    /**
     * Días restantes (0 si hoy es el último día, <0 si ya concluyó, null si es indefinido)
     */
    diasRestantes(med, hoy = new Date()) {
        const last = this.ultimoDia(med);
        if (!last) return null;
        const end = this._parseDateKey(last);
        const ref = this._parseDateKey(this._todayKey(hoy));
        if (!end || !ref) return null;
        return Math.round((end.getTime() - ref.getTime()) / (24 * 60 * 60 * 1000));
    },

    /**
     * Estado del medicamento en la fecha `hoy`
     */
    estado(med, hoy = new Date()) {
        if (!med || !med.activo) return 'inactivo';
        const hoyKey = this._todayKey(hoy);
        if (med.inicio && hoyKey < med.inicio) return 'por_iniciar';
        const rest = this.diasRestantes(med, hoy);
        if (rest === null) return 'activo';
        if (rest < 0) return 'concluido';
        if (rest === 0) return 'ultimo_dia';
        return 'activo';
    },

    /**
     * Verifica si un texto de medicamento coincide con alguna alergia registrada (incluyendo alias)
     */
    verificarAlergia(nombreTexto, alergias = []) {
        const norm = this._normalizarTexto(nombreTexto);
        if (!norm || !Array.isArray(alergias)) return null;

        for (let i = 0; i < alergias.length; i++) {
            const raw = typeof alergias[i] === 'string' ? alergias[i] : (alergias[i] && alergias[i].sustancia);
            const normAlergia = this._normalizarTexto(raw);
            if (!normAlergia) continue;

            const candidatos = [normAlergia];
            Object.entries(this.ALIAS_ALERGIAS).forEach(([clave, aliases]) => {
                if (normAlergia.includes(clave) || aliases.some(a => normAlergia.includes(a))) {
                    candidatos.push(...aliases);
                }
            });

            if (candidatos.some(c => c && norm.includes(c))) {
                return raw;
            }
        }
        return null;
    },

    // =========================================================================
    // PERSISTENCIA Y CONSULTAS
    // =========================================================================

    getData() {
        return Storage.get(this.STORAGE_KEY, null);
    },

    getItems() {
        const data = this.getData();
        return (data && Array.isArray(data.items)) ? data.items : [];
    },

    saveData(data) {
        Storage.set(this.STORAGE_KEY, data);
    },

    getTomasMap() {
        return Storage.get(this.TOMAS_KEY, {}) || {};
    },

    saveTomasMap(map) {
        Storage.set(this.TOMAS_KEY, map);
    },

    applyPreset2026_12(silent = false) {
        if (!silent && !confirm('¿Cargar la receta del 20/12/2026 (Ki-Cab 30 días, Trimebutina 14 días, Clonixinato/Butilhioscina 3 días y probiótico opcional)?')) {
            return;
        }
        const preset = JSON.parse(JSON.stringify(this.TRATAMIENTO_2026_12));
        this.saveData(preset);
        this.render();
        if (window.PlanComidas) PlanComidas.renderDailyMeals();
        if (window.Recomendaciones) Recomendaciones.render();
        if (window.Temas) Temas.renderHero();
        if (!silent && window.App) App.showToast('Tratamiento del 20/12/2026 cargado', '💊');
    },

    isMedActive(medId, hoy = new Date()) {
        const med = this.getItems().find(m => m.id === medId);
        if (!med) return false;
        const st = this.estado(med, hoy);
        return st === 'activo' || st === 'ultimo_dia';
    },

    hasActiveTreatment(hoy = new Date()) {
        return this.getItems().some(m => {
            const st = this.estado(m, hoy);
            return st === 'activo' || st === 'ultimo_dia';
        });
    },

    tomasEsperadasHoy(hoy = new Date(), tomasOverride = null) {
        const hoyKey = this._todayKey(hoy);
        const now = hoy instanceof Date ? hoy : new Date();
        const minNow = now.getHours() * 60 + now.getMinutes();
        const tomasMap = tomasOverride || this.getTomasMap();
        const dayTomas = tomasMap[hoyKey] || {};
        const list = [];

        this.getItems().forEach(med => {
            const st = this.estado(med, hoyKey);
            if (st !== 'activo' && st !== 'ultimo_dia') return;
            const horas = Array.isArray(med.horarios) ? med.horarios : [];
            horas.forEach(hora => {
                const tomadaTs = dayTomas[med.id] && dayTomas[med.id][hora] ? dayTomas[med.id][hora] : null;
                const [hh, mm] = String(hora).split(':').map(Number);
                const minHora = (!isNaN(hh) && !isNaN(mm)) ? (hh * 60 + mm) : 0;
                const atrasada = !tomadaTs && (minNow - minHora > 60) && (hoyKey === this._todayKey(new Date()));
                list.push({
                    med,
                    hora,
                    tomada: Boolean(tomadaTs),
                    timestamp: tomadaTs,
                    atrasada
                });
            });
        });

        list.sort((a, b) => a.hora.localeCompare(b.hora));
        return list;
    },

    proximaToma(ahora = new Date()) {
        const tomas = this.tomasEsperadasHoy(ahora);
        return tomas.find(t => !t.tomada) || null;
    },

    adherencia(medId, dias = 7, hoy = new Date(), tomasOverride = null, itemsOverride = null) {
        const items = itemsOverride || this.getItems();
        const med = items.find(m => m.id === medId);
        if (!med || !med.activo) return null;
        const tomasMap = tomasOverride || this.getTomasMap();
        const refDate = this._parseDateKey(this._todayKey(hoy));
        if (!refDate) return null;

        let esperadas = 0;
        let tomadas = 0;
        const horas = Array.isArray(med.horarios) ? med.horarios : [];

        for (let i = 0; i < dias; i++) {
            const d = new Date(refDate.getTime());
            d.setDate(d.getDate() - i);
            const dk = this._formatDateKey(d);
            const st = this.estado(med, dk);
            if (st !== 'activo' && st !== 'ultimo_dia') continue;
            horas.forEach(h => {
                esperadas++;
                if (tomasMap[dk] && tomasMap[dk][med.id] && tomasMap[dk][med.id][h]) {
                    tomadas++;
                }
            });
        }
        if (esperadas === 0) return null;
        return Math.round((tomadas / esperadas) * 100);
    },

    // =========================================================================
    // ACCIONES INTERACTIVAS
    // =========================================================================

    toggleToma(medId, hora) {
        const med = this.getItems().find(m => m.id === medId);
        if (!med) return;
        const st = this.estado(med);
        if (st === 'concluido' && med.bloquearTrasFin) {
            this.intentoClonixinatoVencido = true;
            if (window.Recomendaciones) Recomendaciones.render();
            App.showToast(`Tu receta indicaba ${med.duracionDias} días; consulta a tu médico antes de seguir tomándolo`, '⚠️');
            return;
        }

        const hoyKey = Storage.getTodayKey();
        const map = this.getTomasMap();
        if (!map[hoyKey]) map[hoyKey] = {};
        if (!map[hoyKey][medId]) map[hoyKey][medId] = {};

        let marcada = false;
        if (map[hoyKey][medId][hora]) {
            delete map[hoyKey][medId][hora];
        } else {
            map[hoyKey][medId][hora] = new Date().toISOString();
            marcada = true;
        }
        this.saveTomasMap(map);
        this.render();
        if (window.Recomendaciones) Recomendaciones.render();
        if (window.Temas) Temas.renderHero();

        App.showToast(
            marcada ? `Toma registrada: ${med.nombre} (${hora})` : `Toma desmarcada: ${med.nombre}`,
            marcada ? '💊' : '↺'
        );
    },

    updateHora(medId, idx, nuevaHora) {
        const data = this.getData();
        if (!data) return;
        const med = data.items.find(m => m.id === medId);
        if (!med || !Array.isArray(med.horarios)) return;
        med.horarios[idx] = nuevaHora;
        this.saveData(data);
        this.render();
        App.showToast(`Horario de ${med.nombre} actualizado a ${nuevaHora}`, '⏰');
    },

    usarIntervalo8hTrimebutina() {
        const data = this.getData();
        if (!data) return;
        const med = data.items.find(m => m.id === 'trimebutina');
        if (!med) return;
        med.horarios = ['07:00', '15:00', '23:00'];
        this.saveData(data);
        this.render();
        App.showToast('Trimebutina ajustada a intervalo exacto de 8 h (07:00 · 15:00 · 23:00)', '⏰');
    },

    toggleActivo(medId) {
        const data = this.getData();
        if (!data) return;
        const med = data.items.find(m => m.id === medId);
        if (!med) return;
        med.activo = !med.activo;
        if (med.activo && !med.inicio) {
            med.inicio = Storage.getTodayKey();
        }
        this.saveData(data);
        this.render();
        if (window.PlanComidas) PlanComidas.renderDailyMeals();
        if (window.Recomendaciones) Recomendaciones.render();
        if (window.Temas) Temas.renderHero();
        App.showToast(med.activo ? `${med.nombre} activado` : `${med.nombre} pausado`, '💊');
    },

    deleteMed(medId) {
        if (!confirm('¿Eliminar este medicamento o suplemento de tu lista?')) return;
        const data = this.getData();
        if (!data) return;
        data.items = data.items.filter(m => m.id !== medId);
        this.saveData(data);
        this.render();
        if (window.PlanComidas) PlanComidas.renderDailyMeals();
        if (window.Temas) Temas.renderHero();
        App.showToast('Elemento eliminado del tratamiento', '🗑️');
    },

    toggleAddForm(editId = null) {
        if (editId) {
            this.editingId = editId;
            this.showAddForm = true;
        } else {
            this.editingId = null;
            this.showAddForm = !this.showAddForm;
        }
        this.renderForm();
    },

    saveMedFromForm(ev) {
        if (ev) ev.preventDefault();
        const read = (id) => {
            const el = document.getElementById(id);
            return el ? el.value.trim() : '';
        };
        const nombre = read('med-input-nombre');
        if (!nombre) {
            App.showToast('Escribe el nombre del medicamento o suplemento', '⚠️');
            return;
        }

        // Verificación de alergia
        const perfil = window.Perfil ? Perfil.get() : null;
        const alergiaMatch = this.verificarAlergia(nombre, (perfil && perfil.alergias) || []);
        if (alergiaMatch) {
            const continuar = confirm(`⚠️ ALERTA DE ALERGIA: "${nombre}" coincide con tu alergia registrada (${alergiaMatch}).\n\nNO tomes este medicamento sin hablar primero con tu médico. ¿Seguro que deseas guardarlo solo como referencia?`);
            if (!continuar) return;
        }

        const horariosRaw = read('med-input-horarios');
        const horarios = horariosRaw
            ? horariosRaw.split(',').map(s => s.trim()).filter(s => /^\d{2}:\d{2}$/.test(s))
            : ['09:00'];
        if (horarios.length === 0) horarios.push('09:00');

        const durRaw = read('med-input-duracion');
        const duracionDias = durRaw === '' ? null : Math.max(1, parseInt(durRaw, 10) || 1);

        const data = this.getData() || { version: 1, receta: { fecha: Storage.getTodayKey(), medico: 'Médico tratante' }, items: [] };
        const payload = {
            id: this.editingId || ('med_' + Date.now()),
            nombre,
            principio: nombre,
            presentacion: read('med-input-dosis') || '1 toma',
            tipo: read('med-input-tipo') || 'medicamento',
            para: read('med-input-para') || 'Tratamiento',
            dosis: read('med-input-dosis') || '1 tableta',
            frecuenciaHoras: horarios.length >= 3 ? 8 : (horarios.length === 2 ? 12 : 24),
            tomasPorDia: horarios.length,
            duracionDias,
            inicio: read('med-input-inicio') || Storage.getTodayKey(),
            horarios,
            momento: read('med-input-momento') || 'indistinto',
            instrucciones: read('med-input-instrucciones') || 'Sigue siempre la indicación de tu médico.',
            avisos: [],
            activo: true,
            color: read('med-input-tipo') === 'suplemento' ? 'emerald' : 'violet'
        };

        if (this.editingId) {
            const idx = data.items.findIndex(m => m.id === this.editingId);
            if (idx >= 0) {
                data.items[idx] = { ...data.items[idx], ...payload };
            }
        } else {
            data.items.push(payload);
        }

        this.saveData(data);
        this.showAddForm = false;
        this.editingId = null;
        this.render();
        if (window.PlanComidas) PlanComidas.renderDailyMeals();
        if (window.Recomendaciones) Recomendaciones.render();
        if (window.Temas) Temas.renderHero();
        App.showToast('Tratamiento actualizado', '💊');
    },

    // =========================================================================
    // RENDERIZADO UI
    // =========================================================================

    render() {
        this.renderTodayCard();
        this.renderForm();
    },

    renderTodayCard() {
        const container = document.getElementById('tratamiento-hoy-container');
        if (!container) return;

        const tomas = this.tomasEsperadasHoy();
        if (tomas.length === 0) {
            container.innerHTML = '';
            return;
        }

        const tomadasCount = tomas.filter(t => t.tomada).length;
        const momentoLabel = {
            ayunas: 'en ayunas',
            antes_alimentos: 'antes de comer',
            con_alimentos: 'con alimento',
            indistinto: ''
        };

        container.innerHTML = `
            <div class="bg-white rounded-3xl p-4 shadow-sm border border-violet-200/80 space-y-2.5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="flex items-center gap-2">
                        <span class="w-8 h-8 rounded-xl bg-violet-100 text-violet-800 flex items-center justify-center text-base">💊</span>
                        <div>
                            <h3 class="text-sm font-bold text-slate-900">Tomas de hoy (${tomadasCount}/${tomas.length})</h3>
                            <p class="text-[11px] text-slate-500">Toca cada pastilla al tomarla · Sigue siempre la indicación de tu médico.</p>
                        </div>
                    </div>
                    <button type="button" onclick="Perfil.goToTratamiento()"
                        class="text-xs font-semibold text-violet-800 bg-violet-50 hover:bg-violet-100 border border-violet-200 px-3 py-1.5 rounded-xl transition">
                        Ajustar horarios
                    </button>
                </div>
                <div class="flex flex-wrap gap-2">
                    ${tomas.map(t => {
                        const rest = this.diasRestantes(t.med);
                        const diaTxt = (t.med.duracionDias && rest !== null)
                            ? `Día ${this.diaActual(t.med)}/${t.med.duracionDias}`
                            : '';
                        const cls = t.tomada
                            ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                            : (t.atrasada
                                ? 'bg-rose-50 text-rose-900 border-rose-300 hover:bg-rose-100'
                                : 'bg-violet-50/80 text-violet-950 border-violet-200 hover:bg-violet-100');
                        return `
                            <button type="button" onclick="Medicamentos.toggleToma('${t.med.id}', '${t.hora}')"
                                class="min-h-[44px] px-3 py-2 rounded-2xl border text-left text-xs transition flex items-center gap-2 ${cls}">
                                <span class="font-bold text-sm">${t.tomada ? '✓' : (t.atrasada ? '⏰' : '○')}</span>
                                <span>
                                    <span class="font-bold block leading-tight">${t.hora} · ${t.med.nombre.split('(')[0].trim()}</span>
                                    <span class="text-[11px] opacity-85 block">${momentoLabel[t.med.momento] || ''}${diaTxt ? ` · ${diaTxt}` : ''}</span>
                                </span>
                            </button>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    },

    renderForm() {
        const container = document.getElementById('tratamiento-form-container');
        if (!container) return;

        const items = this.getItems();
        const perfil = window.Perfil ? Perfil.get() : null;
        const alergias = (perfil && Array.isArray(perfil.alergias)) ? perfil.alergias : [];

        const alergiasHtml = alergias.length > 0 ? `
            <div class="bg-rose-50 border border-rose-300 rounded-2xl p-3.5 text-xs text-rose-950 flex items-start gap-2.5">
                <span class="text-base shrink-0">⚠️</span>
                <div>
                    <p class="font-bold">Alergia registrada: ${alergias.map(a => a.sustancia).join(', ')}</p>
                    <p class="text-rose-800 mt-0.5">Avisa siempre a médicos y farmacéuticos antes de iniciar cualquier medicamento.</p>
                </div>
            </div>
        ` : '';

        const editingMed = this.editingId ? items.find(m => m.id === this.editingId) : null;
        const addFormHtml = this.showAddForm ? `
            <form onsubmit="Medicamentos.saveMedFromForm(event)" class="bg-violet-50/70 border border-violet-200 rounded-2xl p-4 space-y-3 text-xs">
                <div class="flex items-center justify-between">
                    <h4 class="font-bold text-violet-950">${editingMed ? '✏️ Editar medicamento' : '➕ Agregar medicamento o suplemento'}</h4>
                    <button type="button" onclick="Medicamentos.toggleAddForm()" class="text-slate-600 font-semibold px-2 py-1">Cancelar ✕</button>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                        <label class="block font-semibold text-slate-700 mb-1">Nombre *</label>
                        <input type="text" id="med-input-nombre" required value="${editingMed ? editingMed.nombre.replace(/"/g, '&quot;') : ''}"
                            placeholder="Ej. Probiótico Enterogermina / Ki-Cab"
                            class="w-full min-h-[40px] px-3 py-1.5 rounded-xl border border-violet-200 bg-white">
                    </div>
                    <div>
                        <label class="block font-semibold text-slate-700 mb-1">Tipo</label>
                        <select id="med-input-tipo" class="w-full min-h-[40px] px-3 py-1.5 rounded-xl border border-violet-200 bg-white">
                            <option value="medicamento" ${editingMed && editingMed.tipo === 'medicamento' ? 'selected' : ''}>Medicamento</option>
                            <option value="suplemento" ${editingMed && editingMed.tipo === 'suplemento' ? 'selected' : ''}>Suplemento / Probiótico</option>
                        </select>
                    </div>
                    <div>
                        <label class="block font-semibold text-slate-700 mb-1">Dosis</label>
                        <input type="text" id="med-input-dosis" value="${editingMed ? (editingMed.dosis || '') : '1 tableta'}"
                            class="w-full min-h-[40px] px-3 py-1.5 rounded-xl border border-violet-200 bg-white">
                    </div>
                    <div>
                        <label class="block font-semibold text-slate-700 mb-1">Para qué sirve</label>
                        <input type="text" id="med-input-para" value="${editingMed ? (editingMed.para || '') : ''}" placeholder="Ej. Gastritis, colitis, microbiota"
                            class="w-full min-h-[40px] px-3 py-1.5 rounded-xl border border-violet-200 bg-white">
                    </div>
                    <div>
                        <label class="block font-semibold text-slate-700 mb-1">Fecha de inicio</label>
                        <input type="date" id="med-input-inicio" value="${editingMed ? (editingMed.inicio || Storage.getTodayKey()) : Storage.getTodayKey()}"
                            class="w-full min-h-[40px] px-3 py-1.5 rounded-xl border border-violet-200 bg-white">
                    </div>
                    <div>
                        <label class="block font-semibold text-slate-700 mb-1">Duración en días (vacío = continuo)</label>
                        <input type="number" min="1" max="365" id="med-input-duracion" value="${editingMed && editingMed.duracionDias ? editingMed.duracionDias : ''}"
                            placeholder="Ej. 14"
                            class="w-full min-h-[40px] px-3 py-1.5 rounded-xl border border-violet-200 bg-white">
                    </div>
                    <div>
                        <label class="block font-semibold text-slate-700 mb-1">Horarios (HH:MM separados por coma)</label>
                        <input type="text" id="med-input-horarios" value="${editingMed ? (editingMed.horarios || []).join(', ') : '09:00'}"
                            placeholder="Ej. 09:10, 14:40, 20:40"
                            class="w-full min-h-[40px] px-3 py-1.5 rounded-xl border border-violet-200 bg-white">
                    </div>
                    <div>
                        <label class="block font-semibold text-slate-700 mb-1">Momento</label>
                        <select id="med-input-momento" class="w-full min-h-[40px] px-3 py-1.5 rounded-xl border border-violet-200 bg-white">
                            <option value="ayunas" ${editingMed && editingMed.momento === 'ayunas' ? 'selected' : ''}>En ayunas</option>
                            <option value="antes_alimentos" ${editingMed && editingMed.momento === 'antes_alimentos' ? 'selected' : ''}>Antes de los alimentos</option>
                            <option value="con_alimentos" ${editingMed && editingMed.momento === 'con_alimentos' ? 'selected' : ''}>Con alimentos</option>
                            <option value="indistinto" ${!editingMed || editingMed.momento === 'indistinto' ? 'selected' : ''}>Indistinto</option>
                        </select>
                    </div>
                </div>
                <div>
                    <label class="block font-semibold text-slate-700 mb-1">Instrucciones</label>
                    <input type="text" id="med-input-instrucciones" value="${editingMed ? (editingMed.instrucciones || '').replace(/"/g, '&quot;') : ''}"
                        placeholder="Indicación de tu médico o etiqueta"
                        class="w-full min-h-[40px] px-3 py-1.5 rounded-xl border border-violet-200 bg-white">
                </div>
                <button type="submit" class="min-h-[44px] px-4 py-2 rounded-xl bg-violet-700 hover:bg-violet-800 text-white font-bold shadow-sm transition">
                    💾 Guardar en Mi Tratamiento
                </button>
            </form>
        ` : '';

        const cardsHtml = items.length === 0 ? `
            <div class="bg-slate-50 border border-dashed border-slate-300 rounded-2xl p-4 text-center space-y-2.5">
                <p class="text-xs text-slate-600">No tienes medicamentos cargados todavía.</p>
                <button type="button" onclick="Medicamentos.applyPreset2026_12()"
                    class="min-h-[44px] px-4 py-2 rounded-xl bg-violet-700 hover:bg-violet-800 text-white text-xs font-bold shadow-sm transition">
                    💊 Cargar receta del 20/12/2026
                </button>
            </div>
        ` : items.map(med => {
            const st = this.estado(med);
            const diaAct = this.diaActual(med);
            const rest = this.diasRestantes(med);
            const last = this.ultimoDia(med);
            const adh = this.adherencia(med.id, 7);

            const badge = st === 'concluido'
                ? '<span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-200 text-slate-700">✓ Concluido</span>'
                : (st === 'ultimo_dia'
                    ? '<span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900">⏳ Último día</span>'
                    : (st === 'activo'
                        ? `<span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">${med.duracionDias ? `Día ${diaAct} de ${med.duracionDias}` : 'Activo'}</span>`
                        : (st === 'por_iniciar'
                            ? `<span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800">Inicia ${med.inicio}</span>`
                            : '<span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-500">Pausado</span>')));

            return `
                <div class="bg-slate-50/80 border ${st === 'ultimo_dia' ? 'border-amber-300' : 'border-slate-200/80'} rounded-2xl p-3.5 space-y-2.5">
                    <div class="flex flex-wrap items-start justify-between gap-2">
                        <div class="space-y-0.5">
                            <div class="flex flex-wrap items-center gap-1.5">
                                <span class="text-xs sm:text-sm font-bold text-slate-900">${med.nombre}</span>
                                ${badge}
                                ${adh !== null ? `<span class="text-[11px] font-semibold bg-violet-100 text-violet-800 px-2 py-0.5 rounded-full">Adherencia 7d: ${adh}%</span>` : ''}
                            </div>
                            <p class="text-[11px] text-slate-600"><strong>${med.para}</strong> · ${med.dosis}${last ? ` · Hasta ${last}` : ''}${rest !== null && rest > 0 ? ` (faltan ${rest} d)` : ''}</p>
                        </div>
                        <div class="flex items-center gap-1.5">
                            <button type="button" role="switch" aria-checked="${Boolean(med.activo)}"
                                aria-label="Activar o pausar ${med.nombre}"
                                onclick="Medicamentos.toggleActivo('${med.id}')"
                                class="relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${med.activo ? 'bg-violet-600' : 'bg-slate-300'}">
                                <span class="pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${med.activo ? 'translate-x-5' : 'translate-x-0'}"></span>
                            </button>
                            <button type="button" onclick="Medicamentos.toggleAddForm('${med.id}')"
                                class="min-h-[34px] px-2.5 py-1 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700">✏️</button>
                            <button type="button" onclick="Medicamentos.deleteMed('${med.id}')"
                                class="min-h-[34px] px-2.5 py-1 rounded-lg bg-white hover:bg-rose-50 border border-slate-200 text-xs font-semibold text-rose-600">🗑️</button>
                        </div>
                    </div>

                    <p class="text-xs text-slate-700 leading-relaxed">${med.instrucciones}</p>

                    ${Array.isArray(med.avisos) && med.avisos.length > 0 ? `
                        <div class="bg-amber-50/80 border border-amber-200/80 rounded-xl px-3 py-2 text-[11px] text-amber-950 space-y-0.5">
                            ${med.avisos.map(a => `<p>• ${a}</p>`).join('')}
                        </div>
                    ` : ''}

                    <div class="flex flex-wrap items-center gap-2 pt-0.5">
                        <span class="text-[11px] font-semibold text-slate-600">Horarios:</span>
                        ${(med.horarios || []).map((h, i) => `
                            <input type="time" value="${h}" aria-label="Horario ${i + 1} de ${med.nombre}"
                                onchange="Medicamentos.updateHora('${med.id}', ${i}, this.value)"
                                class="bg-white border border-slate-200 rounded-xl px-2.5 py-1.5 min-h-[38px] text-xs font-bold text-slate-800">
                        `).join('')}
                        ${med.id === 'trimebutina' ? `
                            <button type="button" onclick="Medicamentos.usarIntervalo8hTrimebutina()"
                                class="min-h-[38px] px-2.5 py-1 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 text-[11px] font-semibold transition">
                                Usar intervalo de 8 h exactas
                            </button>
                        ` : ''}
                    </div>
                </div>
            `;
        }).join('');

        container.innerHTML = `
            <div class="space-y-3.5">
                ${alergiasHtml}
                ${cardsHtml}
                ${addFormHtml}
                <div class="flex flex-wrap gap-2 pt-1">
                    <button type="button" onclick="Medicamentos.toggleAddForm()"
                        class="min-h-[44px] px-3.5 py-2 rounded-xl bg-violet-50 hover:bg-violet-100 text-violet-900 border border-violet-200 text-xs font-bold transition">
                        ➕ Agregar medicamento / suplemento
                    </button>
                    <button type="button" onclick="Horarios.downloadMedicationsIcs()"
                        class="min-h-[44px] px-3.5 py-2 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-bold shadow-sm transition">
                        📅 Agregar tomas al calendario (.ics)
                    </button>
                    <button type="button" onclick="Medicamentos.applyPreset2026_12()"
                        class="min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition">
                        ↺ Restaurar receta del 20/12
                    </button>
                </div>
            </div>
        `;
    }
};

if (typeof window !== 'undefined') {
    window.Medicamentos = Medicamentos;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Medicamentos;
}
