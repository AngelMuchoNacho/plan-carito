/**
 * Plan de Carito — Módulo de Contador de Hidratación (hidratacion.js)
 * Control de vasos de agua, té de manzanilla y suero oral con meta diaria y reinicio por fecha.
 */

const Hidratacion = {
    STORAGE_PREFIX: 'dieta_blanda_hidra_',
    GOAL_STORAGE_KEY: 'dieta_blanda_hidra_goal',

    DEFAULT_GOAL: 8,

    // Estado para el día de hoy
    data: {
        dateKey: '',
        agua: 0,
        te: 0,
        suero: 0
    },

    goal: 8,

    init() {
        this.goal = Storage.get(this.GOAL_STORAGE_KEY, this.DEFAULT_GOAL);
        this.checkAndLoadToday();
        this.render();
    },

    checkAndLoadToday() {
        const today = Storage.getTodayKey();
        const saved = Storage.get(this.STORAGE_PREFIX + today, null);

        if (saved) {
            this.data = saved;
        } else {
            this.data = {
                dateKey: today,
                agua: 0,
                te: 0,
                suero: 0
            };
            this.save();
        }
    },

    save() {
        Storage.set(this.STORAGE_PREFIX + this.data.dateKey, this.data);
    },

    getTotalGlasses() {
        return (this.data.agua || 0) + (this.data.te || 0) + (this.data.suero || 0);
    },

    add(type) {
        if (!this.data.hasOwnProperty(type)) return;
        this.data[type] = (this.data[type] || 0) + 1;
        this.save();
        this.render();

        const icons = { agua: '💧', te: '🍵', suero: '🩹' };
        App.showToast(`+1 ${type === 'agua' ? 'Vaso de agua' : type === 'te' ? 'Taza de té' : 'Vaso de suero'}`, icons[type]);
    },

    remove(type) {
        if (!this.data.hasOwnProperty(type)) return;
        if (this.data[type] > 0) {
            this.data[type] -= 1;
            this.save();
            this.render();
        }
    },

    resetToday() {
        if (!confirm('¿Deseas reiniciar los contadores de hidratación de hoy a cero?')) return;
        this.data.agua = 0;
        this.data.te = 0;
        this.data.suero = 0;
        this.save();
        this.render();
        App.showToast('Contadores de hidratación reiniciados', '↺');
    },

    setGoal(newGoal) {
        const parsed = parseInt(newGoal, 10);
        if (parsed > 0 && parsed <= 20) {
            this.goal = parsed;
            Storage.set(this.GOAL_STORAGE_KEY, this.goal);
            this.render();
            App.showToast(`Nueva meta: ${this.goal} vasos`, '🎯');
        }
    },

    getMotivationalMessage(pct) {
        if (pct === 0) {
            return 'Empieza tu día con pequeños sorbos tibios para despertar tu digestión con calma.';
        } else if (pct < 35) {
            return '¡Buen comienzo! La hidratación constante protege tu mucosa intestinal.';
        } else if (pct < 70) {
            return '¡Vas a excelente ritmo! Los tés tibios de manzanilla relajan tu abdomen.';
        } else if (pct < 100) {
            return '¡Casi logras la meta! Estás cuidando muy bien tu cuerpo hoy.';
        } else {
            return '¡Meta alcanzada! 🎉 Tu cuerpo y tu colon están perfectamente hidratados hoy.';
        }
    },

    render() {
        const total = this.getTotalGlasses();
        const totalMl = total * 250;
        const pct = Math.min(100, Math.round((total / this.goal) * 100));

        // Actualizar contadores
        const elAgua = document.getElementById('count-agua');
        const elTe = document.getElementById('count-te');
        const elSuero = document.getElementById('count-suero');

        if (elAgua) elAgua.textContent = this.data.agua;
        if (elTe) elTe.textContent = this.data.te;
        if (elSuero) elSuero.textContent = this.data.suero;

        // Actualizar totales y barra de progreso
        const elTotalGlasses = document.getElementById('hydro-total-glasses');
        const elTotalMl = document.getElementById('hydro-total-ml');
        const elGoalGlasses = document.getElementById('hydro-goal-glasses');
        const elPct = document.getElementById('hydro-pct');
        const elBar = document.getElementById('hydro-progress-bar');
        const elMsg = document.getElementById('hydro-motivation-msg');

        if (elTotalGlasses) elTotalGlasses.textContent = total;
        if (elTotalMl) elTotalMl.textContent = `${totalMl.toLocaleString('es-MX')} ml`;
        if (elGoalGlasses) elGoalGlasses.textContent = this.goal;
        if (elPct) elPct.textContent = `${pct}%`;
        if (elBar) elBar.style.width = `${pct}%`;
        if (elMsg) elMsg.textContent = this.getMotivationalMessage(pct);

        // Sincronizar selector de meta
        const goalSelect = document.getElementById('hydro-goal-select');
        if (goalSelect) {
            const valStr = String(this.goal);
            if (!Array.from(goalSelect.options).some(o => o.value === valStr)) {
                const opt = document.createElement('option');
                opt.value = valStr;
                opt.textContent = `${this.goal} vasos (${(this.goal * 250).toLocaleString('es-MX')} ml)`;
                goalSelect.appendChild(opt);
            }
            goalSelect.value = valStr;
        }

        // Sugerencia personalizada según el perfil de salud (sin sobrescribir automáticamente)
        const sugEl = document.getElementById('hydro-profile-suggestion');
        if (sugEl) {
            const calculo = window.Perfil ? Perfil.getCalculo() : null;
            if (calculo && calculo.valido && calculo.agua && calculo.agua.vasos !== this.goal) {
                sugEl.className = 'bg-sky-50 border border-sky-200/90 rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-2.5 text-xs text-sky-950';
                sugEl.innerHTML = `
                    <span>
                        💧 <strong>Tu meta sugerida es ${calculo.agua.vasos} vasos</strong> (${calculo.agua.ml.toLocaleString('es-MX')} ml) según tu perfil.
                        ${calculo.agua.avisoEmbarazo ? `<span class="block text-sky-800 mt-0.5">${calculo.agua.avisoEmbarazo}</span>` : ''}
                    </span>
                    <button type="button" onclick="Hidratacion.setGoal(${calculo.agua.vasos})"
                        class="shrink-0 min-h-[38px] px-3.5 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs transition">
                        Usar esta meta
                    </button>
                `;
            } else {
                sugEl.className = 'hidden';
                sugEl.innerHTML = '';
            }
        }

        // Recordatorio de suero oral si hoy se registró "Urgencia de ir al baño" en el Diario
        const diarEl = document.getElementById('hydro-diarrhea-reminder');
        if (diarEl) {
            const today = Storage.getTodayKey();
            const entries = window.Diario ? Diario.getEntries() : Storage.get('dieta_blanda_diario_v1', []);
            const hasUrgencyToday = entries.some(e =>
                e && e.dateKey === today && Array.isArray(e.symptoms) &&
                e.symptoms.some(s => String(s).toLowerCase().includes('urgencia'))
            );
            if (hasUrgencyToday) {
                diarEl.className = 'bg-amber-50 border border-amber-200 rounded-2xl p-3.5 text-xs text-amber-950 flex items-start gap-2.5';
                diarEl.innerHTML = `
                    <span class="text-base shrink-0">🩹</span>
                    <span>
                        <strong>Recordatorio de suero oral:</strong> hoy registraste urgencia para ir al baño en tu Diario.
                        Suma <strong>+1 vaso pequeño de suero oral</strong> a sorbos por cada evacuación líquida.
                    </span>
                `;
            } else {
                diarEl.className = 'hidden';
                diarEl.innerHTML = '';
            }
        }

        if (window.Temas) Temas.renderHero();
    }
};

window.Hidratacion = Hidratacion;
