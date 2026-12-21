/**
 * Plan de Carito — Módulo de Horarios, Recordatorios y Calendario (horarios.js)
 * Permite personalizar los horarios de comidas y descargar recordatorios controlados sin saturar el calendario.
 */

const Horarios = {
    STORAGE_KEY: 'dieta_blanda_horarios_v1',

    DEFAULT_SCHEDULE: [
        { id: 'h_desayuno', label: 'Desayuno', icon: '🌅', time: '09:30', durationMin: 30, note: 'Desayuno suave o de transición (huevo, avena, tostada con aguacate)', enabled: true },
        { id: 'h_colacion1', label: 'Colación Matutina', icon: '🍎', time: '12:30', durationMin: 20, note: 'Fruta suave, papaya, melón o galletas con té tibio', enabled: true },
        { id: 'h_comida', label: 'Comida', icon: '🍲', time: '15:00', durationMin: 45, note: 'Pollo en caldillo suave, salmón, picadillo magro o pescado al vapor', enabled: true },
        { id: 'h_colacion2', label: 'Colación Vespertina', icon: '🍵', time: '18:00', durationMin: 20, note: 'Tostada horneada, manzana con crema de cacahuate o té tibio', enabled: true },
        { id: 'h_cena', label: 'Cena Ligera', icon: '🌙', time: '21:00', durationMin: 30, note: 'Wrap integral suave, entomatadas ligeras, crema o quesadillas', enabled: true }
    ],

    schedule: [],
    exportDays: 14, // Límite por defecto para evitar saturación infinita

    init() {
        this.loadSchedule();
        this.renderScheduleList();
    },

    loadSchedule() {
        const saved = Storage.get(this.STORAGE_KEY, null);
        if (saved && Array.isArray(saved)) {
            // Asegurar que todos los items conserven propiedades necesarias
            this.schedule = saved.map(item => ({
                enabled: item.enabled !== false,
                ...item
            }));
        } else {
            this.schedule = JSON.parse(JSON.stringify(this.DEFAULT_SCHEDULE));
        }
    },

    saveSchedule() {
        Storage.set(this.STORAGE_KEY, this.schedule);
    },

    resetDefaults() {
        if (!confirm('¿Deseas restaurar los horarios sugeridos por defecto?')) return;
        this.schedule = JSON.parse(JSON.stringify(this.DEFAULT_SCHEDULE));
        this.saveSchedule();
        this.renderScheduleList();
        App.showToast('Horarios restaurados por defecto', '↺');
    },

    updateTime(id, newTime) {
        const item = this.schedule.find(s => s.id === id);
        if (item) {
            item.time = newTime;
            this.saveSchedule();
            App.showToast(`Horario de ${item.label} actualizado: ${newTime}`, '⏰');
        }
    },

    toggleMeal(id, isChecked) {
        const item = this.schedule.find(s => s.id === id);
        if (item) {
            item.enabled = isChecked;
            this.saveSchedule();
        }
    },

    setExportDays(days) {
        this.exportDays = parseInt(days, 10) || 14;
    },

    renderScheduleList() {
        const container = document.getElementById('schedule-list-container');
        if (!container) return;

        container.innerHTML = this.schedule.map(item => `
            <div class="bg-white rounded-3xl p-4 sm:p-5 shadow-sm border border-sage-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div class="flex items-center gap-3.5">
                    <input type="checkbox" id="check-${item.id}" ${item.enabled ? 'checked' : ''}
                        onchange="Horarios.toggleMeal('${item.id}', this.checked)"
                        title="Incluir en recordatorios"
                        class="w-5 h-5 rounded-md text-teal-600 focus:ring-teal-500 border-slate-300 cursor-pointer">
                    <div class="w-11 h-11 rounded-2xl bg-sage-50 border border-sage-200/70 flex items-center justify-center text-2xl shrink-0">
                        ${item.icon}
                    </div>
                    <div>
                        <h4 class="text-base font-bold text-slate-900">${item.label}</h4>
                        <p class="text-xs text-slate-500">${item.note}</p>
                    </div>
                </div>

                <div class="flex items-center gap-2 self-end sm:self-center">
                    <label for="time-${item.id}" class="text-xs font-semibold text-slate-600">Hora:</label>
                    <input type="time" id="time-${item.id}" value="${item.time}"
                        aria-label="Horario de ${item.label}"
                        onchange="Horarios.updateTime('${item.id}', this.value)"
                        class="bg-sage-50 border border-sage-200 rounded-xl px-3 py-2 min-h-[44px] text-sm font-bold text-slate-800 focus-visible:ring-2 focus-visible:ring-sage-500 cursor-pointer">
                </div>
            </div>
        `).join('');
    },

    /**
     * Genera dinámicamente un archivo .ics estándar RFC 5545 acotado en días
     * y con UIDs deterministas para evitar duplicados infinitos en el calendario.
     */
    downloadIcsCalendar() {
        const activeItems = this.schedule.filter(s => s.enabled !== false);
        if (activeItems.length === 0) {
            App.showToast('Selecciona al menos una comida (marca la casilla)', '⚠️');
            return;
        }

        const daysSelect = document.getElementById('export-days-select');
        const count = daysSelect ? (parseInt(daysSelect.value, 10) || 14) : this.exportDays;

        const now = new Date();
        const pad = (n) => String(n).padStart(2, '0');

        const year = now.getFullYear();
        const month = pad(now.getMonth() + 1);
        const day = pad(now.getDate());

        const dtStamp = `${year}${month}${day}T${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}Z`;

        let ics = [
            'BEGIN:VCALENDAR',
            'VERSION:2.0',
            'PRODID:-//Plan de Carito//Transicion a Dieta Regular//ES',
            'CALSCALE:GREGORIAN',
            'METHOD:PUBLISH',
            'X-WR-CALNAME:Plan de Comidas de Carito',
            'X-WR-TIMEZONE:America/Mexico_City'
        ];

        activeItems.forEach((item) => {
            const [hours, minutes] = item.time.split(':');
            const startHour = pad(parseInt(hours, 10));
            const startMin = pad(parseInt(minutes, 10));

            // Duración calculada
            const endD = new Date(year, now.getMonth(), now.getDate(), parseInt(hours, 10), parseInt(minutes, 10) + item.durationMin);
            const endHour = pad(endD.getHours());
            const endMin = pad(endD.getMinutes());

            const dtStart = `${year}${month}${day}T${startHour}${startMin}00`;
            const dtEnd = `${year}${month}${day}T${endHour}${endMin}00`;

            // UID fijo y determinista para sobreescribir si se reimporta
            const uid = `carito_${item.id}_plan@plancarito.app`;

            ics.push(
                'BEGIN:VEVENT',
                `UID:${uid}`,
                `DTSTAMP:${dtStamp}`,
                `DTSTART:${dtStart}`,
                `DTEND:${dtEnd}`,
                `RRULE:FREQ=DAILY;COUNT=${count}`,
                `SUMMARY:${item.icon} ${item.label} (Plan de Carito)`,
                `DESCRIPTION:Hora de tu ${item.label}. Recuerda comer tranquila, porciones pequeñas y masticar lento.\\nSugerencia: ${item.note}`,
                'STATUS:CONFIRMED',
                // Alarma 10 minutos antes
                'BEGIN:VALARM',
                'TRIGGER:-PT10M',
                'ACTION:DISPLAY',
                `DESCRIPTION:Recordatorio: En 10 minutos es tu ${item.label}`,
                'END:VALARM',
                'END:VEVENT'
            );
        });

        ics.push('END:VCALENDAR');

        const icsString = ics.join('\r\n');
        this._triggerDownload(icsString, `recordatorios_comidas_${count}dias.ics`);

        App.showToast(`Recordatorios para ${count} días descargados`, '📅');
    },

    /**
     * Genera un archivo .ics con los recordatorios de medicamentos activos (acotados a los días restantes)
     */
    downloadMedicationsIcs() {
        if (!window.Medicamentos) {
            App.showToast('Módulo de tratamiento no disponible', '⚠️');
            return;
        }
        const items = Medicamentos.getItems().filter(m => {
            const st = Medicamentos.estado(m);
            return st === 'activo' || st === 'ultimo_dia' || st === 'por_iniciar';
        });
        if (items.length === 0) {
            App.showToast('No hay medicamentos activos para exportar', '⚠️');
            return;
        }

        const now = new Date();
        const pad = (n) => String(n).padStart(2, '0');
        const year = now.getFullYear();
        const month = pad(now.getMonth() + 1);
        const day = pad(now.getDate());
        const dtStamp = `${year}${month}${day}T${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}Z`;

        const ics = [
            'BEGIN:VCALENDAR',
            'VERSION:2.0',
            'PRODID:-//Plan de Carito//Mi Tratamiento//ES',
            'CALSCALE:GREGORIAN',
            'METHOD:PUBLISH',
            'X-WR-CALNAME:Tratamiento de Carito',
            'X-WR-TIMEZONE:America/Mexico_City'
        ];

        items.forEach(med => {
            const rest = Medicamentos.diasRestantes(med, now);
            const count = rest === null ? 30 : Math.max(1, rest + 1);
            (med.horarios || []).forEach(hora => {
                const [hStr, mStr] = String(hora).split(':');
                const hh = pad(parseInt(hStr, 10) || 9);
                const mm = pad(parseInt(mStr, 10) || 0);
                const endD = new Date(year, now.getMonth(), now.getDate(), parseInt(hh, 10), parseInt(mm, 10) + 10);
                const dtStart = `${year}${month}${day}T${hh}${mm}00`;
                const dtEnd = `${year}${month}${day}T${pad(endD.getHours())}${pad(endD.getMinutes())}00`;
                const uid = `carito_med_${med.id}_${hh}${mm}@plancarito.app`;
                const desc = `${med.dosis || ''} · ${med.instrucciones || 'Sigue la indicación de tu médico.'}`.replace(/\n/g, '\\n');

                ics.push(
                    'BEGIN:VEVENT',
                    `UID:${uid}`,
                    `DTSTAMP:${dtStamp}`,
                    `DTSTART:${dtStart}`,
                    `DTEND:${dtEnd}`,
                    `RRULE:FREQ=DAILY;COUNT=${count}`,
                    `SUMMARY:💊 ${med.nombre} (${med.para || 'Tratamiento'})`,
                    `DESCRIPTION:${desc}`,
                    'STATUS:CONFIRMED',
                    'BEGIN:VALARM',
                    'TRIGGER:-PT5M',
                    'ACTION:DISPLAY',
                    `DESCRIPTION:En 5 min: ${med.nombre}`,
                    'END:VALARM',
                    'END:VEVENT'
                );
            });
        });

        ics.push('END:VCALENDAR');
        this._triggerDownload(ics.join('\r\n'), 'recordatorios_tratamiento_carito.ics');
        App.showToast('Recordatorios de tratamiento descargados (.ics)', '💊');
    },

    /**
     * Genera un archivo .ics con METHOD:CANCEL para cancelar eventos sincronizados con UIDs estándar
     */
    downloadCancelIcs() {
        const now = new Date();
        const pad = (n) => String(n).padStart(2, '0');
        const dtStamp = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}T${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}Z`;

        let ics = [
            'BEGIN:VCALENDAR',
            'VERSION:2.0',
            'PRODID:-//Plan de Carito//Transicion a Dieta Regular//ES',
            'CALSCALE:GREGORIAN',
            'METHOD:CANCEL',
            'X-WR-CALNAME:Plan de Comidas de Carito'
        ];

        this.DEFAULT_SCHEDULE.forEach((item) => {
            ics.push(
                'BEGIN:VEVENT',
                `UID:carito_${item.id}_plan@plancarito.app`,
                `DTSTAMP:${dtStamp}`,
                'STATUS:CANCELLED',
                `SUMMARY:${item.icon} ${item.label} (Plan de Carito)`,
                'END:VEVENT'
            );
        });

        if (window.Medicamentos) {
            Medicamentos.getItems().forEach(med => {
                (med.horarios || []).forEach(hora => {
                    const hhmm = String(hora).replace(':', '');
                    ics.push(
                        'BEGIN:VEVENT',
                        `UID:carito_med_${med.id}_${hhmm}@plancarito.app`,
                        `DTSTAMP:${dtStamp}`,
                        'STATUS:CANCELLED',
                        `SUMMARY:💊 ${med.nombre}`,
                        'END:VEVENT'
                    );
                });
            });
        }

        ics.push('END:VCALENDAR');

        this._triggerDownload(ics.join('\r\n'), 'cancelar_recordatorios_carito.ics');
        App.showToast('Archivo de cancelación descargado', '🧹');
    },

    _triggerDownload(content, filename) {
        const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
};

window.Horarios = Horarios;
